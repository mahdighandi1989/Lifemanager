// ml2-b4: which cases ask a different number of closed questions with the b4 flags on vs off. usage: node askdiff.js <set> <dir>
const L = require('./lib.js'); const [set, dir] = process.argv.slice(2); const R = L.records(dir), cs = L.cases(set, 'primary', R.norm).filter(c => R.norm[c.id] && R.norm[c.id].out);
const n = (c) => { const m = L.fold(R.norm[c.id].out, c.context); return (m.x.asks || []).map(a => a.kind + ':' + a.field).concat((m.F.state.asks || []).filter(a => m.x.events.some(e => e.id === a.ev)).map(a => 'corr:' + a.target)); };
let d = 0; for (const c of cs) { L.setFlags('off'); const a = n(c); L.setFlags('fc'); const b = n(c); if (a.length !== b.length) { d += b.length - a.length; console.log(c.id.replace(/^r34_tour_/, ''), JSON.stringify(a), '=>', JSON.stringify(b), '|', c.context.msg.text.slice(0, 90)); } }
console.log('net', d);
