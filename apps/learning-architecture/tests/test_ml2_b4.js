// ml2-b4 (docs/tours/polya-batch1/runners/ML2B4.md — the FC pilot readiness and the ST «unjudged» rule): red-first tests for the fourth
// ML2 builder. Plain node, no browser, no model. Every new rule sits behind its own flag (EV49.FLAGS / APP.Q31), OFF by default; each
// flag-ON check FAILS on ml2-b3 94d02da2 (run with LLA_SRC=<a checkout's src> to see it) and every rule is checked two-sided (flag OFF ⇒
// exactly the old behaviour) and with its look-alikes. Sections:
//   shares  V50.shares: a part named by her words (a numeral / ordinal / the percent word with a third-person possessive clitic, or a
//           fraction word that is not the fraction of a mixed number); look-alikes that are no part
//   a11     a part of a forecast while its period may still be open settles nothing: held, ONE hit / miss question (none when the coach's
//           reply asks) — un13; after its period a part met is a miss (a hit is refused); a count she reports («شد ۴ تا»), a mixed number,
//           her restated confidence, a plain verdict are untouched
//   a13     one close / verdict per target in one output; beside an answer to the page question the direct item is the one record; the
//           fold refuses a second close of the same target (same output with the flag off, or a later turn); on the recorded r34 turns
//           dB2 t9 / dB3 t9 / pwC2 t26 and the eval case pl120 the store holds exactly one close
//   fckeep  the five unbooked forecasts: an uncertain forecast holds only the item it overlaps (fcd03 / fcd05: the other forecast is
//           booked; the uncertain one stays a quiet hold), a confidence with no claim words is no wordless 🎯, a forecast fix with no
//           forecast id is held, and a due the model calls «unresolved» that the page's calendar reads as one day is booked on it (f29_183)
//   stu     a calc judged on an input with no value in the store is unjudged: the coach block shows «·», never ✗, the shadow counts no
//           wrong line; a line whose inputs are all there stays ✗ when wrong
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path');
const fs = require('fs');
const vm = require('vm');
const SRC = process.env.LLA_SRC ? path.resolve(process.env.LLA_SRC, 'app') : path.join(fs.realpathSync(path.join(__dirname, '..', 'src')), 'app');
const EV = require(path.join(SRC, 'a49_events.js'));
const V = require(path.join(SRC, 'a50_verify.js'));
const Q = require(path.join(SRC, 'a51_ask.js'));
const E = require('./test_ml2_eval_schema.js');
const Sc = require('./ml2_score.js');

let pass = 0; const fails = []; const sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.message)); } finally { Object.keys(EV.FLAGS || {}).forEach(k => { EV.FLAGS[k] = false; }); } }
const J = x => JSON.stringify(x);
const TODAY = new Date().toISOString().slice(0, 10);   // no hard-coded date: only the order of the stamps below matters
const AT = h => TODAY + 'T' + String(h).padStart(2, '0') + ':00:00Z';
const DAY = n => { const d = new Date(TODAY + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const FL = (n, v) => { if (EV.FLAGS) EV.FLAGS[n] = v; };
/* the page's own calendar (a43) in a sandbox, as tests/ml2_score.js loads it */
const G = (function () {
  const A = { S: {}, h: () => '', fa: x => String(x), today: () => TODAY };
  const c = { APP: A, window: {}, console }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), c, { filename: 'a43_age.js' });
  return A.AGE;
})();
/* a46 (the coach block «# حساب‌های ثبت‌شده») in a sandbox: its ST.ml2CalcLines is a pure function of a store */
const ST = (function () {
  const A = { STORY: {}, ASSIST: { promptHooks: [] }, EV49: EV, Q31: {} }, c = { APP: A, window: {}, console }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a46_arith.js'), 'utf8'), c, { filename: 'a46_arith.js' });
  return A.STORY;
})();

function run(open, text, expect, opts) {
  opts = opts || {};
  const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: opts.mid || 'm5', text }, prev: opts.prev || [], reply: opts.reply || '', open: open };
  const out = E.expand({ context: ctx, expect: Object.assign({ problem_ref: opts.pref || 'none' }, expect) });
  if (opts.uncertain) out.uncertain = opts.uncertain;
  const base = opts.log || EV.fromOpen(open, { at: AT(8), by: 'page', run: 'open' });
  const x = EV.fromExtract(out, ctx, { at: opts.at || AT(9), by: 'extractor@test', run: opts.run || 't5', log: base, G });
  const log = base.concat(x.events);
  return { x, F: EV.fold(log, {}), log, out };
}
const kinds = (x, k) => x.events.filter(e => e.kind === k);
const FC = (o) => Object.assign({ id: 'fc_3', text: 'هر دو مسئلهٔ تمرینِ این هفته را حل می‌کنم', p: 70 }, o || {});
const VD = (span, outcome, o) => ({ fcast_verdict: [Object.assign({ fc_id: 'fc_3', outcome, span, approx_span: '' }, o || {})] });

/* ================= shares ================= */
guard('shares', () => {
  ok(J(V.shares('نصفش درست درومد.')) === J(['نصفش']), 'a fraction word with the clitic «of it» is a part (un13) — ' + J(V.shares && V.shares('نصفش درست درومد.')));
  ok(V.shares('یکیش درست شد').length === 1 && V.shares('۵۰ درصدش درست شد').length === 1 && V.shares('یک سومش حل شد').length === 1 && V.shares('نصف کارا رو کردم').length === 1 && V.shares('نصفشون').length === 1,
    'a count, the percent word, an ordinal fraction with the clitic, and a bare fraction word are parts');
  ['شد ۴ تا', '۱۷ و نیم شدم!', 'یک و نیم ساعت', 'همون ۲۵٪ درست درومد', 'یکی از پیش‌بینی‌های ۷۰ درصدیم درست شد', 'اولش فکر کردم نمی‌شه', 'حدسم کاملاً غلط بود', 'نمودارها نه', 'پیش‌بینیم ۱ بود، شد ۲', 'قبول شدم']
    .forEach(s => ok(V.shares(s).length === 0, 'two-sided: no part in «' + s + '» — ' + J(V.shares(s))));
});

/* ================= a11 ================= */
guard('a11', () => {
  const open = { fcasts: [FC()] };
  let r = run(open, 'نصفش درست درومد.', VD('نصفش درست درومد.', 'miss'));
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: flag OFF — the partial outcome settles the forecast as before (un13 shape)');
  FL('ML2_A11', true);
  r = run(open, 'نصفش درست درومد.', VD('نصفش درست درومد.', 'miss'));
  ok(!kinds(r.x, 'Verdict').length && !r.F.state.fcasts[0].outcome, 'flag ON: a part of «both problems this week» while the period may be open settles nothing (un13)');
  ok(r.x.asks.length === 1 && r.x.asks[0].field === 'fcast_verdict' && r.x.asks[0].kind === 'which' && J(r.x.asks[0].options) === J(['hit', 'miss']), 'flag ON: held with ONE closed hit / miss question — ' + J(r.x.asks));
  ok(Q.candidate(Q.fromEv(r.x, r.F.state, {})[0]) && Q.candidate(Q.fromEv(r.x, r.F.state, {})[0]).kind === 'which', 'the ask queue takes it (an irreversible field asks)');
  r = run(open, 'نصفش درست درومد.', VD('نصفش درست درومد.', 'miss'), { reply: 'کدوم یکی رو حل کردی؟' });
  ok(!kinds(r.x, 'Verdict').length && !r.x.asks.length && r.x.skipped.some(s => /A11/.test(s.reason)), 'flag ON: the coach\'s reply already asks — held, no page question');
  r = run(open, 'یکیش رو حل کردم', VD('یکیش رو حل کردم', 'hit'));
  ok(!kinds(r.x, 'Verdict').length, 'flag ON: «one of them» as a hit is held the same way');
  // after the period (its due is before today): a part met is a miss; a hit on a part is refused (irreversible ⇒ one question)
  const past = { fcasts: [FC({ due: DAY(-2) })] };
  r = run(past, 'نصفش درست درومد.', VD('نصفش درست درومد.', 'miss'));
  ok(kinds(r.x, 'Verdict').length === 1 && r.F.state.fcasts[0].outcome, 'flag ON: after its period a part met is booked as the miss');
  r = run(past, 'نصفش درست درومد.', VD('نصفش درست درومد.', 'hit'));
  ok(!kinds(r.x, 'Verdict').length && r.x.dropped.some(d => d.field === 'fcast_verdict' && /A11/.test(d.reason)) && r.x.asks.some(a => a.kind === 'recheck'), 'flag ON: after its period a hit on a part is refused with one question');
  const fut = { fcasts: [FC({ due: DAY(3) })] };
  r = run(fut, 'نصفش درست درومد.', VD('نصفش درست درومد.', 'miss'));
  ok(!kinds(r.x, 'Verdict').length, 'flag ON: a due after today — the period is open — held');
  // look-alikes: a count she reports, a mixed number, her restated confidence, a plain verdict
  const shelves = { fcasts: [{ id: 'fc_s', text: '۵ تا قفسه تا جمعه سوار می‌کنم', p: 70 }] };
  r = run(shelves, 'شد ۴ تا', { fcast_verdict: [{ fc_id: 'fc_s', outcome: 'miss', span: 'شد ۴ تا', approx_span: '' }] });
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: a count she reports («شد ۴ تا», f29_177) is the outcome, not a part — booked');
  const grade = { fcasts: [{ id: 'fc_g', text: 'نمره‌م بالای ۱۶ بشه', p: 80 }] };
  r = run(grade, '۱۷ و نیم شدم!', { fcast_verdict: [{ fc_id: 'fc_g', outcome: 'hit', span: '۱۷ و نیم شدم!', approx_span: '' }] });
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: a mixed number («۱۷ و نیم») is no part');
  const mgr = { fcasts: [{ id: 'fc_m', text: 'مدیرم تا جمعه تأیید می‌کنه', p: 70 }] };
  r = run(mgr, 'یکی از پیش‌بینی‌های ۷۰ درصدیم درست شد', { fcast_verdict: [{ fc_id: 'fc_m', outcome: 'hit', span: 'یکی از پیش‌بینی‌های ۷۰ درصدیم درست شد', approx_span: '' }] });
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: «one of my 70% forecasts came true» names the forecast, not a part of it');
  r = run(open, 'هر دو رو حل کردم، درست درومد', VD('هر دو رو حل کردم، درست درومد', 'hit'));
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: the whole forecast met — booked');
  r = run(open, 'اولش فکر کردم نمی‌شه، ولی هر دو رو حل کردم', VD('اولش فکر کردم نمی‌شه، ولی هر دو رو حل کردم', 'hit'));
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: «اولش» (at first) is no part');
  // a share word about something else, beside a forecast with no count in its words (r34 oA1 t13): no part of it
  const rep = { fcasts: [{ id: 'fc_r', text: 'گزارشِ مالیشون باثباته', p: 70 }] };
  const sp = 'دو فصلِ آخر زیان دادن و یکیشون گفت تیمش نصف شده. پس پیش‌بینیم غلط بود';
  r = run(rep, sp, { fcast_verdict: [{ fc_id: 'fc_r', outcome: 'miss', span: sp, approx_span: '' }] });
  ok(kinds(r.x, 'Verdict').length === 1 && !r.x.asks.length, 'two-sided: «یکیشون … نصف شده» beside «their report is stable» (no count in the forecast) — the miss is booked (r34 oA1 t13)');
});

/* ================= a13 ================= */
guard('a13', () => {
  const open = { plans: [{ id: 'pl1', text: 'دوشنبه به استاد راهنمام ایمیل می‌زنم', when: DAY(-1) }], questions: [{ id: 'q_done', kind: 'done', text: '📅 «دوشنبه به استاد راهنمام ایمیل می‌زنم» — انجام شد؟' }] };
  const two = { plan_done: [{ plan_id: 'pl1', done: true, span: 'ایمیل رو زدم', when: { span: '', hour: '', iso: '' } }, { plan_id: 'pl1', done: true, span: 'آره، ایمیل رو زدم', when: { span: '', hour: '', iso: '' } }] };
  let r = run(open, 'آره، ایمیل رو زدم', two);
  ok(kinds(r.x, 'PlanDone').length === 2 && r.F.trail.filter(t => t.kind === 'PlanDone' && t.status === 'refused').length === 1 && r.F.state.plans[0].state === 'done',
    'two-sided: flag OFF — two closes of one plan are booked; the fold already refuses the second (one close in the store)');
  FL('ML2_A13', true);
  r = run(open, 'آره، ایمیل رو زدم', two);
  ok(kinds(r.x, 'PlanDone').length === 1 && r.x.skipped.some(s => s.field === 'plan_done' && /A13/.test(s.reason)) && !r.x.asks.length, 'flag ON: one close per target — the second item books nothing and asks nothing');
  // beside an answer to the page question shown right before: the direct close is the record (a bound answer applies nothing in the store)
  const both = { answers: [{ question_id: 'q_done', value: 'yes', value_span: 'آره', span: 'آره' }], plan_done: [two.plan_done[1]] };
  r = run(Object.assign({ last_question: { id: 'q_done', kind: 'done', text: '' } }, open), 'آره، ایمیل رو زدم', both);
  ok(kinds(r.x, 'Answer').length === 1 && kinds(r.x, 'PlanDone').length === 1 && r.F.state.plans[0].state === 'done' && r.F.trail.every(t => t.status !== 'refused'), 'flag ON: an answer beside the direct close — the answer closes the page question, the plan is closed ONCE (pl120 shape)');
  const qs = Q.turn(Q.add(Q.empty(), [{ kind: 'done', field: 'plan_done', key: 'k1', vars: {} }], 'u1').state, { turn: 'u2', answers: [] });
  const qid = Q.open(qs.state)[0].id, qt = Q.turn(qs.state, { turn: 'u3', answers: [{ question_id: qid, value: 'yes', value_span: 'آره', span: 'آره' }] });
  ok(qt.bound.length === 1 && Q.open(qt.state).length === 0, 'the ask queue binds the answer and closes the question (it applies no store effect: the store close is the direct item)');
  // a later turn closing the same plan again: refused by the fold
  const later = run(open, 'ایمیل رو زدم دیگه', { plan_done: [two.plan_done[0]] }, { log: r.log, run: 't6', at: AT(10), mid: 'm6' });
  ok(later.F.trail.some(t => t.kind === 'PlanDone' && t.status === 'refused' && /no open plan/.test(t.reason)) && later.F.state.plans[0].state === 'done', 'a later second close of the same plan is refused by the fold');
  // a forecast: two verdicts in one output, and a later one
  const fo = { fcasts: [{ id: 'fc1', text: 'اگه تاس رو ۶۰ بار بندازم حدودِ ۱۰ بار جمع ۷ میاد', p: 60 }] };
  const vv = { fcast_verdict: [{ fc_id: 'fc1', outcome: 'hit', span: 'پس شد', approx_span: '' }, { fc_id: 'fc1', outcome: 'hit', span: 'درست درومد', approx_span: '' }] };
  r = run(fo, 'حدودِ ۱۰ برای من یعنی ۹ تا ۱۱؛ پس شد. درست درومد', vv);
  ok(kinds(r.x, 'Verdict').length === 1 && r.F.state.fcasts[0].outcome, 'flag ON: one verdict per forecast in one output');
  const l2 = run(fo, 'درست درومد', { fcast_verdict: [vv.fcast_verdict[1]] }, { log: r.log, run: 't6', at: AT(10), mid: 'm6' });
  ok(l2.F.trail.some(t => t.kind === 'Verdict' && t.status === 'refused'), 'a later second verdict of the same forecast is refused by the fold');
  const dl = { deadlines: [{ id: 'd1', what: 'امتحان', date: DAY(-1) }] };
  r = run(dl, 'امتحانو دادم. آره دادمش', { deadline_done: [{ deadline_id: 'd1', how: 'done', span: 'امتحانو دادم', when: { span: '', hour: '', iso: '' }, outcome: { span: '' } }, { deadline_id: 'd1', how: 'done', span: 'آره دادمش', when: { span: '', hour: '', iso: '' }, outcome: { span: '' } }] });
  ok(kinds(r.x, 'DeadlineDone').length === 1, 'flag ON: one deadline close per deadline in one output');
  // look-alike: two DIFFERENT plans closed in one output stay two closes
  const o2 = { plans: [{ id: 'pl1', text: 'زنگ به بانک', when: DAY(-1) }, { id: 'pl2', text: 'ایمیلِ استاد', when: DAY(-1) }] };
  r = run(o2, 'به بانک زنگ زدم. ایمیلِ استاد رو هم زدم', { plan_done: [{ plan_id: 'pl1', done: true, span: 'به بانک زنگ زدم', when: { span: '', hour: '', iso: '' } }, { plan_id: 'pl2', done: true, span: 'ایمیلِ استاد رو هم زدم', when: { span: '', hour: '', iso: '' } }] });
  ok(kinds(r.x, 'PlanDone').length === 2 && r.F.state.plans.every(p => p.state === 'done'), 'two-sided: two different plans closed in one message stay two closes');
  // r34 tD2 t15 (run b4a): «همون درسته، شد» corrects her words about ANOTHER forecast; the model answers a PARKED which-question about the
  // cartons forecast with it AND books a direct verdict on the cartons forecast — the answer is held (Q4a), so the verdict is held with it
  const fcs = { fcasts: [{ id: 'fc_box', text: 'کارتن‌ها روی هم حدودِ ۴۰ تا میشن', p: 70 }, { id: 'fc_gas', text: 'گاز به موقع وصل میشه', p: 60 }],
    questions: [{ id: 'q_which_3', kind: 'which', text: 'page question: which reading of «کارتن‌ها رو شمردم: ۴۲ تا شد»? options: شد | نشد', options: ['value', 'skip'], status: 'parked' }] };
  const tw = { answers: [{ question_id: 'q_which_3', value: 'value', value_span: 'شد', span: 'همون درسته، شد.' }], fcast_verdict: [{ fc_id: 'fc_box', outcome: 'hit', span: 'شد', approx_span: '' }] };
  r = run(fcs, 'نه ببخشید، اشتباه کردم؛ همون درسته، شد.', tw);
  ok(!kinds(r.x, 'Verdict').length && !kinds(r.x, 'Answer').length && r.x.skipped.some(s => s.field === 'fcast_verdict' && /A13/.test(s.reason)), 'flag ON: a direct verdict made of the words of a held answer (a parked question) is held with it (r34 tD2 t15)');
  FL('ML2_A13', false); r = run(fcs, 'نه ببخشید، اشتباه کردم؛ همون درسته، شد.', tw); FL('ML2_A13', true);
  ok(kinds(r.x, 'Verdict').length === 1, 'two-sided: flag OFF — the verdict is booked around the held answer (as recorded)');
  const shownQ = Object.assign({}, fcs, { questions: [Object.assign({}, fcs.questions[0], { status: 'open' })], last_question: { id: 'q_which_3', kind: 'which', text: '' } });
  r = run(shownQ, 'همون درسته، شد.', { answers: [tw.answers[0]], fcast_verdict: [tw.fcast_verdict[0]] });
  ok(kinds(r.x, 'Verdict').length === 1 && kinds(r.x, 'Answer').length === 1, 'two-sided: the same pair when the question IS the one shown right before — the answer binds and the direct verdict is the one record');
  // the recorded turns (the page's own contexts): exactly one close per target in the store, the answer bound
  const RA = require('./ml2_real_arm.js'), REC = path.join(__dirname, 'ml2_eval', 'recorded');
  const r34 = RA.recCases(path.join(__dirname, 'fixtures', 'ml2rec'), '^r34_tour_');
  const recs = Sc.readRecords(path.join(REC, 'gemini-3.5-flash.r34b3'));
  [/dB2.*t009$/, /dB3.*t009$/, /pwC2.*t026$/].forEach(re => {
    const c = r34.find(z => re.test(z.id)); if (!c || !recs[c.id]) { ok(false, 'recorded case ' + re + ' missing'); return; }
    const out = Sc.upgrade(Sc.normRecord(c.id, recs[c.id]).out), base = EV.fromOpen(c.context.open || {}, { at: AT(8), run: 'open' });
    const x = EV.fromExtract(out, c.context, { at: AT(9), run: 'r1', log: base, G }), F = EV.fold(base.concat(x.events), {});
    const closes = x.events.filter(e => e.kind === 'PlanDone' || e.kind === 'Verdict'), ids = closes.map(e => e.payload.plan_id || e.payload.fc_id);
    ok(ids.length >= 1 && new Set(ids).size === ids.length && F.trail.every(t => !(t.status === 'refused' && (t.kind === 'PlanDone' || t.kind === 'Verdict'))) && kinds(x, 'Answer').length === 1, 'recorded ' + c.id.replace(/^r34_tour_/, '').slice(0, 30) + ': the answer bound, one close per target — ' + J(ids));
  });
  const pl = E.loadAll().find(c => /pl120$/.test(c.id)), rb = Sc.readRecords(path.join(REC, 'gemini-3.5-flash.b3'));
  if (pl && rb[pl.id]) { const out = Sc.normRecord(pl.id, rb[pl.id]).out, base = EV.fromOpen(pl.context.open || {}, { at: AT(8), run: 'open' });
    const x = EV.fromExtract(out, pl.context, { at: AT(9), run: 'r1', log: base, G }), F = EV.fold(base.concat(x.events), {});
    ok(kinds(x, 'PlanDone').length === 1 && F.state.plans.filter(p => p.state === 'done').length === 1, 'eval pl120 (the yes + the direct close): ONE plan closed'); }
});

/* ================= fckeep ================= */
guard('fckeep', () => {
  const msg = 'فکر کنم ۶۰ درصد تا آخرِ ماه ظرفیتِ گروهیش پر میشه. نمرهٔ آزمونِ دوره‌م هم از ۱۰ حدودِ ۶.۵ میشه، ۸۰ درصد مطمئنم.';
  const good = { span: 'نمرهٔ آزمونِ دوره‌م هم از ۱۰ حدودِ ۶.۵ میشه', p: 80, p_span: '۸۰ درصد', due: { span: '', hour: '', iso: '' }, outcome: { span: '', verdict: '' }, problem_ref: 'none' };
  const unc = [{ field: 'fcast', span: 'فکر کنم ۶۰ درصد تا آخرِ ماه ظرفیتِ گروهیش پر میشه', options: ['(no number: how sure, in percent?)'] }];
  let r = run({}, msg, { fcast: [good] }, { uncertain: unc });
  ok(!kinds(r.x, 'Forecast').length && !r.x.asks.length, 'two-sided: flag OFF — the uncertain forecast holds every forecast of the message, and asks nothing (fcd03 as recorded)');
  FL('ML2_FCKEEP', true);
  r = run({}, msg, { fcast: [good] }, { uncertain: unc });
  ok(kinds(r.x, 'Forecast').length === 1 && kinds(r.x, 'Forecast')[0].payload.p === 80, 'flag ON: the other forecast of the message is booked (fcd03: «۸۰ درصد مطمئنم»)');
  ok(!r.x.asks.length && r.x.skipped.some(s => s.field === 'fcast' && /no page question/.test(s.reason)), 'flag ON: the uncertain one stays held as uncertain — a quiet hold, no new page question (no rise in closed questions) — ' + J(r.x.asks));
  // fcd05: a two-reading uncertain forecast asks as before, and the other forecast is booked
  const m5 = 'فکر کنم ۷۰ درصد نصب تا عصرِ شنبه تموم میشه، و احتمالش ۵۰ درصده که کاشی‌ها بشکنن یکی‌دوتا.';
  const tiles = { span: 'کاشی‌ها بشکنن یکی‌دوتا', p: 50, p_span: '۵۰ درصده', due: { span: '', hour: '', iso: '' }, outcome: { span: '', verdict: '' }, problem_ref: 'none' };
  const u5 = [{ field: 'fcast', span: '۷۰ درصد نصب تا عصرِ شنبه تموم میشه', options: ['۷۰ درصد از حجم نصب', '۷۰ درصد اطمینان'] }];
  r = run({}, m5, { fcast: [tiles] }, { uncertain: u5 });
  ok(kinds(r.x, 'Forecast').length === 1 && r.x.asks.length === 1 && r.x.asks[0].options.length === 2, 'flag ON: fcd05 — the two-reading forecast asks once, the tiles forecast is booked');
  FL('ML2_FCKEEP', false); r = run({}, m5, { fcast: [tiles] }, { uncertain: u5 }); FL('ML2_FCKEEP', true);
  ok(!kinds(r.x, 'Forecast').length && r.x.asks.length === 1, 'two-sided: flag OFF — fcd05 as recorded (the tiles forecast lost)');
  // an item the uncertain span overlaps stays held
  r = run({}, m5, { fcast: [Object.assign({}, tiles, { span: 'نصب تا عصرِ شنبه تموم میشه', p: 70, p_span: '۷۰ درصد' })] }, { uncertain: u5 });
  ok(!kinds(r.x, 'Forecast').length, 'flag ON: the forecast inside the uncertain span stays held');
  r = run({}, m5, { fcast: [tiles] }, { uncertain: [{ field: 'fcast', span: '', options: ['a', 'b'] }] });
  ok(!kinds(r.x, 'Forecast').length, 'flag ON: an uncertain forecast with no span still holds the field (nothing to tell apart)');
  // r34 tD2 t14: her objection to a SETTLED verdict (the forecast is not in context.open, so the model names no id)
  const obj = { retract: [{ span: 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد.', mode: 'fix', target: { kind: 'fcast', id: '', msg_id: '', old_span: '' }, fix_span: 'نشد', fix_value: '', fix_expr: '', when: { span: '', hour: '', iso: '' }, rests: ['verdict'], fix_range: { lo: '', hi: '' } }] };
  r = run({ fcasts: [{ id: 'fc_gas', text: 'گاز به موقع وصل میشه', p: 60 }] }, 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد.', obj, { reply: 'پیش از عوض کردن، روشن کن: «نشد» یعنی چه؟' });
  ok(!kinds(r.x, 'Correction').length && !r.x.asks.length && !(r.F.state.asks || []).length, 'flag ON: a forecast fix with no forecast id is held; the coach\'s reply asks — no page question (was: a refused fix and a «corr» question)');
  r = run({ fcasts: [{ id: 'fc_gas', text: 'گاز به موقع وصل میشه', p: 60 }] }, 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد.', obj);
  ok(!kinds(r.x, 'Correction').length && r.x.asks.length === 1 && r.x.asks[0].kind === 'which', 'flag ON: no coach question — ONE «which?»');
  FL('ML2_FCKEEP', false); r = run({ fcasts: [{ id: 'fc_gas', text: 'گاز به موقع وصل میشه', p: 60 }] }, 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد.', obj, { reply: 'روشن کن؟' }); FL('ML2_FCKEEP', true);
  ok(kinds(r.x, 'Correction').length === 1 && (r.F.state.asks || []).length === 1, 'two-sided: flag OFF — booked, refused by the fold with one correction question (as recorded)');
  // f29_183: «unresolved» against one page day
  const fd = (iso) => ({ fcast: [{ span: 'کابینت تا فردا نصب میشه', p: 80, p_span: '۸۰ درصد', due: { span: 'تا فردا', hour: '', iso }, outcome: { span: '', verdict: '' }, problem_ref: 'none' }] });
  r = run({}, '۸۰ درصد مطمئنم کابینت تا فردا نصب میشه', fd('unresolved'));
  ok(kinds(r.x, 'Forecast').length === 1 && kinds(r.x, 'Forecast')[0].payload.due.iso === DAY(1), 'flag ON: «unresolved» is no competing day — booked on the page\'s day (f29_183 shape) — ' + J(kinds(r.x, 'Forecast').map(e => e.payload.due)));
  r = run({}, '۸۰ درصد مطمئنم کابینت تا فردا نصب میشه', fd(DAY(4)));
  ok(kinds(r.x, 'Forecast').length === 1 && kinds(r.x, 'Forecast')[0].payload.due.iso === '' && r.x.skipped.some(s => /the due is not booked/.test(s.reason)), 'flag ON: a DIFFERENT day from the model is refused — the DUE only; her forecast is booked with no day (r34 dB3 t3 of run b4b)');
  FL('ML2_FCKEEP', false); r = run({}, '۸۰ درصد مطمئنم کابینت تا فردا نصب میشه', fd(DAY(4))); FL('ML2_FCKEEP', true);
  ok(!kinds(r.x, 'Forecast').length && r.x.dropped.some(d => d.field === 'fcast'), 'two-sided: flag OFF — the whole forecast is dropped for its due (as recorded)');
  // a confidence with no claim of hers in this message (r34 dB1 t13 «۶۵ درصد», pwC2 t29 «۸۰»): no wordless 🎯
  const bare = { fcast: [{ span: '', p: 65, p_span: '۶۵ درصد', due: { span: '', hour: '', iso: '' }, outcome: { span: '', verdict: '' }, problem_ref: 'none' }] };
  r = run({}, 'نه، هنوز آزمون رو نگرفتم. ۶۵ درصد.', bare);
  ok(!kinds(r.x, 'Forecast').length && !r.x.asks.length && r.x.skipped.some(s => /no wordless/.test(s.reason)), 'flag ON: a confidence with no claim words is held as uncertain (quiet: she answered the coach), never a wordless 🎯');
  FL('ML2_FCKEEP', false); r = run({}, 'نه، هنوز آزمون رو نگرفتم. ۶۵ درصد.', bare); FL('ML2_FCKEEP', true);
  ok(kinds(r.x, 'Forecast').length === 1, 'two-sided: flag OFF — booked as before (a 🎯 with no words)');
  FL('ML2_FCKEEP', false); r = run({}, '۸۰ درصد مطمئنم کابینت تا فردا نصب میشه', fd('unresolved'));
  ok(!kinds(r.x, 'Forecast').length, 'two-sided: flag OFF — the f29_183 drop as before');
});

/* ================= stu ================= */
guard('stu', () => {
  // her datum «۲۰ لیتر» was dropped by the verifier (the unit not in its span — tA1 t5 shape): the calc on it has no input value
  const open = { problems: [{ id: 'p1', title: 'the problem', focused: true }] };
  const out = { calc: [{ id: 'c1', span: '۲۰ × ۳ = ۶۰', expr: '$1*3', inputs: ['d1'], result: '60', result_span: '۶۰', approx: false, approx_span: '', replaces: '', problem_ref: 'p1' }],
    parts: { data: [{ id: 'd1', span: 'مخزن ۲۰', value: '20', value_span: '۲۰', unit: 'لیتر', name: 'مخزن', problem_ref: 'p1', replaces: '' }], unknown: [], conditions: [], whole: { span: '', problem_ref: '' } } };
  let r = run(open, 'مخزن ۲۰ … ۲۰ × ۳ = ۶۰', out, { pref: 'p1' });
  const dropped = r.x.dropped.some(d => d.field === 'parts.data');
  ok(dropped, 'set-up: the datum is dropped by the verifier (its unit is not in her span) — ' + J(r.x.dropped));
  let c = (r.F.state.calcs || [])[0] || {};
  ok(c.ok === false && !c.unjudged && /^✗/.test(ST.ml2CalcLines(r.F.state, 'm5').lines[0] || ''), 'two-sided: flag OFF — judged on a missing value, ok:false, the coach block shows ✗ (the false ✗ of r34)');
  FL('ML2_STU', true);
  r = run(open, 'مخزن ۲۰ … ۲۰ × ۳ = ۶۰', out, { pref: 'p1' }); c = (r.F.state.calcs || [])[0] || {};
  const L = ST.ml2CalcLines(r.F.state, 'm5');
  ok(c.unjudged === true && J(c.missing) === J(['t5#d1']), 'flag ON: the line is unjudged (the input with no value named) — ' + J({ unjudged: c.unjudged, missing: c.missing }));
  ok(/^· /.test(L.lines[0] || '') && !L.lines.some(l => /^✗/.test(l)) && L.unjudged === true, 'flag ON: the coach block shows «·», never ✗ — ' + J(L.lines));
  ok(!r.x.asks.length, 'flag ON: no question about it');
  // a result built on it is not «built on a ✗»
  const out2 = Object.assign({}, out, { results: [{ span: 'پس ۶۰ لیتر', kind: 'final', value: '60', step: '', calc_id: 'c1', problem_ref: 'p1' }] });
  r = run(open, 'مخزن ۲۰ … ۲۰ × ۳ = ۶۰ پس ۶۰ لیتر', out2, { pref: 'p1' });
  ok(!ST.ml2CalcLines(r.F.state, 'm5').lines.some(l => /روی همین ✗/.test(l)), 'flag ON: her result on that line is not «built on a ✗»');
  // look-alike: every input there and the line wrong ⇒ ✗ stays
  const out3 = { calc: [{ id: 'c1', span: '۲۰ × ۳ = ۶۵', expr: '$1*3', inputs: ['d1'], result: '65', result_span: '۶۵', approx: false, approx_span: '', replaces: '', problem_ref: 'p1' }],
    parts: { data: [{ id: 'd1', span: '۲۰ لیتر', value: '20', value_span: '۲۰', unit: 'لیتر', name: 'مخزن', problem_ref: 'p1', replaces: '' }], unknown: [], conditions: [], whole: { span: '', problem_ref: '' } } };
  r = run(open, 'مخزن ۲۰ لیتر … ۲۰ × ۳ = ۶۵', out3, { pref: 'p1' }); c = (r.F.state.calcs || [])[0] || {};
  ok(c.ok === false && !c.unjudged && /^✗/.test(ST.ml2CalcLines(r.F.state, 'm5').lines[0] || ''), 'two-sided: all inputs present and wrong ⇒ ✗ stays');
  const out4 = Object.assign({}, out3, { calc: [Object.assign({}, out3.calc[0], { span: '۲۰ × ۳ = ۶۰', result: '60', result_span: '۶۰' })] });
  r = run(open, 'مخزن ۲۰ لیتر … ۲۰ × ۳ = ۶۰', out4, { pref: 'p1' }); c = (r.F.state.calcs || [])[0] || {};
  ok(c.ok === true && !c.unjudged && /^✓/.test(ST.ml2CalcLines(r.F.state, 'm5').lines[0] || ''), 'two-sided: all inputs present and right ⇒ ✓');
  // a literal input is a value: never unjudged
  const out5 = { calc: [{ id: 'c1', span: '۲ × ۳ = ۷', expr: '$1*$2', inputs: ['lit:2', 'lit:3'], result: '7', result_span: '۷', approx: false, approx_span: '', replaces: '', problem_ref: 'p1' }] };
  r = run(open, '۲ × ۳ = ۷', out5, { pref: 'p1' }); c = (r.F.state.calcs || [])[0] || {};
  ok(c.ok === false && !c.unjudged, 'two-sided: literal inputs are values — a wrong line stays ✗');
});

for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(8) + String(s.pass).padStart(5) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
