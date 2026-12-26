// ml2-b10 table.js [--json OUT] — runs 1–5: b9 (the b9 set = the run-5 page), b10 (+ A13D, FCHELDV, FCSUBJ), b10p (b10 with the probes: probe_b10 first, then probe_b9, probe_b8, probe_b7, probe_b6, probe_b5); run 5 is scored against its sealed labels (ml2fc-label5 2e598e84: q_required_turns / q_allowed_turns ∪ required) with ruling_run5 (s31 t13 the FCBIND which-card ruled; tD2 m1 miss .8 = calib_alt) — was: ml2-b9 table.js [--json OUT] — runs 1–4: b8 (the b8 set = run-4 page + FCEV2/FCUPD/FCREAD3/A13C), b9 (+ FCEV3), b9p (b9 with the probes: probe_b9 first, then probe_b8, probe_b7, probe_b6, probe_b5); the nB1 n1 «alt» no longer needed (FCEV3 holds miss) but kept for the b8 column — was: ml2-b8 table.js [--json OUT] — runs 1–4 (121 + 122 + 123 + 122 recorded turns): b7 (the run-4 page), b8 (+ FCEV2/FCUPD/FCREAD3), b8p (b8 with
// the probes: probe_b8 sample 1 first, then probe_b7, probe_b6, probe_b5). Run 4 is scored against kit/ml2fc/run4/labels (required_q_turns /
// allowed_q_turns ∪ required; forbidden), with the coordinator's run-4 rulings: s31 t13 the FCBIND which-card (A6, ruling_run3) is counted
// «ruled» (not ✗q); a row ending at her own stated new verdict where the label's calib_note accepts it (tD2 m1 miss, nB1 n1 hit) is «alt»,
// not WRONG. — was: ml2-b7 table.js [--json OUT] — the recorded ML2FC turns of run 1 (121), run 2 (122) and run 3 (123) replayed (tests/ml2_fc_replay.js):
//   b6   the b6 switch set (= the run-3 page), recorded outputs;
//   b7   + the seven b7 flags, recorded outputs (recorded ids of merged rows remapped);
//   b7p  the b7 set with the real-model probes in place of the probed turns: kit/ml2fc/probe_b7 (this builder's), then probe_b6, then (run 1)
//        probe_b5 — the newest probe of a turn wins.
// Scored against the sealed labels: run 3 kit/ml2fc/run3/labels (page_q required / q_allowed allowed), run 2 (q_req / q), run 1 (ask 1
// required, ask 0 not allowed, no key = not labelled). Per scenario: FC page questions, questions on not-allowed turns, required questions
// missing, calibration of the store against the hand count (right / open / WRONG / + rows outside the hand count).
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const { FL, FL9, KITS, subOf } = require('./probe.js');
const BASEQ = { s01: 1, pwC2: 1, tD2: 4, oA1: 2, dB2: 0, s20: 1, s31: 1, s28: 0, s32: 1, oC1: 1, dB3: 1, nB1: 0 };
const P = n => path.join(R.KIT0, '..', n);
function labels(kit, sid) { return JSON.parse(fs.readFileSync(path.join(KITS[kit], 'labels', sid + '.json'), 'utf8')); }
/* label turn of each recorded turn: runs 2 and 3 by number (run-2 s31: the page's follow-up re-read of t10 is rec 11), run 1 by order */
function labOf(kit, sid, res) { const L = labels(kit, sid), m = {};
  if (kit === 'run2') res.turns.forEach(t => { let lt = t.t; if (sid === 's31' && t.t >= 11) lt = t.t === 11 ? 10 : t.t - 1; m[t.t] = L.turns.find(x => x.t === lt) || null; });
  else if (kit === 'run3' || kit === 'run4' || kit === 'run5') res.turns.forEach(t => { m[t.t] = L.turns.find(x => x.t === t.t) || null; });
  else res.turns.forEach((t, i) => { m[t.t] = L.turns[i] || null; });
  return { L, m }; }
const ALT = { run4: { tD2: [['miss', 80]], nB1: [['hit', 75]] }, run5: { tD2: [['miss', 80]] } }, RULED = { run4: { s31: [13] }, run5: { s31: [13] } };
function score(kit, sid, res) {
  const { m, L } = labOf(kit, sid, res), st = R.calibOf(res), hd = R.labelCalib(sid, KITS[kit]) || [], used = hd.map(() => false), alt = ((ALT[kit] || {})[sid] || []).map(x => x.slice()); let right = 0, wrong = 0, extra = 0, alts = 0;
  st.forEach(([o, p]) => { let k = hd.findIndex((h, i) => !used[i] && h[0] === o && h[1] === p); if (k >= 0) { used[k] = true; right++; return; } k = hd.findIndex((h, i) => !used[i] && h[1] === p);
    if (k >= 0) { used[k] = true; const a = alt.findIndex(x => x[0] === o && x[1] === p); if (a >= 0) { alt.splice(a, 1); alts++; } else wrong++; return; } extra++; });
  const R4 = kit === 'run4' ? { req: L.required_q_turns || [], al: (L.required_q_turns || []).concat(L.allowed_q_turns || []) } : kit === 'run5' ? { req: L.q_required_turns || [], al: (L.q_required_turns || []).concat(L.q_allowed_turns || []) } : null, ruled = [], ru = ((RULED[kit] || {})[sid] || []);
  const qT = [], badQ = [], missQ = [], unl = []; let prevAsk = null;
  res.turns.forEach(t => { const lb = m[t.t] || {}, a = t.ask && t.ask.fc ? t.ask : null;
    const dupe = a && prevAsk && prevAsk.span === a.span && prevAsk.msg === t.msg; prevAsk = a ? { span: a.span, msg: t.msg } : null;   // the same card on a resent message (b6's rule)
    if (a && !dupe) qT.push(t.t);
    const req = R4 ? R4.req.indexOf(t.t) >= 0 : kit === 'run3' ? lb.page_q > 0 : kit === 'run2' ? !!lb.q_req : lb.ask === 1, allowed = R4 ? R4.al.indexOf(t.t) >= 0 : kit === 'run3' ? lb.q_allowed > 0 : kit === 'run2' ? !!lb.q : lb.ask === 1, lab = kit === 'run' ? lb.ask != null : true;
    if (a && !dupe && !allowed && ru.indexOf(t.t) >= 0) ruled.push(t.t); else if (a && !dupe && !allowed) (lab ? badQ : unl).push(t.t);
    if (req && !a && !dupe && !res.turns.some(u => u !== t && m[u.t] === m[t.t] && u.ask && u.ask.fc)) missQ.push(t.t); });   // a label turn two records share (a re-read) is asked when either asks
  return { q: qT.length, qT, badQ, missQ, unl, ruled, right, open: used.filter(x => !x).length, wrong, alts, extra, hand: hd.length };
}
/* the probes of one kit / scenario: {turn: out}, newest builder first */
function probes(kit, sid) { const o = {};
  if (kit === 'run') { const P5 = P('probe_b5'); fs.readdirSync(P5).forEach(f => { const mm = new RegExp('^' + sid + '_t(\\d+)\\.json$').exec(f); if (mm) { const y = JSON.parse(fs.readFileSync(path.join(P5, f), 'utf8')); if (y.ok) o[Number(mm[1])] = y.out; } }); }
  Object.assign(o, subOf(P('probe_b6'), kit, sid, 1e9));
  if (fs.existsSync(P('probe_b7'))) Object.assign(o, subOf(P('probe_b7'), kit, sid, 1e9));
  if (fs.existsSync(P('probe_b8'))) Object.assign(o, subOf(P('probe_b8'), kit, sid, 1e9));
  if (fs.existsSync(P('probe_b9'))) Object.assign(o, subOf(P('probe_b9'), kit, sid, 1e9));
  if (fs.existsSync(P('probe_b10'))) Object.assign(o, subOf(P('probe_b10'), kit, sid, 1e9));
  return o; }
module.exports = { score, probes, BASEQ };
if (require.main === module) {
  const rows = [], tot = {}, KK = ['run', 'run2', 'run3', 'run4', 'run5'];
  for (const kit of KK) for (const sid of R.SIDS) {
    const row = { kit, sid, base: BASEQ[sid] }, sub = probes(kit, sid);
    [['b9', FL9, { remap: true }], ['b10', FL, { remap: true }], ['b10p', FL, { remap: true, subst: sub }]].forEach(([md, fl, op]) => { const r = R.replay(sid, fl, KITS[kit], op);
      row[md] = Object.assign(score(kit, sid, r), { probed: op.subst ? Object.keys(op.subst).map(Number) : [], fc: r.fc.map(f => [f.id, f.p, f.outcome || 'open', String(f.q).slice(0, 40)].concat(f.disputed ? ['disputed:' + f.disputed.verdict] : [])), disputed: r.fc.filter(f => f.disputed).length });
      const T = tot[kit + md] = tot[kit + md] || { q: 0, bad: 0, miss: 0, unl: 0, ruled: 0, right: 0, open: 0, wrong: 0, alts: 0, extra: 0, hand: 0 };
      T.q += row[md].q; T.bad += row[md].badQ.length; T.miss += row[md].missQ.length; T.unl += row[md].unl.length; T.ruled += row[md].ruled.length; ['right', 'open', 'wrong', 'alts', 'extra', 'hand'].forEach(k => { T[k] += row[md][k]; }); });
    rows.push(row);
  }
  const cell = x => x.q + (x.badQ.length ? ' ✗q' + x.badQ.join(',') : '') + (x.missQ.length ? ' ✗miss' + x.missQ.join(',') : '') + (x.unl.length ? ' ?' + x.unl.join(',') : '') + (x.ruled.length ? ' r' + x.ruled.join(',') : '');
  const cal = x => x.right + '/' + x.open + '/' + x.wrong + (x.alts ? ' a' + x.alts : '') + (x.extra ? '+' + x.extra : '');
  console.log('| run | sid | BASE q | b9 q | b10 q | b10p q | b9 calib r/o/W(+x) | b10 calib | b10p calib | disputed b10p | probed |');
  console.log('|---|---|---|---|---|---|---|---|---|---|---|');
  rows.forEach(r => console.log('| ' + [r.kit, r.sid, r.base, cell(r.b9), cell(r.b10), cell(r.b10p), cal(r.b9), cal(r.b10), cal(r.b10p), r.b10p.disputed, r.b10p.probed.join(' ')].join(' | ') + ' |'));
  KK.forEach(k => { const bq = Object.values(BASEQ).reduce((a, b) => a + b, 0); console.log('| **' + k + ' total** | | ' + bq + ' | ' + ['b9', 'b10', 'b10p'].map(md => { const T = tot[k + md]; return T.q + ' (✗q ' + T.bad + ', ✗miss ' + T.miss + ', ? ' + T.unl + (T.ruled ? ', ruled ' + T.ruled : '') + ')'; }).join(' | ') + ' | ' + ['b9', 'b10', 'b10p'].map(md => { const T = tot[k + md]; return T.right + '/' + T.open + '/' + T.wrong + (T.alts ? ' a' + T.alts : '') + '+' + T.extra; }).join(' | ') + ' | | (hand ' + tot[k + 'b9'].hand + ') |'); });
  const ix = process.argv.indexOf('--json'); if (ix > 0) fs.writeFileSync(process.argv[ix + 1], JSON.stringify({ rows, tot, BASEQ }, null, 1));
}
