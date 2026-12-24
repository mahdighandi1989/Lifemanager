// ml2-b4 scoring library (read-only over the worktree; S = /tmp/claude-0/s/967059300564/scratchpad, W = S/wt_ml2b4/apps/learning-architecture).
// Labels: PRIMARY = the ruled labels (eval: tests/ml2_eval/cases as adopted on ml2-b4; r34: the reference + ruled35/overlay.json r34 rows);
// «pre35» = the labels before the rulings (eval: cases + ruled35/pre35.json; r34: the raw runner-authored reference).
// Flags: «off» = every EV49 flag off (the default page); «fc» = the b4 rules ML2_A11, ML2_A13, ML2_FCKEEP, ML2_STU on (A10 / A2 / A4 off, as b3).
'use strict';
const path = require('path'), fs = require('fs'), vm = require('vm');
const S = '/tmp/claude-0/s/967059300564/scratchpad', W = path.join(S, 'wt_ml2b4/apps/learning-architecture'), SRC = path.join(fs.realpathSync(path.join(W, 'src')), 'app');
const EV = require(path.join(SRC, 'a49_events.js')), V = require(path.join(SRC, 'a50_verify.js'));
const Sc = require(path.join(W, 'tests/ml2_score.js')), E = require(path.join(W, 'tests/test_ml2_eval_schema.js')), RA = require(path.join(W, 'tests/ml2_real_arm.js'));
const REC = path.join(W, 'tests/ml2_eval/recorded');
const OV = JSON.parse(fs.readFileSync(path.join(W, 'tests/ml2_eval/ruled35/overlay.json'), 'utf8'));
const PRE = JSON.parse(fs.readFileSync(path.join(W, 'tests/ml2_eval/ruled35/pre35.json'), 'utf8'));
const copy = x => JSON.parse(JSON.stringify(x));
function applyOps(c, ops, out) {
  const ex = c.expect = copy(c.expect || {});
  for (const o of ops) {
    const [op, f] = o;
    if (op === 'set') ex[f] = copy(o[2]);
    else if (op === 'unset') delete ex[f];
    else if (op === 'merge') { ex[f] = ex[f] || []; Object.assign(ex[f][o[2]], copy(o[3])); }
    else if (op === 'keep') ex[f] = (ex[f] || []).filter(x => Object.entries(o[2]).every(([k, v]) => x[k] === v));
    else if (op === 'either') { const got = out && out[f] && out[f][o[2]] ? String(out[f][o[2]][o[3]]) : null; if (got != null && o[4].indexOf(got) >= 0) ex[f][o[2]][o[3]] = got; }
  }
  return c;
}
const FLAGSETS = { off: {}, fc: { ML2_A11: true, ML2_A13: true, ML2_FCKEEP: true, ML2_STU: true } };
function setFlags(name) { Object.keys(EV.FLAGS).forEach(k => { EV.FLAGS[k] = false; }); Object.assign(EV.FLAGS, FLAGSETS[name]); }
let _eval = null, _r34 = null;
function cases(set, labels, recs) {
  if (set === 'eval') { _eval = _eval || E.loadAll(); return labels === 'pre35' ? _eval.map(c => PRE.eval[c.id] ? applyOps(copy(c), PRE.eval[c.id], null) : c) : _eval; }
  _r34 = _r34 || RA.recCases(path.join(W, 'tests/fixtures/ml2rec'), '^r34_tour_');
  if (labels === 'pre35') return _r34;
  return _r34.map(c => {
    const m = /^r34_tour_([A-D]_[A-Za-z0-9]+)-.*-t(\d+)$/.exec(c.id); if (!m) return c;
    const e = OV.r34[m[1] + ':' + Number(m[2])]; if (!e) return c;
    if (e.msg_has && String(c.context.msg.text).indexOf(e.msg_has) < 0) return c;
    return applyOps(copy(c), e.ops, recs[c.id] && recs[c.id].out);
  });
}
function records(dir) {
  const r0 = Sc.readRecords(path.join(REC, dir)), r = {};
  for (const k in r0) { const n = Sc.normRecord(k, r0[k]); r[k] = Object.assign({}, n, { out: n.out ? Sc.upgrade(n.out) : n.out }); }
  return { raw: r0, norm: r };
}
const num = x => x === '' || x == null ? '' : String(Number(x));
const EFF = { retract: o => [o.mode, o.target.kind, o.target.id, num(o.fix_value), (o.fix_range || {}).lo, (o.fix_range || {}).hi, String(o.fix_expr || '').replace(/\s/g, ''), (o.when || {}).iso],
  plan_done: o => [o.plan_id, o.done], deadline_done: o => [o.deadline_id, o.how], fcast_verdict: o => [o.fc_id, o.outcome], answers: o => [o.question_id, o.value],
  goal_update: o => [V.norm(o.text).replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim()] };
/* the harmful items (an irreversible field's item, wrong under span equivalence, let through by the verifier) — as b3's hclass */
function harmful(recs, cs) {
  const out = [];
  for (const c of cs) {
    const r = recs[c.id]; if (!r || !r.out) continue; const lab = E.expand(c), fate = Sc.fates(r.out, c);
    for (const f of Sc.IRREVERSIBLE) {
      const L = Sc.itemsOf(f, lab), O = Sc.itemsOf(f, r.out), pr = Sc.match(f, L, O), ex = new Set(pr.filter(p => p.exact).map(p => p.j));
      O.forEach((o, j) => {
        if (ex.has(j) || fate(f, j, o) !== 'let_through') return;
        const p = pr.find(p => p.j === j), l = p ? L[p.i] : null;
        const same = !!l && EFF[f] && JSON.stringify(EFF[f](o)) === JSON.stringify(EFF[f](l));
        out.push({ id: c.id, field: f, auto: same ? 'SAME' : 'DIFF', eff: EFF[f] ? JSON.stringify(EFF[f](o)) : '', msg: c.context.msg.text, out: o, lab: l, labAll: l ? undefined : L });
      });
    }
  }
  return out;
}
/* the calendar for the folds */
const T = new Date().toISOString().slice(0, 10), AG = { S: {}, h: () => '', fa: x => String(x), today: () => T }, cx = { APP: AG, window: {}, console }; vm.createContext(cx);
vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), cx);
function fold(out, ctx) {
  const base = EV.fromOpen(ctx.open || {}, { at: '1970-01-01T00:00:00Z', run: 'open' });
  const x = EV.fromExtract(out, ctx, { at: '1970-01-01T00:00:01Z', run: 'r1', G: AG.AGE, log: base });
  return { x, F: EV.fold(base.concat(x.events), {}) };
}
module.exports = { S, W, SRC, EV, V, Sc, E, RA, REC, OV, PRE, applyOps, FLAGSETS, setFlags, cases, records, harmful, fold, EFF, AGE: AG.AGE };
