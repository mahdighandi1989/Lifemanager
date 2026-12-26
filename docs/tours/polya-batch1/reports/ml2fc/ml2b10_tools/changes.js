// ml2-b9 changes.js [run|run2|run3|run4|all] (b8 set vs b8 + FCEV3; also the rows: verdict / p / disputed) — was: ml2-b8 changes.js [run|run2|run3|run4|all] (b7 set vs b7 + b8 set) — was: ml2-b7 changes.js [run|run2|run3|all] — every recorded ML2FC turn whose FC effect, page question, FC claim or FC skip / drop changes between
// the b6 switch set (the run-3 page) and the b6 + b7 set (tests/ml2_fc_replay.js, recorded outputs only). Each changed turn must be one of
// the b7 fixes (0 unexplained).
'use strict';
const path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const { FL, FL8, KITS } = require('./probe.js'), B5 = FL8, B6 = FL;
const which = process.argv[2] || 'all', out = [];
for (const k of (which === 'all' ? ['run', 'run2', 'run3', 'run4'] : [which])) for (const sid of R.SIDS) {
  const a = R.replay(sid, B5, KITS[k], { remap: true }), b = R.replay(sid, B6, KITS[k], { remap: true });
  const sig = t => JSON.stringify([t.ev || [], t.ask ? [t.ask.kind, t.ask.field, t.ask.span] : null, (t.skip || []), t.drop || []]);
  b.turns.forEach(tb => { const ta = a.turns.find(x => x.t === tb.t) || {}; if (sig(ta) !== sig(tb)) out.push({ run: k, sid, t: tb.t, b6: { ev: ta.ev, ask: ta.ask && [ta.ask.kind, ta.ask.span], skip: ta.skip, drop: ta.drop }, b7: { ev: tb.ev, ask: tb.ask && [tb.ask.kind, tb.ask.span], skip: tb.skip, drop: tb.drop } }); });
  const qa = JSON.stringify(a.fc.map(f => [f.id, f.q, f.p, f.outcome, !!f.disputed])), qb = JSON.stringify(b.fc.map(f => [f.id, f.q, f.p, f.outcome, !!f.disputed])); if (qa !== qb) out.push({ run: k, sid, t: 'claims', b6: { ev: a.fc.map(f => f.q) }, b7: { ev: b.fc.map(f => f.q) } });
}
out.forEach(c => { console.log('## ' + c.run + ' ' + c.sid + ' t' + c.t); ['b6', 'b7'].forEach(m => console.log('  ' + m + ' ev ' + JSON.stringify(c[m].ev) + ' ask ' + JSON.stringify(c[m].ask) + '\n     skip ' + JSON.stringify((c[m].skip || []).map(x => x.slice(0, 150))) + ' drop ' + JSON.stringify((c[m].drop || []).map(x => x.slice(0, 150))))); });
console.log('changed turns: ' + out.length);
if (process.argv.includes('--json')) require('fs').writeFileSync(process.argv[process.argv.indexOf('--json') + 1], JSON.stringify(out, null, 1));
