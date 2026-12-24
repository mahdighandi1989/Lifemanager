// ml2-b4: one case read — message, label vs output of a field, and the verifier's verdicts. usage: node one.js <set eval|r34> <regex> <recDir> [field] [flags off|fc]
const L = require('./lib.js'); const [set, re, dir, field, fl] = process.argv.slice(2); L.setFlags(fl || 'fc');
const R = L.records(dir), cs = L.cases(set, 'primary', R.norm).filter(c => new RegExp(re).test(c.id));
for (const c of cs) { const r = R.norm[c.id]; if (!r || !r.out) continue; const lab = L.E.expand(c);
  console.log('###', c.id, '| today', c.context.today && c.context.today.iso); console.log(' MSG', c.context.msg.text.slice(0, 600)); if (c.context.reply) console.log(' REPLY', String(c.context.reply).slice(0, 200));
  const fs2 = field ? field.split(',') : []; fs2.forEach(f => { console.log(' LAB.' + f, JSON.stringify(L.Sc.itemsOf(f, lab)).slice(0, 900)); console.log(' OUT.' + f, JSON.stringify(L.Sc.itemsOf(f, r.out)).slice(0, 900)); });
  const m = L.fold(r.out, c.context); console.log(' dropped', JSON.stringify(m.x.dropped).slice(0, 700)); console.log(' skipped', JSON.stringify(m.x.skipped).slice(0, 500)); console.log(' asks', JSON.stringify(m.x.asks).slice(0, 400));
  if (fs2.includes('calc')) { console.log(' OPEN data', JSON.stringify((c.context.open || {}).data || []).slice(0, 700)); console.log(' STORE calcs', JSON.stringify((m.F.state.calcs || []).filter(x => /^r1#/.test(x.id)).map(x => [x.span, x.expr, x.inputs, x.result, x.value, x.ok, x.unjudged || false])).slice(0, 900)); } }
