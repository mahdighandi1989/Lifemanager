// ml2 S4: the ask queue src/app/a51_ask.js (APP.Q51) — design docs/decisions/2026-12-23-ml2-design.md §3.4, §9 row S4.
// Plain node, no browser, no model. Nothing on the page calls APP.Q51 yet; this test is its whole contract:
//   1. shape      the API, the kinds (the a47 ARB kinds + fcast_p + which), closed values, purity of every call;
//   2. queue      at most ONE question per turn; priority = irreversible effect first, then age; an ignored question is parked
//                 (never read as «no»); unpark puts it back in line; nothing is ever dropped silently;
//   3. answers    her answer binds ONLY through the extractor's answers[] {question_id}; one reply answers at most one question (ask32);
//                 an answer outside the question's closed options, to an unknown / closed question, or to the turn that asked it binds nothing;
//   4. quiet hold an uncertain[] on a reversible field never produces a question (S0 rule, EV49.asks);
//   5. EV49       every eval case through the store and the queue: ≤ 1 question per turn, every candidate kept;
//   6. ARB        the adapter: every a47 provider (file:line) mapped to a producer with the same kind and closed options, survive / disappear
//                 counted; behind APP.Q31.ML2 (off ⇒ nothing, ARB never read);
//   7. properties random turn sequences (seeded): the invariants above on every step;
//   8. purity     no Arabic-script character in a51 (the Persian text comes from the renderer table passed in), no DOM / storage / clock.
// Red-first: without src/app/a51_ask.js the require below throws (MODULE_NOT_FOUND) and the test exits 1.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const Q = require(path.join(SRC, 'a51_ask.js'));
const EV = require(path.join(SRC, 'a49_events.js'));

let pass = 0, cur = '';
const fails = [], sect = {};
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const J = x => JSON.stringify(x);
const eq = (a, b) => J(a) === J(b);
const clone = x => JSON.parse(J(x));

/* a renderer table with no Persian: one template per kind (the page passes its own Persian table) */
const TABLE = {}; Q.KINDS.forEach(k => { TABLE[k] = k + ': {text}'; });

/* ================= 1. shape ================= */
section('shape');
const API = ['KINDS', 'VALUES', 'ARB_MAP', 'empty', 'candidate', 'add', 'fromEv', 'bind', 'park', 'pick', 'turn', 'unpark', 'close', 'open', 'context', 'render', 'priority', 'fromArb', 'on', 'stats'];
ok(API.every(k => k in Q), 'API present: ' + API.filter(k => !(k in Q)).join(', '));
ok(eq(Q.KINDS, ['round', 'prior', 'fit', 'date', 'settle', 'diag', 'recheck', 'corr', 'rejudge', 'goal', 'done', 'fcast_p', 'which']), 'kinds = the a47 ARB kinds + fcast_p + which (design §3.4)');
ok(eq(Q.VALUES, ['yes', 'no', 'value', 'skip']), 'closed values = the schema enum of answers[].value');
{ const sch = JSON.parse(fs.readFileSync(path.join(path.dirname(SRC), '..', 'tests', 'ml2_eval', 'schema.json'), 'utf8'));
  ok(eq(sch.properties.answers.items.properties.value.enum, Q.VALUES), 'Q51.VALUES equals the extractor schema answers[].value enum'); }
const s0 = Q.empty();
ok(s0 && Array.isArray(s0.qs) && s0.qs.length === 0 && s0.n === 0, 'empty(): an empty queue');
ok(Q.candidate({ kind: 'nope', field: 'calc', key: 'k' }) === null, 'candidate(): an unknown kind is refused');
ok(Q.candidate({ kind: 'round', field: 'calc', key: '' }) === null, 'candidate(): a candidate needs a key (its producer\'s identity)');
{ const c = Q.candidate({ kind: 'round', field: 'calc', key: 'm1|calc|c1', effect: { field: 'calc', i: 'c1' } });
  ok(c && eq(c.options, ['yes', 'no', 'value', 'skip']) && c.irreversible === false, 'candidate(): round has its closed options; calc is not itself irreversible'); }
{ const c = Q.candidate({ kind: 'which', field: 'plan_done', key: 'k', vars: { options: ['a', 'b'] } });
  ok(c && c.irreversible === true && eq(c.options, ['value', 'skip']), 'candidate(): which on plan_done is irreversible; options value | skip'); }

/* helpers */
let KN = 0;
const cand = (kind, field, extra) => Object.assign({ kind, field, key: 'k' + (++KN) }, extra || {});
const ans = (id, value, extra) => Object.assign({ question_id: id, value: value || 'yes', value_span: '', span: 'x' }, extra || {});
function turn(st, t, answers, cands) { return Q.turn(st, { turn: t, answers: answers || [], cands: cands || [] }); }

/* ================= 2. queue ================= */
section('queue');
{
  let r = turn(Q.empty(), 'm1', [], [cand('round', 'calc'), cand('which', 'retract'), cand('which', 'problem_ref')]);
  ok(r.ask && r.ask.kind === 'which' && r.ask.field === 'retract', 'priority: the irreversible one is asked first');
  ok(r.state.qs.length === 3 && r.state.qs.filter(q => q.status === 'open').length === 1 && r.state.qs.filter(q => q.status === 'wait').length === 2, 'one asked, two wait (never dropped)');
  const r2 = Q.pick(r.state, 'm1');
  ok(r2.ask === null && eq(r2.state, r.state), 'a second pick in the same turn asks nothing');
  const r3 = turn(r.state, 'm2', []);
  ok(r3.parked.length === 1 && r3.state.qs.find(q => q.id === r.ask.id).status === 'parked', 'ignored in the next turn ⇒ parked, not «no»');
  ok(r3.ask && r3.ask.kind === 'round', 'the next turn asks the next one: same irreversibility and the same age ⇒ the order they came in (round before problem_ref)');
}
{ // age: two non-irreversible, the older is asked first
  let st = turn(Q.empty(), 'm1', [], [cand('round', 'calc', { key: 'old' })]).state;   // asked at m1
  st = turn(st, 'm2', [], [cand('which', 'calc', { key: 'a2' })]).state;               // round parked; a2 asked
  st = turn(st, 'm3', [], [cand('which', 'problem_ref', { key: 'b3' })]).state;        // a2 parked; b3 asked
  const ids = st.qs.map(q => q.key + ':' + q.status).join(' ');
  ok(ids === 'old:parked a2:parked b3:open', 'each turn asks the newest only when nothing older waits: ' + ids);
  let s2 = Q.add(Q.empty(), [cand('round', 'calc', { key: 'x1' })], 'm1').state; s2 = Q.add(s2, [cand('round', 'calc', { key: 'x2' })], 'm2').state;
  ok(Q.pick(s2, 'm2').ask.key === 'x1', 'same irreversibility ⇒ the older candidate first');
  let s3 = Q.add(Q.empty(), [cand('round', 'calc', { key: 'y1' })], 'm1').state; s3 = Q.add(s3, [cand('which', 'goal_update', { key: 'y2' })], 'm2').state;
  ok(Q.pick(s3, 'm2').ask.key === 'y2', 'an irreversible effect goes before an older reversible one');
}
{ // dedupe by key; a done key may come back as a new question
  let st = Q.add(Q.empty(), [cand('round', 'calc', { key: 'same' }), cand('round', 'calc', { key: 'same' })], 'm1');
  ok(st.added.length === 1 && st.refused.length === 1 && /already queued/.test(st.refused[0].reason), 'the same producer key is queued once');
}
{ // unpark
  let r = turn(Q.empty(), 'm1', [], [cand('which', 'retract', { key: 'u' })]); const id = r.ask.id;
  r = turn(r.state, 'm2', []); ok(r.state.qs[0].status === 'parked' && r.ask === null, 'parked, and a parked question is not re-asked by itself');
  const u = Q.unpark(r.state, id); ok(u.qs[0].status === 'wait' && r.state.qs[0].status === 'parked', 'unpark ⇒ wait (input not mutated)');
  const p = Q.pick(u, 'm3'); ok(p.ask && p.ask.id === id && p.state.qs[0].asked.length === 2, 'unparked ⇒ asked again, its asking history kept');
  ok(eq(Q.unpark(Q.empty(), 'q_nope'), Q.empty()), 'unpark of an unknown id changes nothing');
}
{ // close (withdraw): kept with its reason
  let r = turn(Q.empty(), 'm1', [], [cand('round', 'calc', { key: 'w' })]);
  const c = Q.close(r.state, r.ask.id, 'her line was fixed'); const q = c.qs[0];
  ok(q.status === 'withdrawn' && q.why === 'her line was fixed' && c.qs.length === 1, 'close(): withdrawn with its reason, never erased');
  ok(Q.bind(c, [ans(q.id)], 'm2').bound.length === 0, 'a withdrawn question binds nothing');
}

/* ================= 3. answers ================= */
section('answers');
{
  let r = turn(Q.empty(), 'm1', [], [cand('which', 'plan_done', { key: 'a', effect: { field: 'plan_done', i: 0 } })]); const id = r.ask.id;
  let b = Q.bind(r.state, [ans(id, 'value', { value_span: 'x' })], 'm1');
  ok(b.bound.length === 0 && /same turn/.test(b.unbound[0].reason), 'the message the question came from is not its answer');
  r = turn(r.state, 'm2', [ans(id, 'value', { value_span: 'x' })]);
  ok(r.bound.length === 1 && r.bound[0].question_id === id && r.bound[0].kind === 'which' && eq(r.bound[0].effect, { field: 'plan_done', i: 0 }), 'bound through answers[] question_id, with the effect it would apply');
  ok(r.state.qs[0].status === 'done' && r.state.qs[0].answer.value === 'value', 'answered ⇒ done, her answer kept');
  ok(r.parked.length === 0, 'an answered question is not parked');
  const again = turn(r.state, 'm3', [ans(id, 'yes')]); ok(again.bound.length === 0 && /not open/.test(again.unbound[0].reason), 'a done question binds nothing more');
}
{
  let r = turn(Q.empty(), 'm1', [], [cand('round', 'calc', { key: 'o' })]); const id = r.ask.id;
  const rd = turn(Q.empty(), 'm1', [], [cand('diag', 'prereq', { key: 'dg' })]);
  let b = turn(rd.state, 'm2', [ans(rd.ask.id, 'yes')]); ok(b.bound.length === 0 && /options/.test(b.unbound[0].reason) && b.state.qs[0].status === 'parked', 'a value outside the closed options (diag: value | skip) binds nothing; the question is parked');
  b = turn(r.state, 'm2', [ans(id, 'maybe')]); ok(b.bound.length === 0, 'a value outside the enum binds nothing');
  b = turn(r.state, 'm2', [ans('q_unknown', 'yes')]); ok(b.bound.length === 0 && /unknown/.test(b.unbound[0].reason), 'an unknown question_id binds nothing');
  b = turn(r.state, 'm2', [ans(id, 'skip')]); ok(b.bound.length === 1 && b.state.qs[0].status === 'done' && b.state.qs[0].answer.value === 'skip', 'skip: she declines; done, nothing to apply is decided here');
}
{ // ask32: one reply answers at most one question
  let st = turn(Q.empty(), 'm1', [], [cand('round', 'calc', { key: 'p1' })]).state;
  st = turn(st, 'm2', [], [cand('corr', 'retract', { key: 'p2' })]).state;   // p1 parked, p2 asked
  const [q1, q2] = st.qs;
  const r = turn(st, 'm3', [ans(q1.id, 'yes'), ans(q2.id, 'no')]);
  ok(r.bound.length === 1 && r.bound[0].question_id === q2.id, 'two questions named in one reply ⇒ only the one asked last binds');
  ok(r.unbound.length === 1 && /at most one/.test(r.unbound[0].reason) && r.state.qs[0].status === 'parked', 'the other stays parked, never read as answered');
  const d = turn(st, 'm3', [ans(q2.id, 'no'), ans(q2.id, 'yes')]);
  ok(d.bound.length === 1 && d.bound[0].value === 'no' && /duplicate/.test(d.unbound[0].reason), 'two answers to one question: the first binds');
  const late = turn(st, 'm3', [ans(q1.id, 'yes')]);
  ok(late.bound.length === 1 && late.bound[0].question_id === q1.id && late.state.qs.find(q => q.id === q2.id).status === 'parked', 'a parked question can still be answered later, by its id; the open one is then parked');
}
{ // never from a word match: the API takes no text, and text in the turn changes nothing
  let st = turn(Q.empty(), 'm1', [], [cand('round', 'calc', { key: 'wm' })]).state;
  const a = Q.turn(st, { turn: 'm2', answers: [], cands: [], text: 'yes yes ok' }), b = Q.turn(st, { turn: 'm2', answers: [], cands: [] });
  ok(eq(a, b) && a.bound.length === 0 && a.state.qs[0].status === 'parked', 'her raw text is never read: no answers[] ⇒ nothing bound, the question is parked');
}

/* ================= 4. quiet hold ================= */
section('quiet-hold');
const REV = ['plans', 'deadlines', 'past', 'fcast_update', 'results', 'guess', 'register', 'data', 'parts'];
REV.forEach(f => ok(Q.candidate({ kind: 'which', field: f, key: 'h:' + f, vars: { options: ['a', 'b'] } }) === null, 'uncertain on reversible ' + f + ' ⇒ no question'));
ok(Q.candidate({ kind: 'which', field: 'fcast', key: 'h1', vars: { options: ['a'] } }) === null, 'a forecast with one reading (a missing number) ⇒ no question (R23 #179)');
{ const c = Q.candidate({ kind: 'which', field: 'fcast', key: 'h2', vars: { options: ['share', 'confidence'] } }); ok(c && c.kind === 'fcast_p', 'a forecast with two readings of her number ⇒ fcast_p (R29 #184)'); }
EV.ASK_FIELDS.forEach(f => ok(!!Q.candidate({ kind: 'which', field: f, key: 'a:' + f, vars: { options: ['a', 'b'] } }), 'uncertain on asking field ' + f + ' ⇒ a question'));
{ const r = Q.add(Q.empty(), [{ kind: 'which', field: 'past', key: 'qp', vars: { options: ['a', 'b'] } }], 'm1'); ok(r.added.length === 0 && /quiet hold/.test(r.refused[0].reason), 'add(): the refusal says why (quiet hold)'); }

/* ================= 5. EV49 + the eval set ================= */
section('ev49');
function isoOf(d) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
const TODAY = isoOf(new Date());
function loadA43() { const A = { S: {}, h: () => '', fa: x => String(x), today: () => TODAY }; const c = { APP: A, window: {}, console }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), c, { filename: 'a43_age.js' }); return A.AGE; }
const G = loadA43();
function evalDir() { const here = path.join(__dirname, 'ml2_eval'); if (fs.existsSync(here)) return here; return path.join(path.dirname(SRC), '..', 'tests', 'ml2_eval'); }
const DIR = evalDir();
const SCHEMA = JSON.parse(fs.readFileSync(path.join(DIR, 'schema.json'), 'utf8'));
const deref = s => { while (s && s.$ref) s = SCHEMA.$defs[s.$ref.replace('#/$defs/', '')]; return s; };
function emptyOf(s0, name, dflt) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (name === 'problem_ref') return dflt || 'none';
  if (t.indexOf('array') >= 0) return []; if (t.indexOf('null') >= 0) return null; if (t.indexOf('boolean') >= 0) return false;
  if (t.indexOf('integer') >= 0) return s.minimum > 0 ? null : 0;
  if (t.indexOf('object') >= 0) { const o = {}; for (const k of s.required || []) o[k] = emptyOf(s.properties[k], k, dflt); return o; }
  if (t.indexOf('string') >= 0) return s.enum ? (s.enum.indexOf('') >= 0 ? '' : s.enum.indexOf('none') >= 0 ? 'none' : s.enum[0]) : '';
  return null;
}
function fill(s0, v, name, dflt) {
  const s = deref(s0), t = [].concat(s.type || []);
  if (v === undefined) return emptyOf(s0, name, dflt);
  if (t.indexOf('object') >= 0 && v && typeof v === 'object' && !Array.isArray(v) && s.properties) { const o = Object.assign({}, v); for (const k of s.required || []) o[k] = fill(s.properties[k], v[k], k, dflt); return o; }
  if (t.indexOf('array') >= 0 && Array.isArray(v) && s.items) return v.map(x => fill(s.items, x, name, dflt));
  return v;
}
const expand = c => fill({ type: 'object', properties: SCHEMA.properties, required: SCHEMA.required }, Object.assign({ v: SCHEMA.properties.v.const, msg_id: c.context.msg.id }, c.expect || {}), '', (c.expect || {}).problem_ref);
{
  const at = new Date().toISOString(); let n = 0, nCand = 0, nAsked = 0, nCasesAsk = 0, bad = []; let chain = Q.empty();
  for (const f of fs.readdirSync(path.join(DIR, 'cases')).filter(x => /\.json$/.test(x)).sort()) for (const c of JSON.parse(fs.readFileSync(path.join(DIR, 'cases', f), 'utf8')).cases) {
    n++;
    const base = EV.fromOpen(c.context.open || {}, { at, by: 'page', run: 'open' });
    const x = EV.fromExtract(expand(c), c.context, { at, by: 'extractor@eval', run: 'r1', G, log: base });
    const st = EV.fold(base.concat(x.events)).state;
    const cs = Q.fromEv(x, st, { turn: c.context.msg.id });
    if (cs.some(k => !Q.candidate(k))) bad.push(c.id + ': a producer description the queue refuses');
    if (cs.some(k => k.kind === 'which' && !EV.asks({ field: k.field, options: (k.vars || {}).options }) && k.field !== 'fcast')) bad.push(c.id + ': a quiet-hold field produced a question');
    nCand += cs.length;
    const r = Q.turn(Q.empty(), { turn: c.context.msg.id, answers: [], cands: cs });
    if ((r.ask ? 1 : 0) !== (cs.length ? 1 : 0)) bad.push(c.id + ': ' + cs.length + ' candidates but ' + (r.ask ? 1 : 0) + ' asked');
    if (r.state.qs.length !== new Set(cs.map(k => k.key)).size) bad.push(c.id + ': a candidate was lost');
    if (r.ask) { nAsked++; nCasesAsk++; }
    const rc = Q.turn(chain, { turn: 'all:' + n, answers: [], cands: cs.map(k => Object.assign({}, k, { key: c.id + '|' + k.key })) }); chain = rc.state;   // the whole set as one long session: one question per turn
    if (rc.state.qs.filter(q => q.asked.some(a => a.turn === 'all:' + n)).length > 1) bad.push(c.id + ': two questions in one turn of the long session');
  }
  ok(n >= 986, 'every eval case went through the store and the queue (' + n + ')');
  ok(bad.length === 0, 'eval set: ≤ 1 question per turn, every candidate kept, no quiet-hold question' + (bad.length ? ': ' + bad.slice(0, 6).join(' | ') : ''));
  ok(chain.qs.length === nCand && chain.qs.every(q => ['wait', 'open', 'parked'].indexOf(q.status) >= 0) && chain.qs.filter(q => q.status === 'open').length <= 1, 'long session: every candidate queued, nothing dropped, at most one open question');
  console.log('ev49: ' + n + ' eval cases, ' + nCand + ' candidate questions, ' + nCasesAsk + ' cases ask one (at most one per turn); long session ' + chain.qs.length + ' queued, ' + chain.qs.filter(q => q.status === 'parked').length + ' parked');
}
{ // fromEv: kinds and keys from EV49's own asks
  const x = { events: [{ id: 'ev_r1_1' }], asks: [{ kind: 'which', field: 'fcast', span: 's', options: ['a', 'b'], src_msg: 'm1', why: 'w' }, { kind: 'recheck', field: 'goal_update', i: '', span: '', src_msg: 'm1', why: 'w2' }, { kind: 'round', field: 'calc', i: 'c2', span: 's2', src_msg: 'm1', why: 'w3' }] };
  const st = { asks: [{ kind: 'corr', ev: 'ev_r1_1', target: 'dt_a', span: 'x', src_msg: 'm1', why: 'incommensurable' }, { kind: 'corr', ev: 'ev_old_9', target: 'dt_b', src_msg: 'm0', why: 'older' }] };
  const cs = Q.fromEv(x, st, { turn: 'm1' });
  ok(eq(cs.map(c => c.kind + ':' + c.field), ['fcast_p:fcast', 'recheck:goal_update', 'round:calc', 'corr:retract']), 'fromEv(): which on fcast ⇒ fcast_p; recheck, round kept; a fold refusal of THIS turn ⇒ corr (an older one is not re-queued): ' + cs.map(c => c.kind + ':' + c.field).join(','));
  ok(new Set(cs.map(c => c.key)).size === 4 && cs.every(c => c.effect && c.effect.src_msg === 'm1'), 'fromEv(): distinct keys; each candidate stores the effect it would apply');
  ok(eq(Q.fromEv(x, st, { turn: 'm1' }), cs), 'fromEv(): deterministic');
}

/* ================= 6. the ARB adapter ================= */
section('arb');
const a47 = fs.readFileSync(path.join(SRC, 'a47_answer.js'), 'utf8').split('\n');
const provs = []; a47.forEach((l, i) => { const m = /ARB\.provide\("([a-z]+)"/.exec(l); if (m) provs.push({ kind: m[1], line: i + 1 }); });
ok(provs.length === 11, 'a47 holds 11 providers (' + provs.map(p => p.kind).join(',') + ')');
ok(eq(Object.keys(Q.ARB_MAP).sort(), provs.map(p => p.kind).sort()), 'ARB_MAP maps exactly the a47 providers');
provs.forEach(p => { const m = Q.ARB_MAP[p.kind] || {};
  ok(m.src === 'a47_answer.js:' + p.line, p.kind + ': src file:line matches a47 (' + m.src + ')');
  ok(typeof m.survives === 'boolean' && typeof m.why === 'string' && m.why.length > 20 && /^a\d\d_[a-z0-9]+\.js:\d+$/.test(String(m.born || '')), p.kind + ': survive / disappear with its reason and the file:line where the question is born');
  ok(Array.isArray(m.options) && m.options.length && m.options.every(v => Q.VALUES.indexOf(v) >= 0), p.kind + ': closed options inside the answers[] enum');
  if (m.survives) ok(Q.KINDS.indexOf(m.as) >= 0 && m.as === p.kind && eq(Q.candidate({ kind: m.as, field: m.field, key: 't' }).options, m.options), p.kind + ': survives as the same kind with the same options');
});
const surv = provs.filter(p => Q.ARB_MAP[p.kind] && Q.ARB_MAP[p.kind].survives).map(p => p.kind), gone = provs.filter(p => Q.ARB_MAP[p.kind] && !Q.ARB_MAP[p.kind].survives).map(p => p.kind);
ok(surv.length + gone.length === 11 && surv.length === 5 && gone.length === 6, 'survive ' + surv.length + ' (' + surv.join(',') + ') · disappear ' + gone.length + ' (' + gone.join(',') + ')');
{ // behind APP.Q31.ML2
  let read = 0; const fake = { pending: () => { read++; return provs.map((p, i) => ({ kind: p.kind, id: 'id' + i, last: true, text: 'T' + i, named: () => true })); } };
  const A0 = { Q31: {}, ARB: fake };
  ok(eq(Q.fromArb(A0, { id: 's' }, 'hi'), { cands: [], gone: [] }) && read === 0 && !Q.on(A0), 'flag off: nothing produced and the ARB is never read');
  A0.Q31.ML2 = true; const r = Q.fromArb(A0, { id: 's' }, 'hi');
  ok(read === 1 && Q.on(A0), 'flag on: the ARB is read once');
  ok(eq(r.cands.map(c => c.kind).sort(), surv.slice().sort()) && r.cands.every(c => eq(c.options, Q.ARB_MAP[c.kind].options) && c.vars.text && /^arb:/.test(c.key)), 'flag on: only the surviving kinds, same kind, same options, the provider\'s own text as data');
  ok(eq(r.gone.map(g => g.kind).sort(), gone.slice().sort()), 'flag on: the disappearing ones are reported, not produced');
  ok(r.cands.every(c => !!Q.candidate(c)), 'every adapted producer is a valid candidate');
  const broken = { Q31: { ML2: true }, ARB: { pending: () => { throw new Error('x'); } } };
  ok(eq(Q.fromArb(broken, {}, ''), { cands: [], gone: [] }), 'a throwing ARB produces nothing (never breaks the page)');
}

/* ================= render / context ================= */
section('render');
{
  const c = Q.candidate({ kind: 'which', field: 'plan_done', key: 'r', vars: { text: 'T', options: ['a', 'b'] } });
  let st = Q.add(Q.empty(), [c], 'm1').state; st = Q.pick(st, 'm1').state; const q = st.qs[0];
  ok(Q.render(q, TABLE) === 'which: T', 'render(): the template of its kind, filled from the question\'s own vars');
  ok(Q.render(q, { which: x => 'F:' + x.vars.options.join('/') }) === 'F:a/b', 'render(): a function entry');
  ok(Q.render(q, {}) === '' && Q.render(q, { which: 'x {missing}' }) === 'x ', 'render(): no entry ⇒ "", a missing var ⇒ "" (no invented text)');
  const cx = Q.context(st, TABLE);
  ok(cx.length === 1 && cx[0].id === q.id && cx[0].kind === 'which' && cx[0].text === 'which: T' && eq(cx[0].options, ['value', 'skip']), 'context(): the answerable questions for the extractor (context.questions {id, kind, text, options})');
  ok(eq(Q.open(st).map(x => x.id), [q.id]), 'open(): the answerable ones');
  const st2 = turn(st, 'm2', []).state; ok(Q.context(st2, TABLE).length === 1 && Q.context(st2, TABLE)[0].status === 'parked', 'a parked question stays in the extractor context (answerable by id)');
  ok(Q.KINDS.every(k => typeof TABLE[k] === 'string'), 'a renderer table names every kind');
}

/* ================= 7. properties ================= */
section('properties');
const SEED = Number(process.env.LLA_ML2_SEED || 20261223);
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const R = rng(SEED), ri = n => Math.floor(R() * n), pick = a => a[ri(a.length)];
const FIELDS = EV.ASK_FIELDS.concat(REV, ['fcast']);
const PK = { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 };
const N = Number(process.env.LLA_ML2_N || 300);
for (let run = 0; run < N; run++) {
  let st = Q.empty(); const T = 3 + ri(10); let keyN = 0;
  for (let t = 0; t < T; t++) {
    const tid = 'r' + run + 'm' + t;
    const cs = []; for (let k = ri(4); k > 0; k--) { const kind = pick(Q.KINDS), field = kind === 'which' ? pick(FIELDS) : pick(FIELDS); cs.push({ kind, field, key: 'p' + run + '_' + (R() < 0.15 && keyN ? ri(keyN) : keyN++), vars: { options: R() < 0.5 ? ['a', 'b'] : ['a'] }, effect: { field } }); }
    const live = st.qs.filter(q => q.status === 'open' || q.status === 'parked');
    const as = []; for (let k = ri(3); k > 0; k--) { const q = live.length && R() < 0.8 ? pick(live) : null; as.push(ans(q ? q.id : 'q_x' + ri(9), pick(Q.VALUES.concat(['maybe'])))); }
    if (R() < 0.1 && st.qs.some(q => q.status === 'parked')) st = Q.unpark(st, pick(st.qs.filter(q => q.status === 'parked')).id);
    const before = clone(st), input = clone({ turn: tid, answers: as, cands: cs });
    const r = Q.turn(st, { turn: tid, answers: as, cands: cs });
    // P7 purity + determinism
    if (!eq(st, before) || !eq({ turn: tid, answers: as, cands: cs }, input) || !eq(Q.turn(before, input), r)) ok(false, 'P7 purity / determinism at ' + tid); else PK.P7++;
    // P1: at most one asked per turn
    const askedNow = r.state.qs.filter(q => q.asked.some(a => a.turn === tid));
    if (askedNow.length > 1 || (r.ask && askedNow[0].id !== r.ask.id)) ok(false, 'P1 two questions in turn ' + tid); else PK.P1++;
    // P2: every bound answer binds exactly one question, ≤ 1 per reply, only an open/parked one, only within its options
    const okB = r.bound.length <= 1 && r.bound.every(b => { const q0 = before.qs.find(q => q.id === b.question_id), q1 = r.state.qs.find(q => q.id === b.question_id);
      return q0 && ['open', 'parked'].indexOf(q0.status) >= 0 && q1.status === 'done' && q1.answer.value === b.value && q0.options.indexOf(b.value) >= 0 && !q0.asked.some(a => a.turn === tid); });
    const doneNow = r.state.qs.filter(q => q.status === 'done' && !before.qs.some(p => p.id === q.id && p.status === 'done'));
    if (!okB || doneNow.length !== r.bound.length || r.bound.length + r.unbound.length !== as.length) ok(false, 'P2 binding at ' + tid + ' ' + J(r.bound) + ' ' + J(r.unbound)); else PK.P2++;
    // P3: an open question of an earlier turn that is not answered now is parked; a parked one changes only by its answer or unpark
    const p3 = before.qs.every(q0 => { const q1 = r.state.qs.find(q => q.id === q0.id), b = r.bound.some(x => x.question_id === q0.id);
      if (q0.status === 'open') return b ? q1.status === 'done' : q1.status === 'parked';
      if (q0.status === 'parked') return b ? q1.status === 'done' : q1.status === 'parked';
      if (q0.status === 'done' || q0.status === 'withdrawn') return q1.status === q0.status;
      return true; });
    if (!p3) ok(false, 'P3 parking at ' + tid); else PK.P3++;
    // P4: the asked one is the first by priority among those waiting (after this turn's additions)
    if (r.ask) { const waiting = r.state.qs.filter(q => q.id === r.ask.id || (q.status === 'wait')); const best = waiting.slice().sort(Q.priority)[0];
      if (best.id !== r.ask.id) ok(false, 'P4 priority at ' + tid + ': asked ' + r.ask.id + ' best ' + best.id); else PK.P4++; }
    else if (r.state.qs.some(q => q.status === 'wait') && !before.qs.some(q => q.asked.some(a => a.turn === tid))) ok(false, 'P4 a waiting question but nothing asked at ' + tid); else PK.P4++;
    // P5: a quiet-hold candidate never enters the queue
    const holds = cs.filter(c => c.kind === 'which' && !(EV.ASK_FIELDS.indexOf(c.field) >= 0 || (c.field === 'fcast' && c.vars.options.length >= 2)));
    if (holds.some(h => r.state.qs.some(q => q.key === h.key && q.kind === 'which' && q.field === h.field && !before.qs.some(p => p.key === h.key)))) ok(false, 'P5 quiet hold produced a question at ' + tid); else PK.P5++;
    // P6: nothing dropped: every earlier question is still there, every accepted candidate is in the queue
    const kept = before.qs.every(q0 => r.state.qs.some(q => q.id === q0.id)) && cs.every(c => !Q.candidate(c) || r.state.qs.some(q => q.key === c.key));
    if (!kept) ok(false, 'P6 a question was dropped at ' + tid); else PK.P6++;
    st = r.state;
  }
}
ok(Object.values(PK).every(v => v > 0), 'every property ran: ' + J(PK));
console.log('properties (seed ' + SEED + ', ' + N + ' sessions): ' + J(PK));

/* ================= 8. purity ================= */
section('purity');
const srcText = fs.readFileSync(path.join(SRC, 'a51_ask.js'), 'utf8');
const code = srcText.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
ok(!/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]|\\u0[67][0-9A-Fa-f]{2}/.test(srcText), 'no Arabic-script character (nor an escape of one) anywhere in a51: the Persian text comes from the renderer table');
ok(!/\bdocument\b|\bwindow\.|localStorage|sessionStorage|\bA\.S\b|Date\.now|new Date\(/.test(code), 'pure: no DOM, no storage, no clock');
ok(!/\bFunction\(|\beval\(/.test(code), 'no eval / Function');
ok(!/\.test\(|\.match\(|\.exec\(/.test(code.replace(/\/\^\[A-Za-z\][^/]*\//g, '')), 'no pattern is run over any text (binding is by question_id only)');
{ const b = fs.readFileSync(path.join(path.dirname(SRC), '..', 'build.py'), 'utf8'); ok(b.indexOf('"a49_events.js", "a50_verify.js", "a51_ask.js"') >= 0, 'build order: a49, a50, a51'); }
{ const page = fs.readdirSync(SRC).filter(f => /\.js$/.test(f) && f !== 'a51_ask.js').filter(f => /\bQ51\b/.test(fs.readFileSync(path.join(SRC, f), 'utf8')));
  /* ml2 S5: the shadow (a52, behind APP.Q31.ML2_SHADOW, default off) is the ONE page caller of APP.Q51 — tested in the page by tests/test_ml2_shadow.js «off» */
  ok(page.length === 1 && page[0] === 'a52_shadow.js', 'the only page file that calls APP.Q51 is the shadow (a52_shadow.js)' + (page.length ? ': ' + page.join(', ') : ''));
  const a52 = fs.readFileSync(path.join(SRC, 'a52_shadow.js'), 'utf8'); ok(/SH\.on = function \(\) \{ return !!\(A && A\.Q31 && A\.Q31\.ML2_SHADOW\); \}/.test(a52) && /if \(!SH\.on\(\)/.test(a52), 'a52 reaches Q51 only behind APP.Q31.ML2_SHADOW'); }

/* ---------- report ---------- */
for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(12) + String(s.pass).padStart(6) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.slice(0, 80).join('\n')); process.exitCode = 1; }
else console.log('NO ERRORS');
