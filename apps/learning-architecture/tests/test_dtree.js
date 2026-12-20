// «🌳 درختِ تصمیم» (کمبودِ dc_expected_utility، ناظرِ عمومی ۲۰۲۶-۱۲-۰۹):
// قضیه‌ها — (۱) جمعِ احتمالِ حالت‌ها ۱۰۰٪ وگرنه EU گزارش نمی‌شود و هشدار؛ (۲) چیرگی بی نیاز به احتمال (≥ در همه، > در یکی)؛ برابریِ کامل چیرگی نیست؛
// (۳) ارزشِ اطلاعاتِ کامل = Σp·max − maxEU ≥ ۰ و صفر وقتی یک گزینه در همه بهترین است؛ گرایشِ زیرِ چیرگی ⇒ هشدار؛ گرایشِ زیرِ بیشینه ⇒ عدد، نه «خطا»؛
// برابری ⇒ بی هشدار (بی آستانه)؛ فرم با برچسب و RTL؛ منو، VIEW_META، گراف، تور و قلمرو.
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
    APP.S.loaded = true; const C = APP.dtreeCalc;
    const states = [{ t: 'رشد', p: '60' }, { t: 'رکود', p: '40' }];
    const opts = [{ t: 'کارِ تازه', u: { 0: '100', 1: '20' } }, { t: 'ماندن', u: { 0: '50', 1: '50' } }, { t: 'بدتر', u: { 0: '40', 1: '50' } }];
    return {
      base: C({ states, opts }),
      bad: C({ states: [{ t: 'الف', p: '60' }, { t: 'ب', p: '30' }], opts }),
      neg: C({ states: [{ t: 'الف', p: '120' }, { t: 'ب', p: '-20' }], opts }),
      persian: C({ states: [{ t: 'الف', p: '۲۵' }, { t: 'ب', p: '۷۵' }], opts: [{ t: 'x', u: { 0: '۱٬۰۰۰', 1: '۲۰۰' } }] }),
      noP: C({ states: [{ t: 'الف', p: '' }, { t: 'ب', p: '' }], opts, lean: '2' }),
      equal: C({ states, opts: [{ t: 'a', u: { 0: '5', 1: '5' } }, { t: 'b', u: { 0: '5', 1: '5' } }], lean: '1' }),
      allBest: C({ states, opts: [{ t: 'a', u: { 0: '9', 1: '9' } }, { t: 'b', u: { 0: '1', 1: '2' } }] }),
      leanLow: C({ states, opts: opts.slice(0, 2), lean: '1' }),
      leanBest: C({ states, opts: opts.slice(0, 2), lean: '0' }),
      tie: C({ states: [{ t: 'الف', p: '50' }, { t: 'ب', p: '50' }], opts: [{ t: 'a', u: { 0: '10', 1: '0' } }, { t: 'b', u: { 0: '0', 1: '10' } }], lean: '1' }),
      unnamed: C({ states, opts: [{ t: '', u: { 0: '999', 1: '999' } }, { t: 'b', u: { 0: '1', 1: '1' } }] })
    };
  });
  const eu = (k, i) => (k.opts.filter(o => o.i === i)[0] || {}).eu;
  chk(calc.base.probOk && eu(calc.base, 0) === 68 && eu(calc.base, 1) === 50 && calc.base.best.join() === '0', 'EU = Σp·u: ' + JSON.stringify(calc.base.opts));
  chk(calc.base.dom.length === 1 && calc.base.dom[0].by === 1 && calc.base.dom[0].of === 2, 'dominance found (ماندن over بدتر): ' + JSON.stringify(calc.base.dom));
  chk(calc.base.evpi === 12, 'EVPI = 0.6·100 + 0.4·50 − 68 = 12: ' + calc.base.evpi);
  chk(!calc.bad.probOk && calc.bad.sum === 90 && eu(calc.bad, 0) == null && calc.bad.warn.some(w => /۹۰/.test(w)), 'probabilities not summing to 100 ⇒ no EU + warning');
  chk(!calc.neg.probOk && calc.neg.warn.some(w => /منفی/.test(w)), 'negative probability rejected even if the sum is 100');
  chk(calc.persian.probOk && eu(calc.persian, 0) === 400, 'Persian digits/separators read: ' + JSON.stringify(calc.persian.opts));
  chk(calc.noP.dom.length === 1 && calc.noP.best.length === 0 && calc.noP.warn.some(w => /چیرگیِ/.test(w)), 'dominance needs no probabilities; leaning on a dominated option ⇒ warning');
  chk(calc.equal.dom.length === 0 && calc.equal.warn.length === 0, 'identical options: no dominance, no warning');
  chk(calc.allBest.evpi === 0, 'one option best in every state ⇒ EVPI 0');
  chk(calc.leanLow.warn.length === 1 && calc.leanLow.leanGap === 18 && !/خطاست/.test(calc.leanLow.warn[0]), 'leaning below max EU ⇒ number, not «error»');
  chk(calc.leanBest.warn.length === 0, 'leaning on the max ⇒ no warning');
  chk(calc.tie.best.join() === '0,1' && calc.tie.warn.length === 0, 'tie ⇒ no warning (no threshold)');
  chk(calc.unnamed.opts.length === 1, 'an unnamed option is not counted');

  // ---------- نما ----------
  await p.evaluate(() => APP.go('dtree'));
  await p.waitForSelector('#dtT');
  await p.fill('#dtT', 'پذیرفتنِ کارِ تازه');
  await p.click('text=ساختنِ جدول');
  await p.waitForSelector('.dt-state');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  await fill('[aria-label="حالتِ ۱"]', 'رشد');
  await fill('[aria-label="احتمالِ حالتِ ۱"]', '60');
  await fill('[aria-label="حالتِ ۲"]', 'رکود');
  await fill('[aria-label="احتمالِ حالتِ ۲"]', '30');
  chk(await p.evaluate(() => /۹۰/.test(document.querySelector('.dt-sum').innerText) && !!document.querySelector('.dt-warn')), 'sum shown and warned while ≠ 100');
  await fill('[aria-label="احتمالِ حالتِ ۲"]', '40');
  await fill('[aria-label="گزینهٔ ۱"]', 'کارِ تازه');
  await fill('[aria-label="گزینهٔ ۲"]', 'ماندن');
  await fill('[aria-label="پیامدِ گزینهٔ ۱ در حالتِ ۱"]', '100');
  await fill('[aria-label="پیامدِ گزینهٔ ۱ در حالتِ ۲"]', '20');
  await fill('[aria-label="پیامدِ گزینهٔ ۲ در حالتِ ۱"]', '50');
  await fill('[aria-label="پیامدِ گزینهٔ ۲ در حالتِ ۲"]', '50');
  await p.click('text=+ گزینهٔ دیگر'); await p.waitForSelector('[aria-label="گزینهٔ ۳"]');
  await fill('[aria-label="گزینهٔ ۳"]', 'بدتر');
  await fill('[aria-label="پیامدِ گزینهٔ ۳ در حالتِ ۱"]', '40');
  await fill('[aria-label="پیامدِ گزینهٔ ۳ در حالتِ ۲"]', '50');
  await p.selectOption('#dt_lean', '1'); await p.waitForSelector('.dt-warn');
  const v = await p.evaluate(() => {
    const r = APP.S.all('dtree')[0];
    const labelled = [...document.querySelectorAll('#main input, #main select')].every(el => el.getAttribute('aria-label') || el.getAttribute('placeholder') || (el.id && document.querySelector('label[for="' + el.id + '"]')));
    return { best: /«کارِ تازه»/.test(document.querySelector('.dt-bestline').innerText) && /۶۸/.test(document.querySelector('.dt-bestline').innerText),
      bestRow: document.querySelector('.dt-opt[data-i="0"]').classList.contains('dt-best'), domRow: document.querySelector('.dt-opt[data-i="2"]').classList.contains('dt-dominated'),
      domLine: /«ماندن» بر «بدتر»/.test((document.querySelector('.dt-domline') || {}).innerText || ''), evpi: /۱۲/.test((document.querySelector('.dt-evpi') || {}).innerText || ''),
      warns: document.querySelectorAll('.dt-warn').length, sumOk: /✓/.test(document.querySelector('.dt-sum').innerText),
      saved: r && r.states[1].p === '40' && r.opts[0].u[1] === '20' && r.lean === '1', rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl', labelled };
  });
  chk(v.best && v.bestRow, 'view names the max-EU option (68) and marks its row');
  chk(v.domRow && v.domLine, 'dominated option marked and explained');
  chk(v.evpi, 'EVPI shown (12)');
  chk(v.sumOk && v.warns === 1, 'sum = 100 ✓; one lean warning: ' + v.warns);
  chk(v.saved, 'form values saved on change');
  chk(v.rtl && v.labelled, 'page is RTL and every field is labelled (assistant can drive it)');
  await p.selectOption('#dt_chose', 'کارِ تازه'); await p.selectOption('#dt_happened', 'رکود');
  chk(await p.evaluate(() => { const r = APP.S.all('dtree')[0]; return r.chose === 'کارِ تازه' && r.happened === 'رکود'; }), 'decision and the state that happened recorded');

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => {
    const nav = (APP.NAV || []).concat(APP.EPI_NAV || []).some(n => Array.isArray(n) && n[0] === 'dtree');
    const g = APP.GRAPH.build(), id = APP.S.all('dtree')[0].id, k = 'dtree:' + id;
    const nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a);
    const f = APP.SYST.find('dc_expected_utility');
    return { nav, meta: !!(APP.VIEW_META.dtree && APP.VIEW_META.dtree.what), node: !!g.nodes[k], toView: nb.includes('view:dtree'),
      tool: !!(f && f.a.tools.includes('view:dtree') && APP.SYST.tool('view:dtree')), gap: f && !f.a.gap_fa, man: /dtree/.test(APP.ASSIST.manifest()) };
  });
  chk(reg.nav, 'menu entry under «🧰 ابزارهای ذهن»');
  chk(reg.meta, 'VIEW_META.dtree exists (assistant knows the view)');
  chk(reg.node && reg.toView, 'dtree record is on the shared graph, linked to its view');
  chk(reg.tool && reg.gap, 'dc_expected_utility lists view:dtree and its gap is closed');
  chk(reg.man, 'assistant manifest mentions the view');
  await p.screenshot({ path: process.env.SHOT || '/tmp/dtree.png', fullPage: true });

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
