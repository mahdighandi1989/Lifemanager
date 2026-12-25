// تورِ پولیا، دستهٔ ۱، دورِ ۳۵ — اصلاح‌گرِ «take35» (پس‌گرفتن و اصلاحِ یک اصلاح؛ پسرفت‌های دورِ ۳۴ نسبت به دورِ ۳۳؛ نقشهٔ راه §10.2).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۴ از fixtureهای یخ‌زدهٔ tests/fixtures/r34_tour (ساختهٔ r34_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز، و یک شبیه که باید کار کند. هر پرچمِ قرنطینهٔ تازه دوسویه:
//  پرچم روشن ⇒ رفتارِ پیشین برمی‌گردد (وارسیِ نام‌برده شکست می‌خورد). هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture).
//  ONLY=D_dp2,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r34_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto, q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* سطرهای sys ِ آخر، نشان‌های کهنهٔ 📜/سشن، صورتِ گفت‌وگو، دادهٔ فرم، حکم/وضعِ مسئله‌ها، دفترِ اصلاح‌ها */
  const LIVE = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), C = s.coach || {}, o = { sys: (s.msgs || []).filter(m => m.role === 'sys').slice(-2).map(m => String(m.text || '')), stmt: String(C.stmt || ''), st31: [], st26: (s.stale26 || []).length, P: [],
      ret: (C.retracts || []).slice(-4).map(r => ({ ok: r.ok, cur: r.cur, src: r.src, fix: r.fix, old: r.old, err: r.err || '', und: !!r.undone33 })) };
    const T = C.story || {}; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => { if (x.stale31) o.st31.push(String(x.t || '').slice(0, 80) + ' :: ' + String(x.stale31.line || '').slice(0, 120)); }));
    APP.liveAll().forEach(r => { const pg = APP.S.get('eprog_' + r.p.id), so = (pg && pg.solve) || {}, bb = (so.b || [])[1] || {}, L = so.live || {}, u1 = (so.u || [])[1] || {};
      o.P.push({ t: r.p.title, stmt: String(r.p.statement || '').slice(0, 300), verdict: bb.verdict || '', state: L.state || '', dl: (u1.dl || []).map(x => x.t).join(' | ').slice(0, 300), st24: (L.stale24 || []).length,
        prior: ((L.prior && L.prior.steps) || []).map(x => [x.n, !!(x.stale || x.stale25)]) }); });
    return o; });
  const last = (o) => o.sys[o.sys.length - 1] || '';

  // ===== R34-D-11 — D dp2 p7 «نه، جوابم عوض شد، ۲۲۰ متره.» روی «… ۷۲۰۰۰ ÷ ۳۶۰۰ = ۲۰ متر بر ثانیه، ضربدر ۱۰ میشه ۲۰۰ متر» ِ ✓ =====
  //  مدل: retract {msg:«ضربدر ۱۰ میشه ۲۰۰ متر», what:ans, fix:«۲۲۰ متره», old:«۲۰۰ متر»} — حسابِ همان سطر با ۲۲۰ ✗ می‌شود ⇒ وارسی شکست، اعمال نمی‌شود
  await rp('D_dp2', 19, async (R) => { const o = await LIVE(R), L = last(o);
    chk(!/✓ اصلاح شد/.test(L) && /۲۰ × ۱۰/.test(L) && /۲۰۰/.test(L) && /نمی‌خواند/.test(L), 'R34-D-11 (dp2 p7): a model take-back that makes the ✓-checked line «۲۰ × ۱۰ = ۲۰۰» arithmetically wrong (220) is not applied; her line shows the line\'s own arithmetic :: ' + JSON.stringify(L));
    chk(o.st31.length === 0 && o.ret.length && o.ret[o.ret.length - 1].ok === false, 'R34-D-11: nothing marked stale, the report is filed as not applied :: ' + JSON.stringify({ st31: o.st31, ret: o.ret.slice(-1) }));
  });
  /* دوسویه: Q31.TK35_ARITH ⇒ رفتارِ پیشین («✓ اصلاح شد … ⇒ «۲۲۰ متر»») */
  await rp('D_dp2', 19, async (R) => { const o = await LIVE(R);
    chk(/✓ اصلاح شد/.test(last(o)) && /۲۲۰/.test(last(o)), 'TK35_ARITH on: the arithmetically wrong take-back is applied again (old path) :: ' + JSON.stringify(last(o))); }, 'D_dp2_TK35_ARITH', ['TK35_ARITH']);
  // ===== R34-D-14 (dp2 p8) — «هیچی، قاطی کردم؛ همون ۲۰۰ درسته.» (retract msg = پیامِ اصلاحِ ردشده، fix «۲۰۰») ⇒ «… پیش‌تر هم ثبت نشده بود؛ «۲۰۰ …» همان ماند» =====
  await rp('D_dp2', 21, async (R) => { const o = await LIVE(R), L = last(o);
    /* اصلاحِ ۲۲۰ ثبت نشده بود؛ تنها رکوردِ همان پیام («از گفت‌وگو»: ۲۲۰ ِ گفتهٔ خودش) به ۲۰۰ برمی‌گردد — یا، بی رکورد، «… پیش‌تر هم ثبت نشده بود؛ … همان ماند» */
    chk(!/چیزی در صفحه ثبت نشده بود/.test(L) && (/همان‌طور که بود ماند/.test(L) || /«۲۰۰» \(اصلاح شد ⇐ «۲۲۰»\)/.test(L)), 'R34-D-14 (dp2 p8): taking back a correction the page had refused says truthfully that 200 stays / is back (never «nothing recorded») :: ' + JSON.stringify(L));
    chk(o.st31.length === 0, 'R34-D-14 (dp2 p8): no stale mark left on her «… ۲۰۰ متر» line :: ' + JSON.stringify(o.st31)); });

  // ===== R34-D-14 (tD3 p15) — «نه، همون ۱۲۰ درست بود.» پس از «دستمزدِ هر روپوش ۱۲۰ نمیشه، ۱۳۰ میشه» (retract msg در پیامِ اصلاح، fix «۱۲۰» بی «هزار») =====
  await rp('D_tD3', 25, async (R) => { const o = await LIVE(R);   /* شبیه: خودِ اصلاح کهنه می‌کند */
    chk(/۵۰۴۰ هزار ⇒ ۵۴۶۰ هزار/.test(o.sys.join(' ')), 'tD3 p14 look-alike: the correction 120⇒130 itself marks 5040 stale with 5460 :: ' + JSON.stringify(last(o))); }, 'D_tD3_p14');
  await rp('D_tD3', 26, async (R) => { const o = await LIVE(R), L = last(o);
    chk(/↩ اصلاحِ «۱۳۰» را پس گرفتی/.test(L) && !/چیزی در صفحه ثبت نشده بود/.test(L), 'R34-D-14 (tD3 p15): the take-back of «۱۳۰» (her «۱۲۰» without «هزار» = the recorded «۱۲۰ هزار») restores the prior state :: ' + JSON.stringify(L));
    chk(!o.st31.some(t => /۵۴۶۰/.test(t)) && !/۵۴۶۰/.test(JSON.stringify(o.P)), 'R34-D-14 (tD3 p15): the 5460 stale marks of the taken-back correction are withdrawn :: ' + JSON.stringify(o.st31)); });
  await rp('D_tD3', 26, async (R) => { const o = await LIVE(R);
    chk(!/↩ اصلاحِ «۱۳۰»/.test(last(o)), 'TK35_CHAIN on: the fix is compared with the whole fragment «… ۱۲۰ هزار» again (old path, no take-back) :: ' + JSON.stringify(last(o))); }, 'D_tD3_TK35_CHAIN', ['TK35_CHAIN']);
  // ===== R34-D-14 / R32-D-7 (tD3 p54) — «… ۲۸۰۰ هزار تومنه، اون ۲ میلیون و ۷۰۰ رو قاطی کردم» (retract msg = پیامِ اصلاحِ «۲ میلیون و ۴۰۰ ⇐ ۲ میلیون و ۷۰۰») =====
  await rp('D_tD3', 23, async (R) => { const o = await LIVE(R);   /* شبیه (p12 «۱۹۰ هم نیست، ۱۹۵ ـه»): اصلاحِ یک اصلاح که پیش‌تر هم می‌نشست */
    chk(/۱۹۵/.test(last(o)) && !/چیزی در صفحه ثبت نشده بود/.test(last(o)), 'tD3 p12 look-alike: the correction of a correction 190⇒195 lands :: ' + JSON.stringify(last(o))); }, 'D_tD3_p12');
  await rp('D_tD3', 68, async (R) => { const o = await LIVE(R), L = last(o);
    chk(!/چیزی در صفحه ثبت نشده بود/.test(L) && /۲۸۰۰ هزار/.test(L), 'R34-D-14 (tD3 p54): a correction of an accepted correction lands as a new correction of the same datum at its source (never «nothing recorded») :: ' + JSON.stringify(L)); });
  await rp('D_tD3', 68, async (R) => { const o = await LIVE(R);
    chk(/چیزی در صفحه ثبت نشده بود/.test(last(o)), 'TK35_REBASE on: «nothing recorded» comes back (old path) :: ' + JSON.stringify(last(o))); }, 'D_tD3_TK35_REBASE', ['TK35_REBASE']);
  // ===== R34-D-14 / R32-D-14 (tD1 p27) — «نه ببخشید، ۱۷۰ هم نیست، ۱۸۰ ـه.» پس از «قرنیز متری ۱۶۰ نیست، ۱۷۰ ـه» =====
  await rp('D_tD1', 51, async (R) => { const o = await LIVE(R), L = last(o);
    chk(!/چیزی در صفحه ثبت نشده بود/.test(L) && /۱۸۰/.test(L), 'R34-D-14 (tD1 p27): the second correction 170⇒180 lands (never «nothing recorded») :: ' + JSON.stringify(L));
    chk(o.st31.some(t => /۱۸۰/.test(t)) && !o.st31.some(t => /با متری ۱۷۰/.test(t)), 'R34-D-14 (tD1 p27): her قرنیز line is stale «with 180», no longer «with 170» :: ' + JSON.stringify(o.st31)); });

  // ===== B34·D4 — B s14 p9 «… نه، همون اولی درست بود: ۰.۱۶.» ⇒ نشانِ «⟳ کهنه» ِ سطرِ حسابِ «… جواب ۰.۱۶» هم برداشته می‌شود =====
  await rp('B_s14', 10, async (R) => { const o = await LIVE(R);
    chk(o.st31.some(t => /۰\.۱۶|0\.16/.test(t)), 'B34·D4 look-alike (s14 p8): the correction 0.16⇒0.19 marks her calc line stale :: ' + JSON.stringify(o.st31)); }, 'B_s14_p8');
  await rp('B_s14', 13, async (R) => { const o = await LIVE(R);
    chk(/↩ اصلاحِ «۰\.۱۹» را پس گرفتی/.test(o.sys.join(' ')) && o.st31.length === 0, 'B34·D4 (s14 p9): the take-back also withdraws the stale mark the correction put on her calc line (window ends after the whole action) :: ' + JSON.stringify({ L: last(o).slice(0, 200), st31: o.st31 })); });
  await rp('B_s14', 13, async (R) => { const o = await LIVE(R);
    chk(o.st31.length > 0, 'TK35_T1 on: the window ends at the retract row again — the late stale mark stays (old path) :: ' + JSON.stringify(o.st31)); }, 'B_s14_TK35_T1', ['TK35_T1']);

  // ===== A33-8 — A s02 p21 «باشه، پس ۳ تا میله.» پس از «جوابم عوض شد: … ۲ تا میله بسه، نه ۳ تا» =====
  await rp('A_s02', 233, async (R) => { const o = await LIVE(R);   /* شبیه: اصلاحِ ۳ ⇐ ۲ خودش اعمال شد */
    chk(/«۲» \(اصلاح شد ⇐ «۳»\)/.test(last(o)), 'A33-8 look-alike (s02 p20): the correction 3⇒2 itself is applied :: ' + JSON.stringify(last(o))); }, 'A_s02_p20');
  await rp('A_s02', 235, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/↩ اصلاحِ «۲ تا میله» را پس گرفتی/.test(L) && !/آزمودی و رد شد/.test(L), 'A33-8 (s02 p21): the take-back of the accepted correction is not vetoed by the refuted-guess guard; the record goes back to 3 :: ' + JSON.stringify(o.sys)); });
  await rp('A_s02', 235, async (R) => { const o = await LIVE(R);
    chk(/آزمودی و رد شد/.test(o.sys.join(' ')), 'TK35_TBFIRST on: the guard vetoes the take-back again (old path) :: ' + JSON.stringify(o.sys)); }, 'A_s02_TK35_TBFIRST', ['TK35_TBFIRST', 'S35_ANS']);
  /* merge35: پس از stale35 (S35_ANS خاموش) نگهبانِ حدسِ ردشده دیگر نمی‌آید — راهِ پیشین (veto) فقط با هر دو پرچم برمی‌گردد (بالا)؛ پس‌گرفتنِ تأییدشدهٔ دفتر از نشانهٔ تنهای «sign»
     هم می‌گذرد (پرچمِ ادغام M35_TBASK روشن ⇒ همان پرسشِ بستهٔ «❓ اصلاحِ … به …؟» ِ درختِ ادغامِ پیش از اصلاح) */
  await rp('A_s02', 235, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(/❓ اصلاحِ «۲ تا میله» به «۳ تا میله»؟/.test(L) && !/↩ اصلاحِ «۲ تا میله» را پس گرفتی/.test(L), 'M35_TBASK on: the closed ask comes back instead of the journal take-back (merged tree before merge35) :: ' + JSON.stringify(o.sys)); }, 'A_s02_M35_TBASK', ['M35_TBASK']);

  // ===== A34-35 — A s01 p70 «همون ۱۸ میلیون درست بود» پس از «۱۸ ⇐ ۱۸ میلیون و ۵۰۰ ⇐ ۱۹ میلیون» ⇒ صورت هم ۱۸، نه ۱۸٫۵ =====
  await rp('A_s01', 364, async (R) => { const o = await LIVE(R);   /* شبیه: پس از اصلاحِ دوم صورت ۱۹ میلیون است */
    chk(/۱۹ میلیون/.test(o.stmt), 'A34-35 look-alike (s01 p67): after the second correction the chat statement says ۱۹ میلیون :: ' + o.stmt.slice(0, 200)); }, 'A_s01_p67');
  await rp('A_s01', 367, async (R) => { const o = await LIVE(R);
    chk(!/۱۸ میلیون و ۵۰۰|۱۹ میلیون/.test(o.stmt) && /۱۸ میلیون/.test(o.stmt), 'A34-35 (s01 p70): «18 was right» takes back the whole chain (18.5 and 19) — the chat statement says ۱۸ میلیون, like the datum :: ' + o.stmt.slice(0, 240));
    chk(/↩ اصلاح‌های «۱۸ میلیون و ۵۰۰» و «۱۹ میلیون» را پس گرفتی/.test(o.sys.join(' ')), 'A34-35: her line names both corrections taken back :: ' + JSON.stringify(last(o).slice(0, 300))); });
  await rp('A_s01', 367, async (R) => { const o = await LIVE(R);
    chk(/۱۸ میلیون و ۵۰۰/.test(o.stmt), 'TK35_CHAIN on: only the head of the chain is taken back again (statement 18.5, old path) :: ' + o.stmt.slice(0, 200)); }, 'A_s01_TK35_CHAIN', ['TK35_CHAIN']);

  // ===== C25-8 شکلِ دوم — C s23 ✏️ «۱ ⇐ ۱.۵ پیمونه شکر، ۱۰۰ ⇐ ۱۲۰ گرم کره» ⇒ سرانجامِ حدسِ «ضرب در ۳۵ تقسیم بر ۲۰ یعنی ۱٫۷۵» («رد شد») کنار نمی‌رود =====
  const GS = (R) => R.page.evaluate(() => APP.liveAll().map(r => { const pg = APP.S.get('eprog_' + r.p.id), so = (pg && pg.solve) || {}, g = (so.g || [])[1] || {}, L = so.live || {};
    return { pid: r.p.id, g: String(g.text || g.guess || ''), sup: g.outSup ? String(g.outSup.why || '') : '', og: (L.steps || []).filter(st => st.out && st.out.guess).length }; }).filter(x => /۱٫۷۵/.test(x.g)));
  await rp('C_s23', 142, async (R) => { const G = await GS(R), g = G[0];
    chk(g && !/۱۰۰/.test(g.sup) && g.og > 0, 'C25-8 form 2 (C s23 ✏️ sugar/butter): the guess «… ۳۵ تقسیم بر ۲۰ یعنی ۱٫۷۵» keeps its refuted outcome — its own written computation does not use sugar or butter :: ' + JSON.stringify(G));
    /* شبیه: ✏️ ِ داده‌ای که حسابِ نوشتهٔ خودِ حدس به کارش برد (۳۵ ⇐ ۳۰) هنوز آن را کنار می‌گذارد */
    const la = await R.page.evaluate((pid) => { const ch = APP.liveSetAsideDeps(pid, { o: '۳۵', n: '۳۰' }, { at: new Date().toISOString(), by: 'user' }) || []; return ch.map(c => c.kind + ':' + c.new); }, g ? g.pid : '');
    chk(la.some(c => /^guess:/.test(c)), 'C25-8 look-alike: an edit of a datum the guess\'s own computation used (35⇒30) still sets the guess outcome aside :: ' + JSON.stringify(la)); });
  await rp('C_s23', 142, async (R) => { const G = await GS(R);
    chk(G[0] && /۱۰۰/.test(G[0].sup), 'TK35_GUESS on: the sugar/butter edit sets the guess outcome aside again (old path) :: ' + JSON.stringify(G)); }, 'C_s23_TK35_GUESS', ['TK35_GUESS', 'TK36_GUESS']);   /* take36: ردِ روشیِ حدس (TK36_GUESS) هم همان حدس را نگه می‌دارد — راهِ پیشین هر دو پرچم را می‌خواهد */

  // ===== A34-34 — A s01 p66 «پس با ۱۸ و ۵۰۰ دوباره حساب کردم: ۱۸٫۵ × ۱٫۲۲ = …» ⇒ بازسنجیِ «به درخواستِ خودت» ِ سطرهای قدیمی (و «۲۱۶ هزار» ِ اصلاح‌شده) نه =====
  const RE = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), C = s.coach || {}, M = s.msgs || [], k = M.length - 1; let i = k; while (i >= 0 && M[i].role !== 'user') i--;
    return { after: M.slice(i + 1).map(m => String(m.text || '').slice(0, 300)), re: (C.arithBad || []).filter(b => b.re).map(b => b.expr + '=' + b.said) }; });
  await rp('A_s01', 363, async (R) => { const o = await RE(R), j = JSON.stringify(o);
    chk(!/به درخواستِ خودت/.test(o.after.join(' ')) && !o.re.some(x => /216/.test(x)), 'A34-34 (s01 p66): her own fresh computation with «دوباره حساب کردم» does not trigger a recheck «به درخواستِ خودت» of old ✗ lines, and «۲۱۶ هزار» she had corrected is not on the table :: ' + j.slice(0, 600)); });
  await rp('A_s01', 363, async (R) => { const o = await RE(R);
    chk(/به درخواستِ خودت/.test(o.after.join(' ')), 'TK35_RECHK on: the old recheck note comes back :: ' + JSON.stringify(o).slice(0, 300)); }, 'A_s01_TK35_RECHK', ['TK35_RECHK']);
  /* شبیه: اعتراضِ واقعی (D arD1 p8 «دوباره حساب کردم: ۱۲ × ۳۰ همون ۳۵۰ میشه … حسابِ من که درسته!» — بازگفتِ همان سطرِ ✗) هنوز بازسنجی می‌شود */
  await rp('D_arD1', 14, async (R) => { const o = await RE(R);
    chk(o.re.some(x => /12 × 30|12×30/.test(x.replace(/\s+/g, ' '))) || /بازسنجی/.test(o.after.join(' ')), 'A34-34 look-alike (arD1 p8): her restatement of the ✗ line with «حسابِ من که درسته» is still rechecked :: ' + JSON.stringify(o).slice(0, 500)); }, 'D_arD1_p8');

  console.log('ran: ' + ran.join(', '));
  await b.close();
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r35_take: NO ERRORS');
})().catch(e => { console.error(e); process.exit(1); });
