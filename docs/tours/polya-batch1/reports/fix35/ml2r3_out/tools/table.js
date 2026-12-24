// ml2-b4: the per-family table (markdown) of one scored run: fields P / R / let-through / harmful, and the harmful items by class.
// usage: node table.js <score.json> <run dir> <set> <labels> <flags> <classified.json>
'use strict';
const fs = require('fs');
const [sf, run, set, labels, flags, cf] = process.argv.slice(2);
const D = JSON.parse(fs.readFileSync(sf, 'utf8')), FAM = D.fam, row = D.rows.find(r => r.run === run && r.set === set && r.labels === labels && r.flags === flags);
const C = cf ? JSON.parse(fs.readFileSync(cf, 'utf8')) : [];
const famOf = x => x.field === 'retract' && (((x.out || {}).target || {}).kind === 'fcast' || ((x.lab || {}).target || {}).kind === 'fcast') ? 'FC' : Object.keys(FAM).find(f => FAM[f].includes(x.field)) || 'other';
const pc = v => v == null ? '—' : (100 * v).toFixed(0);
const out = ['| fam | field | label / out | P / R | let-through wrong | harmful | real (read) | unread |', '|---|---|---|---|---|---|---|---|'];
for (const f of Object.keys(FAM)) for (const k of FAM[f]) {
  const v = row.fields[k]; if (!v) continue;
  const hs = C.filter(x => x.field === k && famOf(x) === f), real = hs.filter(x => x.cls === 'real meaning error'), un = hs.filter(x => x.cls === 'UNREAD');
  out.push('| ' + f + ' | ' + k + ' | ' + v.label + ' / ' + v.out + ' | ' + pc(v.p) + ' / ' + pc(v.r) + ' | ' + v.lt + ' | ' + (v.harmful == null ? '—' : hs.length) + ' | ' + (v.harmful == null ? '—' : real.length + (real.length ? ' (' + real.map(x => x.id.replace(/^r34_tour_[A-D]_/, '').replace(/-achat_\w+-t0*/, ' t').replace(/^[a-z_0-9]+-/, '')).join(', ') + ')' : '')) + ' | ' + (v.harmful == null ? '—' : un.length) + ' |');
}
const fcR = C.filter(x => famOf(x) === 'FC' && x.field === 'retract');
if (fcR.length) out.push('| FC | retract (target fcast) | | | | ' + fcR.length + ' | ' + fcR.filter(x => x.cls === 'real meaning error').length + ' | ' + fcR.filter(x => x.cls === 'UNREAD').length + ' |');
const t = {}; C.forEach(x => { t[x.cls] = (t[x.cls] || 0) + 1; });
console.log('**' + run + ' · ' + set + ' · ' + labels + ' labels · flags ' + flags + '** — scored ' + row.scored + ', malformed ' + row.malformed + ', P ' + pc(row.totals.p) + ' R ' + pc(row.totals.r) + ', verified-and-wrong ' + row.totals.verified_wrong + ', harmful ' + row.totals.harmful + ' = ' + Object.entries(t).map(([k, v]) => k + ' ' + v).join(' + '));
console.log('ST page: calc lines ' + row.st.lines + ', false ✗ ' + row.st.false_x.length + ', missed ✗ ' + row.st.missed_x.length + ', «·» unjudged ' + row.st.unjudged.length + ' (label-wrong among them ' + row.st.unjudged_wrong_label.length + '). FC page: forecasts lost ' + row.fc.lost.length + ', held with one question ' + row.fc.held_asked.length + ', held quietly (uncertain) ' + row.fc.held_quiet.length + ', wrong / extra settles ' + (row.fc.settled_wrong.length + row.fc.settled_extra.length) + ', settles missed ' + row.fc.settle_missed.length + ', extra 🎯 ' + row.fc.extra.length + ', p differs ' + row.fc.p_diff.length);
console.log(out.join('\n'));
