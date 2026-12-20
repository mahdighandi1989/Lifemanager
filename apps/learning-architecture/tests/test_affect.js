// «💭 پیش‌بینیِ احساس» (کمبودِ dc_affective_forecasting، ناظرِ عمومی ۲۰۲۶-۱۲-۲۰):
// بخش‌های مانده نام برده می‌شوند؛ «چیزهای هم‌زمان» خالی ⇒ هشدارِ تمرکزگرایی؛ گزارشِ تجربه‌کنندگان فقط فرق را می‌گوید؛
// قفل پیش از رخداد و پس از آن بخش‌های ۱–۳ ویرایش نمی‌شوند؛ خطای اثر = |pred−base| − |actual−base|؛ جهتِ وارونه؛ دوام؛
// جمع‌بندی (k+1)/(n+2) (A4) — بی داده ۵۰٪، ۲ بیش‌برآوردی از ۳ ⇒ ۶۰٪؛ سنجشِ رسیده و ثبت‌نشده ⇒ «امروز»؛ فرم با برچسب و RTL؛ منو، VIEW_META، گراف، تور و قلمرو.
const { chromium } = require('./lla_boot.js');   /* integrate31: C218 — every page test opens the page through lla_boot.js (test_lla_boot_guard) */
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
    APP.S.loaded = true; const C = APP.afCalc;
    const over = { locked: '2026-01-01', base: 0, pred: 4, actual: 1, others: ['کار'], predWeeks: 10, actWeeks: 3 };
    const under = { locked: '2026-01-01', base: 0, pred: -1, actual: -3, others: ['کار'] };
    const flip = { locked: '2026-01-01', base: 1, pred: 3, actual: -1, others: [] };
    const open = { base: 0, pred: 4, actual: 1 }; // قفل نشده ⇒ بسته شمرده نمی‌شود
    return { empty: C({}), sur: C({ base: 0, pred: 4, check: '2026-02-01', others: ['x'], sur: { val: 2 } }), surSame: C({ pred: 2, sur: { val: 2 } }),
      over: C(over), under: C(under), flip: C(flip), open: C(open), clamp: APP.afNum(9),
      s0: APP.afSum([]), s3: APP.afSum([over, under, flip, open]),
      dueYes: APP.afDue({ locked: 'x', check: '2026-01-10', actual: '' }, '2026-01-10'), dueDone: APP.afDue({ locked: 'x', check: '2026-01-10', actual: 0 }, '2026-01-11'),
      dueUnlocked: APP.afDue({ check: '2026-01-10' }, '2026-01-11'), dueFuture: APP.afDue({ locked: 'x', check: '2026-02-01' }, '2026-01-10') };
  });
  chk(!calc.empty.ready && calc.empty.miss.join() === 'حالِ امروز,حالِ پیش‌بینی‌شده,تاریخِ سنجش' && calc.empty.warn.length === 1 && /تمرکزگرایی/.test(calc.empty.warn[0]), 'empty: three parts named, focalism warning: ' + JSON.stringify(calc.empty));
  chk(calc.sur.ready && !calc.sur.warn.length && /حالشان را ۲ گفتند؛ پیش‌بینیِ تو ۴/.test(calc.sur.note) && !calc.surSame.note, 'surrogate report: difference shown only when different');
  chk(calc.over.closed && calc.over.err === 3 && !calc.over.dirMiss && calc.over.durErr === 7, 'over: |4| − |1| = +3, duration 10 vs 3 ⇒ +7: ' + JSON.stringify(calc.over));
  chk(calc.under.err === -2 && calc.flip.err === 0 && calc.flip.dirMiss && calc.flip.durErr === null, 'under −2; flip: |+2| − |−2| = 0 but direction reversed');
  chk(!calc.open.closed && calc.clamp === 5, 'unlocked prediction not counted; scale clamped to ±5');
  chk(calc.s0.n === 0 && calc.s0.est === 50 && calc.s0.mean === null, 'no data ⇒ 50%, no mean');
  chk(calc.s3.n === 3 && calc.s3.over === 1 && calc.s3.under === 1 && calc.s3.exact === 1 && calc.s3.est === 40 && calc.s3.mean === 0.3 && calc.s3.dn === 1 && calc.s3.dOver === 1, '1 over of 3 ⇒ (1+1)/(3+2) = 40%, mean 0.3: ' + JSON.stringify(calc.s3));
  chk(calc.dueYes && !calc.dueDone && !calc.dueUnlocked && !calc.dueFuture, 'due only when locked, reached and not yet measured');

  // ---------- نما ----------
  await p.evaluate(() => APP.go('affect'));
  await p.waitForSelector('#afT');
  chk(await p.evaluate(() => /برآورد ۵۰٪/.test(document.querySelector('.af-sum').innerText)), 'summary without data says 50%');
  await p.fill('#afT', 'نقل‌مکان به شهرِ دیگر');
  await p.click('text=ساختنِ پیش‌بینیِ احساس');
  await p.waitForSelector('#af_base');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  chk(await p.evaluate(() => /مانده: حالِ امروز، حالِ پیش‌بینی‌شده، تاریخِ سنجش/.test(document.querySelector('.af-miss').innerText) && document.querySelector('#af_lock').disabled && document.querySelectorAll('.af-warn').length === 1), 'incomplete prediction named, lock disabled, focalism warning live');
  await fill('#af_base', '0');
  await fill('#af_pred', '4');
  await fill('#af_pw', '8');
  await fill('#af_check', '2020-01-01');
  await fill('[aria-label="چیزِ هم‌زمانِ ۱"]', 'همان کار و همان رفت‌وآمد');
  await fill('#af_sur', 'دو دوست');
  await fill('#af_surv', '2');
  const pre = await p.evaluate(() => ({ warn: document.querySelectorAll('.af-warn').length, note: /حالشان را ۲ گفتند/.test((document.querySelector('.af-note') || {}).innerText || ''), pd: /\+۴ واحد/.test(document.querySelector('.af-pd').innerText), lock: !document.querySelector('#af_lock').disabled }));
  chk(pre.warn === 0 && pre.note && pre.pd && pre.lock, 'filled: warning gone, surrogate difference, predicted change +4, lock enabled: ' + JSON.stringify(pre));
  await p.click('#af_lock');
  await p.waitForSelector('#af_act');
  const locked = await p.evaluate(() => ({ dis: ['#af_base', '#af_pred', '#af_pw', '#af_check', '#af_sur', '#af_surv'].every(s => document.querySelector(s).disabled), msg: !!document.querySelector('.af-locked'),
    due: APP.dueList().some(x => /سنجشِ پیش‌بینیِ احساسِ «نقل‌مکان به شهرِ دیگر»/.test(x.txt)) }));
  chk(locked.dis && locked.msg, 'after lock, sections 1–3 are read-only');
  chk(locked.due, 'check date reached and not measured ⇒ line in «امروز»');
  await fill('#af_act', '1');
  await fill('#af_aw', '2');
  await fill('#af_lesson', 'زود عادت کردم');
  const v = await p.evaluate(() => {
    const r = APP.S.all('aforec')[0];
    const labelled = [...document.querySelectorAll('#main input, #main select, #main textarea')].every(el => el.getAttribute('aria-label') || el.getAttribute('placeholder') || (el.id && document.querySelector('label[for="' + el.id + '"]')));
    return { res: /خطای اثر \+۳ واحد \(شدت را بیش از واقع دیدی\)/.test(document.querySelector('.af-res').innerText) && /پیش‌بینی ۸ هفته، واقعیت ۲ هفته/.test(document.querySelector('.af-res').innerText),
      saved: r && r.base === 0 && r.pred === 4 && r.actual === 1 && r.predWeeks === 8 && r.actWeeks === 2 && r.others[0] === 'همان کار و همان رفت‌وآمد' && r.sur.val === 2 && r.lesson === 'زود عادت کردم' && !!r.locked,
      due: !APP.dueList().some(x => /سنجشِ پیش‌بینیِ احساسِ/.test(x.txt)),
      rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl', labelled };
  });
  chk(v.res, 'result: impact error +3 (overestimated), duration 8 vs 2');
  chk(v.saved, 'form values saved on change');
  chk(v.due, 'measured ⇒ out of «امروز»');
  chk(v.rtl && v.labelled, 'page is RTL and every field is labelled (assistant can drive it)');
  await p.evaluate(() => APP.go('affect'));
  chk(await p.evaluate(() => /۱ سنجشِ بسته: ۱ بار شدت را بیش از واقع دیدی/.test(document.querySelector('.af-sum').innerText) && /۶۶[.٫]۷٪/.test(document.querySelector('.af-sum').innerText)), 'summary: 1 over of 1 ⇒ (1+1)/(1+2) = 66.7%');

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => {
    const nav = (APP.NAV || []).concat(APP.EPI_NAV || []).some(n => Array.isArray(n) && n[0] === 'affect');
    const g = APP.GRAPH.build(), id = APP.S.all('aforec')[0].id, k = 'aforec:' + id;
    const nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a);
    const f = APP.SYST.find('dc_affective_forecasting');
    return { nav, meta: !!(APP.VIEW_META.affect && APP.VIEW_META.affect.what), node: !!g.nodes[k], toView: nb.includes('view:affect'),
      tool: !!(f && f.a.tools.includes('view:affect') && APP.SYST.tool('view:affect')), gap: f && !f.a.gap_fa, man: /affect/.test(APP.ASSIST.manifest()) };
  });
  chk(reg.nav, 'menu entry under «🧰 ابزارهای ذهن»');
  chk(reg.meta, 'VIEW_META.affect exists (assistant knows the view)');
  chk(reg.node && reg.toView, 'aforec record is on the shared graph, linked to its view');
  chk(reg.tool && reg.gap, 'dc_affective_forecasting lists view:affect and its gap is closed');
  chk(reg.man, 'assistant manifest mentions the view');
  await p.screenshot({ path: process.env.SHOT || '/tmp/affect.png', fullPage: true });

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
