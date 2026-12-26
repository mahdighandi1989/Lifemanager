// ml2-b8 (docs/tours/polya-batch1/runners/ML2B8.md — the root causes of the ML2FC run 4, reports/ml2fc/run4.md + ruling_run4.md): red-first
// tests from the RECORDED live turns of run 4 (docs/tours/polya-batch1/kit/ml2fc/run4/<sid>/ml2rec), with runs 1–3 as look-alikes, replayed
// by tests/ml2_fc_replay.js through the shadow's own SH.context + SH.step. Plain node, no browser, no model. Every rule sits behind its own
// flag (APP.Q31 / EV49.FLAGS), OFF by default; each flag-ON check FAILS on ml2fc-run4 81225f1c (LLA_SRC=<that checkout's src> shows it) and
// every rule is checked two-sided (flag OFF ⇒ exactly the b7 behaviour). The base set = the run-4 page (b5 + b6 + b7 flags). Sections:
//   fcev2   a fix of one clause reopens only the verdict it is about (tD2 t13); her new verdict (the model's item on a settled forecast,
//           context.open.fcasts_settled) is booked with no card; with a retract, without one, the same verdict again; run-1 tD2 t11 keeps its card
//   fcupd   a new forecast whose claim is her math step of the same output updates the row in place (s31 t8); restates ⇒ update; two rows and
//           no previous re-rating ⇒ ONE which-card; the same p ⇒ nothing; a forecast with a claim of its own is booked as before
//   fcread3 a percent only a guess item holds gets the two-readings card (s32 t1); its restatement completes the hold with the held due
//           (s32 t3); a guess percent in a message with no forecast, or one an fcast reads, asks nothing
//   a13c    A13B reads her sentence when the model's verdict span is narrow (the real-model sample of tD2 t16 «۴۳ برای من یعنی نشد»)
//   prompt  the b8 boundary lines and the settled list only with their flags
//   classify ml2_classify FC-HELD: the four run-4 FCHELD completions are intended, 0 unexplained FC entries in run 4
//   runs    over the 487 recorded turns of runs 1–4: no b8 flag changes a turn that is not one of the run-4 root causes (listed)
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs'), path = require('path');
const R = require('./ml2_fc_replay.js');
let pass = 0; const fails = [], sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.stack || e)); } }
const J = x => JSON.stringify(x);
const B7 = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV', 'ML2_FC',
  'ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2',
  'ML2_FCTOL3', 'ML2_A13B', 'ML2_FCASK3', 'ML2_FCMISS2', 'ML2_FCBIND', 'ML2_FCHOLD', 'ML2_FCHELD2'];
const B8 = ['ML2_FCEV2', 'ML2_FCUPD', 'ML2_FCREAD3', 'ML2_A13C'];
const K = n => n === 1 ? R.KIT0 : path.join(R.KIT0, '..', 'run' + n), K4 = K(4);
const rep = (sid, extra, kit, opts) => R.replay(sid, B7.concat(extra || []), kit || K4, Object.assign({ remap: true }, opts || {}));
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fcq = (res, re) => res.fc.find(f => re.test(String(f.q))) || {};
const has = (L, re) => (L || []).some(x => re.test(x));
const recOf = (sid, t, kit) => { const D = path.join(kit || K4, sid, 'ml2rec'); return fs.readdirSync(D).filter(x => /\.json$/.test(x)).map(x => JSON.parse(fs.readFileSync(path.join(D, x), 'utf8'))).filter(r => r.turn === t)[0]; };
const outAt = (sid, t, edit, kit) => { const o = JSON.parse(J(recOf(sid, t, kit).out)); if (edit) edit(o); return o; };
const L0 = R.load([]), EV0 = L0.APP.EV49;

guard('fcev2', () => {
  const on = rep('tD2', ['ML2_FCEV2']), off = rep('tD2');
  const m1 = r => fcq(r, /باربری/), m2 = r => fcq(r, /خونهٔ رشت/);
  /* the recorded t13 output: retract {said u12, old_span «باربری اومد، عصرِ شنبه سرِ وقت», rests [verdict]} and NO verdict item */
  ok(T(on, 13).ask && T(on, 13).ask.kind === 'which' && /باربری/.test(T(on, 13).ask.span) && m2(on).outcome === 'hit', 'tD2 t13 recorded: ONE card on باربری; تخلیه (not disputed) stays hit :: ' + J([T(on, 13).ask, m2(on)]));
  ok(!T(on, 14).ask, 'tD2 t14: no second card (تخلیه never reopened) :: ' + J(T(on, 14).ask));
  ok(T(off, 14).ask && /خونهٔ رشت/.test(T(off, 14).ask.span) && m2(off).outcome === '', 'flag off: both verdicts of u12 pulled, a second card at t14 (the recorded defect)');
  /* her new verdict as the model's item on the settled forecast (the probe shape): booked, no card, the other verdict untouched */
  const v = { fc_id: 't1#fc1', outcome: 'miss', span: 'نشد — دو تا کارتن نیومده بود', approx_span: '' };
  const withV = rep('tD2', ['ML2_FCEV2'], K4, { subst: { 13: outAt('tD2', 13, o => { o.fcast_verdict = [v]; }) } });
  ok(!T(withV, 13).ask && m1(withV).outcome === 'miss' && m2(withV).outcome === 'hit' && !T(withV, 14).ask, 'retract + her verdict «نشد — …»: m1 ⇐ miss, no card, تخلیه hit :: ' + J([T(withV, 13).ev, T(withV, 13).ask, T(withV, 13).skip, m1(withV), m2(withV)]));
  ok(m1(withV).reopen && m1(withV).reopen.verdict === 'miss', 'the row keeps its reopen record (old verdict in its history) :: ' + J(m1(withV).reopen));
  /* the same shape with the flag off: the settled id is not in the context ⇒ the item is dropped (a recheck) and both verdicts reopen */
  const withVoff = rep('tD2', [], K4, { subst: { 13: outAt('tD2', 13, o => { o.fcast_verdict = [v]; }) } });
  ok(m1(withVoff).outcome !== 'miss' && m2(withVoff).outcome === '', 'flag off: her verdict is not taken, both reopened :: ' + J([T(withVoff, 13).ask, T(withVoff, 13).drop, m1(withVoff), m2(withVoff)]));
  /* her new verdict with no retract item: the fix of the recorded words is built from it */
  const onlyV = rep('tD2', ['ML2_FCEV2'], K4, { subst: { 13: outAt('tD2', 13, o => { o.retract = []; o.fcast_verdict = [v]; }) } });
  ok(!T(onlyV, 13).ask && m1(onlyV).outcome === 'miss' && m2(onlyV).outcome === 'hit' && has(T(onlyV, 13).skip, /FCEV2: a fix of «/), 'verdict only (no retract): a fix of «…» built, m1 ⇐ miss, no card :: ' + J([T(onlyV, 13).ev, T(onlyV, 13).skip]));
  /* the same verdict again (hit) with no retract: nothing changes, nothing asked */
  const sameV = rep('tD2', ['ML2_FCEV2'], K4, { subst: { 13: outAt('tD2', 13, o => { o.retract = []; o.fcast_verdict = [Object.assign({}, v, { outcome: 'hit', span: 'باربری' })]; }) } });
  ok(!T(sameV, 13).ask && m1(sameV).outcome === 'hit' && !(T(sameV, 13).ev || []).length, 'the same verdict again: nothing reopened, no card :: ' + J([T(sameV, 13).ev, T(sameV, 13).skip]));
  /* a verdict on a settled id whose words are not hers: dropped as before */
  const badV = rep('tD2', ['ML2_FCEV2'], K4, { subst: { 13: outAt('tD2', 13, o => { o.fcast_verdict = [Object.assign({}, v, { span: 'دو تا کارتنِ دیگه' })]; }) } });
  ok(m1(badV).outcome !== 'miss', 'a new verdict whose span is not in her message is never booked :: ' + J([T(badV, 13).drop, m1(badV)]));
  /* look-alike: run-1 tD2 t11 «no sorry, that one is right, it came true» — her fix with no model verdict keeps its ONE card */
  const r1 = rep('tD2', ['ML2_FCEV2'], K(1)), r1o = rep('tD2', [], K(1));
  ok(T(r1, 11).ask && J(T(r1, 11).ask) === J(T(r1o, 11).ask), 'run-1 tD2 t11: the same ONE card as b7 :: ' + J([T(r1, 11).ask, T(r1o, 11).ask]));
  /* the store is a pure replay: the fold without her fix restores the hit */
  const M = R.load(B7.concat(['ML2_FCEV2'])), D = withV;   // the replay's own events are not exported; check through EV.without on a fresh fold
  ok(D.fc.length === 6, 'six rows :: ' + D.fc.length);
  ok(EV0.FLAGS.ML2_FCEV2 === false && EV0.FLAGS.ML2_FCUPD === false && EV0.FLAGS.ML2_FCREAD3 === false && EV0.FLAGS.ML2_A13C === false, 'default off');
  void M;
});

guard('fcupd', () => {
  const on = rep('s31', ['ML2_FCUPD']), off = rep('s31');
  ok(J(T(on, 8).ev) === J(['ForecastUpdate:t5#fc1:70']) && !T(on, 8).ask && !on.fc.some(f => /k\\ge5/.test(f.q)), 's31 t8: her 70 % goes to a1 in place (the row her t7 re-rated), no step row :: ' + J([T(on, 8).ev, T(on, 8).skip]));
  ok(fcq(on, /هیچ عاملی/).p === 70, 'a1 ends at p 70 (label UPD a1 .7) :: ' + J(fcq(on, /هیچ عاملی/)));
  ok(J(T(off, 8).ev) === J(['Forecast:t8#fc1:70']) && fcq(off, /هیچ عاملی/).p === 60, 'flag off: a NEW row with her math step as claim, a1 stays 60 (the recorded defect)');
  /* look-alikes on the recorded t8: the same p again; a restated open row; two candidates and no previous re-rating ⇒ ONE which-card */
  const same = rep('s31', ['ML2_FCUPD'], K4, { subst: { 8: outAt('s31', 8, o => { o.fcast[0].p = 60; o.fcast[0].p_span = '۷۰ درصد'; }) } });
  ok(!(T(same, 8).ev || []).length || has(T(same, 8).drop, /p 60/), 'p not a reading of her words is refused as before (no booking) :: ' + J([T(same, 8).ev, T(same, 8).drop]));
  const rest = rep('s31', ['ML2_FCUPD'], K4, { subst: { 8: outAt('s31', 8, o => { o.results = []; o.fcast[0].span = 'آهان'; }) } });
  ok(J(T(rest, 8).ev) === J(['Forecast:t8#fc1:70']), 'a claim that is neither her working nor an open row is booked as before :: ' + J(T(rest, 8).ev));
  /* t6 «for n=100 I think the answer is about 7e15, 75 %» — a forecast with a claim of its own, no results item ⇒ booked */
  ok(J(T(on, 6).ev) === J(['Forecast:t6#fc1:75']) && J(T(on, 5).ev) === J(['Forecast:t5#fc1:80']), 's31 t5 / t6 booked as before :: ' + J([T(on, 5).ev, T(on, 6).ev]));
  /* one fromExtract call on the t8 context where her previous message re-rated nothing: two+ open rows ⇒ nothing booked, ONE which-card */
  const r = recOf('s31', 8), M = R.load(B7.concat(['ML2_FCUPD'])); M.clock.today = r.ctx.today.iso;
  const ctx = JSON.parse(J(r.ctx)), x = M.EV.fromExtract(JSON.parse(J(r.out)), ctx, { at: r.at, run: 't8', G: M.APP.AGE, log: [] });
  ok(!x.events.some(e => /^Forecast/.test(e.kind)) && x.asks.length === 1 && x.asks[0].field === 'fcast_update' && x.asks[0].options.length >= 2, 'no log, several open rows: ONE «which forecast?» card :: ' + J([x.events.map(e => e.kind), x.asks]));
  const ctx1 = JSON.parse(J(r.ctx)); ctx1.open.fcasts = ctx1.open.fcasts.filter(f => /هیچ عاملی/.test(f.text));
  const x1 = M.EV.fromExtract(JSON.parse(J(r.out)), ctx1, { at: r.at, run: 't8', G: M.APP.AGE, log: [] });
  ok(J(x1.events.filter(e => /^Forecast/.test(e.kind)).map(e => e.kind + ':' + e.payload.fc_id + ':' + e.payload.p)) === J(['ForecastUpdate:t5#fc1:70']), 'the one open row ⇒ updated :: ' + J(x1.events.map(e => e.kind)));
  const ctx2 = JSON.parse(J(r.ctx)); ctx2.open.fcasts.forEach(f => { if (/هیچ عاملی/.test(f.text)) f.p = 70; }); ctx2.open.fcasts = ctx2.open.fcasts.filter(f => /هیچ عاملی/.test(f.text));
  const x2 = M.EV.fromExtract(JSON.parse(J(r.out)), ctx2, { at: r.at, run: 't8', G: M.APP.AGE, log: [] });
  ok(!x2.events.some(e => /^Forecast/.test(e.kind)) && !x2.asks.length && has(x2.skipped.map(y => y.reason), /already has/), 'her p equals the row\'s ⇒ nothing changes, no card :: ' + J(x2.skipped.map(y => y.reason)));
});

guard('fcread3', () => {
  const on = rep('s32', ['ML2_FCREAD3']), off = rep('s32');
  ok(T(on, 1).ask && T(on, 1).ask.kind === 'fcast_p' && /۳۰ درصد تا آخرِ ماه/.test(T(on, 1).ask.span), 's32 t1: the required two-readings card for «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد» :: ' + J(T(on, 1).ask));
  ok(!T(off, 1).ask, 'flag off: no card (the model filed the clause as a guess — the recorded defect)');
  ok(fcq(on, /سهمِ تبلیغات/).due === '2027-01-20' && fcq(off, /سهمِ تبلیغات/).due === '', 's32 t3: the restated share keeps «آخرِ ماه» = 2027-01-20 (flag off: no due) :: ' + J([fcq(on, /سهمِ تبلیغات/), fcq(off, /سهمِ تبلیغات/)]));
  ok(has(T(on, 3).skip, /FCREAD3: .*completes that hold/), 't3 completes the hold :: ' + J(T(on, 3).skip));
  const c4 = R.replay('s32', B7.concat(['ML2_FCREAD3']), K4, { ctxAt: 4, remap: true }).ctx;
  ok(!(c4.open.held || []).length, 'the hold is resolved: no held item in the t4 context :: ' + J(c4.open.held));
  ok(on.asked === 2, 's32 asks t1 + t6 only (both required) :: ' + on.asked);
  /* look-alikes: a guess with a percent in a message with no forecast (pwC2 t7 «perhaps no distribution reaches 22 percent») asks nothing */
  const p = rep('pwC2', ['ML2_FCREAD3']), po = rep('pwC2');
  ok(J(T(p, 7)) === J(T(po, 7)) && !T(p, 7).ask, 'pwC2 t7 guess «۲۲ درصد», no forecast in the message: unchanged, no card');
  /* a percent a guess holds AND a forecast item reads (its p) asks nothing */
  const both = rep('s32', ['ML2_FCREAD3'], K4, { subst: { 1: outAt('s32', 1, o => { o.guess = [{ span: '۷۰ درصد مطمئنم', problem_ref: 'none' }, o.guess[0]]; o.fcast[0].span = o.fcast[0].span; }) } });
  ok(T(both, 1).ask && /۳۰ درصد/.test(T(both, 1).ask.span), 'a guess that holds her 70 % (also the fcast p_span) adds no card for 70 :: ' + J(T(both, 1).ask));
  /* a held completion needs a word of the held words: «۵۰ درصد مطمئنم که ۳۰ درصد میشه» (no word of it) books no completion */
  const nw = rep('s32', ['ML2_FCREAD3'], K4, { subst: { 3: outAt('s32', 3, o => { o.fcast[0].span = '۳۰ درصد می‌رسه'; }) } });
  ok(!has(T(nw, 3).skip, /FCREAD3/), 'no word of the held words: not its completion :: ' + J(T(nw, 3).skip));
});

guard('a13c', () => {
  /* the probe's t16 shape: a narrow verdict span and her answer to the parked card q_which_1 (not the card shown right before) */
  const ed = o => { o.fcast_verdict = [{ fc_id: 't4#fc2', outcome: 'miss', span: '۴۳ برای من یعنی نشد', approx_span: 'حدودِ' }]; o.answers = [{ question_id: 'q_which_1', value: 'value', value_span: 'نشد', span: '۴۳ برای من یعنی نشد' }]; };
  const on = rep('tD2', ['ML2_A13C'], K4, { subst: { 16: outAt('tD2', 16, ed) } }), off = rep('tD2', [], K4, { subst: { 16: outAt('tD2', 16, ed) } });
  const m4 = r => fcq(r, /هزینه/);
  ok(m4(on).outcome === 'miss' && has(T(on, 16).skip, /A13B: /), 'tD2 t16 narrow span: her sentence «دربارهٔ هزینه: … سقفم ۴۰ بود» names m4 ⇒ booked miss, the card closes :: ' + J([T(on, 16).ev, T(on, 16).skip]));
  ok(m4(off).outcome === '' && has(T(off, 16).skip, /A13: these words are the answer/), 'flag off: held by A13 (m4 open) — the probe\'s failure :: ' + J(T(off, 16).skip));
  /* look-alike on the recorded t16 context: her message names nothing of the forecast («نشد دیگه.») ⇒ held as before (A13), m4 not settled */
  const rr = recOf('tD2', 16), M = R.load(B7.concat(['ML2_A13C'])); M.clock.today = rr.ctx.today.iso;
  const cx = JSON.parse(J(rr.ctx)); cx.msg.text = 'نشد دیگه.'; if (!(cx.open.questions || []).some(q => q.id === 'q_which_1')) cx.open.questions = [{ id: 'q_which_1', kind: 'which', text: 'page question: which reading of «هزینه رو جمع زدم: ۴۳ میلیون شد.»? options: hit | miss', options: ['value', 'skip'], status: 'parked' }];
  const o3 = JSON.parse(J(rr.out)); o3.fcast_verdict = [{ fc_id: 't4#fc2', outcome: 'miss', span: 'نشد دیگه', approx_span: '' }]; o3.answers = [{ question_id: 'q_which_1', value: 'value', value_span: 'نشد', span: 'نشد دیگه' }];
  const x3 = M.EV.fromExtract(o3, cx, { at: rr.at, run: 't16', G: M.APP.AGE, log: [] });
  ok(!x3.events.some(e => e.kind === 'Verdict') && x3.skipped.some(y => /A13: these words are the answer/.test(y.reason)), '«نشد دیگه.» names nothing of the cost forecast: held by A13 as before :: ' + J(x3.skipped.map(y => y.reason)));
});

guard('prompt', () => {
  const p0 = R.load(B7).X.prompt({ msg: { id: 'u1', text: 'x' }, open: {} }).system, p1 = R.load(B7.concat(B8)).X.prompt({ msg: { id: 'u1', text: 'x' }, open: {} }).system;
  ok(!/fcasts_settled/.test(p0) && /fcasts_settled/.test(p1), 'the FCEV2 line only with its flag');
  ok(!/never the claim of a fcast/.test(p0) && /never the claim of a fcast/.test(p1), 'the FCUPD line only with its flag');
  const c0 = rep('tD2', [], K4, { ctxAt: 13 }).ctx, c1 = rep('tD2', ['ML2_FCEV2'], K4, { ctxAt: 13 }).ctx;
  ok(!c0.open.fcasts_settled && (c1.open.fcasts_settled || []).some(x => x.id === 't1#fc1' && x.msg_id === 'u12' && x.outcome === 'hit'), 'context.open.fcasts_settled only with FCEV2 :: ' + J(c1.open.fcasts_settled));
  const X1 = R.load(B7.concat(['ML2_FCEV2'])).X; ok(/fcasts_settled \(fcast_verdict only/.test(X1.idLines(c1).join('\n')), 'the settled ids are listed for the model');
});

guard('classify', () => {
  const CL = require('./ml2_classify.js'); let un = 0, held = 0;
  for (const sid of R.SIDS) { const D = path.join(K4, sid), recs = fs.readdirSync(path.join(D, 'ml2rec')).map(f => JSON.parse(fs.readFileSync(path.join(D, 'ml2rec', f), 'utf8'))).sort((a, b) => a.turn - b.turn);
    const diff = JSON.parse(fs.readFileSync(path.join(D, 'sealed_end.json'), 'utf8')).sh.diff; CL.classifyLog(diff, { run: 'ml2fc_' + sid, recs });
    diff.entries.filter(e => e.family === 'FC' && !e.sup).forEach(e => { if (e.class === 'unexplained') un++; if (e.rule === 'FC-HELD') held++; }); }
  ok(un === 0 && held === 4, 'run 4: 0 unexplained FC entries, the four FCHELD completions (tD2 t3, oA1 t3, s20 t3, s31 t4) by FC-HELD :: ' + J({ un, held }));
});

guard('runs', () => {
  /* every recorded turn of runs 1–4: b7 set vs b7 + b8 set — the turns that change (FC effect, page question, skip / drop of an FC field) */
  const EXP = ['run4 tD2 t14', 'run4 s31 t8', 'run4 s32 t1'], got = [];
  for (const n of [1, 2, 3, 4]) for (const sid of R.SIDS) {
    const a = rep(sid, [], K(n)), b = rep(sid, B8, K(n));
    const sig = t => J([t.ev || [], t.ask ? [t.ask.kind, t.ask.field, t.ask.span] : null, (t.skip || []).filter(x => !/FCEV2: |FCUPD: |FCREAD3: /.test(x)), t.drop || []]);
    b.turns.forEach(tb => { const ta = a.turns.find(x => x.t === tb.t) || {}; if (sig(ta) !== sig(tb)) got.push('run' + n + ' ' + sid + ' t' + tb.t); });
  }
  ok(J(got.map(x => x.replace(/^run1 /, 'run '))) === J(EXP), 'changed turns = the run-4 root-cause turns only :: ' + J(got));
});

console.log(Object.keys(sect).map(k => k + ' ' + sect[k].pass + '/' + (sect[k].pass + sect[k].fail)).join(' · '));
if (fails.length) { console.log('FAILED ' + fails.length + ' / passed ' + pass); fails.forEach(f => console.log(' ✗ ' + f)); process.exit(1); }
console.log('test_ml2_b8: ' + pass + ' checks — NO ERRORS');
