// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «stage» — F20 / C209) — مرحله و سرانجام فقط از شاهدِ درست:
//  «✅ حل شد / حل به نتیجه رسید» و «پیدا شد» فقط پس از نتیجه‌ای که جوابِ مجهولِ ثبت‌شده است و وارسی شده؛ نتیجهٔ میانی، فرضِ روشن‌شده، الگوی اکتشافی و «تموم شد» ِ تنها مرحله را
//  جابه‌جا نمی‌کنند؛ سرانجامِ حدس از وارسیِ خودِ او، نه از نتیجهٔ مسئلهٔ دیگری از همان سشن.
//  runners  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۱ از fixtureهای یخ‌زدهٔ tests/fixtures/r31_tour (C206): B s15 p6 (B31·D4)، B s20 p5 (B31·D6)، B s13 p7 (B31·D11)، D aD1 p4–p5 (D31-19)
//           و شبیه‌های نگه‌داشته: A s10 (C183: «مقصد: حل شد ✓»)، B aB2f (PASS).
//  units    شبیه‌های C136 روی همان تابع‌های صفحه (APP.STORY) از جمله‌های خودِ دونده‌ها.
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ BASE31). ONLY=B_s15,B_s20,B_s13,D_aD1,D_dp1,B_bp1,B_aB4,A_s10,B_aB2f,units
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  /* EXPECTED-REOPENED (decisions/RULINGS_S10_2.md, integration integrate31): the checks whose message starts with a prefix below test behaviour that
     the §10.2 integration QUARANTINED — code kept, store/display path off by a flag in APP.Q31 (docs/overhaul/REMOVAL_CANDIDATES.md). Such a run is
     replayed twice: flags ON (set before load) ⇒ every check must pass (the kept code still does what the fixer proved); flags OFF (the shipped state)
     ⇒ the named checks must FAIL (the id is reopened and stays on the round-31 defect list) and every other check of the run must still pass.
     Remove an entry only when the id is redone through a model report. */
  const REOPEN31 = { B_s20: [['T5'], ['B31·D6: the 🧭 strip names'], 'B31·D6 label half'] };
  /* rebuild37 (dossier37): B_s15 (B31·D4 s15 p3) left this list — the destination now comes from the model's report (the pinned goal, a52 DS37.destOf) before the
     page's question-sentence pick, so the role-play problem is not her destination in the shipped state (without T6) as well. Two-sided check of the same path:
     Q31.RB37_DOSSIER37_OLD in tests/test_tour1_r37_dossier37.js (B36·D8 oB1p8_OLD). */
  /* دورِ ۳۶ (bind36): B_s13 (B31·D11) از این فهرست بیرون آمد — همان شناسه حالا از راهِ گزارشِ مدل بسته است (ph ِ صریحِ مدل پیش از بازنگری ⇒ نتیجه جوابِ کل نیست، a45 ST.wholeRes)،
     پس در وضعِ ارسالی (بی T3) هم باید بگذرد. دوسویگیِ همان راه: Q31.BN36_STAGE در tests/test_tour1_r36_bind36.js (nB3). */
  let OFF = null;
  const chk = (c, m) => { const n = OFF && OFF.names.filter(x => String(m).indexOf(x) === 0)[0]; if (n) { if (!c) OFF.fail[n] = 1; return; } if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, opt, fn) => { const Q = REOPEN31[name]; if (!Q || !want(name)) return rp0(name, opt, fn);
    await rp0(name, Object.assign({}, opt || {}, { q31: Q[0] }), fn);
    OFF = { names: Q[1], fail: {} }; try { await rp0(name, opt, fn); } finally { const o = OFF; OFF = null; Q[1].forEach(n => { if (!o.fail[n]) errors.push(n + ' :: quarantined (' + Q[0].join('+') + ', ' + Q[2] + ') but it still passes with the flag off'); }); } };
  const rp0 = async (name, opt, fn) => { if (!want(name)) return; let R = null;
    try { R = await replayRun(b, name, Object.assign({ rich: true }, opt || {})); await fn(R); ran.push(name); } catch (e) { errors.push(name + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R && R.close) await R.close().catch(() => { }); };
  /* نوارِ 🧭 ِ هر نوبت (متنِ صفحه) */
  const strips = (R) => (R.turns || []).map(t => ({ c: t.c, s: String((t.r && t.r.x) || '').split('\n').filter(l => /اکنون: [^\n]*مقصد: |مقصد: حل شد/.test(l)).join(' || ') }));
  const turnOf = (u) => String(u || '').split('# نوبتِ تازه').pop();
  const callFor = (R, re) => { const c = (R.calls || []).filter(x => re.test(turnOf(x.user))); return c.length ? c[c.length - 1].user : ''; };
  /* 📜 (دامپِ غنیِ دلتایی): آخرین مقدارِ هر کلید */
  const logOf = (R) => { let log = {}; (R.turns || []).forEach(t => { if (t.d && t.d.log) log = t.d.log; }); const L = []; Object.keys(log).forEach(k => (log[k] || []).forEach(x => L.push(String(x)))); return L; };
  const J = (x) => JSON.stringify(x).slice(0, 900);

  // ===== B31·D4 — B s15 p6 «… دو تا از بچه‌ها ایده دادن، بقیه نه …» (مربی؛ مسئلهٔ خودش: کلاسِ ساکت) =====
  await rp('B_s15', {}, async (R) => {
    const S = strips(R).filter(x => x.s);
    chk(S.length && S.every(x => !/اکنون: بازنگری|حل به نتیجه رسید/.test(x.s)), 'B31·D4 (s15 p6): a sub-result («دو نفر ایده دادند») moves nothing — no «بازنگری», no «حل به نتیجه رسید» :: ' + J(S));
    chk(S.every(x => !/مقصد: (?:مسئله: )?دو مثلث/.test(x.s)), 'B31·D4 (s15 p3): the role-play problem («تو شاگرد باش من معلم. مسئله: دو مثلث …») is not her destination :: ' + J(S.slice(-1)));
    chk(S.slice(-1)[0] && /اکنون: طرحِ نقشه/.test(S.slice(-1)[0].s), 'B s15 p7 «یه فکر دیگه: می‌خوام فهرست … بخونم. خوبه؟» is a plan she asks about ⇒ «طرح», not «اجرای طرح» :: ' + J(S.slice(-1)));
  });
  // ===== B31·D6 — B s20 p5 «فرضم اینه که «…». … مقاله رو دارم می‌نویسم. تموم شد دیگه!» پس از شاهدِ شمارشیِ p4 =====
  await rp('B_s20', {}, async (R) => {
    const S = strips(R).filter(x => x.s);
    chk(S.length && S.every(x => !/اکنون: بازنگری|حل به نتیجه رسید/.test(x.s)), 'B31·D6 (s20 p5): «تموم شد دیگه!» on an exploratory hypothesis moves nothing :: ' + J(S.slice(-2)));
    chk(/ناتمام — اکتشافی: «نسبت τ_I به τ_E/.test((S.slice(-1)[0] || {}).s || ''), 'B31·D6: the 🧭 strip names her hypothesis «ناتمام — اکتشافی» :: ' + J(S.slice(-1)));
    const P5 = callFor(R, /تموم شد دیگه!/);
    chk(/ناتمام — اکتشافی/.test(P5.split('# نوبتِ تازه')[0]), 'B31·D6 (s20 p5): the B162 line («ناتمام — اکتشافی» … «حل شد» نگو) is in the prompt of that very turn :: ' + (P5 ? 'no B162 line' : 'no prompt'));
  });
  // ===== B31·D11 — B s13 p7 «… پس اون فرضم غلط بود و ابهامم هم حل شد» (مسئلهٔ زندهٔ زندگی؛ گزینه‌اش هنوز اجرا نشده) =====
  await rp('B_s13', {}, async (R) => {
    const S = strips(R).filter(x => x.s);
    chk(S.length && S.every(x => !/اکنون: بازنگری|حل به نتیجه رسید/.test(x.s)), 'B31·D11 (s13 p7): a clarified assumption moves nothing :: ' + J(S.slice(-1)));
    const P7 = callFor(R, /ابهامم هم حل شد/), H = P7.split('# نوبتِ تازه')[0];
    chk(P7 && !/نتیجه‌ای گفتی/.test(H), 'B31·D11 (s13 p7): the live problem\'s turn question is not «نتیجه‌ای گفتی — با واقعیت سنجیدی‌اش؟» :: ' + (P7 ? H.slice(H.indexOf('نتیجه‌ای گفتی') - 80, H.indexOf('نتیجه‌ای گفتی') + 120) : 'no prompt'));
    chk(/فرضی که داشتی روشن شد — حالا گزینه‌ات با این دانستهٔ تازه/.test(H), 'B31·D11 (C209): the page asks «حالا گزینه‌ات با دانستهٔ تازه؟» :: ' + (P7 ? 'absent' : 'no prompt'));
  });
  // ===== D31-19 — D aD1 p4–p5 (۹ ساله): «… پس ۵ تا گوسفنده؟ نه وایسا... ۴ تا!» سپس «۴ تا گوسفند ۱۶ تا پا … ۱۶ و ۱۲ میشه ۲۸! … درسته!» =====
  await rp('D_aD1', {}, async (R) => {
    const L = logOf(R), G = L.filter(l => /^guess \| حدس \(از گفت‌وگو\) \| ۴ تا/.test(l));
    const P = await R.page.evaluate(() => { const s = APP.ASSIST.cur(); return ((s && s.coach && s.coach.guesses) || []).map(g => ({ t: g.text, res: g.res || '', from: g.resFrom || '' })); });
    chk(P.length && P.every(g => g.res === 'confirmed'), 'D31-19 (aD1 p5): her own check confirms the guess «۴ تا» — «تأیید شد», never «رد شد» :: ' + J(P));
    chk(P.every(g => !/سه‌چرخه|دوچرخه/.test(g.from)), 'D31-19: the guess is never judged by the result of another problem of the same session («۳ تا سه‌چرخه و ۵ تا دوچرخه») :: ' + J(P));
    chk(G.length, 'D31-19: the guess line is in 📜 :: ' + J(L.filter(l => /حدس/.test(l))));
    /* B26·D31 (B oB1 p27؛ unit-only: oB1 از نوبتِ ۷ در NONREPRO است، پس بازپخشِ صفحه‌ای به آن نمی‌رسد) — روی رکوردِ واقعیِ همین مسئلهٔ حل‌شده در گفت‌وگو: حکمی که اصلاحِ خودش کنار زد */
    const B26 = await R.page.evaluate(() => { const r = (APP.liveAll() || []).filter(x => APP.dossier(x.p.id).state === 'حل شد')[0]; if (!r) return null; const pid = r.p.id;
      const before = { st: APP.dossier(pid).state, dest: APP.ROUTE.model(pid).dest };
      const pg = APP.S.get('eprog_' + pid), b = pg.solve.b[1], keep = JSON.stringify(b);
      b.chkSup = { at: new Date().toISOString(), by: 'u9', from: 'u5', verdictPrev: b.verdict || 'verified', note: 'اصلاح شد ⇐ حکمِ «وارسی شد» روی داده‌ای بود که خودش اصلاح کرد' }; b.verdict = 'unverified'; APP.S.put(pg);
      const after = { st: APP.dossier(pid).state, dest: APP.ROUTE.model(pid).dest, ev: APP.dossier(pid).events.filter(e => e.k === 'state').map(e => (e.lines || []).join(' ') + ' | ' + (e.out || '')) };
      pg.solve.b[1] = JSON.parse(keep); APP.S.put(pg); return { before, after }; });
    chk(B26 && B26.before.st === 'حل شد' && B26.before.dest === 'حل شد ✓', 'look-alike B26·D31: a solved problem with its verdict standing keeps «حل شد» / «حل شد ✓» :: ' + J(B26));
    chk(B26 && /حکمِ وارسی پس از اصلاحِ خودت کنار رفت/.test(B26.after.st) && !/✓/.test(B26.after.dest) && B26.after.ev.some(l => /دوباره وارسی شود/.test(l)), 'B26·D31 (unit on real records): «حل شد» whose verdict her correction superseded is marked in 📜 and 🧭 :: ' + J(B26 && B26.after));
  });
  // ===== «نتیجه را وارسی کن» پس از وارسیِ خودِ او پرسیده نمی‌شود — D31-17 (D dp1 p6–p8)، B24·D15 (B bp1 p11)، B31·D22 (B aB4 p8) =====
  const ANS = '[در گفت‌وگو پاسخ گرفته — دوباره نپرس]';
  const listLine = (u, re) => String(u || '').split('# نوبتِ تازه')[0].split('\n').filter(l => re.test(l))[0] || '';
  await rp('D_dp1', { rich: false }, async (R) => {
    const P = callFor(R, /دوست داشتم که خودم فهمیدم مثلث نصفِ مستطیله/), Lb = listLine(P, /پرسش‌های «بازنگری»/);
    chk(Lb && new RegExp('b1\\) می‌توانی نتیجه را وارسی کنی[^\\n]*?' + ANS.replace(/[[\]]/g, '\\$&')).test(Lb), 'D31-17 (dp1 p7, after her two checks «۴ در ۲ …» / «۱۰ در ۷ …»): b1 «می‌توانی نتیجه را وارسی کنی» is answered, not proposed again :: ' + Lb.slice(0, 300));
  });
  await rp('B_bp1', { rich: false }, async (R) => {
    const P = callFor(R, /x²−9 = \(x−3\)\(x\+3\)\. درسته؟/), Lb = listLine(P, /پرسش‌های «بازنگری»/);
    chk(Lb && Lb.indexOf('b1) می‌توانی نتیجه را وارسی کنی') >= 0 && Lb.split('b2)')[0].indexOf(ANS) >= 0, 'B24·D15 (bp1 p11 «… درسته؟ با ضرب پرانتز هم چک کردم»): her own check in the same message answers b1 :: ' + Lb.slice(0, 300));
    /* B31·D16 (bp1 p7 «پس برای هر n فرد n²−1 بر ۸ بخش‌پذیره. حل شد!»): نتیجهٔ «برای هر n» حرفِ کلی‌تر کردن نیست ⇒ پارادوکسِ مخترع پرسشِ نوبت نیست */
    const P7 = callFor(R, /پس برای هر n فرد n²−1 بر ۸ بخش‌پذیره/);
    chk(P7 && !/پارادوکسِ مخترع/.test(P7.split('# نوبتِ تازه')[0]), 'B31·D16 (bp1 p7): «پس برای هر n … حل شد!» is not talk of generalising — no invention-paradox line :: ' + (P7 ? 'present' : 'no prompt'));
    const P10 = callFor(R, /اینکه خودم الگو رو پیدا کردم خیلی حال داد/), L10 = listLine(P10, /پرسش‌های «بازنگری»/);
    chk(L10.split('b2)')[0].indexOf(ANS) >= 0, 'look-alike bp1 p10: the earlier answered b1 stays answered :: ' + L10.slice(0, 200));
  });
  await rp('B_aB4', { rich: false }, async (R) => {
    const P = callFor(R, /درسم این بود: وقتی حدس زدم و زیاد شد/), Lb = listLine(P, /پرسش‌های همین مرحله \(برای همین نوعِ مسئله\)/);
    chk(Lb && Lb.split('b2)')[0].indexOf(ANS) >= 0, 'B31·D22 (aB4 p8): «جواب را در شرط جای‌گذاری کن» after her «وارسی کردم: ۲۳ + ۱۲ = ۳۵ سر …» is answered :: ' + Lb.slice(0, 300));
    const V = await R.page.evaluate(() => (APP.liveAll() || []).map(r => { const b = ((APP.S.get('eprog_' + r.p.id) || {}).solve || {}).b; return b && b[1] ? b[1].verdict + '|' + b[1].chkBy : ''; }));
    chk(V.some(v => /^verified\|page31$/.test(v)), 'B31·D22: the closing verdict is «وارسی شد — با پیام‌های خودت» from her own numeric check message (not «شاید») :: ' + J(V));
  });
  // ===== شبیه‌های نگه‌داشته (C209) =====
  await rp('A_s10', {}, async (R) => {
    const S = strips(R).filter(x => x.s);
    chk(S.some(x => /مقصد: حل شد ✓/.test(x.s)), 'look-alike A s10 (C183): a verified result keeps «مقصد: حل شد ✓» :: ' + J(S.slice(-1)));
  });
  await rp('B_aB2f', {}, async (R) => {
    const S = strips(R).filter(x => x.s);
    chk(S.every(x => !/ناتمام — اکتشافی|نتیجه هنوز وارسی نشده/.test(x.s)), 'look-alike B aB2f (PASS): nothing of C209 appears :: ' + J(S));
  });

  // ===== شبیه‌های C136 (units) — جمله‌های خودِ دونده‌ها =====
  if (want('units')) { try {
    const ctx = await b.newContext(); const p = await ctx.newPage(); await p.goto(require('./lla_boot.js').FILE); await p.waitForFunction(() => window.APP && APP.STORY && APP.STORY.notAns209, null, { timeout: 30000 });
    const U = await p.evaluate(() => { const ST = APP.STORY, na = (u, r) => ST.notAns209(u, r || '');
      return {
        assume: na('سلام، یه هفته گذشت. از کارشناس منابع انسانی پرسیدم: … پس اون فرضم غلط بود و ابهامم هم حل شد.', 'پس اون فرضم غلط بود و ابهامم هم حل شد'),
        solved: na('مسئله حل شد، جوابش ۱۲ مترمکعب شد.', 'جوابش ۱۲ مترمکعب شد'),
        myProb: na('مشکلم حل شد، باهاش حرف زدم و قبول کرد.', ''),
        explore: na('هفته‌ی پنجم. دامنه رو محدود کردم: فرضم اینه که «نسبت τ_I به τ_E تعیین‌کننده‌ست». مقاله رو دارم می‌نویسم. تموم شد دیگه!', '«نسبت τ_I به τ_E تعیین‌کننده‌ست»'),
        guessThenCalc: na('حدس می‌زنم ۵ باشه. حساب کردم: ۲۰ تقسیم بر ۴ میشه ۵ شد.', '۲۰ تقسیم بر ۴ میشه ۵ شد'),
        role: ST.roleplay31('مثلاً... «اینجا چی رو می‌خوایم پیدا کنیم؟». خب بیا تمرین کنیم، تو شاگرد باش من معلم. مسئله: دو مثلث …'),
        roleNo: ST.roleplay31('شاگردم گفت جوابش ۵ میشه، من معلمشم و نمی‌دونم درسته یا نه.'),
        unq: ST.unq209('با سؤال کلی شروع کردم: «چی رو می‌خوایم پیدا کنیم؟» دو تا از بچه‌ها ایده دادن') };
    });
    chk(U.assume === 'assume', 'unit B31·D11: «… فرضم غلط بود و ابهامم هم حل شد» ⇒ a clarified assumption :: ' + U.assume);
    chk(U.solved === '' && U.myProb === '', 'unit look-alike: «مسئله حل شد، جوابش ۱۲ …» and «مشکلم حل شد» are not assumptions :: ' + J([U.solved, U.myProb]));
    chk(U.explore === 'explore', 'unit B31·D6: «فرضم اینه که «…» … تموم شد دیگه!» ⇒ exploratory :: ' + U.explore);
    chk(U.guessThenCalc === '', 'unit look-alike: «حدس می‌زنم ۵ باشه. حساب کردم: … ۵ شد» — the computed result is not exploratory :: ' + U.guessThenCalc);
    chk(U.role === true && U.roleNo === false, 'unit B31·D4: role-play frame «تو شاگرد باش من معلم» (and «من معلمشم» is not one) :: ' + J([U.role, U.roleNo]));
    chk(!/پیدا کنیم/.test(U.unq) && /ایده دادن/.test(U.unq), 'unit B31·D4: her quoted classroom question is not her own words :: ' + U.unq);
    ran.push('units'); await ctx.close(); } catch (e) { errors.push('units — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); } }

  console.log('ran: ' + ran.join(', '));
  console.log(errors.length ? 'ERRORS (' + errors.length + '):\n' + errors.join('\n') : 'NO ERRORS');
  await b.close(); process.exit(errors.length ? 1 : 0);
})();
