// ml2 step S0 (docs/decisions/2026-12-23-ml2-design.md §3.1, §9 row S0): the extractor skeleton src/app/a48_extract.js (APP.X48) and the
// flattened Gemini schema build.py emits into the bundle (APP.ML2_SCHEMA = {v, json, gemini}). Plain node, no browser, no model. Sections:
//   1. flat       the bundle's generated schema is EQUIVALENT to tests/ml2_eval/schema.json: same properties, required fields, enums, types
//                 (a null union = nullable), const = a one-value enum, bounds; no $ref, no keyword Gemini's responseSchema does not take
//   2. eval       every eval case, expanded to a complete output, passes the inlined schema (a48's validator) exactly as the runner says
//   3. off        flag off (the default): loading the chunk + a48 defines functions only; X.run() returns null and never calls a transport
//   4. prompt     the context keeps the last N of each open list with ids; the prompt lists every field and every open id; English only
//   5. call       one retry on malformed output with the parse error appended; a second failure ⇒ ExtractFailed, nothing booked;
//                 a fenced JSON answer is accepted; extract() goes through APP.EV49.fromExtract (V50 checks) and applies nothing
//   6. purity     a48 holds no Arabic-script character; build order a47, a48, a49, a50; the chunk sits right before a48 in the bundle
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const LLA = path.dirname(path.dirname(SRC)), REPO = path.dirname(path.dirname(LLA));
let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const J = x => JSON.stringify(x);
const NOW = new Date(), TODAY = NOW.toISOString().slice(0, 10), AT = NOW.toISOString();   // the real clock, never a frozen date
const eq = (a, b) => J(a) === J(b);

/* ---------- the generated chunk, taken from the BUILT bundle (build.py --check keeps it in sync with the sources) ---------- */
const MT = fs.readFileSync(path.join(REPO, 'frontend', 'src', 'lib', 'llaBundle.js'), 'utf8'), manifest = JSON.parse(MT.slice(MT.indexOf('= ') + 2).trim().replace(/;$/, ''));
const bundle = fs.readFileSync(path.join(REPO, 'frontend', 'public', 'assets', 'lla', manifest.js), 'utf8');
const B0 = bundle.indexOf('/* ===== ML2_SCHEMA — GENERATED'), B1 = bundle.indexOf('/* ===== ML2_SCHEMA:END ===== */');
const chunk = B0 >= 0 && B1 > B0 ? bundle.slice(B0, B1) : '';
const SCHEMA = JSON.parse(fs.readFileSync(path.join(LLA, 'tests', 'ml2_eval', 'schema.json'), 'utf8'));
const a48src = fs.readFileSync(path.join(SRC, 'a48_extract.js'), 'utf8');

function sandbox(extra) {
  const touched = []; const APP = { Q31: Object.assign({}, (extra && extra.Q31) || {}) };
  const ctx = { APP: APP, console, fetch: function () { touched.push('fetch'); return Promise.reject(new Error('no network in tests')); } };
  vm.createContext(ctx);
  vm.runInContext(chunk, ctx, { filename: 'ML2_SCHEMA' });
  vm.runInContext(a48src, ctx, { filename: 'a48_extract.js' });
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a50_verify.js'), 'utf8'), ctx, { filename: 'a50_verify.js' });
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a49_events.js'), 'utf8'), ctx, { filename: 'a49_events.js' });
  return { APP, X: APP.X48, touched, ctx };
}

/* ================= 1. flat ================= */
section('flat');
ok(!!chunk, 'the bundle carries the generated ML2_SCHEMA chunk');
const S0 = sandbox(), FLAT = S0.APP.ML2_SCHEMA;
ok(FLAT && FLAT.v === SCHEMA.properties.v.const && FLAT.v === 'ml2.x6' && FLAT.id === SCHEMA.$id, 'the chunk names the contract version ' + (FLAT && FLAT.v));
const GEMINI_OK = new Set(['type', 'format', 'description', 'nullable', 'enum', 'items', 'properties', 'required', 'propertyOrdering']);
const GTYPES = new Set(['STRING', 'INTEGER', 'NUMBER', 'BOOLEAN', 'ARRAY', 'OBJECT']);
const deref = s => { while (s && s.$ref) { const d = SCHEMA.$defs[s.$ref.replace('#/$defs/', '')]; s = Object.assign({}, d, s); delete s.$ref; } return s; };
let nNodes = 0; const diffs = [];
function same(src0, js, gm, at) {
  const s = deref(src0); nNodes++;
  const bad = w => diffs.push(at + ': ' + w);
  for (const k of Object.keys(gm)) if (!GEMINI_OK.has(k)) bad('gemini has an unsupported keyword ' + k);
  for (const k of Object.keys(js)) if (k === '$ref' || k === '$defs' || /^x-/.test(k)) bad('json still has ' + k);
  const t = [].concat(s.type || (('const' in s) ? 'string' : []));
  if (!eq([].concat(js.type || (('const' in js) ? 'string' : [])), t)) bad('json type ' + J(js.type) + ' ≠ ' + J(s.type));
  const nonNull = t.filter(x => x !== 'null');
  if (nonNull.length !== 1 || gm.type !== nonNull[0].toUpperCase() || !GTYPES.has(gm.type)) bad('gemini type ' + gm.type + ' for ' + J(s.type));
  // the wire rule (ml2-gem, Gemini HTTP 400 «enum[0]: cannot be empty»): an enum holding "" goes out WITHOUT "" and nullable; X48.fromWire maps null back
  const wireEmpty = !('const' in s) && Array.isArray(s.enum) && s.enum.includes('');
  if (!!gm.nullable !== (t.includes('null') || wireEmpty)) bad('nullable ' + gm.nullable + ' for ' + J(s.type));
  if ('const' in s) { if (!eq(gm.enum, [s.const]) || js.const !== s.const) bad('const ' + J(s.const) + ' ⇒ gemini enum ' + J(gm.enum)); }
  else { const gExp = wireEmpty ? s.enum.filter(x => x !== '') : s.enum; if (!eq(gm.enum, gExp && gExp.length ? gExp : undefined) || !eq(js.enum, s.enum)) bad('enum ' + J(s.enum) + ' ⇒ ' + J(gm.enum) + ' / ' + J(js.enum)); }
  if (gm.enum && gm.enum.includes('')) bad('gemini enum holds an empty value (Gemini refuses it)');
  if (gm.type === 'STRING' && gm.enum && gm.format !== 'enum') bad('a string enum without format «enum»');
  // bounds stay in the JSON copy (X48.validate) and are NOT on the wire (ml2-gem: Gemini «too many states for serving» with them)
  for (const k of ['minimum', 'maximum', 'maxItems', 'maxLength']) if (s[k] !== js[k] || k in gm) bad(k + ' ' + s[k] + ' ⇒ ' + gm[k] + ' / ' + js[k]);
  if (s.pattern !== js.pattern) bad('json lost pattern ' + s.pattern);
  if ((s.description || src0.description) && js.description === undefined && !src0.$ref) bad('json lost a description');
  if (s.properties) {
    const keys = Object.keys(s.properties);
    if (!eq(Object.keys(js.properties || {}), keys) || !eq(Object.keys(gm.properties || {}), keys)) bad('property keys differ');
    if (!eq(gm.propertyOrdering, keys)) bad('propertyOrdering ≠ the source order');
    if (!eq(js.required, s.required) || !eq(gm.required, s.required)) bad('required ' + J(s.required) + ' ⇒ ' + J(gm.required));
    if (js.additionalProperties !== s.additionalProperties) bad('json additionalProperties');
    keys.forEach(k => same(s.properties[k], (js.properties || {})[k] || {}, (gm.properties || {})[k] || {}, at + '.' + k));
  } else if (gm.properties || js.properties) bad('properties appeared');
  if (s.items) same(s.items, js.items || {}, gm.items || {}, at + '[]');
  else if (gm.items || js.items) bad('items appeared');
}
if (FLAT) same(SCHEMA, FLAT.json, FLAT.gemini, '$');
ok(diffs.length === 0, 'json and gemini copies are equivalent to the source: ' + nNodes + ' nodes compared' + (diffs.length ? '\n    ' + diffs.slice(0, 20).join('\n    ') : ''));
ok(!/"\$ref"|"\$defs"|"additionalProperties"|"const"|"pattern"|"x-verify"|"x-family"/.test(J(FLAT && FLAT.gemini)), 'gemini copy: no $ref, $defs, additionalProperties, const, pattern or x-* anywhere');
ok(!/"\$ref"|"\$defs"|"x-verify"|"x-family"/.test(J(FLAT && FLAT.json)), 'json copy: no $ref, $defs or x-*');
ok(Object.keys(SCHEMA.$defs).every(k => !SCHEMA.$defs[k].description || (FLAT.json.description || '').indexOf(SCHEMA.$defs[k].description) >= 0), 'each shared definition\'s text is said once, at the root');
ok(J(FLAT.gemini).length < 40000, 'the gemini schema stays compact: ' + J(FLAT.gemini).length + ' characters');
// a mutation turns the comparison red (the check is not vacuous)
{ const m = JSON.parse(J(FLAT)); m.gemini.properties.register.properties.value.enum.pop(); diffs.length = 0; same(SCHEMA, m.json, m.gemini, '$'); ok(diffs.length === 1, 'mutation: a dropped enum value is caught'); }
{ const m = JSON.parse(J(FLAT)); m.gemini.properties.calc.items.required.pop(); diffs.length = 0; same(SCHEMA, m.json, m.gemini, '$'); ok(diffs.length >= 1, 'mutation: a dropped required field is caught'); }
{ const m = JSON.parse(J(FLAT)); delete m.gemini.properties.age.properties.years.nullable; diffs.length = 0; same(SCHEMA, m.json, m.gemini, '$'); ok(diffs.length === 1, 'mutation: a lost nullable is caught'); }

// the wire rule, both ways: a "" enum is refused by Gemini ⇒ null on the wire ⇒ "" for the contract; nothing else changes
{ const m = JSON.parse(J(FLAT)); m.gemini.properties.rhythm.properties.per.enum.unshift(''); diffs.length = 0; same(SCHEMA, m.json, m.gemini, '$'); ok(diffs.length >= 1, 'mutation: an empty enum value on the gemini side is caught'); }
{ const X = S0.APP.X48, base = { rhythm: { per: null }, plans: [{ repeat: { per: null } }], role: { value: null }, age: { years: null } };
  const w = X.fromWire(JSON.parse(J(base)));
  ok(w.rhythm.per === '' && w.plans[0].repeat.per === '' && w.role.value === '', 'fromWire: null in an enum that holds "" ⇒ ""');
  ok(w.age.years === null, 'fromWire: a null the contract admits stays null');
  ok(X.fromWire({ rhythm: { per: 'week' } }).rhythm.per === 'week' && X.fromWire(null) === null, 'fromWire: values and a null output are untouched'); }

/* ================= 2. eval ================= */
section('eval');
{
  const D = path.join(LLA, 'tests', 'ml2_eval', 'cases'); let n = 0, bad = [];
  const emptyOf = (s0, name, dflt) => { const s = deref(s0), t = [].concat(s.type || []);
    if (name === 'problem_ref') return dflt || 'none'; if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false;
    if (t.includes('integer')) return s.minimum > 0 ? null : 0;
    if (t.includes('object')) { const o = {}; for (const k of s.required || []) o[k] = emptyOf(s.properties[k], k, dflt); return o; }
    if (t.includes('string')) return s.enum ? (s.enum.includes('') ? '' : s.enum.includes('none') ? 'none' : s.enum[0]) : ''; return null; };
  const fill = (s0, v, name, dflt) => { const s = deref(s0), t = [].concat(s.type || []); if (v === undefined) return emptyOf(s0, name, dflt);
    if (typeof v === 'string' && t.includes('object') && s.properties && s.properties.span) v = { span: v };   // ml2.x6: a part labelled as a bare span (the labels are not rewritten)
    if (t.includes('object') && v && typeof v === 'object' && !Array.isArray(v) && s.properties) { const o = Object.assign({}, v); for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k, dflt); return o; }
    if (t.includes('array') && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name, dflt)); return v; };
  for (const f of fs.readdirSync(D).filter(x => /\.json$/.test(x)).sort()) for (const c of JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')).cases) {
    n++; const out = fill({ type: 'object', properties: SCHEMA.properties, required: SCHEMA.required }, Object.assign({ v: SCHEMA.properties.v.const, msg_id: c.context.msg.id }, c.expect || {}), '', (c.expect || {}).problem_ref);
    const e = S0.X.validate(out, c.context); if (e.length) bad.push(c.id + ': ' + e.slice(0, 2).join('; '));
  }
  ok(n >= 938 && bad.length === 0, 'every eval case (' + n + ') passes a48\'s validator over the inlined schema' + (bad.length ? '\n    ' + bad.slice(0, 10).join('\n    ') : ''));
  const good = fill({ type: 'object', properties: SCHEMA.properties, required: SCHEMA.required }, { v: SCHEMA.properties.v.const, msg_id: 'm' }, '', 'none');
  ok(S0.X.validate(Object.assign({}, good, { extra: 1 }), { msg: { id: 'm' } }).length === 1, 'validate: an extra key is malformed');
  ok(S0.X.validate(Object.assign({}, good, { v: 'ml2.x1' }), { msg: { id: 'm' } }).length === 1 && S0.X.validate(Object.assign({}, good, { v: 'ml2.x2' }), { msg: { id: 'm' } }).length === 1 && S0.X.validate(Object.assign({}, good, { v: 'ml2.x3' }), { msg: { id: 'm' } }).length === 1 && S0.X.validate(Object.assign({}, good, { v: 'ml2.x4' }), { msg: { id: 'm' } }).length === 1 && S0.X.validate(Object.assign({}, good, { v: 'ml2.x5' }), { msg: { id: 'm' } }).length === 1, 'validate: an old contract version (x1 … x5) is malformed');
  /* ml2.x5 (ml2-gaps): the new nested slots are required with explicit empties */
  const g5 = good, slot = (o, k) => o && Object.prototype.hasOwnProperty.call(o, k);
  ok(slot(SCHEMA.properties.retract.items.properties, 'fix_range') && slot(SCHEMA.properties.plans.items.properties, 'held_id') && slot(SCHEMA.properties.deadlines.items.properties, 'held_id') && slot(SCHEMA.properties.fcast.items.properties, 'outcome')
    && SCHEMA.properties.fcast.items.required.indexOf('outcome') >= 0 && SCHEMA.properties.retract.items.required.indexOf('fix_range') >= 0 && g5.v === 'ml2.x6', 'x5: retract.fix_range, plans / deadlines .held_id, fcast.outcome are required slots');
  ok(S0.X.validate(Object.assign({}, good, { fcast: [{ span: 'x', p: 70, p_span: '', due: { span: '', hour: '', iso: '' }, problem_ref: 'none' }] }), { msg: { id: 'm' } }).length === 1, 'x5: a forecast without its outcome slot is malformed (empty must be explicit)');
  /* ml2.x6 (ml2-b2, Q5 + Q4b): every report item names its problem; a part is {span, problem_ref}; a verdict carries approx_span */
  const P0 = { unknown: [], data: [], conditions: [], whole: { span: '', problem_ref: 'none' } };
  ok(S0.X.validate(Object.assign({}, good, { steps: [{ step_id: 's1', done: 'yes', span: 'x' }] }), { msg: { id: 'm' } }).length === 1 && S0.X.validate(Object.assign({}, good, { steps: [{ step_id: 's1', done: 'yes', span: 'x', problem_ref: 'none' }] }), { msg: { id: 'm' } }).length === 0,
    'x6: a step without its problem_ref is malformed, with it valid');
  ok(S0.X.validate(Object.assign({}, good, { parts: Object.assign({}, P0, { unknown: ['x'] }) }), { msg: { id: 'm' } }).length === 1 && S0.X.validate(Object.assign({}, good, { parts: Object.assign({}, P0, { unknown: [{ span: 'x', problem_ref: 'none' }] }) }), { msg: { id: 'm' } }).length === 0,
    'x6: a bare part span (x5) is malformed, {span, problem_ref} valid');
  ok(S0.X.validate(Object.assign({}, good, { fcast_verdict: [{ fc_id: 'f1', outcome: 'hit', span: 'x' }] }), { msg: { id: 'm' } }).length === 1, 'x6: a verdict without approx_span is malformed');
  const miss = Object.assign({}, good); delete miss.past; ok(S0.X.validate(miss, { msg: { id: 'm' } }).length === 1, 'validate: a missing field is malformed (empty must be explicit)');
  ok(S0.X.validate(good, { msg: { id: 'other' } }).length === 1, 'validate: msg_id must be the message read');
  ok(S0.X.validate(Object.assign({}, good, { register: { value: 'you', span: '' } }), { msg: { id: 'm' } }).length === 1, 'validate: an enum outside the contract is malformed');
}

/* ================= 3. off ================= */
section('off');
{
  const s = sandbox();
  ok(typeof s.X === 'object' && !s.X.on(), 'APP.Q31.ML2 is off by default');
  let called = 0; const r = s.X.run({ msg: { id: 'm', text: 'سلام' } }, { transport: () => { called++; return Promise.resolve('{}'); } });
  ok(r === null && called === 0 && s.touched.length === 0, 'flag off: run() returns null, no transport, no fetch');
  ok(eq(Object.keys(s.APP).sort(), ['EV49', 'ML2_SCHEMA', 'Q31', 'V50', 'X48']), 'loading touches nothing but its own names on APP');
  ok(!/\.Q31\s*\.\s*ML2\s*=|Q31\.ML2\s*=/.test(a48src), 'a48 never sets the flag itself');
  const page = fs.readdirSync(SRC).filter(f => /\.js$/.test(f) && f !== 'a48_extract.js').filter(f => /\bX48\b|ML2_SCHEMA/.test(fs.readFileSync(path.join(SRC, f), 'utf8')));
  /* S3 (ml2-s3): the shadow (a52_shadow.js) is the one caller, and only behind its own flag Q31.ML2_SHADOW (default off; flag-off inertness is
     tested in the page by tests/test_ml2_shadow.js «off»); no other page file calls APP.X48 or reads APP.ML2_SCHEMA */
  ok(eq(page, ['a52_shadow.js']), 'the only page file that calls APP.X48 or reads APP.ML2_SCHEMA is the shadow (a52_shadow.js)' + ': ' + page.join(', '));
  const a52 = fs.readFileSync(path.join(SRC, 'a52_shadow.js'), 'utf8'), x48uses = (a52.match(/\bX\(\)\./g) || []).length;
  ok(/SH\.afterTurn = function \(s, o\) \{\n\s*if \(!SH\.on\(\) \|\| !s \|\| !X\(\) \|\| !EV\(\)\) return;/.test(a52) && /SH\.on = function \(\) \{ return !!\(A && A\.Q31 && A\.Q31\.ML2_SHADOW\); \};/.test(a52) && x48uses > 0,
    'the shadow reaches APP.X48 only from SH.afterTurn, which returns at once unless APP.Q31.ML2_SHADOW is on (' + x48uses + ' uses)');
}

/* ================= 4. prompt ================= */
section('prompt');
const OPEN = { problems: Array.from({ length: 12 }, (_, i) => ({ id: 'p' + (i + 1), title: 't' + i, focused: i === 11 })), plans: [{ id: 'pl1', text: 'x', when: '' }],
  fcasts: [{ id: 'fc_1', text: 'y', p: 60 }], data: [{ id: 'dt_a', name: 'a', value: '8', unit: '', problem_id: 'p12' }], questions: [{ id: 'q_round_1', kind: 'round', text: 'z', options: [] }], goal: { text: 'g' } };
const CTX = S0.X.context({ today: { iso: TODAY, jalali: 'j', weekday: 'w' }, msg: { id: 'm9', text: 'سلام' }, prev: [{ id: 'm6', text: 'a' }, { id: 'm7', text: 'b' }, { id: 'm8', text: 'c' }], reply: 'r', open: OPEN });
ok(CTX.open.problems.length === S0.X.LIMIT.problems && CTX.open.problems[CTX.open.problems.length - 1].id === 'p12', 'context: the last N problems (' + S0.X.LIMIT.problems + '), newest kept');
ok(eq(CTX.prev.map(p => p.id), ['m7', 'm8']) && CTX.reply === 'r' && CTX.open.goal.text === 'g', 'context: her two previous messages, the coach reply, the goal');
const PR = S0.X.prompt(CTX);
const fieldsAll = Object.keys(SCHEMA.properties).filter(k => k !== 'v' && k !== 'msg_id');
ok(fieldsAll.every(k => PR.system.indexOf('\n- ' + k + ': ') >= 0), 'prompt: every one of the ' + fieldsAll.length + ' meaning fields is listed with its definition');
ok(['p12', 'pl1', 'fc_1', 'dt_a', 'q_round_1'].every(id => PR.system.indexOf(id) >= 0) && PR.system.indexOf('p1,') < 0, 'prompt: the open ids are listed (only those in the context)');
ok(PR.system.indexOf('ml2.x6') >= 0 && PR.user.indexOf('"m9"') >= 0 && JSON.parse(PR.user.replace(/^CONTEXT:\n/, '')).msg.id === 'm9', 'prompt: the contract version and the context as JSON');
ok(PR.system.length < 9000, 'prompt: compact — the system part is ' + PR.system.length + ' characters');
ok(S0.X.prompt(CTX, { error: 'bad' }).user.indexOf('REJECTED: bad') >= 0, 'prompt: the retry carries the parse error');
/* ml2-b1 item 6: one boundary line for each field the first real-model run over-produced or missed, in the prompt; generic examples only */
{ const G = S0.X.GUIDE || [], want = ['new_problems', 'parts.whole', 'parts.conditions', 'others', 'cause', 'results', 'uncertain', 'defer'];
  ok(want.every(f => G.some(l => l.indexOf('- ' + f + ': ') === 0) && PR.system.indexOf('- ' + f + ': ') >= 0) && G.every(l => PR.system.indexOf(l) >= 0), 'prompt: boundary lines for ' + want.join(', ') + ' are in the prompt');
  const E2 = require('./test_ml2_eval_schema.js'), msgs = E2.loadAll().map(c => String(c.context.msg.text).toLowerCase());
  const quotes = G.join('\n').match(/'[^']{6,}'/g) || [];
  ok(quotes.length >= 12 && quotes.every(q => { const t = q.slice(1, -1).toLowerCase(); return msgs.every(m => m.indexOf(t) < 0 && t.indexOf(m) < 0); }), 'prompt: the ' + quotes.length + ' boundary examples are generic — none is, or contains, an eval message'); }
const req = S0.X.request(); ok(req.responseMimeType === 'application/json' && req.responseSchema === FLAT.gemini && req.jsonSchema === FLAT.json, 'request: JSON mime type + the flattened responseSchema (Gemini) + the inlined schema (forced tool / host)');

/* ================= 5. call ================= */
section('call');
const okC = (c, w) => { const prev = cur; cur = 'call'; ok(c, w); cur = prev; };   // the async checks below count under «call»
const okOut = Object.assign(JSON.parse(J(fill0())), { msg_id: 'm9' });
function fill0() { // the explicit empty output of the contract
  const o = {}; const e = (s0, name) => { const s = deref(s0), t = [].concat(s.type || (('const' in s) ? 'string' : [])); if ('const' in s) return s.const; if (name === 'problem_ref') return 'none';   // ml2.x6: item problem_refs
    if (t.includes('array')) return []; if (t.includes('null')) return null; if (t.includes('boolean')) return false; if (t.includes('integer')) return 0;
    if (t.includes('object')) { const r = {}; for (const k of s.required) r[k] = e(s.properties[k], k); return r; }
    return s.enum ? (s.enum.includes('') ? '' : s.enum.includes('none') ? 'none' : s.enum[0]) : ''; };
  for (const k of SCHEMA.required) o[k] = k === 'problem_ref' ? 'none' : e(SCHEMA.properties[k]); return o; }
ok(S0.X.validate(okOut, CTX).length === 0, 'the explicit empty output is valid');
const tasks = [];
{ const seen = []; const tr = (sys, user) => { seen.push(user); return Promise.resolve(seen.length === 1 ? 'not json at all' : '```json\n' + J(okOut) + '\n```'); };
  tasks.push(S0.X.call(CTX, { transport: tr }).then(r => { okC(r.ok && r.tries.length === 2 && /REJECTED: not JSON/.test(seen[1]), 'malformed once ⇒ ONE retry with the parse error ⇒ ok (fenced JSON accepted)'); })); }
{ let n = 0; const tr = () => { n++; return Promise.resolve(J(Object.assign({}, okOut, { v: 'ml2.x1' }))); };
  tasks.push(S0.X.call(CTX, { transport: tr }).then(r => { okC(!r.ok && n === 2 && r.failed && r.failed.kind === 'ExtractFailed' && r.failed.msg_id === 'm9', 'malformed twice ⇒ no third call, ExtractFailed {msg_id}'); })); }
{ let n = 0; const tr = () => { n++; return Promise.reject(new Error('timeout')); };
  tasks.push(S0.X.extract(CTX, { transport: tr }).then(r => { okC(!r.ok && n === 2 && r.events.length === 0 && r.asks.length === 0, 'transport failure ⇒ nothing booked, nothing asked, nothing guessed'); })); }
{ let n = 0; const tr = () => { n++; return Promise.resolve(J(okOut)); };
  tasks.push(S0.X.call(CTX, { transport: tr }).then(r => { okC(r.ok && n === 1 && r.tries.length === 1, 'a valid first answer ⇒ one call only'); })); }
{ // extract: through EV49.fromExtract (the V50 checks), nothing applied
  const s = sandbox(); const c = { msg: { id: 'm', text: 'ریتمم هفته‌ای سه باره و حدسم اینه که جوابش ۱۲ باشه' } };
  const ctx2 = s.X.context({ today: { iso: TODAY }, msg: c.msg, open: {} });
  const out = Object.assign(JSON.parse(J(okOut)), { msg_id: 'm', rhythm: { span: 'هفته‌ای سه بار', per: 'week', n: 3 }, guess: [{ span: 'جوابش ۱۲ باشه', problem_ref: 'none' }, { span: 'این جمله در پیامش نیست', problem_ref: 'none' }] });
  tasks.push(s.X.extract(ctx2, { transport: () => Promise.resolve(J(out)), meta: { at: AT, run: 'x1' } }).then(r => {
    okC(r.ok && eq(r.events.map(e => e.kind).sort(), ['Guess', 'Rhythm']) && r.dropped.length === 1 && /not an exact span/.test(r.dropped[0].reason), 'extract: events through EV49 + V50 — a span not in her message is dropped with its reason');
    okC(s.touched.length === 0, 'extract: the page store and the network are not touched');
  }));
}
{ // flag on: run() reaches the transport
  const s = sandbox({ Q31: { ML2: true } }); let n = 0;
  const p = s.X.run({ today: { iso: TODAY }, msg: { id: 'm9', text: 'x' } }, { transport: () => { n++; return Promise.resolve(J(okOut)); } });
  tasks.push(Promise.resolve(p).then(r => { okC(s.X.on() && n === 1 && r && r.ok, 'flag on: run() calls the transport once and returns the verified events'); }));
}

/* ================= 6. purity ================= */
section('purity');
ok(!/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]|\\u0[67][0-9A-Fa-f]{2}/.test(a48src), 'no Arabic-script character (nor an escape of one) in a48');
ok(!/\beval\(|\bFunction\(|localStorage|sessionStorage|\bdocument\b/.test(a48src.replace(/\/\*[\s\S]*?\*\//g, '')), 'no eval, no storage, no DOM in a48');
{ const b = fs.readFileSync(path.join(LLA, 'build.py'), 'utf8'); ok(b.indexOf('"a47_answer.js", "a48_extract.js", "a49_events.js", "a50_verify.js"') >= 0, 'build order: a47, a48, a49, a50'); }
{ const iA48 = bundle.indexOf('/* ===== ML2 extractor (step S0'), iA49 = bundle.indexOf('/* ===== ML2 event log and store');
  ok(B0 > 0 && B1 > B0 && iA48 === B1 + '/* ===== ML2_SCHEMA:END ===== */\n'.length && iA49 > iA48 && bundle.indexOf('/* ===== ML2_SCHEMA') === B0, 'bundle: the generated chunk sits right before a48, then a49 (' + [B0, B1, iA48, iA49].join(', ') + ')'); }

Promise.all(tasks).then(() => {
  for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(10) + String(s.pass).padStart(6) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
  console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
  if (fails.length) { console.log('FAILURES:\n' + fails.slice(0, 60).join('\n')); process.exitCode = 1; }
  else console.log('NO ERRORS');
}, e => { console.log('THREW ' + (e && e.stack || e)); process.exitCode = 1; });
