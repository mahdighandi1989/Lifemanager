// ml2-b4: classify the harmful items of a scored run. A (case, field, effect) item already read by b3 (reports/fix35/ml2b3_harmful.json,
// with the b3 run's own item for that case/field) carries b3's class; anything else is UNREAD and is printed to be read one by one.
// usage: node classify.js <score.json> <run dir> [--set eval|r34] [--labels primary|pre35] [--flags off|fc] [--json out]
'use strict';
const L = require('./lib.js'), fs = require('fs'), path = require('path');
const a = process.argv.slice(2), arg = (k, d) => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : d; };
const D = JSON.parse(fs.readFileSync(a[0], 'utf8')), run = a[1], set = arg('--set', 'eval'), labels = arg('--labels', 'primary'), flags = arg('--flags', 'fc');
const H3 = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ml2b3_harmful.json'), 'utf8'))[set + '_' + (labels === 'primary' ? 'ruled' : 'current')];
const B3 = JSON.parse(fs.readFileSync(a[0].replace(/[^/]*$/, 'sc_b3.json'), 'utf8')).rows.find(r => r.set === set && r.labels === labels && r.flags === 'off');
const cls3 = {}; H3.items.forEach(x => { const k = x.id + '|' + x.field; (cls3[k] = cls3[k] || []).push(x); });
const eff3 = {}; B3.harmful.forEach(x => { const k = x.id + '|' + x.field; (eff3[k] = eff3[k] || []).push(x.eff); });
/* ml2-b4 readings that replace b3's class (read through the fold, tests/test_ml2_b4.js a13 «recorded»): a bound page answer applies NO store
   effect, so beside it the direct close is the ONE close — the ruled (answer-only) label's store would leave the plan / forecast open */
const B4 = { 'plan_done|dB2|9': 1, 'plan_done|dB3|9': 1, 'fcast_verdict|pwC2|26': 1 };
const b4key = (x) => { const m = /^r34_tour_[A-D]_([A-Za-z0-9]+)-.*-t0*(\d+)$/.exec(x.id); return m ? x.field + '|' + m[1] + '|' + m[2] : ''; };
const READ = JSON.parse(fs.readFileSync(path.join(__dirname, "reads.json"), "utf8")).items.concat(JSON.parse(fs.readFileSync(path.join(__dirname, "..", "reads_r3.json"), "utf8")).items);
const row = D.rows.find(r => r.run === run && r.set === set && r.labels === labels && r.flags === flags);
const out = row.harmful.map(x => {
  const k = x.id + '|' + x.field, c3 = cls3[k] || [], e3 = eff3[k] || [];
  let cls = 'UNREAD', why = '';
  if (c3.length && e3.length === c3.length && e3.includes(x.eff) && new Set(c3.map(y => y.class)).size === 1) { cls = c3[0].class; why = 'b3: ' + c3[0].reason; }
  else if (x.auto === 'SAME' && c3.length && c3.every(y => y.class === 'span-boundary')) { cls = 'span-boundary'; why = 'same effect as the label (auto); b3 read the same case/field as span-boundary'; }
  if (cls === 'UNREAD') { const r = READ.find(r => r[0] === x.id && r[1] === x.field && (!r[2] || r[2] === x.eff) && (!r[5] || r[5] === labels)); if (r) { cls = r[3]; why = 'b4: ' + r[4]; } }
  if (cls === 'UNREAD' && x.auto === 'SAME' && x.field !== 'deadline_done') { cls = 'span-boundary'; why = 'b4 (auto): the same effect as the label (target / id / value / outcome); only spans differ'; }
  if (x.field === 'answers' && /pl120$/.test(x.id)) { cls = 'label artefact (A13)'; why = 'b4: the yes to «done?» closes the page question and applies nothing in the store; the direct plan_done is the one close (test_ml2_b4 a13: one plan closed)'; }
  if (B4[b4key(x)] && labels === 'primary' && x.auto === 'DIFF') { cls = 'label artefact (A13)'; why = 'b4: the bound answer applies nothing in the store; the direct close is the one close (the answer-only label would leave it open)'; }
  return Object.assign({ cls, why }, x);
});
const t = {}; out.forEach(x => { t[x.cls] = (t[x.cls] || 0) + 1; });
console.log(run, set, labels, flags, 'harmful', out.length, JSON.stringify(t));
out.filter(x => x.cls === 'UNREAD').forEach(x => console.log('### ' + x.id.replace(/^r34_tour_/, '') + ' ' + x.field + ' ' + x.auto + '\n  MSG: ' + x.msg.replace(/\n/g, ' ').slice(0, 300) + '\n  OUT: ' + JSON.stringify(x.out).slice(0, 400) + '\n  LAB: ' + (x.lab ? JSON.stringify(x.lab) : '(none) all ' + JSON.stringify(x.labAll)).slice(0, 400)));
if (arg('--json')) fs.writeFileSync(arg('--json'), JSON.stringify(out, null, 1));
