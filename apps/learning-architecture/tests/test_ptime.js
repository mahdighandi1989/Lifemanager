// «⏱ پیش‌بینیِ زمان» (کمبودِ dc_planning_fallacy) و شمارشِ کاربرگ‌ها در قلمرو (HANDBOOK §۱۲ ردیفِ ۴۲)، ناظرِ عمومی ۲۰۲۶-۱۲-۲۳:
// بخش‌های مانده نام برده می‌شوند؛ کارهای مشابهِ خالی یا همه بلندتر از برآورد ⇒ هشدار؛ حاصل‌ضربِ گام‌ها؛ قفل ⇒ فقط‌خواندنی؛ نسبت = واقعی ÷ برآورد؛
// کلاسِ مرجع خودِ کار و کارهای قفل‌نشده را نمی‌شمارد، نوعِ دیگر فقط وقتی همان نوع خالی است (با برچسب)؛ میانه، n/(n+1)، (k+1)/(n+2)؛ «امروز»؛ ثبت‌گاه‌ها؛
// و SYST.uses هر کاربرگِ با نتیجه را می‌شمارد (بی نتیجه نه) ⇒ گامِ ۵ از داده، و «هنوز به کارش نبرده‌ای» دیگر دروغ نمی‌گوید.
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

  const calc = await p.evaluate(() => {
    APP.S.loaded = true; const C = APP.ptCalc;
    const mk = (id, kind, est, actual, locked = '2026-01-01') => ({ id, type: 'ptime', kind, est, actual, locked });
    const all = [mk('a', 'نوشتن', 10, 15), mk('b', 'نوشتن', 10, 30), mk('c', 'نوشتن', 10, 10), mk('d', 'خانه', 2, 1), mk('e', 'نوشتن', 10, 99, '')];
    const me = { id: 'me', type: 'ptime', kind: ' نوشتن ', est: 4, check: '2026-02-01', past: [5, 7, ''], steps: [1, 2, 3, 4, 5].map(i => ({ t: 'g' + i, p: 90 })) };
    return { empty: C({}, []), me: C(me, all.concat([me])), self: C(all[1], all), wide: C({ id: 'w', type: 'ptime', kind: 'سفر', est: 4 }, all),
      okPast: C({ est: 6, past: [5, 7] }, []), zero: APP.ptNum(0), neg: APP.ptNum(-2), noStep: C({ steps: [{ t: '', p: 50 }, { t: 'x', p: '' }] }, []), r0: APP.ptRef([]),
      even: APP.ptRef([mk('x', 'k', 10, 10), mk('y', 'k', 10, 20)]),
      due: [APP.ptDue({ locked: 'x', check: '2026-01-10', actual: '' }, '2026-01-10'), APP.ptDue({ locked: 'x', check: '2026-01-10', actual: 3 }, '2026-01-11'), APP.ptDue({ check: '2026-01-10' }, '2026-01-11'), APP.ptDue({ locked: 'x', check: '2026-02-01' }, '2026-01-10')] };
  });
  chk(!calc.empty.ready && calc.empty.miss.join() === 'برآوردِ زمان,نوعِ کار,تاریخِ پایان' && calc.empty.warn.length === 1 && /خطای برنامه‌ریزی/.test(calc.empty.warn[0]), 'empty: three parts named, no-reference warning: ' + JSON.stringify(calc.empty));
  chk(calc.me.ready && calc.me.warn.length === 1 && /از همهٔ ۲ کارِ مشابهی که نوشتی کوتاه‌تر/.test(calc.me.warn[0]) && calc.me.pastMed === 6, 'estimate shorter than every similar task ⇒ warning; median 6: ' + JSON.stringify(calc.me));
  chk(!calc.okPast.warn.length, 'estimate inside the reference range ⇒ no warning');
  chk(calc.me.steps === 5 && calc.me.prod === 59 && calc.me.min === 90, 'five independent 90% steps ⇒ 59% (the map\'s own theorem example)');
  chk(calc.noStep.steps === undefined, 'a step without a name or probability is not counted');
  chk(calc.me.ref.n === 3 && calc.me.ref.k === 1 && calc.me.ref.onTime === 40 && calc.me.ref.med === 1.5 && calc.me.ref.max === 3 && calc.me.ref.cover === 75 && !calc.me.wide, 'same kind only, unlocked excluded: 1 of 3 ⇒ 40%, median ×1.5, max ×3 at ≥ 3/4: ' + JSON.stringify(calc.me.ref));
  chk(calc.me.corr === 6 && calc.me.upper === 12, 'corrected 4×1.5 = 6, upper 4×3 = 12');
  chk(calc.self.ref.n === 2 && calc.self.ref.max === 1.5 && calc.self.closed && calc.self.ratio === 3 && !calc.self.onTime, 'a task is never in its own reference class');
  chk(calc.wide.wide && calc.wide.ref.n === 4, 'no closed task of the kind ⇒ all tasks, marked as wider');
  chk(calc.zero === null && calc.neg === null && calc.r0.onTime === 50 && calc.r0.med === null && calc.even.med === 1.5, 'zero/negative time refused; no data ⇒ 50% and no factor; even median');
  chk(calc.due.join() === 'true,false,false,false', 'due only when locked, reached and not recorded');

  // ---------- نما ----------
  await p.evaluate(() => APP.go('ptime'));
  await p.waitForSelector('#ptT');
  chk(await p.evaluate(() => /۵۰٪/.test(document.querySelector('.pt-sum').innerText)), 'summary without data says 50%');
  const fill = async (sel, v) => { await p.fill(sel, v); await p.dispatchEvent(sel, 'change'); await p.waitForTimeout(30); };
  const make = async (title, est, act) => {
    await p.evaluate(() => APP.go('ptime')); await p.waitForSelector('#ptT'); await p.fill('#ptT', title); await p.click('text=ساختنِ برآوردِ زمان'); await p.waitForSelector('#pt_est');
    await fill('#pt_kind', 'نوشتن'); await fill('#pt_est', est); await fill('#pt_check', '2020-01-01');
    if (act) { await p.click('#pt_lock'); await p.waitForSelector('#pt_act'); await fill('#pt_act', act); }
  };
  await p.fill('#ptT', 'گزارشِ فصل'); await p.click('text=ساختنِ برآوردِ زمان'); await p.waitForSelector('#pt_est');
  chk(await p.evaluate(() => /مانده: برآوردِ زمان، نوعِ کار، تاریخِ پایان/.test(document.querySelector('.pt-miss').innerText) && document.querySelector('#pt_lock').disabled), 'incomplete ⇒ named, lock disabled');
  await fill('#pt_kind', 'نوشتن'); await fill('#pt_est', '4'); await fill('#pt_check', '2020-01-01');
  await fill('[aria-label="زمانِ واقعیِ کارِ مشابهِ ۱"]', '6');
  await fill('[aria-label="گامِ ۱"]', 'گرفتنِ داده'); await fill('[aria-label="احتمالِ به‌موقع‌بودنِ گامِ ۱"]', '80');
  await fill('[aria-label="گامِ ۲"]', 'بازبینی'); await fill('[aria-label="احتمالِ به‌موقع‌بودنِ گامِ ۲"]', '50');
  chk(await p.evaluate(() => /کوتاه‌تر است/.test(document.querySelector('.pt-warn').innerText) && /۴۰٪/.test(document.querySelector('.pt-prod').innerText)), 'live warning and 80% × 50% = 40%');
  await p.click('#pt_lock'); await p.waitForSelector('#pt_act');
  const lk = await p.evaluate(() => ({ dis: [...document.querySelectorAll('#pt_kind,#pt_est,#pt_unit,#pt_check,[aria-label^="زمانِ واقعیِ کار"],[aria-label^="گامِ"],[aria-label^="احتمالِ به‌موقع"]')].every(e => e.disabled), due: APP.dueList().some(x => /⏱ «گزارشِ فصل» تمام شد؟/.test(x.txt)) }));
  chk(lk.dis && lk.due, 'locked ⇒ sections 1–3 read-only and a line in «امروز»: ' + JSON.stringify(lk));
  await fill('#pt_act', '6'); await fill('#pt_lesson', 'منتظرِ داده ماندم');
  const v = await p.evaluate(() => { const r = APP.S.all('ptime')[0];
    return { res: /×۱[.٫]۵ \(بیشتر از برآورد\)/.test(document.querySelector('.pt-res').innerText), saved: r.est === 4 && r.actual === 6 && r.kind === 'نوشتن' && r.lesson === 'منتظرِ داده ماندم' && !!r.locked, due: !APP.dueList().some(x => /⏱/.test(x.txt)), rtl: document.querySelector('#main .page').getAttribute('dir') === 'rtl',
      labelled: [...document.querySelectorAll('#main input, #main select, #main textarea')].every(el => el.getAttribute('aria-label') || (el.id && document.querySelector('label[for="' + el.id + '"]'))) }; });
  chk(Object.values(v).every(Boolean), 'result ×1.5, saved, out of «امروز», RTL, labelled: ' + JSON.stringify(v));

  // ---------- قلمرو: کاربرگِ با نتیجه شمرده می‌شود ----------
  const st = () => p.evaluate(() => { const a = APP.SYST.find('dc_planning_fallacy').a; return { stage: APP.SYST.stage(a), n: APP.SYST.uses(a).n, far: APP.MIND.model().far.some(x => x.fa === a.fa) }; });
  const s1 = await st();
  await make('مقاله', '10', '20'); await make('نامه', '2');       // دومی قفل نشده و نتیجه ندارد
  const s2 = await st();
  chk(await p.evaluate(() => /برآوردِ تصحیح‌شده: ۳[.٫]۵ ساعت/.test(document.querySelector('.pt-corr').innerText) && /۶۶[.٫]۷٪ از ۴ ساعت/.test(document.querySelector('.pt-corr').innerText)), 'third task: 2 × median(1.5, 2) = 3.5, ≥ 2/3 within 4');
  await p.screenshot({ path: process.env.SHOT || '/tmp/ptime.png', fullPage: true });
  await make('پیش‌گفتار', '1', '1');
  const s3 = await st();
  chk(s1.n === 1 && s1.stage === 4 && !s1.far && s2.n === 2 && s2.stage === 4 && s3.n === 3 && s3.stage === 5, 'uses 1/2/3 (open worksheet not counted) ⇒ stage 5 only at three: ' + JSON.stringify([s1, s2, s3]));
  const vu = await p.evaluate(() => {
    const S = APP.S, U = APP.SYST.VIEW_USES, one = { chain: ['wchain', { outcome: 'رخ نداد' }], fcast: ['fcast', { outcome: 'شد' }], vals: ['meaning', { presence: 4, search: 3 }], negot: ['negot', { outcome: 'توافق شد' }],
      fresh: ['fresh', { chose: 'ادامه', lesson: 'همان شد' }], dtree: ['dtree', { happened: 'باران' }], pmort: ['pmort', { happened: 'موفق شد' }], ifthen: ['ifthen', { log: [{ i: 0, d: '2026-01-01', done: false }] }],
      affect: ['aforec', { locked: '2026-01-01', base: 0, pred: 2, actual: 1 }], ptime: ['ptime', { locked: '2026-01-01', est: 1, actual: 2 }],
      djour: ['djour', { locked: '2026-01-01', p: 60, outcome: 'شد', q1: 'نه', q2: 'نه', q3: 'نه' }],
      frames: ['frame', { started: '2026-01-01', kind: 'sg', lo: 0, hi: 10, sure: 5, p: 50, r_a: 'قطعی', r_b: 'احتمالی', changed: 'نه' }] };
    const bad = []; Object.keys(U).forEach(id => { if (!one[id]) { bad.push('no case for ' + id); return; } if (!APP.V[id]) bad.push('no view ' + id);
      const b0 = U[id](); S.put({ id: 'vu_open', type: one[id][0], title: 'باز' }); const b1 = U[id](); S.put(Object.assign({ id: 'vu_done', type: one[id][0], title: 'بسته' }, one[id][1])); const b2 = U[id]();
      S.put(Object.assign({ id: 'vu_smp', type: one[id][0], title: 'نمونه', sample: true }, one[id][1])); const b3 = U[id]();
      if (b1 !== b0 || b2 !== b0 + 1 || b3 !== b2) bad.push(id + ':' + [b0, b1, b2, b3]); ['vu_open', 'vu_done', 'vu_smp'].forEach(x => S.del(x)); });
    // هر کاربرگِ «🧰 ابزارهای ذهن» باید شمارنده داشته باشد (کاربرگِ تازه جا نماند)
    const i = APP.NAV.findIndex(n => n && n.g === '🧰 ابزارهای ذهن'); for (let j = i + 1; j < APP.NAV.length && Array.isArray(APP.NAV[j]); j++) if (/^(chain|fcast|vals|negot|fresh|dtree|pmort|ifthen|affect|ptime|djour|frames)$/.test(APP.NAV[j][0]) && !U[APP.NAV[j][0]]) bad.push('uncounted ' + APP.NAV[j][0]);
    return { bad, group: APP.NAV.slice(i + 1).findIndex(n => !Array.isArray(n)), names: APP.NAV.slice(i + 1).filter(Array.isArray).map(n => n[0]).slice(0, 14) }; });
  chk(!vu.bad.length, 'every worksheet counts only records with a recorded outcome, never samples: ' + JSON.stringify(vu));

  // ---------- رقمِ فارسی از صفحه‌کلیدِ واقعی در فیلدهای type=number (همهٔ کاربرگ‌ها، نه فقط این یکی) ----------
  const typed = async (view, rec, sel, text) => { await p.evaluate(([v, r]) => { APP.S.put(r); APP.go(v, r.id); }, [view, rec]); await p.waitForSelector(sel); await p.click(sel); await p.keyboard.type(text); const x = await p.inputValue(sel); await p.keyboard.press('Tab'); await p.waitForTimeout(60); return [x, await p.evaluate(id => APP.S.get(id), rec.id)]; };
  const d1 = await typed('ptime', { id: 'pt_fa', type: 'ptime', title: 'رقمِ فارسی', est: '', past: [], steps: [] }, '#pt_est', '۱۲٫۵');
  const d2 = await typed('affect', { id: 'af_fa', type: 'aforec', title: 'رقمِ فارسی', base: '', pred: '', others: [], sur: {} }, '#af_base', '-۳');
  const d3 = await typed('ptime', { id: 'pt_ar', type: 'ptime', title: 'عربی و لاتین', est: '', past: [], steps: [] }, '#pt_est', '٤2');
  chk(d1[0] === '12.5' && d1[1].est === 12.5 && d2[1].base === -3 && d3[1].est === 42, 'Persian/Arabic digits typed into number fields are kept: ' + JSON.stringify([d1[0], d1[1].est, d2[1].base, d3[1].est]));
  const pst = await p.evaluate(() => { const el = document.querySelector('#pt_est'); el.focus(); el.select(); const dt = new DataTransfer(); dt.setData('text/plain', '۱٬۲۰۰'); el.dispatchEvent(new InputEvent('beforeinput', { inputType: 'insertFromPaste', dataTransfer: dt, bubbles: true, cancelable: true })); return el.value; });
  chk(pst === '1200', 'pasted «۱٬۲۰۰» ⇒ 1200: ' + pst);
  ['pt_fa', 'af_fa', 'pt_ar'].forEach(id => p.evaluate(x => APP.S.del(x), id));

  // ---------- ثبت‌گاه‌ها ----------
  const reg = await p.evaluate(() => { const g = APP.GRAPH.build(), k = 'ptime:' + APP.S.all('ptime')[0].id, nb = (g.adj[k] || []).map(i => g.edges[i]).map(e => e.a === k ? e.b : e.a), f = APP.SYST.find('dc_planning_fallacy');
    return { nav: [APP.NAV, APP.EPI_NAV].every(a => a.some(n => Array.isArray(n) && n[0] === 'ptime')), meta: !!APP.VIEW_META.ptime.what, node: !!g.nodes[k], toView: nb.includes('view:ptime'), tool: f.a.tools.includes('view:ptime') && !!APP.SYST.tool('view:ptime'), gap: !f.a.gap_fa, man: /ptime/.test(APP.ASSIST.manifest()) }; });
  chk(Object.values(reg).every(Boolean), 'menu, VIEW_META, graph, territory and assistant manifest: ' + JSON.stringify(reg));

  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS');
})();
