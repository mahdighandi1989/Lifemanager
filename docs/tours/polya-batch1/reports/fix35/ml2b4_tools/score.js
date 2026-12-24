// ml2-b4: scores of the real runs, per family and field, on both label sets (PRIMARY = ruled, «pre35») and both flag sets (off / fc).
// usage: node score.js <out.json> <evalDir> <r34Dir> [<evalDir> <r34Dir> …]   (dirs under tests/ml2_eval/recorded)
// Writes <out.json> = {rows: [{run, set, labels, flags, totals, fields, harmful: [...], st: {...}, fc: {...}}]} and prints the family table.
'use strict';
const L = require('./lib.js'), fs = require('fs');
const FAM = { ST: ['calc'], STORY: ['problem_ref', 'new_problems'], TK: ['retract', 'goal_update'], DATE: ['plans', 'plan_done', 'deadlines', 'deadline_done', 'past'],
  FC: ['fcast', 'fcast_update', 'fcast_verdict'], LOOP: ['answers', 'sys', 'rhythm', 'uncertain'],
  STAGE: ['results', 'steps', 'check', 'stuck', 'role', 'lesson', 'parts.data', 'parts.unknown', 'parts.conditions', 'parts.whole'] };
const ov = (a, b) => { a = L.V.norm(a); b = L.V.norm(b); return !!a && !!b && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0); };
function pair(A, B) { const used = new Set(), P = [], oa = []; A.forEach(a => { let j = B.findIndex((b, k) => !used.has(k) && b.id === a.id && !/^r1#/.test(a.id)); if (j < 0) j = B.findIndex((b, k) => !used.has(k) && /^r1#/.test(b.id) === /^r1#/.test(a.id) && ov(a.span || a.q, b.span || b.q)); if (j >= 0) { used.add(j); P.push([a, B[j]]); } else oa.push(a); }); return { P, oa, ob: B.filter((b, k) => !used.has(k)) }; }
function effects(recs, cs) {
  const asks = { total: 0, byField: {} }; const st = { lines: 0, false_x: [], missed_x: [], unjudged: [], unjudged_wrong_label: [] }, fc = { settled_wrong: [], settled_extra: [], settle_missed: [], lost: [], held_asked: [], held_quiet: [], extra: [], p_diff: [] };
  for (const c of cs) {
    const r = recs[c.id]; if (!r || !r.out) continue; const lab = L.E.expand(c);
    let Fl, Fm; try { Fl = L.fold(lab, c.context); Fm = L.fold(r.out, c.context); } catch (e) { continue; }
    const cl = (Fl.F.state.calcs || []).filter(x => /^r1#/.test(x.id)), cm = (Fm.F.state.calcs || []).filter(x => /^r1#/.test(x.id));
    st.lines += cm.length;
    const p = pair(cl, cm);
    p.P.forEach(([a, b]) => {
      const her = b.result !== '' && b.result != null;
      if (b.unjudged) { st.unjudged.push({ id: c.id, span: b.span, lab_ok: a.ok }); if (!a.ok && !a.unjudged && a.result !== '') st.unjudged_wrong_label.push({ id: c.id, span: b.span }); return; }
      if (her && !b.ok && a.ok) st.false_x.push({ id: c.id, span: b.span, out: { expr: b.expr, inputs: b.inputs, result: b.result, value: b.value }, lab: { expr: a.expr, value: a.value } });
      if (a.result !== '' && !a.ok && b.ok) st.missed_x.push({ id: c.id, span: b.span, out: { expr: b.expr, result: b.result, value: b.value }, lab: { expr: a.expr, value: a.value } });
    });
    p.ob.forEach(b => { if (b.unjudged) st.unjudged.push({ id: c.id, span: b.span, lab_ok: null }); else if (b.result !== '' && !b.ok) st.false_x.push({ id: c.id, span: b.span, extra: true, out: { expr: b.expr, inputs: b.inputs, result: b.result, value: b.value } }); });
    // FC: the forecasts her page shows
    const fl = Fl.F.state.fcasts || [], fm = Fm.F.state.fcasts || [], q = pair(fl.map(f => Object.assign({ span: f.q }, f)), fm.map(f => Object.assign({ span: f.q }, f)));
    const asked = (Fm.x.asks || []).some(a => /^fcast/.test(a.field));
    const allAsks = (Fm.x.asks || []).concat((Fm.F.state.asks || []).filter(a => Fm.x.events.some(e => e.id === a.ev)));
    asks.total += allAsks.length; allAsks.forEach(a => { const k = (a.kind || 'corr') + ':' + a.field; asks.byField[k] = (asks.byField[k] || 0) + 1; });
    q.P.forEach(([a, b]) => {
      const ao = a.outcome ? JSON.stringify(a.outcome) : '', bo = b.outcome ? JSON.stringify(b.outcome) : '';
      if (bo && ao && ao !== bo) fc.settled_wrong.push({ id: c.id, fc: b.id, lab: ao, out: bo });
      else if (bo && !ao) fc.settled_extra.push({ id: c.id, fc: b.id, out: bo, held_in_label: true });
      else if (ao && !bo) fc.settle_missed.push({ id: c.id, fc: b.id, lab: ao, asked });
      if (/^r1#/.test(b.id) && String(a.p) !== String(b.p)) fc.p_diff.push({ id: c.id, lab: a.p, out: b.p, span: b.q });
    });
    const heldQ = (Fm.x.skipped || []).some(k => k.field === 'fcast' && /uncertain|held/.test(k.reason || ''));
    q.oa.filter(a => /^r1#/.test(a.id)).forEach(a => (asked ? fc.held_asked : heldQ ? fc.held_quiet : fc.lost).push({ id: c.id, span: a.q, p: a.p }));
    q.ob.filter(b => /^r1#/.test(b.id)).forEach(b => fc.extra.push({ id: c.id, span: b.q, p: b.p }));
  }
  return { st, fc, asks };
}
function main() {
  const a = process.argv.slice(2), outFile = a[0], pairs = []; for (let i = 1; i + 1 < a.length; i += 2) pairs.push([a[i], a[i + 1]]);
  const rows = [];
  for (const [ed, rd] of pairs) for (const [set, dir] of [['eval', ed], ['r34', rd]].filter(x => x[1] !== '-')) {
    const R = L.records(dir);
    for (const labels of ['primary', 'pre35']) {
      const cs0 = L.cases(set, labels, R.norm), cs = cs0.filter(c => R.norm[c.id]);
      for (const flags of ['off', 'fc']) {
        L.setFlags(flags);
        const rep = L.Sc.score(R.raw, { cases: cs, spans: 'equiv', ids: cs.map(c => c.id) });
        const h = L.harmful(R.norm, cs), eff = effects(R.norm, cs);
        const fields = {}; Object.entries(rep.fields).forEach(([k, v]) => { fields[k] = { label: v.label, out: v.out, p: v.p, r: v.r, lt: v.let_through, held: v.held, caught_ask: v.caught_ask, caught_verifier: v.caught_verifier, harmful: (rep.irreversible[k] || {}).harmful }; });
        rows.push({ run: dir, set, labels, flags, scored: rep.scored, malformed: rep.malformed, totals: rep.totals, fields, harmful: h, st: eff.st, fc: eff.fc, asks: eff.asks });
        const t = rep.totals; console.log([dir, set, labels, flags].join(' · ').padEnd(56), 'n', rep.scored, 'mal', rep.malformed, 'P', (100 * t.p).toFixed(1), 'R', (100 * t.r).toFixed(1), 'VW', t.verified_wrong, 'H', t.harmful,
          '| FC H', h.filter(x => FAM.FC.includes(x.field)).length, 'lost', eff.fc.lost.length, 'heldQ', eff.fc.held_asked.length, 'quiet', eff.fc.held_quiet.length, 'settle≠', eff.fc.settled_wrong.length + eff.fc.settled_extra.length, '| ST false✗', eff.st.false_x.length, 'missed✗', eff.st.missed_x.length, '·', eff.st.unjudged.length, '| asks', eff.asks.total);
      }
    }
  }
  L.setFlags('off');
  fs.writeFileSync(outFile, JSON.stringify({ fam: FAM, rows }, null, 0));
}
if (require.main === module) main();
module.exports = { FAM, effects };
