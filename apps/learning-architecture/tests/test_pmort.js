// «🧯 پیش‌مرگ» (کمبودِ dc_premortem_redteam، ناظرِ عمومی ۲۰۲۶-۱۲-۱۳):
// قضیه — P(دست‌کم یکی) = ۱ − Π(۱ − pᵢ) برای مستقل‌ها، و بی فرضِ استقلال max pᵢ ≤ P ≤ min(۱۰۰, Σpᵢ)؛ ده خطرِ ۵٪ ⇒ حدودِ ۴۰٪ (گزارهٔ حوزه)؛
// حسِ کلیِ کمتر از بزرگ‌ترین دلیل یا بیشتر از جمع ⇒ هشدار؛ درونِ کران‌ها ⇒ بی هشدار (بی آستانه)؛ «پس از اقدام» خالی = همان؛ اقدامی که خطر را بیشتر کند ⇒ هشدار؛
// احتمالِ بیرون از ۰..۱۰۰ ⇒ هشدار و بی حساب؛ ارقامِ فارسی؛ دلیلِ بی‌نام شمرده نمی‌شود؛ فرم با برچسب و RTL؛ پیوند به جدولِ تصمیم در گراف؛
// موعدِ بازبینی در «امروز»؛ منو، VIEW_META، گراف، تور و قلمرو.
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
    APP.S.loaded = true; const C = APP.pmCalc;
    const ten = []; for (let i = 0; i < 10; i++) ten.push({ t: 'خطر ' + i, p: '5' });
    const rs = [{ t: 'پول تمام شد', p: '30', act: 'پس‌انداز', pa: '10' }, { t: 'شریک رفت', p: '20', act: '' }];
    return {
      ten: C({ reasons: ten }),
      base: C({ reasons: rs }),
      gutLow: C({ reasons: rs, gut: '25' }),
      gutHigh: C({ reasons: rs, gut: '60' }),
      gutIn: C({ reasons: rs, gut: '40' }),
      gutEdge: C({ reasons: rs, gut: '30' }),
      worse: C({ reasons: [{ t: 'الف', p: '10', act: 'x', pa: '20' }] }),
      out: C({ reasons: [{ t: 'الف', p: '120' }] }),
      persian: C({ reasons: [{ t: 'الف', p: '۵۰' }, { t: 'ب', p: '۵۰' }] }),
      unnamed: C({ reasons: [{ t: '', p: '90' }, { t: 'ب', p: '10' }] }),
      missing: C({ reasons: [{ t: 'الف', p: '10' }, { t: 'ب', p: '' }] })
    };
  });
  chk(Math.abs(calc.ten.before.indep - 40.126306) < 1e-4 && calc.ten.before.lo === 5 && calc.ten.before.hi === 50, 'ten 5% risks ⇒ ≈40% (indep), bounds 5..50: ' + JSON.stringify(calc.ten.before));
  chk(calc.base.before.indep === 44 && calc.base.before.lo === 30 && calc.base.before.hi === 50, '1 − 0.7·0.8 = 44%, bounds 30..50: ' + JSON.stringify(calc.base.before));
  chk(calc.base.after.indep === 28 && calc.base.after.lo === 20 && calc.base.after.hi === 30, 'after actions (empty «after» = same): 1 − 0.9·0.8 = 28%: ' + JSON.stringify(calc.base.after));
  chk(calc.base.noAct.join() === '1' && calc.base.warn.length === 0, 'reason without action listed, no warning');
  chk(calc.gutLow.warn.length === 1 && /۲۵/.test(calc.gutLow.warn[0]) && /۳۰/.test(calc.gutLow.warn[0]), 'gut below the largest reason ⇒ warning');
  chk(calc.gutHigh.warn.length === 1 && /ننوشته‌ای/.test(calc.gutHigh.warn[0]), 'gut above the sum ⇒ «a reason you have not written»');
  chk(calc.gutIn.warn.length === 0 && calc.gutEdge.warn.length === 0, 'gut inside the bounds (incl. edge) ⇒ no warning (no threshold)');
  chk(calc.worse.warn.length === 1 && /بیشتر از پیش از اقدام/.test(calc.worse.warn[0]), 'action that raises the risk ⇒ warning');
  chk(calc.out.before === null && calc.out.warn.some(w => /۰ و ۱۰۰/.test(w)), 'probability outside 0..100 ⇒ warning, no aggregate');
  chk(calc.persian.before.indep === 75, 'Persian digits read: ' + JSON.stringify(calc.persian.before));
  chk(calc.unnamed.rs.length === 1 && calc.unnamed.before.indep === 10, 'unnamed reason not counted');
  chk(calc.missing.before === null, 'a named reason without probability ⇒ no aggregate yet');

  // ---------- نما ----------
  await p.evaluate(() => { APP.S.put({ id: 'dt_link', type: 'dtree', title: 'کارِ تازه یا ماندن', states: [], opts: [] }); APP.go('pmort'); });
  await p.waitForSelector('#pmT');
  await p.fill('#pmT', 'راه‌اندازیِ کسب‌وکار');
  await p.click('text=شروعِ پیش‌مرگ');
  await p.waitForSelector('.pm-reason');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  await fill('#pm_hz', 'یک سال بعد');
  await fill('#pm_gut', '25');
  await fill('[aria-label="دلیلِ شکستِ ۱"]', 'پول تمام شد');
  await fill('[aria-label="احتمالِ دلیلِ ۱"]', '30');
  await fill('[aria-label="اقدامِ پیشگیرانهٔ ۱"]', 'شش ماه پس‌انداز');
  await fill('[aria-label="احتمالِ دلیلِ ۱ پس از اقدام"]', '10');
  await fill('[aria-label="دلیلِ شکستِ ۲"]', 'شریک رفت');
  await fill('[aria-label="احتمالِ دلیلِ ۲"]', '20');
  await fill('#pm_red_who', 'برادرم');
  await fill('#pm_red', 'بازار کوچک است');
  await p.selectOption('#pm_link', 'dt_link');
  await fill('#pm_rev', '2020-01-01');
  const v = await p.evaluate(() => {
    const r = APP.S.all('pmort')[0];
    const labelled = [...document.querySelectorAll('#main input, #main select, #main textarea')].every(el => el.getAttribute('aria-label') || el.getAttribute('placeholder') || (el.id && document.querySelector('label[for="' + el.id + '"]')));
    return { before: /۴۴/.test((document.querySelector('.pm-before') || {}).innerText || ''), after: /۲۸/.test((document.querySelector('.pm-after') || {}).innerText || ''),
      gutWarn: document.querySelectorAll('.pm-warn').length === 1, noAct: document.querySelector('.pm-reason[data-i="1"]').classList.contains('pm-noact') && !document.querySelector('.pm-reason[data-i="2"]').classList.contains('pm-noact'),
      heading: /یک سال بعد است/.test(document.querySelector('#main').innerText),
      saved: r && r.reasons[0].pa === '10' && r.gut === '25' && r.red === 'بازار کوچک است' && r.link === 'dt_link' && r.rev === '2020-01-01',
      due: APP.dueList().some(x => /بازبینیِ پیش‌مرگِ «راه‌اندازیِ کسب‌وکار»/.test(x.txt)),
      rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl', labelled };
  });
  chk(v.before && v.after, 'view shows 44% before and 28% after actions');
  chk(v.gutWarn, 'gut 25% < largest reason 30% ⇒ one live warning');
  chk(v.noAct, 'named reason without action marked; empty row not marked');
  chk(v.heading, 'reasons heading uses the chosen horizon (prospective hindsight)');
  chk(v.saved, 'form values saved on change');
  chk(v.due, 'review date due ⇒ line in «امروز»');
  chk(v.rtl && v.labelled, 'page is RTL and every field is labelled (assistant can drive it)');
  await p.selectOption('#pm_hap', 'شریک رفت');
  chk(await p.evaluate(() => { const r = APP.S.all('pmort')[0]; return r.happened === 'شریک رفت' && !APP.dueList().some(x => /بازبینیِ پیش‌مرگ/.test(x.txt)); }), 'outcome recorded (which reason happened) and the review leaves «امروز»');

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => {
    const nav = (APP.NAV || []).concat(APP.EPI_NAV || []).some(n => Array.isArray(n) && n[0] === 'pmort');
    const g = APP.GRAPH.build(), id = APP.S.all('pmort')[0].id, k = 'pmort:' + id;
    const nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a);
    const f = APP.SYST.find('dc_premortem_redteam');
    return { nav, meta: !!(APP.VIEW_META.pmort && APP.VIEW_META.pmort.what), node: !!g.nodes[k], toView: nb.includes('view:pmort'), toTree: nb.includes('dtree:dt_link'),
      tool: !!(f && f.a.tools.includes('view:pmort') && APP.SYST.tool('view:pmort')), gap: f && !f.a.gap_fa, man: /pmort/.test(APP.ASSIST.manifest()) };
  });
  chk(reg.nav, 'menu entry under «🧰 ابزارهای ذهن»');
  chk(reg.meta, 'VIEW_META.pmort exists (assistant knows the view)');
  chk(reg.node && reg.toView && reg.toTree, 'pmort record is on the shared graph, linked to its view and to its decision table');
  chk(reg.tool && reg.gap, 'dc_premortem_redteam lists view:pmort and its gap is closed');
  chk(reg.man, 'assistant manifest mentions the view');
  await p.screenshot({ path: process.env.SHOT || '/tmp/pmort.png', fullPage: true });

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
