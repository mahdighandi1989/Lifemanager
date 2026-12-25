// ml2-b7 (docs/tours/polya-batch1/runners/ML2B7.md — the root causes of the ML2FC run 3, reports/ml2fc/run3.md): red-first tests from the
// RECORDED live turns of run 3 (docs/tours/polya-batch1/kit/ml2fc/run3/<sid>/ml2rec), with run 2 and run 1 as look-alikes, replayed by
// tests/ml2_fc_replay.js through the shadow's own SH.context + SH.step. Plain node, no browser, no model. Every rule sits behind its own flag
// (APP.Q31 / EV49.FLAGS), OFF by default; each flag-ON check FAILS on ml2fc-run3 436222f4 (LLA_SRC=<that checkout's src> shows it) and every
// rule is checked two-sided (flag OFF ⇒ exactly the b6 behaviour). The base set = the run-3 page (b5 + b6 flags). Sections:
//   fctol3  her tolerance words settle the forecast even when the model reports the verdict uncertain (pwC2 t16); «74.6 percent» and
//           «43 million» are no tolerance (pwC2 t4, tD2 t10)
//   a13b    a late direct verdict that names the parked card's forecast is booked and closes the card (tD2 t16); one that names nothing stays held
//   fcask3  «the coach asks the same» reads the row's claim and her outcome on it, not any number of her working (pwC2 t12)
//   fcmiss2 no cut inside a number / formula; no second card on a resent message; a forecast with no number of its own is not FCMISS's (s31)
//   fcbind  one verdict, several open forecasts ⇒ the one her words name, else ONE which-forecast card (s31 t13); «both came true» books both
//   fchold  an uncertain verdict before the due that the coach speaks of (quotes the row) asks nothing (dB2 t4); after the due it asks
//   fcheld2 the held sentence and its claim drop another forecast's clause (s20 t2 / t3); single-clause holds unchanged (s31, tD2, oA1)
//   prompt  the b7 boundary lines only with their flags
//   runs    over the 365 recorded turns of runs 1–3: no b7 flag changes a turn that is not one of the seven root causes (listed)
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path');
const R = require('./ml2_fc_replay.js');
let pass = 0; const fails = [], sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.stack || e)); } }
const J = x => JSON.stringify(x);
const B6 = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV', 'ML2_FC',
  'ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2'];
const B7 = ['ML2_FCTOL3', 'ML2_A13B', 'ML2_FCASK3', 'ML2_FCMISS2', 'ML2_FCBIND', 'ML2_FCHOLD', 'ML2_FCHELD2'];
const K1 = R.KIT0, K2 = path.join(R.KIT0, '..', 'run2'), K3 = path.join(R.KIT0, '..', 'run3');
const rep = (sid, extra, kit, opts) => R.replay(sid, B6.concat(extra || []), kit || K3, opts);
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fcq = (res, re) => res.fc.find(f => re.test(String(f.q))) || {};
const L0 = R.load([]), V = L0.APP.V50;
const has = (L, re) => (L || []).some(x => re.test(x));
/* the context the page builds right before turn t (after every earlier turn) — its open questions show which cards are still live */
const ctxAt = (sid, extra, t, kit) => R.replay(sid, B6.concat(extra || []), kit || K3, { ctxAt: t }).ctx;
/* one fromExtract call on a recorded turn's own context and output (a check of a single rule on a state the replay cannot rebuild) */
function onRec(sid, t, flags, kit, edit) {
  const fs = require('fs'), D = path.join(kit || K3, sid, 'ml2rec'), f = fs.readdirSync(D).filter(x => /\.json$/.test(x)).map(x => JSON.parse(fs.readFileSync(path.join(D, x), 'utf8'))).filter(r => r.turn === t)[0];
  const M = R.load(B6.concat(flags || [])); M.clock.today = f.ctx.today.iso; const ctx = JSON.parse(J(f.ctx)), out = JSON.parse(J(f.out)); if (edit) edit(ctx, out);
  return M.EV.fromExtract(out, ctx, { at: f.at, run: 't' + t, G: M.APP.AGE }); }

guard('fctol3', () => {
  const on = rep('pwC2', ['ML2_FCTOL3']), off = rep('pwC2');
  ok(J(T(on, 16).ev) === J(['Verdict:t11#fc1:hit']) && !T(on, 16).ask && fcq(on, /۵۰۰/).outcome === 'hit', 'pwC2 t16 «۵۴۳ برای من یعنی شد، تا ۱۰ درصد فرق»: her ruling (43 ≤ 10 % of 500) booked hit, no card :: ' + J([T(on, 16).ev, T(on, 16).ask, T(on, 16).skip]));
  ok(T(off, 16).ask && T(off, 16).ask.kind === 'which' && fcq(off, /۵۰۰/).outcome === '', 'flag off: a which-card on her own verdict and g2 open (the recorded defect)');
  ok(!(T(on, 4).ev || []).length && !T(on, 4).ask && J(T(on, 5).ev) === J(['Verdict:t2#fc1:hit']), 'pwC2 t4 «پس ۷۴٫۶ درصد شد.» (the coach asks): «74.6 percent» is no tolerance 0.746 — nothing settled, g1 waits for t5 :: ' + J([T(on, 4).ev, T(on, 4).skip, T(on, 5).ev]));
  const d = rep('tD2', ['ML2_FCTOL3']);
  ok(T(d, 10).ask && T(d, 10).ask.kind === 'which' && !(T(d, 10).ev || []).length, 'tD2 t10 «۴۳ میلیون شد» (one numeral: no tolerance, «million» alone is no outcome) ⇒ the hit / miss card as before :: ' + J([T(d, 10).ev, T(d, 10).ask]));
  /* look-alikes on the recorded t16 context: an absolute tolerance, no tolerance, two forecasts her message names, options of ids */
  const unc = sp => (ctx, out) => { ctx.msg.text = sp; out.uncertain = [{ field: 'fcast_verdict', span: sp, options: ['hit', 'miss'] }]; };
  const xa = onRec('pwC2', 16, ['ML2_FCTOL3'], K3, (ctx, out) => { unc('۵۴۳ برای من یعنی نشد، تا ۲۰ نفر فرق')(ctx, out); ctx.msg.text = 'دربارهٔ اون ۵۰۰: ۵۴۳ برای من یعنی نشد، تا ۲۰ نفر فرق'; });
  ok(xa.events.some(e => e.kind === 'Verdict' && e.payload.outcome === 'miss' && e.payload.tol && e.payload.tol.rel === false), 'absolute «تا ۲۰ نفر فرق»: |543 − 500| > 20 ⇒ miss, her ruling :: ' + J(xa.skipped));
  const xb = onRec('pwC2', 16, ['ML2_FCTOL3'], K3, unc('۵۴۳ شد، دربارهٔ اون ۵۰۰'));
  ok(!xb.events.some(e => e.kind === 'Verdict') && xb.asks.length === 1, 'no tolerance in her words («۵۴۳ شد، … ۵۰۰»: 500 is the forecast\'s number) ⇒ the card as before :: ' + J([xb.skipped, xb.asks]));
  const xc = onRec('pwC2', 16, ['ML2_FCTOL3'], K3, (ctx, out) => { unc('۵۴۳ برای من یعنی شد، تا ۱۰ درصد فرق')(ctx, out); ctx.msg.text = 'راستی ۵۰۰ و ۷۵: ۵۴۳ برای من یعنی شد، تا ۱۰ درصد فرق'; ctx.open.fcasts.push({ id: 't2#fc1', text: 'PPV حدودِ ۷۵ درصد', p: 80 }); });
  ok(!xc.events.some(e => e.kind === 'Verdict') && xc.asks.length === 1, 'two open forecasts her message names (500 and 75) ⇒ never picked: the card :: ' + J([xc.skipped, xc.asks]));
  ok(EV49().FLAGS.ML2_FCTOL3 === false, 'default off');
});
function EV49() { return L0.APP.EV49; }

guard('a13b', () => {
  const on = rep('tD2', ['ML2_A13B']), off = rep('tD2');
  ok(J(T(on, 16).ev) === J(['Verdict:t4#fc2:miss']) && fcq(on, /هزینه/).outcome === 'miss' && has(T(on, 16).skip, /A13B/), 'tD2 t16 «دربارهٔ هزینه: ۴۳ … نشد، سقفم ۴۰ بود.»: names the cost forecast and the card\'s «۴۳» ⇒ m4 miss :: ' + J([T(on, 16).ev, T(on, 16).skip]));
  ok(!(T(off, 16).ev || []).length && has(T(off, 16).skip, /^fcast_verdict: A13: /) && fcq(off, /هزینه/).outcome === '', 'flag off: held by A13, m4 open (the recorded defect)');
  const c17 = ctxAt('tD2', ['ML2_A13B'], 17), c17o = ctxAt('tD2', [], 17);
  ok(!(c17.open.questions || []).some(q => /۴۳/.test(q.text)) && (c17o.open.questions || []).some(q => /۴۳/.test(q.text)), 'the «۴۳ میلیون» card is closed by her verdict (flag off it stays parked to the end) :: ' + J([c17.open.questions, c17o.open.questions]));
  /* look-alike: the same late answer, words that name neither the forecast nor the card ⇒ still held (A13) */
  const x = onRec('tD2', 16, ['ML2_A13B'], K3, (ctx, out) => { const sp = 'نشد دیگه.'; ctx.msg.text = sp; out.fcast_verdict[0].span = sp; out.fcast_verdict[0].approx_span = ''; out.answers[0].span = sp; out.answers[0].value_span = 'نشد'; });
  ok(!x.events.some(e => e.kind === 'Verdict') && has(x.skipped.map(s => s.reason), /^A13: /), 'look-alike «نشد دیگه.» names nothing ⇒ held with the answer (A13) :: ' + J(x.skipped));
  const y = onRec('tD2', 16, ['ML2_A13B'], K3, (ctx, out) => { const sp = 'هزینه نشد.'; ctx.msg.text = sp; out.fcast_verdict[0].span = sp; out.fcast_verdict[0].approx_span = ''; out.answers[0].span = sp; out.answers[0].value_span = 'نشد'; ctx.open.questions[0].text = 'page question: which reading of «مدرسه ثبت شد»? options: hit | miss'; });
  ok(!y.events.some(e => e.kind === 'Verdict'), 'look-alike: names the forecast but shares nothing with the card it answers ⇒ held :: ' + J(y.skipped));
});

guard('fcask3', () => {
  const R12 = 'گام‌ها درست‌اند: ۰٫۰۱۴/۰٫۹۸ ≈ ۰٫۰۱۴۲۹، و کرانِ بالای یکسویهٔ ۹۵٪ ِ پواسون برای ۳ رخداد ۷٫۷۵۴ است، پس n ≥ ۵۴۳. فقط فرضت را وارسی کن: چرا «۳ رخداد»؟ پیش از جمع‌آوری نمی‌دانی چند «هر دو مثبت» در سالم‌ها می‌بینی.';
  const wide = 'با ۳ رخداد، کرانِ ۹۵ درصدِ پواسون ۷٫۷۵۴ ⇒ $n\\ge543$. ۵۴۳ شد.', row = 'حجمِ لازم حدودِ ۵۰۰ نفر باشه';
  ok(V.asksSame(R12, wide, row) === true && V.asksSame3(R12, wide, [row]) === false, 'pwC2 t12: her «۳» of «۳ رخداد» in the coach\'s question is another question (asksSame true = the defect; asksSame3 false)');
  ok(V.asksSame3('۷۴٫۶ برای تو یعنی آن پیش‌بینی شد یا نشد؟', 'پس ۷۴٫۶ درصد شد.', ['با فرضِ استقلال PPV حدودِ ۷۵ درصد درمیاد']) === true, 'pwC2 t4: her outcome nearest to 75 inside the question ⇒ the same question');
  ok(V.asksSame3('آن «هزینهٔ اسباب‌کشی» به کجا رسید؟', '۴۳ شد', ['هزینهٔ اسباب‌کشی حدودِ ۴۰ میلیون'], 'هزینهٔ اسباب‌کشی حدودِ ۴۰ میلیون') === true && V.asksSame3('آن «هزینهٔ اسباب‌کشی» بود. ودیعه کی میاد؟', 'شد', ['هزینهٔ اسباب‌کشی حدودِ ۴۰ میلیون'], '') === false && V.asksSame3('خوب. «۳ رخداد» از کجا آمد؟', wide, [row]) === false, 'a quote of the NAMED row\'s words is the same question (a quote of an unnamed row before another question is not); a quote of her working with another number is not');
  ok(V.asksSame3('حدودِ ۵۰۰ بود، نه؟', '۵۴۳ شد', [row]) === true, 'the row\'s own number in the question ⇒ the same question');
  /* the replay: the recorded run-3 t12 output is empty (the model gave no item); with the model's wide span (a look-alike output) */
  const o12 = JSON.parse(J(R.replay('pwC2', B6, K3, { ctxAt: 12 }).rec.out)); o12.uncertain = [{ field: 'fcast_verdict', span: wide, options: ['hit', 'miss'] }]; const s = { 12: o12 };
  const on = rep('pwC2', ['ML2_FCASK3'], K3, { subst: s }), off = rep('pwC2', [], K3, { subst: s });
  ok(T(on, 12).ask && T(on, 12).ask.kind === 'which', 'pwC2 t12 with a wide span: ONE hit / miss card :: ' + J(T(on, 12).ask));
  ok(!T(off, 12).ask && has(T(off, 12).skip, /FCASK/), 'flag off: «the coach already asks» (the run-3 diagnosis) — no card');
  ok(!T(rep('pwC2', ['ML2_FCASK3']), 12).ask, 'the recorded run-3 t12 (no item from the model) still asks nothing: a model omission the page cannot see — see the probe');
  /* every «the coach asks» skip of a verdict in runs 1–3 stays a skip */
  const lost = [];
  [['run', K1], ['run2', K2], ['run3', K3]].forEach(([nm, kit]) => R.SIDS.forEach(sid => { const a = rep(sid, [], kit), b = rep(sid, ['ML2_FCASK3'], kit);
    a.turns.forEach(t => { if (has(t.skip, /^fcast_verdict: FCASK: /) && !has(T(b, t.t).skip, /^fcast_verdict: FCASK: /)) lost.push(nm + ' ' + sid + ' t' + t.t); }); }));
  ok(!lost.length, 'every recorded «the coach asks the same» verdict skip of runs 1–3 stays a skip under FCASK3 :: ' + J(lost));
});

guard('fcmiss2', () => {
  const t10 = '$100=3\\cdot32+4$، پس $4\\cdot3^{32}=7412080755407364\\approx7.4\\times10^{15}$.';
  const c2 = V.clauses2(t10), c1 = V.clauses(t10);
  ok(c1.some(c => c === '4\\times10^{15}$') && !c2.some(c => c === '4\\times10^{15}$') && c2.some(c => /7\.4\\times10\^\{15\}\$$/.test(c)), 'clauses2: no cut inside «7.4» or a $…$ formula (clauses cut «4\\times10^{15}$») :: ' + J(c2));
  ok(J(V.clauses2('۵۴ تا شد، ۰٫۵ هم. بعدی؟')) === J(['۵۴ تا شد', '۰٫۵ هم', 'بعدی']) && J(V.clauses2('2.5, 3.5. done')) === J(['2.5', '3.5', 'done']), 'clauses2: ordinary marks still end a clause');
  const on = rep('s31', ['ML2_FCMISS2']), off = rep('s31');
  ok(T(on, 10).ask && !T(on, 11).ask && has(T(on, 11).skip, /FCMISS2: the page card/) && !T(on, 12).ask, 's31 t10 ONE card; t11 (her same message resent) no second card; t12 nothing queued :: ' + J([T(on, 10).ask, T(on, 11).skip, T(on, 12).ask]));
  ok(T(off, 11).ask && /4\\times10\^\{15\}\$/.test(T(off, 11).ask.span) && T(off, 12).ask, 'flag off: a second card «4\\times10^{15}$» (FCMISS cut inside the formula) and the queue keeps asking (the recorded defect)');
  ok(!has(T(on, 10).skip, /FCMISS: /), 's31 t10: the model\'s uncertain item reads her formula — FCMISS has nothing to add');
  const r2 = rep('s31', ['ML2_FCMISS2'], K2); ok(T(r2, 10).ask && !T(r2, 11).ask, 'run 2 s31: the page\'s re-read of t10 (rec 11) asks no second card');
  [['run', K1], ['run2', K2], ['run3', K3]].forEach(([nm, kit]) => { const d = rep('dB2', ['ML2_FCMISS2'], kit); ok(T(d, 8).ask && T(d, 8).ask.span === 'رایتینگ ۶', nm + ' dB2 t8: the FCMISS card «رایتینگ ۶» stays :: ' + J(T(d, 8).ask)); });
  /* the b6 check «a forecast with a number of its own» (it had slipped into a comment): a row without a numeral is not FCMISS's */
  const mk = (flags) => onRec('pwC2', 15, flags, K3, (ctx, out) => { ctx.msg.text = 'استاد قبول کرد، ولی استاد ۳ تا ایراد گرفت.'; ctx.reply = ''; out.fcast_verdict = []; out.uncertain = [{ field: 'fcast_verdict', span: 'استاد قبول کرد', options: ['hit', 'miss'] }]; ctx.open.fcasts = [{ id: 't3#fc1', text: 'استاد قابِ وابستگی رو قبول می‌کنه', p: 65 }]; });
  const m6 = mk([]), m7 = mk(['ML2_FCMISS2']);
  ok(has(m6.skipped.map(s => s.reason), /^FCMISS: /) && !has(m7.skipped.map(s => s.reason), /^FCMISS: /), 'a forecast with no number of its own: FCMISS (b6) fired on «ولی استاد ۳ تا ایراد گرفت»; FCMISS2 does not :: ' + J([m6.skipped, m7.skipped]));
});

guard('fcbind', () => {
  const on = rep('s31', ['ML2_FCBIND']), off = rep('s31');
  ok(!(T(on, 13).ev || []).length && T(on, 13).ask && T(on, 13).ask.kind === 'which' && has(T(on, 13).skip, /FCBIND: one verdict «پیش‌بینیم شد» on 2 open forecasts/), 's31 t13 «پیش‌بینیم شد» on two open rows: nothing settled, ONE which-forecast card :: ' + J([T(on, 13).ev, T(on, 13).ask]));
  ok(J(T(off, 13).ev) === J(['Verdict:t4#fch1:hit', 'Verdict:t5#fc1:hit']), 'flag off: both rows settled from one singular verdict (the recorded defect)');
  const x = onRec('s31', 13, ['ML2_FCBIND']); const a = x.asks.filter(q => /FCBIND/.test(q.why))[0] || {};
  ok(J(a.options) === J(['تقریباً مطمئنم تا عصرِ شنبه اثباتِ کامل رو می‌نویسم.', 'ثابت می‌کنم که هیچ عاملی بزرگ‌تر از ۴ تو جوابِ بهینه نیست']), 'the card offers her two forecasts in her words (never ids) :: ' + J(a.options));
  /* look-alikes: «both came true» names the count; a span that names one row binds that one only */
  const both = onRec('s31', 13, ['ML2_FCBIND'], K3, (ctx, out) => { ctx.msg.text = 'هر دو پیش‌بینیم شد.'; out.fcast_verdict.forEach(f => { f.span = 'هر دو پیش‌بینیم شد'; }); });
  ok(both.events.filter(e => e.kind === 'Verdict').length === 2, '«هر دو پیش‌بینیم شد» (a count of two) settles both :: ' + J(both.skipped));
  const one = onRec('s31', 13, ['ML2_FCBIND'], K3, (ctx, out) => { ctx.msg.text = 'اثباتِ کامل رو نوشتم، شد.'; out.fcast_verdict.forEach(f => { f.span = 'اثباتِ کامل رو نوشتم، شد'; }); });
  const ov = one.events.filter(e => e.kind === 'Verdict');
  ok(ov.length === 1 && ov[0].payload.fc_id === 't4#fch1' && !one.asks.length, 'a span that names one row («اثباتِ کامل … می‌نویسم») binds that row only :: ' + J([ov.map(e => e.payload.fc_id), one.skipped]));
  /* an uncertain verdict whose options are fc ids: the card carries her forecasts' words */
  const u = onRec('dB2', 4, ['ML2_FCBIND']); ok(u.asks.length === 1 && u.asks[0].options.every(o => !/#/.test(o)) && /هر دو/.test(u.asks[0].options[0]), 'dB2 t4 uncertain with id options (FCHOLD off): the card lists her forecasts\' words :: ' + J(u.asks));
});

guard('fchold', () => {
  const on = rep('dB2', ['ML2_FCHOLD']), off = rep('dB2');
  ok(!T(on, 4).ask && has(T(on, 4).skip, /FCHOLD/) && !(T(on, 4).ev || []).length, 'dB2 t4 «آره شد دیگه!» before Friday; the coach quotes «هر دو» of e1 ⇒ a quiet hold, no card :: ' + J([T(on, 4).ask, T(on, 4).skip]));
  ok(T(off, 4).ask && T(off, 4).ask.kind === 'which', 'flag off: the which-card (the recorded defect)');
  ok(J(T(on, 6).ev) === J(['Verdict:t1#fc1:miss']), 'dB2 t6 (after the due): e1 miss as before');
  const late = onRec('dB2', 4, ['ML2_FCHOLD'], K3, ctx => { ctx.today = { iso: '2027-01-02', jalali: '1405-10-12', weekday: 'saturday' }; });
  ok(late.asks.length === 1, 'the same words after e1\'s due ⇒ the card (a verdict is due) :: ' + J(late.skipped));
  const noq = onRec('dB2', 4, ['ML2_FCHOLD'], K3, ctx => { ctx.reply = 'شوقت به‌جاست — ۷ نمرهٔ خوبی است.'; });
  ok(noq.asks.length === 1, 'a coach reply that does not speak of the forecast (no quote of its words) ⇒ the card :: ' + J(noq.skipped));
});

guard('fcheld2', () => {
  const on = rep('s20', ['ML2_FCHELD2']), off = rep('s20');
  const z3 = fcq(on, /آزمایشگاه/), z3o = fcq(off, /آزمایشگاه/);
  ok(z3.q === 'تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه' && z3.p === 60 && z3.due === '2027-01-20', 's20 t3: the lab row\'s claim is her lab clause only :: ' + J(z3));
  ok(/مصاحبه/.test(z3o.q), 'flag off: the interview clause and its 70 % inside the lab row (the recorded defect) :: ' + J(z3o.q));
  ok(T(on, 2).ask && T(on, 2).ask.kind === 'fcast_p', 's20 t2: the two-readings card stays');
  /* the completion alone, on the recorded t3 context (its held sentence was stored before this flag) */
  const x = onRec('s20', 3, ['ML2_FCHELD2']), f = x.events.filter(e => e.kind === 'Forecast')[0] || { payload: {} };
  ok(f.payload.q === 'تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه' && f.payload.p === 60, 'recorded t3 (held with the whole sentence): the completed claim drops the interview clause :: ' + J(f.payload));
  ok(J(rep('s31', ['ML2_FCHELD2']).fc) === J(rep('s31').fc) && J(rep('tD2', ['ML2_FCHELD2']).fc) === J(rep('tD2').fc) && J(rep('oA1', ['ML2_FCHELD2']).fc) === J(rep('oA1').fc), 's31 t3/t4, tD2 t2/t3, oA1 j3 (one clause, no other forecast): unchanged');
  ok(V.cutOthers('الف میشه، و ۷۰ درصد ب میشم', 'الف میشه', ['ب میشم']) === 'الف میشه' && V.cutOthers('الف میشه، ب میشم', 'الف', ['الف میشه']) === 'الف میشه، ب میشم', 'cutOthers: drops the other forecast\'s clause; a keep clause that holds the other ⇒ unchanged');
});

guard('prompt', () => {
  const ctx = { today: { iso: '2026-12-29' }, msg: { id: 'u1', text: 'x' }, open: {} };
  const p0 = R.load(B6).X.prompt(ctx).system, p1 = R.load(B6.concat(['ML2_FCMISS2', 'ML2_FCBIND'])).X.prompt(ctx).system;
  ok(!/543 it is/.test(p0) && !/my forecast came true/.test(p0), 'flags off: no b7 boundary line');
  ok(/543 it is/.test(p1) && /my forecast came true/.test(p1), 'flags on: the two b7 boundary lines');
});

guard('runs', () => {
  /* every recorded turn of runs 1–3 whose FC effect / card / FC skip changes between the b6 set and the b6 + b7 set is one of the seven */
  const sig = t => J([t.ev || [], t.ask ? [t.ask.kind, t.ask.span] : null, (t.drop || [])]);
  const got = [];
  [['run', K1], ['run2', K2], ['run3', K3]].forEach(([nm, kit]) => R.SIDS.forEach(sid => { const a = rep(sid, [], kit, { remap: true }), b = rep(sid, B7, kit, { remap: true });
    b.turns.forEach(tb => { const ta = a.turns.find(x => x.t === tb.t) || {}; if (sig(ta) !== sig(tb)) got.push(nm + ' ' + sid + ' t' + tb.t); }); }));
  const want = ['run3 dB2 t4', 'run3 pwC2 t16', 'run3 s31 t11', 'run3 s31 t12', 'run3 s31 t13', 'run3 tD2 t16', 'run2 s31 t11'];
  ok(J(got.slice().sort()) === J(want.slice().sort()), 'changed turns b6 ⇒ b7 (recorded outputs): exactly the root-cause turns (s20 t3 changes only the claim, see fcheld2) :: ' + J(got));
});

Object.keys(sect).forEach(k => console.log(k.padEnd(9) + String(sect[k].pass).padStart(4) + ' passed' + (sect[k].fail ? '  ' + sect[k].fail + ' FAILED' : '')));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:'); fails.forEach(f => console.log(f)); process.exit(1); }
console.log('NO ERRORS');
