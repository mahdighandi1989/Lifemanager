// ml2 step S2 (docs/decisions/2026-12-23-ml2-design.md §3.3, §8.1, §9 row S2): property tests of the event log and store
// src/app/a49_events.js (APP.EV49). Plain node, no browser, no model. Sections:
//   1. shape      the event kinds of the design, the event shape (provenance src_msg/span, derivation derive/problem_id), check()
//   2. eval-stale every `stale` case of tests/ml2_eval/cases/calc_stale.json, replayed through the store: the store's stale set equals the
//                 label AND the runner's own reachability over the store's graph
//   3. eval-restore every retract / calc_stale case: booked corrections apply; taking each one back restores the fold exactly; the
//                 undo case restores the earlier value; uncertain and look-alike cases book nothing
//   4. units      commensurable units (toman/rial, day/week, month/year, metre/centimetre …) and the incommensurable ones (day/month,
//                 dollar/toman) that must ask instead of converting
//   5. properties seeded random logs (reproducible: the seed is printed; LLA_ML2_SEED overrides it):
//                 P1 any sequence of events followed by any take-backs (undo of undo included) folds exactly like the log without them;
//                 P2 staleness = reachability over derive.inputs (single correction: plain reachability; several: an independent oracle);
//                 P3 folding twice gives the same result, and the fold never mutates the log;
//                 P4 no no-op correction row ever appears (old = new after unit conversion, or an empty new value);
//                 P5 the stale set does not depend on the digits (values relabelled ⇒ the same stale set)
//   6. purity     a49 holds no Arabic-script character, no digit pattern, no DOM, no storage, no clock
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const EV = require(path.join(SRC, 'a49_events.js'));
const V = require(path.join(SRC, 'a50_verify.js'));

let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const J = x => JSON.stringify(x);
const eq = (a, b) => J(a) === J(b);
const clone = x => JSON.parse(J(x));

/* ---------- a43 in a sandbox: the page's own calendar (whenCheck needs it) ---------- */
function isoOf(d) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
const TODAY = isoOf(new Date());
function loadA43() {
  const A = { S: {}, h: () => '', fa: x => String(x), today: () => TODAY };
  const ctx = { APP: A, window: {}, console }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), ctx, { filename: 'a43_age.js' });
  return A.AGE;
}
const G = loadA43();
const NOW = Date.now();
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return isoOf(d); };
const atOf = k => new Date(NOW + k * 60000).toISOString();   // event times from the real clock, never a frozen date

/* ---------- eval cases: expansion to a complete extractor output (the runner's rule: every field, empties explicit) ---------- */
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
const loadCases = f => JSON.parse(fs.readFileSync(path.join(DIR, 'cases', f), 'utf8')).cases;
const STALE_CASES = loadCases('calc_stale.json'), RETRACT_CASES = loadCases('retract.json');
function replayCase(c, run) {
  const base = EV.fromOpen(c.context.open || {}, { at: atOf(-60), by: 'page', run: 'open' });
  const x = EV.fromExtract(expand(c), c.context, { at: atOf(0), by: 'extractor@eval', run: run || 'r1', G: G, log: base });
  return { base, x, log: base.concat(x.events) };
}
// the runner's reachability (tests/test_ml2_eval_schema.js): open records carrying `inputs` plus this message's calcs, seeded by her fix targets
function runnerReach(nodes, seeds) {
  const seen = new Set(seeds); let grew = true;
  while (grew) { grew = false; for (const n of nodes) if (!seen.has(n.id) && n.inputs.some(i => seen.has(i))) { seen.add(n.id); grew = true; } }
  return [...seen].filter(x => !seeds.includes(x)).sort();
}

/* ================= 1. shape ================= */
section('shape');
const DESIGN_KINDS = 'Datum|Calc|Plan|PlanDone|Deadline|DeadlineDone|Past|Forecast|ForecastUpdate|Verdict|Guess|GuessRes|Correction|Undo|GoalUpdate|Register|Age|Role|Defer|Taste|BestQ|Lesson|Answer|Prereq|Cause|Learned|Sys|Rhythm|Step|Check|Stuck|Result|NewProblem|Part|Hold'.split('|');   // Part: S0 (contract ml2.x2, EV49 open item 1); Hold: ml2.x5 (ml2-gaps ruling 2)
ok(eq(EV.KINDS.slice().sort(), DESIGN_KINDS.slice().sort()), 'the kinds are exactly the design list (' + EV.KINDS.length + ')');
const FIELDS_EV = ['id', 'kind', 'at', 'src_msg', 'span', 'problem_id', 'by', 'run', 'payload', 'derive', 'supersedes'];
const e0 = EV.event('Calc', { id: 'ev_t_1', at: atOf(0), src_msg: 'm1', span: 'x', problem_id: 'p1', by: 'extractor@t', run: 't', payload: { rid: 't#c1', expr: '$1+$2', inputs: ['a', 'b'], result: '3' }, derive: { inputs: ['a', 'b'], result: '3', expr: '$1+$2' } });
ok(eq(Object.keys(e0).sort(), FIELDS_EV.slice().sort()), 'an event has exactly the design fields');
ok(eq(EV.check(e0), []), 'a well-formed Calc passes check()');
ok(EV.check(Object.assign({}, e0, { kind: 'Nope' })).length > 0, 'an unknown kind fails check()');
ok(EV.check(Object.assign({}, e0, { derive: null })).length > 0, 'a Calc without derive fails check()');
ok(EV.check(Object.assign({}, e0, { derive: { inputs: 'a', result: '3', expr: '$1' } })).length > 0, 'derive.inputs must be a list');
ok(EV.check(EV.event('Undo', { id: 'ev_t_2', at: atOf(0), payload: {} })).length > 0, 'an Undo without supersedes fails check()');
ok(EV.check(EV.event('Datum', { id: '9x', at: atOf(0), payload: { rid: 'd' } })).length > 0, 'an event id must start with a letter');
let threw = false; try { EV.event('Nope', {}); } catch (e) { threw = true; } ok(threw, 'EV.event refuses an unknown kind');
{ // provenance and derivation of every event made from an eval case
  let nEv = 0, bad = [];
  for (const c of STALE_CASES.concat(RETRACT_CASES)) {
    const r = replayCase(c);
    r.x.events.forEach(e => { nEv++; if (!e.src_msg || e.src_msg !== c.context.msg.id) bad.push(c.id + ' ' + e.id + ' src_msg'); if (EV.check(e).length) bad.push(c.id + ' ' + e.id + ' ' + EV.check(e).join(';'));
      if (e.kind === 'Calc' && !(e.derive && Array.isArray(e.derive.inputs) && typeof e.derive.expr === 'string')) bad.push(c.id + ' ' + e.id + ' derive');
      if (!('problem_id' in e)) bad.push(c.id + ' problem_id'); if (e.span && !V.spanIn(e.span, c.context.msg.text)) bad.push(c.id + ' ' + e.id + ' span not hers'); });
    r.base.forEach(e => { if (EV.check(e).length) bad.push(c.id + ' base ' + e.id + ' ' + EV.check(e).join(';')); });
  }
  ok(!bad.length && nEv > 0, 'every event from the eval cases carries src_msg = her message, an exact span, problem_id, and passes check() (' + nEv + ' events)' + (bad.length ? ': ' + bad.slice(0, 5).join(' | ') : ''));
}

/* ================= 2. eval-stale ================= */
section('eval-stale');
let nStaleCases = 0;
for (const c of STALE_CASES.filter(c => c.stale)) {
  nStaleCases++;
  const r = replayCase(c), st = EV.state(r.log);
  ok(!r.x.dropped.length, c.id + ': nothing dropped by the verifier' + (r.x.dropped.length ? ' — ' + J(r.x.dropped) : ''));
  const got = EV.staleIds(st);
  ok(eq(got, c.stale.slice().sort()), c.id + ': store stale ' + J(got) + ' = label ' + J(c.stale.slice().sort()));
  const seeds = (expand(c).retract || []).filter(x => x.mode === 'fix' && x.target.id).map(x => x.target.id);
  ok(eq(got, runnerReach(EV.graph(st), seeds)), c.id + ': store stale = the runner\'s reachability over the store graph');
  // every stale calc carries the page's stale mark shape and a recompute over CURRENT inputs
  st.calcs.filter(x => x.stale).forEach(x => ok(typeof x.stale.frag === 'string' && typeof x.stale.fix === 'string' && x.stale.at && Array.isArray(x.stale.nums) && x.stale.nums.length === 1 && 'v' in x.stale.nums[0] && 're' in x.stale.nums[0], c.id + ': stale mark shape on ' + x.id));
  // nothing outside the reachable set is marked
  const all = [].concat(st.calcs, st.plans, st.results, st.steps).filter(x => x.stale).map(x => x.id).sort();
  ok(eq(all, got), c.id + ': no record outside the reachable set is marked');
}
{ // the recompute proposal of a stale chain uses the current inputs (st_145: hall 60 ⇒ 80; 80×120 = 9600; 9600/2000 = 4.8)
  const c = STALE_CASES.find(x => x.id === 'calc_stale-st_145'); const st = EV.state(replayCase(c).log);
  const w = st.calcs.find(x => x.id === 'cl_w'), n = st.calcs.find(x => x.id === 'cl_n');
  ok(w && w.stale && w.stale.nums[0].v === 7200 && w.stale.nums[0].re === 9600 && n && n.stale && n.stale.nums[0].re === 4.8, 'st_145: the chain recompute is 9600 then 4.8 over the CURRENT inputs (no ratio)');
  const rs = st.results.find(x => x.id === 'rs_4'); ok(rs && rs.stale && eq(rs.stale.nums, []), 'st_145: a result citing a stale calc is stale, with no number to propose');
}
{ // st_158: two data hold 12 in two problems; only the corrected one's dependents are stale (no digit matching)
  const c = STALE_CASES.find(x => x.id === 'calc_stale-st_158'); const st = EV.state(replayCase(c).log);
  ok(eq(EV.staleIds(st), []) && st.data.find(x => x.id === 'dt_b12').value === '13' && st.data.find(x => x.id === 'dt_a12').value === '12', 'st_158: correcting B\'s 12 leaves A\'s calc on 12 fresh');
}
ok(nStaleCases === 15, 'all 15 labelled stale cases ran (' + nStaleCases + ')');

/* ================= 3. eval-restore ================= */
section('eval-restore');
let nApplied = 0, nRestore = 0, nNone = 0, nAsk = 0;
for (const c of RETRACT_CASES.concat(STALE_CASES)) {
  const r = replayCase(c), exp = expand(c), s0 = EV.state(r.base), s1 = EV.state(r.log);
  const fold = EV.fold(r.log), fixes = (exp.retract || []).filter(x => x.mode === 'fix'), undos = (exp.retract || []).filter(x => x.mode === 'undo');
  const corrEv = r.x.events.filter(e => e.kind === 'Correction'), undoEv = r.x.events.filter(e => e.kind === 'Undo');
  if (!(exp.retract || []).length) {
    nNone++;
    ok(!corrEv.length && !undoEv.length, c.id + ': no retract in the label ⇒ no Correction / Undo event');
    const unc = (exp.uncertain || []).filter(u => u.field === 'retract');
    if (unc.length) { nAsk++; ok(r.x.asks.some(a => a.field === 'retract'), c.id + ': uncertain retract ⇒ one closed question in asks'); ok(eq(s0.data, s1.data), c.id + ': uncertain ⇒ nothing changes until she answers'); }
    continue;
  }
  ok(corrEv.length === fixes.length && undoEv.length === undos.length, c.id + ': one event per labelled retract (' + corrEv.length + '+' + undoEv.length + ')');
  corrEv.forEach(e => {
    const t = fold.trail.find(x => x.ev === e.id); ok(!!t, c.id + ': the correction is in the trail');
    if (t && t.status === 'applied') {
      nApplied++;
      const back = EV.takeBack(r.log, e.id, { at: atOf(1), by: 'her', run: 'tb' });
      ok(eq(EV.state(back), EV.state(r.log.filter(x => x.id !== e.id))), c.id + ': taking ' + e.id + ' back = the log without it');
      const others = r.x.events.filter(x => x.id !== e.id);
      ok(eq(EV.state(back), others.length ? EV.state(r.base.concat(others)) : s0), c.id + ': taking ' + e.id + ' back restores exactly the fold of everything else' + (others.length ? ' (' + others.length + ' other events of the same message stay)' : ' = the fold before the message')); nRestore++;
      const tb2 = EV.takeBack(back, back[back.length - 1].id, { at: atOf(2), by: 'her', run: 'tc' });
      ok(eq(EV.state(tb2), s1), c.id + ': taking the take-back back re-applies the correction exactly');
    }
  });
  if (c.id === 'retract-r29_088') ok(fold.trail.some(t => t.status === 'refused') && s1.asks.length === 1, c.id + ': a calc fix that cannot be re-derived from its inputs is refused with ONE closed question');
  if (c.id === 'retract-r29_083') ok(eq(EV.staleIds(s1), []), c.id + ': the window count has no calc edge ⇒ nothing stale');
}
{ // the undo case: «همون ۴ درست بود» ⇒ the log is replayed without corr1 ⇒ width 4 and every derived value as before
  const c = RETRACT_CASES.find(x => x.id === 'retract-r29_097'), r = replayCase(c), st = EV.state(r.log);
  const u = r.x.events.find(e => e.kind === 'Undo'), corr1 = r.base.find(e => e.kind === 'Correction' && e.payload.corr_id === 'corr1');
  ok(u && corr1 && u.supersedes === corr1.id, 'r29_097: the Undo supersedes the Correction event of corr1');
  ok(st.data.find(x => x.id === 'dt_w').value === '4', 'r29_097: width restored to 4 (her fix_value)');
  ok(eq(st, EV.state(r.base.filter(e => e.id !== corr1.id))), 'r29_097: the restore = the fold of the log without corr1, exactly');
  ok(!st.corrections.some(x => x.id === 'corr1') && st.data.find(x => x.id === 'dt_w').corr.length === 0, 'r29_097: the taken-back correction leaves no row in the state');
  ok(EV.fold(r.log).trail.some(t => t.ev === corr1.id && t.status === 'undone'), 'r29_097: the trail keeps the taken-back correction (nothing is erased)');
  const bad = JSON.parse(J(c)); bad.context.msg.text = 'نه ببخشید، همون ۵ درست بود'; bad.expect.retract[0].span = 'همون ۵ درست بود'; bad.expect.retract[0].fix_value = '5'; bad.expect.retract[0].fix_span = '۵';
  const rb = replayCase(bad); ok(!rb.x.events.some(e => e.kind === 'Undo') && rb.x.asks.length === 1 && /take-back gives 4/.test(rb.x.dropped[0].reason), 'r29_097 variant: an undo whose stated value disagrees with the replay is not booked; one closed question');
}
{ // calc_wrong: her wrong line is booked with her numbers and the page's ✗ (ok:false), never corrected silently
  for (const c of STALE_CASES.filter(c => c.calc_wrong)) (() => {
    const rr = replayCase(c), st = EV.state(rr.log);
    if ((c.expect.uncertain || []).some(u => u.field === 'calc')) { ok(!st.calcs.some(x => /^r1#/.test(x.id)) && rr.x.asks.some(a => a.field === 'calc'), c.id + ': calc marked uncertain ⇒ no calc booked, one closed question'); return; }
    c.calc_wrong.forEach(id => { const lab = c.expect.calc.find(y => y.id === id), x = st.calcs.find(y => y.id === 'r1#' + id), want = V.withinStep(Number(x && x.value), Number(lab.result), lab.result_span);
      ok(x && x.exact === false && x.result === lab.result && x.ok === want && want === false, c.id + ': her wrong calc ' + id + ' keeps her result, exact:false, ok:false (R1: a calc_wrong label is never a correct rounding) (' + (x && x.ok) + ')');
      const fed = EV.feeds(expand(c), id); ok(fed === rr.x.asks.some(a => a.kind === 'round' && a.i === id), c.id + ': her wrong calc ' + id + ' asks one closed question iff it feeds a result or a verdict (' + fed + ')'); });
  })();
}
console.log('eval-restore: ' + nApplied + ' applied corrections, ' + nRestore + ' exact restores, ' + nNone + ' cases with no retract (' + nAsk + ' asks)');

/* ---------- every case of the eval set through the store (938 at S2): it folds, twice the same, no no-op row, every take-back exact ---------- */
{
  let nAll = 0, nEvAll = 0, nTb = 0; const refusedAll = [], droppedAll = [];
  for (const f of fs.readdirSync(path.join(DIR, 'cases')).filter(x => /\.json$/.test(x)).sort()) for (const c of loadCases(f)) {
    nAll++; let r; try { r = replayCase(c); } catch (e) { ok(false, c.id + ': the store threw ' + e.message); continue; }
    nEvAll += r.x.events.length; r.x.dropped.forEach(d => droppedAll.push(c.id + ' ' + d.field + ': ' + d.reason));
    const fo = EV.fold(r.log); fo.trail.filter(t => t.status === 'refused' && r.x.events.some(e => e.id === t.ev)).forEach(t => refusedAll.push(c.id + ' ' + t.kind + ': ' + t.reason));
    if (fo.trail.some(t => /^malformed/.test(t.reason || '')) || r.x.events.some(e => EV.check(e).length)) ok(false, c.id + ': a malformed event');
    if (!eq(EV.state(r.log), fo.state) || !noNoop(fo.state)) ok(false, c.id + ': fold twice / no-op row');
    fo.trail.filter(t => t.status === 'applied' && t.kind === 'Correction').forEach(t => { nTb++; if (!eq(EV.state(EV.takeBack(r.log, t.ev, { at: atOf(5), run: 'ta' })), EV.state(r.log.filter(e => e.id !== t.ev)))) ok(false, c.id + ': take-back of ' + t.ev + ' is not the replay without it'); });
  }
  ok(nAll >= 938, 'every eval case went through the store (' + nAll + ')');
  console.log('eval-all: ' + nAll + ' cases, ' + nEvAll + ' events, ' + nTb + ' take-backs exact; dropped by the verifier ' + droppedAll.length + ', refused at fold ' + refusedAll.length + ':\n  ' + droppedAll.concat(refusedAll).join('\n  '));
}

/* ================= 4. units ================= */
section('units');
function oneDatum(value, unit) { return [EV.event('Datum', { id: 'ev_u_1', at: atOf(0), src_msg: 'm0', span: '', by: 'page', run: 'u', payload: { rid: 'd1', name: 'q', value: value, unit: unit } }),
  EV.event('Calc', { id: 'ev_u_2', at: atOf(1), src_msg: 'm0', by: 'page', run: 'u', payload: { rid: 'c1', expr: '$1*2', inputs: ['d1'], result: String(Number(value) * 2) }, derive: { inputs: ['d1'], result: String(Number(value) * 2), expr: '$1*2' } })]; }
function corr(fixSpan, fixValue, k) { return EV.event('Correction', { id: 'ev_u_c' + (k || 1), at: atOf(2 + (k || 1)), src_msg: 'm1', span: fixSpan, by: 'extractor@t', run: 'u', payload: { corr_id: 'cr' + (k || 1), mode: 'fix', target: { kind: 'datum', id: 'd1', msg_id: '', old_span: '' }, fix_span: fixSpan, fix_value: fixValue, rests: [] } }); }
function outcome(log) { const f = EV.fold(log), t = f.trail.filter(x => x.kind === 'Correction').pop(); return { st: f.state, t: t }; }
const UNIT_CASES = [
  // [datum value, datum unit, her fix span, fix value, expected status, expected new value]
  ['500000', 'تومان', '۵ میلیون ریال', '5000000', 'refused', '500000'],          // same amount in rial ⇒ no-op, no row, nothing stale
  ['500000', 'تومان', '۶ میلیون ریاله', '6000000', 'applied', '600000'],         // rial ⇒ toman, exactly
  ['500000', 'تومن', '۵۰۰ هزار تومان', '500000', 'refused', '500000'],            // spelling variants of one unit
  ['14', 'روز', '۲ هفته', '2', 'refused', '14'],                                    // two weeks = fourteen days
  ['14', 'روز', '۳ هفته', '3', 'applied', '21'],
  ['18', 'ماه', '۱٫۵ سال', '1.5', 'refused', '18'],                                 // a year and a half = 18 months
  ['18', 'ماه', '۲ سال', '2', 'applied', '24'],
  ['30', 'روز', '۱ ماه', '1', 'refused', '30'],                                     // a month is not a fixed number of days ⇒ ask, never 30
  ['100', 'دلار', '۵ میلیون تومان', '5000000', 'refused', '100'],                  // a market rate is not a closed class ⇒ ask
  ['30', 'سانت', '۰٫۴ متر', '0.4', 'applied', '40'],                                // metre ⇒ centimetre
  ['2', 'کیلو', '۲۰۰۰ گرم', '2000', 'refused', '2'],
  ['12', 'متر', '۱۳ متره', '13', 'applied', '13'],                                   // her copula suffix on the unit
  ['12', '', '۱۳ متر', '13', 'applied', '13'],                                       // a unit named for the first time
  ['12', 'متر', '۱۲', '12', 'refused', '12'],                                        // the same number ⇒ no-op
  ['12', 'متر', '', '', 'refused', '12'],                                            // an empty fix ⇒ no row
];
UNIT_CASES.forEach(([v, u, fs_, fv, status, nv], i) => {
  const o = outcome(oneDatum(v, u).concat([corr(fs_, fv)])), d = o.st.data[0];
  ok(o.t && o.t.status === status, 'units ' + i + ' «' + fs_ + '» on ' + v + ' ' + u + ': ' + status + ' (got ' + (o.t && o.t.status) + (o.t && o.t.reason ? ': ' + o.t.reason : '') + ')');
  ok(d.value === nv, 'units ' + i + ': value ' + nv + ' (got ' + d.value + ')');
  ok(status === 'applied' ? d.corr.length === 1 && o.st.calcs[0].stale : d.corr.length === 0 && !o.st.calcs[0].stale && !o.st.corrections.length, 'units ' + i + ': ' + (status === 'applied' ? 'one row and the calc is stale' : 'no row and nothing stale'));
});
{ const o = outcome(oneDatum('30', 'روز').concat([corr('۱ ماه', '1')])); ok(o.st.asks.length === 1 && /incommensurable/.test(o.t.reason), 'day ⇄ month asks once (incommensurable), never assumes 30 days'); }
{ const o = outcome(oneDatum('100', 'دلار').concat([corr('۵ میلیون تومان', '5000000')])); ok(o.st.asks.length === 1, 'dollar ⇄ toman asks once'); }
{ const o = outcome(oneDatum('500000', 'تومان').concat([corr('۵ میلیون ریال', '5000000')])); ok(o.st.asks.length === 0 && /no-op/.test(o.t.reason), 'toman ⇄ rial same amount: a no-op, not a question'); }
{ const o = outcome(oneDatum('12', 'متر').concat([corr('۱۳ متر و ۲۰ سانت', '13.2')])); ok(o.t.status === 'refused' && o.st.asks.length === 1, 'two units in one fix ⇒ refused with one question (the store does not pick one)'); }
{ const o = outcome(oneDatum('', 'متر').concat([corr('۱۳ متر', '13')])); ok(o.t.status === 'applied' && o.st.data[0].value === '13' && o.st.data[0].corr.length === 0 && !o.st.corrections.length && o.st.calcs[0].stale, 'a first value (no old one) is booked without a row — never «(corrected ⇐ «»)» — and its dependents are stale'); }
{ const o = outcome(oneDatum('500000', 'تومان').concat([corr('۶ میلیون ریاله', '6000000')])); ok(o.st.calcs[0].stale.nums[0].re === 1200000, 'the recompute uses the converted value (600000 × 2)'); }

/* ================= 5. properties ================= */
section('properties');
const SEED = Number(process.env.LLA_ML2_SEED || 20261223);
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const R = rng(SEED);
const ri = n => Math.floor(R() * n), pick = a => a[ri(a.length)];
const UNITS = [['تومان', 'ریال', 10], ['روز', 'هفته', 1 / 7], ['ماه', 'سال', 1 / 12], ['سانت', 'متر', 0.01], ['', '', 1]];
const EXPRS = [k => Array.from({ length: k }, (_, i) => '$' + (i + 1)).join('+'), k => Array.from({ length: k }, (_, i) => '$' + (i + 1)).join('*'), k => k === 1 ? '$1*3' : '$1-$2', k => '(' + Array.from({ length: k }, (_, i) => '$' + (i + 1)).join('+') + ')*2'];
let evn = 0; const nid = () => 'ev_g_' + (++evn);
// a random graph: data, calcs over earlier nodes, plans/results citing calcs
function randGraph(nD, nC, nX, seq) {
  const ev = [], vals = {}, units = {}, ids = [];
  for (let i = 0; i < nD; i++) { const id = 'd' + i, u = pick(UNITS), v = 1 + ri(40); vals[id] = v; units[id] = u[0]; ids.push(id);
    ev.push(EV.event('Datum', { id: nid(), at: atOf(seq.k++), src_msg: 'm' + i, span: '', problem_id: pick(['p1', 'p2']), by: 'page', run: 'g', payload: { rid: id, name: id, value: String(v), unit: u[0] } })); }
  const calcIds = [];
  for (let i = 0; i < nC; i++) { const k = 1 + ri(Math.min(3, ids.length)), ins = []; while (ins.length < k) { const x = pick(ids); if (ins.indexOf(x) < 0) ins.push(x); }
    const expr = pick(EXPRS)(ins.length), res = V.evalExpr(expr, ins.map(x => vals[x])), id = 'c' + i; vals[id] = res; ids.push(id); calcIds.push(id);
    ev.push(EV.event('Calc', { id: nid(), at: atOf(seq.k++), src_msg: 'mc' + i, span: '', problem_id: 'p1', by: 'page', run: 'g', payload: { rid: id, expr: expr, inputs: ins, result: String(res), approx: false }, derive: { inputs: ins, result: String(res), expr: expr } })); }
  for (let i = 0; i < nX && calcIds.length; i++) { const ins = [pick(calcIds)], kind = pick(['Plan', 'Result']), id = (kind === 'Plan' ? 'pl' : 'rs') + i;
    ev.push(EV.event(kind, { id: nid(), at: atOf(seq.k++), src_msg: 'mx' + i, span: '', problem_id: 'p1', by: 'page', run: 'g', payload: kind === 'Plan' ? { rid: id, text: 'plan ' + i, when: { span: '', hour: '', iso: '' } } : { rid: id, kind: 'final', value: '', step: '' }, derive: { inputs: ins, result: '', expr: '' } })); }
  return { ev, vals, units, data: ids.filter(x => x[0] === 'd'), calcs: calcIds };
}
// a random correction of a datum: a real change, a no-op (same value / same amount in a commensurable unit / empty), or an incommensurable unit
function randCorr(g, cur, seq, kindHint) {
  const d = pick(g.data), u = g.units[d], v = cur[d], r = R(), row = UNITS.find(x => x[0] === u) || ['', '', 1];
  let span = '', fv = '', expect = 'applied', nv = v;
  const kind = kindHint || (r < 0.45 ? 'change' : r < 0.6 ? 'same' : r < 0.72 ? 'conv' : r < 0.82 ? 'convsame' : r < 0.9 ? 'empty' : 'incomm');
  if (kind === 'change') { nv = v + 1 + ri(30); fv = String(nv); span = String(nv) + (u ? ' ' + u : ''); }
  else if (kind === 'same') { fv = String(v); span = String(v); expect = 'refused'; }
  else if (kind === 'empty') { expect = 'refused'; }
  else if ((kind === 'conv' || kind === 'convsame') && row[1]) { const base = kind === 'conv' ? v + 1 + ri(30) : v; const w = +(base * row[2]).toPrecision(12); fv = String(w); span = w + ' ' + row[1]; nv = base; expect = kind === 'conv' ? 'applied' : 'refused'; }
  else if (kind === 'incomm' && u && u !== 'تومان') { fv = '7'; span = '7 دلار'; expect = 'refused'; }
  else { nv = v + 1 + ri(30); fv = String(nv); span = String(nv); }
  if (expect === 'applied' && V.numEq(nv, v)) expect = 'refused';
  const e = EV.event('Correction', { id: nid(), at: atOf(seq.k++), src_msg: 'mk' + seq.k, span: span, problem_id: 'p1', by: 'extractor@g', run: 'g', payload: { corr_id: 'k' + seq.k, mode: 'fix', target: { kind: 'datum', id: d, msg_id: '', old_span: '' }, fix_span: span, fix_value: fv, rests: [] } });
  return { e, d, nv, expect };
}
// the independent oracle of take-back: an Undo is active unless an active later Undo supersedes it; undone events and every Undo are dropped
function effective(log) {
  const byId = {}; log.forEach((e, i) => { byId[e.id] = i; });
  const memo = {};
  function undone(id) { if (id in memo) return memo[id]; memo[id] = false; memo[id] = log.some(u => u.kind === 'Undo' && u.supersedes === id && byId[u.id] > byId[id] && !undone(u.id)); return memo[id]; }
  return log.filter(e => e.kind !== 'Undo' && !undone(e.id));
}
// the independent oracle of staleness: N is stale iff an input changed after N was (re)defined, or an input is stale — computed by BFS
function oracleStale(log, fold) {
  const seqOf = {}; log.forEach((e, i) => { seqOf[e.id] = i; });
  const applied = fold.trail.filter(t => t.status === 'applied');
  const nodes = {}, lastChange = {};
  effective(log).forEach(e => { const rid = e.payload && e.payload.rid; if (rid && (e.kind === 'Datum' || e.derive)) { nodes[rid] = { id: rid, inputs: (e.derive && e.derive.inputs) || [], def: seqOf[e.id] }; lastChange[rid] = seqOf[e.id]; } });
  applied.forEach(t => { if (nodes[t.target]) { lastChange[t.target] = Math.max(lastChange[t.target], seqOf[t.ev]); nodes[t.target].def = Math.max(nodes[t.target].def, seqOf[t.ev]); } });
  const direct = Object.values(nodes).filter(n => n.inputs.some(i => nodes[i] && lastChange[i] > n.def)).map(n => n.id);
  const graph = Object.values(nodes);
  return [...new Set(direct.concat(runnerReach(graph, direct)))].sort();
}
const P = { P1: 0, P2a: 0, P2b: 0, P3: 0, P4: 0, P5: 0 };
function noNoop(st) {
  const rows = [].concat(...[].concat(st.data, st.calcs, st.plans, st.guesses, st.steps, st.deadlines, st.fcasts).map(x => x.corr || [])).concat(st.corrections);
  /* ml2-b4: a fix of the OPERATION with the same result (fix_expr: «I swapped the operands», calc_stale-f2_034 under the adopted ruled label)
     changes the line's expression and verdict — its record row carries expr {old, new}; it and its corrections row (same event) are no no-op */
  const exprFix = new Set(rows.filter(r => r.expr && r.expr.old !== r.expr.new).map(r => r.by));
  return rows.every(r => exprFix.has(r.by) || (r.new !== '' && r.new != null && r.old !== '' && r.old != null && r.old !== r['new'] && !(r.old !== '' && !isNaN(Number(r.old)) && !isNaN(Number(r['new'])) && V.numEq(Number(r.old), Number(r['new'])))));
}
const N_RANDOM = Number(process.env.LLA_ML2_N || 400);
for (let t = 0; t < N_RANDOM; t++) {
  const seq = { k: 0 }, g = randGraph(2 + ri(6), 1 + ri(7), ri(3), seq);
  let log = g.ev.slice(); const cur = Object.assign({}, g.vals);
  // P2a: one real change ⇒ stale set = plain reachability from the corrected datum
  { const one = randCorr(g, cur, seq, 'change'), L1 = log.concat([one.e]), st1 = EV.state(L1);
    ok(eq(EV.staleIds(st1), runnerReach(EV.graph(EV.state(log)), [one.d])), 'P2a #' + t + ': one correction of ' + one.d + ' ⇒ stale = reachability'); P.P2a++;
    // P5: relabel every datum value ×7 (and the fix): the stale set is the same — the store reads edges, not digits
    const relab = L1.map(e => { const x = clone(e); if (x.kind === 'Datum') x.payload.value = String(Number(x.payload.value) * 7); if (x.kind === 'Correction') { x.payload.fix_value = String(Number(x.payload.fix_value) * 7); x.payload.fix_span = x.payload.fix_value; } if (x.kind === 'Calc') { x.payload.result = ''; x.derive.result = ''; } return x; });
    ok(eq(EV.staleIds(EV.state(relab)), EV.staleIds(st1)), 'P5 #' + t + ': relabelled values ⇒ the same stale set'); P.P5++; }
  // a random sequence of corrections with interleaved new calcs, then random take-backs
  const nK = 1 + ri(6); const corrs = [];
  for (let k = 0; k < nK; k++) {
    const c = randCorr(g, cur, seq); log.push(c.e); corrs.push(c);
    const tr = EV.fold(log).trail.find(x => x.ev === c.e.id);
    ok(tr && tr.status === c.expect, 'P4 #' + t + '.' + k + ': ' + c.e.payload.fix_span + ' on ' + c.d + ' (' + cur[c.d] + ' ' + g.units[c.d] + ') ⇒ ' + c.expect + ' (got ' + (tr && tr.status) + (tr && tr.reason ? ': ' + tr.reason : '') + ')'); P.P4++;
    if (tr && tr.status === 'applied') cur[c.d] = c.nv;
    if (R() < 0.3 && g.calcs.length) { const ins = [pick(g.calcs.concat(g.data))], id = 'n' + t + '_' + k; log.push(EV.event('Calc', { id: nid(), at: atOf(seq.k++), src_msg: 'mn', span: '', problem_id: 'p1', by: 'page', run: 'g', payload: { rid: id, expr: '$1+1', inputs: ins, result: '' }, derive: { inputs: ins, result: '', expr: '$1+1' } })); g.calcs.push(id); }
  }
  const nU = ri(4);
  for (let k = 0; k < nU; k++) { const targets = log.filter(e => e.kind === 'Correction' || e.kind === 'Undo'); if (!targets.length) break; log = EV.takeBack(log, pick(targets).id, { at: atOf(seq.k++), by: 'her', run: 'tb' + k }); }
  const f = EV.fold(log), st = f.state;
  // P1: take-back = replay without
  ok(eq(st, EV.state(effective(log))), 'P1 #' + t + ': fold(log with ' + nU + ' take-backs) = fold(the log without the taken-back events)'); P.P1++;
  // P2b: staleness = the independent oracle
  ok(eq(EV.staleIds(st), oracleStale(log, f)), 'P2b #' + t + ': stale ' + J(EV.staleIds(st)) + ' = oracle ' + J(oracleStale(log, f))); P.P2b++;
  // P3: twice, and the log untouched
  const before = J(log); const again = EV.state(log); ok(eq(again, st) && J(log) === before && eq(EV.state(clone(log)), st), 'P3 #' + t + ': folding twice (and a copy) gives the same state; the log is not mutated'); P.P3++;
  // P4: no no-op row anywhere
  ok(noNoop(st), 'P4 #' + t + ': no no-op correction row'); P.P4++;
}
// the same properties on the eval graphs: random correction sequences over each labelled case's open graph, then random take-backs
let nEvalProp = 0;
for (const c of STALE_CASES.concat(RETRACT_CASES).filter(c => c.context.open && (c.context.open.data || []).length)) {
  for (let rep = 0; rep < 5; rep++) {
    const r = replayCase(c); let log = r.log.slice(); const dataIds = EV.state(log).data.map(x => x.id); const seq = { k: 10 };
    for (let k = 0; k < 1 + ri(4); k++) { const st = EV.state(log), d = pick(dataIds), x = st.data.find(y => y.id === d), v = Number(x.value || 0), same = R() < 0.25, nv = same ? v : v + 1 + ri(9);
      log.push(EV.event('Correction', { id: nid(), at: atOf(seq.k++), src_msg: 'me', span: String(nv), problem_id: x.problem_id || '', by: 'extractor@g', run: 'e', payload: { corr_id: 'e' + seq.k, mode: 'fix', target: { kind: 'datum', id: d, msg_id: '', old_span: '' }, fix_span: String(nv), fix_value: String(nv), rests: [] } })); }
    const one = log.slice(0, r.log.length + 1), f1 = EV.fold(one), t1 = f1.trail.filter(t => t.status === 'applied');
    if (t1.length && r.log.length === r.base.length) ok(eq(EV.staleIds(f1.state), runnerReach(EV.graph(f1.state), t1.map(t => t.target)).concat([]).sort()), c.id + ' rep ' + rep + ': eval graph, one correction ⇒ stale = reachability');
    for (let k = 0; k < ri(3); k++) { const ts = log.slice(r.base.length).filter(e => e.kind === 'Correction' || e.kind === 'Undo'); if (!ts.length) break; log = EV.takeBack(log, pick(ts).id, { at: atOf(seq.k++), by: 'her', run: 'eb' + k }); }
    const f = EV.fold(log);
    ok(eq(f.state, EV.state(effective(log))), c.id + ' rep ' + rep + ': eval graph take-backs = replay without');
    ok(eq(EV.staleIds(f.state), oracleStale(log, f)), c.id + ' rep ' + rep + ': eval graph stale = oracle');
    ok(noNoop(f.state) && eq(EV.state(log), f.state), c.id + ' rep ' + rep + ': no no-op row; folding twice is the same');
    nEvalProp++;
  }
}
console.log('properties: seed ' + SEED + ', ' + N_RANDOM + ' random graphs — P1 take-back ' + P.P1 + ', P2a one-correction reachability ' + P.P2a + ', P2b oracle ' + P.P2b + ', P3 fold twice ' + P.P3 + ', P4 no-op ' + P.P4 + ', P5 digit-blind ' + P.P5 + '; eval-graph runs ' + nEvalProp);

/* ================= 5b. contract ml2.x2 (S0; rounding item 4 revised by R1 at S4): Part, uncertain tiers, held items, rounding signal, calc re-derivation, derivation and day fixes, moved / cancelled deadlines ================= */
section('s0');
{
  const T0 = TODAY;
  const mk = (text, open, expect, extra) => Object.assign({ id: 's0', context: Object.assign({ today: { iso: T0 }, msg: { id: 'm', text: text }, open: open || {} }, extra || {}), expect: expect });
  const run = (c, log0) => { const base = log0 || EV.fromOpen(c.context.open || {}, { at: atOf(-60), run: 'open' }); const x = EV.fromExtract(expand(c), c.context, { at: atOf(0), run: 'r1', G: G, log: base }); return { base, x, log: base.concat(x.events), st: EV.state(base.concat(x.events)) }; };
  // 1. Part: the stated unknown / conditions / whole become Part events on the message's problem
  let r = run(mk('مجهول: تعدادِ مسیرها؛ شرط: فقط راست و بالا. کلش اینه: از A به B چند راه هست؟', { problems: [{ id: 'p1', title: 'مسیرها' }] },
    { problem_ref: 'p1', parts: { unknown: ['تعدادِ مسیرها'], conditions: ['فقط راست و بالا'], whole: 'از A به B چند راه هست؟', data: [] } }));
  ok(r.x.events.filter(e => e.kind === 'Part').length === 3 && eq(r.st.parts.map(x => x.role), ['unknown', 'condition', 'whole']) && r.st.parts.every(x => x.problem_id === 'p1'), 'Part: three parts booked on p1 (unknown, condition, whole)');
  ok(!r.x.skipped.some(s => /no event kind/.test(s.reason)), 'Part: nothing is skipped for want of an event kind any more');
  // 2. uncertain tiers: irreversible / asking fields ask; reversible fields are a quiet hold
  const two = { fcasts: [{ id: 'fc_1', text: 'الف', p: 60 }, { id: 'fc_2', text: 'ب', p: 40 }] };
  r = run(mk('الان ۸۰ درصد.', two, { uncertain: [{ field: 'fcast_update', span: 'الان ۸۰ درصد', options: ['الف', 'ب'] }] }));
  ok(r.x.asks.length === 0 && r.x.skipped.some(s => /quiet hold/.test(s.reason)) && r.st.fcasts.every(f => f.pHist.length === 0), 'uncertain fcast_update (reversible): nothing booked, no page question');
  r = run(mk('انجامش دادم.', { plans: [{ id: 'pl1', text: 'الف' }, { id: 'pl2', text: 'ب' }] }, { uncertain: [{ field: 'plan_done', span: 'انجامش دادم', options: ['الف', 'ب'] }] }));
  ok(r.x.asks.length === 1 && r.x.asks[0].kind === 'which', 'uncertain plan_done (irreversible): ONE closed question');
  r = run(mk('فکر کنم ۷۰ درصد کارتن‌ها تا جمعه بسته میشن', {}, { uncertain: [{ field: 'fcast', span: '۷۰ درصد کارتن‌ها تا جمعه بسته میشن', options: ['سهم', 'اطمینان'] }] }));
  ok(r.x.asks.length === 1, 'uncertain fcast with two readings of her number (share vs confidence): ONE closed question (ruling R29 #184)');
  r = run(mk('پیش‌بینی می‌کنم تا جمعه تموم شه', {}, { uncertain: [{ field: 'fcast', span: 'پیش‌بینی می‌کنم تا جمعه تموم شه', options: ['چند درصد؟'] }] }));
  ok(r.x.asks.length === 0 && r.st.fcasts.length === 0, 'a numberless forecast: not booked and the page asks nothing (ruling R23 #179)');
  r = run(mk('تموم شد بالاخره!', { deadlines: [{ id: 'd1', what: 'الف', date: T0 }, { id: 'd2', what: 'ب', date: T0 }] }, { uncertain: [{ field: 'deadline_done', span: 'تموم شد بالاخره', options: ['الف', 'ب'] }] }));
  ok(r.x.asks.length === 1 && r.st.deadlines.every(d => !d.done), 'uncertain deadline_done (new enum value): ONE closed question, nothing closed');
  // 3. problem_ref uncertain: problem-bound items without a problem of their own are held
  r = run(mk('این یکی رو حل کردم، جوابش ۱۲ شد.', { problems: [{ id: 'p1', title: 'الف' }, { id: 'p17', title: 'ب' }] },
    { uncertain: [{ field: 'problem_ref', span: 'این یکی رو حل کردم', options: ['الف', 'ب'] }], results: [{ span: 'جوابش ۱۲ شد', kind: 'final', value: '12', step: '' }] }));
  ok(r.st.results.length === 0 && r.x.skipped.some(s => s.field === 'results' && /held/.test(s.reason)) && r.x.asks.length === 1, 'problem_ref uncertain: the result is held (not booked on a guess) and one «which problem» question');
  r = run(mk('این یکی رو حل کردم، جوابش ۱۲ شد.', { problems: [{ id: 'p1', title: 'الف' }, { id: 'p17', title: 'ب' }] },
    { uncertain: [{ field: 'problem_ref', span: 'این یکی رو حل کردم', options: ['الف', 'ب'] }], results: [{ span: 'جوابش ۱۲ شد', kind: 'final', value: '12', step: '', problem_ref: 'p17' }] }));
  ok(r.st.results.length === 1 && r.st.results[0].problem_id === 'p17', 'an item that names its own problem is booked there');
  // 4. rounding (ruling R1, S4: the correct rounding at her last digit; her sign is evidence, not a requirement)
  const cr = (text, span, rs, res, ap, aps, more) => run(mk(text, {}, Object.assign({ calc: [{ id: 'c1', span: span, expr: '8/3', inputs: [], result: res, result_span: rs, approx: ap, approx_span: aps }] }, more || {})));
  r = cr('۸ ÷ ۳ = ۳ تا میله', '۸ ÷ ۳ = ۳ تا میله', '۳ تا', '3', false, '');
  ok(r.st.calcs[0].exact === false && r.st.calcs[0].ok === true && r.st.calcs[0].rounded === true && !r.x.asks.length, 'R1: «=» and no sign, a correct rounding (2.67 ⇒ 3) ⇒ ok, exact:false, rounded, NO question');
  r = cr('۸ ÷ ۳ = ۲ تا میله', '۸ ÷ ۳ = ۲ تا میله', '۲ تا', '2', false, '');
  ok(r.st.calcs[0].ok === false && r.st.calcs[0].exact === false && !r.x.asks.length && r.x.skipped.some(k => k.field === 'calc' && /feeds no result/.test(k.reason)), 'R1: a wrong rounding (2.67 ⇒ 2) that feeds nothing ⇒ her numbers kept, ok:false, no question (the reason is logged)');
  r = cr('۸ ÷ ۳ = ۲ تا میله، پس جوابم ۲ ـه', '۸ ÷ ۳ = ۲ تا میله', '۲ تا', '2', false, '', { results: [{ span: 'جوابم ۲', kind: 'final', value: '2', step: '', problem_ref: 'none', calc_id: 'c1' }] });
  ok(r.st.calcs[0].ok === false && r.x.asks.length === 1 && r.x.asks[0].kind === 'round' && r.x.asks[0].i === 'c1', 'R1: a wrong rounding that her stated result rests on (results[].calc_id, ml2.x4) ⇒ ONE closed question');
  r = cr('۸ ÷ ۳ = ۲ تا میله، پس جوابم ۲ ـه', '۸ ÷ ۳ = ۲ تا میله', '۲ تا', '2', false, '', { results: [{ span: 'جوابم ۲', kind: 'final', value: '2', step: '', problem_ref: 'none', calc_id: '' }] });
  ok(r.st.calcs[0].ok === false && !r.x.asks.length && r.st.results[0].calc_id === undefined, 'ml2.x4: the same value but calc_id "" ⇒ the result does not rest on the line, no question (the page never compares the numbers)');
  r = run(mk('۸ ÷ ۳ = ۲، دو برابرش ۴، پس جوابم ۴', {}, { calc: [{ id: 'c1', span: '۸ ÷ ۳ = ۲', expr: '8/3', inputs: [], result: '2', result_span: '۲', approx: false, approx_span: '' }, { id: 'c2', span: 'دو برابرش ۴', expr: '$1*2', inputs: ['c1'], result: '4', result_span: '۴', approx: false, approx_span: '' }], results: [{ span: 'جوابم ۴', kind: 'final', value: '4', step: '', problem_ref: 'none', calc_id: 'c2' }] }));
  ok(r.x.asks.length === 1 && r.x.asks[0].i === 'c1' && r.st.calcs.find(x => x.id === 'r1#c2').ok === true && r.st.results[0].calc_id === 'r1#c2', 'R1: the result rests on the wrong line through a calc computed from it (calc_id c2, reachability) ⇒ one question for the wrong line; the Result keeps calc_id');
  { const C2 = [{ id: 'c1', inputs: [], result: '2' }, { id: 'c2', inputs: ['c1'], result: '4' }];
    ok(EV.feeds({ calc: C2, results: [{ value: '4', calc_id: 'c2' }] }, 'c1') && !EV.feeds({ calc: C2, results: [{ value: '4', calc_id: 'c1' }] }, 'c2') && !EV.feeds({ calc: C2, results: [{ value: '9', calc_id: 'cx_open' }] }, 'c1'),
      'feeds() by id (ml2.x4): downstream only, never upstream; an open calc of an earlier message is not this line');
    /* ml2-s5 (ruling Q4): the fallback is OFF by default since the recorded set is ml2.x4; switched on it still serves an old-shape recording */
    ok(EV.FEEDS_NUMBER_FALLBACK === false, 'feeds(): the number fallback is off by default (S5, ruling Q4; the code is kept)');
    ok(!EV.feeds({ calc: C2, results: [{ value: '4' }] }, 'c1'), 'feeds(): by default the old shape (no calc_id key) feeds nothing');
    EV.FEEDS_NUMBER_FALLBACK = true;
    ok(EV.feeds({ calc: C2, results: [{ value: '4' }] }, 'c1') && !EV.feeds({ calc: C2, results: [{ value: '4', calc_id: '' }] }, 'c1'), 'feeds(): switched on, the number fallback applies ONLY to the old shape (no calc_id key); a ml2.x4 item with calc_id "" feeds nothing');
    EV.FEEDS_NUMBER_FALLBACK = false; }
  ok(EV.feeds({ calc: [{ id: 'c1', inputs: [], result: '2' }], fcast_verdict: [{ fc_id: 'f', outcome: 'hit', span: 'x' }] }, 'c1') && !EV.feeds({ calc: [{ id: 'c1', inputs: [], result: '2' }], results: [{ value: '3' }] }, 'c1'), 'feeds(): a verdict in the same message; a result with another value does not');
  r = cr('۸ ÷ ۳ حدوداً ۳ تا میله', '۸ ÷ ۳ حدوداً ۳ تا میله', '۳ تا', '3', true, 'حدوداً');
  ok(r.st.calcs[0].ok === true && r.st.calcs[0].approx === true && !r.x.asks.length, 'with her «حدوداً»: the rounding at her last digit is accepted, no question');
  r = run(mk('۸ ÷ ۳ = ۳ تا میله', { problems: [{ id: 'p5', title: 'برای هر تکه چند تا میله لازم است؟' }] }, { problem_ref: 'p5', calc: [{ id: 'c1', span: '۸ ÷ ۳ = ۳ تا میله', expr: '8/3', inputs: [], result: '3', result_span: '۳ تا', approx: true, approx_span: 'چند تا میله' }] }));
  ok(r.st.calcs[0].ok === true && !r.x.asks.length, 'the problem asks for a whole number (its own words): rounding accepted');
  // 5. calc.replaces: she re-derives an open calc ⇒ what was computed from it is stale; take-back exact. ml2-gaps ruling 4: the old record is NOT
  //    rewritten (it keeps its own derivation and result, marked replacedBy) — this check said «takes the new derivation» before the ruling
  const openC = { data: [{ id: 'dt_a', value: '8' }, { id: 'dt_b', value: '9' }], calcs: [{ id: 'c_s', expr: '$1+$2', inputs: ['dt_a', 'dt_b'], result: '17' }, { id: 'c_t', expr: '$1*2', inputs: ['c_s'], result: '34' }] };
  r = run(mk('نه، باید ضرب می‌کردم: ۸ × ۹ = ۷۲', openC, { calc: [{ id: 'c1', span: '۸ × ۹ = ۷۲', expr: '$1*$2', inputs: ['dt_a', 'dt_b'], result: '72', result_span: '۷۲', approx: false, approx_span: '', replaces: 'c_s' }] }));
  const cs = r.st.calcs.find(x => x.id === 'c_s');
  ok(cs && cs.expr === '$1+$2' && cs.result === '17' && cs.corr.length === 0 && cs.replacedBy === 'r1#c1' && r.st.calcs.find(x => x.id === 'r1#c1').result === '72', 'calc.replaces (ruling 4): the open calc keeps its own derivation and result (17), marked replaced by the new line (72); no row rewrites it');
  ok(eq(EV.staleIds(r.st), ['c_t']), 'calc.replaces: what was computed from it (c_t) is stale by reachability');
  const ce = r.x.events.find(e => e.kind === 'Calc');
  ok(eq(EV.state(EV.takeBack(r.log, ce.id, { at: atOf(3), run: 'tb' })), EV.state(r.base)), 'calc.replaces: taking it back = the fold before it, exactly');
  // 6. retract.fix_expr: a derivation fix of an open calc
  r = run(mk('اونجا باید ضرب می‌کردم نه جمع', openC, { retract: [{ span: 'اونجا باید ضرب می‌کردم نه جمع', mode: 'fix', target: { kind: 'calc', id: 'c_s', msg_id: '', old_span: '' }, fix_span: '', fix_value: '', fix_expr: '$1*$2', rests: [] }] }));
  const cs2 = r.st.calcs.find(x => x.id === 'c_s');
  ok(cs2.expr === '$1*$2' && cs2.result === '72' && eq(EV.staleIds(r.st), ['c_t']) && cs2.corr.length === 1, 'retract.fix_expr: the calc is re-derived (8×9 = 72), c_t stale, one row');
  const fe = r.x.events.find(e => e.kind === 'Correction');
  ok(eq(EV.state(EV.takeBack(r.log, fe.id, { at: atOf(3), run: 'tb' })), EV.state(r.base)), 'retract.fix_expr: take-back exact');
  r = run(mk('همون جمع درست بود', openC, { retract: [{ span: 'همون جمع درست بود', mode: 'fix', target: { kind: 'calc', id: 'c_s', msg_id: '', old_span: '' }, fix_span: '', fix_value: '', fix_expr: '$1+$2', rests: [] }] }));
  ok(EV.fold(r.log).trail.some(t => t.status === 'refused' && /no-op/.test(t.reason)) && noNoop(r.st), 'retract.fix_expr: the same derivation is a refused no-op, no row');
  r = run(mk('ضرب بود، ۷۰ میشه', openC, { retract: [{ span: 'ضرب بود، ۷۰ میشه', mode: 'fix', target: { kind: 'calc', id: 'c_s', msg_id: '', old_span: '' }, fix_span: '۷۰', fix_value: '70', fix_expr: '$1*$2', rests: [] }] }));
  ok(r.st.calcs.find(x => x.id === 'c_s').result === '17' && r.st.asks.length === 1, 'retract.fix_expr with a value that does not follow: refused with ONE closed question, her line untouched');
  /* ml2-gaps2 (coordinator ruling on Q1): a bare whole number is exact to the unit, digits and number words alike — «هفتاد» for 72 is refused too */
  r = run(mk('ضرب بود، هفتاد میشه', openC, { retract: [{ span: 'ضرب بود، هفتاد میشه', mode: 'fix', target: { kind: 'calc', id: 'c_s', msg_id: '', old_span: '' }, fix_span: 'هفتاد', fix_value: '70', fix_expr: '$1*$2', rests: [] }] }));
  ok(r.st.calcs.find(x => x.id === 'c_s').result === '17' && r.st.asks.length === 1, 'Q1 ruling: «هفتاد» for 8×9 = 72 is refused exactly as «۷۰» (step 1 for a bare whole number)');
  // 7. retract.when: a day fix of a plan; the text stays
  const d1 = addDays(T0, 1), d2 = addDays(T0, 2);
  r = run(mk('نه، پس‌فردا می‌رم', { plans: [{ id: 'pl1', text: 'رفتن به کتابخانه', when: d1 }] }, { retract: [{ span: 'نه، پس‌فردا می‌رم', mode: 'fix', target: { kind: 'plan', id: 'pl1', msg_id: '', old_span: '' }, fix_span: 'پس‌فردا', fix_value: '', fix_expr: '', when: { span: 'پس‌فردا', hour: '', iso: d2 }, rests: [] }] }));
  const pl = r.st.plans.find(x => x.id === 'pl1');
  ok(pl.when === d2 && pl.text === 'رفتن به کتابخانه' && pl.corr.length === 1 && pl.whenBy === 'page', 'retract.when: the plan moves to ' + d2 + ' (checked by the page calendar), its text stays, one row');
  ok(eq(EV.state(EV.takeBack(r.log, r.x.events.find(e => e.kind === 'Correction').id, { at: atOf(3), run: 'tb' })), EV.state(r.base)), 'retract.when: take-back exact');
  r = run(mk('نه، پس‌فردا می‌رم', { plans: [{ id: 'pl1', text: 'x', when: d1 }] }, { retract: [{ span: 'نه، پس‌فردا می‌رم', mode: 'fix', target: { kind: 'plan', id: 'pl1', msg_id: '', old_span: '' }, fix_span: 'پس‌فردا', fix_value: '', fix_expr: '', when: { span: 'پس‌فردا', hour: '', iso: d1 }, rests: [] }] }));
  ok(r.x.dropped.length === 1 && r.x.asks.length === 1, 'retract.when whose day disagrees with the page calendar: dropped, ONE closed question (irreversible)');
  // 8. a moved and a cancelled deadline
  r = run(mk('امتحان افتاد پس‌فردا.', { deadlines: [{ id: 'dl1', what: 'امتحان', date: d1 }] }, { deadlines: [{ span: 'امتحان افتاد پس‌فردا', what_span: 'امتحان', when: { span: 'پس‌فردا', hour: '', iso: d2 }, replaces: 'dl1' }] }));
  const o1 = r.st.deadlines.find(x => x.id === 'dl1'), n1 = r.st.deadlines.find(x => x.id !== 'dl1');
  ok(o1.moved && o1.moved.date === d2 && !o1.done && n1.date === d2 && n1.movedFrom === 'dl1', 'deadlines.replaces: the old row stays, marked moved; the new day is booked');
  r = run(mk('مصاحبه کنسل شد.', { deadlines: [{ id: 'dl1', what: 'مصاحبه', date: d1 }] }, { deadline_done: [{ deadline_id: 'dl1', how: 'cancelled', span: 'مصاحبه کنسل شد' }] }));
  ok(r.st.deadlines[0].done && r.st.deadlines[0].how === 'cancelled', 'deadline_done.how = cancelled: no longer pending, not «done by her»');
  // 9. a confidence written as a fraction; a goal number from the open goal
  r = run(mk('احتمالش رو ۰٫۷ می‌دونم.', { fcasts: [{ id: 'fc_1', text: 'الف', p: 60 }] }, { fcast_update: [{ fc_id: 'fc_1', p: 70, p_span: '۰٫۷' }] }));
  ok(r.st.fcasts[0].p === 70 && r.st.fcasts[0].pHist.length === 1, 'fcast_update «۰٫۷» ⇒ p 70 (by the definition of percent)');
  r = run(mk('مهلتِ هدفم رو از آخرِ دی بردم آخرِ بهمن.', { goal: { text: 'تمام‌کردنِ ۳ فصلِ پایان‌نامه تا آخرِ دی' } }, { goal_update: { text: 'تمام‌کردنِ ۳ فصلِ پایان‌نامه تا آخرِ بهمن', span: 'مهلتِ هدفم رو از آخرِ دی بردم آخرِ بهمن' } }));
  ok(r.st.coach.goal === 'تمام‌کردنِ ۳ فصلِ پایان‌نامه تا آخرِ بهمن' && !r.x.dropped.length, 'goal_update: a number of the open goal (۳) may stay in the new goal');
  r = run(mk('مهلتِ هدفم رو بردم آخرِ بهمن.', { goal: { text: 'تمام‌کردنِ پایان‌نامه تا آخرِ دی' } }, { goal_update: { text: 'تمام‌کردنِ ۵ فصلِ پایان‌نامه تا آخرِ بهمن', span: 'مهلتِ هدفم رو بردم آخرِ بهمن' } }));
  ok(r.x.dropped.length === 1 && r.x.asks.length === 1, 'goal_update: a number in neither her span nor the open goal ⇒ dropped, ONE closed question');
}

/* ================= 5c. contract ml2.x3 (S4): ruling R2 — a plan / deadline close is ONE record, carrying its day; no past beside it ================= */
section('s4');
{
  const T0 = TODAY, y = addDays(T0, -1);
  const mk = (text, open, expect) => ({ id: 's4', context: { today: { iso: T0 }, msg: { id: 'm', text: text }, open: open || {} }, expect: expect });
  const run = c => { const base = EV.fromOpen(c.context.open || {}, { at: atOf(-60), run: 'open' }); const x = EV.fromExtract(expand(c), c.context, { at: atOf(0), run: 'r1', G: G, log: base }); return { x, st: EV.state(base.concat(x.events)) }; };
  const P1 = { plans: [{ id: 'pl1', text: 'حلِ سه تمرین', when: y }] };
  let r = run(mk('دیروز هر سه تا تمرین رو حل کردم.', P1, { plan_done: [{ plan_id: 'pl1', done: true, span: 'دیروز هر سه تا تمرین رو حل کردم', when: { span: 'دیروز', hour: '', iso: y } }] }));
  ok(r.st.plans[0].done && r.st.plans[0].doneDay === y && r.st.plans[0].doneBy === 'page' && r.st.past.length === 0, 'R2: the close carries her day (' + y + ', checked by the page calendar); no past row');
  r = run(mk('دیروز هر سه تا تمرین رو حل کردم.', P1, { plan_done: [{ plan_id: 'pl1', done: true, span: 'دیروز هر سه تا تمرین رو حل کردم', when: { span: 'دیروز', hour: '', iso: y } }], past: [{ span: 'هر سه تا تمرین رو حل کردم', when: { span: 'دیروز', hour: '', iso: y } }] }));
  ok(r.st.past.length === 0 && r.x.dropped.some(d => d.field === 'past' && /R2/.test(d.reason)) && !r.x.asks.length, 'R2: a past item for the words of a verified close is dropped (a second row), and asks nothing (reversible)');
  r = run(mk('دیروز هر سه تا تمرین رو حل کردم. امروز هم به بانک زنگ زدم.', P1, { plan_done: [{ plan_id: 'pl1', done: true, span: 'دیروز هر سه تا تمرین رو حل کردم', when: { span: 'دیروز', hour: '', iso: y } }], past: [{ span: 'امروز هم به بانک زنگ زدم', when: { span: 'امروز', hour: '', iso: T0 } }] }));
  ok(r.st.past.length === 1 && r.st.plans[0].done, 'R2: another act of the same message is still past');
  r = run(mk('فردا تمرین رو حل کردم.', P1, { plan_done: [{ plan_id: 'pl1', done: true, span: 'تمرین رو حل کردم', when: { span: 'فردا', hour: '', iso: addDays(T0, 1) } }] }));
  ok(!r.st.plans[0].done && r.x.dropped.some(d => d.field === 'plan_done' && /after today/.test(d.reason)) && r.x.asks.length === 1, 'a close dated after today is dropped; closing is irreversible ⇒ ONE closed question');
  r = run(mk('دیروز تمرین رو حل کردم.', P1, { plan_done: [{ plan_id: 'pl1', done: true, span: 'تمرین رو حل کردم', when: { span: 'دیروز', hour: '', iso: T0 } }] }));
  ok(!r.st.plans[0].done && r.x.asks.length === 1, 'a close whose day disagrees with the page calendar: dropped, ONE closed question');
  r = run(mk('قسط رو دیروز ریختم.', { deadlines: [{ id: 'd1', what: 'قسط', date: addDays(T0, 3) }] }, { deadline_done: [{ deadline_id: 'd1', span: 'قسط رو دیروز ریختم', how: 'done', when: { span: 'دیروز', hour: '', iso: y } }] }));
  ok(r.st.deadlines[0].done && r.st.deadlines[0].doneDay === y && r.st.past.length === 0, 'R2: a deadline close carries her day; no past row');
  r = run(mk('مقاله رو فرستادم.', { deadlines: [{ id: 'd1', what: 'مقاله', date: T0 }] }, { deadline_done: [{ deadline_id: 'd1', span: 'مقاله رو فرستادم', how: 'done' }] }));
  ok(r.st.deadlines[0].done && !('doneDay' in r.st.deadlines[0]), 'a close without a day: done, no invented day (doneAt is the message time)');
  // the R2 relabels: no eval case books a close and a past for the same message any more
  let both = 0; for (const f of fs.readdirSync(path.join(DIR, 'cases')).filter(x => /\.json$/.test(x))) for (const c of loadCases(f)) { const e = c.expect || {}; if (((e.plan_done || []).length || (e.deadline_done || []).length) && (e.past || []).length) both++; }
  ok(both === 0, 'R2: no eval case books both a close and past (' + both + ')');
}

/* ================= 5d. contract ml2.x4 (S6): deadline_done.outcome — how a closed exam / deadline went, booked on the close ================= */
section('s6');
{
  const T0 = TODAY;
  const mk = (text, open, expect) => ({ id: 's6', context: { today: { iso: T0 }, msg: { id: 'm', text: text }, open: open || {} }, expect: expect });
  const run = c => { const base = EV.fromOpen(c.context.open || {}, { at: atOf(-60), run: 'open' }); const x = EV.fromExtract(expand(c), c.context, { at: atOf(0), run: 'r1', G: G, log: base }); return { x, st: EV.state(base.concat(x.events)) }; };
  const D1 = { deadlines: [{ id: 'd1', what: 'آزمونِ مرحلهٔ دوم', date: T0 }] }, TX = 'آزمونِ مرحلهٔ دوم تموم شد. از شش مسئله چهار تاش رو کامل نوشتم.';
  let r = run(mk(TX, D1, { deadline_done: [{ deadline_id: 'd1', span: 'آزمونِ مرحلهٔ دوم تموم شد', how: 'done', outcome: { span: 'از شش مسئله چهار تاش رو کامل نوشتم' } }] }));
  ok(r.st.deadlines[0].done && r.st.deadlines[0].outcome === 'از شش مسئله چهار تاش رو کامل نوشتم' && r.st.past.length === 0 && (r.st.results || []).length === 0 && !r.x.asks.length,
    'x4: the outcome of the closed exam is on the closed row, in her words; no past, no result, no question');
  r = run(mk(TX, D1, { deadline_done: [{ deadline_id: 'd1', span: 'آزمونِ مرحلهٔ دوم تموم شد', how: 'done', outcome: { span: 'از شش مسئله پنج تاش رو کامل نوشتم' } }] }));
  ok(!r.st.deadlines[0].done && r.x.dropped.some(d => d.field === 'deadline_done' && /outcome\.span/.test(d.reason)) && r.x.asks.length === 1,
    'x4: an outcome that is not her exact words drops the close (irreversible) ⇒ ONE closed question, nothing booked');
  r = run(mk('آزمون تموم شد.', D1, { deadline_done: [{ deadline_id: 'd1', span: 'آزمون تموم شد', how: 'done' }] }));
  ok(r.st.deadlines[0].done && !('outcome' in r.st.deadlines[0]), 'x4: no outcome said ⇒ none invented');
  const dd12 = loadCases('blind_plan_date.json').find(c => c.id === 'plan_date-dd12');
  ok(dd12 && dd12.expect.deadline_done[0].outcome.span === 'از شش مسئله چهار تاش رو کامل نوشتم', 'x4: dd12 is labelled with its outcome');
  let withId = 0; for (const f of fs.readdirSync(path.join(DIR, 'cases')).filter(x => /\.json$/.test(x))) for (const c of loadCases(f)) (c.expect.results || []).forEach(x => { if (x.calc_id) withId++; });
  ok(withId === 6, 'x4: six eval results name the calc they rest on (' + withId + ')');
}

/* ================= 5e. ST prep (builder ml2-stprep; STATE ruling Q3 of «ml2-s6 DONE»): a Result whose calc_id names a calc is DERIVED from
   it — derive {inputs:[calc_id], result} — so her stated result built on a calc goes stale when an input of that calc is corrected, by
   reachability over the graph (never by digits), and a take-back restores it exactly ================= */
section('stprep');
{
  const T0 = TODAY;
  const mk = (text, open, expect, mid) => ({ id: 'stp', context: { today: { iso: T0 }, msg: { id: mid || 'm1', text: text }, open: open || {} }, expect: expect });
  const xt = (c, run, at, log) => EV.fromExtract(expand(c), c.context, { at: atOf(at || 0), run: run, G: G, log: log || [] });
  const corrOf = (id, d, v, k) => EV.event('Correction', { id: id, at: atOf(k), src_msg: 'mk', span: String(v), problem_id: '', by: 'extractor@t', run: 't', payload: { corr_id: 'k_' + id, mode: 'fix', target: { kind: 'datum', id: d, msg_id: '', old_span: '' }, fix_span: String(v), fix_value: String(v), rests: [] } });
  // 1. one message: her data, her line, her result on that line (calc_id) ⇒ the Result event carries the edge
  const TX = 'طول ۸ و عرض ۵ ـه، ۸ × ۵ = ۴۰، پس جواب ۴۰ متر مربع';
  const M1 = mk(TX, {}, { parts: { data: [{ id: 'd1', span: 'طول ۸', name: 'طول', value: '8', value_span: '۸', unit: '', replaces: '' }, { id: 'd2', span: 'عرض ۵', name: 'عرض', value: '5', value_span: '۵', unit: '', replaces: '' }, { id: 'd3', span: 'جواب ۴۰', name: 'جواب', value: '40', value_span: '۴۰', unit: '', replaces: '' }] },
    calc: [{ id: 'c1', span: '۸ × ۵ = ۴۰', expr: '$1*$2', inputs: ['d1', 'd2'], result: '40', result_span: '۴۰', approx: false, approx_span: '' }],
    results: [{ span: 'جواب ۴۰ متر مربع', kind: 'final', value: '40', step: '', problem_ref: 'none', calc_id: 'c1' }] });
  const x1 = xt(M1, 'r1'), L1 = x1.events, re = L1.find(e => e.kind === 'Result');
  ok(!x1.dropped.length && re && re.derive && eq(re.derive.inputs, ['r1#c1']) && re.derive.result === '40' && re.derive.expr === '' && eq(EV.check(re), []), 'Q3: a Result with calc_id gets derive {inputs:[that calc], result} (' + J(re && re.derive) + ')');
  const s1 = EV.state(L1), rs = s1.results[0];
  ok(rs && eq(rs.inputs, ['r1#c1']) && rs.calc_id === 'r1#c1' && eq(EV.staleIds(s1), []), 'Q3: the result record carries the edge; nothing is stale before any correction');
  ok(EV.graph(s1).some(n => n.id === rs.id && eq(n.inputs, ['r1#c1'])), 'Q3: the edge is in the store graph');
  // 2. an input of her line is corrected ⇒ her line AND her result are stale; the result's mark names the correction, proposes no number
  const L2 = L1.concat([corrOf('ev_k1', 'r1#d1', 9, 5)]), s2 = EV.state(L2);
  ok(eq(EV.staleIds(s2), ['r1#c1', 'r1#r1']), 'Q3: correcting an input of the calc ⇒ the calc and her result on it are stale (' + J(EV.staleIds(s2)) + ')');
  ok(eq(EV.staleIds(s2), runnerReach(EV.graph(s1), ['r1#d1'])), 'Q3: the stale set = reachability from the corrected datum over the graph');
  const r2 = s2.results[0]; ok(r2.stale && r2.stale.by === 'ev_k1' && eq(r2.stale.nums, []) && r2.value === '40', 'Q3: the stale mark on the result names the correction, proposes no number, keeps her value');
  // 3. digit-blind: a datum of the same message holding the result's digits (40) is corrected ⇒ nothing reached, nothing stale
  ok(eq(EV.staleIds(EV.state(L1.concat([corrOf('ev_k2', 'r1#d3', 41, 5)]))), []), 'Q3: correcting a datum that only shares her result\'s digits (40) stales nothing — the graph decides, not the digits');
  // 4. take-back: the correction undone ⇒ the fold equals the log without it, nothing stale
  const L3 = EV.takeBack(L2, 'ev_k1', { at: atOf(6), run: 'tb' }), s3 = EV.state(L3);
  ok(eq(s3, s1) && eq(EV.staleIds(s3), []), 'Q3: take-back of the correction restores her result exactly (not stale)');
  ok(eq(EV.staleIds(EV.state(EV.takeBack(L3, L3[L3.length - 1].id, { at: atOf(7), run: 'tb2' }))), ['r1#c1', 'r1#r1']), 'Q3: an undo of the undo brings the staleness back');
  // 5. calc_id "" ⇒ no edge, never stale (the page never guesses which line a result rests on)
  const M0 = clone(M1); M0.expect.results[0].calc_id = '';
  const x0 = xt(M0, 'r1'), s0 = EV.state(x0.events.concat([corrOf('ev_k3', 'r1#d1', 9, 5)]));
  ok(x0.events.find(e => e.kind === 'Result').derive === null && eq(EV.staleIds(s0), ['r1#c1']), 'Q3: a result with calc_id "" has no edge; only her line goes stale');
  // 6. a result on an OPEN calc of an earlier message (context.calcs) ⇒ edge to it, stale through its own inputs
  const OPEN = { data: [{ id: 'dt_a', value: '8' }, { id: 'dt_b', value: '9' }, { id: 'dt_z', value: '17' }], calcs: [{ id: 'c_s', expr: '$1+$2', inputs: ['dt_a', 'dt_b'], result: '17' }] };
  const M6 = mk('پس جوابم ۱۷ ـه', OPEN, { results: [{ span: 'جوابم ۱۷', kind: 'final', value: '17', step: '', problem_ref: 'none', calc_id: 'c_s' }] }, 'm6');
  const b6 = EV.fromOpen(OPEN, { at: atOf(-60), run: 'open' }), x6 = xt(M6, 'r6', 1, b6), L6 = b6.concat(x6.events);
  ok(eq((x6.events.find(e => e.kind === 'Result').derive || {}).inputs, ['c_s']), 'Q3: a result naming an open calc gets the edge to that calc id');
  ok(eq(EV.staleIds(EV.state(L6.concat([corrOf('ev_k6', 'dt_b', 10, 5)]))), ['c_s', 'r6#r1']), 'Q3: correcting an input of the open calc ⇒ the calc and the later result on it are stale');
  ok(eq(EV.staleIds(EV.state(L6.concat([corrOf('ev_k7', 'dt_z', 18, 5)]))), []), 'Q3: correcting an unrelated datum (same digits 17) ⇒ nothing stale');
  // 7. the context's open records: an open result with calc_id and no inputs list gets the same edge (fromOpen)
  const b7 = EV.fromOpen({ data: OPEN.data, calcs: OPEN.calcs, results: [{ id: 'rs_o', value: '17', text: 'x', calc_id: 'c_s' }] }, { at: atOf(-60), run: 'open' });
  ok(eq(EV.staleIds(EV.state(b7.concat([corrOf('ev_k8', 'dt_a', 2, 5)]))), ['c_s', 'rs_o']), 'Q3: an open result with calc_id (no inputs list) is derived from that calc too');
  // 8. property over random graphs: results booked through fromExtract on random calcs; random corrections and take-backs
  const N_RES = Number(process.env.LLA_ML2_N_RES || 200); let nP6 = 0, nP7 = 0, nP8 = 0;
  for (let t = 0; t < N_RES; t++) {
    const seq = { k: 0 }, g = randGraph(2 + ri(5), 1 + ri(6), 0, seq); let log = g.ev.slice();
    const openC = { calcs: g.calcs.map(id => ({ id: id })) }, resCalc = {};
    for (let i = 0, nR = 1 + ri(3); i < nR; i++) { const cid = pick(g.calcs), run = 'rq' + t + '_' + i;
      const x = xt(mk('جوابم همینه', openC, { results: [{ span: 'جوابم همینه', kind: 'final', value: '', step: '', problem_ref: 'none', calc_id: cid }] }, 'mr' + i), run, seq.k++);
      log = log.concat(x.events); resCalc[run + '#r1'] = cid; }
    const cur = Object.assign({}, g.vals);
    for (let k = 0, nK = 1 + ri(4); k < nK; k++) { const c = randCorr(g, cur, seq); log.push(c.e); const tr = EV.fold(log).trail.find(y => y.ev === c.e.id); if (tr && tr.status === 'applied') cur[c.d] = c.nv; }
    let f = EV.fold(log), sids = EV.staleIds(f.state);
    // P6: her result on a calc is stale exactly when that calc is stale (calcs here change only through their inputs) — and = the oracle
    ok(Object.keys(resCalc).every(r => (sids.indexOf(r) >= 0) === (sids.indexOf(resCalc[r]) >= 0)), 'P6 #' + t + ': a result on a calc is stale iff the calc is (' + J(sids) + ')'); nP6++;
    ok(eq(sids, oracleStale(log, f)), 'P6 #' + t + ': stale with result edges = the independent oracle'); nP6++;
    // P7: take back every correction ⇒ nothing stale; the fold = the log without the corrections, exactly
    let tb = log.slice(); log.filter(e => e.kind === 'Correction').forEach((e, j) => { tb = EV.takeBack(tb, e.id, { at: atOf(seq.k++), by: 'her', run: 'tq' + j }); });   // every correction (a refused one may apply once an earlier one is gone)
    const sb = EV.state(tb); ok(eq(EV.staleIds(sb), []) && eq(sb, EV.state(log.filter(e => e.kind !== 'Correction'))), 'P7 #' + t + ': taking back every correction restores every result (nothing stale; = the log without them)'); nP7++;
    // P8: one random take-back ⇒ replay-without, and staleness still = the oracle
    const ts = log.filter(e => e.kind === 'Correction'); if (ts.length) { const L = EV.takeBack(log, pick(ts).id, { at: atOf(seq.k++), by: 'her', run: 'tr' }), fL = EV.fold(L);
      ok(eq(fL.state, EV.state(effective(L))) && eq(EV.staleIds(fL.state), oracleStale(L, fL)), 'P8 #' + t + ': one take-back = replay without; staleness = oracle'); nP8++; }
  }
  console.log('stprep properties: ' + N_RES + ' random graphs with results on calcs — P6 ' + nP6 + ', P7 ' + nP7 + ', P8 ' + nP8);
}

/* ================= 5f. ml2-gaps (STATE «Rulings on the gaps» of «ml2-s5 DONE»), contract ml2.x5 — each case is the S5 turn that showed the gap
   (her words as she wrote them; contexts as the shadow built them) ================= */
section('gaps');
{
  const T0 = TODAY;
  const mk = (text, open, expect, mid, prev) => ({ id: 'gap', context: { today: { iso: T0 }, msg: { id: mid || 'm1', text: text }, prev: prev || [], open: open || {} }, expect: expect });
  const run = (c, log0, run) => { const base = log0 || EV.fromOpen(c.context.open || {}, { at: atOf(-60), run: 'open' }); const x = EV.fromExtract(expand(c), c.context, { at: atOf(log0 ? 10 : 0), run: run || 'r1', G: G, log: base }); const log = base.concat(x.events); const f = EV.fold(log, {}); return { base, x, log, st: f.state, trail: f.trail }; };
  const W = (span, iso, hour) => ({ span: span || '', hour: hour || '', iso: iso || '' });
  const R = (span, kind, id, old, fix, val, o) => Object.assign({ span: span, mode: 'fix', target: { kind: kind, id: id, msg_id: '', old_span: old }, fix_span: fix, fix_value: val || '', rests: [], fix_expr: '', when: W(), fix_range: { lo: '', hi: '' } }, o || {});
  const C = (id, span, expr, inputs, result, rspan, o) => Object.assign({ id: id, span: span, expr: expr, inputs: inputs, result: result, result_span: rspan, approx: false, approx_span: '', problem_ref: 'none', replaces: '' }, o || {});
  const D = (id, span, name, value, vspan) => ({ id: id, span: span, name: name, value: value, value_span: vspan, unit: '', problem_ref: 'none', replaces: '' });
  const refused = (r, why) => r.trail.filter(t => t.status === 'refused' && (!why || why.test(t.reason)));

  /* (1) TK/DATE — the fold compares the FULL value. A_s04 t27: «۱۲ میلیارد نه، از ۱۱٫۵ تا ۱۲٫۵ میلیارد» */
  const A4 = '۱۲ تقسیم بر ۵ میشه ۲٫۴. ولی کارشناس دقیق‌ترش رو گفت: ۱۲ میلیارد نه، از ۱۱٫۵ تا ۱۲٫۵ میلیارد.';
  const O4 = { data: [{ id: 't3#n1', name: 'ارزش خانه', value: '12000000000', unit: '', problem_id: '', value_span: '۱۲ میلیارد' }, { id: 't1#n1', name: 'شمار وارث‌ها', value: '5', unit: '', problem_id: '', value_span: '۵' }],
    calcs: [{ id: 't24#c1', expr: '$1/$2', inputs: ['t3#n1', 't1#n1'], result: '2400000000', result_span: '۲٫۴ میلیارد' }] };
  const fx4 = (lo, hi, val) => mk(A4, O4, { retract: [R('۱۲ میلیارد نه، از ۱۱٫۵ تا ۱۲٫۵ میلیارد', 'datum', 't3#n1', '۱۲ میلیارد', 'از ۱۱٫۵ تا ۱۲٫۵ میلیارد', val, { fix_range: { lo: lo, hi: hi } })] }, 'u27');
  let r = run(fx4('11500000000', '12500000000'));
  const d4 = r.st.data.find(x => x.id === 't3#n1');
  ok(!r.x.dropped.length && !refused(r).length && d4 && d4.range && d4.range.lo === '11500000000' && d4.range.hi === '12500000000' && d4.value === '' && d4.corr.length === 1 && d4.corr[0].old === '12000000000' && d4.corr[0]['new'] === '11500000000..12500000000',
    '(1) a range fix is its pair: applied (the datum holds the range, one row 12e9 ⇒ 11.5e9..12.5e9), never a no-op :: ' + J({ d: r.x.dropped, t: refused(r), d4 }));
  ok(r.st.calcs.find(x => x.id === 't24#c1').stale, '(1) the line computed from the old single value is stale (reachability; the range is a new value)');
  r = run(fx4('11500000000', '12500000000'), run(fx4('11500000000', '12500000000')).log, 'r2');
  ok(refused(r, /no-op/).length === 1 && r.st.data.find(x => x.id === 't3#n1').corr.length === 1, '(1) the SAME range again is the no-op (pair = pair), refused without a row');
  r = run(fx4('11000000000', '12500000000'));
  ok(r.x.dropped.length === 1 && /fix_range/.test(r.x.dropped[0].reason) && r.x.asks.length === 1, '(1) an end she did not write ⇒ dropped (irreversible rewrite ⇒ one closed question)');
  /* D_s38 t12: «تحویل ساعت ۱۰ صبحه، نه ۸» — the same day, another hour */
  const D38 = 'راستی اولش هم اشتباه گفتم: تحویل ساعت ۱۰ صبحه، نه ۸. حالا برم بخوابم.', T1 = addDays(T0, 1);
  const O38 = { deadlines: [{ id: 't1#dl1', what: 'تحویل بدم', date: T1, time: '8' }] };
  const fx38 = (hour, iso) => mk(D38, O38, { retract: [R('تحویل ساعت ۱۰ صبحه، نه ۸', 'deadline', 't1#dl1', '۸', 'ساعت ۱۰ صبحه', '', { when: W('ساعت ۱۰ صبح', iso || T1, hour) })] }, 'u12');
  r = run(fx38('10'));
  const dl = r.st.deadlines[0];
  ok(!refused(r).length && dl.date === T1 && dl.time === '10' && dl.corr.length === 1 && dl.corr[0].field === 'time' && dl.corr[0].old === '8' && dl.corr[0]['new'] === '10',
    '(1) a time is day + hour: the same day with another hour is applied (row on the time 8 ⇒ 10) :: ' + J({ t: r.trail.slice(-1), dl }));
  r = run(mk('ساعتش همون ۸ صبحه.', O38, { retract: [R('ساعتش همون ۸ صبحه', 'deadline', 't1#dl1', '۸', '۸ صبحه', '', { when: W('۸ صبح', T1, '8') })] }));
  ok(refused(r, /no-op/).length === 1 && !r.st.deadlines[0].corr.length, '(1) the same day AND the same hour stays the no-op');
  r = run(mk('نه، پس‌فردا ساعت ۸ صبحه.', O38, { retract: [R('پس‌فردا ساعت ۸ صبحه', 'deadline', 't1#dl1', 'فردا', 'پس‌فردا ساعت ۸ صبحه', '', { when: W('پس‌فردا', addDays(T0, 2), '8') })] }));
  ok(!refused(r).length && r.st.deadlines[0].date === addDays(T0, 2) && r.st.deadlines[0].time === '8' && r.st.deadlines[0].corr[0].field === 'date', '(1) another day with the same hour: the day fix as before');

  /* (2) DATE — a quiet hold keeps its own src_msg + span; the completing field of a later message names it. A_s10 t10 / t11 */
  const M10 = 'با میزهای چهارنفره شمردم و چیدمان درومد. تا جمعه چیدمانِ نهایی رو برای خواهرم می‌فرستم.', HS = 'تا جمعه چیدمانِ نهایی رو برای خواهرم می‌فرستم';
  const fri = V.calReadings('تا جمعه', T0, G).isos;
  r = run(mk(M10, {}, { uncertain: [{ field: 'plans', span: HS, options: fri.slice(0, 2) }] }, 'u10'), [], 't10');
  const H = (r.st.held || [])[0];
  ok(!r.st.plans.length && !r.x.asks.length && H && H.id === 't10#h1' && H.field === 'plans' && H.span === HS && H.src_msg === 'u10' && !H.resolved,
    '(2) a quiet hold books nothing, asks nothing, and keeps the held item with its own src_msg and span :: ' + J(r.st.held));
  const log10 = r.log, nextFri = V.calReadings('جمعهٔ بعد', T0, G).isos.slice(-1)[0];
  const ctx11 = { held: [{ id: 't10#h1', field: 'plans', span: HS, options: H ? H.options : [], msg_id: 'u10' }] };
  const P11 = (o) => mk('جمعهٔ بعد.', ctx11, { plans: [Object.assign({ span: HS, what_span: 'چیدمانِ نهایی رو برای خواهرم می‌فرستم', when: W('جمعهٔ بعد', nextFri), repeat: { per: '', n: 0 }, same_as: '', on_guess: '', step_id: '', problem_ref: 'none', held_id: 't10#h1' }, o || {})] }, 'u11', [{ id: 'u10', text: M10 }]);
  r = run(P11(), log10, 't11');
  const pl = r.st.plans[0], H2 = (r.st.held || [])[0];
  ok(!r.x.dropped.length && pl && pl.when === nextFri && pl.text === 'چیدمانِ نهایی رو برای خواهرم می‌فرستم' && pl.src_msg === 'u10' && pl.held === 't10#h1' && H2 && H2.resolved && H2.resolved.by === pl.id,
    '(2) her next message gives the day: the plan is booked from the HELD item\'s words (src_msg u10) with the day of her new message, and the hold is resolved :: ' + J({ d: r.x.dropped, pl, H2 }));
  const pe = r.x.events.find(e => e.kind === 'Plan');
  ok(pe && pe.src_msg === 'u10' && pe.span === HS && pe.payload.when.span === 'جمعهٔ بعد' && pe.payload.when_msg === 'u11', '(2) each span keeps its own message: the plan\'s words are u10\'s, its day is u11\'s');
  r = run(P11({ what_span: 'چیدمانِ اولیه رو برای خواهرم می‌فرستم' }), log10, 't11');
  ok(r.x.dropped.length === 1 && !r.st.plans.length, '(2) a span that is not the held item\'s own words is dropped');
  r = run(P11({ held_id: 't9#h1' }), log10, 't11');
  ok(r.x.dropped.length === 1 && !r.st.plans.length, '(2) a held_id that is not an open held item is dropped');
  r = run(mk('جمعهٔ بعد.', {}, { plans: [{ span: 'جمعهٔ بعد', what_span: 'جمعهٔ بعد', when: W('جمعهٔ بعد', nextFri), repeat: { per: '', n: 0 }, same_as: '', on_guess: '', step_id: '', problem_ref: 'none', held_id: '' }] }, 'u11'), log10, 't11');
  ok((r.st.held || [])[0] && !(r.st.held || [])[0].resolved, '(2) a plan without held_id resolves no hold');

  /* (3a) ST — a calc is verified after the same-message corrections that precede it in writing order. B_s19 t5 */
  const B19 = 'ببخشید، وزن آخر رو اشتباه نوشتم: ۷۴٫۵ بود نه ۷۴. پس ۳٫۵ کیلو کم کردم نه ۴.';
  const O19 = { data: [{ id: 't4#n1', name: 'وزن اول', value: '78', unit: 'کیلو', problem_id: '' }, { id: 't4#n5', name: 'وزن آخر', value: '74', unit: 'کیلو', problem_id: '' }],
    calcs: [{ id: 't4#c1', expr: '$1-$2', inputs: ['t4#n1', 't4#n5'], result: '4' }] };
  const X19 = { retract: [R('وزن آخر رو اشتباه نوشتم: ۷۴٫۵ بود نه ۷۴', 'datum', 't4#n5', '۷۴', '۷۴٫۵', '74.5')], calc: [C('c1', 'پس ۳٫۵ کیلو کم کردم نه ۴', '$1-$2', ['t4#n1', 't4#n5'], '3.5', '۳٫۵', { replaces: 't4#c1' })] };
  r = run(mk(B19, O19, X19, 'u5'));
  const c19 = r.st.calcs.find(x => x.id === 'r1#c1');
  ok(c19 && c19.ok && c19.exact && !c19.stale && !r.x.skipped.some(k => k.field === 'calc'), '(3a) B_s19 t5: «۷۴٫۵ بود نه ۷۴. پس ۳٫۵ کیلو کم کردم» — the line is checked AFTER the fix written before it: ✓, not stale, no «wrong line» :: ' + J({ c19, sk: r.x.skipped }));
  const ix = (k) => r.x.events.findIndex(e => e.kind === k);
  ok(ix('Correction') >= 0 && ix('Correction') < ix('Calc'), '(3a) the event log follows her writing order: the Correction before the Calc it precedes');
  r = run(mk('پس ۳٫۵ کیلو کم کردم. راستی وزن آخر ۷۴٫۵ بود نه ۷۴.', O19, { retract: [R('وزن آخر ۷۴٫۵ بود نه ۷۴', 'datum', 't4#n5', '۷۴', '۷۴٫۵', '74.5')], calc: [C('c1', 'پس ۳٫۵ کیلو کم کردم', '$1-$2', ['t4#n1', 't4#n5'], '3.5', '۳٫۵')] }, 'u5'));
  const c19b = r.st.calcs.find(x => x.id === 'r1#c1');
  ok(c19b && !c19b.ok && c19b.stale, '(3a) a fix written AFTER the line: the line is checked on the old value (✗) and then goes stale — the order is hers, never re-sorted');
  /* B_s17 t6 (a system-format fix message) and A_s09 t16 (a fix in thousands, then her new line) */
  const B17 = '[اصلاحِ پیامِ قبلی] «۰.۸» ⇐ «۰.۷»، «۱۹.۲» ⇐ «۱۶.۸»، «۲۰» ⇐ «۱۷» — متنِ درستِ پیامم: «تصمیمم: حساب نهایی ۲۴ × ۰.۷ = ۱۶.۸ مترمکعب، پس یه مخزن بتنی ۱۷ مترمکعبی کنار دیوار شمالی انبار می‌سازم.»';
  r = run(mk(B17, { data: [{ id: 't5#n1', name: 'ضریب', value: '0.8', unit: '', problem_id: '' }], calcs: [{ id: 't4#c1', expr: '$1*$2', inputs: [], result: '24' }, { id: 't5#c1', expr: '$1*$2', inputs: ['t4#c1', 't5#n1'], result: '19.2' }] },
    { retract: [R('«۰.۸» ⇐ «۰.۷»', 'datum', 't5#n1', '۰.۸', '۰.۷', '0.7')], calc: [C('c1', 'حساب نهایی ۲۴ × ۰.۷ = ۱۶.۸ مترمکعب', '$1*$2', ['t4#c1', 't5#n1'], '16.8', '۱۶.۸', { replaces: 't5#c1' })] }, 'u6'));
  ok(r.st.calcs.find(x => x.id === 'r1#c1').ok && !r.st.calcs.find(x => x.id === 'r1#c1').stale, '(3a) B_s17 t6: «۰.۸» ⇐ «۰.۷» written before «۲۴ × ۰.۷ = ۱۶.۸» ⇒ ✓');
  const A9 = 'ببخشید، ۴۰۰ هم دقیق نبود؛ فاکتورها رو جمع زدم، هر کیک ۳۹۰ هزار تموم میشه. پس با ۹۰۰ هزار و ۳۲ تا: (۹۰۰ − ۳۹۰) × ۳۲ = ۱۶ میلیون و ۳۲۰.';
  r = run(mk(A9, { data: [{ id: 't7#n1', name: 'قیمت', value: '900000', unit: '', problem_id: '' }, { id: 't3#n1', name: 'هزینه', value: '400000', unit: '', problem_id: '' }, { id: 't2#n2', name: 'فروش', value: '32', unit: '', problem_id: '' }] },
    { retract: [R('۴۰۰ هم دقیق نبود؛ فاکتورها رو جمع زدم، هر کیک ۳۹۰ هزار تموم میشه', 'datum', 't3#n1', '۴۰۰ هم', '۳۹۰ هزار', '390000')], calc: [C('c1', '(۹۰۰ − ۳۹۰) × ۳۲ = ۱۶ میلیون و ۳۲۰', '($1-$2)*$3', ['t7#n1', 't3#n1', 't2#n2'], '16320000', '۱۶ میلیون و ۳۲۰')] }, 'u16'));
  ok(r.st.calcs[0].ok && r.st.calcs[0].exact && !r.st.calcs[0].stale, '(3a) A_s09 t16: the fix «۳۹۰ هزار» written before her line ⇒ (900 − 390) × 32 thousand = 16 320 000 ✓');

  /* (3b) ST — the carried scale of the operands. A_s06 t4: «سرورِ تازه ۳ میلیون و ۱۰۰ میشه، ۶۰۰ کم دارم» */
  const A6 = 'بودجه‌مون ۲ میلیون و ۵۰۰ هست، سرورِ تازه ۳ میلیون و ۱۰۰ میشه، ۶۰۰ کم دارم. ۴ میلیون داشتم، ۲ تا لپ‌تاپِ ۱ میلیون و ۸۰۰ خریدم، ۵۰۰ می‌مونه.';
  const X6 = { parts: { unknown: [], conditions: [], whole: '', data: [D('n1', 'بودجه‌مون ۲ میلیون و ۵۰۰ هست', 'بودجه', '2500000', '۲ میلیون و ۵۰۰'), D('n2', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه', 'سرور', '3100000', '۳ میلیون و ۱۰۰'), D('n3', '۴ میلیون داشتم', 'پول', '4000000', '۴ میلیون'), D('n4', '۲ تا لپ‌تاپِ ۱ میلیون و ۸۰۰', 'لپ‌تاپ', '1800000', '۱ میلیون و ۸۰۰')] },
    calc: [C('c1', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه، ۶۰۰ کم دارم', '$2-$1', ['n1', 'n2'], '600', '۶۰۰'), C('c2', '۲ تا لپ‌تاپِ ۱ میلیون و ۸۰۰ خریدم، ۵۰۰ می‌مونه', '$1-2*$2', ['n3', 'n4'], '500', '۵۰۰')] };
  r = run(mk(A6, {}, X6, 'u4'), [], 't4');
  const k1 = r.st.calcs.find(x => x.id === 't4#c1'), k2 = r.st.calcs.find(x => x.id === 't4#c2');
  ok(k1 && k1.ok && k1.exact && k1.result === '600000' && k1.said === '600' && !r.x.skipped.some(k => k.i === 'c1'), '(3b) «۳ میلیون و ۱۰۰ … ۶۰۰ کم دارم»: the reading 600 000 (the thousand carried from her operands) is exact ⇒ ✓, and the STORED value is that reading :: ' + J(k1));
  ok(k2 && !k2.ok && k2.result === '500', '(3b) «۴ میلیون … ۲ تا ۱ میلیون و ۸۰۰ … ۵۰۰ می‌مونه»: 400 000 ≠ 500 000 under every reading ⇒ her wrong line stays ✗ with her number (no false ✓)');
  const log4 = r.log, ctx5 = { data: r.st.data.map(d => ({ id: d.id, name: d.name, value: d.value, unit: d.unit, problem_id: d.problem_id, value_span: d.value_span })), calcs: r.st.calcs.map(c => ({ id: c.id, expr: c.expr, inputs: c.inputs, result: c.result, result_span: c.result_span })) };
  r = run(mk('لپ‌تاپ‌ها روی هم ۳ میلیون و ۶۰۰ شد، پس ۴۰۰ می‌مونه.', ctx5, { calc: [C('c1', 'لپ‌تاپ‌ها روی هم ۳ میلیون و ۶۰۰ شد', '2*$1', ['t4#n4'], '3600000', '۳ میلیون و ۶۰۰'), C('c2', 'پس ۴۰۰ می‌مونه', '$1-$2', ['t4#n3', 'c1'], '400', '۴۰۰', { replaces: 't4#c2' })] }, 'u5'), log4, 't5');
  const k3 = r.st.calcs.find(x => x.id === 't5#c2');
  ok(k3 && k3.ok && k3.exact && k3.result === '400000', '(3b) A_s06 t5: «۴ میلیون» − «۳ میلیون و ۶۰۰» … «۴۰۰ می‌مونه» ⇒ 400 000 ✓ (carried from the operands of both messages)');
  r = run(mk(A4, O4, { calc: [C('c1', '۱۲ تقسیم بر ۵ میشه ۲٫۴', '$1/$2', ['t3#n1', 't1#n1'], '2.4', '۲٫۴')] }, 'u27'));
  ok(r.st.calcs.find(x => x.id === 'r1#c1').ok && r.st.calcs.find(x => x.id === 'r1#c1').result === '2400000000', '(3b) A_s04 t27: «۱۲ میلیارد» ÷ ۵ … «۲٫۴» ⇒ 2.4e9 ✓');
  const O4n = clone(O4); O4n.data.forEach(d => { delete d.value_span; });
  r = run(mk(A4, O4n, { calc: [C('c1', '۱۲ تقسیم بر ۵ میشه ۲٫۴', '$1/$2', ['t3#n1', 't1#n1'], '2.4', '۲٫۴')] }, 'u27'));
  { const c0 = mk('قیمت ۸ میلیارد بود، پنج نفریم.', {}, { parts: { unknown: [], conditions: [], whole: '', data: [D('n1', 'قیمت ۸ میلیارد', 'قیمت', '8000000000', '۸ میلیارد'), D('n2', 'پنج نفریم', 'نفر', '5', 'پنج')] } }, 'u3'), r0 = run(c0, [], 't3');
    const c1 = mk('۱۱ میلیارد نیست، ۱۲ میلیارده', { data: r0.st.data }, { retract: [R('۱۱ میلیارد نیست، ۱۲ میلیارده', 'datum', 't3#n1', '۱۱ میلیارد', '۱۲ میلیارد', '12000000000')] }, 'u24'), r1 = run(c1, r0.log, 't24');
    const ctx27 = { data: r1.st.data.map(d => ({ id: d.id, name: d.name, value: d.value, unit: d.unit, problem_id: d.problem_id, value_span: d.value_span })) };
    const r2 = run(mk('۱۲ تقسیم بر ۵ میشه ۲٫۴', ctx27, { calc: [C('c1', '۱۲ تقسیم بر ۵ میشه ۲٫۴', '$1/$2', ['t3#n1', 't3#n2'], '2.4', '۲٫۴')] }, 'u27'), r1.log, 't27');
    ok(r1.st.data[0].value_span === '۱۲ میلیارد' && (r2.st.calcs.find(x => x.id === 't27#c1') || {}).ok, '(3b) a corrected datum\'s written span is her fix («۱۲ میلیارد», not the first «۸ میلیارد»), so its carried scale is that of the value it holds :: ' + J(r1.st.data[0])); }
  ok(!r.st.calcs.find(x => x.id === 'r1#c1').ok && r.st.calcs.find(x => x.id === 'r1#c1').result === '2.4', '(3b) an operand without her written span carries no scale (the page never infers a scale from digits) ⇒ ✗ stays');
  r = run(mk('سرورِ تازه ۳ میلیون و ۱۰۰ میشه، بودجه ۲ میلیون و ۵۰۰، ۵۹۹ کم دارم.', {}, { parts: { unknown: [], conditions: [], whole: '', data: [D('n1', 'بودجه ۲ میلیون و ۵۰۰', 'بودجه', '2500000', '۲ میلیون و ۵۰۰'), D('n2', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه', 'سرور', '3100000', '۳ میلیون و ۱۰۰')] }, calc: [C('c1', '۵۹۹ کم دارم', '$2-$1', ['n1', 'n2'], '599', '۵۹۹')] }, 'u4'));
  ok(!r.st.calcs[0].ok, '(3b) the carried reading must be EXACT (599 000 ≠ 600 000 ⇒ ✗; no tolerance)');

  /* (4) calc.replaces must not rewrite the replaced line: the old line keeps its own record, marked replaced */
  r = run(mk('لپ‌تاپ‌ها روی هم ۳ میلیون و ۶۰۰ شد، پس ۴۰۰ می‌مونه.', ctx5, { calc: [C('c1', 'لپ‌تاپ‌ها روی هم ۳ میلیون و ۶۰۰ شد', '2*$1', ['t4#n4'], '3600000', '۳ میلیون و ۶۰۰'), C('c2', 'پس ۴۰۰ می‌مونه', '$1-$2', ['t4#n3', 'c1'], '400', '۴۰۰', { replaces: 't4#c2' })] }, 'u5'), log4, 't5');
  const old = r.st.calcs.find(x => x.id === 't4#c2');
  ok(old && old.result === '500' && old.expr === '$1-2*$2' && eq(old.inputs, ['t4#n3', 't4#n4']) && !old.ok && old.replacedBy === 't5#c2' && !old.corr.length,
    '(4) the replaced line keeps its own expr, inputs, result and verdict (500 ✗), marked replaced by the new line :: ' + J(old));
  const O4r = { data: [{ id: 'n7', name: 'x', value: '10', unit: '', problem_id: '' }], calcs: [{ id: 'ca', expr: '$1*2', inputs: ['n7'], result: '20' }, { id: 'cb', expr: '$1+1', inputs: ['ca'], result: '21' }] };
  r = run(mk('اشتباه کردم: ۱۰ × ۳ = ۳۰', O4r, { calc: [C('c1', '۱۰ × ۳ = ۳۰', '$1*3', ['n7'], '30', '۳۰', { replaces: 'ca' })] }));
  const ca = r.st.calcs.find(x => x.id === 'ca'), cb = r.st.calcs.find(x => x.id === 'cb');
  ok(ca.result === '20' && ca.replacedBy === 'r1#c1' && !ca.stale && cb.stale && cb.stale.nums[0] && cb.stale.nums[0].re === 31, '(4) what was computed from the replaced line is stale, and its re-value follows the live line (30 + 1 = 31) :: ' + J({ ca, cb }));

  /* (5) FC — a forecast told together with its outcome. D_s31: «… با ۷۰٪ اطمینان — امروز حساب کردم، درست بود» */
  const D31 = 'یه پیش‌بینیِ تازه هم کرده بودم: «برای جمع ۳۰ بهترین تعداد جزء ۱۱ است» با ۷۰٪ اطمینان — امروز حساب کردم، درست بود.';
  const F31 = (out) => mk(D31, {}, { fcast: [{ span: 'برای جمع ۳۰ بهترین تعداد جزء ۱۱ است', p: 70, p_span: '۷۰٪', due: W(), outcome: out }] }, 'u7');
  r = run(F31({ span: 'امروز حساب کردم، درست بود', verdict: 'hit' }));
  const fc = r.st.fcasts[0];
  ok(fc && fc.p === 70 && fc.outcome === 'hit' && fc.judgedBy && fc.judgedBy.quote === 'امروز حساب کردم، درست بود' && fc.judgedBy.mid === 'u7' && !r.x.asks.length,
    '(5) x5 fcast.outcome: booked settled at once, the verdict on her words, no question :: ' + J(fc));
  r = run(F31({ span: 'امروز حساب کردم، غلط بود', verdict: 'miss' }));
  ok(!r.st.fcasts.length && r.x.dropped.some(d => d.field === 'fcast') && r.x.asks.length === 1, '(5) an outcome that is not her exact words drops the forecast (a verdict is irreversible) ⇒ ONE closed question');
  r = run(F31({ span: '', verdict: '' }));
  ok(r.st.fcasts[0] && !r.st.fcasts[0].outcome, '(5) no outcome told ⇒ an open forecast, as before');
  r = run(F31({ span: 'امروز حساب کردم، درست بود', verdict: '' }));
  ok(!r.st.fcasts.length && r.x.dropped.some(d => d.field === 'fcast'), '(5) an outcome span without a verdict is malformed ⇒ dropped');
}

/* ================= 5g. ml2-gaps2 (STATE ruling Q1 of «ml2-gaps DONE»): a line is judged on the input values she HAD when she wrote it —
   derive.vals keeps them; a later correction, or a take-back of one, makes the line STALE (its inputs changed), never ✗ after the fact.
   P1 refined: «take-back = fold without it» still holds exactly (the Calc event carries its write-time values in both logs); what a
   take-back no longer means is «nothing stale»: the lines written while the taken-back value stood are stale, with their write-time verdict ================= */
section('gaps2');
{
  const T0 = TODAY;
  const mk = (text, open, expect, mid) => ({ id: 'g2', context: { today: { iso: T0 }, msg: { id: mid || 'm1', text: text }, prev: [], open: open || {} }, expect: expect });
  const C = (id, span, expr, inputs, result, rspan, o) => Object.assign({ id: id, span: span, expr: expr, inputs: inputs, result: result, result_span: rspan, approx: false, approx_span: '', problem_ref: 'none', replaces: '' }, o || {});
  const RX = (span, id, old, fix, val) => ({ span: span, mode: 'fix', target: { kind: 'datum', id: id, msg_id: '', old_span: old }, fix_span: fix, fix_value: val, rests: [], fix_expr: '', when: { span: '', hour: '', iso: '' }, fix_range: { lo: '', hi: '' } });
  const xt = (c, log, run, k) => EV.fromExtract(expand(c), c.context, { at: atOf(k), run: run, G: G, log: log });
  const ctxOf = (st, noUnit) => ({ data: st.data.map(d => ({ id: d.id, name: d.name, value: d.value, unit: noUnit ? '' : d.unit, problem_id: d.problem_id, value_span: d.value_span })),
    calcs: st.calcs.map(c => ({ id: c.id, expr: c.expr, inputs: c.inputs, result: c.result, result_span: c.result_span, replaced_by: c.replacedBy || '' })), corrections: [] });
  /* A_s04, as she wrote it: 4 heirs, the house 11 billion; «۵ نفریم نه ۴» (t13); «۱۱ / ۵ = ۲٫۲ میلیارد» (t14); «۴ نفریم نه ۵» = the take-back of t13 (t16) */
  const O = { data: [{ id: 't1#n1', name: 'شمار وارث‌ها', value: '4', unit: '', problem_id: '', value_span: 'چهار' }, { id: 't3#n1', name: 'ارزش خانه', value: '11000000000', unit: '', problem_id: '', value_span: '۱۱ میلیارد' }] };
  const L0 = EV.fromOpen(O, { at: atOf(-60), run: 'open' });
  const x13 = xt(mk('اشتباه گفتم: ما ۵ نفر وارثیم نه ۴ نفر — مادرم هم سهم داره.', O, { retract: [RX('ما ۵ نفر وارثیم نه ۴ نفر', 't1#n1', '۴ نفر', '۵ نفر', '5')] }, 'u13'), L0, 't13', 1), L13 = L0.concat(x13.events);
  const k13 = x13.events.find(e => e.kind === 'Correction');
  const T14 = 'خب حالا سهمِ هر نفر چقدر میشه؟ خودم حساب می‌کنم: ۱۱ / ۵ = ۲٫۲ میلیارد.';
  const x14 = xt(mk(T14, ctxOf(EV.state(L13)), { calc: [C('c1', '۱۱ / ۵ = ۲٫۲ میلیارد', '$1/$2', ['t3#n1', 't1#n1'], '2200000000', '۲٫۲ میلیارد')] }, 'u14'), L13, 't14', 2), L14 = L13.concat(x14.events);
  const c14 = x14.events.find(e => e.kind === 'Calc');
  ok(c14 && eq(c14.derive.vals, ['11000000000', '5']) && eq(EV.check(c14), []), 'Q1: the Calc event keeps the value each input had when she wrote the line (derive.vals 11e9, 5) :: ' + J(c14 && c14.derive));
  let s = EV.state(L14), ln = s.calcs.find(c => c.id === 't14#c1');
  ok(ln && ln.ok && ln.exact && !ln.stale, 'Q1: written on 5 heirs, 11e9 / 5 = 2.2e9 ⇒ ✓ exact, fresh');
  const L16 = EV.takeBack(L14, k13.id, { at: atOf(3), by: 'her', run: 't16', src_msg: 'u16' }), f16 = EV.fold(L16), u16 = L16[L16.length - 1];
  ln = f16.state.calcs.find(c => c.id === 't14#c1');
  ok(ln && ln.ok && ln.exact && ln.result === '2200000000' && ln.value === '2200000000', 'Q1: after her take-back the line keeps its write-time verdict ✓ (2.2e9 computed on the 5 she had), never ✗ :: ' + J(ln));
  ok(ln && ln.stale && ln.stale.by === '' && ln.stale.frag === '5' && ln.stale.fix === '4' && ln.stale.at === c14.at && ln.stale.nums[0].re === 2750000000,
    'Q1: … and STALE: its input changed (the 5 she had ⇒ 4 now; the mark names no event — the log without the correction has none, P1), the re-value on the inputs now is 2.75e9 :: ' + J(ln && ln.stale));
  ok(eq(f16.state, EV.state(EV.without(L16, [k13.id, u16.id]))), 'P1 (refined): the take-back folds exactly like the log without the taken-back correction — the line carries its write-time values in both');
  ok(eq(EV.staleIds(f16.state), ['t14#c1']), 'Q1: only the line written under the taken-back value is stale (' + J(EV.staleIds(f16.state)) + ')');
  const L17 = EV.takeBack(L16, u16.id, { at: atOf(4), by: 'her', run: 't17' }), s17 = EV.state(L17), l17 = s17.calcs.find(c => c.id === 't14#c1');
  ok(l17 && l17.ok && l17.exact && !l17.stale && eq(EV.staleIds(s17), []) && eq(s17, s), 'Q1: an undo of the undo brings 5 back ⇒ her line is fresh ✓ again, the fold = before the take-back');
  /* a line written BEFORE the correction (on 4), then the correction, then its take-back ⇒ fresh ✓ (the restore is exact) */
  const x12 = xt(mk('۱۱ میلیارد تقسیم بر ۴ نفر میشه ۲٫۷۵ میلیارد', O, { calc: [C('c1', '۱۱ میلیارد تقسیم بر ۴ نفر میشه ۲٫۷۵ میلیارد', '$1/$2', ['t3#n1', 't1#n1'], '2750000000', '۲٫۷۵ میلیارد')] }, 'u12'), L0, 't12', 0);
  const La = L0.concat(x12.events), xb = xt(mk('اشتباه گفتم: ما ۵ نفر وارثیم نه ۴ نفر — مادرم هم سهم داره.', ctxOf(EV.state(La)), { retract: [RX('ما ۵ نفر وارثیم نه ۴ نفر', 't1#n1', '۴ نفر', '۵ نفر', '5')] }, 'u13'), La, 't13', 1), Lb = La.concat(xb.events);
  let l12 = EV.state(Lb).calcs.find(c => c.id === 't12#c1'); ok(l12.ok && l12.stale, 'a line written before a correction: ✓ and stale after it (as before)');
  const Lc = EV.takeBack(Lb, xb.events.find(e => e.kind === 'Correction').id, { at: atOf(5), run: 'tc' }); l12 = EV.state(Lc).calcs.find(c => c.id === 't12#c1');
  ok(l12.ok && l12.exact && !l12.stale && eq(EV.state(Lc), EV.state(La)), '… and its take-back restores it exactly: ✓ and fresh (the value she had is the value now)');
  /* a wrong line stays ✗ through every take-back: written on 5, 11e9 / 5 ≠ 2.5e9 */
  const xw = xt(mk('۱۱ / ۵ = ۲٫۵ میلیارد', ctxOf(EV.state(L13)), { calc: [C('c1', '۱۱ / ۵ = ۲٫۵ میلیارد', '$1/$2', ['t3#n1', 't1#n1'], '2500000000', '۲٫۵ میلیارد')] }, 'u14'), L13, 't14', 2);
  const Lw = EV.takeBack(L13.concat(xw.events), k13.id, { at: atOf(3), run: 'tw' }), lw = EV.state(Lw).calcs.find(c => c.id === 't14#c1');
  ok(lw && !lw.ok && lw.stale && !EV.state(L13.concat(xw.events)).calcs.find(c => c.id === 't14#c1').ok, 'Q1: her genuinely wrong line (11e9 / 5 ≠ 2.5e9) is ✗ when written and stays ✗ (and stale) after the take-back');
  /* a later correction (not a take-back) of an input: the line keeps its verdict and goes stale (unchanged rule) */
  const xk = xt(mk('نه، ۶ نفریم نه ۵', ctxOf(EV.state(L14)), { retract: [RX('۶ نفریم نه ۵', 't1#n1', '۵', '۶ نفریم', '6')] }, 'u20'), L14, 't20', 5), lk = EV.state(L14.concat(xk.events)).calcs.find(c => c.id === 't14#c1');
  ok(lk.ok && lk.exact && lk.stale && lk.stale.frag === '5' && lk.stale.fix === '6', 'a later correction: the line keeps its write-time ✓ and goes stale (5 ⇒ 6) :: ' + J([lk, xk.dropped]));
  /* an event without write-time values (an open record, an older recording) is judged on the values now, as before */
  const cOld = clone(c14); delete cOld.derive.vals; const Lo = EV.takeBack(L13.concat([cOld]), k13.id, { at: atOf(3), run: 'to' }), lo = EV.state(Lo).calcs.find(c => c.id === 't14#c1');
  ok(eq(EV.check(cOld), []) && lo && !lo.ok && !lo.stale, 'an older Calc event (no derive.vals) keeps the earlier rule: judged on the values now');
  /* derive.vals shape */
  ok(EV.check(Object.assign(clone(c14), { derive: Object.assign({}, c14.derive, { vals: ['1'] }) })).length === 1 && EV.check(Object.assign(clone(c14), { derive: Object.assign({}, c14.derive, { vals: [1, 2] }) })).length === 1, 'check(): derive.vals is one string per input');
  /* coordinator ruling on Q2: under a carried scale R1 applies — «۶۰۰ کم دارم» for 3 100 000 − 2 510 000 = 590 000 is ≈, stored 600 000 */
  { const D2 = (id, span, value, vs) => ({ id: id, span: span, name: id, value: value, value_span: vs, unit: '', problem_ref: 'none', replaces: '' });
    const T6 = 'بودجه‌مون ۲ میلیون و ۵۱۰ هست، سرورِ تازه ۳ میلیون و ۱۰۰ میشه، ۶۰۰ کم دارم.';
    const mk6 = (res, rs) => mk(T6, {}, { parts: { unknown: [], conditions: [], whole: '', data: [D2('n1', 'بودجه‌مون ۲ میلیون و ۵۱۰ هست', '2510000', '۲ میلیون و ۵۱۰'), D2('n2', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه', '3100000', '۳ میلیون و ۱۰۰')] },
      calc: [C('c1', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه، ۶۰۰ کم دارم', '$2-$1', ['n1', 'n2'], res, rs)] }, 'u6');
    const x6 = xt(mk6('600', '۶۰۰'), [], 't6', 0), k6 = EV.state(x6.events).calcs.find(c => c.id === 't6#c1');
    ok(k6 && k6.ok && !k6.exact && k6.rounded && k6.result === '600000' && k6.said === '600' && k6.carried === 1000 && k6.value === '590000', 'Q2 ruling: «۶۰۰ کم دارم» for 590 000 under the carried thousand ⇒ ≈, stored 600 000 :: ' + J(k6));
    const T7 = T6.replace('۲ میلیون و ۵۱۰', '۲ میلیون و ۵۶۰');
    const x7 = xt(mk(T7, {}, { parts: { unknown: [], conditions: [], whole: '', data: [D2('n1', 'بودجه‌مون ۲ میلیون و ۵۶۰ هست', '2560000', '۲ میلیون و ۵۶۰'), D2('n2', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه', '3100000', '۳ میلیون و ۱۰۰')] },
      calc: [C('c1', 'سرورِ تازه ۳ میلیون و ۱۰۰ میشه، ۶۰۰ کم دارم', '$2-$1', ['n1', 'n2'], '600', '۶۰۰')] }, 'u7'), [], 't7', 0), k7 = EV.state(x7.events).calcs.find(c => c.id === 't7#c1');
    ok(k7 && !k7.ok && k7.result === '600', 'Q2 ruling: 540 000 written «۶۰۰» under the carried thousand is beyond half of 100 000 ⇒ ✗, her number kept :: ' + J(k7)); }
  /* properties: random lines written through fromExtract (with their write-time values) between random corrections, then random take-backs */
  const N_G2 = Number(process.env.LLA_ML2_N_G2 || 200); let nV = 0, nS = 0, nT = 0;
  const oracleW = (log, f) => {   // the independent oracle with the write-time rule: N stale iff an input changed after N, or (N has vals) an input's value now ≠ its value then, or an input is stale
    const base = oracleStale(log, f), cur = {}; f.state.data.forEach(d => { cur[d.id] = Number(d.value); }); f.state.calcs.forEach(c => { cur[c.id] = c.result !== '' ? Number(c.result) : Number(c.value); });
    const eff = effective(log), seqOf = {}; log.forEach((e, i) => { seqOf[e.id] = i; });
    const redone = {}; f.trail.filter(t => t.status === 'applied' && t.kind === 'Correction').forEach(t => { redone[t.target] = true; });
    const direct = eff.filter(e => e.kind === 'Calc' && e.derive && Array.isArray(e.derive.vals) && !redone[e.payload.rid] && e.derive.inputs.some((I, k) => e.derive.vals[k] !== '' && !(I in cur ? V.numEq(cur[I], Number(e.derive.vals[k])) : true))).map(e => e.payload.rid);
    return [...new Set(base.concat(direct, runnerReach(EV.graph(f.state), direct)))].sort(); };
  for (let t = 0; t < N_G2; t++) {
    const seq = { k: 0 }, g = randGraph(2 + ri(5), 0, 0, seq); let log = g.ev.slice(); const lines = [];
    for (let k = 0, n = 2 + ri(6); k < n; k++) {
      if (R() < 0.5) { const c = randCorr(g, Object.assign({}, g.vals, ...EV.state(log).data.map(d => ({ [d.id]: Number(d.value) }))), seq, 'change'); log.push(c.e); continue; }
      const st = EV.state(log), ids = st.data.map(d => d.id), a = pick(ids), b = pick(ids), va = Number(st.data.find(d => d.id === a).value), vb = Number(st.data.find(d => d.id === b).value);
      const right = R() < 0.7, res = right ? va + vb : va + vb + 1 + ri(9), run = 'w' + t + '_' + k;
      const x = xt(mk('خط', ctxOf(st, true), { calc: [C('c1', '', '$1+$2', [a, b], String(res), '')] }, 'mw' + k), log, run, seq.k++);
      log = log.concat(x.events); lines.push({ id: run + '#c1', ok: right, vals: [va, vb] });
    }
    for (let k = 0, n = ri(4); k < n; k++) { const ts = log.filter(e => e.kind === 'Correction' || e.kind === 'Undo'); if (!ts.length) break; log = EV.takeBack(log, pick(ts).id, { at: atOf(seq.k++), by: 'her', run: 'gu' + k }); }
    const f = EV.fold(log);
    // P9: every line's verdict is the verdict on the values she had when she wrote it — whatever was corrected or taken back since
    ok(lines.every(l => { const c = f.state.calcs.find(x => x.id === l.id); return c && c.ok === l.ok && V.numEq(Number(c.value), l.vals[0] + l.vals[1]); }), 'P9 #' + t + ': every line keeps its write-time verdict through corrections and take-backs'); nV++;
    // P1 (refined) and the oracle: take-back = fold without; stale = the write-time oracle
    ok(eq(f.state, EV.state(effective(log))), 'P1 #' + t + ' (write-time values): fold with take-backs = fold without the taken-back events'); nT++;
    ok(eq(EV.staleIds(f.state), oracleW(log, f)), 'P10 #' + t + ': stale ' + J(EV.staleIds(f.state)) + ' = the write-time oracle ' + J(oracleW(log, f))); nS++;
  }
  console.log('gaps2 properties: ' + N_G2 + ' random logs of lines with write-time values — P9 verdict ' + nV + ', P1 take-back ' + nT + ', P10 stale oracle ' + nS);
}

/* ================= 6. purity ================= */
section('purity');
const srcText = fs.readFileSync(path.join(SRC, 'a49_events.js'), 'utf8');
const code = srcText.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
ok(!/[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]|\\u0[67][0-9A-Fa-f]{2}/.test(srcText), 'no Arabic-script character (nor an escape of one) anywhere in a49');
ok(!/\\d|0-9|\\u06F0|\\u0660/.test(code), 'no digit pattern in a49 (staleness is reachability, never digit matching)');
ok(!/\bdocument\b|\bwindow\.|localStorage|sessionStorage|\bA\.S\b|Date\.now|new Date\(/.test(code), 'pure: no DOM, no storage, no clock');
ok(!/\bFunction\(|\beval\(/.test(code), 'no eval / Function');
ok(/a49_events\.js/.test(fs.readFileSync(path.join(path.dirname(SRC), '..', 'build.py'), 'utf8')), 'a49 is in build.py');
{ const b = fs.readFileSync(path.join(path.dirname(SRC), '..', 'build.py'), 'utf8'); ok(b.indexOf('"a47_answer.js", "a48_extract.js", "a49_events.js", "a50_verify.js"') >= 0, 'build order: a47, a48, a49, a50'); }

/* ---------- report ---------- */
for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(14) + String(s.pass).padStart(6) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.slice(0, 80).join('\n')); process.exitCode = 1; }
else console.log('NO ERRORS');
