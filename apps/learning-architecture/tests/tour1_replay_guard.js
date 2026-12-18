// تورِ پولیا — نگهبانِ اعتبارِ بازپخش (کتابخانه؛ آزمون نیست) — مشترکِ tour1_r26_replay.js و tour1_r28_replay.js (merge30 gate، ۲۰۲۶-۱۲-۱۸).
//  علتِ ریشه (بازتولید شد: ۴ از ۶ اجرای هم‌زمانِ D_aD3): زیرِ بار، سندِ تازه پس از p.goto (بارگذاریِ دوباره‌ی بازپخش) گاهی localStorage ِ زمینهٔ Playwright را
//  **کاملاً خالی** می‌بیند — پیش از اجرای هر کدِ صفحه (init script ِ همین‌جا نخستین اسکریپتِ سند است و طولِ localStorage را صفر می‌خواند، درحالی‌که درست پیش از goto
//  همهٔ کلیدها بودند). صفحه سپس دادهٔ آغازین می‌کارد و روی فروشگاه می‌نویسد؛ بازپخش بی خطا تمام می‌شود ولی سناریو دیگر آن سناریو نیست (۰ نشستِ گفت‌وگو، برگه‌ها
//  دست‌نخورده) و وارسی‌ها دادهٔ خالی/غلط می‌خوانند. این رفتارِ زمینهٔ درون‌حافظه‌ایِ مرورگرِ آزمون است، نه صفحه (کدِ صفحه پیش از آن لحظه اجرا نشده است).
//  اصلاح برای همهٔ رده (نه هر وارسی جدا): هر بارگذاریِ دوباره سنجیده می‌شود؛ بازپخشی که فروشگاهش را در بارگذاری از دست داد (یا opt.expect ِ فراخوان را برآورده
//  نکرد) کامل دوباره اجرا می‌شود — تا opt.harnessRetries بار (پیش‌فرض ۲). اگر هیچ اجرایی معتبر نشد، replay خطای «harness invalid (no page verdict)» می‌اندازد
//  ⇒ آزمون قرمز می‌شود؛ هرگز گذرِ خاموش. اجرای معتبرِ نخست دقیقاً همان رفتارِ پیشین است (همان گام‌ها، همان خروجی).
const INIT = 'try{window.__llaLs0=localStorage.length}catch(e){window.__llaLs0=null}';
const wait = ms => new Promise(r => setTimeout(r, ms));
/* پیش از goto: چند کلید در فروشگاه و چند نشستِ گفت‌وگوی دارای پیام (صفحهٔ about:blank ⇒ null) */
async function before(p) {
  return p.evaluate(() => { let n = null, s = null; try { n = localStorage.length; } catch (e) { }
    try { s = (window.APP && APP.S && APP.S.all) ? APP.S.all('achat').filter(x => (x.msgs || []).length).length : null; } catch (e) { } return { n, s }; }).catch(() => ({ n: null, s: null }));
}
/* پس از goto و آماده‌شدنِ صفحه: سندِ تازه در آغاز چه دید و فروشگاهش چه دارد */
async function after(p, pre, lost, at) {
  const post = await p.evaluate(() => { let s = null; try { s = APP.S.all('achat').filter(x => (x.msgs || []).length).length; } catch (e) { } return { n0: window.__llaLs0, s }; }).catch(() => ({ n0: null, s: null }));
  if (pre && pre.n > 0 && post.n0 === 0) lost.push({ at, why: 'localStorage empty at document start (had ' + pre.n + ' keys before the reload)' });
  else if (pre && pre.s > 0 && post.s === 0) lost.push({ at, why: 'chat sessions ' + pre.s + ' → 0 across the reload' });
}
/* بسته‌بندی: replayOnce(browser, name, opt) ⇐ همان امضا */
function guarded(replayOnce) {
  return async function replay(browser, name, opt) {
    opt = opt || {}; const max = opt.harnessRetries == null ? 2 : opt.harnessRetries, why = [];
    for (let t = 0; t <= max; t++) {
      const r = await replayOnce(browser, name, opt); let bad = '';
      if (r.harness.lost.length) bad = 'store lost on reload at step ' + r.harness.lost.map(x => x.at + ' (' + x.why + ')').join('; ');
      else if (opt.expect) { let ok = false; try { ok = await opt.expect(r); } catch (e) { ok = false; } if (!ok) bad = 'opt.expect not met after the replay'; }
      if (!bad) { r.harness.tries = t + 1; r.harness.why = why; if (t) console.error('[replay guard] ' + name + ': valid on try ' + (t + 1) + ' — earlier: ' + why.join(' | ')); return r; }
      why.push('try ' + (t + 1) + ': ' + bad); await r.close().catch(() => { }); if (t < max) await wait(500);
    }
    throw new Error('harness invalid (no page verdict): replay ' + name + ' never became valid in ' + (max + 1) + ' tries — ' + why.join(' | '));
  };
}
module.exports = { INIT, before, after, guarded };
