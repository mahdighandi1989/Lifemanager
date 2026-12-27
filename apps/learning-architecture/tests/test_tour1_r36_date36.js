// تورِ پولیا، دستهٔ ۱، دورِ ۳۶ — اصلاح‌گرِ «date36» (خانوادهٔ «خوانندهٔ روز/برنامه، و برنامهٔ تکرارشونده»؛ نقشهٔ راه §10.2).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۵ از fixtureهای یخ‌زدهٔ tests/fixtures/r35_tour (ساختهٔ r35_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز، و یک شبیه که باید کار کند. هر پرچمِ قرنطینه دوسویه:
//  پرچم روشن ⇒ رفتارِ پیشین برمی‌گردد (وارسیِ نام‌برده شکست می‌خورد). هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture؛ روزها از APP.today()).
//  ONLY=B_nB1,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r35_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto, q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* سطرهای صفحه پس از آخرین پیامِ او که با re می‌خواند */
  const MS = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur();
    return { msgs: (s.msgs || []).map(m => ({ role: m.role, text: String(m.text || '') })), plans: (s.plans || []).map(q => ({ id: q.id, text: q.text, when: q.when || '', done: !!q.done, state: q.state || '' })),
      pends: (APP.PR.datePends(s) || []).map(P => ({ state: P.state, items: (P.items || []).map(i => ({ what: i.what, date: i.date, fq: i.fq || '', g: !!i.gone31 })) })), done33: s._done33 || null }; });
  const after = (o, re) => { let k = -1; o.msgs.forEach((m, i) => { if (m.role === 'user' && re.test(m.text)) k = i; }); return k < 0 ? [] : o.msgs.slice(k + 1).filter(m => m.role === 'sys').map(m => m.text); };

  // ===== B35·D2 — B nB1 p11 «آره. برای قفسه‌ها … سفارش رو تا ۱۴۰۵/۹/۱۵ می‌دم …» به «نصبِ سرامیک افتاد برای شنبه — شنبه ۳۰ آبان — درست است؟» =====
  await rp('B_nB1', 11, async (R) => { const o = await MS(R), L = after(o, /^آره\. برای قفسه/);
    chk(L.some(x => /^✓ به گفتهٔ خودت ثبت شد/.test(x) && /نصبِ سرامیک افتاد برای شنبه/.test(x)), 'B35·D2 (nB1 p11): «آره.» books the installation date the page asked right before (the verdict ledger of p9 was not the previous turn\'s question) :: ' + JSON.stringify(L));
    chk(!L.some(x => /جوابِ کدام پرسش بود؟/.test(x)) && !L.some(x => /بی‌جواب ماند/.test(x) && /نصبِ سرامیک/.test(x)), 'B35·D2: no «کدام؟» and no «بی‌جواب ماند» for the installation :: ' + JSON.stringify(L));
    chk(L.some(x => /سفارش رو تا ۱۴۰۵\/۹\/۱۵ می‌دم/.test(x) && /درست است؟/.test(x)), 'B35·D2 look-alike: the other dated plan of the same message still gets its own date question :: ' + JSON.stringify(L)); });
  await rp('B_nB1', 10, async (R) => { const v = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), U = (s.msgs || []).filter(m => m.role === 'user'), t = U[U.length - 1].text; return APP.ARB.pending(s, t).map(q => [q.kind, q.last]); });
    chk(v.some(x => x[0] === 'prior' && x[1] === true), 'B35·D2 look-alike: one message earlier (p10, the ledger built at p9) the verdict ledger IS the previous turn\'s question :: ' + JSON.stringify(v)); }, 'B_nB1_prior_last');
  await rp('B_nB1', 11, async (R) => { const o = await MS(R), L = after(o, /^آره\. برای قفسه/);
    chk(L.some(x => /جوابِ کدام پرسش بود؟/.test(x)), 'DT36_PRL on: the old «turns ≤ 1» comes back (the «کدام؟» line) :: ' + JSON.stringify(L)); }, 'B_nB1_DT36_PRL', ['DT36_PRL']);

  // ===== B33·D21 — B oB1 p26 «اون رو فعلاً ثبت نکن، بعداً میام سراغش …» (دربارهٔ شیراز) ⇏ بستنِ پرسشِ تاریخِ آزمونِ شام =====
  const dinner = (o) => o.pends.filter(P => P.state === 'waiting' || P.state === 'open').some(P => P.items.some(i => /شام رو همون ساعت ۱۰/.test(i.what)));
  await rp('B_oB1', 28, async (R) => { const o = await MS(R), L = after(o, /^اون رو فعلاً ثبت نکن/);
    chk(!L.some(x => /^باشد — تاریخی ثبت نشد/.test(x)), 'B33·D21 (oB1 p26): «اون رو فعلاً ثبت نکن» (about the Shiraz offer) does not close the dinner-test date question :: ' + JSON.stringify(L));
    chk(dinner(o), 'B33·D21: the dinner-test date question stays open (in «امروز» as a question) :: ' + JSON.stringify(o.pends));
    /* شبیه: واژهٔ خودِ سطرِ صفحه («تاریخ نه») همان پرسشِ بی‌جواب‌مانده را کنار می‌گذارد */
    const v = await R.page.evaluate(() => { const s = APP.ASSIST.cur(); s.msgs.push({ role: 'user', text: 'تاریخ نه.', at: new Date(Date.now() + 60000).toISOString() }); APP.PR.dateAnswer(s);
      return { sys: (s.msgs || []).slice(-3).map(m => m.role + ': ' + m.text), p: (APP.PR.datePends(s) || []).map(P => (P.items || []).map(i => i.what).join(' ; ')) }; });
    chk(v.sys.some(x => /باشد — تاریخی ثبت نشد/.test(x)) && !v.p.some(x => /شام رو همون ساعت ۱۰/.test(x)), 'B33·D21 look-alike: «تاریخ نه.» (the page line\'s own words) still removes the unanswered date question :: ' + JSON.stringify(v)); });
  await rp('B_oB1', 28, async (R) => { const o = await MS(R), L = after(o, /^اون رو فعلاً ثبت نکن/);
    chk(L.some(x => /^باشد — تاریخی ثبت نشد/.test(x)), 'DT36_NOR on: the old «ثبت نکن» close comes back :: ' + JSON.stringify(L)); }, 'B_oB1_DT36_NOR', ['DT36_NOR']);

  // ===== C35-9 — C aC3 p42 «ماهِ پیش رفتم بانک.» ⇒ 📜 فقط؛ نه «همان «شنبه می‌رم بانک» بود؟ انجام شد؟» =====
  await rp('C_aC3', 91, async (R) => { const o = await MS(R), L = after(o, /^ماهِ پیش رفتم بانک/);
    chk(L.some(x => /^📜 کارِ گذشته — ماهِ پیش/.test(x)), 'C35-9 look-alike (aC3 p42): the past report is filed in 📜 :: ' + JSON.stringify(L));
    chk(!L.some(x => /همان «شنبه می‌رم بانک» بود؟/.test(x)), 'C35-9 (aC3 p42): no «… همان «شنبه می‌رم بانک» بود؟ انجام شد؟» beside «چیزی پرسیده نمی‌شود» — the model saw pl4 by id and did not close it, and the page\'s own «روزش گذشت» ask for it was many messages ago :: ' + JSON.stringify(L));
    chk(o.plans.some(q => q.id === 'pl4' && !q.done), 'C35-9: «شنبه می‌رم بانک» stays open :: ' + JSON.stringify(o.plans.filter(q => q.id === 'pl4')));
    /* شبیه (زمان از رکورد): کاری گذشته که آخرین روزِ ممکنش پیش از روزِ خودِ نامزد است همان نیست؛ روزِ برابر یا پس‌تر نامزد می‌ماند */
    const v = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), td = APP.today(); return { after: APP.PR.afterPast36(s, { r: { date: APP.addDays(td, 3) } }, APP.addDays(td, -2)), same: APP.PR.afterPast36(s, { r: { date: APP.addDays(td, -2) } }, APP.addDays(td, -2)), before: APP.PR.afterPast36(s, { r: { date: APP.addDays(td, -9) } }, APP.addDays(td, -2)) }; });
    chk(v.after === true && v.same === false && v.before === false, 'C35-9 look-alike: a candidate dated after the report\'s last possible day is not this report; on/before it still is :: ' + JSON.stringify(v)); });
  await rp('C_aC3', 91, async (R) => { const o = await MS(R), L = after(o, /^ماهِ پیش رفتم بانک/);
    chk(L.some(x => /همان «شنبه می‌رم بانک» بود؟/.test(x)), 'DT36_SEEN on: the old «any earlier gone31 row» exception comes back (the ask returns) :: ' + JSON.stringify(L)); }, 'C_aC3_DT36_SEEN', ['DT36_SEEN']);

  // ===== C35-5 — C s22 p25 ✏️ «۵ آبان ⇐ ۲۵ مهر» روی برنامه‌ای که روزش گذشته بود (ردیفِ gone31) ⇒ «این روز (۲۵ مهر …) گذشته — کدام روز؟» =====
  await rp('C_s22', 170, async (R) => { const o = await MS(R), L = after(o, /^\[اصلاحِ پیامِ قبلی\] «۵ آبان» ⇐ «۲۵ مهر»/);
    chk(L.some(x => /۲۵ مهر دوباره می‌سنجمش/.test(x) && /این روز \(۲۵ مهر/.test(x) && /گذشته — کدام روز؟/.test(x)), 'C35-5 (s22 p25): the ✏️ to a past day asks «این روز (۲۵ مهر) گذشته — کدام روز؟» :: ' + JSON.stringify(L));
    chk(!o.pends.some(P => P.items.some(i => /^۵ آبان دوباره/.test(i.what))), 'C35-5: the old «۵ آبان …» row is replaced, not left beside the new ask :: ' + JSON.stringify(o.pends));
    chk(o.pends.some(P => P.items.some(i => /تا آخر هفته همه‌ی این‌ها/.test(i.what) && i.g)), 'C35-5 look-alike: the other gone31 row («تا آخر هفته …», not edited) is untouched :: ' + JSON.stringify(o.pends)); });
  await rp('C_s22', 170, async (R) => { const o = await MS(R), L = after(o, /^\[اصلاحِ پیامِ قبلی\] «۵ آبان» ⇐ «۲۵ مهر»/);
    chk(!L.some(x => /این روز \(۲۵ مهر/.test(x)), 'DT36_EDG on: the old silent edit comes back (no day question) :: ' + JSON.stringify(L)); }, 'C_s22_DT36_EDG', ['DT36_EDG']);

  // ===== A35-8 — A s01 p17 «باشه، جمعه پیگیری کن» به «تا جمعه امضاش می‌کنم — جمعه ۱۳ آذر — درست است؟» ⇒ یک رکورد (برنامهٔ ثبت‌شده)، نه «↩ خواسته‌ای که گذاشتی برای بعد» =====
  const LATER = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), M = s.msgs || []; let k = -1; M.forEach((m, i) => { if (m.role === 'user' && /جمعه پیگیری کن/.test(m.text)) k = i; }); const at = k >= 0 ? M[k].at : '';
    const pr = (s.promises || []).filter(p => p.at === at); const due = (APP.dueList ? APP.dueList() : []).filter(x => /خواسته‌ای که گذاشتی برای بعد/.test(String(x.txt || '')) && /جمعه پیگیری/.test(String(x.txt || '')));
    const L = M.slice(k + 1).filter(m => m.role === 'sys').map(m => m.text); return { pr: pr.map(p => [p.ask, p.done, (p.doneBy || {}).kind || '']), today: due.length, L }; });
  await rp('A_s01', 211, async (R) => { const o = await LATER(R);
    chk(o.L.some(x => /^✓ به گفتهٔ خودت ثبت شد/.test(x) && /تا جمعه امضاش می‌کنم/.test(x)), 'A35-8 look-alike (s01 p17): the plan is booked on Friday :: ' + JSON.stringify(o.L));
    chk(o.today === 0 && o.pr.every(p => p[1] && p[2] === 'booked36'), 'A35-8 (s01 p17): no «↩ خواسته‌ای که گذاشتی برای بعد» beside the booked plan — the same answer is one record :: ' + JSON.stringify(o));
    /* شبیه: خواسته‌ای برای بعد که هیچ برنامه‌ای را روی روزش ثبت نکرد، قول می‌ماند */
    const v = await R.page.evaluate(() => { const s = APP.ASSIST.cur(); s.msgs.push({ role: 'user', text: 'پس‌فردا یادم بنداز قبضِ آب رو بدم.', at: new Date(Date.now() + 60000).toISOString() });
      const pr = APP.PR.herLater(s, []); const wb = {}; (s.plans || []).forEach(q => { wb[q.id] = String(q.when || ''); }); APP.PR.later36(s, wb); return pr ? [pr.ask, pr.done] : null; });
    chk(v && v[1] === false, 'A35-8 look-alike: a wish for later with no plan booked on its day stays a promise :: ' + JSON.stringify(v)); });
  await rp('A_s01', 211, async (R) => { const o = await LATER(R);
    chk(o.today >= 1 || o.pr.some(p => !p[1]), 'DT36_LATER on: the old duplicate promise comes back :: ' + JSON.stringify(o)); }, 'A_s01_DT36_LATER', ['DT36_LATER']);

  // ===== R35-REC — برنامهٔ تکرارشونده (coach_state.plan.every، وارسی‌شده با حرفِ خودش) =====
  const REC = async (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), PR = APP.PR, td = APP.today(), o = {}; let k = 1;
    const say = (t) => { s.msgs.push({ role: 'user', text: t, at: new Date(Date.now() + (k++) * 61000).toISOString() }); };
    const ut = 'از این هفته هر شنبه کلاسِ شنا می‌رم.', pt = 'هر شنبه کلاسِ شنا می‌رم';
    o.v = { ok: PR.every36({ unit: 'week', n: 1, quote: 'هر شنبه' }, ut, pt), wrongUnit: PR.every36({ unit: 'month', n: 1, quote: 'هر شنبه' }, ut, pt), notHers: PR.every36({ unit: 'week', n: 1, quote: 'هر هفته' }, ut, pt),
      wrongN: PR.every36({ unit: 'day', n: 7, quote: 'هر ۱۴ روز' }, 'هر ۱۴ روز آب می‌دم', 'هر ۱۴ روز آب می‌دم'), n14: PR.every36({ unit: 'day', n: 14, quote: 'هر ۱۴ روز' }, 'هر ۱۴ روز آب می‌دم', 'هر ۱۴ روز آب می‌دم'),
      borj: PR.every36({ unit: 'month', n: 1, quote: 'سرِ برج' }, 'سرِ برج اجاره رو واریز می‌کنم', 'سرِ برج اجاره رو واریز می‌کنم'), none: PR.every36({ unit: 'week', n: 1, quote: 'شنبه' }, 'شنبه کلاسِ شنا می‌رم', 'شنبه کلاسِ شنا می‌رم') };
    o.next = { m: PR.nextOcc36(td, { unit: 'month', n: 1 }), w: PR.nextOcc36(td, { unit: 'week', n: 2 }), d: PR.nextOcc36(td, { unit: 'day', n: 14 }), td: td };
    const n0 = (s.plans || []).length; say(ut); APP.ASSIST.DO.coach_state({ plan: { text: pt, when: APP.addDays(td, 2), every: { unit: 'week', n: 1, quote: 'هر شنبه' } } });
    const q = (s.plans || [])[(s.plans || []).length - 1]; o.made = { n: (s.plans || []).length - n0, every: q && q.every, id: q && q.id };
    /* روزش گذشت ⇒ بی پرسش به بارِ بعد */
    if (q) { q.when = APP.addDays(td, -3); delete q.whenPend; delete q.whenAsk; const due = APP.ASSIST.plansDue(s, 'x'); o.roll = { when: q.when, occ: (q.occ || []).length, due: due.some(z => z.id === q.id) }; }
    /* همان کار دوباره (plan.same) ⇒ همان یک ردیف، پرسشِ روزِ دوم نه */
    say('شنبهٔ بعد هم کلاسِ شنا می‌رم.'); const n1 = (s.plans || []).length; APP.ASSIST.DO.coach_state({ plan: { text: 'شنبهٔ بعد هم کلاسِ شنا می‌رم', when: APP.addDays(td, 9), same: q && q.id } });
    o.same = { n: (s.plans || []).length - n1, same36: !!((s.coach || {}).same36) };
    /* یک بار انجام شد (plan_done) ⇒ برنامه باز می‌ماند و به بارِ بعد می‌رود */
    say('امروز کلاسِ شنا رو رفتم.'); const w0 = q && q.when; APP.ASSIST.DO.coach_state({ plan_done: { id: q && q.id, done: true } });
    o.done = { done: q && q.done, state: q && q.state, moved: q && q.when > w0, occ: q && (q.occ || []).map(x => x.by), rb37: !!(APP.D37 && APP.D37.on()), last: q && (q.occ || []).slice(-1)[0] };
    /* گزارشِ یک بار بی plan_done ⇒ صفحه «… همان ⟨برنامه⟩ بود؟ انجام شد؟» نمی‌پرسد (بستن اثری ندارد) */
    if (q) { q.when = td; say('کلاسِ شنا رو امروز هم رفتم.'); PR.doneFromHer28(s); const Q = s._done33; o.sugg = { asked: !!(Q && Q.state === 'open' && (Q.list || []).some(z => z.id === q.id)), open: !q.done }; }
    return o; });
  await rp('C_aC3', 14, async (R) => { const o = await REC(R);
    chk(o.v.ok && o.v.ok.unit === 'week' && o.v.ok.n === 1, 'R35-REC verify: «هر شنبه» in her words ⇒ week/1 accepted :: ' + JSON.stringify(o.v));
    chk(o.v.wrongUnit === null && o.v.notHers === null && o.v.wrongN === null && o.v.none === null, 'R35-REC verify look-alike: wrong unit, a quote not in her words, a wrong n, or a day with no recurrence word are refused :: ' + JSON.stringify(o.v));
    chk(o.v.n14 && o.v.n14.n === 14 && o.v.borj && o.v.borj.unit === 'month', 'R35-REC verify: «هر ۱۴ روز» ⇒ day/14; «سرِ برج» ⇒ month :: ' + JSON.stringify(o.v));
    chk(o.next.w === undefined || (o.next.d > o.next.td && o.next.w > o.next.td && o.next.m > o.next.td), 'R35-REC next occurrence is after the day :: ' + JSON.stringify(o.next));
    chk(o.made.n === 1 && o.made.every && o.made.every.unit === 'week', 'R35-REC: one plan with its verified recurrence :: ' + JSON.stringify(o.made));
    chk(o.roll && o.roll.when >= o.next.td && o.roll.occ === 1 && !o.roll.due, 'R35-REC: a passed day moves to the next occurrence with no «انجام شد؟» :: ' + JSON.stringify(o.roll));
    chk(o.same.n === 0 && o.same.same36, 'R35-REC: saying the same recurring plan again makes no second row :: ' + JSON.stringify(o.same));
    /* rebuild37 (date37, B36·D3): the occurrence that passed and was rolled unreported is the one this plan_done reports ⇒ the plan stays on the occurrence after it (no skip); with Q31.RB37_DATE37_OLD the old «one period more» */
    chk(o.done.done === false && o.done.state === 'open' && (o.done.rb37 ? (o.done.occ || []).indexOf('roll') >= 0 && o.done.last && o.done.last.by === 'done' && o.done.last.was < o.done.last.now : o.done.moved) && (o.done.occ || []).indexOf('done') >= 0, 'R35-REC: plan_done of one occurrence records it and keeps the plan open at the next occurrence :: ' + JSON.stringify(o.done));
    chk(o.sugg && !o.sugg.asked && o.sugg.open, 'R35-REC / C33-17 residual: an occurrence report without plan_done gets no «… همان ⟨برنامه⟩ بود؟ انجام شد؟» and closes nothing :: ' + JSON.stringify(o.sugg)); }, 'C_aC3_REC');
  await rp('C_aC3', 14, async (R) => { const o = await REC(R);
    chk(o.v.ok === null && !(o.made.every), 'DT36_REC on: no recurrence (the old one-day plan) :: ' + JSON.stringify({ v: o.v.ok, made: o.made })); }, 'C_aC3_DT36_REC', ['DT36_REC']);

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('NO ERRORS');
})();
