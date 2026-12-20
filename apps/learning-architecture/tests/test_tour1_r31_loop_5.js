// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «loop») — دمِ حلقهٔ قلمرو در A tA1: A26-39 (چهار ⚠️ ِ یکسان)، A31-44 (شناسهٔ خام در ⏳)، A31-45 («نه، اینم نیست» ⇒
//  «خودش گفت هیچ‌کدام»)، A30-23/U59 (برگهٔ moot بی یادداشت در صفِ روتین). بازپخشِ صفحه‌ایِ اجرای خودِ دونده از fixtureِ یخ‌زده؛ روی BASE31 (+ answer) قرمز.
const L = require('./tour1_r31_loop_lib.js');
const J = (x) => JSON.stringify(x);
const K = {};
K.A_tA1_tail = async (run) => {
  const R = await run('A_tA1', 90, () => { const S = window.__sheets || {}; const sh = S.sh102 || Object.values(S).filter(s => String(s.number) === '102')[0];
    const e = APP.PRE.sysAll().filter(o => String(o.e.number) === '102')[0]; const ev = (APP.EVLOG && APP.EVLOG.of) ? [] : [];
    return { st: e ? e.e.state : '', noted: e ? e.e.mootNoted || '' : '', status: sh ? sh.status : '', last: sh ? (sh.notes || []).slice(-3).map(n => String(n.text || '').slice(0, 200)) : [], checks: e ? (e.e.checks || []).map(c => c.reason || '') : [] }; });
  const neg = R.all.filter(m => /^sys: ⚠️ پاسخِ روتین زیرِ برگهٔ #۱۰۲ .*جواب هیچ نما یا حوزه‌ای/.test(m));
  const a2639 = neg.length >= 4 && new Set(neg).size === neg.length;
  const lag = R.all.filter(m => /^sys: ⏳ روتین زیرِ برگهٔ #۱۰۲/.test(m));
  const a3144 = lag.length >= 1 && lag.every(m => !/pr_[a-z_]+/.test(m)) && lag.some(m => /«جستجوی پیشینهٔ اختراع»/.test(m));
  const x = R.x || {};
  const a3145 = x.checks && x.checks.some(c => /جوابِ خودش «نه، اینم نیست\.?» بود و هیچ‌کدام را برنگزید/.test(c)) && !x.checks.some(c => /خودش گفت هیچ‌کدام/.test(c));
  const a3023 = x.st === 'moot' && !!x.noted && (x.last || []).some(t => /گام دیگر منتظرِ این برگه نیست/.test(t));
  return [a2639 && a3144 && a3145 && a3023, J({ a2639, a3144, a3145, a3023, neg: neg.map(m => m.slice(0, 200)), lag: lag.map(m => m.slice(0, 200)), x: { st: x.st, noted: x.noted, status: x.status, last: x.last } })];
};
L.main(K, 'LLA_R31_LOOP_ONLY');
