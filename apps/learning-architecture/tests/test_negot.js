// «🤝 کاربرگِ مذاکره» (کمبودِ sc_negotiation، ناظرِ عمومی ۲۰۲۶-۱۲-۰۲):
// محدودهٔ توافق = هم‌پوشانیِ دو حد (قضیه، هر دو نقش)؛ هم‌پوشانیِ تهی ⇒ «ممکن نیست» با سه راه؛ حدِ بدتر از جایگزین ⇒ هشدار (A0)؛
// پیشنهادِ اولِ طرفِ مقابل ⇒ سه لنگرشکن کنارش؛ معاملهٔ بُرد‌بُرد فقط از ترتیبِ برعکسِ اولویت‌ها (بی آستانه)؛ فرم با برچسب؛ منو، VIEW_META، گراف و قلمرو.
const { chromium } = require('./lla_boot.js');
const path = require('path');
const FILE = 'file://' + path.join(__dirname, '..', 'dist', 'learning-architecture.html');
(async () => {
  const b = await chromium.launch(); const errors = [];
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/fonts|ERR_|net::/.test(m.text())) errors.push('console: ' + m.text()); });
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  const chk = (c, m) => { if (!c) errors.push(m); };
  await p.goto(FILE); await p.waitForSelector('.nav');

  const calc = await p.evaluate(() => {
    APP.S.loaded = true; const C = APP.negCalc;
    return {
      sellZ: C({ role: 'sell', res: '40', theirRes: '50' }).zopa,
      buyZ: C({ role: 'buy', res: '50', theirRes: '40' }).zopa,
      sellNone: C({ role: 'sell', res: '60', theirRes: '50' }),
      buyNone: C({ role: 'buy', res: '30', theirRes: '45' }),
      persian: C({ role: 'sell', res: '۴۰٫۵', theirRes: '۵۰٬۰۰۰' }).zopa,
      batnaWarnSell: C({ role: 'sell', res: '30', batnaVal: '35' }).warn.length,
      batnaOkSell: C({ role: 'sell', res: '40', batnaVal: '35' }).warn.length,
      batnaWarnBuy: C({ role: 'buy', res: '60', batnaVal: '55' }).warn.length,
      trades: C({ role: 'sell', issues: [{ t: 'دورکاری', me: 5, them: 2 }, { t: 'روزِ شروع', me: 1, them: 4 }, { t: 'عنوان', me: 3, them: 3 }] }).trades,
      noTrades: C({ role: 'sell', issues: [{ t: 'الف', me: 5, them: 5 }, { t: 'ب', me: 1, them: 1 }] }).trades.length,
      finalBad: C({ role: 'sell', res: '40', outcome: 'توافق شد', final: '38' }).finalOk,
      finalOk: C({ role: 'buy', res: '50', outcome: 'توافق شد', final: '48' }).finalOk
    };
  });
  chk(calc.sellZ && calc.sellZ.lo === 40 && calc.sellZ.hi === 50, 'seller ZOPA = [my reservation, their reservation]: ' + JSON.stringify(calc.sellZ));
  chk(calc.buyZ && calc.buyZ.lo === 40 && calc.buyZ.hi === 50, 'buyer ZOPA = [their reservation, my reservation]: ' + JSON.stringify(calc.buyZ));
  chk(calc.sellNone.zopa === null && calc.sellNone.gap === 10, 'no overlap ⇒ empty ZOPA with gap (seller): ' + JSON.stringify(calc.sellNone));
  chk(calc.buyNone.zopa === null && calc.buyNone.gap === 15, 'no overlap ⇒ empty ZOPA with gap (buyer): ' + JSON.stringify(calc.buyNone));
  chk(calc.persian && calc.persian.lo === 40.5 && calc.persian.hi === 50000, 'Persian digits and separators are read: ' + JSON.stringify(calc.persian));
  chk(calc.batnaWarnSell === 1 && calc.batnaOkSell === 0 && calc.batnaWarnBuy === 1, 'reservation worse than BATNA ⇒ warning (A0), both roles');
  chk(calc.trades.length === 3 && calc.trades.some(x => x.get === 'دورکاری' && x.give === 'روزِ شروع') && !calc.trades.some(x => x.give === 'دورکاری'), 'logrolling only from reversed priority order: ' + JSON.stringify(calc.trades));
  chk(calc.noTrades === 0, 'same priority order ⇒ no win-win trade');
  chk(calc.finalBad === false && calc.finalOk === true, 'final deal checked against own reservation');

  // ---------- نما: ساختن از فرم، حساب، لنگر ----------
  await p.evaluate(() => APP.go('negot'));
  await p.waitForSelector('#ngT');
  await p.fill('#ngT', 'حقوقِ کارِ تازه'); await p.selectOption('#ngR', 'sell');
  await p.click('text=ساختنِ کاربرگ');
  await p.waitForSelector('#ng_res');
  for (const [id, v] of [['ng_batna', 'پیشنهادِ شرکتِ دیگر'], ['ng_batnaVal', '35'], ['ng_res', '40'], ['ng_target', '55'], ['ng_theirBatna', 'کارجوی دیگر'], ['ng_theirRes', '50'], ['ng_firstOffer', '42']]) {
    await p.fill('#' + id, v); await p.dispatchEvent('#' + id, 'change'); await p.waitForSelector('#' + id);
  }
  await p.selectOption('#ng_firstBy', 'them'); await p.waitForSelector('.ng-anchor');
  const v = await p.evaluate(() => {
    const t = document.getElementById('main').innerText, r = APP.S.all('negot')[0];
    const labelled = [...document.querySelectorAll('#main input, #main select')].every(el => el.getAttribute('aria-label') || el.getAttribute('placeholder') || (el.id && document.querySelector('label[for="' + el.id + '"]')));
    return { zopa: !!document.querySelector('.ng-zopa') && /۴۰ تا ۵۰/.test(t), anchor: /کارجوی دیگر/.test(document.querySelector('.ng-anchor').innerText) && /۵۵/.test(document.querySelector('.ng-anchor').innerText),
      saved: r && r.res === '40' && r.theirRes === '50' && r.firstBy === 'them', rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl', labelled };
  });
  chk(v.zopa, 'view shows the ZOPA 40–50');
  chk(v.anchor, 'their first offer ⇒ the three anchor-breakers (their BATNA, their reservation, my target) beside it');
  chk(v.saved, 'form values saved on change');
  chk(v.rtl && v.labelled, 'page is RTL and every field is labelled (assistant can drive it)');
  // هم‌پوشانیِ تهی
  await p.fill('#ng_theirRes', '38'); await p.dispatchEvent('#ng_theirRes', 'change'); await p.waitForSelector('.ng-nozopa');

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => {
    const nav = (APP.NAV || []).concat(APP.EPI_NAV || []).some(n => Array.isArray(n) && n[0] === 'negot');
    const g = APP.GRAPH.build(), id = APP.S.all('negot')[0].id, k = 'negot:' + id;
    const nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a);
    const f = APP.SYST.find('sc_negotiation');
    return { nav, meta: !!(APP.VIEW_META.negot && APP.VIEW_META.negot.what), node: !!g.nodes[k], toView: nb.includes('view:negot'),
      tool: !!(f && f.a.tools.includes('view:negot') && APP.SYST.tool('view:negot')), gap: f && !f.a.gap_fa, man: /negot/.test(APP.ASSIST.manifest()) };
  });
  chk(reg.nav, 'menu entry under «🧰 ابزارهای ذهن»');
  chk(reg.meta, 'VIEW_META.negot exists (assistant knows the view)');
  chk(reg.node && reg.toView, 'negot record is on the shared graph, linked to its view');
  chk(reg.tool && reg.gap, 'sc_negotiation lists view:negot and its gap is closed');
  chk(reg.man, 'assistant manifest mentions the view');

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
