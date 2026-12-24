// ml2-b3: scores side by side — code (b2 / b3) × outputs (runs) × labels (CURRENT / RULED overlay, tests/ml2_eval/ruled35/overlay.json).
// usage: node compare.js <out.json> [--rows a,b,…]   (S = /tmp/claude-0/s/967059300564/scratchpad; worktrees S/wt_ml2b2 and S/wt_ml2b3)
const path = require('path'), fs = require('fs');
const S = '/tmp/claude-0/s/967059300564/scratchpad', W3 = path.join(S, 'wt_ml2b3/apps/learning-architecture'), W2 = path.join(S, 'wt_ml2b2/apps/learning-architecture');
const code = { b2: require(path.join(W2, 'tests/ml2_score.js')), b3: require(path.join(W3, 'tests/ml2_score.js')) };
const RA = require(path.join(W3, 'tests/ml2_real_arm.js')), E = require(path.join(W3, 'tests/test_ml2_eval_schema.js'));
const REC = path.join(W3, 'tests/ml2_eval/recorded'), OV = JSON.parse(fs.readFileSync(path.join(W3, 'tests/ml2_eval/ruled35/overlay.json'), 'utf8'));
const { ruled: ruled0 } = require('./compare_lib.js'); const ruled = (c, r, k) => ruled0(c, r, k, OV);
const evalAll = E.loadAll(), r34old = RA.recCases(path.join(W3, 'tests/fixtures/ml2rec_x5'), '^r34_tour_'), r34new = RA.recCases(path.join(W3, 'tests/fixtures/ml2rec'), '^r34_tour_');
const rows = [];
function row(name, ver, dir, cases, kind, labels, spans) {
  if (!fs.existsSync(dir)) { console.log('skip (no dir) ' + name); return; }
  const Sc = code[ver], recs = Sc.readRecords(dir); let cs = cases, nr = 0;
  if (labels === 'ruled') { const r = ruled(cases, recs, kind); cs = r.cases; nr = r.n; }
  const rep = Sc.score(recs, { cases: cs, spans: spans || 'equiv', ids: cs.map(c => c.id).filter(i => recs[i]) }), t = rep.totals;
  const irr = Object.fromEntries(Object.entries(rep.irreversible).map(([k, v]) => [k, v.harmful]));
  rows.push({ name, code: ver, labels, relabelled: nr, scored: rep.scored, malformed: rep.malformed, P: +(100 * t.p).toFixed(1), R: +(100 * t.r).toFixed(1), item_exact: +(100 * t.item_exact).toFixed(1), vw: t.verified_wrong, harmful: t.harmful, irr });
}
for (const L of ['current', 'ruled']) {
  row('986 · b2 run (pre-errata x6) · b2 code', 'b2', path.join(REC, 'gemini-3.5-flash.b2'), evalAll, 'eval', L);
  row('986 · b2 run (pre-errata x6) · b3 code', 'b3', path.join(REC, 'gemini-3.5-flash.b2'), evalAll, 'eval', L);
  row('986 · b3 run (final x6) · b2 code', 'b2', path.join(REC, 'gemini-3.5-flash.b3'), evalAll, 'eval', L);
  row('986 · b3 run (final x6) · b3 code', 'b3', path.join(REC, 'gemini-3.5-flash.b3'), evalAll, 'eval', L);
  row('465 r34 · b2 run · x5 (b1) contexts · b2 code', 'b2', path.join(REC, 'gemini-3.5-flash.r34b2'), r34old, 'r34', L);
  row('465 r34 · b2 run · x5 (b1) contexts · b3 code', 'b3', path.join(REC, 'gemini-3.5-flash.r34b2'), r34old, 'r34', L);
  row('465 r34 · b3 run · x6 re-recorded contexts · b2 code', 'b2', path.join(REC, 'gemini-3.5-flash.r34b3'), r34new, 'r34', L);
  row('465 r34 · b3 run · x6 re-recorded contexts · b3 code', 'b3', path.join(REC, 'gemini-3.5-flash.r34b3'), r34new, 'r34', L);
}
fs.writeFileSync(process.argv[2] || 'compare_out.json', JSON.stringify(rows, null, 1));
for (const r of rows) console.log((r.labels + ' · ' + r.name).padEnd(70), 'rl', r.relabelled, 'n', r.scored, 'mal', r.malformed, 'P', r.P, 'R', r.R, 'ie', r.item_exact, 'VW', r.vw, 'H', r.harmful, JSON.stringify(r.irr));
