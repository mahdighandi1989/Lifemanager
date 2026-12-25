// table.js [--json OUT] — the item-9 replay table of ml2-b5: the 121 recorded ML2FC turns replayed (tests/ml2_fc_replay.js) in three modes —
//   run   the run's NEW set (ML2_A11, ML2_A13, ML2_FCKEEP), recorded outputs (= reports/ml2fc/run.md);
//   b5    + the seven ml2-b5 flags (the switch set), recorded outputs;
//   b5p   the switch set with the real-model probe (kit/ml2fc/probe_b5) in place of the probed turns.
// Per scenario: the page's FC closed questions (vs BASE page of run.md), the store's calibration against the hand count (right / open / WRONG).
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const BASEQ = { s01: 1, pwC2: 1, tD2: 4, oA1: 2, dB2: 0, s20: 1, s31: 1, s28: 0, s32: 1, oC1: 1, dB3: 1, nB1: 0 };
const RUN = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP'], B5 = RUN.concat(['ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV']);
const PROBE = path.join(R.KIT0, '..', 'probe_b5');
const probes = sid => { const o = {}; fs.readdirSync(PROBE).forEach(f => { const m = new RegExp('^' + sid + '_t(\\d+)\\.json$').exec(f); if (m) { const y = JSON.parse(fs.readFileSync(path.join(PROBE, f), 'utf8')); if (y.ok) o[Number(m[1])] = y.out; } }); return o; };
function score(res, sid) { const st = R.calibOf(res), hd = R.labelCalib(sid) || [], used = hd.map(() => false); let right = 0, wrong = 0, extra = 0;
  st.forEach(([o, p]) => { let k = hd.findIndex((h, i) => !used[i] && h[0] === o && h[1] === p); if (k >= 0) { used[k] = true; right++; return; } k = hd.findIndex((h, i) => !used[i] && h[1] === p); if (k >= 0) { used[k] = true; wrong++; return; } extra++; });
  return { right, open: used.filter(x => !x).length, wrong, extra, hand: hd.length }; }
const rows = [], tot = {};
for (const sid of R.SIDS) {
  const row = { sid, base: BASEQ[sid] };
  [['run', RUN, null], ['b5', B5, null], ['b5p', B5, probes(sid)]].forEach(([m, fl, sub]) => { const r = R.replay(sid, fl, null, sub ? { subst: sub } : {});
    const c = score(r, sid); row[m] = { q: r.askedFC, qAll: r.asked, ...c, probed: sub ? Object.keys(sub).map(Number) : [] };
    tot[m] = tot[m] || { q: 0, right: 0, open: 0, wrong: 0, extra: 0, hand: 0 }; ['q', 'right', 'open', 'wrong', 'extra', 'hand'].forEach(k => { tot[m][k] += row[m][k === 'q' ? 'q' : k]; }); });
  rows.push(row);
}
const pad = (x, n) => String(x).padEnd(n);
console.log('| sid | BASE q | run q | b5 q | b5p q | run calib r/o/W | b5 calib r/o/W | b5p calib r/o/W | probed turns |');
console.log('|---|---|---|---|---|---|---|---|---|');
rows.forEach(r => console.log('| ' + [r.sid, r.base, r.run.q, r.b5.q, r.b5p.q, r.run.right + '/' + r.run.open + '/' + r.run.wrong, r.b5.right + '/' + r.b5.open + '/' + r.b5.wrong, r.b5p.right + '/' + r.b5p.open + '/' + r.b5p.wrong, r.b5p.probed.join(' ')].join(' | ') + ' |'));
const bq = Object.values(BASEQ).reduce((a, b) => a + b, 0);
console.log('| total | ' + bq + ' | ' + tot.run.q + ' | ' + tot.b5.q + ' | ' + tot.b5p.q + ' | ' + ['run', 'b5', 'b5p'].map(m => tot[m].right + '/' + tot[m].open + '/' + tot[m].wrong).join(' | ') + ' | (hand ' + tot.run.hand + ') |');
const ix = process.argv.indexOf('--json'); if (ix > 0) fs.writeFileSync(process.argv[ix + 1], JSON.stringify({ rows, tot, BASEQ }, null, 1));
