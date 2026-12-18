// تورِ پولیا — نگهبانِ اعتبارِ بازپخش (کتابخانه؛ آزمون نیست) — مشترکِ tour1_r26_replay.js و tour1_r28_replay.js (merge30 gate، ۲۰۲۶-۱۲-۱۸).
//  علتِ ریشه (بازتولید شد: D_aD3 در ۴ از ۶ اجرای هم‌زمان؛ در دورِ کاملِ استخر ده‌ها بارگذاری): زیرِ بار، سندِ تازه پس از p.goto (بارگذاریِ دوباره‌ی بازپخش)
//  گاهی localStorage ِ زمینهٔ درون‌حافظه‌ایِ Playwright را **کاملاً خالی** می‌بیند — پیش از اجرای هر کدِ صفحه (init script ِ همین‌جا نخستین اسکریپتِ سند است و
//  طولِ localStorage را صفر می‌خواند، درحالی‌که درست پیش از goto همهٔ کلیدها بودند؛ صفحهٔ دومِ همان زمینه هم گاهی فروشگاهِ خالی می‌بیند درحالی‌که صفحهٔ اصلی آن
//  را دارد؛ و گاهی فروشگاهی **کهنه** — همان که چند بارگذاری پیش‌تر بود: دیده شد A_oA1 در گامِ ۵۶ با ۲۵ رکورد به جای ۳۰). صفحه سپس دادهٔ آغازین می‌کارد و روی فروشگاه می‌نویسد؛ بازپخش بی خطا تمام می‌شود ولی سناریو دیگر آن سناریو نیست (۰ نشستِ گفت‌وگو، برگه‌ها
//  دست‌نخورده) و وارسی‌ها دادهٔ خالی/غلط می‌خوانند. این رفتارِ فروشگاهِ مرورگرِ آزمون است، نه صفحه (کدِ صفحه پیش از آن لحظه اجرا نشده است).
//  اصلاح برای همهٔ رده (نه هر وارسی جدا):
//   ۱. پیش از هر goto، رونوشتِ فروشگاه همان‌طور که سندِ کنونی می‌بیند (همهٔ کلیدها؛ رکوردها همان که نوشتنِ pagehide ِ خودِ صفحه می‌نویسد) در window.name
//      می‌رود (پس از goto می‌ماند). init script ِ سندِ تازه فقط اگر فروشگاه را **خالی یا جز آن** یافت (کلیدی کم/زیاد/دیگر؛ رکوردها نه همان
//      که نوشتنِ pagehide ِ سندِ پیشین می‌نوشت — JSON ِ APP.S.recs ِ آن؛ دیده شد نوشتنِ pagehide گاهی به سندِ تازه نمی‌رسد) آن را برمی‌گرداند — یعنی همان فروشگاهِ ماندگاری که مرورگرِ واقعیِ
//      کاربر دارد؛ اجرایی که فروشگاهش سالم رسید دقیقاً همان رفتارِ پیشین است. هر برگرداندن شمرده می‌شود (r.harness.lost.restored).
//   ۲. هر بارگذاری سنجیده می‌شود (فروشگاهِ خالی بی برگرداندن، یا نشست‌های گفت‌وگو ← ۰)؛ بازپخشی که باز فروشگاهش را از دست داد (یا opt.expect ِ فراخوان را
//      برآورده نکرد) کامل دوباره اجرا می‌شود — تا opt.harnessRetries بار (پیش‌فرض ۲). اگر هیچ اجرایی معتبر نشد، replay خطای «harness invalid (no page verdict)»
//      می‌اندازد ⇒ آزمون قرمز می‌شود؛ هرگز گذرِ خاموش.
const INIT = '(function(){var n=null;try{n=localStorage.length}catch(e){}window.__llaLs0=n;var w="";try{w=String(window.name||"")}catch(e){}' +
  'if(w.indexOf("__llaSnap:")!==0)return;try{window.name=""}catch(e){}if(n==null)return;var fix=0;try{var S=JSON.parse(w.slice(10)),R=S.raw||{},K="mla.records.v1",cur={},i,k;' +
  'for(i=0;i<localStorage.length;i++){k=localStorage.key(i);cur[k]=localStorage.getItem(k)}' +
  'Object.keys(cur).forEach(function(k){if(!(k in R)&&!(k===K&&S.recs!=null)){localStorage.removeItem(k);fix++}});' +
  'Object.keys(R).forEach(function(k){if(k!==K&&cur[k]!==R[k]){localStorage.setItem(k,R[k]);fix++}});' +
  'var want=S.recs!=null?S.recs:R[K];if(want!=null&&cur[K]!==want){localStorage.setItem(K,want);fix++}}catch(e){fix=-1}window.__llaRestored=fix})();';
const note = (t) => { console.error('[replay guard] ' + t); if (process.env.LLA_GUARD_LOG) { try { require('fs').appendFileSync(process.env.LLA_GUARD_LOG, new Date().toISOString() + ' ' + t + '\n'); } catch (e) { } } };   // LLA_GUARD_LOG: شمارشِ اجراهای دوباره در یک دور
const wait = ms => new Promise(r => setTimeout(r, ms));
/* پیش از goto: چند کلید در فروشگاه و چند نشستِ گفت‌وگوی دارای پیام (صفحهٔ about:blank ⇒ null) */
async function before(p) {
  return p.evaluate(() => { let n = null, s = null; try { n = localStorage.length; } catch (e) { }
    try { s = (window.APP && APP.S && APP.S.all) ? APP.S.all('achat').filter(x => (x.msgs || []).length).length : null; } catch (e) { }
    /* رونوشت: کلیدهای فروشگاه، و رکوردهای صفحه همان‌طور که writeLocal ِ pagehide ِ خودِ صفحه (حالتِ محلی) می‌نویسد */
    try { if (n > 0) { const o = {}; Object.keys(localStorage).forEach(k => { o[k] = localStorage.getItem(k); });
      const recs = (window.APP && APP.S && APP.S.mode === 'local' && APP.S.recs) ? JSON.stringify(APP.S.recs) : null; window.name = '__llaSnap:' + JSON.stringify({ raw: o, recs }); } } catch (e) { }
    return { n, s }; }).catch(() => ({ n: null, s: null }));
}
/* پس از goto و آماده‌شدنِ صفحه: سندِ تازه در آغاز چه دید و فروشگاهش چه دارد */
async function after(p, pre, lost, at) {
  const post = await p.evaluate(() => { let s = null; try { s = APP.S.all('achat').filter(x => (x.msgs || []).length).length; } catch (e) { } return { n0: window.__llaLs0, s, rs: window.__llaRestored || 0 }; }).catch(() => ({ n0: null, s: null, rs: 0 }));
  if (post.rs > 0) { (lost.restored = lost.restored || []).push(at); note('store restored on reload at step ' + at + ' (' + post.rs + ' keys differed from the store the previous document saw; ' + (post.n0 === 0 ? 'empty' : 'stale') + ' at document start)'); }
  if (post.rs === -1) lost.push({ at, why: 'store snapshot could not be applied' });
  if (pre && pre.n > 0 && post.n0 === 0 && !(post.rs > 0)) lost.push({ at, why: 'localStorage empty at document start (had ' + pre.n + ' keys before the reload)' });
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
      if (!bad) { r.harness.tries = t + 1; r.harness.why = why; if (t) note(name + ': valid on try ' + (t + 1) + ' — earlier: ' + why.join(' | ')); return r; }
      why.push('try ' + (t + 1) + ': ' + bad); await r.close().catch(() => { }); if (t < max) await wait(500);
    }
    note(name + ': INVALID — ' + why.join(' | '));
    throw new Error('harness invalid (no page verdict): replay ' + name + ' never became valid in ' + (max + 1) + ' tries — ' + why.join(' | '));
  };
}
module.exports = { INIT, before, after, guarded };
