// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «loop») — B27·D16 (S2، چهار دور STILL) و B31·D30 (S2)، با بازپخشِ صفحه‌ایِ اجراهای خودِ دونده (B tB1، B tB1z)
//  و D27-27 (D oD1f، شاهدِ «نقصِ صفحه نیست»). روی BASE31 (+ answer) قرمز: tB1 c21 «بررسیِ بازار و رقیبان» (هم‌واژه فقط با متنِ برگه در «محصول») رد می‌شد؛
//  tB1z p11 پرامپتِ صفحه مربی را به «(بعد در صفحه «✅ حل شد» و بازنگری)» می‌فرستاد، در حالی که صفحهٔ مسئله در «فهم» بود و آن دکمه را نداشت.
const L = require('./tour1_r31_loop_lib.js');
require('./lla_boot.js');   /* integrate31: C218 — the page is opened through lla_boot.js (via tour1_r31_loop_lib.js); named here for test_lla_boot_guard */
const J = (x) => JSON.stringify(x);
const K = {};
/* B27·D16 (B tB1 c21): پرسیده می‌شود، نه رد؛ هم‌ریخت‌ها (همان اجرا): جوابِ بی‌ربط («مرور»)، حوزهٔ کنارگذاشته («خلاقیت»)، واژه‌های کلی ⇒ همان ⚠️ ِ پیشین،
   هر کدام با کوتاهِ جوابِ خودش (A26-39)؛ و «نه، «بررسیِ بازار …» به کارِ گامِ سوم نمیاد» پس از پرسش ⇒ ردِ همان */
K.B27_D16_B_tB1 = async (run) => {
  const R = await run('B_tB1', 44, L.SYS);
  const S = R.all.filter(m => /^sys: (?:⚠️|❓|🛎)/.test(m));
  const ask = S.some(m => /^sys: ❓ برگهٔ #۱۰۱ جواب گرفت: «بررسیِ بازار و رقیبان»/.test(m));
  const misMarket = S.some(m => /^sys: ⚠️ پاسخِ روتین زیرِ برگهٔ #۱۰۱/.test(m) && /بررسیِ بازار و رقیبان/.test(m));
  const herNo = S.some(m => /^sys: ⚠️ پاسخِ آمده زیرِ برگهٔ #۱۰۱ .*\(گفتی همان نیست\)/.test(m));
  const neg = S.filter(m => /^sys: ⚠️ پاسخِ روتین زیرِ برگهٔ #۱۰۱/.test(m));
  const distinct = new Set(neg).size === neg.length && neg.length >= 3 && neg.some(m => /«در نمای «مرور»/.test(m)) && neg.some(m => /خلاقیت و تفکرِ واگرا/.test(m)) && neg.some(m => /«یک ابزارِ تازه برای تغییرِ مسئله/.test(m));
  const e = (R.x || []).filter(x => String(x.n) === '101')[0] || {};
  const ok = ask && !misMarket && herNo && distinct && /^(?:arrived|resumed)$/.test(e.st || '') && /پایگاه‌های ثبتِ اختراع/.test(e.tool || '');
  return [ok, J({ ask, misMarket, herNo, distinct, e: { st: e.st, tool: e.tool }, S: S.map(m => m.slice(0, 140)) })];
};
/* B31·D30 (B tB1z p11 «… حل شد … ببندش»): پرامپتِ صفحه به دکمه‌ای که نیست اشاره نمی‌کند و راهِ واقعی را به ترتیب می‌گوید؛ سطرِ نوارِ مرحله‌ها هم.
   هم‌ریخت (سشنِ ساختگی): با طرحِ ثبت‌شده و فرمِ «اجرا»، همان ««✅ حل شد — بازنگری» در بخشِ «۳) اجرا»» */
K.B31_D30_B_tB1z = async (run) => {
  const R = await run('B_tB1z', 20, () => { const p = (APP.liveAll().slice(-1)[0] || { p: {} }).p.id; APP.go('lprob', p); return new Promise(r => setTimeout(() => { const n = document.querySelector('.lp-storynote'); r({ pid: p, note: n ? n.textContent : '', hint: APP.liveCloseHint31(p), ph: APP.livePhase(p) }); }, 1500)); });
  const P = R.taps.filter(t => /ببندش/.test(t.user.split('# نوبتِ تازه').pop()) && t.task === 'lla_coach');
  const old = P.some(t => /\(بعد در صفحه «✅ حل شد» و بازنگری\)/.test(t.user)) || P.some(t => /او را به «✅ حل شد» و بازنگریِ خودِ صفحه ببر/.test(t.user));
  const real = P.length > 0 && P.every(t => /«✅ حل شد — بازنگری» که در بخشِ «۳\) اجرا» است و هنوز در صفحه‌اش نیست/.test(t.user) && /ثبتِ «۲\) طرح»/.test(t.user));
  const x = R.x || {};
  const ok = !old && real && x.ph !== 'c' && /برای بستنِ مسئله: «✅ حل شد — بازنگری» در بخشِ «۳\) اجرا» است و هنوز این‌جا نیست/.test(x.note || '');
  return [ok, J({ prompts: P.length, old, real, x })];
};
K.B31_D30_lookalike_phase_c = async (run, b) => {
  const p = await b.newPage(); await p.goto(L.FILE); await p.waitForSelector('.nav');
  /* فقط خودِ متن: مرحلهٔ فرم با بدلی ساخته می‌شود (هیچ رکوردی نوشته نمی‌شود جز یک eprog ِ آزمایشی که پاک می‌شود) */
  const y = await p.evaluate(() => { const pid = 'lp31hint', ph0 = APP.livePhase, out = {};
    APP.S.put({ id: 'eprog_' + pid, type: 'eprog', solve: { live: { plan: { at: '2026-01-01T10:00:00.000Z' } } } });
    try { APP.livePhase = () => 'c'; out.c = APP.liveCloseHint31(pid); APP.livePhase = () => 'u'; out.u = APP.liveCloseHint31(pid); out.uHere = APP.liveCloseHint31(pid, true);
      APP.livePhase = () => 'b'; out.b = APP.liveCloseHint31(pid); } finally { APP.livePhase = ph0; try { APP.S.del ? APP.S.del('eprog_' + pid) : null; } catch (e) { } }
    return out; });
  await p.close();
  const ok = /^«✅ حل شد — بازنگری» در بخشِ «۳\) اجرا»/.test(y.c) && /هنوز در صفحه‌اش نیست/.test(y.u) && /هنوز این‌جا نیست/.test(y.uHere) && !/ثبتِ «۲\) طرح»/.test(y.u) && /بازنگری/.test(y.b);
  return [ok, J(y)];
};
/* D27-27 (D oD1f s14): «نقصِ صفحه نیست» با شاهد — حوزهٔ «جایگاهِ ایده و برگه‌های کمبودِ سامانه» در لحظهٔ ثبتِ برگه در ثبت‌گاه بود (fp)، پس چیزی «نیامد» (R24
   D24-1، fix27)؛ همان حوزه اگر پس از ثبت می‌آمد واژه‌های قابِ برگه را دارد و پرسیده می‌شد (frameWords ناتهی). */
K.D27_27_D_oD1f_evidence = async (run) => {
  const R = await run('D_oD1f', 23, () => { const x = APP.PRE.sysAll().filter(o => String(o.e.number) === '101')[0]; if (!x) return null; const e = x.e;
    const a = (APP.SYST.byId('pr_idea_place') || { a: {} }).a || {}; const it = { kind: 'area', id: 'pr_idea_place', fa: a.fa || '', text: [a.fa, a.en || '', a.desc_fa || '', (a.key_questions_fa || []).join(' ')].join(' ') };
    return { inFp: !!(e.fp && e.fp.a && e.fp.a.pr_idea_place != null), diff: APP.PRE.regDiff(e.fp).map(i => i.id), fw: APP.PRE.sysFrameWords(e, it), st: e.state }; });
  const x = R.x || {};
  return [x.inFp === true && x.diff.indexOf('pr_idea_place') < 0 && (x.fw || []).length > 0 && x.st === 'wait', J(x)];
};
L.main(K, 'LLA_R31_LOOP_ONLY');
