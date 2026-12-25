// تورِ پولیا، دستهٔ ۱، دورِ ۳۶ — اصلاح‌گرِ «take36» (دفترِ پس‌گرفتن، خوانندهٔ پذیرش، برگشتنِ حدسِ ردشده؛ پسرفت‌های دورِ ۳۵؛ نقشهٔ راه §10.2).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۵ از fixtureهای یخ‌زدهٔ tests/fixtures/r35_tour (ساختهٔ r35_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز؛ هر پرچمِ قرنطینهٔ تازه دوسویه (پرچم روشن ⇒ رفتارِ پیشین برمی‌گردد).
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). ONLY=A_s02,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r35_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto, q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* سطرهای sys پس از آخرین پیامِ او، 🎯 ها، حدس‌های مربی، وضعِ مسئله‌ها */
  const LIVE = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), C = s.coach || {}, M = s.msgs || [], lu = M.map(m => m.role).lastIndexOf('user');
    const o = { sys: M.slice(lu + 1).filter(m => m.role === 'sys').map(m => String(m.text || '')), sysAll: M.filter(m => m.role === 'sys').slice(-6).map(m => String(m.text || '')), P: [], fc: [],
      g: (C.guesses || []).map(g => ({ t: String(g.text || ''), res: g.res || '', by: g.resBy || '' })), cg: C.guess ? String(C.guess.text || '') : '', retCh: (C.retracts || []).slice(-2).map(r => (r.changes || []).join(' | ')).join(' || ') };
    let J = {}; try { J = JSON.parse(localStorage.getItem('mla.records.v1') || '{}'); } catch (e) { }
    Object.keys(J).forEach(k => { const r = J[k]; if (r && r.type === 'fcast' && r.judgedBy) o.fc.push({ q: String(r.q || ''), out: r.outcome || '', corr: (r.judgedBy.corr36 || []).map(c => ({ fix: c.fix, undo: !!c.undo36 })) }); });
    APP.liveAll().forEach(r => { const e = J['eprog_' + r.p.id] || {}, so = e.solve || {}, L = so.live || {}, bb = (so.b || [])[1] || {};
      o.P.push({ t: r.p.title, state: L.state || '', verdict: bb.verdict || '', g: (so.g || [])[1] ? { t: String(so.g[1].guess || so.g[1].text || ''), ref: !!so.g[1].refuted, sup: !!so.g[1].outSup } : null }); });
    return o; });
  const J = (x) => JSON.stringify(x);

  // ===== A35-2 — A s02 p23 «باشه، پس ۳ تا میله …» پس از «… ۲ تا میله بسه، نه ۳ تا» که صفحه ثبتش نکرده بود («چیزی برای عوض کردن نبود») =====
  await rp('A_s02', 236, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/پیش‌تر هم ثبت نشده بود/.test(L) && !/❓ اصلاحِ «۲ تا میله»/.test(L), 'A35-2 (s02 p23): taking back a correction the page never applied is one plain line («… پیش‌تر هم ثبت نشده بود؛ … همان‌طور که بود ماند»), never the closed ask :: ' + J(o.sys)); });
  await rp('A_s02', 237, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/ثبت شد/.test(L) && /بارگیری/.test(L) && !/جوابِ کدام پرسش/.test(L), 'A35-2 (s02 p24): her «آره» books the loading day (the only open ask) — no «جوابِ کدام پرسش بود؟» :: ' + J(o.sys)); });
  await rp('A_s02', 236, async (R) => { const o = await LIVE(R);
    chk(/❓ اصلاحِ «۲ تا میله» به «۳ تا میله»؟/.test(o.sys.join(' ')), 'TK36_TBNO on: the closed ask comes back (old path) :: ' + J(o.sys)); }, 'A_s02_TK36_TBNO', ['TK36_TBNO']);

  // ===== A35-4 (s05 p30) — «جلسهٔ شنبه یک ساعت و نیم نبود، ۸۰ دقیقه بود» (retract fact, rests []) — از آن پیام داوریِ یک 🎯 ثبت شده بود =====
  await rp('A_s05', 255, async (R) => { const o = await LIVE(R), L = o.sys.join(' '), F = o.fc.filter(f => /جلسهٔ هفتگیِ شنبه/.test(f.q));
    chk(!/چیزی در صفحه ثبت نشده بود/.test(L) && /🎯/.test(L) && /۸۰ دقیقه/.test(L) && /داوری همان ماند/.test(L), 'A35-4 (s05 p30): the correction reaches the 🎯 verdict recorded from that message — named, verdict kept (model rests []), never «nothing recorded» :: ' + J(o.sys));
    chk(F.length === 1 && F[0].out === 'شد' && F[0].corr.some(c => /۸۰/.test(c.fix)), 'A35-4 (s05 p30): the 🎯 keeps «شد» and carries the correction beside its evidence (her quote is not rewritten) :: ' + J(F)); });
  await rp('A_s05', 256, async (R) => { const o = await LIVE(R);   /* شبیه (p31 «… معمولاً ۸۰ دقیقه‌ان، ماهِ پیش ۶۰ …»): بی گزارشِ اصلاح، هیچ سطرِ تازه‌ای */
    chk(!o.sys.some(t => /مدرکِ داوری/.test(t)), 's05 p31 look-alike: a plain message with the same numbers writes nothing on the 🎯 :: ' + J(o.sys)); }, 'A_s05_p31');
  await rp('A_s05', 255, async (R) => { const o = await LIVE(R);
    chk(/چیزی در صفحه ثبت نشده بود/.test(o.sys.join(' ')), 'TK36_FCEV on: «nothing recorded» comes back (old path) :: ' + J(o.sys)); }, 'A_s05_TK36_FCEV', ['TK36_FCEV']);

  // ===== A35-4 (s08 p15) — «… نمیشه ۱۳، میشه ۱۴ دقیقه» (retract ans, msg «۹−۵=۴، بعد ۹+۴=۱۳», rests [solved, verdict]); جوابِ متنی ثبت نشده بود =====
  await rp('A_s08', 181, async (R) => { const o = await LIVE(R), L = o.sys.join(' '), P = o.P.filter(p => /۵ و ۹/.test(p.t))[0] || {};
    chk(!/چیزی در صفحه ثبت نشده بود/.test(L) && /«حل شد»/.test(L) && /حکمِ وارسی/.test(L), 'A35-4 (s08 p15): «solved» and the check verdict recorded after that message are set aside as the model reported (rests) — never «nothing recorded» :: ' + J(o.sys));
    chk(P.state === 'open' && P.verdict === 'unverified', 'A35-4 (s08 p15): the 5&9 problem is open again with its verdict set aside (history kept) :: ' + J(P)); });
  await rp('A_s08', 189, async (R) => { const o = await LIVE(R), P = o.P.filter(p => /۵ و ۹/.test(p.t))[0] || {};   /* p16 «همون ۱۳ درست بود» ⇒ همان دفتر برش می‌گرداند */
    chk(P.state === 'solved' && P.verdict === 'verified' && /↩/.test(o.sys.join(' ')), 'A35-4 (s08 p16): her take-back restores «solved» and the verdict exactly :: ' + J({ P, sys: o.sys }));
    chk(!/۹ \+ ۵ = ۱۴.{0,40}⟳ کهنه/.test(o.sys.join(' ')), 'A35-5 (s08 p16): the take-back does not mark her true «۹ + ۵ = ۱۴» stale :: ' + J(o.sys)); });
  await rp('A_s08', 189, async (R) => { const o = await LIVE(R);
    chk(/۹ \+ ۵ = ۱۴.{0,40}⟳ کهنه/.test(o.sys.join(' ')), 'TK36_TBK on: the stale mark on her true sum comes back (old path) :: ' + J(o.sys)); }, 'A_s08_TK36_TBK', ['TK36_TBK']);
  await rp('A_s08', 181, async (R) => { const o = await LIVE(R);
    chk(/چیزی در صفحه ثبت نشده بود/.test(o.sys.join(' ')), 'TK36_ANS on: «nothing recorded» comes back (old path) :: ' + J(o.sys)); }, 'A_s08_TK36_ANS', ['TK36_ANS']);

  // ===== A35-7 — A s01 p72 «آره، همون ۲۳٫۱۸ درسته؛ سهمش هم حدودِ ۰٫۳۹ میشه» روی پیشنهادهای یک اصلاح (۱۸٫۵ ⇒ ۱۹) =====
  await rp('A_s01', 363, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/✓ پیشنهادِ صفحه را پذیرفتی/.test(L) && !/کدام پیشنهاد را پذیرفتی/.test(L) && /۲۳٫۱۸/.test(L) && /۰٫۳۹/.test(L), 'A35-7 (s01 p72): proposals of ONE correction are one list — the values she named are accepted, no «کدام؟» over equal digits :: ' + J(o.sys));
    chk(/هنوز کهنه: .*۲۹/.test(L), 'A35-7 (s01 p72): the proposal she did not name (۳۰ ⇒ ۲۹) stays stale :: ' + J(o.sys)); });
  await rp('A_s01', 363, async (R) => { const o = await LIVE(R);
    chk(/کدام پیشنهاد را پذیرفتی/.test(o.sys.join(' ')), 'TK36_ACC on: the «کدام؟» over equal digits comes back (old path) :: ' + J(o.sys)); }, 'A_s01_TK36_ACC', ['TK36_ACC']);

  // ===== B35·D1 — B nB2 p11 «آره، همون ۶ میلیون و ۶۰۰ درسته» (اجزای مبلغِ مرکب عددِ جدا نیستند) =====
  await rp('B_nB2', 11, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/✓ پیشنهادِ صفحه را پذیرفتی/.test(L) && /۶ میلیون و ۶۰۰/.test(L) && !/کدام پیشنهاد/.test(L) && !/۶۰۰ هزار/.test(L.split('هنوز کهنه')[0]), 'B35·D1 (nB2 p11): «۶ میلیون و ۶۰۰» accepts only the proposal with that amount :: ' + J(o.sys)); });
  await rp('B_nB2', 11, async (R) => { const o = await LIVE(R);
    chk(/کدام پیشنهاد را پذیرفتی/.test(o.sys.join(' ')), 'TK36_ACC on (nB2): the three-way «کدام؟» comes back (old path) :: ' + J(o.sys)); }, 'B_nB2_TK36_ACC', ['TK36_ACC']);

  // ===== C25-8 / W2 — C s23 p5 «تخم‌مرغ ۹ تا زدم، نه ۸» (rests []) کنارِ حدسِ «زمان پخت هم ۲.۸ برابر میشه» که با روش رد شده بود =====
  await rp('C_s23', 30, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(!/«رد شد»\) دیگر برقرار نیست/.test(L) && /سرِ جایش ماند/.test(L) && !/چیزی در صفحه ثبت نشده بود/.test(L) && o.g.some(g => /۲.۸ برابر/.test(g.t) && g.res === 'refuted'), 'C25-8 (s23 p5): a guess she refuted on method stays refuted under a datum edit the model said nothing rests on :: ' + J({ sys: o.sys, g: o.g })); });
  await rp('C_s23', 30, async (R) => { const o = await LIVE(R);
    chk(/«رد شد»\) دیگر برقرار نیست/.test(o.sys.join(' ')), 'TK36_GUESS on: the refuted guess is reopened again (old path) :: ' + J(o.sys)); }, 'C_s23_TK36_GUESS', ['TK36_GUESS']);

  // ===== R34-D-5 — D s36 ✏️ «۲۶ میشه ۱۵٪. پس ۸ لیتر جوابه» ⇐ «۲۸ میشه ۱۴٪. پس ۸ لیتر کمه» روی حدسِ «پس ۸ لیتر جوابه؟» =====
  await rp('D_s36', 6, async (R) => { const o = await LIVE(R), L = o.sysAll.join(' ') + ' ' + o.retCh, g2 = o.g.filter(g => /۸ لیتر/.test(g.t))[0] || {};
    chk(!/«تأیید شد»\) دیگر برقرار نیست/.test(L) && g2.res !== 'confirmed', 'R34-D-5 (s36 p5): no approval she never gave is claimed (her «… جوابه؟» is a question, not a confirmed test) :: ' + J({ L: o.sysAll.slice(-2), ret: o.retCh, g: o.g }));
    chk(!/۲۸ میشه ۱۴٪/.test(g2.t || '') && !/۲۸ میشه ۱۴٪/.test(o.cg), 'R34-D-5 (s36 p5): the ✏️ rewrites only the guess\'s own words, not her whole new sentence :: ' + J({ g: o.g, cg: o.cg })); });
  await rp('D_s36', 6, async (R) => { const o = await LIVE(R);
    chk(o.g.some(g => g.res === 'confirmed' || /۲۸ میشه ۱۴٪/.test(g.t)) || /۲۸ میشه ۱۴٪/.test(o.cg), 'TK36_GQ+TK36_GSPAN on: the old claim/rewrite comes back (old path) :: ' + J({ g: o.g, cg: o.cg })); }, 'D_s36_TK36_GQ', ['TK36_GQ', 'TK36_GSPAN']);

  // ===== C35-10 — C pwC1 p30 «یه اصلاحِ دیگه: مساحتِ باغ ۲٫۵ هکتار نبود، ۳ هکتاره.» با retract.msg = «مساحتِ باغ ۲٫۵ هکتار» (همان بندِ پیامِ کنونی) =====
  await rp('C_pwC1', 84, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/از همین پیامِ تازه نقل شده بود/.test(L) && !/عددهای حساب‌شده از/.test(L), 'C35-10 (pwC1 p30): a retract quote that is the current message\'s own correction clause is refused (no made-up recomputations written) :: ' + J(o.sys)); });
  await rp('C_pwC1', 30, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');   /* شبیه (p10 «روزِ اول گفتم باغ ۲ هکتاره — اشتباه گفتم، ۲٫۵ هکتاره»): نقلِ پیامِ پیشین می‌نشیند */
    chk(/✓ اصلاح شد/.test(L) && /۲٫۵/.test(L), 'pwC1 p10 look-alike: a correction quoting the earlier message still lands :: ' + J(o.sys)); }, 'C_pwC1_p10');
  await rp('C_pwC1', 84, async (R) => { const o = await LIVE(R);
    chk(!/از همین پیامِ تازه نقل شده بود/.test(o.sys.join(' ')), 'TK36_CUR on: the current-message quote is accepted again (old path) :: ' + J(o.sys)); }, 'C_pwC1_TK36_CUR', ['TK36_CUR']);

  // ===== R34-D-8 (arms k/p) — D arD1 p5 «اشتباهی زدم؛ نه، همون بود — قبضِ من سی‌روزه‌ست. اون «نه» رو پس می‌گیرم» (retract msg = پیامِ اصلاحِ ۳۰ ⇐ ۲۸، fix «سی‌روزه») =====
  const STMT = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), C = s.coach || {}, T = C.story || {}, st = []; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => { if (x.stale31) st.push(String(x.t || '').slice(0, 80)); }));
    let pr = []; APP.liveAll().forEach(r => { let e = {}; try { e = JSON.parse(localStorage.getItem('mla.records.v1') || '{}')['eprog_' + r.p.id] || {}; } catch (er) { } const L = (e.solve || {}).live || {}; ((L.prior && L.prior.steps) || []).forEach(x => { if (x.stale || x.stale25) pr.push(x.n); }); });
    return { stmt: String(C.stmt || ''), st31: st, prior: pr }; });
  await rp('D_arD1', 7, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');   /* شبیه: خودِ اصلاحِ ۳۰ ⇐ ۲۸ می‌نشیند */
    chk(/۲۸/.test(L) && !/چیزی در صفحه ثبت نشده بود/.test(L), 'arD1 p4 look-alike: the correction 30 ⇒ 28 days lands :: ' + J(o.sys)); }, 'D_arD1_p4');
  await rp('D_arD1', 9, async (R) => { const o = await LIVE(R), L = o.sys.join(' '), S2 = await STMT(R);
    chk(/↩ اصلاحِ «۲۸ روز» را پس گرفتی/.test(L) && !/سی‌روزه/.test(S2.stmt), 'R34-D-8 (arD1 p5): «سی‌روزه» (= 30) takes the accepted correction back exactly — no «× سی‌روزه» chained into her formula :: ' + J({ sys: o.sys, stmt: S2.stmt }));
    chk(!S2.prior.length && !S2.st31.some(t => /۳۰/.test(t)), 'R34-D-8 (arD1 p5): the stale marks the 28-day correction put are withdrawn :: ' + J(S2));
    const cs = await R.page.evaluate(() => APP.liveCorrStale({ sess: APP.ASSIST.cur().id }));
    chk(!cs, 'R34-D-8 (arD1 p5): the 🧭 no longer says «نتیجه با عددِ پیشین به دست آمده بود» after the take-back :: ' + J(cs)); });
  await rp('D_arD1', 9, async (R) => { const cs = await R.page.evaluate(() => APP.liveCorrStale({ sess: APP.ASSIST.cur().id }));
    chk(!!cs, 'TK36_RT on: the 🧭 reads the take-back row as a statement change again (old path) :: ' + J(cs)); }, 'D_arD1_TK36_RT', ['TK36_RT']);
  await rp('D_arD1', 9, async (R) => { const o = await LIVE(R);
    chk(!/↩ اصلاحِ «۲۸ روز» را پس گرفتی/.test(o.sys.join(' ')), 'TK36_NUMW on: the glued number word is not read again (old path) :: ' + J(o.sys)); }, 'D_arD1_TK36_NUMW', ['TK36_NUMW']);

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r36_take36: NO ERRORS (' + ran.length + ' blocks)');
})();
