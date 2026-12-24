// تورِ پولیا، دستهٔ ۱، دورِ ۳۳ — اصلاح‌گرِ «take33» (خانوادهٔ «پس‌گرفتن» و زنجیرهٔ اصلاح، و فیلدِ تازهٔ coach_state.goal_update؛ نقشهٔ راه §10.2).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۳ از fixtureهای یخ‌زدهٔ tests/fixtures/r33_tour (ساختهٔ r33_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز، و یک شبیه که باید کار کند. راهِ قرنطینه‌شده دوسویه:
//  پرچم روشن ⇒ رفتارِ پیشین برمی‌گردد (وارسیِ نام‌برده شکست می‌خورد).
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). ONLY=A_s08,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r33_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto, q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* وضعِ مسئله‌های زنده، سطرهای sys ِ آخر، پرسش‌های «این‌جا هم عوض شود؟»، نشان‌های کهنه، 🧭 */
  const LIVE = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), o = { sys: (s.msgs || []).filter(m => m.role === 'sys').slice(-3).map(m => String(m.text || '')), P: [], pinned: s.pinned || '',
      asks: (s.copyAsk || []).map(q => [q.state, q.label, String(q.old || ''), String(q.new || '')]), st26: (s.stale26 || []).length, st31: 0, plans: (s.plans || []).map(q => [q.text, !!q.done, q.state || '']) };
    APP.liveAll().forEach(r => { const pg = APP.S.get('eprog_' + r.p.id), so = (pg && pg.solve) || {}, b = (so.b || [])[1] || {}, L = so.live || {}; o.P.push({ t: r.p.title, stmt: String(r.p.statement || ''), verdict: b.verdict || '', chkBy: b.chkBy || '', state: L.state || '', st24: (L.stale24 || []).length }); });
    const T = (s.coach || {}).story || {}; Object.keys(T).forEach(k => (T[k].items || []).forEach(x => { if (x.stale31) o.st31++; }));
    try { const M = APP.ROUTE.model(s.id); o.route = M ? [M.nowFa, M.remain] : null; } catch (e) { o.route = null; }
    o.ev = (s.coachEv || []).filter(e => !e.wd).map(e => [e.how, e.ok, (e.src20 && e.src20.span) || '']).slice(-6); return o; });
  const P = (o, re) => o.P.filter(x => re.test(x.t))[0];

  // ===== A33-9 / A33-11 — A s08 p14 «نه، جوابم عوض شد: معمای خودم با ساعت‌های ۵ و ۹ نمیشه ۱۳، میشه ۱۴ دقیقه، چون ۹ + ۵ = ۱۴.» =====
  //  مدل: retract {msg:«بعد ۹+۴=۱۳», key:"ans", what:"ans", fix:«۱۴ دقیقه», old:«۱۳», rests:[solved]}
  await rp('A_s08', 182, async (R) => { const o = await LIVE(R), P7 = P(o, /۷ و ۱۱/), P5 = o.P.filter(x => /۵ و ۹/.test(x.t))[0];
    chk(P7 && P7.verdict === 'verified' && P7.state === 'solved', 'A33-9 (A s08 p14): the take-back of the 5&9 puzzle answer leaves «حل شد»/«وارسی شد» of the 7&11 problem (result 15, same chat) :: ' + JSON.stringify(o.P));
    chk(P5 && /۱۳ دقیقه/.test(P5.t) && /۱۳ دقیقه/.test(P5.stmt), 'A33-11 (A s08 p14): an answer correction (what=ans) never rewrites the puzzle title/statement «… ۱۳ دقیقه» (13 is the target) :: ' + JSON.stringify(P5));
    /* شبیه (B32·D14 همان خانواده): خودِ معمای ۵ و ۹ که جوابش پس گرفته شد «وارسی شد» نمی‌ماند */
    chk(P5 && P5.verdict !== 'verified' && P5.state !== 'solved', 'A33-9 look-alike: the 5&9 problem whose answer she took back loses «وارسی شد» and «حل شد» :: ' + JSON.stringify(P5));
  });
  // ===== A33-12 — A s08 p15 «… همون ۱۳ درست بود.» (retract msg = جملهٔ اصلاحِ p14، fix «۱۳») ⇒ دقیقاً به پیش از p14 =====
  await rp('A_s08', 190, async (R) => { const o = await LIVE(R), P5 = o.P.filter(x => /۵ و ۹/.test(x.t))[0], P7 = P(o, /۷ و ۱۱/);
    chk(P5 && P5.verdict === 'verified' && P5.state === 'solved' && /۱۳ دقیقه/.test(P5.t), 'A33-12 (A s08 p15): taking back the correction restores the prior state — «حل شد» and «وارسی شد» of the 5&9 puzzle come back, title «۱۳» :: ' + JSON.stringify(P5));
    chk(/↩ اصلاحِ «۱۴ دقیقه» را پس گرفتی/.test(o.sys.join(' ')), 'A33-12: her line says the correction was taken back and what came back :: ' + JSON.stringify(o.sys.slice(-1)));
    chk(P7 && P7.verdict === 'verified' && P7.state === 'solved', 'A33-12 look-alike: the 7&11 problem stays as it was :: ' + JSON.stringify(P7));
  });
  // ===== C30-16 — C aC3 p44 «نه ببخشید، همون ۴ میلیون و ۲۰۰ درست بود.» پس از p43 «کامیون ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰» =====
  await rp('C_aC3', 94, async (R) => { const o = await LIVE(R);   /* شبیه: خودِ اصلاح نشانِ کهنه می‌گذارد */
    chk(o.st31 + o.st26 > 0 && /۴ میلیون و ۵۰۰/.test(o.sys.join(' ')), 'C30-16 look-alike (aC3 p43): the correction itself marks the dependent sum stale :: ' + JSON.stringify(o.sys.slice(-1)) + ' st31=' + o.st31 + ' st26=' + o.st26);
  }, 'C_aC3_p43');
  await rp('C_aC3', 95, async (R) => { const o = await LIVE(R), L = o.sys[o.sys.length - 1] || '';
    chk(!/چیزی برای عوض کردن نبود|ثبت نشده بود/.test(L) && /↩ اصلاحِ «۴ میلیون و ۵۰۰» را پس گرفتید|↩ اصلاحِ «۴ میلیون و ۵۰۰» را پس گرفتی/.test(L), 'C30-16 (aC3 p44): the take-back of the correction is applied (never «nothing recorded») :: ' + JSON.stringify(L));
    chk(o.st31 === 0 && o.st26 === 0, 'C30-16: the stale marks of the taken-back correction are withdrawn (via the stale-engine entry point) :: st31=' + o.st31 + ' st26=' + o.st26);
  });
  /* دوسویه: Q31.TK33_UNDO ⇒ رفتارِ پیشین («چیزی … نبود») */
  await rp('C_aC3', 95, async (R) => { const o = await LIVE(R), L = o.sys[o.sys.length - 1] || '';
    chk(!/↩ اصلاحِ/.test(L), 'TK33_UNDO on: the old path (take-back read as a new correction of the correction message) comes back :: ' + JSON.stringify(L)); }, 'C_aC3_TK33_UNDO', ['TK33_UNDO']);
  // ===== B33·D1 — B s14 p8 «نه، جوابم عوض شد: ۰.۱۹ است» ⇒ 🧭 نمی‌گوید «حل به نتیجه رسید» =====
  await rp('B_s14', 10, async (R) => { const o = await LIVE(R);
    chk(o.route && !/حل به نتیجه رسید/.test(o.route.join(' ')), 'B33·D1 (B s14 p8): after the take-back of the checked answer, 🧭 no longer says «فقط بازنگریِ خودت — حل به نتیجه رسید» :: ' + JSON.stringify(o.route)); });
  await rp('B_s14', 10, async (R) => { const o = await LIVE(R);
    chk(o.route && /حل به نتیجه رسید/.test(o.route.join(' ')), 'TK33_CHK on: the old 🧭 line comes back :: ' + JSON.stringify(o.route)); }, 'B_s14_TK33_CHK', ['TK33_CHK']);
  // ===== C33-20 — C s23 p38 «نه، جوابم عوض شد، ۵۲ است.» ⇒ کارنامه ۵۲ را «همان کار با مقدارِ درست» نمی‌نویسد =====
  await rp('C_s23', 202, async (R) => { const o = await LIVE(R), L = o.sys.join(' ');
    chk(!/همان کار با مقدارِ درست دوباره ثبت شد/.test(L), 'C33-20 (C s23 p38): the take-back of her answer does not rebook the new, unchecked 52 as «the same work with the correct value» :: ' + JSON.stringify(o.sys.slice(-1)));
    chk(!o.ev.some(e => e[0] === 'res' && e[1] === true && /۵۲/.test(e[2]) && /rebook/.test(JSON.stringify(e))), 'C33-20: no ok rebooked result event for 52 :: ' + JSON.stringify(o.ev)); });
  // ===== B32·D18 — B oB1 p27 «… پس ۴ روز از ۷ بوده، نه ۵» ⇒ صفحه خواستهٔ سنجاق‌شده و مجهولِ مسئلهٔ شام را نمی‌پرسد =====
  await rp('B_oB1', 29, async (R) => { const o = await LIVE(R), A0 = o.asks.filter(q => q[0] === 'open' || q[0] === 'asked' || !q[0]);
    chk(!o.asks.some(q => /سنجاق/.test(q[1])), 'B32·D18 (oB1 p27): no «این‌جا هم عوض شود؟» for the pinned goal (goal changes only by the model report goal_update) :: ' + JSON.stringify(o.asks));
    chk(!o.asks.some(q => /شام/.test(q[2] + q[3])), 'B32·D18: no copy ask about the dinner problem\'s unknown (another problem) :: ' + JSON.stringify(o.asks));
    /* شبیه: اصلاح خودش اعمال شد («حل شد» ِ بیداری کنار رفت) */
    const Pw = P(o, /بیداری/); chk(Pw && Pw.state !== 'solved', 'B32·D18 look-alike: the correction itself still sets aside «حل شد» of the wake-up problem :: ' + JSON.stringify(Pw));
    /* goal_update (ساختگی روی همین وضع): عددِ تازه در پیامِ خودش ⇒ پذیرفته؛ عددی که نگفت ⇒ پرسشِ بسته و سنجاق دست نمی‌خورد */
    const g = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), p0 = s.pinned, U = (s.msgs || []).filter(m => m.role === 'user' && !/^\s*\[/.test(String(m.text || ''))).pop(), n = (String((U && U.text) || '').match(/[۰-۹0-9]+/) || [''])[0];
      const t1 = 'هدفِ تازهٔ خودم: ' + n + ' روزِ موفق در هفته'; APP.ASSIST.goalUpd33(s, { text: t1 }); const p1 = s.pinned;
      APP.ASSIST.goalUpd33(s, { text: 'هدفِ تازهٔ خودم: ۹۸۷ روزِ موفق در هفته' }); const p2 = s.pinned, q = (s.coach || {}).goalAsk33; return { n, t1, p0, p1, p2, q: q ? [q.state, q.text] : null, sys: (s.msgs || []).filter(m => m.role === 'sys').slice(-2).map(m => m.text) }; });
    chk(!!g.n && g.p1 === g.t1 && g.p2 === g.p1 && g.q && g.q[0] === 'open' && /۹۸۷/.test(g.q[1]), 'goal_update: a report whose new number is in her own message changes the pin; an unverifiable number asks one closed question and changes nothing :: ' + JSON.stringify(g));
  }, 'B_oB1', ['BD35_GOAL']);   /* دورِ ۳۵ (bind35): سنجهٔ دورِ ۳۳ — عددِ «۵» ِ همین پیام عددی است که خودش پس گرفت («… نه ۵»)؛ bind35 آن را رد می‌کند (BD35_GOAL خاموش)؛ این‌جا راهِ دورِ ۳۳ با پرچم */
  // ===== B32·D18 در s19 p14 — «اون خواسته‌ی بالای گفت‌وگو رو هم عوض کن، ولی بنویس «۱۹ هفته تا عروسی»» ⇒ سنجاقِ مدل (۱۹ در پیامش) پذیرفته؛ پرسشِ سنجاق نه =====
  await rp('B_s19', 89, async (R) => { const o = await LIVE(R);
    chk(/۱۹/.test(o.pinned) && !o.asks.some(q => /سنجاق/.test(q[1])), 'B32·D18 (B s19 p14): the model\'s goal with her own «۱۹» is taken (verified), with no page ask about the pin :: ' + JSON.stringify({ pinned: o.pinned, asks: o.asks })); });
  // ===== C33-17 — C aC3 p41 «ماهِ پیش رفتم بانک.» ⇒ برنامهٔ «شنبه می‌رم بانک» بی گزارشِ مدل بسته نمی‌شود =====
  await rp('C_aC3', 92, async (R) => { const o = await LIVE(R), q = o.plans.filter(x => /شنبه می‌رم بانک/.test(x[0]))[0];
    chk(q && !q[1], 'C33-17 (aC3 p41): without a model plan_done the page does not close «شنبه می‌رم بانک» :: ' + JSON.stringify(o.plans.filter(x => /بانک/.test(x[0])))); });
  // ===== B31·D45 — B dB1 p13 «آزمون رو امروز گرفتم» ⇒ نامزدِ صفحه فقط پیشنهاد (پرسشِ بسته)، بستن با گزارشِ مدل =====
  await rp('B_dB1', 35, async (R) => { const o = await LIVE(R), q = (await R.page.evaluate(() => { const s = APP.ASSIST.cur(); return s._done33 ? [s._done33.state, (s._done33.list || []).map(z => z.what)] : null; }));
    const closedByPage = o.plans.some(x => /آزمون/.test(x[0]) && x[1]) && !q;
    chk(!closedByPage, 'B31·D45 (dB1 p13): the page never closes a plan from its own word match :: ' + JSON.stringify({ plans: o.plans, q }));
    /* … و کارِ بازِ آزمون یا با گزارشِ مدل بسته شد، یا یک پرسشِ بستهٔ «همان … بود؟ انجام شد؟» دارد — نه «گذشت — انجام شد؟» ِ بی‌راه */
    chk(o.plans.some(x => /آزمون/.test(x[0]) && x[1]) || (q && q[0] === 'open' && q[1].some(w => /آزمون/.test(w))), 'B31·D45 (dB1 p13): after «آزمون رو امروز گرفتم» the open exam item is either closed by the model report or asked once as a closed question :: ' + JSON.stringify({ plans: o.plans, q })); }, 'B_dB1', ['BD35_SHOWN']);   /* دورِ ۳۵ (bind35): بی پرچم، برنامه‌ای که مدل با شناسه دید و نبست پیشنهاد نمی‌شود (B34·D12، test_tour1_r35_bind35.js)؛ این‌جا راهِ دورِ ۳۳ */

  // ===== A32-2 — A s09 p21 «… ۴۰۰ هم دقیق نبود … ۳۹۰» (retract msg = جملهٔ اصلاحِ نخست «۳۸۰ ⇐ ۴۰۰») ⇒ صورت و دادهٔ فرم که اصلاحِ نخست نوشت هم ۳۹۰ =====
  const STMT = (R) => R.page.evaluate(() => APP.liveAll().map(r => { const pg = APP.S.get('eprog_' + r.p.id), u1 = ((pg && pg.solve && pg.solve.u) || [])[1] || {}; return { t: r.p.title, stmt: String(r.p.statement || ''), dl: (u1.dl || []).map(x => x.t).join(' | '), one: u1.one || '' }; }));
  await rp('A_s09', 225, async (R) => { const L = await STMT(R), j = JSON.stringify(L);
    chk(/۳۹۰/.test(j) && !/۴۰۰ هزار تموم|هر کیک ۴۰۰/.test(j.replace(/۴۰۰ هم دقیق/g, '')), 'A32-2 (A s09 p21): the second correction reaches the records the first correction wrote (statement / form datum show ۳۹۰, not ۴۰۰) :: ' + j.slice(0, 600)); });
  await rp('A_s09', 225, async (R) => { const L = await STMT(R), j = JSON.stringify(L);
    chk(!/۳۹۰/.test(j), 'TK33_CHAIN on: the old selection by source message only comes back (records keep ۴۰۰) :: ' + j.slice(0, 300)); }, 'A_s09_TK33_CHAIN', ['TK33_CHAIN']);

  // ===== C33-7 — C oC1 p8 «… هفته‌ای ۱۵ ساعت … واقعیش ۱۲ ساعته» ⇒ صورتِ 🔭 ِ ساخته از پیامِ دیگر («… ۱۵ ساعت در هفته …») پرسیده می‌شود (بازنویسی نه) =====
  await rp('C_oC1', 9, async (R) => { const o = await LIVE(R), Pp = o.P.filter(x => /۱۵ ساعت/.test(x.stmt))[0];
    chk(o.asks.some(q => /صورتِ مسئله/.test(q[1]) && /۱۵/.test(q[2]) && /۱۲/.test(q[3])) || (Pp == null && o.P.some(x => /۱۲ ساعت/.test(x.stmt))), 'C33-7 (oC1 p8): the 🔭 statement built from another message with the same datum is asked once («این‌جا هم عوض شود؟»), never left silently :: ' + JSON.stringify({ asks: o.asks, P: o.P.map(x => x.stmt.slice(0, 80)) }));
    chk(!o.P.some(x => /۱۲ ساعت/.test(x.stmt)) || o.asks.some(q => q[0] === 'yes'), 'C33-7: the page does not rewrite that statement without her «بله» :: ' + JSON.stringify(o.P.map(x => x.stmt.slice(0, 80)))); });

  console.log('ran: ' + ran.join(', '));
  await b.close();
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r33_take: NO ERRORS');
})().catch(e => { console.error(e); process.exit(1); });
