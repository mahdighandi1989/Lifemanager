// ml2-b4: one row per switch family for a run: harmful items by class (real / unread / other) on both label sets and both sets, the
// family's field P / R (primary labels), and the page-visible ST / FC counts. usage: node fam.js <score.json> <evalDir> <r34Dir> <clPrefix> [flags]
// clPrefix: the classified json files are <clPrefix>_<set>_<labels>.json (classify.js --json)
'use strict';
const fs = require('fs');
const [sf, ed, rd, cp, fl0] = process.argv.slice(2), flags = fl0 || 'fc';
const D = JSON.parse(fs.readFileSync(sf, 'utf8')), FAM = D.fam;
const famOf = x => x.field === 'retract' && (((x.out || {}).target || {}).kind === 'fcast' || ((x.lab || {}).target || {}).kind === 'fcast') ? 'FC' : Object.keys(FAM).find(f => FAM[f].includes(x.field)) || 'other';
const row = (set, lb) => D.rows.find(r => r.run === (set === 'eval' ? ed : rd) && r.set === set && r.labels === lb && r.flags === flags);
const cl = (set, lb) => { try { return JSON.parse(fs.readFileSync(cp + '_' + set + '_' + lb + '.json', 'utf8')); } catch (e) { return null; } };
const sh = id => id.replace(/^r34_tour_[A-D]_/, '').replace(/-achat_\w+-t0*/, ' t').replace(/^[a-z_0-9]+-/, '');
const pc = v => v == null ? '—' : (100 * v).toFixed(0);
console.log('| fam | P / R eval · r34 (primary) | real irr. eval: primary ⇒ pre35 | real irr. r34: primary ⇒ pre35 | unread (eval / r34, primary) | page (r34, primary) |');
console.log('|---|---|---|---|---|---|');
for (const f of Object.keys(FAM)) {
  const pr = s => FAM[f].map(k => { const v = (row(s, 'primary').fields || {})[k]; return v ? k + ' ' + pc(v.p) + '/' + pc(v.r) : ''; }).filter(Boolean).join(', ');
  const real = (s, lb) => { const c = cl(s, lb); if (!c) return '?'; const r = c.filter(x => famOf(x) === f && x.cls === 'real meaning error'); return r.length + (r.length ? ' (' + r.map(x => sh(x.id)).join(', ') + ')' : ''); };
  const un = s => { const c = cl(s, 'primary'); return c ? c.filter(x => famOf(x) === f && x.cls === 'UNREAD').length : '?'; };
  let page = '';
  const R = row('r34', 'primary');
  if (f === 'ST') page = 'false ✗ ' + R.st.false_x.length + ', missed ✗ ' + R.st.missed_x.length + ', «·» ' + R.st.unjudged.length + ' (eval: ' + row('eval', 'primary').st.false_x.length + ' / ' + row('eval', 'primary').st.missed_x.length + ' / ' + row('eval', 'primary').st.unjudged.length + ')';
  if (f === 'FC') { const E = row('eval', 'primary'); page = 'lost ' + R.fc.lost.length + '/' + E.fc.lost.length + ' (r34/eval), held+asked ' + R.fc.held_asked.length + '/' + E.fc.held_asked.length + ', extra 🎯 ' + R.fc.extra.length + '/' + E.fc.extra.length + ', wrong/extra settle ' + (R.fc.settled_wrong.length + R.fc.settled_extra.length) + '/' + (E.fc.settled_wrong.length + E.fc.settled_extra.length); }
  console.log('| ' + f + ' | ' + pr('eval') + ' · ' + pr('r34') + ' | ' + real('eval', 'primary') + ' ⇒ ' + real('eval', 'pre35') + ' | ' + real('r34', 'primary') + ' ⇒ ' + real('r34', 'pre35') + ' | ' + un('eval') + ' / ' + un('r34') + ' | ' + page + ' |');
}
const tot = (s, lb) => { const R = row(s, lb); return R.totals.harmful; };
console.log('\nharmful (all families): eval ' + tot('eval', 'primary') + ' (pre35 ' + tot('eval', 'pre35') + '), r34 ' + tot('r34', 'primary') + ' (pre35 ' + tot('r34', 'pre35') + '); closed questions of the outputs: eval ' + row('eval', 'primary').asks.total + ', r34 ' + row('r34', 'primary').asks.total);
