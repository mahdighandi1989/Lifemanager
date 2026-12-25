// changes.js [run|run2|both] — every recorded ML2FC turn whose FC effect, page question or FC skip / drop changes between the b5 switch set
// and the b5 + b6 set (tests/ml2_fc_replay.js, recorded outputs only). Each changed turn must be one of the b6 fixes (0 unexplained).
'use strict';
const path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const B5 = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV', 'ML2_FC'];
const B6 = B5.concat(['ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2']);
const KITS = { run: R.KIT0, run2: path.join(R.KIT0, '..', 'run2') };
const which = process.argv[2] || 'both', out = [];
for (const k of (which === 'both' ? ['run', 'run2'] : [which])) for (const sid of R.SIDS) {
  const a = R.replay(sid, B5, KITS[k]), b = R.replay(sid, B6, KITS[k]);
  const sig = t => JSON.stringify([t.ev || [], t.ask ? [t.ask.kind, t.ask.field, t.ask.span] : null, (t.skip || []).filter(x => !/FCHELD: the held forecast/.test(x)), t.drop || []]);
  b.turns.forEach(tb => { const ta = a.turns.find(x => x.t === tb.t) || {}; if (sig(ta) !== sig(tb)) out.push({ run: k, sid, t: tb.t, b5: { ev: ta.ev, ask: ta.ask && [ta.ask.kind, ta.ask.span], skip: ta.skip, drop: ta.drop }, b6: { ev: tb.ev, ask: tb.ask && [tb.ask.kind, tb.ask.span], skip: tb.skip, drop: tb.drop } }); });
}
out.forEach(c => { console.log('## ' + c.run + ' ' + c.sid + ' t' + c.t); ['b5', 'b6'].forEach(m => console.log('  ' + m + ' ev ' + JSON.stringify(c[m].ev) + ' ask ' + JSON.stringify(c[m].ask) + '\n     skip ' + JSON.stringify((c[m].skip || []).map(x => x.slice(0, 150))) + ' drop ' + JSON.stringify((c[m].drop || []).map(x => x.slice(0, 150))))); });
console.log('changed turns: ' + out.length);
if (process.argv.includes('--json')) require('fs').writeFileSync(process.argv[process.argv.indexOf('--json') + 1], JSON.stringify(out, null, 1));
