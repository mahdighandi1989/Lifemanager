// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «loop») — C31-30 (S2) و پس‌وارسیِ پاسخ (C31-6، C31-35، C31-13)، با بازپخشِ صفحه‌ایِ اجراهای خودِ دونده‌ها
//  و هم‌ریخت‌های C136 روی سشنِ ساختگی. روی BASE31 (+ answer) قرمز: pwC1 برگهٔ #۱۰۱ را بی‌گام نگه می‌داشت و جوابِ بی‌نامِ روتین «📬 … فقط خبر دادم» می‌شد؛
//  aC4 p2 / pwC2 p4 بازنویسیِ «صفحه هنوز اصلاح را انجام نداده» می‌خواستند؛ oC1 p2 نقلِ پولیای نوبتِ پیش را «نه در پیام‌های اوست نه در صفحه» می‌خواند.
const L = require('./tour1_r31_loop_lib.js');
require('./lla_boot.js');   /* integrate31: C218 — the page is opened through lla_boot.js (via tour1_r31_loop_lib.js); named here for test_lla_boot_guard */
const J = (x) => JSON.stringify(x);
const K = {};
/* C31-30 (C pwC1 p5–p7 + روزِ ۲): برگه‌ای که یک نوبت دیرتر ثبت شد به «گام ۴ — …» ِ خودِ او بسته است؛ جوابِ روتینِ بی‌نامِ حوزه ⇒ ⚠️ و بازگشایی، نه 📬.
   هم‌ریخت: برگهٔ #۱۰۲ (دربارهٔ خودِ صفحه، «سطرِ جوابِ برگه …» — بی «گام N») بی‌گام می‌ماند. */
K.C31_30_C_pwC1 = async (run) => {
  const R = await run('C_pwC1', 40, L.SYS);
  const e = (R.x || []).filter(x => String(x.n) === '101')[0] || {}, e2 = (R.x || []).filter(x => String(x.n) === '102')[0];
  const mis = R.all.some(m => /^sys: ⚠️ پاسخِ روتین زیرِ برگهٔ #۱۰۱ به گامِ «گام ۴ — مغزِ سیستم/.test(m)), news = R.all.some(m => /^sys: 📬 برگهٔ #۱۰۱/.test(m));
  const ok = /^گام ۴ — مغزِ سیستم: یه حسگرِ رطوبتِ خاک/.test(e.step || '') && e.st === 'wait' && mis && !news && !e2;
  return [ok, J({ e: { st: e.st, step: e.step }, e2: !!e2, mis, news })];
};
/* C31-6 (C aC4 p2): «مسئله را در «🔭 …» ثبت کردم» کنارِ live_new ِ همان پاسخ ادعای اصلاح نیست ⇒ هیچ درخواستِ بازنویسی */
K.C31_6_C_aC4 = async (run) => {
  const R = await run('C_aC4', 6); const rw = R.taps.filter(t => /صفحه هنوز اصلاح را انجام نداده/.test(t.user)).length;
  return [R.taps.length >= 2 && rw === 0, J({ prompts: R.taps.length, rewrite: rw })];
};
/* C31-35 (C pwC2 p4): «گامِ ۳ حالا درست شد» کنارِ حکمِ «درست» ِ همان گام (prior) و live_new ⇒ هیچ درخواستِ بازنویسی */
K.C31_35_C_pwC2 = async (run) => {
  const R = await run('C_pwC2', 5); const rw = R.taps.filter(t => /صفحه هنوز اصلاح را انجام نداده/.test(t.user)).length;
  return [R.taps.length >= 4 && rw === 0, J({ prompts: R.taps.length, rewrite: rw })];
};
/* C31-13 (C oC1 p2): نقلِ پولیایی که صفحه در پرامپتِ نوبتِ پیش داده بود «ساختگی» نیست */
K.C31_13_C_oC1 = async (run) => {
  const R = await run('C_oC1', 3); const bad = R.taps.filter(t => /نه در پیام‌های اوست نه در صفحه/.test(t.user)).length;
  return [R.taps.length >= 2 && bad === 0, J({ prompts: R.taps.length, bad })];
};
/* هم‌ریخت‌های C136 (سشنِ ساختگی): پشتوانه فقط همان دو کنش است — ادعای بی‌کنش و «درست کردم» ِ خودِ مدل همچنان ادعا می‌مانند؛ نقلی که در هیچ پرامپتی نبود ساختگی می‌ماند */
K.lookalikes_replyCheck = async (run, b) => {
  const p = await b.newPage(); await p.goto(L.FILE); await p.waitForSelector('.nav');
  const x = await p.evaluate(() => { const AS = APP.ASSIST;
    const mk = (u) => { const s = { id: 'rc31_' + Math.random().toString(36).slice(2), type: 'achat', msgs: [{ role: 'user', text: u, at: '2026-01-01T10:00:00.000Z' }], coach: {} }; AS._turnSession = s; return s; };
    const chk = (u, reply, acts, prompt) => { mk(u); return AS.replyCheck({ reply, actions: acts }, { task: 'lla_coach', prompt: prompt || '' }) || ''; };
    const CL = /صفحه هنوز اصلاح را انجام نداده/;
    const gr = { do: 'coach_state', guess_res: { id: 'g1', res: 'refuted' } };
    const ln = { do: 'live_new', title: 't', statement: 's' };
    const out = {
      regNew: CL.test(chk('امتحان کردم، نشد.', 'حدس رد شد. مسئله را در «🔭 مسئلهٔ حل‌نشدهٔ خودم» ثبت کردم که گم نشود. حالا چه داری؟', [ln, gr])),
      regNoNew: CL.test(chk('امتحان کردم، نشد.', 'حدس رد شد. مسئله را در «🔭 مسئلهٔ حل‌نشدهٔ خودم» ثبت کردم که گم نشود. حالا چه داری؟', [gr])),
      stepOk: CL.test(chk('حساب کردم.', 'حسابت درست است — گامِ ۳ حالا درست شد. چرا حدست دور بود؟', [Object.assign({}, gr, { prior: [{ n: 3, verdict: 'ok' }] })])),
      stepWrong: CL.test(chk('حساب کردم.', 'حسابت درست است — گامِ ۳ حالا درست شد. چرا حدست دور بود؟', [Object.assign({}, gr, { prior: [{ n: 3, verdict: 'wrong' }] })])),
      fixedIt: CL.test(chk('حساب کردم.', 'گامِ ۳ را درست کردم. چرا حدست دور بود؟', [Object.assign({}, gr, { prior: [{ n: 3, verdict: 'ok' }] })])) };
    /* C31-13: نقلِ پرامپتِ نوبتِ پیش */
    const s = mk('یه جمله؟ «با ۱۵ ساعت …» ولی این «یه جمله» رو از کجا آوردی؟');
    AS.replyCheck({ reply: 'سلام.', actions: [] }, { task: 'lla_coach', prompt: 'فهرستِ «فهمِ مسئله»: «در حال حاضر به جزئیات نپردازید» — اول کل' });
    out.prevQ = /نه در پیام‌های اوست نه در صفحه/.test(AS.replyCheck({ reply: 'از خودم نیست: قاعدهٔ پولیاست، با نقلِ «در حال حاضر به جزئیات نپردازید» — صفحه همان را داد.', actions: [] }, { task: 'lla_coach', prompt: 'پرامپتِ تازه بی آن نقل' }) || '');
    out.inventQ = /نه در پیام‌های اوست نه در صفحه/.test(AS.replyCheck({ reply: 'از خودم نیست: پولیا گفته «همیشه اول از آخرِ مسئله شروع کنید و هرگز برنگردید»؛ صفحه همان را داد.', actions: [] }, { task: 'lla_coach', prompt: 'پرامپتِ سوم' }) || '');
    return out; }); await p.close();
  const ok = x.regNew === false && x.regNoNew === true && x.stepOk === false && x.stepWrong === true && x.fixedIt === true && x.prevQ === false && x.inventQ === true;
  return [ok, J(x)];
};
L.main(K, 'LLA_R31_LOOP_ONLY');
