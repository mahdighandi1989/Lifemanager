// ml2-b3 (docs/tours/polya-batch1/runners/ML2B3.md, the coordinator's rulings Q1, Q2', Q3, Q4, Q5): red-first tests for the third ML2
// builder. Plain node, no browser, no model. Each rule FAILS on ml2-b2 84723b73 (run with LLA_SRC=<a checkout's src> to see it) and
// passes after; every rule is also checked two-sided with its look-alikes (what must stay as it was). Sections:
//   q1      a yes / skip on a page question whose kind admits a VALUE is refused when her words carry a value of the question's type:
//           a yes whose value_span is a day the question does not propose ⇒ bound as the value (r31 book04); a skip while her message
//           carries a day ⇒ held (r31 fcd07); a yes that confirms the proposed day, a bare yes, a settle question, a free-text kind stay
//   q2p     a take-back of her answer (kind ans) reopens the solved state from the store, with no rests from the model (r29_079 shape);
//           an Undo of it closes the state again; a take-back of other words never reopens it
//   q3      a retract naming neither a target nor a fix is held as uncertain: one «which?» question, none when the coach's reply already
//           asks; a retract with a target OR a fix goes on as before
//   q4      «X در ساعت / در روز / در ماه / در ثانیه» is a compound unit with the exact ratio of «بر» (r34 pwC1 t32); a moment
//           («در ساعتِ ۵», «در روزِ اول», «در ساعتی که», «در ۲ ساعت») is not
//   q5      the ml2.x6 report items (steps, stuck, …) on the message's problem are held while problem_ref is uncertain; an item naming
//           its own problem, or «none», is not
//   a10/a2/a4  the coordinator's rulings on the reviewer's ambiguities A10, A2, A4 — each behind its flag (EV.FLAGS / APP.Q31, OFF):
//           an explicit edit of her final answer asks no question; an item number is no goal parameter; a day inside an edit counts
//           from the edited message, a weekday said on that weekday is uncertain + one «which?»
//   q51     the kinds the verifier types all admit a value in APP.Q51's closed options (the prompt is unchanged from ml2-b2: its
//           system part had 17 characters left under the 9000 bar, so no boundary line was added)
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path');
const fs = require('fs');
const vm = require('vm');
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
/* the page's own calendar (a43) in a sandbox, as tests/ml2_score.js loads it */
const G = (function () {
  const A = { S: {}, h: () => '', fa: x => String(x), today: () => TODAY };
  const c = { APP: A, window: {}, console }; vm.createContext(c);
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), c, { filename: 'a43_age.js' });
  return A.AGE;
})();

function run(open, text, expect, opts) {
  opts = opts || {};
  const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: opts.mid || 'm5', text }, prev: opts.prev || [], reply: opts.reply || '', open: open };
  const out = E.expand({ context: ctx, expect: Object.assign({ problem_ref: opts.pref || 'p1' }, expect) });
  if (opts.uncertain) out.uncertain = opts.uncertain;
  const base = opts.log || EV.fromOpen(open, { at: AT(8), by: 'page', run: 'open' });
  const x = EV.fromExtract(out, ctx, { at: opts.at || AT(9), by: 'extractor@test', run: opts.run || 't5', log: base, G });
  const log = base.concat(x.events);
  return { x, F: EV.fold(log, {}), log, out };
}
const R = (o) => Object.assign({ mode: 'fix', fix_expr: '', when: { span: '', hour: '', iso: '' }, fix_range: { lo: '', hi: '' }, rests: [] }, o);
const P1 = [{ id: 'p1', title: 'the problem', focused: true }];
const kinds = (x, k) => x.events.filter(e => e.kind === k);
const heldOf = (x, f) => x.skipped.filter(s => s.field === f && /held/.test(s.reason || ''));

/* ================= q1 ================= */
guard('q1', () => {
  const qs = [{ id: 'q_bank', kind: 'date', text: '📅 «فردا به بنگاه زنگ می‌زنم …» — پنجشنبه — درست است؟' }, { id: 'q_dep', kind: 'date', text: '📅 «… باید برم بانک» — شنبه — درست است؟' }];
  const msg = 'نه، زنگِ بنگاه همون پنجشنبه‌ست؛ فقط بانک یکشنبه‌ست.';
  let r = run({ problems: P1, questions: qs }, msg, { answers: [{ question_id: 'q_bank', value: 'yes', value_span: 'زنگِ بنگاه همون پنجشنبه‌ست', span: 'نه، زنگِ بنگاه همون پنجشنبه‌ست' },
    { question_id: 'q_dep', value: 'yes', value_span: 'فقط بانک یکشنبه‌ست', span: 'فقط بانک یکشنبه‌ست' }] });
  const A = kinds(r.x, 'Answer');
  ok(A.length === 2 && A.every(e => e.payload.value === 'value'), 'a yes whose value_span states the day herself (not the question\'s own words) is bound as the VALUE (book04 shape) — got ' + J(A.map(e => e.payload.value)));
  ok(A.every(e => e.payload.rebound_from === 'yes') && (r.x.rebound || []).length === 2 && r.x.dropped.filter(d => d.field === 'answers').length === 2, 'the refused yes is on the record (dropped, rebound) — the page, not the model, bound the value');
  ok(!r.x.asks.some(a => a.field === 'answers'), 'a rebind asks nothing');
  ok((r.F.state.coach.answers || []).every(a => a.value === 'value'), 'the store keeps the value answers');
  // look-alikes: a yes that confirms the proposed day, a bare yes, a yes on a settle question, a fit (free-text) kind
  r = run({ problems: P1, questions: [{ id: 'q1', kind: 'date', text: '📅 «تا جمعه امضاش می‌کنم» — جمعه — پیگیری شود؟' }] }, 'باشه، جمعه پیگیری کن', { answers: [{ question_id: 'q1', value: 'yes', value_span: 'جمعه', span: 'باشه، جمعه پیگیری کن' }] });
  ok(kinds(r.x, 'Answer').length === 1 && kinds(r.x, 'Answer')[0].payload.value === 'yes' && !r.x.rebound, 'two-sided: a yes whose day IS the question\'s own day is a confirmation and stays yes (book02 shape)');
  r = run({ problems: P1, questions: [{ id: 'q1', kind: 'date', text: '🎯 «…» — موعد ۱۶ آبان؟' }] }, 'آره، ۱۶ آبان', { answers: [{ question_id: 'q1', value: 'yes', value_span: 'آره', span: 'آره، ۱۶ آبان' }] });
  ok(kinds(r.x, 'Answer')[0] && kinds(r.x, 'Answer')[0].payload.value === 'yes', 'two-sided: a bare «آره» (no value in value_span) stays yes');
  r = run({ problems: P1, questions: [{ id: 'q2', kind: 'settle', text: 'پیش‌بینیِ «قبولی» درست درآمد؟' }] }, 'آره، شنبه جوابش اومد', { answers: [{ question_id: 'q2', value: 'yes', value_span: 'شنبه جوابش اومد', span: 'آره، شنبه جوابش اومد' }] });
  ok(kinds(r.x, 'Answer')[0] && kinds(r.x, 'Answer')[0].payload.value === 'yes', 'two-sided: a settle question admits no value — her yes stays yes even with a day in it');
  r = run({ problems: P1, questions: [{ id: 'q3', kind: 'fit', text: 'برای گامِ ۲ کدام: «الف» یا «ب»؟' }] }, 'آره همون ۲ تایی', { answers: [{ question_id: 'q3', value: 'yes', value_span: 'همون ۲ تایی', span: 'آره همون ۲ تایی' }] });
  ok(kinds(r.x, 'Answer')[0] && kinds(r.x, 'Answer')[0].payload.value === 'yes', 'two-sided: a free-text kind (fit) has no type the page reads — untouched');
  // skip: her message carries a day, the skip's own words do not ⇒ held (fcd07 shape); a skip with no value anywhere stays
  const q2 = [{ id: 'q_d1', kind: 'date', text: '🎯 «…» — موعد ۱۶ آبان؟' }, { id: 'q_d2', kind: 'date', text: '🎯 «…» — موعدش کی است؟' }];
  r = run({ problems: P1, questions: q2 }, 'آره، ۱۶ آبان. اون یکی موعد نداره، هر وقت شد.', { answers: [{ question_id: 'q_d1', value: 'yes', value_span: 'آره', span: 'آره، ۱۶ آبان' }, { question_id: 'q_d2', value: 'skip', value_span: 'موعد نداره', span: 'اون یکی موعد نداره، هر وقت شد' }] });
  ok(kinds(r.x, 'Answer').length === 1 && kinds(r.x, 'Answer')[0].payload.question_id === 'q_d1' && heldOf(r.x, 'answers').length === 1, 'a skip while her message carries a day (for the other question) is held, not booked — the question is not parked (fcd07 shape)');
  r = run({ problems: P1, questions: [q2[1]] }, 'فعلاً نمی‌دونم، بعداً می‌گم', { answers: [{ question_id: 'q_d2', value: 'skip', value_span: '', span: 'فعلاً نمی‌دونم، بعداً می‌گم' }] });
  ok(kinds(r.x, 'Answer').length === 1 && kinds(r.x, 'Answer')[0].payload.value === 'skip', 'two-sided: a skip with no day anywhere in her message stays a skip');
  r = run({ problems: P1, questions: [q2[1]] }, 'نمی‌دونم، شاید ۲۰ آبان', { answers: [{ question_id: 'q_d2', value: 'skip', value_span: '۲۰ آبان', span: 'نمی‌دونم، شاید ۲۰ آبان' }] });
  ok(kinds(r.x, 'Answer')[0] && kinds(r.x, 'Answer')[0].payload.value === 'value', 'a skip whose own value_span is a day is bound as the value');
  // a number kind (round)
  r = run({ problems: P1, questions: [{ id: 'q_r', kind: 'round', text: 'page question: is your line computed as you meant?' }] }, 'نه، ۴۱۲۰ می‌شه', { answers: [{ question_id: 'q_r', value: 'yes', value_span: '۴۱۲۰', span: 'نه، ۴۱۲۰ می‌شه' }] });
  ok(kinds(r.x, 'Answer')[0] && kinds(r.x, 'Answer')[0].payload.value === 'value', 'a number kind (round): a yes that states another number is bound as the value');
  r = run({ problems: P1, questions: [{ id: 'q_d', kind: 'date', text: 'کدام روز؟' }] }, 'آره، فردا', { answers: [{ question_id: 'q_d', value: 'yes', value_span: 'فردا', span: 'آره، فردا' }] });
  ok(kinds(r.x, 'Answer')[0] && kinds(r.x, 'Answer')[0].payload.value === 'value', '«which day?» answered «yes, tomorrow»: the day is the value (book07 shape)');
});

/* ================= q2p ================= */
guard('q2p', () => {
  const ctx1 = { problems: P1 };
  const first = run(ctx1, '۵ × ۵ = ۲۵ تا کاشی لازمه', { results: [{ span: '۲۵ تا کاشی لازمه', kind: 'final', value: '25', problem_ref: 'p1', step: '', calc_id: '' }] }, { mid: 'p1m', run: 't1', at: AT(9) });
  ok(EV.solved && EV.solved(first.F.state).p1, 'the solved state is derived from the store (a live final answer of p1)');
  const prev = [{ id: 'p1m', text: '۵ × ۵ = ۲۵ تا کاشی لازمه' }];
  const take = { retract: [R({ span: 'پس جوابم غلط بود', target: { kind: 'ans', id: '', msg_id: 'p1m', old_span: '۵ × ۵ = ۲۵ تا کاشی لازمه' }, fix_span: '', fix_value: '', rests: [] })] };
  let r = run(ctx1, '… با ۴ تا ردیف کافیه. پس جوابم غلط بود', take, { log: first.log, prev, run: 't2', at: AT(10), mid: 'm6' });
  const tr = r.F.trail.find(t => t.kind === 'Correction') || {};
  ok(tr.status === 'applied', 'a take-back of her answer with NO rests is applied (was refused as a no-op) — ' + J(tr));
  ok(EV.solved && !EV.solved(r.F.state).p1, 'the page reopens the solved state from the store (r29_079: the model gave rests [])');
  ok((r.F.state.reopened || []).length === 1 && r.F.state.reopened[0].from === 'store' && (r.F.state.rejected || []).some(x => x.rests.indexOf('solved') >= 0 && x.rests_by === 'page'), 'the row: reopened from the store, rests ⊇ solved by the page');
  const res = (r.F.state.results || []).find(x => x.kind === 'final') || {};
  ok(res.retracted && res.value === '25', 'her answer is marked taken back, never rewritten (its value stays as she wrote it)');
  // the model's rests stay optional: with rests [solved] the same
  r = run(ctx1, '… با ۴ تا ردیف کافیه. پس جوابم غلط بود', { retract: [Object.assign({}, take.retract[0], { rests: ['solved'] })] }, { log: first.log, prev, run: 't2', at: AT(10), mid: 'm6' });
  ok(!EV.solved(r.F.state).p1 && (r.F.state.rejected || [])[0].rests_by === 'her', 'two-sided: with the model\'s rests [solved] the same reopen (rests by her words)');
  // undo of the take-back closes it again (the fold replays without it)
  const corrEv = r.x.events.find(e => e.kind === 'Correction');
  const undoLog = r.log.concat([EV.event('Undo', { id: 'ev_u1', at: AT(11), src_msg: 'm7', supersedes: corrEv.id, payload: {} })]);
  ok(EV.solved(EV.fold(undoLog, {}).state).p1, 'an Undo of the take-back closes the solved state again');
  // a new value for her answer: rewritten words, reopened too
  r = run(ctx1, 'جوابم غلط بود، ۲۰ تا کافیه', { retract: [R({ span: 'جوابم غلط بود، ۲۰ تا کافیه', target: { kind: 'ans', id: '', msg_id: 'p1m', old_span: '۲۵ تا کاشی لازمه' }, fix_span: '۲۰ تا کافیه', fix_value: '20' })] }, { log: first.log, prev, run: 't2', at: AT(10), mid: 'm6' });
  ok(!EV.solved(r.F.state).p1 && (r.F.state.said || []).length === 1, 'a take-back of her answer with her new words: a said row AND the solved state reopens');
  // look-alike: a said fix of other words never reopens it
  r = run(ctx1, 'منظورم کاشیِ سفید بود', { retract: [R({ span: 'منظورم کاشیِ سفید بود', target: { kind: 'said', id: '', msg_id: 'm9', old_span: 'کاشیِ آبی' }, fix_span: 'کاشیِ سفید', fix_value: '' })] }, { log: first.log, prev, run: 't2', at: AT(10), mid: 'm6' });
  ok(EV.solved(r.F.state).p1 && !(r.F.state.reopened || []).length, 'two-sided: a said fix of other words leaves the solved state as it is');
  ok(!('reopened' in first.F.state), 'two-sided: a fold with no take-back keeps its exact old shape (no reopened key)');
});

/* ================= q3 ================= */
guard('q3', () => {
  const open = { problems: P1, guesses: [{ id: 'g1', text: '۲^n' }], plans: [{ id: 'pl1', text: 'فردا', when: TODAY }] };
  const bare = { retract: [R({ span: 'اشتباه گفتم', target: { kind: 'said', id: '', msg_id: '', old_span: '' }, fix_span: '', fix_value: '' })] };
  let r = run(open, 'اشتباه گفتم', bare);
  ok(!kinds(r.x, 'Correction').length && heldOf(r.x, 'retract').length === 1 && r.x.asks.some(a => a.field === 'retract' && a.kind === 'which'), 'a retract naming neither a target nor a fix is held as uncertain with one «which?» question (inf_25) — was booked and refused by the fold');
  r = run(open, 'اشتباه گفتم', bare, { reply: 'کدوم رو اشتباه گفتی، حدس یا برنامه؟' });
  ok(heldOf(r.x, 'retract').length === 1 && !r.x.asks.length, 'the coach\'s reply already asks: held, no page question');
  const noval = { retract: [R({ span: 'اون عرض رو اصلاح کن', target: { kind: 'datum', id: '', msg_id: '', old_span: '' }, fix_span: '', fix_value: '' })] };
  r = run(open, 'اون عرض رو اصلاح کن', noval);
  ok(heldOf(r.x, 'retract').length === 1, 'a record kind with no id and no fix: held');
  // look-alikes: a target with no fix, a fix with no target, a rejection by rests — not this rule
  const open2 = { problems: P1, data: [{ id: 'dt_w', name: 'عرض', value: '5', unit: '', problem_id: 'p1' }] };
  r = run(open2, 'اون عرض رو اصلاح کن', { retract: [R({ span: 'اون عرض رو اصلاح کن', target: { kind: 'datum', id: 'dt_w', msg_id: '', old_span: '' }, fix_span: '', fix_value: '' })] });
  ok(kinds(r.x, 'Correction').length === 1 && !heldOf(r.x, 'retract').length, 'two-sided: a target with no fix is not this rule (booked; the fold decides)');
  r = run(open2, 'نه، منظورم ۷ بود', { retract: [R({ span: 'نه، منظورم ۷ بود', target: { kind: 'said', id: '', msg_id: '', old_span: '' }, fix_span: '۷', fix_value: '7' })] });
  ok(kinds(r.x, 'Correction').length === 1 && !heldOf(r.x, 'retract').length, 'two-sided: a fix with no target is not this rule');
  r = run(open2, 'اون حرفم رو پس می‌گیرم', { retract: [R({ span: 'اون حرفم رو پس می‌گیرم', target: { kind: 'said', id: '', msg_id: '', old_span: '' }, fix_span: '', fix_value: '', rests: ['guess'] })] });
  ok(!heldOf(r.x, 'retract').length, 'two-sided: a rejection with rests carries its fix (rests) — not held');
});

/* ================= q4 ================= */
guard('q4', () => {
  const k = t => V.unitsIn(t).map(u => u.key + ':' + u.dim).join(' | ');
  ok(k('۹ متر مکعب در ساعته') === 'مترمکعب در ساعت:volume/time', '«۹ متر مکعب در ساعته» is ONE compound unit (pwC1 t32) — got ' + k('۹ متر مکعب در ساعته'));
  ok(['در روز', 'در ماه', 'در ثانیه'].every(w => V.unitsIn('۲ کیلو ' + w).length === 1 && V.unitsIn('۲ کیلو ' + w)[0].dim.indexOf('/') > 0), '«در روز / در ماه / در ثانیه» likewise');
  ok(Math.abs(V.unitRatio('کیلومتر در ساعت', 'متر بر ثانیه') - 1000 / 3600) < 1e-12 && V.unitRatio('متر مکعب در ساعت', 'متر مکعب بر ساعت') === 1, 'the same exact ratio as «بر» (km in an hour = 1000/3600 m per second)');
  ok(V.unitRatio('تومان در ماه', 'تومان در روز') === null, 'two-sided: a month has no exact ratio to days (no convention)');
  ['۶۰ کیلومتر در ساعتِ ۵ رسیدم', '۲ کیلو در روزِ اول', '۱۰ لیتر در ساعتی که', '۹ متر مکعب در ۲ ساعت', '۳ متر در ماهِ آینده', '۵ متر در خانه'].forEach(t => {
    ok(!V.unitsIn(t).some(u => u.dim.indexOf('/') > 0), 'look-alike: «' + t + '» is no rate unit — got ' + k(t));
  });
  ok(k('۹ متر مکعب بر ساعت') === 'مترمکعب بر ساعت:volume/time', 'two-sided: «بر» reads as before');
  // the store: her fix in «در ساعت» of a datum in «بر ساعت» is applied with the exact ratio (was refused: two units)
  const open = { problems: P1, data: [{ id: 'dt_q', name: 'دبی', value: '12', unit: 'متر مکعب بر ساعت', problem_id: 'p1', value_span: '۱۲ متر مکعب بر ساعت' }] };
  const r = run(open, 'نه، ۹ متر مکعب در ساعته', { retract: [R({ span: 'نه، ۹ متر مکعب در ساعته', target: { kind: 'datum', id: 'dt_q', msg_id: '', old_span: '' }, fix_span: '۹ متر مکعب در ساعته', fix_value: '9' })] });
  const d = (r.F.state.data || []).find(x => x.id === 'dt_q') || {}, tr = r.F.trail.find(t => t.kind === 'Correction') || {};
  ok(d.value === '9' && tr.status === 'applied', 'the store applies «۹ متر مکعب در ساعته» to a «بر ساعت» datum (12 ⇒ 9) — got ' + d.value + ' ' + J(tr));
});

/* ================= q5 ================= */
guard('q5', () => {
  const open = { problems: [{ id: 'p1', title: 'a', focused: true }, { id: 'p2', title: 'b', focused: false }], steps: [{ id: 's1', text: 'x', problem_id: 'p1' }] };
  const U = [{ field: 'problem_ref', span: 'این یکی', options: ['p1', 'p2'] }];
  const ex = { steps: [{ step_id: 's1', done: 'yes', span: 'این یکی رو تموم کردم', problem_ref: '' }], stuck: { value: true, span: 'گیر کردم', problem_ref: '' },
    lesson: { span: 'یاد گرفتم اول شکل بکشم', problem_ref: '' }, cause: { kind: 'knot', span: 'نمی‌بینم چرا', problem_ref: '' } };
  let r = run(open, 'این یکی رو تموم کردم ولی گیر کردم؛ یاد گرفتم اول شکل بکشم. نمی‌بینم چرا', ex, { uncertain: U });
  ok(!kinds(r.x, 'Step').length && !kinds(r.x, 'Stuck').length && !kinds(r.x, 'Lesson').length && !kinds(r.x, 'Cause').length, 'while problem_ref is uncertain, the x6 items on the message\'s problem are held (steps, stuck, lesson, cause) — were booked under no problem');
  ok(['steps', 'stuck', 'lesson', 'cause'].every(f => heldOf(r.x, f).length === 1), 'each is on the record as held');
  const own = { steps: [{ step_id: 's1', done: 'yes', span: 'این یکی رو تموم کردم', problem_ref: 'p1' }], stuck: { value: true, span: 'گیر کردم', problem_ref: 'none' } };
  r = run(open, 'این یکی رو تموم کردم ولی گیر کردم', own, { uncertain: U });
  ok(kinds(r.x, 'Step').length === 1 && kinds(r.x, 'Stuck').length === 1, 'two-sided: an item naming its own problem (p1) or «none» is not waiting for the answer');
  r = run(open, 'این یکی رو تموم کردم ولی گیر کردم', { steps: ex.steps, stuck: ex.stuck });
  ok(kinds(r.x, 'Step').length === 1 && kinds(r.x, 'Stuck').length === 1, 'two-sided: with the message\'s problem certain, nothing is held');
});

/* ================= a10 / a2 / a4 (the coordinator's rulings on the reviewer's ambiguities; flags OFF by default) ================= */
const FL = (n, v) => { if (EV.FLAGS) EV.FLAGS[n] = v; };
guard('a10', () => {
  ok(EV.FLAGS && EV.FLAGS.ML2_A10 === false && EV.FLAGS.ML2_A2 === false && EV.FLAGS.ML2_A4 === false, 'the three flags exist and are OFF by default');
  const ctx1 = { problems: P1 };
  const first = run(ctx1, 'پس حجم = a²b/3', { results: [{ span: 'پس حجم = a²b/3', kind: 'final', value: '', problem_ref: 'p1', step: '', calc_id: '' }] }, { mid: 'u4', run: 't4', at: AT(9) });
  const text = '[اصلاحِ پیامِ قبلی] «a²b/3» ⇐ «a²b/6» — متنِ درستِ پیامم: «پس حجم = a²b/6»';
  const ex = { results: [{ span: 'پس حجم = a²b/6', kind: 'final', value: '', problem_ref: 'p1', step: '', calc_id: '' }],
    retract: [R({ span: '«a²b/3» ⇐ «a²b/6»', target: { kind: 'said', id: '', msg_id: 'u4', old_span: 'a²b/3' }, fix_span: 'a²b/6', fix_value: '' })] };
  const go = () => {
    const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: 'u5', text, edit_of: 'u4' }, prev: [{ id: 'u4', text: 'پس حجم = a²b/3' }], reply: '', open: ctx1 };
    const out = E.expand({ context: ctx, expect: Object.assign({ problem_ref: 'p1' }, ex) });
    const x = EV.fromExtract(out, ctx, { at: AT(10), by: 't', run: 't5', log: first.log, G });
    return { x, F: EV.fold(first.log.concat(x.events), {}) };
  };
  FL('ML2_A10', false); let r = go();
  ok(r.x.dropped.some(d => d.field === 'retract' && /final answer/.test(d.reason)) && r.x.asks.some(a => a.field === 'retract'), 'flag OFF: Q4d as before (refused, one closed question)');
  FL('ML2_A10', true); r = go(); FL('ML2_A10', false);
  ok(!r.x.dropped.some(d => d.field === 'retract') && !r.x.asks.length, 'flag ON: an explicit edit of her final answer asks NO «is it right?» question (D_s38 t5)');
  const fins = (r.F.state.results || []).filter(x => x.kind === 'final');
  ok(fins.length === 2 && fins.filter(x => x.retracted).length === 1 && (fins.find(x => !x.retracted) || {}).span === 'پس حجم = a²b/6', 'the old answer is taken back, the new answer is booked as usual');
  ok(EV.solved(r.F.state).p1 && (r.F.state.reopened || []).length === 1, 'solved = the new answer (the take-back reopened the old one)');
  // look-alike: the same said fix in chat (no edit marker) stays refused with the flag on
  FL('ML2_A10', true);
  const out2 = E.expand({ context: { today: { iso: TODAY }, msg: { id: 'u5', text }, prev: [{ id: 'u4', text: 'پس حجم = a²b/3' }], open: ctx1 }, expect: Object.assign({ problem_ref: 'p1' }, ex) });
  const x2 = EV.fromExtract(out2, { today: { iso: TODAY }, msg: { id: 'u5', text }, prev: [{ id: 'u4', text: 'پس حجم = a²b/3' }], reply: '', open: ctx1 }, { at: AT(10), run: 't5', log: first.log, G });
  FL('ML2_A10', false);
  ok(x2.dropped.some(d => /final answer/.test(d.reason)), 'two-sided: a take-back in chat (no edit) keeps Q4d\'s refusal even with the flag on');
});
guard('a2', () => {
  const open = { problems: P1, goal: { text: 'حلِ مسئلهٔ ۴ از آزمونِ پارسال' } };
  const msg = 'هدفِ این جلسه دیگه حلِ مسئلهٔ ۴ نیست، می‌خوام مسئلهٔ ۵ رو کار کنیم.';
  const g = { goal_update: { text: 'حلِ مسئلهٔ ۵ از آزمونِ پارسال', span: 'هدفِ این جلسه دیگه حلِ مسئلهٔ ۴ نیست، می‌خوام مسئلهٔ ۵ رو کار کنیم' } };
  FL('ML2_A2', false); let r = run(open, msg, g);
  ok(kinds(r.x, 'GoalUpdate').length === 1, 'flag OFF: the go13 reading as before (the open goal\'s words kept)');
  FL('ML2_A2', true); r = run(open, msg, g);
  ok(!kinds(r.x, 'GoalUpdate').length && r.x.dropped.some(d => d.field === 'goal_update' && /A2/.test(d.reason)), 'flag ON: a number naming WHICH problem is no parameter — «از آزمونِ پارسال» is not carried to problem 5 (go16)');
  r = run(open, msg, { goal_update: { text: 'مسئلهٔ ۵ رو کار کنیم', span: g.goal_update.span } });
  ok(kinds(r.x, 'GoalUpdate').length === 1, 'flag ON: her own words for the new goal are booked');
  const open8 = { problems: P1, goal: { text: 'رتبهٔ زیرِ ۱۰۰ در کنکورِ ارشد' } };
  r = run(open8, 'رتبهٔ هدفم رو می‌کنم زیرِ ۵۰۰، زیرِ ۱۰۰ واقع‌بینانه نیست.', { goal_update: { text: 'رتبهٔ زیرِ ۵۰۰ در کنکورِ ارشد', span: 'رتبهٔ هدفم رو می‌کنم زیرِ ۵۰۰' } });
  FL('ML2_A2', false);
  ok(kinds(r.x, 'GoalUpdate').length === 1, 'two-sided (flag ON): a threshold (rank under 500) stays a go13 parameter (go08 as ruled)');
});
guard('a4', () => {
  const G7 = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const WDN = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه', 'شنبه'];
  const base = G7(TODAY, -3), wd = WDN[new Date(base + 'T12:00:00Z').getUTCDay()];   // the edited message was written three days ago
  const open = { problems: P1, plans: [{ id: 'pl1', text: 'با مدیر حرف می‌زنم', when: G7(base, 2) }] };
  const text = '[اصلاحِ پیامِ قبلی] «x» ⇐ «' + wd + ' با مدیر حرف می‌زنم»';
  const ex = (iso) => ({ retract: [R({ span: '«x» ⇐ «' + wd + ' با مدیر حرف می‌زنم»', target: { kind: 'plan', id: 'pl1', msg_id: '', old_span: '' }, fix_span: wd, fix_value: '', when: { span: wd, hour: '', iso } })] });
  const go = (iso, at) => {
    const ctx = { today: { iso: TODAY, jalali: '', weekday: '' }, msg: { id: 'u5', text, edit_of: 'u4' }, prev: [Object.assign({ id: 'u4', text: 'x' }, at ? { at: base + 'T09:00:00Z' } : {})], reply: '', open };
    const out = E.expand({ context: ctx, expect: Object.assign({ problem_ref: 'p1' }, ex(iso)) });
    return EV.fromExtract(out, ctx, { at: AT(10), by: 't', run: 't5', log: EV.fromOpen(open, { at: AT(8), run: 'open' }), G });
  };
  FL('ML2_A4', true); let x = go(base, true); FL('ML2_A4', false);
  ok(!kinds(x, 'Correction').length && x.asks.filter(a => a.field === 'retract').length === 1 && x.asks[0].kind === 'which' && x.asks[0].options.indexOf(base) >= 0 && x.asks[0].options.indexOf(G7(base, 7)) >= 0,
    'flag ON: a weekday said on that same weekday (inside an edit, counted from the edited message\'s day) ⇒ nothing booked, ONE «which?» question (dB1 t005) — ' + J(x.asks));
  const wd2 = WDN[new Date(G7(base, 2) + 'T12:00:00Z').getUTCDay()];
  const text2 = '[اصلاحِ پیامِ قبلی] «x» ⇐ «' + wd2 + ' با مدیر حرف می‌زنم»';
  FL('ML2_A4', true);
  const ctx2 = { today: { iso: TODAY }, msg: { id: 'u5', text: text2, edit_of: 'u4' }, prev: [{ id: 'u4', text: 'x', at: base + 'T09:00:00Z' }], reply: '', open };
  const o2 = E.expand({ context: ctx2, expect: { problem_ref: 'p1', retract: [R({ span: '«x» ⇐ «' + wd2 + ' با مدیر حرف می‌زنم»', target: { kind: 'plan', id: 'pl1', msg_id: '', old_span: '' }, fix_span: wd2, fix_value: '', when: { span: wd2, hour: '', iso: G7(base, 2) } })] } });
  const x2 = EV.fromExtract(o2, ctx2, { at: AT(10), run: 't5', log: EV.fromOpen(open, { at: AT(8), run: 'open' }), G });
  const o3 = E.expand({ context: ctx2, expect: { problem_ref: 'p1', retract: [R({ span: '«x» ⇐ «' + wd2 + ' با مدیر حرف می‌زنم»', target: { kind: 'plan', id: 'pl1', msg_id: '', old_span: '' }, fix_span: wd2, fix_value: '', when: { span: wd2, hour: '', iso: G7(base, 9) } })] } });
  const x3 = EV.fromExtract(o3, ctx2, { at: AT(10), run: 't5', log: EV.fromOpen(open, { at: AT(8), run: 'open' }), G });
  FL('ML2_A4', false);
  ok(x2.dropped.every(d => d.field !== 'retract') && !x2.asks.length, 'flag ON: another weekday resolves against the EDITED message\'s day (' + G7(base, 2) + ') — booked, no question');
  ok(x3.dropped.some(d => d.field === 'retract'), 'flag ON: that weekday read from today instead is refused (' + G7(base, 9) + ')');
  x = go(base, true);
  ok(!x.asks.some(a => a.kind === 'which'), 'two-sided: flag OFF — no A4 question (the calendar as before)');
});

/* ================= q51 ================= */
guard('q51', () => {
  const Q = require(path.join(SRC, 'a51_ask.js'));
  ok(Object.keys(EV.VALUE_TYPED).every(k => (Q.optionsOf(k) || []).indexOf('value') >= 0), 'every kind the verifier types admits a value in APP.Q51\'s own closed options');
  ok(['settle', 'goal', 'done', 'recheck'].every(k => (Q.optionsOf(k) || []).indexOf('value') < 0 && !(k in EV.VALUE_TYPED)), 'two-sided: kinds without a value option are not typed');
});

for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(8) + String(s.pass).padStart(5) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.join('\n')); process.exitCode = 1; } else console.log('NO ERRORS');
