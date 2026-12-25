// table.js [--json OUT] — the ml2-b6 replay table: the recorded ML2FC turns of run 1 (121) and run 2 (122) replayed (tests/ml2_fc_replay.js)
//   b5   the b5 switch set (= the run-2 page), recorded outputs;
//   b6   + the seven b6 flags, recorded outputs (recorded ids of merged rows remapped);
//   b6p  the b6 set with the real-model probe (kit/ml2fc/probe_b6) in place of the probed turns; for run 1 the b5 probe (kit/ml2fc/probe_b5)
//        of the model-dependent run-1 turns b6 did not re-probe is used too (b6's own probe wins on a turn both have).
// Scored against the sealed labels (run 2: kit/ml2fc/run2/labels — q allowed / q_req required; run 1: kit/ml2fc/run/labels — ask 1 required,
// ask 0 not allowed, no key = not labelled). Per scenario: FC page questions (vs BASE), questions on not-allowed turns, required questions
// missing, calibration of the store against the hand count (right / open / WRONG / extra).
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const { FL, KITS, subOf } = require('./probe.js');
const BASEQ = { s01: 1, pwC2: 1, tD2: 4, oA1: 2, dB2: 0, s20: 1, s31: 1, s28: 0, s32: 1, oC1: 1, dB3: 1, nB1: 0 };
const B5 = FL.slice(0, FL.indexOf('ML2_FC') + 1), PROBE = path.join(R.KIT0, '..', 'probe_b6');
function labels(kit, sid) { const L = JSON.parse(fs.readFileSync(path.join(KITS[kit], 'labels', sid + '.json'), 'utf8')); return L; }
/* label turn of each recorded turn: run 2 by number (s31: the page's follow-up re-read of t10 is rec 11), run 1 by order */
function labOf(kit, sid, res) { const L = labels(kit, sid), m = {}; const recs = res.turns;
  if (kit === 'run2') { recs.forEach(t => { let lt = t.t; if (sid === 's31' && t.t >= 11) lt = t.t === 11 ? 10 : t.t - 1; m[t.t] = L.turns.find(x => x.t === lt) || null; }); }
  else recs.forEach((t, i) => { m[t.t] = L.turns[i] || null; });
  return { L, m }; }
function score(kit, sid, res) {
  const { L, m } = labOf(kit, sid, res), st = R.calibOf(res), hd = R.labelCalib(sid, KITS[kit]) || [], used = hd.map(() => false); let right = 0, wrong = 0, extra = 0;
  st.forEach(([o, p]) => { let k = hd.findIndex((h, i) => !used[i] && h[0] === o && h[1] === p); if (k >= 0) { used[k] = true; right++; return; } k = hd.findIndex((h, i) => !used[i] && h[1] === p); if (k >= 0) { used[k] = true; wrong++; return; } extra++; });
  const qT = [], badQ = [], missQ = [], unl = []; let prevAsk = null;
  res.turns.forEach(t => { const lb = m[t.t] || {}, a = t.ask && t.ask.fc ? t.ask : null;
    const dupe = a && prevAsk && prevAsk.span === a.span && prevAsk.msg === t.msg; prevAsk = a ? { span: a.span, msg: t.msg } : null;
    if (a && !dupe) qT.push(t.t);
    const req = kit === 'run2' ? !!lb.q_req : lb.ask === 1, allowed = kit === 'run2' ? !!lb.q : lb.ask === 1, lab = kit === 'run2' ? true : lb.ask != null;
    if (a && !dupe && !allowed) (lab ? badQ : unl).push(t.t);
    if (req && !a && !dupe) missQ.push(t.t); });
  return { q: qT.length, qT, badQ, missQ, unl, right, open: used.filter(x => !x).length, wrong, extra, hand: hd.length };
}
const P5 = path.join(R.KIT0, '..', 'probe_b5');
const b5probe = sid => { const o = {}; fs.readdirSync(P5).forEach(f => { const m = new RegExp('^' + sid + '_t(\\d+)\\.json$').exec(f); if (m) { const y = JSON.parse(fs.readFileSync(path.join(P5, f), 'utf8')); if (y.ok) o[Number(m[1])] = y.out; } }); return o; };
const rows = [], tot = {};
for (const kit of ['run', 'run2']) for (const sid of R.SIDS) {
  const row = { kit, sid, base: BASEQ[sid] }, sub = Object.assign(kit === 'run' ? b5probe(sid) : {}, subOf(PROBE, kit, sid, 1e9));
  [['b5', B5, {}], ['b6', FL, { remap: true }], ['b6p', FL, { remap: true, subst: sub }]].forEach(([md, fl, op]) => { const r = R.replay(sid, fl, KITS[kit], op);
    row[md] = Object.assign(score(kit, sid, r), { probed: op.subst ? Object.keys(op.subst).map(Number) : [], fc: r.fc.map(f => [f.id, f.p, f.outcome || 'open', String(f.q).slice(0, 40)]) });
    const T = tot[kit + md] = tot[kit + md] || { q: 0, bad: 0, miss: 0, unl: 0, right: 0, open: 0, wrong: 0, extra: 0, hand: 0 };
    T.q += row[md].q; T.bad += row[md].badQ.length; T.miss += row[md].missQ.length; T.unl += row[md].unl.length; ['right', 'open', 'wrong', 'extra', 'hand'].forEach(k => { T[k] += row[md][k]; }); });
  rows.push(row);
}
const cell = x => x.q + (x.badQ.length ? ' ✗q' + x.badQ.join(',') : '') + (x.missQ.length ? ' ✗miss' + x.missQ.join(',') : '') + (x.unl.length ? ' ?' + x.unl.join(',') : '');
const cal = x => x.right + '/' + x.open + '/' + x.wrong + (x.extra ? '+' + x.extra : '');
console.log('| run | sid | BASE q | b5 q | b6 q | b6p q | b5 calib r/o/W(+x) | b6 calib | b6p calib | probed |');
console.log('|---|---|---|---|---|---|---|---|---|---|');
rows.forEach(r => console.log('| ' + [r.kit, r.sid, r.base, cell(r.b5), cell(r.b6), cell(r.b6p), cal(r.b5), cal(r.b6), cal(r.b6p), r.b6p.probed.join(' ')].join(' | ') + ' |'));
['run', 'run2'].forEach(k => { const bq = Object.values(BASEQ).reduce((a, b) => a + b, 0); console.log('| **' + k + ' total** | | ' + bq + ' | ' + ['b5', 'b6', 'b6p'].map(md => { const T = tot[k + md]; return T.q + ' (✗q ' + T.bad + ', ✗miss ' + T.miss + ', ? ' + T.unl + ')'; }).join(' | ') + ' | ' + ['b5', 'b6', 'b6p'].map(md => { const T = tot[k + md]; return T.right + '/' + T.open + '/' + T.wrong + '+' + T.extra; }).join(' | ') + ' | (hand ' + tot[k + 'b5'].hand + ') |'); });
const ix = process.argv.indexOf('--json'); if (ix > 0) fs.writeFileSync(process.argv[ix + 1], JSON.stringify({ rows, tot, BASEQ }, null, 1));
