// «📓 دفترِ تصمیم» (کمبودِ dc_decision_review و dc_regret)، ناظرِ عمومی ۲۰۲۶-۱۲-۲۷: بخش‌های مانده نام برده می‌شوند؛ قفل ⇒ فقط‌خواندنی؛ روش جدا از نتیجه داوری
// می‌شود (چهار خانه)؛ جمع‌بندی = نرخِ نشدن، میانگین، Brier، (k+1)/(n+2) و دُمِ دقیقِ «شمارِ شدن» (با شمارشِ همهٔ حالت‌ها سنجیده)؛ «امروز»؛ کارنامه؛ ثبت‌گاه‌ها؛
// و رقمِ فارسی از صفحه‌کلیدِ لمسی (composition) در فیلدِ عددی.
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
    APP.S.loaded = true; const C = APP.djCalc;
    const mk = (pr, outcome, q1 = 'نه', o = {}) => Object.assign({ type: 'djour', locked: '2026-01-01', opts: ['الف', 'ب'], chosen: 'الف', whys: ['د'], success: 's', check: '2026-02-01', p: pr, outcome, q1, q2: 'نه', q3: 'نه' }, o);
    const L = [mk(80, 'نشد'), mk(80, 'شد', 'بله'), mk(60, 'نشد', 'بله'), mk(90, 'شد'), mk(70, 'نشد')];
    // دُم با شمارشِ مستقیمِ ۲^۵ حالت، مستقل از کدِ صفحه
    const ps = L.map(x => x.p / 100), k = 2; let tail = 0;
    for (let m = 0; m < 32; m++) { let pr = 1, s = 0; ps.forEach((q, i) => { if (m >> i & 1) { pr *= q; s++; } else pr *= 1 - q; }); if (s <= k) tail += pr; }
    return { empty: C({}), ready: C(mk(60, '')), one: C({ opts: ['الف'], chosen: 'الف', p: 100, fear: 'بله' }), bad: [APP.djP(101), APP.djP(-1), APP.djP('x'), APP.djP(0)], gone: C(mk(60, '', 'نه', { chosen: 'ج' })).miss,
      sum: APP.djSum(L.concat([mk(50, ''), mk(50, 'شد', ''), mk(50, 'شد', 'نه', { locked: '' }), mk(50, 'شد', 'نه', { sample: true })])), tail: Math.round(1000 * tail) / 10, none: APP.djSum([]), hi: APP.djSum([mk(50, 'شد'), mk(50, 'شد')]),
      v: [mk(80, 'نشد', 'نه', { regNow: 'بله' }), mk(80, 'شد', 'بله'), mk(80, 'نشد', 'بله', { regNow: 'بله' }), mk(80, 'شد'), mk(80, '')].map(APP.djVerdict),
      due: [APP.djDue(mk(50, ''), '2026-02-01'), APP.djDue(mk(50, 'شد'), '2026-02-02'), APP.djDue(mk(50, 'شد', ''), '2026-02-02'), APP.djDue(mk(50, '', 'نه', { locked: '' }), '2026-02-02'), APP.djDue(mk(50, ''), '2026-01-31')] };
  });
  chk(!R.empty.ready && R.empty.miss.length === 5, 'empty: five parts named: ' + R.empty.miss);
  chk(R.ready.ready && !R.ready.closed && R.gone.join() === 'گزینهٔ انتخاب‌شده', 'complete ⇒ ready; a chosen option that no longer exists is missing');
  chk(R.one.warn.length === 4, 'one option, 100%, unknown empty, postponing ⇒ four warnings: ' + R.one.warn.length);
  chk(R.bad.join() === ',,,0', 'probability outside 0..100 refused: ' + JSON.stringify(R.bad));
  const s = R.sum;
  chk(s.n === 5 && s.k === 2 && s.fail === 60 && s.mean === 76 && s.rate === 40 && s.next === 42.9, 'unlocked, open, half-reviewed and sample records are not counted: ' + JSON.stringify(s));
  chk(s.brier === 0.308 && s.low && s.tail === R.tail, 'Brier 0.308; tail equals brute-force enumeration ' + R.tail + ': ' + s.tail + ' / ' + s.brier);
  chk(JSON.stringify(s.cells) === '{"ss":1,"sf":2,"fs":1,"ff":1}' && Object.values(s.flaws).join() === '2' && s.groups.map(g => [g.p, g.k, g.n].join('/')).join() === '60/0/1,70/0/1,80/1/2,90/1/1', 'process × outcome table, flaws, groups: ' + JSON.stringify([s.cells, s.flaws, s.groups]));
  chk(R.none.n === 0 && R.none.next === 50 && !R.hi.low && R.hi.tail === 25, 'no data ⇒ 50%; two of two at 50% ⇒ upper tail 25%');
  chk(/ایرادی نداشت، ولی نتیجه نشد.*۲۰٪.*نه از تصمیم/.test(R.v[0]) && /نتیجه خوب شد، ولی روش ایراد داشت/.test(R.v[1]) && /همین را برای تصمیمِ بعدی عوض کن.*جای درست‌کردن/.test(R.v[2]) && /ثابت نمی‌کند/.test(R.v[3]) && R.v[4] === '', 'four verdicts: outcome never decides the process: ' + JSON.stringify(R.v));
  chk(R.due.join() === 'true,false,true,false,false', 'due when locked, reached and not fully reviewed: ' + R.due);

  // ---------- نما ----------
  await p.evaluate(() => APP.go('djour')); await p.waitForSelector('#djT');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  const pick = async (sel, v) => { await p.selectOption(sel, v); await p.waitForTimeout(30); };
  await p.fill('#djT', 'کارِ تازه'); await p.click('text=بازکردنِ صفحهٔ تصمیم'); await p.waitForSelector('#dj_p');
  chk(await p.evaluate(() => document.querySelector('#dj_lock').disabled && /مانده: گزینهٔ انتخاب‌شده/.test(document.querySelector('.dj-miss').innerText)), 'incomplete ⇒ named, lock disabled');
  await fill('[aria-label="گزینهٔ ۱"]', 'بپذیرم'); await fill('[aria-label="گزینهٔ ۲"]', 'بمانم'); await pick('#dj_chosen', 'بپذیرم');
  await fill('[aria-label="دلیلِ ۱"]', 'حقوقِ بیشتر'); await fill('#dj_unknown', 'مدیر چطور است'); await fill('#dj_success', 'شش ماهِ بعد هنوز آن‌جا هستم');
  // صفحه‌کلیدِ لمسی: رقمِ فارسی با composition می‌آید (beforeinput ِ لغوناپذیر)
  await p.focus('#dj_p'); const cdp = await p.context().newCDPSession(p);
  await cdp.send('Input.imeSetComposition', { text: '۷۰', selectionStart: 2, selectionEnd: 2 }); await cdp.send('Input.insertText', { text: '۷۰' });
  const ime = await p.inputValue('#dj_p'); await p.keyboard.press('Tab'); await p.waitForTimeout(60);
  chk(ime === '70' && await p.evaluate(() => APP.S.all('djour')[0].p === 70), 'touch-keyboard composition «۷۰» ⇒ 70: ' + ime);
  await fill('#dj_check', '2020-01-01'); await pick('#dj_fear', 'بله');
  chk(await p.evaluate(() => /عقب‌انداختن هم یک انتخاب است/.test(document.querySelector('.dj-warn').innerText) && !document.querySelector('.dj-miss')), 'postponing out of fear ⇒ live warning');
  await p.click('#dj_lock'); await p.waitForSelector('#dj_q1');
  const lk = await p.evaluate(() => ({ dis: [...document.querySelectorAll('[aria-label^="گزینهٔ"],[aria-label^="دلیلِ"],#dj_chosen,#dj_known,#dj_unknown,#dj_success,#dj_p,#dj_check,#dj_ract,#dj_rnot,#dj_fear')].every(e => e.disabled), due: APP.dueList().some(x => /📓 بازبینیِ تصمیمِ «کارِ تازه»/.test(x.txt)) }));
  chk(lk.dis && lk.due, 'locked ⇒ everything known that day is read-only and the review is in «امروز»: ' + JSON.stringify(lk));
  await pick('#dj_out', 'نشد');
  chk(await p.evaluate(() => !document.querySelector('.dj-res')), 'outcome alone gives no verdict before the process is judged');
  await pick('#dj_q1', 'نه'); await pick('#dj_q2', 'نه'); await pick('#dj_q3', 'نه'); await pick('#dj_reg', 'بله');
  const v = await p.evaluate(() => ({ res: /۳۰٪/.test(document.querySelector('.dj-res').innerText) && /نه از تصمیم/.test(document.querySelector('.dj-res').innerText), due: !APP.dueList().some(x => /📓/.test(x.txt)), rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl',
    labelled: [...document.querySelectorAll('#main input, #main select')].every(el => el.getAttribute('aria-label') || (el.id && document.querySelector('label[for="' + el.id + '"]'))) }));
  chk(Object.values(v).every(Boolean), 'verdict, out of «امروز», RTL, labelled: ' + JSON.stringify(v));
  await p.screenshot({ path: process.env.SHOT || '/tmp/djour.png', fullPage: true });
  await p.evaluate(() => APP.go('djour')); await p.waitForSelector('.dj-sum');
  chk(await p.evaluate(() => /۱ تصمیم: ۰ بار شد و ۱ بار نشد/.test(document.querySelector('.dj-rate').innerText) && /۳۰٪/.test(document.querySelector('.dj-tail').innerText)), 'summary: one of one failed, tail 30%');
  await p.screenshot({ path: (process.env.SHOT || '/tmp/djour.png').replace('.png', '-sum.png'), fullPage: true });

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => { const g = APP.GRAPH.build(), id = APP.S.all('djour')[0].id, k = 'djour:' + id, nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a), F = ['dc_decision_review', 'dc_regret'].map(x => APP.SYST.find(x).a);
    return { nav: [APP.NAV, APP.EPI_NAV].every(a => a.some(n => Array.isArray(n) && n[0] === 'djour')), meta: !!APP.VIEW_META.djour.what, node: !!g.nodes[k], toView: nb.includes('view:djour'), tool: F.every(a => a.tools.includes('view:djour') && !a.gap_fa && APP.SYST.stage(a) === 4 && APP.SYST.uses(a).n === 1), man: /djour/.test(APP.ASSIST.manifest()),
      mind: JSON.stringify(APP.MIND.model()).includes('djour:' + id) }; });
  chk(Object.values(reg).every(Boolean), 'menu, VIEW_META, graph, territory, assistant manifest, mind report: ' + JSON.stringify(reg));

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
