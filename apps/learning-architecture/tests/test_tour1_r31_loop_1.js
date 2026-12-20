// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «loop») — C31-12 (S2): نامزدِ بدتر تنها پرسیده و «رسید» شد، در حالی که حرفِ او ابزارِ دیگر را توصیف می‌کرد.
//  بازپخشِ صفحه‌ایِ C tC1 (روزِ ۶: دو حوزهٔ تازه) از fixtureِ یخ‌زده؛ جمله‌ها همان جمله‌های دونده است. روی BASE31 (+ answer) قرمز:
//  ❓ فقط «تخمینِ اندازهٔ بازار» را نام می‌برد و «بازش کردم: میگه از رفتارِ گذشته بپرس، نه از نظرشون» هیچ ابزاری را نمی‌رساند (پیش از داور: بازار را).
//  هم‌ریخت (C136): «اگه این به کارم نمیاد، صبر می‌کنم» (C31-11، answer) همچنان هیچ ابزاری نمی‌رساند.
//  LLA_R31_LOOP_ONLY=K1,K2 فقط همان‌ها را می‌راند.
const L = require('./tour1_r31_loop_lib.js');
const J = (x) => JSON.stringify(x);
const K = {};
K.C31_12_C_tC1_both_named_and_described_tool = async (run) => {
  const R = await run('C_tC1', 107, L.SYS);
  const e = (R.x || []).filter(x => String(x.n) === '102')[0] || {};
  const askBoth = R.all.some(m => /^sys: ❓ برگهٔ #۱۰۲ جواب گرفت: «تخمینِ اندازهٔ بازار/.test(m) && /اعتبارسنجیِ ایده با مشتری/.test(m));
  const wrong = R.all.some(m => /^sys: 🛎 ابزارِ لازم آمد: «(?:تخمینِ اندازهٔ بازار|خلاقیت)/.test(m));
  const ok = askBoth && !wrong && /^(?:arrived|resumed)$/.test(e.st || '') && /اعتبارسنجیِ ایده با مشتری/.test(e.tool || '');
  return [ok, J({ askBoth, wrong, e: { st: e.st, tool: e.tool, ask: e.ask }, sys: R.all.filter(m => /^sys: (?:❓|🛎)/.test(m)).map(m => m.slice(0, 160)) })];
};
L.main(K, 'LLA_R31_LOOP_ONLY');
