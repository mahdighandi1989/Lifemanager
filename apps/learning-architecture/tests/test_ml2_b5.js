// ml2-b5 (docs/tours/polya-batch1/runners/ML2B5.md — the FC defects of the ML2FC live mini-tour, reports/ml2fc/run.md): red-first tests
// from the RECORDED live turns (docs/tours/polya-batch1/kit/ml2fc/run/<sid>/ml2rec, replayed by tests/ml2_fc_replay.js through the shadow's
// own SH.context + SH.step) plus look-alikes. Plain node, no browser, no model. Every rule sits behind its own flag (APP.Q31 / EV49.FLAGS),
// OFF by default; each flag-ON check FAILS on ml2fc-run b5bf8567 (run with LLA_SRC=<that checkout's src> to see it) and every rule is checked
// two-sided (flag OFF ⇒ exactly the old behaviour). Sections:
//   fcdue   the shadow's context rows of open forecasts carry their due (s20 t7: A11's after-due half fires; the hit on a part is refused)
//   fcsure  a verdict from her question settles nothing (s01 t11); a bare hit on a forecast of several parts before its due is a quiet hold
//           (dB2 3b); the extractor's boundary lines (asked / hedged ⇒ uncertain) only with the flag; plain verdicts untouched
//   fccal   a forecast due: the page's one calendar day wins over the model's other day (oA1 t3); a period due read as the page's DATE readers
//           read it (oA1 t4 «next week», s32 t1 «this month», dB2 t1 «this week»); dues the calendar already read are untouched
//   fcask   an uncertain forecast item asks no page question when the coach's reply asks (oA1 t2, dB3 t6); without that, it still asks
//   fctol   her verdict on the number a page hit / miss question asked about is booked, and that question closes (dB3 t9)
//   fcomit  a percent no booking item reads, next to her stated forecasts, is held (a Hold, listed in the next context), no question
//           (s20 t2, s32 t1); fully read messages and messages with no forecast are untouched
//   fcev    a fix of the words a verdict was taken from reopens that verdict with one hit / miss question (tD2 t11); its take-back restores it
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path'), fs = require('fs');
const R = require('./ml2_fc_replay.js');
let pass = 0; const fails = [], sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.stack || e)); } }
const J = x => JSON.stringify(x);
const BASE = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP'];   // the run's NEW set (ml2-b4)
const rep = (sid, extra) => R.replay(sid, BASE.concat(extra || []));
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fc = (res, id) => res.fc.find(f => f.id === id) || {};
function rec(sid, t) { const D = path.join(R.KIT0, sid, 'ml2rec'), f = fs.readdirSync(D).find(x => x.startsWith('t' + String(t).padStart(3, '0') + '_')); return JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')); }
/* one recorded turn folded alone (its recorded context, its own open records as the seed), with these flags */
function one(flags, r, outFix, ctxFix) {
  const M = R.load(BASE.concat(flags || [])), ctx = JSON.parse(J(r.ctx)), out = JSON.parse(J(r.out)); M.clock.today = ctx.today.iso;
  if (ctxFix) ctxFix(ctx); if (outFix) outFix(out, ctx);
  const base = M.EV.fromOpen(ctx.open || {}, { at: '1970-01-01T00:00:00Z', run: 'open' }), x = M.EV.fromExtract(out, ctx, { at: '1970-01-01T00:00:01Z', run: 'r1', G: M.APP.AGE, log: base });
  return { M, x, ctx, F: M.EV.fold(base.concat(x.events), {}) };
}
const vds = x => x.events.filter(e => e.kind === 'Verdict').map(e => e.payload.fc_id + ':' + e.payload.outcome);

guard('fcdue', () => {
  const on = rep('s20', ['ML2_FCDUE']), off = rep('s20');
  const r7 = T(on, 7), o7 = T(off, 7);
  ok((r7.ctxFc || []).some(f => f.id === 't1#fc1' && f.due === '2027-01-20'), 's20 t7: the open row of «both papers by month end» carries its due 2027-01-20 :: ' + J(r7.ctxFc));
  ok((r7.drop || []).some(d => /after its period/.test(d)) && !(r7.skip || []).some(x => /may still be open/.test(x)), 's20 t7 (day 24 > due day 22): A11 refuses the hit on the part «one of them» (after its period) instead of holding it as «its period may still be open» :: ' + J([r7.skip, r7.drop]));
  ok(r7.ask && r7.ask.kind === 'recheck' && r7.ask.field === 'fcast_verdict', 's20 t7: the refused hit asks ONE closed question :: ' + J(r7.ask));
  ok(!(o7.ctxFc || []).some(f => 'due' in f) && (o7.skip || []).some(x => /may still be open/.test(x)), 'flag off: the rows carry no due, A11 holds as before :: ' + J([o7.ctxFc, o7.skip]));
  const d = rep('dB2', ['ML2_FCDUE', 'ML2_FCCAL']); ok((T(d, 3).ctxFc || []).some(f => f.id === 't1#fc1' && f.due === '2027-01-01'), 'dB2: the «this week» forecast row carries its page day :: ' + J(T(d, 3).ctxFc));
  ok((T(d, 3).ctxFc || []).filter(f => f.id !== 't1#fc1').every(f => !('due' in f)), 'a forecast with no due has no due key in its row (no invented day)');
});

guard('fcsure', () => {
  const S = ['ML2_FCDUE', 'ML2_FCCAL', 'ML2_FCSURE'];
  const s1 = rep('s01', S), s0 = rep('s01'), t11 = T(s1, 11);
  ok(!(t11.ev || []).some(e => /^Verdict:t4#fc1/.test(e)) && fc(s1, 't4#fc1').outcome === '', 's01 t11 «so it came out right, didn\'t it?»: no verdict, the forecast stays open :: ' + J([t11.ev, fc(s1, 't4#fc1')]));
  ok((t11.skip || []).some(x => /FCSURE: her words .* ask/.test(x)) && !t11.ask, 's01 t11: held as her question; the coach\'s reply asks ⇒ no page question :: ' + J([t11.skip, t11.ask]));
  ok((T(s0, 11).ev || []).some(e => e === 'Verdict:t4#fc1:hit'), 'flag off: the old hit from her question (the recorded defect) :: ' + J(T(s0, 11).ev));
  const d1 = rep('dB2', S), d0 = rep('dB2', ['ML2_FCDUE', 'ML2_FCCAL']);
  ok(!(T(d1, 4).ev || []).length && fc(d1, 't1#fc1').outcome === '' && !T(d1, 4).ask, 'dB2 3b «yes it came true!» before the due of «both mock tests this week»: nothing settled, a quiet hold :: ' + J([T(d1, 4).ev, T(d1, 4).skip]));
  ok((T(d0, 4).ev || []).some(e => e === 'Verdict:t1#fc1:hit'), 'flag off (with the due): the early hit (the recorded defect)');
  /* look-alikes: every other recorded verdict of the 12 scenarios is booked the same with the flag */
  const diff = [];
  R.SIDS.forEach(sid => { const a = rep(sid, ['ML2_FCDUE', 'ML2_FCCAL']), b = rep(sid, S);
    a.turns.forEach(ta => { const tb = T(b, ta.t); if (sid === 's01' && ta.t === 11 || sid === 'dB2' && ta.t === 4) return;
      const va = (ta.ev || []).filter(e => /^Verdict/.test(e)), vb = (tb.ev || []).filter(e => /^Verdict/.test(e)); if (J(va) !== J(vb)) diff.push(sid + ' t' + ta.t + ' ' + J(va) + ' ⇒ ' + J(vb)); }); });
  ok(!diff.length, 'every other recorded verdict (pwC2 t5 bare «شد», s31 t11, tD2 t14 on its due day, s28 t5, oA1 t6 / t8 / t10, …) is booked as before :: ' + J(diff));
  /* synthetic look-alikes on dB2 3b: she names the count, or the due has passed ⇒ booked */
  const r = rec('dB2', 4);
  const named = one(S, r, (o, c) => { c.msg.text = '\u0647\u0631 \u062f\u0648 \u0631\u0648 \u062f\u0627\u062f\u0645\u060c \u0634\u062f!'; o.fcast_verdict[0].span = c.msg.text; }, c => { c.open.fcasts[0].due = '2027-01-01'; });
  ok(J(vds(named.x)) === J(['t1#fc1:hit']), 'look-alike «I took both, it came true!» names the count ⇒ booked :: ' + J([vds(named.x), named.x.skipped]));
  const late = one(S, r, null, c => { c.open.fcasts[0].due = '2026-12-30'; });
  ok(J(vds(late.x)) === J(['t1#fc1:hit']), 'look-alike: the same bare hit after the due is the model\'s verdict (booked; A11 and the after-due rules own that case) :: ' + J(vds(late.x)));
  const nodue = one(S, r);
  ok(J(vds(nodue.x)) === J(['t1#fc1:hit']), 'look-alike: a forecast with no due (the recorded context) ⇒ booked as before :: ' + J(vds(nodue.x)));
  /* the extractor's boundary lines, only with the flag */
  const M1 = R.load(['ML2_FCSURE']), M0 = R.load([]), ctx = rec('s01', 11).ctx;
  ok(/STATES\. An outcome she asks about/.test(M1.X.prompt(ctx).system) && !/STATES\. An outcome she asks about/.test(M0.X.prompt(ctx).system), 'X48: «only an outcome she states; asked / hedged ⇒ uncertain» is a prompt line with the flag, absent without it');
  ok(M0.X.prompt(ctx).system === R.load(['ML2_A11', 'ML2_FCKEEP']).X.prompt(ctx).system, 'flags off ⇒ the prompt is byte-identical');
});

guard('fccal', () => {
  const on = rep('oA1', ['ML2_FCCAL']), off = rep('oA1');
  ok(fc(on, 't3#fc1').due === '2027-01-20' && fc(off, 't3#fc1').due === '', 'oA1 t3 «by the end of the month»: the page\'s day 2027-01-20 is booked (the model wrote 2027-01-19; flag off: dropped) :: ' + J([fc(on, 't3#fc1').due, fc(off, 't3#fc1').due]));
  ok(fc(on, 't4#fc1').due === '2027-01-05' && fc(off, 't4#fc1').due === '', 'oA1 t4 «next week» (day 0 + 7, A.willWhen\'s reading) :: ' + J([fc(on, 't4#fc1').due, fc(off, 't4#fc1').due]));
  const s = rep('s32', ['ML2_FCCAL']), s0 = rep('s32');
  ok(fc(s, 't1#fc1').due === '2027-01-20' && fc(s0, 't1#fc1').due === '2026-12-31', 's32 t1 «this month» = the Jalali month end 2027-01-20 (flag off: the model\'s Gregorian 2026-12-31) :: ' + J([fc(s, 't1#fc1').due, fc(s0, 't1#fc1').due]));
  ok(fc(s, 't4#fc2').due === '2027-01-01' && fc(s0, 't4#fc2').due === 'unresolved', 's32 t4 «this week» = the end of the Iranian week (Friday 2027-01-01)');
  const d = rep('dB2', ['ML2_FCCAL']); ok(fc(d, 't1#fc1').due === '2027-01-01', 'dB2 t1 «this week» ⇒ Friday 2027-01-01');
  /* look-alikes: dues the calendar already read, and dues outside it, are untouched */
  const same = [];
  R.SIDS.forEach(sid => { const a = rep(sid), b = rep(sid, ['ML2_FCCAL']); a.fc.forEach(f => { const g = fc(b, f.id); if (f.due !== g.due) same.push(sid + ' ' + f.id + ' ' + f.due + '⇒' + g.due); }); });
  ok(J(same.sort()) === J(['dB2 t1#fc1 unresolved⇒2027-01-01', 'oA1 t3#fc1 ⇒2027-01-20', 'oA1 t4#fc1 ⇒2027-01-05', 's32 t1#fc1 2026-12-31⇒2027-01-20', 's32 t4#fc2 unresolved⇒2027-01-01']), 'only those five dues move in the 12 scenarios («by Friday», «Saturday evening», «within a week», «by the hand-over day» untouched) :: ' + J(same));
  const M = R.load([]), V = M.APP.V50, G = M.APP.AGE;
  ok(V.periodDue('\u0627\u06cc\u0646 \u062f\u06cc', '2026-12-29', G) === '' && V.periodDue('\u0622\u062e\u0631\u0650 \u0645\u0627\u0647', '2026-12-29', G) === '' && V.periodDue('\u0627\u06cc\u0646 \u0645\u0627\u0647 \u06f5 \u062a\u0627', '2026-12-29', G) === '', 'periodDue: a month name, «the end of the month» (calReadings owns it), a span with a number ⇒ ""');
  ok(V.periodDue('\u0627\u06cc\u0646 \u0647\u0641\u062a\u0647', '2027-01-01', G) === '2027-01-01', 'periodDue: «this week» said on a Friday is that Friday');
});

guard('fcask', () => {
  const on = rep('oA1', ['ML2_FCASK']), off = rep('oA1');
  ok(!T(on, 2).ask && T(off, 2).ask && T(off, 2).ask.kind === 'fcast_p', 'oA1 t2: the coach asks «which of the two readings?» ⇒ no page question (flag off: the page asked too) :: ' + J([T(on, 2).ask, T(off, 2).ask]));
  const d = rep('dB3', ['ML2_FCASK']), d0 = rep('dB3');
  ok(!T(d, 6).ask && T(d0, 6).ask, 'dB3 t6 «it seems not installed»: the coach asks for the version number ⇒ no page question :: ' + J([T(d, 6).ask, T(d0, 6).ask]));
  ok(T(d, 5).ask && T(d, 8).ask && T(rep('s31', ['ML2_FCASK']), 10).ask && T(rep('s32', ['ML2_FCASK']), 6).ask, 'look-alikes: dB3 t5 / t8, s31 t10, s32 t6 (the coach does not ask) still ask ONE hit / miss question');
});

guard('fctol', () => {
  const on = rep('dB3', ['ML2_FCTOL']), off = rep('dB3');
  ok((T(on, 9).ev || []).some(e => e === 'Verdict:t2#fc2:hit') && fc(on, 't2#fc2').outcome === 'hit', 'dB3 t9 «that 24 minutes also means it came true»: her ruling on the number the page asked about is booked :: ' + J([T(on, 9).ev, T(on, 9).skip]));
  ok(!(T(off, 9).ev || []).some(e => /t2#fc2/.test(e)) && T(off, 9).ask && T(off, 9).ask.kind === 'recheck', 'flag off: dropped and asked again (the recorded defect)');
  ok(!(T(on, 9).ask && T(on, 9).ask.kind === 'recheck'), 'no page question asked again about it :: ' + J(T(on, 9).ask));
  const r = rec('dB3', 9), noQ = one(['ML2_FCTOL'], r, null, c => { c.open.questions = []; delete c.open.last_question; });
  ok(!vds(noQ.x).some(v => /t2#fc2/.test(v)) && noQ.x.dropped.some(d => /no tolerance in its words/.test(d.reason)), 'look-alike: the same words with no page question about that number ⇒ still no verdict (the C120 rule) :: ' + J(vds(noQ.x)));
  const M = R.load(BASE.concat(['ML2_FCTOL'])); ok(typeof M.SH.step === 'function', 'SH.step exists (the closing happens there)');
});

guard('fcomit', () => {
  const on = rep('s20', ['ML2_FCOMIT']), off = rep('s20');
  const h2 = (T(on, 2).skip || []).filter(x => /FCOMIT/.test(x));
  ok(h2.length === 1 && /\u06f6\u06f0 \u062f\u0631\u0635\u062f/.test(h2[0]) && !T(on, 2).ask, 's20 t2: «60 percent the lab\'s capacity fills by month end» is held (the model filed it as others[]), no page question :: ' + J([h2, T(on, 2).ask]));
  ok(!(T(off, 2).skip || []).some(x => /FCOMIT/.test(x)), 'flag off: silently lost (the recorded defect)');
  const M = R.load(BASE.concat(['ML2_FCOMIT'])), r3 = rec('s20', 3);
  ok((T(on, 3).ctxFc || []).length === 2, 'the held item books no 🎯');
  const s = rep('s32', ['ML2_FCOMIT']); ok((T(s, 1).skip || []).some(x => /FCOMIT/.test(x) && /\u06f3\u06f0 \u062f\u0631\u0635\u062f/.test(x)) && !T(s, 1).ask, 's32 t1: «30 percent comes from the ads by month end» held, no question');
  const flips = [];
  R.SIDS.forEach(sid => { const a = rep(sid, ['ML2_FCOMIT']); a.turns.forEach(t => { if ((t.skip || []).some(x => /FCOMIT/.test(x))) flips.push(sid + ' t' + t.t); }); });
  ok(J(flips) === J(['s20 t2', 's32 t1']), 'look-alikes: in the 121 turns only those two hold (dB2 t2, tD2 t4 / t5: every percent booked; oA1 t8 «25 percent more»: no forecast stated) :: ' + J(flips));
  /* the held item is in the next context */
  const res = one(['ML2_FCOMIT'], rec('s20', 2)).F.state.held;
  ok((res || []).some(h => h.field === 'fcast' && /\u06f6\u06f0 \u062f\u0631\u0635\u062f/.test(h.span)), 'the hold is a store item (state.held, field fcast) — the next context lists it :: ' + J(res));
  ok(/never others\[\]/.test(M.X.prompt(r3.ctx).system) && !/never others\[\]/.test(R.load([]).X.prompt(r3.ctx).system), 'X48: «every stated confidence is an item; a bounded forecast is your hit / miss» only with the flag');
});

/* the real-model probe of ml2-b5 (kit/ml2fc/probe_b5: gemini-3.5-flash on the ml2-b5 context and prompt) — replayed in place of those turns */
const PROBE = path.join(R.KIT0, '..', 'probe_b5'), ALL = BASE.concat(['ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV']);
const probes = sid => { const o = {}; try { fs.readdirSync(PROBE).forEach(f => { const m = new RegExp('^' + sid + '_t(\\d+)\\.json$').exec(f); if (m) { const y = JSON.parse(fs.readFileSync(path.join(PROBE, f), 'utf8')); if (y.ok) o[Number(m[1])] = y.out; } }); } catch (e) { } return o; };
guard('held', () => {
  const r = R.replay('s20', ALL, null, { subst: probes('s20') }), t3 = T(r, 3), z3 = fc(r, 't3#fch1');
  ok((t3.ev || []).some(e => e === 'Forecast:t3#fch1:60') && (t3.skip || []).some(x => /completes the held forecast/.test(x)), 's20 t3 (probe) «I mean 60 percent probability» names the held item ⇒ ONE 🎯 with the held words and p 60 :: ' + J([t3.ev, t3.skip]));
  ok(z3.due === '2027-01-20' && z3.src === 'u2', 'its due is the one day the page\'s calendar reads in her held words («by the end of the month»), its source her own message u2 :: ' + J(z3));
  ok(z3.outcome === 'miss', 's20 t8 (probe) «the lab capacity is not full yet» settles it as a miss (= the hand count) :: ' + J(z3));
  const off = R.replay('s20', BASE, null, { subst: probes('s20') }); ok(!fc(off, 't3#fch1').id && (T(off, 3).drop || []).length + (T(off, 3).ask ? 1 : 0) >= 0 && !(T(off, 3).ev || []).some(e => /^Forecast/.test(e)), 'flag off: nothing is booked from that fix (the held item does not exist)');
  const rr = rec('s20', 2), base = one(['ML2_FCOMIT'], rr), held = base.F.state.held.find(h => h.field === 'fcast');
  const ctx3 = JSON.parse(J(rec('s20', 3).ctx)); ctx3.open.held = [{ id: held.id, field: 'fcast', span: held.span, options: held.options, msg_id: 'u2' }];
  const bad = one(['ML2_FCOMIT'], { ctx: ctx3, out: (function () { const o = JSON.parse(J(probes('s20')[3])); o.retract[0].fix_span = '\u0645\u0646\u0638\u0648\u0631\u0645 \u0627\u06cc\u0646\u0647'; o.retract[0].target.id = held.id; return o; })() });
  ok(!bad.x.events.some(e => e.kind === 'Forecast') && bad.x.dropped.some(d => /needs ONE confidence/.test(d.reason)), 'look-alike: a fix of the held item with no percent of hers books nothing :: ' + J(bad.x.dropped));
  const a = R.replay('oA1', ALL, null, { subst: probes('oA1') }); ok(fc(a, 't3#fch1').p === 60 && fc(a, 't3#fch1').due === '2027-01-20' && !T(a, 2).ask, 'oA1 (probe): the held «60 percent by month end» completed at t3 with its due; no page question at t2 (the coach asks) :: ' + J([fc(a, 't3#fch1'), T(a, 2).ask]));
});

guard('fcev', () => {
  const on = rep('tD2', ['ML2_FCEV']), off = rep('tD2');
  const f = fc(on, 't4#fc1');
  ok(f.outcome === '' && fc(off, 't4#fc1').outcome === 'miss', 'tD2 t11 «no sorry, it came true — the school text just arrived»: the miss taken from «I think the registration failed» is reopened (flag off: stays miss) :: ' + J([f, fc(off, 't4#fc1')]));
  ok(T(on, 11).ask && T(on, 11).ask.kind === 'which' && T(on, 11).ask.field === 'fcast_verdict' && !T(off, 11).ask, 'tD2 t11: ONE closed hit / miss question about that forecast :: ' + J(T(on, 11).ask));
  /* a take-back of the fix (the fold without it, and an Undo of it) restores the verdict exactly */
  const r9 = rec('tD2', 9), r11 = rec('tD2', 11), MM = R.load(BASE.concat(['ML2_FCEV'])), EV = MM.EV, G = MM.APP.AGE;
  MM.clock.today = r9.ctx.today.iso; const seed = EV.fromOpen(r9.ctx.open, { at: '2027-01-01T08:00:00Z', run: 'open' });
  const e9 = EV.fromExtract(r9.out, r9.ctx, { at: '2027-01-01T09:00:00Z', run: 't9', G, log: seed }).events;
  const c11 = JSON.parse(J(r11.ctx)); c11.open.fcasts = r9.ctx.open.fcasts.filter(x => x.id !== 't4#fc1');
  const e11 = EV.fromExtract(r11.out, c11, { at: '2027-01-01T10:00:00Z', run: 't11', G, log: seed.concat(e9) }).events, corr = e11.find(e => e.kind === 'Correction');
  const F1 = EV.fold(seed.concat(e9, e11), {}), F0 = EV.fold(seed.concat(e9), {});
  const st = (F, id) => ((F.state.fcasts || []).find(z => z.id === id) || {});
  ok(!st(F1, 't4#fc1').outcome && st(F1, 't4#fc1').reopened && (st(F1, 't4#fc1').outcomeHist || [])[0].outcome === 'miss', 'the fold: the forecast is open again, its miss kept in outcomeHist :: ' + J(st(F1, 't4#fc1')));
  const U = EV.event('Undo', { id: 'ev_undo_1', at: '2027-01-01T11:00:00Z', src_msg: 'u12', by: 'extractor', run: 't12', supersedes: corr && corr.id, payload: { target: { kind: 'correction', id: corr && corr.id } } });
  const F2 = EV.fold(seed.concat(e9, e11, [U]), {});
  ok(st(F2, 't4#fc1').outcome === 'miss' && J(st(F2, 't4#fc1')) === J(st(F0, 't4#fc1')), 'a take-back of that fix (Undo) restores the verdict exactly = the fold without it :: ' + J([st(F2, 't4#fc1'), st(F0, 't4#fc1')]));
  const Fo = R.load(BASE).EV.fold(seed.concat(e9, e11), {}); ok((Fo.state.fcasts.find(z => z.id === 't4#fc1') || {}).outcome === 'miss', 'flag off: the fold leaves the miss');
  /* look-alikes: a fix of words no verdict came from (dB3 t7 fixes u6, whose «it seems not installed» was held) reopens nothing */
  const d = rep('dB3', ['ML2_FCEV']), d0 = rep('dB3'); ok(J(d.fc) === J(d0.fc), 'look-alike dB3 t7: a fix of a message no verdict was taken from changes nothing :: ' + J(d.fc));
  const s = rep('s20', ['ML2_FCEV']), s0 = rep('s20'); ok(J(s.fc) === J(s0.fc), 'look-alike s20 t3 «I mean 60 percent probability» (a fix of u2, no verdict from it) changes nothing');
});

console.log(Object.keys(sect).map(k => k.padEnd(8) + ' ' + sect[k].pass + ' passed' + (sect[k].fail ? '  ' + sect[k].fail + ' FAILED' : '')).join('\n'));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
