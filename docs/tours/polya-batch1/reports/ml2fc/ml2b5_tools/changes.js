// changes.js — every turn whose FC effect (forecast / update / verdict / reopen events, the FC question asked, FC holds) differs between the
// run's NEW replay and the ml2-b5 switch replay with the probe (table.js modes «run» and «b5p»), for the hand classification (0 unexplained).
'use strict';
const fs = require('fs'), path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const RUN = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP'], B5 = RUN.concat(['ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV']);
const PROBE = path.join(R.KIT0, '..', 'probe_b5');
const probes = sid => { const o = {}; fs.readdirSync(PROBE).forEach(f => { const m = new RegExp('^' + sid + '_t(\\d+)\\.json$').exec(f); if (m) { const y = JSON.parse(fs.readFileSync(path.join(PROBE, f), 'utf8')); if (y.ok) o[Number(m[1])] = y.out; } }); return o; };
const sig = t => JSON.stringify({ ev: (t.ev || []).filter(e => /Forecast|Verdict/.test(e)), ask: t.ask && t.ask.fc ? t.ask.kind + ':' + t.ask.field : '', hold: (t.skip || []).filter(x => /FCOMIT|FCSURE|FCASK|FCTOL|FCCAL/.test(x)).map(x => x.split(':')[0] + ':' + x.split(':')[1]) });
const out = [];
for (const sid of R.SIDS) { const a = R.replay(sid, RUN), b = R.replay(sid, B5, null, { subst: probes(sid) });
  a.turns.forEach(ta => { const tb = b.turns.find(x => x.t === ta.t) || {}; if (sig(ta) !== sig(tb)) out.push(sid + ' t' + ta.t + (tb.probe ? ' [probe]' : '') + '\n   run ' + sig(ta) + '\n   b5p ' + sig(tb)); }); }
console.log(out.join('\n')); console.log('changed turns: ' + out.length);
