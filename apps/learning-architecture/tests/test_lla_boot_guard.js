// C218 (تورِ پولیا، دورِ ۳۱، «harness») — آزمونِ خودِ پیمانهٔ راه‌اندازیِ مشترک (tests/lla_boot.js) روی صفحهٔ ساخته‌شده.
//  همان ردهٔ خطا ساختگی بازتولید می‌شود (فروشگاه درست پیش از ناوبری خالی می‌شود، همان چیزی که سندِ تازه زیرِ بارِ استخر می‌دید):
//   ۱. رونوشت رسید ⇒ init script همان فروشگاه را برمی‌گرداند؛ دادهٔ آزمون سرِ جایش است؛ برگرداندن شمرده می‌شود (نه گذرِ خاموش).
//   ۲. رونوشت هم نرسید و هر تلاش باز گم شد ⇒ خطای «harness invalid (no page verdict)» — آزمون قرمز، هرگز سبز.
//   ۳. تلاشِ نخست گم شد، دومی سالم ⇒ همان ناوبری دوباره انجام و معتبر می‌شود (retry شمرده).
//   بدل (C136): آزمونی که خودش عمداً فروشگاه را پیش از بارگذاری پاک می‌کند همان فروشگاهِ خالی را می‌بیند (نگهبان «کمک» نمی‌کند).
//   و: هر صفحه‌ای که از chromium ِ همین پیمانه ساخته شود (newPage، newContext().newPage) نگهبان دارد.
const { chromium, guardedNav, FILE } = require('./lla_boot.js');
const fs = require('fs'), path = require('path'), os = require('os');
(async () => {
  const errors = [], info = {};
  const chk = (c, m) => { if (!c) errors.push(m); };
  const log = path.join(os.tmpdir(), 'lla_guard_selftest_' + process.pid + '.log'); process.env.LLA_GUARD_LOG = log;
  /* مهاجرت (C218): هر آزمونِ صفحه که صفحه را باز می‌کند chromium را از همین پیمانه می‌گیرد؛ هیچ‌کدام playwright را مستقیم نمی‌خواند */
  const T = fs.readdirSync(__dirname).filter(f => /^(test.*|scan_epi)\.js$/.test(f));
  info.migrated = T.length; info.notMigrated = T.filter(f => { const s = fs.readFileSync(path.join(__dirname, f), 'utf8'); return /require\(['"]playwright['"]\)/.test(s) || (/\.goto\(/.test(s) && !/require\(['"]\.\/lla_boot\.js['"]\)/.test(s)); });
  chk(!info.notMigrated.length, 'every page test opens the page through tests/lla_boot.js: ' + info.notMigrated.join(', '));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext(); const p = await ctx.newPage(); const p2 = await b.newPage();
    chk(p.__llaGuard && p2.__llaGuard, 'pages from the boot module are guarded (newContext().newPage and newPage)');
    await p.route('**/fonts.googleapis.com/**', r => r.abort());
    await p.goto(FILE); await p.waitForSelector('.nav');
    await p.evaluate(() => { APP.S.loaded = true; APP.S.put({ id: 'guard_probe', type: 'note', text: 'نگهبان' }); APP.S.flushNow && APP.S.flushNow(); localStorage.setItem('__guard_k', 'v1'); });
    const raw = { goto: Object.getPrototypeOf(p).goto, reload: Object.getPrototypeOf(p).reload };
    const rawReload = () => raw.reload.call(p);
    const has = () => p.evaluate(() => ({ k: localStorage.getItem('__guard_k'), rec: !!(APP.S.get && APP.S.get('guard_probe')), rs: window.__llaRestored || 0 }));
    /* ۱ */
    await guardedNav(p, async () => { await p.evaluate(() => localStorage.clear()); return rawReload(); }, 'reload (selftest 1: store emptied before the new document)');
    await p.waitForSelector('.nav'); info.t1 = await has();
    chk(info.t1.k === 'v1' && info.t1.rec && info.t1.rs > 0, '1: store emptied before the reload is restored and counted ' + JSON.stringify(info.t1));
    /* ۲ */
    let thrown = '';
    try { await guardedNav(p, async () => { await p.evaluate(() => { localStorage.clear(); window.name = ''; }); return rawReload(); }, 'reload (selftest 2: store and snapshot lost on every try)'); } catch (e) { thrown = String(e.message); }
    info.t2 = thrown.slice(0, 160);
    chk(/^harness invalid \(no page verdict\)/.test(thrown), '2: a store lost on every try fails red «harness invalid», got: ' + thrown);
    /* ۳ */
    await p.evaluate(() => { localStorage.setItem('__guard_k', 'v3'); localStorage.setItem('__guard_k2', 'b'); localStorage.setItem('__guard_k3', 'c'); }); let n = 0;
    await guardedNav(p, async () => { n++; if (n === 1) await p.evaluate(() => { localStorage.clear(); window.name = ''; }); return rawReload(); }, 'reload (selftest 3: lost once, valid on the retry)');
    await p.waitForSelector('.nav'); info.t3 = await has();
    chk(n === 2 && info.t3.k === 'v3', '3: lost on try 1 ⇒ the navigation is redone and valid on try 2 ' + JSON.stringify({ n, t3: info.t3 }));
    /* ۴ (test_idea_v2 در استخرِ دورِ ۳۱): صفحهٔ تازه در همان زمینه پس از بستنِ صفحهٔ پیشین فروشگاهِ خالی می‌بیند ⇒ رونوشتِ گرفته‌شده پیش از بستن برمی‌گردد */
    const q1 = await ctx.newPage(); await q1.goto(FILE); await q1.waitForSelector('.nav');
    await q1.evaluate(() => { localStorage.setItem('__guard_q', 'q1'); localStorage.setItem('__guard_q2', 'x'); });
    await p.close(); await q1.close();
    const q2 = await ctx.newPage(); await q2.addInitScript('(function(){try{if(!sessionStorage.getItem("__sim")){sessionStorage.setItem("__sim","1");localStorage.clear()}}catch(e){}})();');
    await q2.goto(FILE); await q2.waitForSelector('.nav');
    info.t4 = await q2.evaluate(() => ({ q: localStorage.getItem('__guard_q'), rs: window.__llaRestored || 0 }));
    chk(info.t4.q === 'q1' && info.t4.rs > 0, '4: a new page of the context that starts with an empty store gets the store the closed page had ' + JSON.stringify(info.t4));
    const pL = q2;
    /* بدل: پاک‌کردنِ عمدیِ خودِ آزمون پیش از p.reload ِ نگهبانی‌شده */
    await pL.evaluate(() => localStorage.clear()); await pL.reload(); await pL.waitForSelector('.nav');
    info.look = await pL.evaluate(() => ({ k: localStorage.getItem('__guard_k'), q: localStorage.getItem('__guard_q'), rs: window.__llaRestored || 0 }));
    chk(info.look.k === null && info.look.q === null && !info.look.rs, 'look-alike: a store the test itself cleared stays cleared ' + JSON.stringify(info.look));
    const L = fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '';
    info.log = { restored: (L.match(/ restored on /g) || []).length, retry: (L.match(/ retry /g) || []).length, invalid: (L.match(/ INVALID /g) || []).length };
    chk(info.log.restored >= 2 && info.log.retry >= 2 && info.log.invalid === 1, 'LLA_GUARD_LOG counts restores, retries and the invalid navigation ' + JSON.stringify(info.log));
  } catch (e) { errors.push('exception: ' + (e.stack || e)); }
  await b.close(); try { fs.unlinkSync(log); } catch (e) { }
  console.log(JSON.stringify(info, null, 1));
  if (errors.length) { console.log('FAIL:\n' + errors.join('\n')); process.exit(1); } else console.log('OK');
})();
