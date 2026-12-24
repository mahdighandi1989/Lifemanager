// ml2-b3: fold one recorded r34 turn's output (or its reference) over its own context; prints the trail of corrections and the touched data.
// usage: node foldone.js <record json of a run> [--ref <fixtures ml2rec tNNN.json>]
const path = require('path'), fs = require('fs'), vm = require('vm');
const W = '/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b3/apps/learning-architecture', SRC = path.join(W, 'src/app');
const EV = require(path.join(SRC, 'a49_events.js'));
const T = new Date().toISOString().slice(0, 10), A = { S: {}, h: () => '', fa: x => String(x), today: () => T }, c = { APP: A, window: {}, console }; vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), c);
const r = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), ri = process.argv.indexOf('--ref'), ref = ri > 0 ? JSON.parse(fs.readFileSync(process.argv[ri + 1], 'utf8')) : null;
const ctx = (ref || r).ctx || r.context; const out = r.out;
const base = EV.fromOpen(ctx.open || {}, { at: '1970-01-01T00:00:00Z', run: 'open' });
const x = EV.fromExtract(out, ctx, { at: '1970-01-01T00:00:01Z', run: 'r1', G: A.AGE, log: base });
const F = EV.fold(base.concat(x.events), {});
console.log('dropped', JSON.stringify(x.dropped), 'asks', JSON.stringify(x.asks.map(a => a.kind + ':' + a.field)), 'skipped', JSON.stringify(x.skipped.map(s => s.field + ':' + s.reason.slice(0, 60))));
console.log('trail', JSON.stringify(F.trail.filter(t => t.kind === 'Correction' || t.kind === 'Answer')));
const ids = new Set(x.events.filter(e => e.kind === 'Correction').map(e => ((e.payload || {}).target || {}).id));
console.log('data', JSON.stringify((F.state.data || []).filter(d => ids.has(d.id)).map(d => ({ id: d.id, value: d.value, unit: d.unit, corr: d.corr.length }))), 'reopened', JSON.stringify(F.state.reopened || []));
