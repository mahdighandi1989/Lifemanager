// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «loop») — کتابخانهٔ مشترکِ آزمون‌های test_tour1_r31_loop_*.js (آزمون نیست؛ نامش با test شروع نمی‌شود).
//  بازپخشِ صفحه‌ایِ اجرای خودِ دونده از fixtureهای یخ‌زدهٔ r31_tour (C137/C206؛ همان tour1_r31_fullreplay.js — مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود)،
//  با شنودِ پرامپت‌ها (taps) و ارزیابیِ پایانی روی همان صفحه پیش از بستن. هیچ تاریخِ تقویمی در انتظارها نیست.
const { chromium } = require('./lla_boot.js');
const R31 = require('./tour1_r31_fullreplay.js');
const FILE = require('./lla_boot.js').FILE;

function mk(b) {
  const run = async (name, upto, fin) => {
    const taps = []; let page = null;
    const nc = b.newContext.bind(b);
    b.newContext = async (...a) => { const c = await nc(...a); const np = c.newPage.bind(c); c.newPage = async (...x) => { const p = await np(...x); page = p; const ef = p.exposeFunction.bind(p);
      p.exposeFunction = async (n, f) => ef(n, n === '__ask31' ? async (pl) => { const t = await f(pl); taps.push({ task: pl.task, user: String(pl.user || '') }); return t; } : f); return p; }; return c; };
    let r = null, x = null;
    try { r = await R31.replayRunOnce(b, name, { upto, rich: false }); if (fin && page) x = await page.evaluate(fin).catch(e => ({ err: String(e) })); }
    finally { b.newContext = nc; if (r) await r.close().catch(() => { }); }
    /* همهٔ پیام‌های دیده‌شده (پنجرهٔ هر نوبت فقط آخرین‌هاست ⇒ اجتماعِ نوبت‌ها، به ترتیبِ نخستین دیدن) */
    const seen = new Set(), all = [];
    (r ? r.turns : []).forEach(t => (t.r.m || t.r.n || []).forEach(m => { if (!seen.has(m)) { seen.add(m); all.push(m); } }));
    return { r, taps, x, all };
  };
  return run;
}
/* ارزیابیِ پایانی: مدخل‌های حلقهٔ قلمرو */
const SYS = () => APP.PRE.sysAll().map(x => ({ n: x.e.number, st: x.e.state, step: x.e.step, how: x.e.how || '', ask: x.e.ask ? [x.e.ask.fa].concat(x.e.ask.alt || []) : null, unc: !!(x.e.ask && x.e.ask.unc), tool: x.e.tool ? x.e.tool.fa : '', rej: x.e.rejected || [], noted: x.e.mootNoted || '', checks: (x.e.checks || []).map(c => c.reason || '') }));
/* اجرای مجموعهٔ موردها با گزارشِ ok/FAIL و کدِ خروج */
async function main(cases, onlyEnv) {
  const b = await chromium.launch(); const errors = []; const info = { n: 0, ok: 0 }; const run = mk(b);
  const ONLY = (process.env[onlyEnv] || '').split(',').filter(Boolean);
  for (const [k, f] of Object.entries(cases)) {
    if (ONLY.length && ONLY.indexOf(k) < 0) continue; info.n++;
    try { const [ok, d] = await f(run, b); if (ok) { info.ok++; console.log('ok  ', k); } else { errors.push(k + ': ' + d); console.log('FAIL', k, String(d).slice(0, 1500)); } }
    catch (e) { errors.push(k + ': ' + (e && e.message)); console.log('ERR ', k, String(e && e.stack || e).slice(0, 800)); }
  }
  await b.close();
  console.log(info.ok + '/' + info.n);
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); } else console.log('NO ERRORS');
}
module.exports = { mk, SYS, main, FILE, chromium };
