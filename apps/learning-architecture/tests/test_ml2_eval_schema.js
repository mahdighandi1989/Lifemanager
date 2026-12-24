// ml2 (round-34 cycle, design only — the page is not touched): the per-field eval set of the ML2 extractor.
// Contract ml2.x4 since S6 (results[].calc_id: «feeds a result» by id; deadline_done.outcome {span} on the close).
// Contract ml2.x3 since S4 (R1: her number is accepted when it is the correct rounding at her last written digit, approx_span is evidence only;
// R2: a plan / deadline close carries its day and books no past beside it). ml2.x2 since S0 (p as a written fraction; retract.fix_expr; the v const read from the schema).
// Since S1 the checks themselves (norm, span containment, readings, rounding step, calc, ids) are the page's src/app/a50_verify.js, imported here.
// Plain node, no browser, no model. Checks that every case of tests/ml2_eval/cases/*.json
//   1. expands to a COMPLETE extractor output (every field present; empties explicit) and validates against tests/ml2_eval/schema.json;
//   2. holds only exact spans: every non-empty span is a substring of the message it names, after norm() only (the verifier's rule);
//   3. references only ids the case's context lists (plans, forecasts, questions, data, problems, …) or local ids (n1, c1, new:1);
//   4. is arithmetically consistent: every datum/result/age/percent value is one of the readings of its span under the closed numeral
//      grammar, and every calc's expr over its inputs gives its result (exactly, or as its correct rounding at her last digit; a calc_wrong
//      label is neither);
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

/* ---------- the verifier itself (src/app/a50_verify.js, step S1): norm, span containment, numeral readings, rounding step, calc, ids ----------
   one implementation: the page module is imported back, never copied (the pytest gate links src/ beside the copied tests) */
const V = require(path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app', 'a50_verify.js'));
const norm = V.norm;
const contains = (hay, needle) => V.spanIn(needle, hay);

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
  if (typeof v === 'string' && t.indexOf('object') >= 0 && s.properties && s.properties.span) v = { span: v };   // ml2.x6: a part labelled as a bare span is {span}; its problem is the message's
  if (t.indexOf('object') >= 0 && v && typeof v === 'object' && !Array.isArray(v) && s.properties) {
    const o = {}; for (const k of Object.keys(v)) o[k] = v[k];
    for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k, ctx); return o;
  }
  if (t.indexOf('array') >= 0 && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name, ctx));
  return v;
}

/* ---------- numerals, rounding and calc come from the verifier (every reading; her own last digit; the expr parser) ---------- */
const readings = V.readings;
const numEq = V.numEq;
const hasReading = V.hasReading;
const evalExpr = V.evalExpr;

/* ---------- per-case checks ---------- */
const FIELDS = Object.keys(SCHEMA.properties).filter(k => k !== 'v' && k !== 'msg_id');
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
  if (f === 'parts') return v.unknown.length + v.data.length + v.conditions.length > 0 || (typeof v.whole === 'string' ? v.whole : (v.whole || {}).span || '') !== '';
  if (v && typeof v === 'object') return Object.keys(v).some(k => k !== 'problem_ref' && v[k] !== '' && v[k] !== null && v[k] !== false && v[k] !== 0);   // ml2.x6: an item's problem alone is no content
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
  const O = X.open || {};
  const exp = c.expect || {};
  for (const k of Object.keys(exp)) if (!(k in SCHEMA.properties)) err(W, 'expect has unknown field ' + k);
  const out = fill({ type: 'object', properties: SCHEMA.properties, required: SCHEMA.required }, Object.assign({ v: SCHEMA.properties.v.const, msg_id: msg.id }, exp), '', { problem_ref: exp.problem_ref });
  const VE = []; validate(SCHEMA, out, '$', VE); VE.forEach(v => err(W, v));
  // spans and ids: the verifier's own checks (exact containment after norm; every referenced id listed in the context or local)
  V.checkSpans(out, X).forEach(e => err(W, e));
  V.checkIds(out, X).forEach(e => err(W, e));
  const dataVal = {}; (O.data || []).forEach(d => { dataVal[d.id] = Number(d.value); }); (out.parts.data || []).forEach(d => { dataVal[d.id] = Number(d.value); });
  (function walk(v, at) {
    if (Array.isArray(v)) { v.forEach((x, i) => walk(x, at + '[' + i + ']')); return; }
    if (!v || typeof v !== 'object') return;
    for (const [k, x] of Object.entries(v)) {
      if (k === 'iso' && /^\d{4}-\d{2}-\d{2}$/.test(x) && new Date(x + 'T00:00:00Z').toISOString().slice(0, 10) !== x) err(W, at + '.iso not a calendar day: ' + x);
      if (x && typeof x === 'object') walk(x, at + '.' + k);
    }
  })(out, '$');
  // spans nest where they must
  (out.parts.data || []).forEach((d, i) => {
    if (d.value_span && !contains(d.span, d.value_span)) err(W, 'data[' + i + '].value_span not inside span');
    if (d.value !== '' && d.value_span && !hasReading(d.value_span, Number(d.value))) err(W, 'data[' + i + '] value ' + d.value + ' not a reading of «' + d.value_span + '»: ' + [...readings(d.value_span)].join('|'));
  });
  const calcVal = {};
  (out.calc || []).forEach((x, i) => {
    if (x.result_span && !contains(x.span, x.result_span)) err(W, 'calc[' + i + '].result_span not inside span');
    if (x.approx && !V.approxOk(x, out, X)) err(W, 'calc[' + i + '].approx without a verified signal of hers (approx_span) — ml2.x2 rounding rule: mark approx false and calc_wrong');
    if (x.result !== '' && x.result_span && !hasReading(x.result_span, Number(x.result))) err(W, 'calc[' + i + '] result ' + x.result + ' not a reading of «' + x.result_span + '»: ' + [...readings(x.result_span)].join('|'));
    const vals = x.inputs.map(id => { if (/^lit:/.test(id)) return Number(id.slice(4)); if (id in calcVal) return calcVal[id]; if (id in dataVal) return dataVal[id]; return NaN; });   // an unknown input is reported by V.checkIds
    try { const r = evalExpr(x.expr, vals); calcVal[x.id] = Number(x.result);
      if (c.calc_wrong && c.calc_wrong.indexOf(x.id) >= 0) { if (numEq(r, Number(x.result))) err(W, 'calc[' + i + '] marked calc_wrong but expr gives her result');
        else if (V.withinStep(r, Number(x.result), x.result_span)) err(W, 'calc[' + i + '] marked calc_wrong but ' + x.result + ' is the correct rounding of ' + r + ' at her last digit (ruling R1: not wrong)'); }
      else if (!V.calcCheck(x, vals).ok) err(W, 'calc[' + i + '] ' + x.expr + ' over [' + vals.join(',') + '] = ' + r + ' ≠ ' + x.result + ' (mark calc_wrong if her line is wrong)');
    } catch (e) { err(W, 'calc[' + i + '] ' + e.message); }
  });
  (out.results || []).forEach((r, i) => { if (r.value !== '' && r.span && !hasReading(r.span, Number(r.value))) err(W, 'results[' + i + '] value not a reading of its span'); });
  (out.fcast || []).forEach((f, i) => { if (f.p_span && !V.pIn(f.p, f.p_span)) err(W, 'fcast[' + i + '].p not a reading of «' + f.p_span + '»'); if (f.p_span && f.span && contains(f.span, f.p_span)) err(W, 'fcast[' + i + '].p_span inside the outcome span (confidence must be outside the outcome)'); });
  (out.fcast_update || []).forEach((f, i) => { if (f.p_span && !V.pIn(f.p, f.p_span)) err(W, 'fcast_update[' + i + '].p not a reading of its span'); });
  if (out.age.years !== null && !hasReading(out.age.span, out.age.years)) err(W, 'age.years not a reading of age.span');
  (out.retract || []).forEach((r, i) => {
    if (r.target.old_span && !r.target.msg_id) err(W, 'retract[' + i + '].target.old_span without msg_id');
    if (r.fix_value !== '' && r.fix_span && !hasReading(r.fix_span, Number(r.fix_value))) err(W, 'retract[' + i + '].fix_value not a reading of fix_span');
    if (r.fix_expr) {   // a derivation fix: the new expr over the target calc's own inputs gives her new result
      const t = (O.calcs || []).find(y => String(y.id) === r.target.id);
      if (!t) err(W, 'retract[' + i + '].fix_expr: no open calc ' + r.target.id);
      else { const vals = (t.inputs || []).map(id => /^lit:/.test(id) ? Number(id.slice(4)) : id in dataVal ? dataVal[id] : NaN);
        try { const v = evalExpr(r.fix_expr, vals); if (r.fix_value !== '' && !numEq(v, Number(r.fix_value))) err(W, 'retract[' + i + '].fix_expr gives ' + v + ' ≠ fix_value ' + r.fix_value); } catch (e) { err(W, 'retract[' + i + '].fix_expr ' + e.message); } }
    }
  });
  // staleness = reachability over the stored derivation edges (open records carrying `inputs`, plus this message's calc), seeded by the
  // ids her retract[] targets — the property the design asks the event store to satisfy; a case states the expected set in `stale`
  if (c.stale) {
    const nodes = []; for (const L of Object.values(O)) if (Array.isArray(L)) L.forEach(x => { if (x && Array.isArray(x.inputs)) nodes.push({ id: String(x.id), inputs: x.inputs.map(String) }); });
    (out.calc || []).forEach(x => nodes.push({ id: x.id, inputs: x.inputs }));
    // ST prep (ruling Q3): her result of this message that names a calc (results[].calc_id) is derived from it; named r<k> (k = its 1-based index)
    (out.results || []).forEach((x, i) => { if (x.calc_id) nodes.push({ id: 'r' + (i + 1), inputs: [x.calc_id] }); });
    const seen2 = new Set((out.retract || []).filter(r => r.mode === 'fix' && r.target.id).map(r => r.target.id)); const seeds = new Set(seen2);
    let grew = true; while (grew) { grew = false; for (const n of nodes) if (!seen2.has(n.id) && n.inputs.some(i => seen2.has(i))) { seen2.add(n.id); grew = true; } }
    const got = [...seen2].filter(x => !seeds.has(x)).sort(), want = c.stale.slice().sort();
    if (JSON.stringify(got) !== JSON.stringify(want)) err(W, 'stale set by reachability ' + JSON.stringify(got) + ' ≠ expected ' + JSON.stringify(want));
  }
  const focus = c.focus || []; for (const f of focus) if (FIELDS.indexOf(f) < 0) err(W, 'focus names unknown field ' + f);
  if (!focus.length) err(W, 'no focus field');
  return out;
}

/* ---------- shared with the per-field scorer (tests/ml2_score.js): one expansion, one emptiness rule, one case loader ---------- */
const expand = c => fill({ type: 'object', properties: SCHEMA.properties, required: SCHEMA.required }, Object.assign({ v: SCHEMA.properties.v.const, msg_id: ((c.context || {}).msg || {}).id }, c.expect || {}), '', { problem_ref: (c.expect || {}).problem_ref });
const loadAll = () => fs.readdirSync(path.join(DIR, 'cases')).filter(f => /\.json$/.test(f)).sort().flatMap(f => JSON.parse(fs.readFileSync(path.join(DIR, 'cases', f), 'utf8')).cases.map(c => Object.assign({ file: f }, c)));
module.exports = { SCHEMA, DIR, FIELDS, expand, nonEmpty, validate, loadAll };

/* ---------- run ---------- */
if (require.main === module) {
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
}
