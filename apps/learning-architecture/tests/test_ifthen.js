// «🔁 اگر–آنگاه» (کمبودِ dc_implementation_intentions، ناظرِ عمومی ۲۰۲۶-۱۲-۱۶):
// جملهٔ «اگر [کی]، در [کجا]، آنگاه [کار]» فقط وقتی هر سه هست؛ بخشِ مانده نام برده می‌شود؛ مانعِ بی‌پاسخ ⇒ هشدار، مانعِ بی‌نام شمرده نمی‌شود؛
// برآوردِ نرخِ اجرا (k+1)/(n+2) (A4) — بی داده ۵۰٪، ۳ از ۴ ⇒ ۶۶٫۷٪؛ مرور شمرده می‌شود؛ بازبینیِ رسیده بی ثبتِ تازه ⇒ «امروز»، با ثبت ⇒ بیرون؛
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
    APP.S.loaded = true; const C = APP.itCalc;
    const full = { main: { when: 'ساعتِ ۷', where: 'آشپزخانه', act: 'کفش می‌پوشم' }, obst: [{ ob: 'باران', act: 'ورزش در خانه' }, { ob: 'خستگی', act: '' }, { ob: '', act: 'x' }],
      log: [{ d: '2026-01-01', i: 0, done: true }, { d: '2026-01-02', i: 0, done: true }, { d: '2026-01-03', i: 0, done: false }, { d: '2026-01-04', i: 0, done: true }, { d: '2026-01-05', i: 1, done: false }], reh: ['2026-01-01', '2026-01-03'] };
    return { empty: C({}), part: C({ main: { when: 'ساعتِ ۷', act: 'x' } }), full: C(full),
      dueYes: APP.itDue({ rev: '2026-01-10', log: [{ d: '2026-01-09' }] }, '2026-01-10'), dueNo: APP.itDue({ rev: '2026-01-10', log: [{ d: '2026-01-10' }] }, '2026-01-11'),
      dueFuture: APP.itDue({ rev: '2026-02-01', log: [] }, '2026-01-10') };
  });
  chk(calc.empty.sentence === '' && calc.empty.miss.join() === 'کی,کجا,چه کاری' && calc.empty.all.est === 50, 'empty: no sentence, all three parts missing, estimate 50% without data: ' + JSON.stringify(calc.empty));
  chk(calc.part.miss.join() === 'کجا' && !calc.part.sentence, 'missing place is named');
  chk(calc.full.sentence === 'اگر ساعتِ ۷، در آشپزخانه، آنگاه کفش می‌پوشم.', 'if-then sentence: ' + calc.full.sentence);
  chk(calc.full.plans.length === 3 && calc.full.warn.length === 1 && /خستگی/.test(calc.full.warn[0]), 'unnamed obstacle not counted; obstacle without response ⇒ one warning');
  chk(calc.full.plans[0].n === 4 && calc.full.plans[0].k === 3 && calc.full.plans[0].est === 66.7, '3 of 4 ⇒ (3+1)/(4+2) = 66.7%: ' + JSON.stringify(calc.full.plans[0]));
  chk(calc.full.plans[1].n === 1 && calc.full.plans[1].est === 33.3 && calc.full.all.n === 5 && calc.full.all.est === 57.1, 'obstacle 0 of 1 ⇒ 33.3%; overall 3 of 5 ⇒ 57.1%');
  chk(calc.full.reh === 2 && calc.full.lastReh === '2026-01-03', 'rehearsals counted');
  chk(calc.dueYes && !calc.dueNo && !calc.dueFuture, 'review due only when reached and no log since the review date');

  // ---------- نما ----------
  await p.evaluate(() => APP.go('ifthen'));
  await p.waitForSelector('#itT');
  await p.fill('#itT', 'سه بار در هفته ورزش');
  await p.click('text=ساختنِ برنامهٔ اگر–آنگاه');
  await p.waitForSelector('#it_when');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  chk(await p.evaluate(() => /مانده: کی، کجا، چه کاری/.test(document.querySelector('.it-miss').innerText) && document.querySelector('#it_reh').disabled), 'incomplete plan named, rehearsal disabled');
  await fill('#it_when', 'شنبه ساعتِ ۷ که چای ریختم');
  await fill('#it_where', 'آشپزخانه');
  await fill('#it_act', 'کفشِ ورزشی را می‌پوشم');
  await fill('[aria-label="مانعِ ۱"]', 'باران بارید');
  await fill('[aria-label="پاسخ به مانعِ ۱"]', 'ده دقیقه ورزش در خانه');
  await fill('[aria-label="مانعِ ۲"]', 'خسته بودم');
  await fill('#it_why', 'کمردرد');
  await p.click('#it_reh');
  await p.click('[aria-label="انجام دادم — برنامهٔ اصلی"]');
  await p.click('[aria-label="انجام ندادم — برنامهٔ اصلی"]');
  await fill('#it_rev', '2020-01-01');
  const v = await p.evaluate(() => {
    const r = APP.S.all('ifthen')[0];
    const labelled = [...document.querySelectorAll('#main input, #main select, #main textarea')].every(el => el.getAttribute('aria-label') || el.getAttribute('placeholder') || (el.id && document.querySelector('label[for="' + el.id + '"]')));
    return { sentence: /اگر شنبه ساعتِ ۷ که چای ریختم، در آشپزخانه، آنگاه کفشِ ورزشی را می‌پوشم/.test((document.querySelector('.it-sentence') || {}).innerText || ''),
      warn: document.querySelectorAll('.it-warn').length === 1 && /خسته بودم/.test(document.querySelector('.it-warn').innerText),
      reh: /مرور: ۱ بار/.test(document.querySelector('.it-reh').innerText),
      rate: /۱ از ۲ بار · برآوردِ نرخِ اجرا ۵۰٪/.test(document.querySelector('.it-plan[data-i="0"] .it-rate').innerText),
      saved: r && r.main.where === 'آشپزخانه' && r.obst[0].act === 'ده دقیقه ورزش در خانه' && r.why === 'کمردرد' && r.log.length === 2 && r.reh.length === 1 && r.rev === '2020-01-01',
      due: APP.dueList().some(x => /بازبینیِ اگر–آنگاهِ «سه بار در هفته ورزش»/.test(x.txt)) === false, // ثبتِ امروز پس از تاریخِ بازبینی است ⇒ موعد نیست
      rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl', labelled };
  });
  chk(v.sentence, 'view shows the full if-then sentence');
  chk(v.warn, 'obstacle without a prepared response ⇒ one live warning');
  chk(v.reh, 'rehearsal counted');
  chk(v.rate, 'log 1 of 2 ⇒ estimate 50%');
  chk(v.saved, 'form values saved on change');
  chk(v.due, 'a log after the review date keeps it out of «امروز»');
  chk(v.rtl && v.labelled, 'page is RTL and every field is labelled (assistant can drive it)');
  chk(await p.evaluate(() => { const r = APP.S.all('ifthen')[0]; r.log = []; APP.S.put(r); return APP.dueList().some(x => /بازبینیِ اگر–آنگاهِ «سه بار در هفته ورزش»/.test(x.txt)); }), 'review date reached with no log since ⇒ line in «امروز»');

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => {
    const nav = (APP.NAV || []).concat(APP.EPI_NAV || []).some(n => Array.isArray(n) && n[0] === 'ifthen');
    const g = APP.GRAPH.build(), id = APP.S.all('ifthen')[0].id, k = 'ifthen:' + id;
    const nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a);
    const f = APP.SYST.find('dc_implementation_intentions');
    return { nav, meta: !!(APP.VIEW_META.ifthen && APP.VIEW_META.ifthen.what), node: !!g.nodes[k], toView: nb.includes('view:ifthen'),
      tool: !!(f && f.a.tools.includes('view:ifthen') && APP.SYST.tool('view:ifthen')), gap: f && !f.a.gap_fa, man: /ifthen/.test(APP.ASSIST.manifest()) };
  });
  chk(reg.nav, 'menu entry under «🧰 ابزارهای ذهن»');
  chk(reg.meta, 'VIEW_META.ifthen exists (assistant knows the view)');
  chk(reg.node && reg.toView, 'ifthen record is on the shared graph, linked to its view');
  chk(reg.tool && reg.gap, 'dc_implementation_intentions lists view:ifthen and its gap is closed');
  chk(reg.man, 'assistant manifest mentions the view');
  await p.screenshot({ path: process.env.SHOT || '/tmp/ifthen.png', fullPage: true });

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
