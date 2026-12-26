// ml2-b10 changes.js [run|run2|run3|run4|run5|all] [--json OUT] — every recorded ML2FC turn of runs 1–5 whose FC effect, page question, FC
// skip / drop, held-verdict line (FCHELDV) or FC row (id, claim, p, verdict, disputed, subj) changes between the b9 set (the run-5 page) and
// the b9 set + the b10 flags (ML2_A13D, ML2_FCHELDV, ML2_FCSUBJ), recorded outputs only (tests/ml2_fc_replay.js). Each change is classed:
//   note     only new skip notes of the b10 rules (A13D «the card is about …», FCSUBJ «shown as …»): nothing booked, asked or shown changes
//   subj     an FC row gains subj (FCSUBJ: the claim as she reads it); id, claim q, p, due, verdict unchanged
//   close    a parked hit / miss card withdrawn because the forecast it carries (A13D) is settled — nothing she sees changes
//   BEHAVIOUR anything else (also any other change of a page card's end status) (an event, a card, a held-verdict line, a verdict / p of a row) — each must be one of the b10 fixes
// — was: ml2-b9 changes.js (b8 set vs b8 + FCEV3).
'use strict';
const path = require('path');
const R = require(path.join(__dirname, '../../../../../../apps/learning-architecture/tests/ml2_fc_replay.js'));
const { FL, FL9, KITS } = require('./probe.js');
const which = process.argv[2] && !/^--/.test(process.argv[2]) ? process.argv[2] : 'all', out = [];
const NOTE = /^(fcast_verdict|fcast): (A13D: the hit \/ miss card|FCSUBJ: )/;
for (const k of (which === 'all' ? ['run', 'run2', 'run3', 'run4', 'run5'] : [which])) for (const sid of R.SIDS) {
  const a = R.replay(sid, FL9, KITS[k], { remap: true }), b = R.replay(sid, FL, KITS[k], { remap: true });
  const beh = t => JSON.stringify([t.ev || [], t.ask ? [t.ask.kind, t.ask.field, t.ask.span] : null, (t.skip || []).filter(x => !NOTE.test(x)), t.drop || [], t.heldV || []]);
  b.turns.forEach(tb => { const ta = a.turns.find(x => x.t === tb.t) || {};
    const notes = (tb.skip || []).filter(x => NOTE.test(x)), same = beh(ta) === beh(tb);
    if (same && !notes.length) return;
    out.push({ run: k, sid, t: tb.t, cls: same ? 'note' : 'BEHAVIOUR', notes: notes.map(x => x.slice(0, 200)), b9: { ev: ta.ev, ask: ta.ask && [ta.ask.kind, ta.ask.span], skip: (ta.skip || []).map(x => x.slice(0, 160)), heldV: ta.heldV }, b10: { ev: tb.ev, ask: tb.ask && [tb.ask.kind, tb.ask.span], skip: (tb.skip || []).filter(x => !NOTE.test(x)).map(x => x.slice(0, 160)), heldV: tb.heldV } }); });
  const row = f => [f.id, f.q, f.p, f.due, f.outcome, !!f.disputed];
  const qa = JSON.stringify(a.fc.map(row)), qb = JSON.stringify(b.fc.map(row));
  if (qa !== qb) out.push({ run: k, sid, t: 'rows', cls: 'BEHAVIOUR', b9: { fc: a.fc.map(row) }, b10: { fc: b.fc.map(row) } });
  else { const sj = b.fc.filter(f => f.subj).map(f => [f.id, f.q, f.subj]); if (sj.length) out.push({ run: k, sid, t: 'rows', cls: 'subj', subj: sj }); }
  const cs = c => JSON.stringify((c.cards || []).map(x => [x[0], x[1]]));
  if (cs(a) !== cs(b)) { const chg = b.cards.filter(x => { const y = (a.cards || []).find(z => z[0] === x[0]); return !y || y[1] !== x[1]; });
    const closeOk = chg.every(x => x[1] === 'withdrawn' && x[2] && (b.fc.find(f => f.id === x[2]) || {}).outcome);
    out.push({ run: k, sid, t: 'cards', cls: closeOk ? 'close' : 'BEHAVIOUR', b9: { cards: a.cards }, b10: { cards: b.cards } }); }
}
out.forEach(c => { console.log('## ' + c.cls + ' ' + c.run + ' ' + c.sid + ' t' + c.t + (c.subj ? ' ' + JSON.stringify(c.subj) : '') + (c.notes && c.notes.length ? '  notes ' + JSON.stringify(c.notes) : ''));
  if (c.cls === 'BEHAVIOUR' || c.cls === 'close') ['b9', 'b10'].forEach(m => console.log('  ' + m + ' ' + JSON.stringify(c[m]))); });
const n = cl => out.filter(c => c.cls === cl).length;
console.log('changed: ' + out.length + ' · note ' + n('note') + ' · subj ' + n('subj') + ' · close ' + n('close') + ' · BEHAVIOUR ' + n('BEHAVIOUR'));
if (process.argv.includes('--json')) require('fs').writeFileSync(process.argv[process.argv.indexOf('--json') + 1], JSON.stringify(out, null, 1));
