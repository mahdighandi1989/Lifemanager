// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «prior» — F17) — DECISIONS_R31: S1 B31·D25 (pwB1 p3، pwB2 p3؛ شکلِ B29·D11)، دنباله B31·D26، B31·D28، C31-3، C31-34، C31-42.
//  runners  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۱ از fixtureهای یخ‌زدهٔ tests/fixtures/r31_tour (C206) — همان tour1_r31_fullreplay.replayRun
//  units    شبیه‌های C136 روی همان تابع‌های صفحه (APP.STORY) — جایی که fixture آن شکل را ندارد
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ BASE31). ONLY=B_pwB1,B_pwB2,C_s28,C_s29,C_pwC1,units
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* همهٔ دفترهای کارِ پیشین (مسئلهٔ زنده و گفت‌وگو) */
  const LED = (R) => R.page.evaluate(() => { const out = {}, dump = (P) => ({ resume: P.resume, sum: P.sum, steps: P.steps.map(x => ({ n: x.n, v: x.verdict, q: x.quote, f: x.fixed ? x.fixed.t : '', by: x.fixed ? x.fixed.by : '', her: x.her || '', ds: (x.depStale || []).slice() })) });
    APP.S.all('eprog').forEach(pg => { const P = pg.solve && pg.solve.live && pg.solve.live.prior; if (P) out['L:' + pg.id] = dump(P); });
    APP.S.all('achat').forEach(se => { const T = (se.coach || {}).story || {}; Object.keys(T).forEach(k => { if (T[k].prior && !/^L:/.test(k)) out['C:' + k] = dump(T[k].prior); }); });
    return out; });
  const one = (L) => { const k = Object.keys(L).filter(x => /^L:/.test(x))[0] || Object.keys(L)[0]; return k ? L[k] : null; };
  const lastPrompt = (R) => (R.calls.filter(c => /# نوبتِ تازه/.test(c.user)).slice(-1)[0] || {}).user || '';

  // ===== S1 B31·D25 — pwB1 p3 «پس 294300 ÷ 3600000 = 0.082 کیلووات‌ساعت. گامِ ۳ هم میشه ۰٫۰۸۲ ÷ ۰٫۵ = ۰٫۱۶۴» =====
  await rp('B_pwB1', 8, async (R) => {
    const P = one(await LED(R)); chk(!!P, 'pwB1: the ledger exists');
    const s2 = P && P.steps[1], s3 = P && P.steps[2];
    chk(s2 && s2.v === 'ok' && /294300 ÷ 3600000 = 0\.082/.test(s2.f) && s2.by === 'her', 'B31·D25 (pwB1 p3): her verified fix of step 2 («انرژی») reaches step 2 — ✓ with her text :: ' + JSON.stringify(s2));
    chk(s3 && s3.v === 'ok' && /۰٫۰۸۲ ÷ ۰٫۵ = ۰٫۱۶۴/.test(s3.f), 'B31·D25: step 3 fixed in the same message :: ' + JSON.stringify(s3));
    chk(P && P.resume === 5, 'B31·D25: the resume point moves past the fixed steps to step 5 (still built on the old step 3) — not «از گامِ ۲» :: ' + (P && P.sum));
    chk(P && P.steps[4].ds.indexOf(3) >= 0, 'B31·D25: step 5 «وابسته به گامِ ۳ که اصلاح شد» (must be recomputed) :: ' + JSON.stringify(P && P.steps[4]));
  });
  await rp('B_pwB1', 21, async (R) => {
    const P = one(await LED(R)), u = lastPrompt(R);
    chk(P && P.steps[1].v === 'ok', 'B31·D25 (pwB1 to p11): step 2 stays ✓ to the end :: ' + JSON.stringify(P && P.steps[1]));
    chk(!/ازسرگیری از گامِ ۲(?![۰-۹])/.test(u), 'B31·D25: no later prompt tells the coach «ازسرگیری از گامِ ۲»');
    /* p11 «گامِ ۱۳ و ۱۴ رو قبول دارم، عجله‌ای نوشته بودم: ۱۸۰ ÷ ۱۲ = ۱۵ آمپر و کابل هم ۱۵ متر» — همان ریشه: گام‌های ۱۳ و ۱۴ اصلاح می‌شوند، نه گامِ تازهٔ ۲۰ و ۲۱ */
    chk(P && P.steps.length === 19 && P.steps[12].v === 'ok' && /۱۸۰ ÷ ۱۲ = ۱۵ آمپر/.test(P.steps[12].f) && P.steps[13].v === 'ok', 'B31·D25 look-alike (pwB1 p11): the redo of steps 13/14 fixes them (no duplicate steps 20/21) :: ' + JSON.stringify(P && P.steps.slice(12, 14)) + ' n=' + (P && P.steps.length));
    /* B31·D26 — «ولی گامِ ۱۵ همونه که نوشتم؛ اختلاف ۰٫۶ ولته دیگه، علامتش چه فرقی داره» = ردِ حکمِ گامِ ۱۵ (به معنا، بی «نه» ِ آغازین) */
    chk(P && P.steps[14].her === 'no', 'B31·D26 (pwB1 p11): «ولی گامِ ۱۵ همونه که نوشتم» is a dispute of step 15 :: ' + JSON.stringify(P && P.steps[14]));
  });
  // ===== S1 B31·D25 — pwB2 p3 «… وزن‌ها … جمع ۱۰۰. نمره‌ی مادر: شیراز ۲، تهران ۹» =====
  await rp('B_pwB2', 7, async (R) => {
    const P = one(await LED(R));
    /* B31·D28 — p2 «مادرم معیار نیست … چرا میگی معیارِ جاافتاده‌ست؟» دربارهٔ گامِ ۱ (گامِ ازسرگیری که پرسیده شد)، نه گامِ ۳ */
    chk(P && P.steps[0].her === 'no' && P.steps[2].her !== 'no', 'B31·D28 (pwB2 p2): the dispute binds to step 1 (the asked resume step), not step 3 :: ' + JSON.stringify(P && P.steps.map(x => [x.n, x.her])));
  });
  await rp('B_pwB2', 8, async (R) => {
    const P = one(await LED(R));
    chk(P && P.steps[0].v === 'ok' && P.steps[1].v === 'ok' && P.steps[2].v === 'ok', 'B31·D25 (pwB2 p3): her three correct fixes (criterion, weights = 100, mother scores) reach steps 1, 2, 3 :: ' + JSON.stringify(P && P.steps.map(x => [x.n, x.v, x.f.slice(0, 40)])));
    chk(P && /حقوق ۳۰، مسکن ۲۰/.test(P.steps[1].f) && !/حقوق ۳۰/.test(P.steps[0].f), 'B31·D25: the weights clause goes to step 2, never to the just-fixed step 1 (containment) :: ' + JSON.stringify(P && P.steps.slice(0, 2)));
    chk(P && P.resume === 4 && P.steps[3].ds.length > 0, 'B31·D25: step 4 (the weighted sum on the old weights) must be recomputed — resume at step 4 :: ' + (P && P.sum));
  });
  // ===== C31-3 — s28 p2 «… پس ۱/۲. باشه ثبتش کن» =====
  await rp('C_s28', 3, async (R) => {
    const D = await R.page.evaluate(() => { const o = []; APP.S.all('achat').forEach(se => { const T = (se.coach || {}).story || {}; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => o.push([x.k, x.t]))); }); return o; });
    chk(!D.some(x => x[0] === 'd' && /پس ۱\/۲/.test(x[1])), 'C31-3 (s28 p2): her conclusion «پس ۱/۲» is not filed as «داده (از گفت‌وگو)» :: ' + JSON.stringify(D.filter(x => x[0] === 'd')));
  });
  // ===== C31-42 — s29 p9 «یه اصلاح دربارهٔ باغچه: … اشتباه بود، دوباره شمردم، ۴۴ متره.» =====
  await rp('C_s29', 107, async (R) => {
    const D = await R.page.evaluate(() => { const o = []; APP.S.all('achat').forEach(se => { const T = (se.coach || {}).story || {}; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => o.push([x.k, x.t]))); }); return o; });
    chk(!D.some(x => x[0] === 'd' && /۴۴ متره/.test(x[1])), 'C31-42 (s29 p9): the correction sentence is not also a «داده» row :: ' + JSON.stringify(D.filter(x => /۴۴/.test(x[1]))));
  });
  // ===== C31-34 — pwC1 p33/p34 «آره، همون ۱۵۰ درسته» / «آره، همون ۶۰ میلیون درسته» =====
  await rp('C_pwC1', 82, async (R) => {
    const E = await R.page.evaluate(() => { const o = []; APP.liveAll().forEach(r => { const D = APP.dossier(r.p.id); (D && D.events || []).forEach(e => { if (e.k === 'accept') o.push(e.lines.join(' ¦ ')); }); }); return o; });
    chk(E.some(l => /۱۰۰ ⇒ ۱۵۰/.test(l)) && E.some(l => /۵۴/.test(l) && /۶۰/.test(l)), 'C31-34 (pwC1 p33–p34): each accepted proposal has its 📜 line :: ' + JSON.stringify(E));
  });

  // ===== شبیه‌های C136 (units) =====
  if (want('units')) { let p = null; try {
    const ctx = await b.newContext(); p = await ctx.newPage(); await p.goto(require('./lla_boot.js').FILE); await p.waitForFunction(() => window.APP && APP.STORY && APP.STORY.priorByName31, null, { timeout: 30000 });
    const U = await p.evaluate(() => { const ST = APP.STORY, o = {};
      const mk = (steps) => ({ steps: steps.map((s, i) => Object.assign({ n: i + 1, dep: [], said: [], bad: [], badC: [], her: '', why: '', fix: '' }, s)) });
      const y = (o2) => Object.assign({ nm31: true, mn: 0, lab: 0, test: false, dep: [] }, o2);
      const L1 = mk([{ step: 'جمع', quote: 'جمعِ خرید ۱۲۰', verdict: 'wrong', why: 'جمع غلط است' }, { step: 'جمع', quote: 'جمعِ فروش ۹۰', verdict: 'wrong', why: 'جمع غلط' }]);
      o.twoSame = ST.priorByName31(L1, y({ step: 'جمع', quote: 'جمعِ خرید ۱۳۰' }), {});
      const L2 = mk([{ step: 'وزن‌ها', quote: 'وزن‌ها: حقوق ۴۰٪', verdict: 'ok' }]);
      o.okStep = ST.priorByName31(L2, y({ step: 'وزن‌ها', quote: 'حقوق ۳۰' }), {});
      const L3 = mk([{ step: 'پنل', quote: 'پنل: ۰٫۵۹ ÷ ۴٫۵ = ۱۳۱ وات', verdict: 'wrong', why: 'توانِ لحظه‌ای' }]);
      o.noShare = ST.priorByName31(L3, y({ step: 'پنل', quote: 'امروز رفتم بازار' }), {});
      o.share = !!ST.priorByName31(L3, y({ step: 'پنل', quote: 'پنلِ ۶۰۰ وات می‌خوام' }), {});
      o.unnamed = ST.priorByName31(L3, y({ step: 'پنل', quote: 'پنلِ ۶۰۰ وات', nm31: false }), {});
      o.conc = ['پس ۱/۲', 'یعنی ۱۲ تا', 'پس‌فردا ۳ نفر میان', 'پس فردا ۳ نفر میان', 'پس‌انداز ۲ میلیون دارم', 'پسرم ۱۲ سالشه'].map(t => ST.CONC31.test(t));
      o.dataOf = ST.dataOf('دو بچه، یکی پسره، پس ۱/۲. پس‌انداز ۲ میلیون دارم.');
      const L4 = mk([{ step: 'الف', quote: 'گامِ ۱: ۲ + ۲ = ۴', verdict: 'ok' }, { step: 'ولتاژ', quote: 'گامِ ۲: ۱۲ − ۱۲٫۶ = ۰٫۶', verdict: 'wrong', why: 'علامت منفی است' }]); L4.resume = 2;
      o.same = (ST.priorRead(L4, 'ولی گامِ ۲ همونه که نوشتم؛ علامتش چه فرقی داره').acts || []).map(a => a.n + a.act);
      o.sameQ = (ST.priorRead(L4, 'گامِ ۲ همونه که نوشتم؟').acts || []).map(a => a.n + a.act);
      const L5 = mk([{ step: 'معیارها', quote: 'معیارها: حقوق، مسکن', verdict: 'incomplete', why: 'معیارِ مراقبت از مادر جا مانده' }, { step: 'وزن', quote: 'وزن‌ها', verdict: 'wrong', why: 'جمع ۱۱۰' }, { step: 'نمره‌ها', quote: 'نمره‌ها', verdict: 'incomplete', why: 'برای معیارِ جاافتاده نمره نیست' }]); L5.resume = 1;
      o.why1 = (ST.priorRead(L5, 'مادرم معیار نیست. چرا میگی معیارِ جاافتاده‌ست؟').acts || []).map(a => a.n + a.act);
      L5.resume = 2; o.why2 = (ST.priorRead(L5, 'چرا میگی معیارِ جاافتاده‌ست؟').acts || []).map(a => a.n + a.act);
      return o; });
    chk(U.twoSame === null, 'C136 look-alike: a model step name shared by two ledger steps binds nothing');
    chk(U.okStep === null, 'C136 look-alike: a named report on a ✓ step never rewrites it through the name path');
    chk(U.noShare === null && U.share === true, 'C136: the name binds only when the new text touches that step (shared word / value) :: ' + JSON.stringify([U.noShare, U.share]));
    chk(U.unnamed === null, 'C136: a report item with no step name of the model is never bound by name');
    chk(JSON.stringify(U.conc) === JSON.stringify([true, true, false, false, false, false]), 'C31-3 look-alikes: «پس/یعنی …» is a conclusion; «پس‌فردا / پس فردا / پس‌انداز / پسرم» are not :: ' + JSON.stringify(U.conc));
    chk(U.dataOf.some(t => /پس‌انداز ۲ میلیون/.test(t)) && !U.dataOf.some(t => /پس ۱\/۲/.test(t)), 'C31-3: dataOf keeps «پس‌انداز ۲ میلیون دارم», drops «پس ۱/۲» :: ' + JSON.stringify(U.dataOf));
    chk(U.same.indexOf('2no') >= 0, 'B31·D26 unit: «گامِ ۲ همونه که نوشتم» disputes step 2 :: ' + JSON.stringify(U.same));
    chk(U.sameQ.indexOf('2no') < 0, 'B31·D26 look-alike: «گامِ ۲ همونه که نوشتم؟» (a question) is not a dispute :: ' + JSON.stringify(U.sameQ));
    chk(U.why1.indexOf('1no') >= 0 && U.why1.indexOf('3no') < 0, 'B31·D28 unit: «چرا میگی …» goes to the asked resume step 1 :: ' + JSON.stringify(U.why1));
    chk(U.why2.indexOf('3no') >= 0, 'B31·D28 look-alike: when the resume step is not hit by her words, the best-matching step keeps it (step 3) :: ' + JSON.stringify(U.why2));
    ran.push('units'); await ctx.close(); } catch (e) { errors.push('units — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); } }

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('FAIL test_tour1_r31_prior (' + errors.length + ')\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r31_prior');
})();
