// ml2 (round-34 cycle, design only — the page is not touched): the per-field eval set of the ML2 extractor.
// Plain node, no browser, no model. Checks that every case of tests/ml2_eval/cases/*.json
//   1. expands to a COMPLETE extractor output (every field present; empties explicit) and validates against tests/ml2_eval/schema.json;
//   2. holds only exact spans: every non-empty span is a substring of the message it names, after norm() only (the verifier's rule);
//   3. references only ids the case's context lists (plans, forecasts, questions, data, problems, …) or local ids (n1, c1, new:1);
//   4. is arithmetically consistent: every datum/result/age/percent value is one of the readings of its span under the closed numeral
//      grammar, and every calc's expr over its inputs gives its result (exactly, or within her rounding when approx);
// then prints per-field counts (positives = field non-empty; look-alikes = the field is in the case's focus and must stay empty).
// The counts are reported, never gated on: the target is ≥ 15 per field; fields below it are printed as bank-limited.
// Design: docs/decisions/2026-12-23-ml2-design.md. Exit code 1 on any violation; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs');
const path = require('path');

function evalDir() {
  const here = path.join(__dirname, 'ml2_eval');
  if (fs.existsSync(here)) return here;
  // the pytest gate copies tests/*.js into a sandbox and links src/ — follow src/ back to the real page folder
  const src = fs.realpathSync(path.join(__dirname, '..', 'src'));
  return path.join(path.dirname(src), 'tests', 'ml2_eval');
}
const DIR = evalDir();
const SCHEMA = JSON.parse(fs.readFileSync(path.join(DIR, 'schema.json'), 'utf8'));
const errors = [];
const err = (where, what) => errors.push(where + ' :: ' + what);

/* ---------- norm(): the ONLY text transformation the verifier may apply (no word lexicon) ---------- */
function norm(t) {
  return String(t == null ? '' : t).normalize('NFC')
    .replace(/[\u064A\u0649]/g, '\u06CC').replace(/\u0643/g, '\u06A9')                       // Arabic yeh/alef-maksura -> Persian yeh; Arabic kaf -> keheh
    .replace(/[\u06F0-\u06F9]/g, c => String(c.charCodeAt(0) - 0x06F0))
    .replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x0660))
    .replace(/[\u200C\u200D\u0640\u064B-\u065F\u0670]/g, '')                                    // ZWNJ, ZWJ, tatweel, harakat
    .replace(/\s+/g, ' ').trim();
}
const contains = (hay, needle) => norm(hay).indexOf(norm(needle)) >= 0;

/* ---------- a minimal JSON-Schema (2020-12 subset) validator; unknown keywords are an error, not ignored ---------- */
const KW = new Set(['$schema', '$id', '$defs', '$ref', 'title', 'description', 'type', 'properties', 'required', 'additionalProperties', 'items', 'enum', 'const',
  'pattern', 'minimum', 'maximum', 'maxLength', 'maxItems', 'x-verify', 'x-family']);
function auditSchema(s, at) {
  if (!s || typeof s !== 'object') return;
  for (const k of Object.keys(s)) if (!KW.has(k)) err('schema' + at, 'unsupported keyword ' + k);
  if (s.properties) for (const [k, v] of Object.entries(s.properties)) auditSchema(v, at + '.' + k);
  if (s.$defs) for (const [k, v] of Object.entries(s.$defs)) auditSchema(v, at + '.$defs.' + k);
  if (s.items) auditSchema(s.items, at + '[]');
  if (s.type === 'object' && s.properties) {
    if (s.additionalProperties !== false) err('schema' + at, 'object without additionalProperties:false');
    const req = new Set(s.required || []); for (const k of Object.keys(s.properties)) if (!req.has(k)) err('schema' + at, 'property not required: ' + k);
  }
}
const deref = s => { while (s && s.$ref) { const k = s.$ref.replace('#/$defs/', ''); s = Object.assign({}, SCHEMA.$defs[k], s.description ? { description: s.description } : {}); } return s; };
function typeOk(t, v) {
  if (t === 'null') return v === null; if (t === 'integer') return Number.isInteger(v); if (t === 'number') return typeof v === 'number';
  if (t === 'array') return Array.isArray(v); if (t === 'object') return v !== null && typeof v === 'object' && !Array.isArray(v); return typeof v === t;
}
function validate(s0, v, at, out) {
  const s = deref(s0);
  if (s.type) { const ts = [].concat(s.type); if (!ts.some(t => typeOk(t, v))) { out.push(at + ': type ' + JSON.stringify(s.type) + ' got ' + JSON.stringify(v)); return; } }
  if ('const' in s && v !== s.const) out.push(at + ': const');
  if (s.enum && s.enum.indexOf(v) < 0) out.push(at + ': enum ' + JSON.stringify(v));
  if (typeof v === 'string') { if (s.pattern && !new RegExp(s.pattern, 'u').test(v)) out.push(at + ': pattern ' + JSON.stringify(v)); if (s.maxLength && v.length > s.maxLength) out.push(at + ': maxLength'); }
  if (typeof v === 'number') { if ('minimum' in s && v < s.minimum) out.push(at + ': minimum'); if ('maximum' in s && v > s.maximum) out.push(at + ': maximum'); }
  if (Array.isArray(v)) { if (s.maxItems && v.length > s.maxItems) out.push(at + ': maxItems'); if (s.items) v.forEach((x, i) => validate(s.items, x, at + '[' + i + ']', out)); }
  if (v && typeof v === 'object' && !Array.isArray(v) && s.properties) {
    for (const k of s.required || []) if (!(k in v)) out.push(at + ': missing ' + k);
    for (const k of Object.keys(v)) { if (!(k in s.properties)) out.push(at + ': extra ' + k); else validate(s.properties[k], v[k], at + '.' + k, out); }
  }
}

/* ---------- expansion: a case states only its non-empty fields; every other field gets the schema's explicit empty ---------- */
function emptyOf(s0, name, ctx) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (name === 'problem_ref') return ctx.problem_ref || 'none';
  if (t.indexOf('array') >= 0) return [];
  if (t.indexOf('null') >= 0) return null;
  if (t.indexOf('boolean') >= 0) return false;
  if (t.indexOf('integer') >= 0) return s.minimum > 0 ? null : 0;
  if (t.indexOf('object') >= 0) { const o = {}; for (const k of s.required || []) o[k] = emptyOf(s.properties[k], k, ctx); return o; }
  if (t.indexOf('string') >= 0) {
    if (s.enum) return s.enum.indexOf('') >= 0 ? '' : s.enum.indexOf('none') >= 0 ? 'none' : s.enum[0];
    return '';
  }
  return null;
}
function fill(s0, v, name, ctx) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (v === undefined) return emptyOf(s0, name, ctx);
  if (t.indexOf('object') >= 0 && v && typeof v === 'object' && !Array.isArray(v) && s.properties) {
    const o = {}; for (const k of Object.keys(v)) o[k] = v[k];
    for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k, ctx); return o;
  }
  if (t.indexOf('array') >= 0 && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name, ctx));
  return v;
}

/* ---------- closed numeral grammar (Persian number words + digits), the verifier's number check — returns every reading ---------- */
const UNITW = { 'صفر': 0, 'یک': 1, 'یه': 1, 'یکی': 1, 'دو': 2, 'سه': 3, 'چهار': 4, 'پنج': 5, 'شش': 6, 'شیش': 6, 'هفت': 7, 'هشت': 8, 'نه': 9, 'ده': 10, 'یازده': 11, 'دوازده': 12, 'سیزده': 13,
  'چهارده': 14, 'پانزده': 15, 'پونزده': 15, 'شانزده': 16, 'شونزده': 16, 'هفده': 17, 'هجده': 18, 'هیجده': 18, 'نوزده': 19, 'بیست': 20, 'سی': 30, 'چهل': 40, 'پنجاه': 50, 'شصت': 60,
  'هفتاد': 70, 'هشتاد': 80, 'نود': 90, 'صد': 100, 'یکصد': 100, 'دویست': 200, 'سیصد': 300, 'چهارصد': 400, 'پانصد': 500, 'پونصد': 500, 'ششصد': 600, 'هفتصد': 700, 'هشتصد': 800, 'نهصد': 900,
  'نیم': 0.5 };
const SCALE = { 'هزار': 1e3, 'میلیون': 1e6, 'ملیون': 1e6, 'میلیارد': 1e9, 'ملیارد': 1e9 };
function numTokens(t) {
  const s = norm(t).replace(/(\d)[,٬](?=\d{3}\b)/g, '$1').replace(/٫/g, '.').replace(/٪/g, '%');
  const re = /\d+(?:\.\d+)?|[\u0600-\u06FF]+|%|\//g; const out = []; let m;
  while ((m = re.exec(s))) out.push(m[0]);
  return out;
}
// readings of a numeral phrase: groups joined by «و»; a bare group after a scaled group is read either as units (12 + 600) or,
// for the colloquial «۱۵ میلیون و ۶۰۰», as the next-lower scale (thousand reading) — both are returned, the model picks
function readings(t) {
  const tk = numTokens(t).filter(x => x !== 'و' && x !== 'تا' && x !== 'تومن' && x !== 'تومان' && x !== 'ریال');
  const R = new Set(); const val = []; let i = 0;
  // simple left-to-right: groups of (number words / digits) followed by an optional scale
  const groups = [];
  while (i < tk.length) {
    let g = 0, any = false;
    while (i < tk.length && (/^\d/.test(tk[i]) || tk[i] in UNITW)) { if (any && /^\d/.test(tk[i])) break; g += /^\d/.test(tk[i]) ? Number(tk[i]) : UNITW[tk[i]]; any = true; i++; if (/^\d/.test(tk[i - 1]) && i < tk.length && !(tk[i] in SCALE)) break; }
    let sc = 1; if (i < tk.length && tk[i] in SCALE) { sc = SCALE[tk[i]]; if (!any) { g = 1; any = true; } i++; }
    if (any) groups.push({ g, sc }); else i++;
    if (i < tk.length && tk[i] === '%') { groups.push({ pct: true }); i++; }
  }
  if (!groups.length) return R;
  const plain = groups.filter(x => !x.pct);
  let a = 0; plain.forEach(x => { a += x.g * x.sc; }); R.add(a);
  if (plain.length >= 2 && plain[plain.length - 1].sc === 1) {
    const prev = plain[plain.length - 2].sc; if (prev >= 1e3) { let b = 0; plain.slice(0, -1).forEach(x => { b += x.g * x.sc; }); R.add(b + plain[plain.length - 1].g * prev / 1e3); }
  }
  plain.forEach(x => R.add(x.g * x.sc));
  for (let j = 1; j + 1 < tk.length; j++) if (tk[j] === '/' && /^\d/.test(tk[j - 1]) && /^\d/.test(tk[j + 1]) && Number(tk[j + 1])) R.add(Number(tk[j - 1]) / Number(tk[j + 1]));   // a fraction «۳/۸»                                                        // a single group of the phrase («۲ میلیون و ۷۰۰» ⇒ also 2 000 000)
  return R;
}
const numEq = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const hasReading = (span, v) => [...readings(span)].some(r => numEq(r, v));

// her rounding unit = one step of her last written digit, times her scale word («۴٫۱۷ میلیون» ⇒ 0.01 × 10^6) — no conventional tolerance (C9)
function herUnit(span) {
  const tk = numTokens(span); let unit = 1;
  for (let i = 0; i < tk.length; i++) if (/^\d/.test(tk[i])) { const d = (tk[i].split('.')[1] || '').length; unit = Math.pow(10, -d) * (i + 1 < tk.length && tk[i + 1] in SCALE ? SCALE[tk[i + 1]] : 1); }
  return unit;
}
function evalExpr(expr, vals) {
  const e = String(expr).replace(/\$(\d+)/g, (_, k) => { const v = vals[Number(k) - 1]; if (v === undefined || v === null || isNaN(v)) throw new Error('input $' + k + ' has no value'); return '(' + v + ')'; }).replace(/\^/g, '**');
  if (!/^[0-9+\-*/%(). e]*$/.test(e)) throw new Error('expr not arithmetic: ' + expr);
  return Function('"use strict"; return (' + e + ');')();
}

/* ---------- per-case checks ---------- */
const FIELDS = Object.keys(SCHEMA.properties).filter(k => k !== 'v' && k !== 'msg_id');
const IDLIST = { plan_id: 'plans', fc_id: 'fcasts', guess_id: 'guesses', deadline_id: 'deadlines', question_id: 'questions', step_id: 'steps' };
function nonEmpty(f, v) {
  if (Array.isArray(v)) return v.length > 0;
  if (f === 'problem_ref') return v !== 'none';
  if (f === 'register') return v.value !== 'none';
  if (f === 'age') return v.years !== null;
  if (f === 'role') return v.value !== '';
  if (f === 'stuck') return v.value === true;
  if (f === 'goal_update') return v.text !== '';
  if (f === 'taste') return v.value !== '';
  if (f === 'cause') return v.kind !== '';
  if (f === 'rhythm') return v.per !== '';
  if (f === 'parts') return v.unknown.length + v.data.length + v.conditions.length > 0 || v.whole !== '';
  if (v && typeof v === 'object') return Object.values(v).some(x => x !== '' && x !== null && x !== false && x !== 0);
  return !!v;
}
function checkCase(file, c, seen) {
  const W = file + '#' + c.id;
  if (!c.id || seen.has(c.id)) err(W, 'missing or duplicate id'); seen.add(c.id);
  if (!c.src) err(W, 'no src (bank or fixture reference)');
  const X = c.context || {}; const msg = X.msg || {};
  if (!msg.id || typeof msg.text !== 'string' || !msg.text.trim()) err(W, 'context.msg {id,text} required');
  if (!X.today || !/^\d{4}-\d{2}-\d{2}$/.test(X.today.iso || '')) err(W, 'context.today.iso required');
  if (/@[A-Za-z0-9.-]+\.[a-z]{2,}/.test(JSON.stringify(c))) err(W, 'an e-mail address in the case');
  const msgs = {}; msgs[msg.id] = msg.text; (X.prev || []).forEach(m => { msgs[m.id] = m.text; });
  const O = X.open || {};
  const ids = {}; for (const [k, L] of Object.entries(O)) if (Array.isArray(L)) ids[k] = new Set(L.map(x => String(x.id != null ? x.id : x.n)));
  const exp = c.expect || {};
  for (const k of Object.keys(exp)) if (!(k in SCHEMA.properties)) err(W, 'expect has unknown field ' + k);
  const out = fill({ type: 'object', properties: SCHEMA.properties, required: SCHEMA.required }, Object.assign({ v: 'ml2.x1', msg_id: msg.id }, exp), '', { problem_ref: exp.problem_ref });
  const V = []; validate(SCHEMA, out, '$', V); V.forEach(v => err(W, v));
  // local ids
  const local = new Set(); (out.parts.data || []).forEach(d => local.add(d.id)); (out.calc || []).forEach(x => local.add(x.id)); (out.new_problems || []).forEach(p => local.add(p.key));
  const dataVal = {}; (O.data || []).forEach(d => { dataVal[d.id] = Number(d.value); }); (out.parts.data || []).forEach(d => { dataVal[d.id] = Number(d.value); });
  const prefOk = r => r === 'none' || local.has(r) || (ids.problems && ids.problems.has(r));
  // spans: walk the output; a key named span / *_span holds an exact substring of the message (or of target.msg_id / defer.msg_id)
  (function walk(v, at, msgId) {
    if (Array.isArray(v)) { v.forEach((x, i) => walk(x, at + '[' + i + ']', msgId)); return; }
    if (!v || typeof v !== 'object') return;
    const mid = v.msg_id && msgs[v.msg_id] !== undefined ? v.msg_id : msgId;
    if (v.msg_id && msgs[v.msg_id] === undefined && at !== '$') err(W, at + '.msg_id not in context: ' + v.msg_id);
    for (const [k, x] of Object.entries(v)) {
      if ((k === 'span' || /_span$/.test(k)) && typeof x === 'string' && x) {
        const inMsg = k === 'old_span' || k === 'ask_span' ? mid : msg.id;
        if (!contains(msgs[inMsg] || '', x)) err(W, at + '.' + k + ' not an exact span of ' + inMsg + ': «' + x + '»');
      }
      if (k === 'iso' && /^\d{4}-\d{2}-\d{2}$/.test(x) && new Date(x + 'T00:00:00Z').toISOString().slice(0, 10) !== x) err(W, at + '.iso not a calendar day: ' + x);
      if (k in IDLIST && x) { const L = ids[IDLIST[k]]; if (!L || !L.has(String(x))) err(W, at + '.' + k + ' not in context.open.' + IDLIST[k] + ': ' + x); }
      if (k === 'problem_ref' && !prefOk(x)) err(W, at + '.problem_ref unknown: ' + x);
      if (x && typeof x === 'object') walk(x, at + '.' + k, mid);
    }
  })(out, '$', msg.id);
  // spans nest where they must
  (out.parts.data || []).forEach((d, i) => {
    if (d.value_span && !contains(d.span, d.value_span)) err(W, 'data[' + i + '].value_span not inside span');
    if (d.value !== '' && d.value_span && !hasReading(d.value_span, Number(d.value))) err(W, 'data[' + i + '] value ' + d.value + ' not a reading of «' + d.value_span + '»: ' + [...readings(d.value_span)].join('|'));
    if (d.replaces && !(ids.data && ids.data.has(d.replaces))) err(W, 'data[' + i + '].replaces unknown id ' + d.replaces);
  });
  const calcVal = {};
  (out.calc || []).forEach((x, i) => {
    if (x.result_span && !contains(x.span, x.result_span)) err(W, 'calc[' + i + '].result_span not inside span');
    if (x.result !== '' && x.result_span && !hasReading(x.result_span, Number(x.result))) err(W, 'calc[' + i + '] result ' + x.result + ' not a reading of «' + x.result_span + '»: ' + [...readings(x.result_span)].join('|'));
    const vals = x.inputs.map(id => { if (/^lit:/.test(id)) return Number(id.slice(4)); if (id in calcVal) return calcVal[id]; if (id in dataVal) return dataVal[id]; err(W, 'calc[' + i + '] input unknown: ' + id); return NaN; });
    try { const r = evalExpr(x.expr, vals); calcVal[x.id] = Number(x.result);
      if (c.calc_wrong && c.calc_wrong.indexOf(x.id) >= 0) { if (numEq(r, Number(x.result))) err(W, 'calc[' + i + '] marked calc_wrong but expr gives her result'); }
      else if (!(x.approx ? Math.abs(r - Number(x.result)) < herUnit(x.result_span) * (1 + 1e-9) : numEq(r, Number(x.result)))) err(W, 'calc[' + i + '] ' + x.expr + ' over [' + vals.join(',') + '] = ' + r + ' ≠ ' + x.result + ' (mark calc_wrong if her line is wrong)');
    } catch (e) { err(W, 'calc[' + i + '] ' + e.message); }
  });
  (out.results || []).forEach((r, i) => { if (r.value !== '' && r.span && !hasReading(r.span, Number(r.value))) err(W, 'results[' + i + '] value not a reading of its span'); });
  (out.fcast || []).forEach((f, i) => { if (f.p_span && !hasReading(f.p_span, f.p)) err(W, 'fcast[' + i + '].p not a reading of «' + f.p_span + '»'); if (f.p_span && f.span && contains(f.span, f.p_span)) err(W, 'fcast[' + i + '].p_span inside the outcome span (confidence must be outside the outcome)'); });
  (out.fcast_update || []).forEach((f, i) => { if (f.p_span && !hasReading(f.p_span, f.p)) err(W, 'fcast_update[' + i + '].p not a reading of its span'); });
  if (out.age.years !== null && !hasReading(out.age.span, out.age.years)) err(W, 'age.years not a reading of age.span');
  (out.retract || []).forEach((r, i) => {
    if (r.target.old_span && !r.target.msg_id) err(W, 'retract[' + i + '].target.old_span without msg_id');
    if (r.target.id) { const k = { datum: 'data', plan: 'plans', guess: 'guesses', fcast: 'fcasts', deadline: 'deadlines', correction: 'corrections', step: 'steps' }[r.target.kind];
      if (k && !(ids[k] && ids[k].has(r.target.id))) err(W, 'retract[' + i + '].target.id not in context.open.' + k + ': ' + r.target.id); }
    if (r.mode === 'undo' && r.target.kind !== 'correction') err(W, 'retract[' + i + '] undo must target a correction');
    if (r.fix_value !== '' && r.fix_span && !hasReading(r.fix_span, Number(r.fix_value))) err(W, 'retract[' + i + '].fix_value not a reading of fix_span');
  });
  (out.plans || []).forEach((p, i) => { ['same_as', 'on_guess'].forEach(k => { const L = k === 'same_as' ? ids.plans : ids.guesses; if (p[k] && !(L && L.has(p[k]))) err(W, 'plans[' + i + '].' + k + ' unknown ' + p[k]); }); });
  (out.sys || []).forEach((x, i) => { if (!(ids.sheets && ids.sheets.has(String(x.sheet)))) err(W, 'sys[' + i + '].sheet not in context.open.sheets'); });
  // staleness = reachability over the stored derivation edges (open records carrying `inputs`, plus this message's calc), seeded by the
  // ids her retract[] targets — the property the design asks the event store to satisfy; a case states the expected set in `stale`
  if (c.stale) {
    const nodes = []; for (const L of Object.values(O)) if (Array.isArray(L)) L.forEach(x => { if (x && Array.isArray(x.inputs)) nodes.push({ id: String(x.id), inputs: x.inputs.map(String) }); });
    (out.calc || []).forEach(x => nodes.push({ id: x.id, inputs: x.inputs }));
    const seen2 = new Set((out.retract || []).filter(r => r.mode === 'fix' && r.target.id).map(r => r.target.id)); const seeds = new Set(seen2);
    let grew = true; while (grew) { grew = false; for (const n of nodes) if (!seen2.has(n.id) && n.inputs.some(i => seen2.has(i))) { seen2.add(n.id); grew = true; } }
    const got = [...seen2].filter(x => !seeds.has(x)).sort(), want = c.stale.slice().sort();
    if (JSON.stringify(got) !== JSON.stringify(want)) err(W, 'stale set by reachability ' + JSON.stringify(got) + ' ≠ expected ' + JSON.stringify(want));
  }
  const focus = c.focus || []; for (const f of focus) if (FIELDS.indexOf(f) < 0) err(W, 'focus names unknown field ' + f);
  if (!focus.length) err(W, 'no focus field');
  return out;
}

/* ---------- run ---------- */
auditSchema(SCHEMA, '');
const files = fs.readdirSync(path.join(DIR, 'cases')).filter(f => /\.json$/.test(f)).sort();
const pos = {}, neg = {}, seen = new Set(); FIELDS.forEach(f => { pos[f] = 0; neg[f] = 0; });
let nCases = 0; const bySrc = {};
for (const f of files) {
  let D; try { D = JSON.parse(fs.readFileSync(path.join(DIR, 'cases', f), 'utf8')); } catch (e) { err(f, 'bad JSON ' + e.message); continue; }
  if (!Array.isArray(D.cases)) { err(f, 'no cases[]'); continue; }
  for (const c of D.cases) {
    nCases++; const out = checkCase(f, c, seen);
    const s = String(c.src || '').split(/[\s/#]/)[0]; bySrc[s] = (bySrc[s] || 0) + 1;
    for (const k of FIELDS) { if (nonEmpty(k, out[k])) pos[k]++; else if ((c.focus || []).indexOf(k) >= 0) neg[k]++; }
  }
}
console.log('ml2 eval set: ' + nCases + ' cases in ' + files.length + ' files; schema ' + Object.keys(SCHEMA.properties).length + ' top-level fields');
console.log('field'.padEnd(15) + 'pos'.padStart(5) + 'look-alike'.padStart(12) + '   (target ≥ 15 positives)');
for (const k of FIELDS) console.log(k.padEnd(15) + String(pos[k]).padStart(5) + String(neg[k]).padStart(12) + (pos[k] < 15 ? '   below target' : ''));
console.log('sources: ' + Object.entries(bySrc).sort((a, b) => b[1] - a[1]).map(([s, n]) => s + ' ' + n).join(', '));
if (errors.length) { console.log('ERRORS (' + errors.length + '):\n' + errors.slice(0, 200).join('\n')); process.exitCode = 1; }
else console.log('NO ERRORS');
