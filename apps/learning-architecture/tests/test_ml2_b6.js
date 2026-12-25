// ml2-b6 (docs/tours/polya-batch1/runners/ML2B6.md — the root causes of the ML2FC run 2, reports/ml2fc/run2.md): red-first tests from the
// RECORDED live turns of run 2 (docs/tours/polya-batch1/kit/ml2fc/run2/<sid>/ml2rec) and of run 1 (…/run), replayed by tests/ml2_fc_replay.js
// through the shadow's own SH.context + SH.step, plus look-alikes. Plain node, no browser, no model. Every rule sits behind its own flag
// (APP.Q31 / EV49.FLAGS), OFF by default; each flag-ON check FAILS on ml2fc-run2 9d303629 (LLA_SRC=<that checkout's src> shows it) and every
// rule is checked two-sided (flag OFF ⇒ exactly the b5 behaviour). Sections:
//   fcask2  «the coach already asks» = the same question (V50.asksSame): pwC2 t12 / tD2 t10 ask; oA1 t2, dB3 t6, pwC2 t4 / t14, tD2 t9 do not
//   fcread2 a held percent beside her forecasts is ONE two-readings question when the coach does not ask (s20 t2, s32 t1; run 1 and run 2)
//   fcheld  a held forecast keeps her sentence (s31 t3 ⇒ t4 claim + due); p only from the model's fix_value (s32 t2); the held percent that
//           IS her p leaves the claim (oA1 t3, s20 t3)
//   fctol2  her own tolerance in her verdict words is her ruling (pwC2 t5, t16); a number that fits no tolerance reading is refused as before
//   fcone   one sentence, one confidence, a count ⇒ ONE forecast (s01 t4); a listed part of it reported is a part (s01 t7, V50.partNamed)
//   fcmiss  an open forecast's outcome no item reads is held with ONE hit / miss question (dB2 t8, both runs); a share word is no outcome
//   fcdue2  a52 applyFC writes no «unresolved» due (tD2 t5)
//   prompt  the extractor's boundary lines of b6 only with their flags
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const path = require('path'), fs = require('fs');
const R = require('./ml2_fc_replay.js');
let pass = 0; const fails = [], sect = {}; let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(c, what) { if (c) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
function guard(name, fn) { section(name); try { fn(); } catch (e) { ok(false, 'threw: ' + (e && e.stack || e)); } }
const J = x => JSON.stringify(x);
const B5 = ['ML2_A11', 'ML2_A13', 'ML2_FCKEEP', 'ML2_FCDUE', 'ML2_FCSURE', 'ML2_FCCAL', 'ML2_FCASK', 'ML2_FCTOL', 'ML2_FCOMIT', 'ML2_FCEV'];
const B6 = ['ML2_FCASK2', 'ML2_FCREAD2', 'ML2_FCHELD', 'ML2_FCTOL2', 'ML2_FCONE', 'ML2_FCMISS', 'ML2_FCDUE2'];
const K2 = path.join(R.KIT0, '..', 'run2');
const rep = (sid, extra, kit, opts) => R.replay(sid, B5.concat(extra || []), kit || K2, opts);
const T = (res, t) => res.turns.find(x => x.t === t) || {};
const fcq = (res, re) => res.fc.find(f => re.test(String(f.q))) || {};
const V = R.load([]).APP.V50, EV = R.load([]).APP.EV49;

guard('fcask2', () => {
  const on = rep('pwC2', ['ML2_FCASK2']), off = rep('pwC2');
  ok(T(on, 12).ask && T(on, 12).ask.kind === 'which' && T(on, 12).ask.span === '۵۴۳ شد.', 'pwC2 t12: the coach asks «why 3 events?» — another question ⇒ ONE hit / miss card «۵۴۳ شد.» :: ' + J(T(on, 12).ask));
  ok(!T(off, 12).ask && (T(off, 12).skip || []).some(x => /FCASK/.test(x)), 'flag off: suppressed by any question mark (the recorded defect)');
  ok(!T(on, 4).ask && !T(on, 14).ask, 'pwC2 t4 (the coach quotes 74.6) and t14 (the coach quotes «رد»): the coach asks the same — no page question :: ' + J([T(on, 4).ask, T(on, 14).ask]));
  const d = rep('tD2', ['ML2_FCASK2']); ok(T(d, 10).ask && T(d, 10).ask.span === '۴۳ میلیون شد', 'tD2 t10: the coach asks about the loan ⇒ ONE card «۴۳ میلیون شد» :: ' + J(T(d, 10).ask));
  ok(!T(d, 9).ask, 'tD2 t9: the coach quotes «نشد» of her words — the same question, no card');
  ok(!T(rep('tD2'), 10).ask, 'flag off: tD2 t10 asks nothing (the recorded defect)');
  ok(!T(rep('oA1', ['ML2_FCASK2']), 2).ask && !T(rep('dB3', ['ML2_FCASK2']), 6).ask, 'oA1 t2 (the coach quotes «۶۰ درصد») and dB3 t6 (the coach quotes «انگار»): no page question');
  /* the helper alone */
  ok(V.asksSame('پس n ≥ ۵۴۳. فقط فرضت را وارسی کن: چرا «۳ رخداد»؟', '۵۴۳ شد.') === false, 'asksSame: her number in a statement before another question is not the same question');
  ok(V.asksSame('۷۴٫۶ برای تو یعنی آن پیش‌بینی شد یا نشد؟', 'پس ۷۴٫۶ درصد شد.') === true, 'asksSame: her number inside the question');
  ok(V.asksSame('خوب است. «تقریباً» یعنی چند درصد؟', 'تقریباً مطمئنم') === true && V.asksSame('خوب است. «تقریباً» یعنی چند درصد', 'تقریباً مطمئنم') === false, 'asksSame: a quote of her words inside the question; no question mark ⇒ false');
  ok(V.asksSame('«شد» را دیدم. فردا چه می‌کنی؟', 'نشد') === false, 'asksSame: a quote is a whole word of hers («شد» is not «نشد»)');
  ok(V.asksSame('آن «هزینهٔ اسباب‌کشی» به کجا رسید؟', '۴۳ شد', 'هزینهٔ اسباب‌کشی حدودِ ۴۰ میلیون') === true, 'asksSame: a quote of the named forecast\'s words');
});

guard('fcread2', () => {
  [['run2', K2], ['run', R.KIT0]].forEach(([nm, kit]) => {
    const s20 = rep('s20', ['ML2_FCREAD2'], kit), s32 = rep('s32', ['ML2_FCREAD2'], kit);
    ok(T(s20, 2).ask && T(s20, 2).ask.kind === 'fcast_p' && /^۶۰ درصد/.test(T(s20, 2).ask.span), nm + ' s20 t2: the held «۶۰ درصد …» asks the two readings :: ' + J(T(s20, 2).ask));
    ok(T(s32, 1).ask && T(s32, 1).ask.kind === 'fcast_p' && /۳۰ درصد/.test(T(s32, 1).ask.span), nm + ' s32 t1: the held «و ۳۰ درصد …» asks the two readings :: ' + J(T(s32, 1).ask));
    ok(!T(rep('s20', [], kit), 2).ask && !T(rep('s32', [], kit), 1).ask, nm + ': flag off ⇒ the quiet hold only (the recorded defect)');
  });
  const oa = rep('oA1', ['ML2_FCREAD2', 'ML2_FCASK2']); ok(!T(oa, 2).ask, 'oA1 t2: the coach asks the two readings itself — no page question');
  /* every other FCOMIT hold of the 24 recorded runs asks only where the coach does not ask */
  const asks = [];
  [['run2', K2], ['run', R.KIT0]].forEach(([nm, kit]) => R.SIDS.forEach(sid => rep(sid, ['ML2_FCREAD2'], kit).turns.forEach(t => { if (t.ask && t.ask.kind === 'fcast_p') asks.push(nm + ' ' + sid + ' t' + t.t); })));
  ok(J(asks.sort()) === J(['run s20 t2', 'run s32 t1', 'run2 s20 t2', 'run2 s32 t1']), 'the two-readings card appears exactly on s20 t2 / s32 t1 of both runs :: ' + J(asks));
});

guard('fcheld', () => {
  const on = rep('s31', ['ML2_FCHELD']), off = rep('s31');
  const r = on.fc.find(f => f.id === 't4#fch1') || {};
  ok(r.q === 'تقریباً مطمئنم تا عصرِ شنبه اثباتِ کامل رو می‌نویسم' && r.p === 65 && r.due === '2027-01-02', 's31 t4: the completed row is her forecast sentence, p 65, due Saturday 2027-01-02 :: ' + J(r));
  const r0 = off.fc.find(f => f.id === 't4#fch1') || {}; ok(r0.q === 'تقریباً مطمئنم' && !r0.due, 'flag off: the row named «تقریباً مطمئنم», no due (the recorded defect) :: ' + J(r0));
  const s32 = rep('s32', ['ML2_FCHELD']); ok(!(T(s32, 2).ev || []).length && (T(s32, 2).skip || []).some(x => /FCHELD: her fix .* gives no confidence/.test(x)) && !T(s32, 2).ask, 's32 t2 «I mean the share … how sure? I don\'t know»: nothing booked, the hold stays, no question :: ' + J([T(s32, 2).ev, T(s32, 2).skip]));
  ok((T(rep('s32'), 2).ev || []).some(e => /^Forecast:t2#fch1:30/.test(e)), 'flag off: the share booked as «اطمینان ۳۰٪» (the recorded defect)');
  const oa = rep('oA1', ['ML2_FCHELD']), s20 = rep('s20', ['ML2_FCHELD']);
  ok(fcq(oa, /ظرفیتِ استخدامشون/).q === 'تا آخرِ ماه ظرفیتِ استخدامشون پر میشه' && fcq(oa, /ظرفیتِ استخدامشون/).p === 60, 'oA1 t3: the claim without the 60 percent she ruled her confidence :: ' + J(fcq(oa, /ظرفیت/)));
  ok(fcq(s20, /آزمایشگاهِ/).q === 'تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه', 's20 t3: the claim without the 60 percent :: ' + J(fcq(s20, /آزمایشگاه/)));
  const td = rep('tD2', ['ML2_FCHELD']), td0 = rep('tD2');
  ok(J(td.fc) === J(td0.fc), 'tD2 t3 (the held span is her whole sentence, no percent in it): the store is the same as without the flag');
  ok(fcq(rep('oA1'), /ظرفیتِ استخدامشون/).q === '۶۰ درصد تا آخرِ ماه ظرفیتِ استخدامشون پر میشه', 'flag off: oA1 j3 keeps the ambiguous «۶۰ درصد» (the recorded S3)');
});

guard('fctol2', () => {
  const on = rep('pwC2', ['ML2_FCTOL2']), off = rep('pwC2');
  ok((T(on, 5).ev || []).includes('Verdict:t2#fc1:hit') && !T(on, 5).ask, 'pwC2 t5 «hit. for me up to 2 percentage points means right»: booked hit, no question :: ' + J([T(on, 5).ev, T(on, 5).ask, T(on, 5).skip]));
  ok((T(on, 16).ev || []).includes('Verdict:t11#fc1:hit') && !T(on, 16).ask, 'pwC2 t16 «543 means hit for me, up to 10 percent»: booked hit (10 percent of 500 = 50 ≥ 43) :: ' + J([T(on, 16).ev, T(on, 16).skip]));
  ok(T(off, 5).ask && T(off, 5).ask.kind === 'recheck' && T(off, 16).ask && T(off, 16).ask.kind === 'recheck', 'flag off: both refused with «could not judge» (the recorded defect)');
  const fn = [500], tr = (span, on1, out, prev) => EV.tolReading(V, span, on1, fn, out, prev || '');
  ok(tr('۵۳ تا شد', [53], 'hit', '') === null, 'look-alike f29_193 «53 came» (no tolerance): no reading ⇒ refused as before');
  ok(tr('۴۸ تا شد', [48], 'hit', 'سه تا ۳ مونده') === null, 'look-alike: a number of her message before is never her tolerance (t comes from her verdict words only, t < |o|)');
  ok(tr('۵۴۳ شد، تا ۱۰ فرق یعنی درست', [543, 10], 'hit', '') === null, 'look-alike: an absolute tolerance 10 does not cover 43 — the model\'s hit fits no reading ⇒ refused');
  ok(!!tr('۵۴۳ شد، تا ۱۰ فرق', [543, 10], 'miss', ''), '… and the miss under that tolerance is her ruling');
  ok(!!tr('شد، تا ۵۰ تا فرق', [50], 'hit', 'نتیجه: ۵۴۳'), 'her outcome in her message right before, her tolerance in this one');
  const p = rep('pwC2', ['ML2_FCTOL2']); ok(p.fc.every(f => f.outcome === 'hit'), 'pwC2 with FCTOL2: g1, g3, g2 all hit = hand count :: ' + J(p.fc.map(f => [f.id, f.outcome])));
});

guard('fcone', () => {
  const on = rep('s01', ['ML2_FCONE']), off = rep('s01');
  ok((T(on, 4).ev || []).length === 1 && /^Forecast:t4#fc1:60$/.test(T(on, 4).ev[0]) && /هر دو کار/.test(fcq(on, /هر دو کار/).q || ''), 's01 t4: ONE forecast, her sentence with «هر دو» :: ' + J([T(on, 4).ev, on.fc.map(f => f.q)]));
  ok((T(off, 4).ev || []).length === 2, 'flag off: two rows (the recorded defect)');
  const r1 = rep('s01', ['ML2_FCONE'], R.KIT0), r10 = rep('s01', [], R.KIT0); ok(J(r1.fc) === J(r10.fc), 'run 1 s01 (the model gave one item): unchanged');
  const d = rep('dB2', ['ML2_FCONE']); ok((T(d, 2).ev || []).length === 2, 'dB2 t2: two forecasts with two confidences stay two');
  /* the merged forecast: a listed part reported before its due is a part (A11) — the recorded verdict of the split row, remapped */
  const rm = rep('s01', ['ML2_FCONE'], K2, { remap: true });
  ok(!(T(rm, 7).ev || []).length && (T(rm, 7).skip || []).some(x => /A11: .* is a part of/.test(x)) && !T(rm, 7).ask, 's01 t7 «the pre-approval came» of «both tasks»: held as a part, no settle, the coach asks ⇒ no card :: ' + J([T(rm, 7).ev, T(rm, 7).skip, T(rm, 7).remap]));
  const ft = 'و هر دو کار رو تا جمعه انجام میدم: ودیعه رو از صاحب‌خونه پس بگیرم، و پیش‌تأییدِ وام رو بگیرم';
  ok(V.partNamed('پیش‌تأییدِ وام اومد', ft).length === 1 && !V.partNamed('هر دو کار رو انجام دادم', ft).length && !V.partNamed('ودیعه رو گرفتم و پیش‌تأیید هم اومد', ft).length, 'partNamed: one listed part ⇒ a part; the whole or every part ⇒ none');
  ok(!V.partNamed('پیش‌تأیید اومد', 'پیش‌تأییدِ وام تا جمعه میاد').length, 'partNamed: a forecast with no count and no list ⇒ none');
  /* a look-alike output: two items share one confidence but the sentence names no count ⇒ two forecasts */
  const M = R.load(B5.concat(['ML2_FCONE'])); M.clock.today = '2026-12-29';
  const ctx = { today: { iso: '2026-12-29' }, msg: { id: 'u1', text: 'ودیعه رو پس می‌گیرم و وام رو هم می‌گیرم، ۶۰ درصد.' }, prev: [], reply: '', open: {} };
  const mk = sp => ({ span: sp, p: 60, p_span: '۶۰ درصد', due: { span: '', hour: '', iso: '' }, outcome: { span: '', verdict: '' }, problem_ref: 'none' });
  const x = M.EV.fromExtract({ msg_id: 'u1', fcast: [mk('ودیعه رو پس می‌گیرم'), mk('وام رو هم می‌گیرم')] }, ctx, { at: 'x', run: 'r1', G: M.APP.AGE });
  ok(x.events.filter(e => e.kind === 'Forecast').length === 2, 'look-alike: one confidence, no count in her sentence ⇒ two forecasts :: ' + J(x.skipped));
});

guard('fcmiss', () => {
  [['run2', K2, 8], ['run', R.KIT0, 8]].forEach(([nm, kit, t]) => {
    const on = rep('dB2', ['ML2_FCMISS'], kit), off = rep('dB2', [], kit);
    ok(T(on, t).ask && T(on, t).ask.kind === 'which' && T(on, t).ask.span === 'رایتینگ ۶' && !(T(on, t).ev || []).some(e => /t2#fc2/.test(e)), nm + ' dB2 t8: «رایتینگ ۶» of «حدودِ ۶٫۵» held, ONE hit / miss card, nothing settled :: ' + J([T(on, t).ask, T(on, t).ev]));
    ok(!T(off, t).ask, nm + ': flag off ⇒ nothing (the recorded omission)');
  });
  ok(!T(rep('s32', ['ML2_FCMISS']), 5).ask, 's32 t5 «half of their orders are exports» (a share word, no numeral) is no outcome of «about 50 orders»');
  const fired = [];
  [['run2', K2], ['run', R.KIT0]].forEach(([nm, kit]) => R.SIDS.forEach(sid => rep(sid, ['ML2_FCMISS'], kit).turns.forEach(t => { if ((t.skip || []).some(x => /FCMISS/.test(x))) fired.push(nm + ' ' + sid + ' t' + t.t + (t.ask ? ' ask' : ' quiet')); })));
  ok(J(fired.sort()) === J(['run dB2 t8 ask', 'run oA1 t8 quiet', 'run2 dB2 t8 ask']), 'FCMISS fires only on dB2 t8 (both runs) and run-1 oA1 t8 (j2 «۲۵ درصد» omitted by the model; the coach asks the same ⇒ quiet) :: ' + J(fired));
});

guard('fcdue2', () => {
  const FL = B5.concat(['ML2_SHADOW', 'ML2_FC']);
  const run = extra => { const C = R.replay('tD2', FL.concat(extra), K2, { ctxAt: 6 }), A = C.M.APP, db = {};
    A.S = { get: id => db[id] ? JSON.parse(J(db[id])) : null, put: r => { db[r.id] = JSON.parse(J(r)); }, all: () => Object.values(db) };
    const bx = C.M.SH.S.tD2, w = C.M.SH.applyFC({ id: 'tD2', msgs: [] }, bx); return Object.values(db).find(r => /ودیعه/.test(r.q)) || {}; };
  const on = run(['ML2_FCDUE2']), off = run([]);
  ok(on.due === '' && on.p === 50, 'tD2 t5: the row «… تا روزِ تحویل …» has no due (no «Invalid Date») :: ' + J(on));
  ok(off.due === 'unresolved', 'flag off: the model\'s «unresolved» written as the due (the recorded defect) :: ' + J(off.due));
});

guard('prompt', () => {
  const p0 = R.load(B5).X.prompt({ today: { iso: '2026-12-29' }, msg: { id: 'u1', text: 'x' }, open: {} }).system;
  const p1 = R.load(B5.concat(['ML2_FCHELD', 'ML2_FCONE', 'ML2_FCMISS'])).X.prompt({ today: { iso: '2026-12-29' }, msg: { id: 'u1', text: 'x' }, open: {} }).system;
  ok(!/never one item per part/.test(p0) && !/fix_value is her confidence only/.test(p0) && !/never leave one out\.$/m.test(p0.split('\n').filter(l => /whose result her message gives/.test(l)).join('\n') || ''), 'flags off: no b6 boundary line');
  ok(/never one item per part/.test(p1) && /fix_value is her confidence only/.test(p1) && /whose result her message gives/.test(p1), 'flags on: the three b6 boundary lines');
});

Object.keys(sect).forEach(k => console.log(k.padEnd(9) + String(sect[k].pass).padStart(4) + ' passed' + (sect[k].fail ? '  ' + sect[k].fail + ' FAILED' : '')));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:'); fails.forEach(f => console.log(f)); process.exit(1); }
console.log('NO ERRORS');
