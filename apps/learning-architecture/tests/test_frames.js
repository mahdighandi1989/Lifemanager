// «🪞 دو قاب» (کمبودِ dc_framing، dc_prospect_loss، dc_financial_biases)، ناظرِ عمومی ۲۰۲۶-۱۲-۳۰: هم‌ارزیِ دو توصیف از خودِ متنِ نشان‌داده‌شده وارسی می‌شود؛ جوابِ اول
// تا نوبتِ دوم پنهان؛ وضعِ عوض‌شده و پولِ جانشین‌ناپذیر شمرده نمی‌شوند؛ آزمونِ علامت با شمارشِ همهٔ حالت‌ها؛ «امروز»؛ ثبت‌گاه‌ها.
const { chromium } = require('playwright');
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

  // ---------- حساب ----------
  const R = await p.evaluate(() => {
    APP.S.loaded = true; const C = APP.frCalc;
    const lat = s => +s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٬/g, '').replace('٫', '.').replace('−', '-');
    const nums = s => (s.match(/−?[۰-۹][۰-۹٬]*(٫[۰-۹]+)?/g) || []).map(lat);
    const sg = (o) => Object.assign({ type: 'frame', kind: 'sg', lo: 0, hi: 600, sure: 200, p: 33, started: '2026-01-01', second: '2026-02-01', r_a: 'قطعی', r_b: 'احتمالی', changed: 'نه' }, o);
    const ac = (o) => Object.assign({ type: 'frame', kind: 'acct', what: 'گوشی', amt: 20, label: 'عیدی', total: 90, started: '2026-01-01', second: '2026-02-01', r_a: 'بله', r_b: 'نه', changed: 'نه', tied: 'نه' }, o);
    // هم‌ارزی از خودِ متن: دارایی اکنون ± عددِ گزینه = همان پیامدِ نهایی در هر دو زبان
    const eq = [sg(), sg({ lo: -50, hi: 1000, sure: 125.5, p: 12.5 }), sg({ lo: 0.1, hi: 0.7, sure: 0.3, p: 60 })].map(c => {
      const a = APP.frText(c, 'a'), l = APP.frText(c, 'b'), now = [nums(a.ask)[0], nums(l.ask)[0]], r = x => Math.round(x * 1e6) / 1e6;
      const ga = nums(a.opts[0][1])[0], lb = nums(l.opts[0][1])[0], ra = nums(a.opts[1][1]), rb = nums(l.opts[1][1]);   // ra: p, d, 100−p · rb: p, 100−p, d
      return [r(now[0] + ga), r(now[1] - lb), c.sure, r(now[0] + ra[1]), now[1], c.hi, r(now[1] - rb[2]), now[0], c.lo, ra[0], rb[0], c.p, r(100 - ra[2]), r(100 - rb[1]), c.p]; });
    const L = [sg(), sg(), sg(), sg({ r_a: 'احتمالی', r_b: 'قطعی' }), sg({ r_b: 'قطعی' }), ac()];
    let t = 0; for (let m = 0; m < 16; m++) { const s = [0, 1, 2, 3].filter(i => m >> i & 1).length; if (Math.max(s, 4 - s) >= 3) t++; }
    return { eq, fin: [APP.frFinals(sg(), 'a'), APP.frFinals(sg(), 'b')].map(x => JSON.stringify([x.sure, x.risky])), ev: C(sg()).ev, empty: C({}).miss.length, emptyA: C({ kind: 'acct' }).miss.length,
      bad: [sg({ sure: 600 }), sg({ sure: 0 }), sg({ lo: 700 }), sg({ p: 0 }), sg({ p: 100 }), ac({ total: 10 }), ac({ amt: 0 })].map(c => C(c).ready),
      sum: APP.frSum(L.concat([sg({ changed: 'بله' }), sg({ changed: '' }), ac({ tied: 'بله' }), sg({ sample: true }), sg({ r_b: '' })])), sign: 100 * t / 16, none: APP.frSum([]),
      v: [sg(), sg({ r_a: 'احتمالی', r_b: 'قطعی' }), sg({ r_b: 'قطعی' }), sg({ changed: 'بله' }), ac(), ac({ tied: 'بله' }), sg({ changed: '' })].map(APP.frVerdict),
      due: [APP.frDue(sg({ r_b: '', changed: '' }), '2026-02-01'), APP.frDue(sg({ r_b: '', changed: '' }), '2026-01-31'), APP.frDue(sg(), '2026-03-01'), APP.frDue(sg({ started: '', r_a: '', r_b: '' }), '2026-03-01')],
      acct: [APP.frText(ac(), 'a').ask, APP.frText(ac(), 'b').ask] };
  });
  R.eq.forEach((x, i) => { for (let j = 0; j < x.length; j += 3) chk(x[j] === x[j + 2] && x[j + 1] === x[j + 2], 'equivalence read from the shown text, case ' + i + ': ' + x); });
  chk(R.fin[0] === R.fin[1] && R.ev === 198, 'same final distribution in both frames; mean 198: ' + R.fin + ' / ' + R.ev);
  chk(R.empty === 4 && R.emptyA === 4, 'missing parts named: ' + R.empty + '/' + R.emptyA);
  chk(R.bad.every(x => !x), 'dominated, reversed, certain or impossible inputs refused: ' + R.bad);
  chk(R.sum.n === 6 && R.sum.k === 5 && R.sum.next === 75 && R.sum.sg.join() === '3,1' && R.sum.acct.join() === '1,0' && R.sum.signSg === R.sign && R.sum.signAcct === 100, 'summary counts only unchanged, fungible, finished, non-sample; sign test = enumeration ' + R.sign + ': ' + JSON.stringify(R.sum));
  chk(R.none.n === 0 && R.none.next === 50 && R.none.signSg === null, 'no data ⇒ 50%, no direction claim');
  chk(/سود گفته شد قطعی/.test(R.v[0]) && /سود گفته شد خطر/.test(R.v[1]) && /ثابت نمی‌کند/.test(R.v[2]) && /عوض شده بود/.test(R.v[3]) && /برچسب تصمیم گرفته/.test(R.v[4]) && /جانشین‌پذیر نیست/.test(R.v[5]) && R.v[6] === '', 'verdicts: ' + JSON.stringify(R.v));
  chk(R.due.join() === 'true,false,false,false', 'due only between first and second answer: ' + R.due);
  chk(/۲۰ از «عیدی»/.test(R.acct[0]) && /۹۰ است/.test(R.acct[1]) && /۷۰ می‌ماند/.test(R.acct[1]) && !/عیدی/.test(R.acct[1]), 'money frame: label gone in the second text: ' + R.acct);

  // ---------- نما ----------
  await p.evaluate(() => { window.__t = '2026-12-30'; APP.today = () => window.__t; APP.go('frames'); }); await p.waitForSelector('#fmT');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  const make = async (t, kind) => { await p.evaluate(() => APP.go('frames')); await p.waitForSelector('#fmT'); await p.fill('#fmT', t); await p.selectOption('#fmK', kind); await p.click('text=نوشتنِ عددها'); await p.waitForSelector('#fm_second'); };
  await make('زمین', 'sg');
  chk(await p.evaluate(() => /مانده: بدترین پیامد/.test(document.querySelector('.fm-miss').innerText) && !document.querySelector('.fm-ask')), 'incomplete ⇒ named, nothing asked');
  await fill('#fm_unit', 'میلیون تومان'); await fill('#fm_sure', '2000'); await fill('#fm_hi', '6000'); await fill('#fm_lo', '0'); await fill('#fm_p', '40');
  await fill('#fm_second', '2026-12-30');
  chk(await p.evaluate(() => !!document.querySelector('.fm-second') && !document.querySelector('#fm_start')), 'second turn today ⇒ refused');
  await fill('#fm_second', '2027-01-20'); await p.click('#fm_start');
  chk(await p.evaluate(() => document.querySelectorAll('.fm-ask').length === 1 && document.querySelector('.fm-ask').dataset.f === 'a' && /۲٬۰۰۰ میلیون تومان قطعی به دست/.test(document.querySelector('.fm-ask').innerText)), 'first test asks the gain wording only');
  await p.screenshot({ path: (process.env.SHOT || '/tmp/frames.png').replace('.png', '-ask.png'), fullPage: true });
  await p.click('.fm-ask [data-v="قطعی"]'); await p.waitForSelector('.fm-wait');
  const w = await p.evaluate(() => ({ hidden: !/به دست می‌آوری|از دست می‌دهی/.test(document.querySelector('#main').innerText), lock: ['unit', 'sure', 'hi', 'lo', 'p'].every(x => document.querySelector('#fm_' + x).disabled), notDue: !APP.dueList().some(x => /🪞/.test(x.txt)) }));
  chk(Object.values(w).every(Boolean), 'waiting: answer hidden, numbers locked, not yet in «امروز»: ' + JSON.stringify(w));
  await p.evaluate(() => { window.__t = '2027-01-20'; }); chk(await p.evaluate(() => APP.dueList().some(x => /🪞 نوبتِ دومِ «زمین»/.test(x.txt))), 'due on the day');
  await p.evaluate(() => APP.go('frames', APP.S.all('frame')[0].id)); await p.waitForSelector('.fm-ask');
  chk(await p.evaluate(() => document.querySelector('.fm-ask').dataset.f === 'b' && /۴٬۰۰۰ میلیون تومان قطعی از دست/.test(document.querySelector('.fm-ask').innerText)), 'second turn asks the loss wording');
  await p.click('.fm-ask [data-v="احتمالی"]'); await p.waitForSelector('#fm_changed');
  chk(await p.evaluate(() => !document.querySelector('.fm-res')), 'no verdict before «did the situation change?»');
  await p.selectOption('#fm_changed', 'نه'); await p.waitForSelector('.fm-res');
  const v = await p.evaluate(() => ({ res: /کلمه‌ها تصمیم گرفته بودند/.test(document.querySelector('.fm-res').innerText), same: /قطعی ⇒ ۲٬۰۰۰؛ احتمالی ⇒ با ۴۰٪ ۶٬۰۰۰ و با ۶۰٪ ۰/.test(document.querySelector('.fm-same').innerText), due: !APP.dueList().some(x => /🪞/.test(x.txt)), rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl',
    labelled: [...document.querySelectorAll('#main input, #main select')].every(el => el.getAttribute('aria-label') || (el.id && document.querySelector('label[for="' + el.id + '"]'))) }));
  chk(Object.values(v).every(Boolean), 'verdict, equal finals shown, out of «امروز», RTL, labelled: ' + JSON.stringify(v));
  await p.screenshot({ path: process.env.SHOT || '/tmp/frames.png', fullPage: true });
  // دومین آزمونِ همین نوع با زبانِ زیان آغاز می‌شود؛ نوعِ پول شمارشِ خودش را دارد
  await make('خانه', 'sg'); for (const [k, x] of [['sure', '5'], ['hi', '10'], ['lo', '1'], ['p', '50']]) await fill('#fm_' + k, x); await fill('#fm_second', '2027-02-20'); await p.click('#fm_start');
  chk(await p.evaluate(() => document.querySelector('.fm-ask').dataset.f === 'b'), 'order alternates');
  await make('گوشی', 'acct'); await fill('#fm_what', 'گوشی'); await fill('#fm_amt', '20'); await fill('#fm_label', 'عیدی'); await fill('#fm_total', '90'); await fill('#fm_second', '2027-02-20'); await p.click('#fm_start');
  chk(await p.evaluate(() => document.querySelector('.fm-ask').dataset.f === 'a' && /عیدی/.test(document.querySelector('.fm-ask').innerText)), 'money kind counts its own order');
  await p.click('.fm-ask [data-v="بله"]'); await p.evaluate(() => { window.__t = '2027-02-20'; APP.render(); }); await p.waitForSelector('.fm-ask[data-f="b"]'); await p.click('.fm-ask [data-v="نه"]'); await p.waitForSelector('#fm_tied'); await p.selectOption('#fm_changed', 'نه');
  chk(await p.evaluate(() => !document.querySelector('.fm-res')), 'money: also needs the fungibility answer'); await p.selectOption('#fm_tied', 'نه'); await p.waitForSelector('.fm-res');
  await p.evaluate(() => APP.go('frames')); await p.waitForSelector('.fm-rate');
  chk(await p.evaluate(() => /در ۲ از ۲ آزمون/.test(document.querySelector('.fm-rate').innerText) && document.querySelectorAll('.fm-dir').length === 2), 'summary: 2 of 2');
  await p.screenshot({ path: (process.env.SHOT || '/tmp/frames.png').replace('.png', '-sum.png'), fullPage: true });

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => { const g = APP.GRAPH.build(), id = APP.S.all('frame').find(x => APP.frCalc(x).closed).id, k = 'frame:' + id, nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a), F = ['dc_framing', 'dc_prospect_loss', 'dc_financial_biases'].map(x => APP.SYST.find(x).a);
    return { nav: [APP.NAV, APP.EPI_NAV].every(a => a.some(n => Array.isArray(n) && n[0] === 'frames')), meta: !!APP.VIEW_META.frames.what, node: !!g.nodes[k], toView: nb.includes('view:frames'), tool: F.every(a => a.tools.includes('view:frames') && !a.gap_fa && APP.SYST.stage(a) === 4 && APP.SYST.uses(a).n === 2), man: /frames/.test(APP.ASSIST.manifest()) }; });
  chk(Object.values(reg).every(Boolean), 'menu, VIEW_META, graph, territory, assistant manifest: ' + JSON.stringify(reg));

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
