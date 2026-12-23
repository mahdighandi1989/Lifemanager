// پیمانهٔ راه‌اندازیِ مشترکِ همهٔ آزمون‌های مرورگریِ صفحه (کتابخانه؛ آزمون نیست) — C218 (تورِ پولیا، دورِ ۳۱، «harness»).
//  هر آزمونی که صفحه را باز یا دوباره بارگذاری می‌کند، chromium را از همین‌جا می‌گیرد:  const { chromium } = require('./lla_boot.js');
//  (همان API ِ playwright؛ فقط هر صفحه‌ای که از browser.newPage / browser.newContext().newPage / launchPersistentContext ساخته شود
//   نگهبانِ فروشگاه را دارد و p.goto / p.reload ِ آن نگهبانی‌شده‌اند.)
//  ریشه (بازتولیدشده در دورهای ۳۰ و ۳۱، شرح در tour1_replay_guard.js ِ پیشین): زیرِ بارِ استخرِ ۴-کاره، سندِ تازه پس از goto/reload گاهی localStorage را
//  خالی یا کهنه می‌بیند — پیش از اجرای هر کدِ صفحه. این رفتارِ فروشگاهِ مرورگرِ آزمون است، نه صفحه. test_live_problem.js یک بار در استخر همین را دید (C218).
//  نگهبان، برای هر ناوبری:
//   ۱. پیش از ناوبری، رونوشتِ فروشگاه (همهٔ کلیدها + رکوردهایی که نوشتنِ pagehide ِ خودِ صفحه می‌نویسد) در window.name می‌رود؛ init script ِ سندِ تازه
//      (نخستین اسکریپتِ سند) اگر فروشگاه را خالی یا جز آن یافت، همان را برمی‌گرداند — همان فروشگاهِ ماندگاری که مرورگرِ واقعیِ کاربر دارد. شمرده می‌شود.
//   ۲. پس از ناوبری سنجیده می‌شود؛ اگر باز گم شده بود (رونوشت نرسید، یا برگرداندن نشد) ناوبری با همان رونوشت دوباره انجام می‌شود (LLA_GUARD_RETRIES، پیش‌فرض ۲).
//   ۳. اگر پس از همهٔ تلاش‌ها باز گم بود ⇒ خطای «harness invalid (no page verdict)» — آزمون قرمز می‌شود؛ هرگز گذرِ خاموش.
//  LLA_GUARD_LOG=<file>: هر ناوبری (nav)، هر برگرداندن (restored)، هر تلاشِ دوباره (retry) و هر شکست (INVALID) یک سطر — گواهِ «صفر گمشدنِ خاموش» در استخر.
//  آزمونی که عمداً فروشگاه را پیش از بارگذاری پاک یا عوض می‌کند همان را در سندِ تازه می‌بیند: رونوشت درست پیش از ناوبری گرفته می‌شود.
const path = require('path');
const fs = require('fs');
const PW = require('playwright');
const TEST = path.basename(process.argv[1] || 'node');
const INIT = '(function(){if(window.__llaInitDone)return;window.__llaInitDone=1;var n=null;try{n=localStorage.length}catch(e){}window.__llaLs0=n;var w="";try{w=String(window.name||"")}catch(e){}' +
  'if(w.indexOf("__llaSnap:")!==0)return;try{window.name=""}catch(e){}if(n==null)return;var fix=0;try{var S=JSON.parse(w.slice(10)),R=S.raw||{},K="mla.records.v1",cur={},i,k;' +
  'for(i=0;i<localStorage.length;i++){k=localStorage.key(i);cur[k]=localStorage.getItem(k)}' +
  'Object.keys(cur).forEach(function(k){if(!(k in R)&&!(k===K&&S.recs!=null)){localStorage.removeItem(k);fix++}});' +
  'Object.keys(R).forEach(function(k){if(k!==K&&cur[k]!==R[k]){localStorage.setItem(k,R[k]);fix++}});' +
  'var want=S.recs!=null?S.recs:R[K];if(want!=null&&cur[K]!==want){localStorage.setItem(K,want);fix++}}catch(e){fix=-1}window.__llaRestored=fix;window.__llaHad=1})();';
const note = (t) => { const line = TEST + ' ' + t; if (!/^nav /.test(t)) console.error('[lla guard] ' + line);
  if (process.env.LLA_GUARD_LOG) { try { fs.appendFileSync(process.env.LLA_GUARD_LOG, new Date().toISOString() + ' ' + line + '\n'); } catch (e) { } } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const MAXR = () => { const v = process.env.LLA_GUARD_RETRIES; return v == null || v === '' ? 2 : Math.max(0, +v || 0); };

/* پیش از ناوبری: چند کلید و چند نشستِ گفت‌وگوی دارای پیام؛ رونوشت در window.name (و نسخه‌ای در node برای تلاشِ دوباره) */
async function before(p) {
  return p.evaluate(() => { let n = null, s = null, snap = null; try { n = localStorage.length; } catch (e) { }
    try { s = (window.APP && APP.S && APP.S.all) ? APP.S.all('achat').filter(x => (x.msgs || []).length).length : null; } catch (e) { }
    try { if (n > 0) { const o = {}; Object.keys(localStorage).forEach(k => { o[k] = localStorage.getItem(k); });
      const recs = (window.APP && APP.S && APP.S.mode === 'local' && APP.S.recs) ? JSON.stringify(APP.S.recs) : null; snap = '__llaSnap:' + JSON.stringify({ raw: o, recs }); window.name = snap; } } catch (e) { }
    return { n, s, snap }; }).catch(() => ({ n: null, s: null, snap: null }));
}
/* رونوشت بی نوشتن در window.name (از صفحهٔ هم‌زمینهٔ دیگر یا پیش از بستنِ صفحه) */
async function peek(p) {
  return p.evaluate(() => { let n = null, s = null, snap = null; try { n = localStorage.length; } catch (e) { }
    try { s = (window.APP && APP.S && APP.S.all) ? APP.S.all('achat').filter(x => (x.msgs || []).length).length : null; } catch (e) { }
    try { if (n > 0) { const o = {}; Object.keys(localStorage).forEach(k => { o[k] = localStorage.getItem(k); });
      const recs = (window.APP && APP.S && APP.S.mode === 'local' && APP.S.recs) ? JSON.stringify(APP.S.recs) : null; snap = '__llaSnap:' + JSON.stringify({ raw: o, recs }); } } catch (e) { }
    return { n, s, snap }; }).catch(() => ({ n: null, s: null, snap: null }));
}
/* صفحهٔ تازه در زمینه‌ای که فروشگاه دارد (زبانهٔ دوم، یا صفحه‌ای که پس از بستنِ صفحهٔ پیشین باز شد — test_idea_v2 در استخر): رونوشتِ زمینه
   با یک init script ِ یک‌بارهٔ همین صفحه (پس از INIT) همان سنجش/برگرداندن را می‌کند */
const ONESHOT = (snap, id) => '(function(){try{if(sessionStorage.getItem("__llaOS' + id + '"))return;sessionStorage.setItem("__llaOS' + id + '","1")}catch(e){return}' +
  'var w=' + JSON.stringify(snap) + ';var fix=0;try{var S=JSON.parse(w.slice(10)),R=S.raw||{},K="mla.records.v1",cur={},i,k;for(i=0;i<localStorage.length;i++){k=localStorage.key(i);cur[k]=localStorage.getItem(k)}' +
  'Object.keys(cur).forEach(function(k){if(!(k in R)&&!(k===K&&S.recs!=null)){localStorage.removeItem(k);fix++}});' +
  'Object.keys(R).forEach(function(k){if(k!==K&&cur[k]!==R[k]){localStorage.setItem(k,R[k]);fix++}});' +
  'var want=S.recs!=null?S.recs:R[K];if(want!=null&&cur[K]!==want){localStorage.setItem(K,want);fix++}}catch(e){fix=-1}window.__llaRestored=fix})();';
let osN = 0;
/* پس از ناوبری: سندِ تازه در آغاز چه دید و چه برگرداند */
async function probe(p) {
  return p.evaluate(() => { let s = null, n = null; try { n = localStorage.length; } catch (e) { } try { s = APP.S.all('achat').filter(x => (x.msgs || []).length).length; } catch (e) { }
    return { n0: window.__llaLs0, n, s, rs: window.__llaRestored || 0 }; }).catch(() => null);
}
/* داوری (مشترکِ همهٔ آزمون‌ها و بازپخش‌ها): رشته‌ای که چرا گم شد، یا '' */
function lostWhy(pre, post) {
  if (!post) return '';
  if (post.rs === -1) return 'store snapshot could not be applied';
  if (pre && pre.n > 0 && post.n0 === 0 && !(post.rs > 0)) return 'localStorage empty at document start (had ' + pre.n + ' keys before the navigation)';
  if (pre && pre.n > 0 && post.n === 0) return 'localStorage empty after the navigation (had ' + pre.n + ' keys)';
  if (pre && pre.n > 0 && post.n0 != null && post.n0 < pre.n && !(post.rs > 0)) return 'only ' + post.n0 + ' of ' + pre.n + ' keys at document start, none restored';
  return '';
}
/* سازگاریِ بازپخش‌ها (tour1_r26/r28_replay): after(p, pre, lost, at) همان قراردادِ پیشین + بررسیِ نشست‌های گفت‌وگو */
async function after(p, pre, lost, at) {
  const post = await p.evaluate(() => { let s = null; try { s = APP.S.all('achat').filter(x => (x.msgs || []).length).length; } catch (e) { } return { n0: window.__llaLs0, s, rs: window.__llaRestored || 0, g: !!window.__llaGuarded }; }).catch(() => ({ n0: null, s: null, rs: 0 }));
  if (post.rs > 0) { (lost.restored = lost.restored || []).push(at); if (!post.g) note('restored on reload at step ' + at + ' (' + post.rs + ' keys differed; ' + (post.n0 === 0 ? 'empty' : 'stale') + ' at document start)'); }
  if (post.rs === -1) lost.push({ at, why: 'store snapshot could not be applied' });
  if (pre && pre.n > 0 && post.n0 === 0 && !(post.rs > 0)) lost.push({ at, why: 'localStorage empty at document start (had ' + pre.n + ' keys before the reload)' });
  else if (pre && pre.s > 0 && post.s === 0) lost.push({ at, why: 'chat sessions ' + pre.s + ' → 0 across the reload' });
}
/* ناوبریِ نگهبانی‌شده: realNav() همان goto/reload ِ playwright است */
async function guardedNav(p, realNav, what) {
  let pre = await before(p); const max = MAXR(), why = [];
  if (pre.n == null) { /* صفحهٔ تازه (about:blank): رونوشتِ زمینه از صفحهٔ بازِ دیگر، یا آنچه پیش از بستنِ صفحهٔ پیشین گرفته شد */
    let ctx = null; try { ctx = p.context(); } catch (e) { }
    let src = null; if (ctx) { for (const q of ctx.pages()) { if (q === p || q.isClosed()) continue; const r = await peek(q); if (r.n != null) { src = r; break; } } }
    if (!src && ctx && ctx.__llaLast) src = ctx.__llaLast;
    if (src && src.n > 0 && src.snap) { pre = src; await p.addInitScript(ONESHOT(src.snap, ++osN + '_' + process.pid)); pre.oneshot = true; } }
  for (let t = 0; t <= max; t++) {
    if (t && pre.snap && !pre.oneshot) { await p.evaluate((s) => { try { window.name = s; } catch (e) { } }, pre.snap).catch(() => { }); }
    if (t && pre.oneshot) { await p.addInitScript(ONESHOT(pre.snap, ++osN + '_' + process.pid)); }
    const res = await realNav();
    const post = await probe(p);
    if (post) await p.evaluate(() => { window.__llaGuarded = 1; }).catch(() => { });
    const w = lostWhy(pre, post);
    if (post && post.rs > 0) note('restored on ' + what + ' (' + post.rs + ' keys differed; ' + (post.n0 === 0 ? 'empty' : 'stale') + ' at document start)');
    if (!w) { note('nav ' + what + (t ? ' valid on try ' + (t + 1) : '') + (post && post.rs > 0 ? ' restored' : '')); return res; }
    why.push('try ' + (t + 1) + ': ' + w); note('retry ' + what + ' — ' + w); if (t < max) await wait(300);
  }
  note('INVALID ' + what + ' — ' + why.join(' | '));
  throw new Error('harness invalid (no page verdict): store lost on ' + what + ' in ' + (max + 1) + ' tries — ' + why.join(' | '));
}
function guardPage(p) {
  if (!p || p.__llaGuard) return p; p.__llaGuard = true;
  const g = p.goto.bind(p), r = p.reload.bind(p), cl = p.close.bind(p);
  /* پیش از بستن: رونوشتِ زمینه برای صفحه‌ای که بعداً در همین زمینه باز می‌شود */
  p.close = async (o) => { try { if (!p.isClosed()) { const r0 = await peek(p); if (r0.n != null) p.context().__llaLast = r0; } } catch (e) { } return cl(o); };
  p.goto = (url, o) => guardedNav(p, () => g(url, o), 'goto ' + String(url).replace(/^.*\//, '').slice(0, 80));
  p.reload = (o) => guardedNav(p, () => r(o), 'reload');
  return p;
}
/* دورِ ۳۳ (fcast33، §10.2): آزمون‌های پیشینی که رفتارِ قرنطینه‌شده را می‌سنجند با پرچمِ همان قرنطینه روشن اجرا می‌شوند (q31_legacy.json: نامِ آزمون ⇒ پرچم‌ها، با دلیل).
   سوی دیگر (پرچم خاموش ⇒ همان بررسی‌های نام‌برده قرمز) در همان پرونده ثبت است و آزمونِ تازهٔ همان خانواده (مثلاً test_tour1_r33_fcast.js) آن را می‌سنجد. LLA_Q31_LEGACY=0 ⇒ بی پیش‌تنظیم. */
let Q31L = null; try { if (process.env.LLA_Q31_LEGACY !== '0') { const R = JSON.parse(fs.readFileSync(path.join(__dirname, 'q31_legacy.json'), 'utf8')); const e = R.tests && R.tests[TEST]; if (e && e.flags && e.flags.length) Q31L = e.flags; } } catch (e) { Q31L = null; }
const Q31INIT = Q31L ? '(function(){try{var o=window.__llaQ31||{};' + JSON.stringify(Q31L) + '.forEach(function(k){if(!(k in o))o[k]=true});window.__llaQ31=o}catch(e){}})();' : null;
async function guardContext(c) {
  if (!c || c.__llaGuard) return c; c.__llaGuard = true; await c.addInitScript(INIT); if (Q31INIT) await c.addInitScript(Q31INIT);
  const np = c.newPage.bind(c); c.newPage = async (...a) => guardPage(await np(...a));
  c.pages().forEach(guardPage); c.on('page', guardPage);
  return c;
}
function guardBrowser(b) {
  if (!b || b.__llaGuard) return b; b.__llaGuard = true;
  const nc = b.newContext.bind(b), np = b.newPage.bind(b);
  b.newContext = async (...a) => guardContext(await nc(...a));
  b.newPage = async (...a) => { const p = await np(...a); await p.addInitScript(INIT); if (Q31INIT) await p.addInitScript(Q31INIT); return guardPage(p); };
  return b;
}
const chromium = Object.create(PW.chromium);
chromium.launch = async (...a) => guardBrowser(await PW.chromium.launch(...a));
chromium.launchPersistentContext = async (...a) => guardContext(await PW.chromium.launchPersistentContext(...a));
/* بستهٔ بازپخش: replayOnce(browser, name, opt) ⇐ همان امضا؛ بازپخشی که باز فروشگاهش را از دست داد کامل دوباره اجرا می‌شود؛ هیچ ⇒ «harness invalid» */
function guarded(replayOnce) {
  return async function replay(browser, name, opt) {
    opt = opt || {}; const max = opt.harnessRetries == null ? 2 : opt.harnessRetries, why = [];
    for (let t = 0; t <= max; t++) {
      let r; try { r = await replayOnce(browser, name, opt); } catch (e) { if (!/harness invalid/.test(String(e && e.message))) throw e; why.push('try ' + (t + 1) + ': ' + String(e.message).slice(0, 300)); if (t < max) await wait(500); continue; }
      let bad = '';
      if (r.harness.lost.length) bad = 'store lost on reload at step ' + r.harness.lost.map(x => x.at + ' (' + x.why + ')').join('; ');
      else if (opt.expect) { let ok = false; try { ok = await opt.expect(r); } catch (e) { ok = false; } if (!ok) bad = 'opt.expect not met after the replay'; }
      if (!bad) { r.harness.tries = t + 1; r.harness.why = why; if (t) note(name + ': valid on try ' + (t + 1) + ' — earlier: ' + why.join(' | ')); return r; }
      why.push('try ' + (t + 1) + ': ' + bad); await r.close().catch(() => { }); if (t < max) await wait(500);
    }
    note('INVALID ' + name + ' — ' + why.join(' | '));
    throw new Error('harness invalid (no page verdict): replay ' + name + ' never became valid in ' + (max + 1) + ' tries — ' + why.join(' | '));
  };
}
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
module.exports = Object.assign({}, PW, { chromium, INIT, before, peek, after, probe, lostWhy, guardedNav, guardPage, guardContext, guardBrowser, guarded, note, FILE });
