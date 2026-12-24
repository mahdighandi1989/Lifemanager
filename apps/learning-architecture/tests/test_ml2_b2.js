// ml2-b2 (docs/tours/polya-batch1/runners/ML2B2.md, the coordinator's rulings Q2, Q4 a–d, Q5): red-first tests for the second ML2 builder.
// Plain node, no browser, no model. Each section FAILS on ml2-b1 f5c10d32 (run with LLA_SRC=<a checkout's src> to see it) and passes
// after; every rule is also checked two-sided (what must stay as it was). Sections:
//   q2      a datum written without a unit keeps none for its OLD value: the row shows «1.6» as she wrote it and «150 سانت» with her
//           unit (A_s02 t8) — never an inferred metre, never a row that reads as one unit
//   q4a     an answer binds only to the page question shown right before her message (R3): a parked question is never answered by a
//           «yes» meant for the coach (r34 nB3 t5, tD1 t7, dB3 t14)
//   q4b     an approximate forecast («حدودِ ۵۰») with no tolerance in its words is not settled by another number (f29_193, dB3 t18):
//           no verdict, ONE closed question
//   q4c     a close whose words fit two open plans («زنگ زدم»: bank / landlord) is held with a «which?» question, never picked (dB2 t8)
//   q4d     a take-back of her final answer is kind ans, never a said-text fix — decided by the store (r29_079, inf_04 shapes)
//   x6      contract ml2.x6: every report item carries its own problem_ref; a part is {span, problem_ref}; fcast_verdict.approx_span is
//           checked inside the forecast's text; a recorded ml2.x5 output still reads
//   q6      ml2_rec.js refresh --cap: dropped / asks written ONLY from a scratch re-capture with a byte-identical output, each write logged
//   prompt  the boundary lines of the four rulings are in X48.GUIDE (generic English; no eval message)
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path');
const fs = require('fs');
const SRC = process.env.LLA_SRC ? path.resolve(process.env.LLA_SRC, 'app') : path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const EV = require(path.join(SRC, 'a49_events.js'));
const V = require(path.join(SRC, 'a50_verify.js'));
const E = require('./test_ml2_eval_schema.js');

let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.message)); } }
const J = x => JSON.stringify(x);
const TODAY = new Date().toISOString().slice(0, 10);   // no hard-coded date: only the order of the stamps below matters
const AT = h => TODAY + 'T' + String(h).padStart(2, '0') + ':00:00Z';

/* one message over an open context ⇒ {x: fromExtract, F: fold(base + events)} */
function run(open, text, expect, opts) {
  opts = opts || {};
  const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: opts.mid || 'm5', text }, prev: opts.prev || [], reply: opts.reply || '', open: open };
  const out = E.expand({ context: ctx, expect: Object.assign({ problem_ref: opts.pref || 'p1' }, expect) });
  const base = opts.log || EV.fromOpen(open, { at: AT(8), by: 'page', run: 'open' });
  const x = EV.fromExtract(out, ctx, { at: opts.at || AT(9), by: 'extractor@test', run: opts.run || 't5', log: base });
  const log = base.concat(x.events);
  return { x, F: EV.fold(log, {}), log, out };
}
const datum = (F, id) => (F.state.data || []).find(d => d.id === id) || {};
const R = (o) => Object.assign({ mode: 'fix', fix_expr: '', when: { span: '', hour: '', iso: '' }, fix_range: { lo: '', hi: '' }, rests: [] }, o);
const P1 = [{ id: 'p1', title: 'the problem', focused: true }];
const kinds = (x, k) => x.events.filter(e => e.kind === k);
const heldOf = (x, f) => x.skipped.filter(s => s.field === f && /held/.test(s.reason || ''));

/* ================= q2 ================= */
guard('q2', () => {
  const open = { problems: P1, data: [{ id: 't1#n4', name: 'ارتفاعِ بار', value: '1.6', unit: '', problem_id: 'p1', value_span: '۱.۶' }] };
  const msg = 'یه اصلاح دربارهٔ همون لوله: اولش گفتم ارتفاعِ بار ۱.۶ـه؛ امروز دوباره با متر اندازه گرفتم — ۱۶۰ سانت نبود، ۱۵۰ سانته.';
  const fixIt = { parts: { unknown: [], conditions: [], whole: '', data: [{ id: 'n1', span: '۱۵۰ سانته', name: 'ارتفاعِ بار', value: '150', value_span: '۱۵۰', unit: 'سانت', problem_ref: 'p1', replaces: 't1#n4' }] },
    retract: [R({ span: 'اولش گفتم ارتفاعِ بار ۱.۶ـه؛ امروز دوباره با متر اندازه گرفتم — ۱۶۰ سانت نبود، ۱۵۰ سانته', target: { kind: 'datum', id: 't1#n4', msg_id: '', old_span: '۱.۶' }, fix_span: '۱۵۰ سانته', fix_value: '150' })] };
  let r = run(open, msg, fixIt), d = datum(r.F, 't1#n4'), row = (d.corr || [])[0] || {};
  ok(d.value === '150' && d.unit === 'سانت', 'her new datum word for word: 150 سانت (no metre inferred, never 1.5) — got ' + d.value + ' ' + d.unit);
  ok(row.old === '1.6' && row.old_unit === '' && row['new'] === '150' && row.new_unit === 'سانت', 'the row: «1.6» as she wrote it (no unit) ⇒ «150 سانت» with her unit — got ' + J(row));
  const k = (r.F.state.corrections || []).find(c => c.target && c.target.id === 't1#n4') || {};
  ok(k.old_unit === '' && k.new_unit === 'سانت', 'the correction list carries the same two units (the shadow context reads it)');
  const openM = { problems: P1, data: [{ id: 't1#n4', name: 'ارتفاعِ بار', value: '1.6', unit: 'متر', problem_id: 'p1', value_span: '۱.۶ متر' }] };
  r = run(openM, msg, { retract: fixIt.retract }); d = datum(r.F, 't1#n4'); row = (d.corr || [])[0] || {};
  ok(d.value === '1.5' && d.unit === 'متر' && !('old_unit' in row) && !('new_unit' in row), 'two-sided (G10, Q1): a datum WITH its unit keeps it with the exact conversion (1.6 ⇒ 1.5 متر), no unit pair on the row');
  const open0 = { problems: P1, data: [{ id: 't1#n3', name: 'عرضِ بار', value: '1.8', unit: '', problem_id: 'p1', value_span: '۱.۸' }] };
  r = run(open0, 'عرض ۱.۸ نیست، ۱.۷ ـه.', { retract: [R({ span: 'عرض ۱.۸ نیست، ۱.۷ ـه', target: { kind: 'datum', id: 't1#n3', msg_id: '', old_span: '۱.۸' }, fix_span: '۱.۷ ـه', fix_value: '1.7' })] });
  d = datum(r.F, 't1#n3'); row = (d.corr || [])[0] || {};
  ok(d.value === '1.7' && d.unit === '' && !('new_unit' in row), 'two-sided: a unitless fix of a unitless datum stays unitless, no unit pair');
});

/* ================= q4a ================= */
guard('q4a', () => {
  const Q = (st) => [{ id: 'q_round_1', kind: 'round', text: 'page question: is your line computed as you meant?', options: ['yes', 'no', 'value', 'skip'], status: st }];
  const LQ = { id: 'q_round_1', kind: 'round', text: 'page question: is your line computed as you meant?' };
  const yes = { answers: [{ question_id: 'q_round_1', value: 'yes', value_span: 'آره', span: 'آره' }] };
  let r = run({ problems: P1, questions: Q('parked'), last_question: LQ }, 'آره، همون ۴۱۲۵ درسته.', yes);
  ok(!kinds(r.x, 'Answer').length && heldOf(r.x, 'answers').length === 1 && !r.x.asks.length, 'a «yes» to a PARKED page question (she let it pass; the coach asked since) binds nothing — held, no page question (tD1 t7)');
  r = run({ problems: P1, questions: Q('open'), last_question: LQ }, 'آره، درسته.', yes);
  ok(kinds(r.x, 'Answer').length === 1 && !heldOf(r.x, 'answers').length, 'two-sided: the question shown right before her message (open, last_question) binds as before');
  const two = [{ id: 'q_a', kind: 'date', text: 'a?', status: 'open' }, { id: 'q_b', kind: 'date', text: 'b?', status: 'open' }];
  r = run({ problems: P1, questions: two, last_question: { id: 'q_b', kind: 'date', text: 'b?' } }, 'آره', { answers: [{ question_id: 'q_a', value: 'yes', value_span: 'آره', span: 'آره' }] });
  ok(!kinds(r.x, 'Answer').length && heldOf(r.x, 'answers').length === 1, 'an answer to a question that is not the last one shown is held');
  r = run({ problems: P1, questions: [{ id: 'q_bank', kind: 'date', text: 'x' }, { id: 'q_dep', kind: 'date', text: 'y' }] }, 'نه، زنگِ بنگاه همون پنجشنبه‌ست؛ فقط بانک شنبه‌ست.',
    { answers: [{ question_id: 'q_bank', value: 'value', value_span: 'زنگِ بنگاه همون پنجشنبه‌ست', span: 'زنگِ بنگاه همون پنجشنبه‌ست' }, { question_id: 'q_dep', value: 'value', value_span: 'بانک شنبه‌ست', span: 'فقط بانک شنبه‌ست' }] });
  ok(kinds(r.x, 'Answer').length === 2, 'two-sided: a context without last_question lists the questions shown (the eval shape, r31 book04) — both bind');
  const which = [{ id: 'q_which_1', kind: 'which', text: 'which call?', options: ['value', 'skip'], status: 'parked' }];
  r = run({ problems: P1, questions: which, last_question: { id: 'q_which_1', kind: 'which', text: 'which call?' } }, 'به بیمه هم زنگ زدم و تمدید شد.', { answers: [{ question_id: 'q_which_1', value: 'value', value_span: 'بیمه', span: 'به بیمه هم زنگ زدم' }] });
  ok(!kinds(r.x, 'Answer').length, 'a news report bound to an already parked which-question is held (dB3 t14)');
  ok(typeof EV.shownQuestions === 'function' && J(Object.keys(EV.shownQuestions({ open: { questions: Q('open'), last_question: LQ } }))) === J(['q_round_1']), 'EV49.shownQuestions names the shown question');
});

/* ================= q4b ================= */
guard('q4b', () => {
  const FC = (text, p) => ({ problems: P1, fcasts: [{ id: 'fc_b', text, p }] });
  const V1 = (span, outcome, ap) => ({ fcast_verdict: [{ fc_id: 'fc_b', outcome, span, approx_span: ap }] });
  let r = run(FC('کارتن‌ها روی هم حدودِ ۵۰ تا میشن', 70), '۵۳ تا شد', V1('۵۳ تا شد', 'hit', 'حدودِ'));
  ok(!kinds(r.x, 'Verdict').length && r.x.dropped.some(d => d.field === 'fcast_verdict' && /tolerance/.test(d.reason)) && r.x.asks.filter(a => a.field === 'fcast_verdict').length === 1,
    '«۵۳ تا شد» for «حدودِ ۵۰»: no verdict, ONE closed question (was HIT — an invented tolerance, f29_193)');
  r = run(FC('نمونه‌ی شنبه ۱۶ آبان حدودِ ۱۳٫۵ میشه', 60), '۱۴ شد', V1('۱۴ شد', 'miss', 'حدودِ'));
  ok(!kinds(r.x, 'Verdict').length && r.x.asks.length === 1, 'a MISS on an approximate forecast is no better: «۱۴» for «حدودِ ۱۳٫۵» asks (dB3 t18 shape)');
  r = run(FC('کارتن‌ها روی هم حدودِ ۵۰ تا میشن', 70), '۵۰ تا شد', V1('۵۰ تا شد', 'hit', 'حدودِ'));
  ok(kinds(r.x, 'Verdict').length === 1 && !r.x.dropped.length, 'two-sided: her outcome IS the forecast\'s number — booked');
  r = run(FC('نمره‌ی پایانی بالای ۱۸ میشه', 75), '۱۹ گرفتم', V1('۱۹ گرفتم', 'hit', ''));
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: an exact / bounded forecast («بالای ۱۸») is compared by the model as before (f29_178) — booked');
  r = run(FC('جلسه حدودِ یک ساعت و نیم طول می‌کشه', 70), 'اون پیش‌بینیِ ۷۰ درصدیم درست درومد', V1('اون پیش‌بینیِ ۷۰ درصدیم درست درومد', 'hit', 'حدودِ'));
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: her restated confidence («۷۰ درصدیم») is the forecast\'s p, not an outcome number (r31 past04) — booked');
  r = run(FC('کارتن‌ها روی هم ۵۰ تا میشن', 70), '۵۳ تا شد', V1('۵۳ تا شد', 'miss', 'حدودِ'));
  ok(!kinds(r.x, 'Verdict').length && r.x.dropped.some(d => /approx_span not in the text of forecast/.test(d.reason)), 'an approx_span that is not in the forecast\'s text is refused (V50 checkSpans, ml2.x6)');
});

/* ================= q4c ================= */
guard('q4c', () => {
  const plans = [{ id: 'pl_bank', text: 'به بانک زنگ بزنم', when: '' }, { id: 'pl_home', text: 'به صاحبخونه زنگ بزنم', when: '' }];
  let r = run({ problems: P1, plans }, 'زنگ زدم.', { plan_done: [{ plan_id: 'pl_bank', done: true, span: 'زنگ زدم', when: { span: '', hour: '', iso: '' } }] });
  const a = r.x.asks.find(q => q.field === 'plan_done') || {};
  ok(!kinds(r.x, 'PlanDone').length && heldOf(r.x, 'plan_done').length === 1 && a.kind === 'which' && (a.options || []).length === 2, '«زنگ زدم» with two open call plans: nothing closed, one «which?» with both plans (was: the bank picked, dB2 t8)');
  r = run({ problems: P1, plans }, 'به بانک زنگ زدم.', { plan_done: [{ plan_id: 'pl_bank', done: true, span: 'به بانک زنگ زدم', when: { span: '', hour: '', iso: '' } }] });
  ok(kinds(r.x, 'PlanDone').length === 1 && !r.x.asks.length, 'two-sided: her words name the plan apart («بانک») — closed as before');
  r = run({ problems: P1, plans: plans.slice(0, 1) }, 'زنگ زدم.', { plan_done: [{ plan_id: 'pl_bank', done: true, span: 'زنگ زدم', when: { span: '', hour: '', iso: '' } }] });
  ok(kinds(r.x, 'PlanDone').length === 1, 'two-sided: one open plan — closed as before');
  const P2 = [{ id: 'pl1', text: 'دویدنِ صبح', when: TODAY }, { id: 'pl2', text: 'خواندنِ ۲۰ صفحه', when: TODAY }];
  r = run({ problems: P1, plans: P2 }, 'امروز هم دویدم هم ۲۰ صفحه خوندم.', { plan_done: [{ plan_id: 'pl1', done: true, span: 'امروز هم دویدم هم ۲۰ صفحه خوندم', when: { span: '', hour: '', iso: '' } }, { plan_id: 'pl2', done: true, span: 'امروز هم دویدم هم ۲۰ صفحه خوندم', when: { span: '', hour: '', iso: '' } }] });
  ok(kinds(r.x, 'PlanDone').length === 2 && !r.x.asks.length, 'two-sided: one message closing BOTH plans (pd16) — a plan closed by another item is no rival');
  const P3 = [{ id: 't12#pl1', text: 'پنجره رو ۴ ثانیه می‌کنم', when: '' }, { id: 't13#pl1', text: 'انجامش میدم', when: '' }];
  r = run({ problems: P1, plans: P3 }, 'آزمونِ دوم رو انجام دادم.', { plan_done: [{ plan_id: 't13#pl1', done: true, span: 'آزمونِ دوم رو انجام دادم', when: { span: '', hour: '', iso: '' } }] });
  ok(kinds(r.x, 'PlanDone').length === 1, 'two-sided: a pick her words do not touch at all comes from the context — the rule does not fire on a shared particle');
  r = run({ problems: P1, plans: [{ id: 'pl_ph', text: 'به داروخونه زنگ بزنم', when: '' }], deadlines: [{ id: 'dl_ins', what: 'به بیمه زنگ بزنم که بیمه‌ی ماشین رو تمدید کنه', date: '' }] }, 'زنگ زدم.', { plan_done: [{ plan_id: 'pl_ph', done: true, span: 'زنگ زدم', when: { span: '', hour: '', iso: '' } }] });
  ok(!kinds(r.x, 'PlanDone').length && r.x.asks.some(q => q.field === 'plan_done' && q.kind === 'which'), 'an open DEADLINE her words fit as well is a rival too (dB3 t8: pharmacy plan / insurance deadline)');
  r = run({ problems: P1, plans: [{ id: 'pl_f', text: 'فرض‌هام رو یه جا بنویسم', when: '' }, { id: 'pl_p', text: 'قیمتِ ماهِ بعد رو بپرسم', when: '' }] }, 'فرض‌ها رو نوشتم.', { plan_done: [{ plan_id: 'pl_f', done: true, span: 'فرض‌ها رو نوشتم', when: { span: '', hour: '', iso: '' } }] });
  ok(kinds(r.x, 'PlanDone').length === 1, 'two-sided: a shared particle («رو») names nothing; «فرض‌ها» meets «فرض‌هام» (one stem) — closed as before (A_s09 t6)');
});

/* ================= q4d ================= */
guard('q4d', () => {
  const ctx1 = { problems: P1 };
  const first = run(ctx1, '۵ × ۵ = ۲۵ تا کاشی لازمه', { results: [{ span: '۲۵ تا کاشی لازمه', kind: 'final', value: '25', problem_ref: 'p1', step: '', calc_id: '' }] }, { mid: 'p1m', run: 't1', at: AT(9) });
  const prev = [{ id: 'p1m', text: '۵ × ۵ = ۲۵ تا کاشی لازمه' }];
  const ret = (kind) => ({ retract: [R({ span: 'پس جوابم غلط بود', target: { kind, id: '', msg_id: 'p1m', old_span: '۵ × ۵ = ۲۵ تا کاشی لازمه' }, fix_span: '', fix_value: '', rests: kind === 'ans' ? ['solved'] : [] })] });
  let r = run(ctx1, '… با ۴ تا ردیف کافیه. پس جوابم غلط بود', ret('said'), { log: first.log, prev, run: 't2', at: AT(10), mid: 'm6' });
  ok(!kinds(r.x, 'Correction').length && r.x.dropped.some(d => d.field === 'retract' && /final answer/.test(d.reason)) && r.x.asks.some(a => a.field === 'retract'),
    'a said-text fix of the message that holds her FINAL answer (store) is refused, one closed question (r29_079 shape) — was booked as said');
  r = run(ctx1, '… با ۴ تا ردیف کافیه. پس جوابم غلط بود', ret('ans'), { log: first.log, prev, run: 't2', at: AT(10), mid: 'm6' });
  ok(!r.x.dropped.some(d => /final answer/.test(d.reason)), 'two-sided: the same take-back as kind ans is not refused by this rule');
  const first2 = run(ctx1, 'جواب نهایی ۸۹ است', { results: [{ span: 'جواب نهایی ۸۹ است', kind: 'final', value: '89', problem_ref: 'p1', step: '', calc_id: '' }] }, { mid: 'p1m', run: 't1', at: AT(9) });
  r = run(ctx1, 'جوابی که اول نوشتم اشتباه بود، منظورم ۵۵ بود', { retract: [R({ span: 'جوابی که اول نوشتم اشتباه بود، منظورم ۵۵ بود', target: { kind: 'said', id: '', msg_id: 'p1m', old_span: '۸۹' }, fix_span: '۵۵', fix_value: '55' })] },
    { log: first2.log, prev: [{ id: 'p1m', text: 'جواب نهایی ۸۹ است' }], run: 't2', at: AT(10), mid: 'm6' });
  ok(r.x.dropped.some(d => /final answer/.test(d.reason)), 'a said fix of «۸۹» inside her recorded final answer is refused (inf_04 shape: it must reopen the answer)');
  const first3 = run(ctx1, 'امروز خسته‌ام، فردا ادامه می‌دم', {}, { mid: 'p1m', run: 't1', at: AT(9) });
  r = run(ctx1, 'منظورم این بود که خواب‌آلودم', { retract: [R({ span: 'منظورم این بود که خواب‌آلودم', target: { kind: 'said', id: '', msg_id: 'p1m', old_span: 'خسته‌ام' }, fix_span: 'خواب‌آلودم', fix_value: '' })] },
    { log: first3.log, prev: [{ id: 'p1m', text: 'امروز خسته‌ام، فردا ادامه می‌دم' }], run: 't2', at: AT(10), mid: 'm6' });
  ok(kinds(r.x, 'Correction').length === 1 && !r.x.dropped.length, 'two-sided: a said fix of words that are not her answer is booked as before');
  const first4 = run(ctx1, 'حکمِ گامِ ۵ رو قبول ندارم؛ نتیجه‌م همونه: شیراز جلوتره.', { results: [{ span: 'نتیجه‌م همونه: شیراز جلوتره', kind: 'final', value: '', problem_ref: 'p1', step: '', calc_id: '' }] }, { mid: 'p1m', run: 't1', at: AT(9) });
  r = run(ctx1, 'اون «قبول ندارم» اشتباهی بود.', { retract: [R({ span: 'اون «قبول ندارم» اشتباهی بود', target: { kind: 'said', id: '', msg_id: 'p1m', old_span: 'حکمِ گامِ ۵ رو قبول ندارم' }, fix_span: '', fix_value: '' })] },
    { log: first4.log, prev: [{ id: 'p1m', text: 'حکمِ گامِ ۵ رو قبول ندارم؛ نتیجه‌م همونه: شیراز جلوتره.' }], run: 't2', at: AT(10), mid: 'm6' });
  ok(!r.x.dropped.some(d => /final answer/.test(d.reason)), 'two-sided: another sentence of the message that holds her answer (her objection) stays a said fix (r34 pwB2 t7)');
});

/* ================= x6 ================= */
guard('x6', () => {
  ok(E.SCHEMA.properties.v.const === 'ml2.x6' && E.SCHEMA.$id === 'ml2.extract.v6', 'the contract is ml2.x6');
  const S = E.SCHEMA.properties, it = k => S[k].items || S[k];
  ok(['steps', 'stuck', 'past', 'fcast', 'prereq', 'learned', 'lesson', 'best_q', 'cause'].every(k => it(k).required.indexOf('problem_ref') >= 0), 'every report item that lacked one now requires problem_ref');
  ok(['unknown', 'conditions'].every(k => S.parts.properties[k].items.required.join() === 'span,problem_ref') && S.parts.properties.whole.required.join() === 'span,problem_ref', 'parts.unknown / conditions / whole are {span, problem_ref}');
  ok(S.fcast_verdict.items.required.indexOf('approx_span') >= 0, 'fcast_verdict carries approx_span');
  const open = { problems: [{ id: 'p1', title: 'a', focused: true }, { id: 'p2', title: 'b', focused: false }], steps: [{ id: 's1', text: 'x' }] };
  let r = run(open, 'مسئلهٔ اول تموم شد؛ برای دومی گیر کردم و خواسته‌ش طولِ ضلعه.', { steps: [{ step_id: 's1', done: 'yes', span: 'مسئلهٔ اول تموم شد', problem_ref: 'p1' }], stuck: { value: true, span: 'برای دومی گیر کردم', problem_ref: 'p2' },
    parts: { unknown: [{ span: 'خواسته‌ش طولِ ضلعه', problem_ref: 'p2' }], conditions: [], whole: { span: '', problem_ref: 'p1' }, data: [] } });
  const pid = k => (kinds(r.x, k)[0] || {}).problem_id;
  ok(pid('Step') === 'p1' && pid('Stuck') === 'p2' && pid('Part') === 'p2', 'each item is booked under ITS problem (step p1; stuck and the unknown p2) — was the message default for all');
  ok((kinds(r.x, 'Stuck')[0] || {}).prob_from === 'item' && ((r.F.state.prov || {})[Object.keys(r.F.state.prov || {}).find(k => (r.F.state.prov[k] || {}).view === 'parts')] || {}).problem_id === 'p2', 'provenance: «item», and the part\'s record is p2\'s (EV49.ofProblem)');
  r = run(open, 'خواسته‌ش طولِ ضلعه.', { parts: { unknown: [{ span: 'خواسته‌اش عرض است', problem_ref: 'p1' }], conditions: [], whole: { span: '', problem_ref: 'p1' }, data: [] } });
  ok(!kinds(r.x, 'Part').length && r.x.dropped.some(d => d.field === 'parts'), 'a part\'s span is now checked like every span (not her words ⇒ dropped)');
  const x5 = E.expand({ context: { msg: { id: 'm5' } }, expect: { problem_ref: 'p1' } }); x5.v = 'ml2.x5'; x5.parts = { unknown: ['خواسته‌ش طولِ ضلعه'], conditions: [], whole: '', data: [] };
  ['steps', 'past', 'fcast', 'prereq', 'learned'].forEach(k => { x5[k] = []; }); ['stuck', 'lesson', 'best_q', 'cause'].forEach(k => { delete x5[k].problem_ref; });
  const ctx = { today: { iso: TODAY }, msg: { id: 'm5', text: 'خواسته‌ش طولِ ضلعه.' }, prev: [], open };
  const y = EV.fromExtract(x5, ctx, { at: AT(9), by: 't', run: 't5', log: EV.fromOpen(open, {}) });
  ok(y.events.filter(e => e.kind === 'Part').length === 1 && y.events[0].problem_id === 'p1', 'a recorded ml2.x5 output (bare part spans) still reads, on the message\'s problem');
  ok(V.checkSpans({ fcast_verdict: [{ fc_id: 'fc1', outcome: 'hit', span: 'شد', approx_span: 'حدودِ' }] }, { msg: { id: 'm', text: 'شد' }, open: { fcasts: [{ id: 'fc1', text: 'حدودِ ۵۰ تا' }] } }).length === 0, 'V50: a verdict\'s approx_span is a span of the forecast\'s text, not of her message');
  r = run(open, 'برای دومی گیر کردم.', { stuck: { value: true, span: 'برای دومی گیر کردم', problem_ref: '' } }, { pref: 'p2' });
  ok((kinds(r.x, 'Stuck')[0] || {}).problem_id === 'p2' && !r.x.dropped.length && new RegExp(E.SCHEMA.$defs.problem_ref.pattern, 'u').test(''),
    'x6 errata: an item\'s problem_ref "" is valid and means the message\'s (stuck booked under p2; no id error) — 19% of the first real-model attempts wrote it');
  const Sc = require('./ml2_score.js'), up = Sc.upgrade ? Sc.upgrade(x5) : null;
  ok(up && up.v === 'ml2.x6' && J(up.parts.unknown) === J([{ span: 'خواسته‌ش طولِ ضلعه', problem_ref: 'p1' }]) && up.stuck.problem_ref === 'p1', 'the scorer upgrades a recorded ml2.x5 output by the changelog (to score an old run with the new verifier)');
});

/* ================= q6 ================= */
guard('q6', () => {
  const os = require('os'), RC = require('./ml2_rec.js');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ml2b2q6_')), T = path.join(tmp, 'fx'), C = path.join(tmp, 'cap');
  const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: 'u1', text: 'زنگ زدم.' }, prev: [], reply: '',
    open: { problems: P1, plans: [{ id: 'pl_bank', text: 'به بانک زنگ بزنم', when: '' }, { id: 'pl_home', text: 'به صاحبخونه زنگ بزنم', when: '' }] } };
  const out = RC.fullOut(ctx, { problem_ref: 'p1', plan_done: [{ plan_id: 'pl_bank', done: true, span: 'زنگ زدم', when: { span: '', hour: '', iso: '' } }] });
  const rec = (o, dropped, asks) => ({ v: 'ml2rec.v1', sid: 's_a', turn: 1, msg_id: 'u1', at: AT(9), model: RC.BY, by: RC.BY, xv: 'ml2.x6', ctx, tries: [], ok: true, out: o, events: [], dropped, asks, skipped: [], ms: 0, usage: null });
  const put = (root, sid, r) => { const d = path.join(root, 'X_r', sid, 'ml2rec'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 't001.json'), JSON.stringify(r)); return path.join(d, 't001.json'); };
  const f = put(T, 's_a', rec(out, [], []));
  const EVr = EV.fromExtract(out, ctx, { at: AT(9), by: 'extractor@shadow', run: 't1', log: [] });   // what the page makes of it now (no calendar needed: no day)
  const log0 = console.log; let lines = []; console.log = (...a) => lines.push(a.join(' '));
  try {
    put(C, 's_other', rec(Object.assign({}, out, { problem_ref: 'none' }), JSON.parse(J(EVr.dropped)), JSON.parse(J(EVr.asks))));
    RC.refresh({ fxr: T, cap: C, runs: 'X_r', src: SRC });
    let r = JSON.parse(fs.readFileSync(f, 'utf8'));
    ok(!r.asks.length && lines.some(l => /NOT WRITTEN \(re-capture: the capture's output differs\)/.test(l)), 'a capture whose output is not byte-identical writes nothing (printed: NOT WRITTEN)');
    lines = []; put(C, 's_other', rec(out, JSON.parse(J(EVr.dropped)), JSON.parse(J(EVr.asks))));
    RC.refresh({ fxr: T, cap: C, runs: 'X_r', src: SRC });
    r = JSON.parse(fs.readFileSync(f, 'utf8'));
    const wl = fs.existsSync(path.join(T, '_refresh_writes.jsonl')) ? fs.readFileSync(path.join(T, '_refresh_writes.jsonl'), 'utf8').trim().split('\n').map(x => JSON.parse(x)) : [];
    ok(J(r.asks) === J(JSON.parse(J(EVr.asks))) && r.asks.length === 1 && lines.some(l => /WRITTEN \(capture: byte-identical output\)/.test(l)) && wl.length === 1 && wl[0].turn === 1 && wl[0].run === 'X_r',
      'a byte-identical capture output with the same asks ⇒ dropped / asks written, printed and logged (_refresh_writes.jsonl)');
    lines = []; fs.writeFileSync(f, JSON.stringify(rec(out, [], []))); fs.rmSync(C, { recursive: true, force: true });
    RC.refresh({ fxr: T, runs: 'X_r', src: SRC }); r = JSON.parse(fs.readFileSync(f, 'utf8'));
    ok(!r.asks.length && lines.some(l => /NOT WRITTEN \(re-capture\)/.test(l)), 'two-sided: without --cap nothing of dropped / asks is written (as before)');
  } finally { console.log = log0; fs.rmSync(tmp, { recursive: true, force: true }); }
});

/* ================= prompt ================= */
guard('prompt', () => {
  const X = require(path.join(SRC, 'a48_extract.js')), G = (X.GUIDE || []).join('\n');
  ok(/- answers: only to context\.open\.last_question/.test(G) && /parked/.test(G), 'answers: the shown-question boundary');
  ok(/- fcast_verdict: .*approx_span/.test(G), 'fcast_verdict: approximate forecast without tolerance ⇒ uncertain');
  ok(/- plan_done: one plan only when her words tell it apart/.test(G), 'plan_done: two fitting plans ⇒ uncertain');
  ok(/- retract: taking back her FINAL answer is target\.kind ans/.test(G), 'retract: an answer is taken back as kind ans');
  ok(/- problem_ref of an item/.test(G), 'problem_ref per item (ml2.x6)');
});

for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(8) + String(s.pass).padStart(5) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
