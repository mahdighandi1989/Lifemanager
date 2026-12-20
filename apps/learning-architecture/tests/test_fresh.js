// «✂️ از صفر» (کمبودِ dc_sunk_cost، ناظرِ عمومی ۲۰۲۶-۱۲-۰۶):
// قضیه — هزینهٔ برنگشتنی از همهٔ شاخه‌ها یکسان کم می‌شود ⇒ رتبه‌بندی فقط با «سودِ آینده − هزینهٔ آینده»؛ بخشِ برگشت‌پذیر هزینهٔ ازدست‌رفته نیست
// (سقف = خودِ مبلغ)؛ گرایشِ پایین‌تر از بهترین و ناهمخوانیِ «از صفر» با گرایش ⇒ هشدار؛ برابری ⇒ بی هشدار (بی آستانه)؛ پیامدِ پنهان ⇒ یادآوری که آینده است؛
// فرم با برچسب و RTL؛ منو، VIEW_META، گراف، تور و قلمرو.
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
    APP.S.loaded = true; const C = APP.freshCalc;
    const opts = [{ t: 'ادامه', gain: '30', cost: '25' }, { t: 'رهاکردن', gain: '12', cost: '0' }];
    return {
      base: C({ sunk: [{ t: 'شهریه', amt: '40', back: '10' }], opts }),
      over: C({ sunk: [{ t: 'x', amt: '5', back: '9' }], opts: [] }),
      persian: C({ sunk: [{ t: 'x', amt: '۴۰٬۰۰۰', back: '' }], opts: [{ t: 'الف', gain: '۷٫۵', cost: '' }] }),
      leanBad: C({ sunk: [{ t: 'x', amt: '100' }], opts, lean: '0', fresh: '1' }),
      leanOk: C({ opts, lean: '1', fresh: '1' }),
      tie: C({ opts: [{ t: 'الف', gain: '10', cost: '0' }, { t: 'ب', gain: '15', cost: '5' }], lean: '0' }),
      unnamed: C({ opts: [{ t: '', gain: '99' }, { t: 'ب', gain: '1' }] })
    };
  });
  chk(calc.base.sunk === 30 && calc.base.back === 10, 'unrecoverable = amount − recoverable: ' + JSON.stringify(calc.base));
  chk(calc.base.opts[0].net === 5 && calc.base.opts[1].net === 12 && calc.base.best.join() === '1', 'ranking by future net only (sunk not subtracted): ' + JSON.stringify(calc.base.opts));
  chk(calc.over.sunk === 0 && calc.over.back === 5, 'recoverable is capped at the amount spent');
  chk(calc.persian.sunk === 40000 && calc.persian.opts[0].net === 7.5, 'Persian digits/separators read: ' + JSON.stringify(calc.persian));
  chk(calc.leanBad.warn.length === 2 && calc.leanBad.leanBelow === -7 && calc.leanBad.freshDiff, 'leaning below best + fresh ≠ lean ⇒ two warnings: ' + JSON.stringify(calc.leanBad.warn));
  chk(calc.leanOk.warn.length === 0, 'leaning on the best ⇒ no warning');
  chk(calc.tie.best.join() === '0,1' && calc.tie.warn.length === 0, 'a tie is not a warning (no threshold): ' + JSON.stringify(calc.tie));
  chk(calc.unnamed.opts.length === 1, 'an unnamed option is not counted');

  // ---------- نما ----------
  await p.evaluate(() => APP.go('fresh'));
  await p.waitForSelector('#frT');
  await p.fill('#frT', 'ادامهٔ این رشته');
  await p.click('text=ساختنِ کاربرگ');
  await p.waitForSelector('.fr-opt');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  await fill('[aria-label="هزینهٔ گذشتهٔ ۱"]', 'شهریهٔ دو ترم');
  await fill('[aria-label="مقدارِ هزینهٔ گذشتهٔ ۱"]', '40');
  await fill('[aria-label="بخشِ برگشت‌پذیرِ هزینهٔ گذشتهٔ ۱"]', '10');
  await fill('[aria-label="سودِ آیندهٔ گزینهٔ ۱"]', '30');
  await fill('[aria-label="هزینهٔ آیندهٔ گزینهٔ ۱"]', '25');
  await fill('[aria-label="سودِ آیندهٔ گزینهٔ ۲"]', '12');
  await fill('[aria-label="پیامدِ آیندهٔ دیگرِ گزینهٔ ۱"]', 'قولی که به پدرم دادم');
  await p.selectOption('#fr_fresh', '1'); await p.waitForSelector('#fr_lean');
  await p.selectOption('#fr_lean', '0'); await p.waitForSelector('.fr-warn');
  const v = await p.evaluate(() => {
    const t = document.getElementById('main').innerText, r = APP.S.all('fresh')[0];
    const labelled = [...document.querySelectorAll('#main input, #main select')].every(el => el.getAttribute('aria-label') || el.getAttribute('placeholder') || (el.id && document.querySelector('label[for="' + el.id + '"]')));
    return { best: /«رهاکردن»/.test(document.querySelector('.fr-bestline').innerText), sunk: /۳۰/.test(document.querySelector('.fr-sunktotal').innerText),
      warns: document.querySelectorAll('.fr-warn').length, hidden: /قولی که به پدرم دادم/.test((document.querySelector('.fr-hidden') || {}).innerText || ''),
      bestRow: document.querySelector('.fr-opt[data-i="1"]').classList.contains('fr-best'),
      saved: r && r.sunk[0].amt === '40' && r.opts[0].gain === '30' && r.lean === '0' && r.fresh === '1', rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl', labelled, t };
  });
  chk(v.best && v.bestRow, 'view names the best option by future net and marks its row');
  chk(v.sunk, 'unrecoverable total shown (40 − 10 = 30)');
  chk(v.warns === 2, 'both warnings shown in the view: ' + v.warns);
  chk(v.hidden, 'a written hidden consequence is echoed as future, not past');
  chk(v.saved, 'form values saved on change');
  chk(v.rtl && v.labelled, 'page is RTL and every field is labelled (assistant can drive it)');
  await p.selectOption('#fr_chose', 'رهاکردن');
  chk(await p.evaluate(() => APP.S.all('fresh')[0].chose === 'رهاکردن'), 'decision recorded');

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => {
    const nav = (APP.NAV || []).concat(APP.EPI_NAV || []).some(n => Array.isArray(n) && n[0] === 'fresh');
    const g = APP.GRAPH.build(), id = APP.S.all('fresh')[0].id, k = 'fresh:' + id;
    const nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a);
    const f = APP.SYST.find('dc_sunk_cost');
    return { nav, meta: !!(APP.VIEW_META.fresh && APP.VIEW_META.fresh.what), node: !!g.nodes[k], toView: nb.includes('view:fresh'),
      tool: !!(f && f.a.tools.includes('view:fresh') && APP.SYST.tool('view:fresh')), gap: f && !f.a.gap_fa, man: /fresh/.test(APP.ASSIST.manifest()) };
  });
  chk(reg.nav, 'menu entry under «🧰 ابزارهای ذهن»');
  chk(reg.meta, 'VIEW_META.fresh exists (assistant knows the view)');
  chk(reg.node && reg.toView, 'fresh record is on the shared graph, linked to its view');
  chk(reg.tool && reg.gap, 'dc_sunk_cost lists view:fresh and its gap is closed');
  chk(reg.man, 'assistant manifest mentions the view');
  await p.screenshot({ path: process.env.SHOT || '/tmp/fresh.png', fullPage: true });

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
