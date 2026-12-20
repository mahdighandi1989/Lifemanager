// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «loop») — C31-12 (شکلِ tC1t، از یادداشتِ answer): او ابزارِ دیگری را با نام برمی‌گزیند
//  («دو تا ابزار اومده. اون «کارگاهی» همونیه که برای گامِ قیمت می‌خواستم») در حالی که ❓ ِ صفحه هنوز دربارهٔ «خلاقیت» است ⇒ همان «کارگاهی» می‌رسد.
//  روی BASE31 (+ answer) قرمز: هیچ چیز ثبت نمی‌شد (پیش از داور: «خلاقیت» ِ پرسیده «رسید»). هم‌ریخت: ❓ ِ «خلاقیت» با جملهٔ شرطی (C31-11) بی‌جواب ماند.
const L = require('./tour1_r31_loop_lib.js');
const J = (x) => JSON.stringify(x);
const K = {};
K.C31_12_C_tC1t_pick_by_name = async (run) => {
  const R = await run('C_tC1t', 97, L.SYS);
  const e = (R.x || []).filter(x => String(x.n) === '102')[0] || {};
  const arr = R.all.filter(m => /^sys: 🛎 ابزارِ لازم آمد/.test(m));
  const ok = /^(?:arrived|resumed)$/.test(e.st || '') && /کارگاهی/.test(e.tool || '') && arr.length === 1 && /کارگاهی/.test(arr[0]) && !R.all.some(m => /^sys: 🛎 ابزارِ لازم آمد: «خلاقیت/.test(m));
  return [ok, J({ e: { st: e.st, tool: e.tool, ask: e.ask }, arr })];
};
L.main(K, 'LLA_R31_LOOP_ONLY');
