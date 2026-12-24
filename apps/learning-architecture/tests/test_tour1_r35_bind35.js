// تورِ پولیا، دستهٔ ۱، دورِ ۳۵ — اصلاح‌گرِ «bind35» (خانوادهٔ «بستنِ پاسخ و رکورد به برنامه/مسئله/ابزار/رکوردِ درست»؛ نقشهٔ راه §10.2).
//  بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۴ از fixtureهای یخ‌زدهٔ tests/fixtures/r34_tour (ساختهٔ r34_pack.js؛ همان tour1_r31_fullreplay.replayRun با LLA_FX_DIR).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز، و یک شبیه که باید کار کند. هر پرچمِ قرنطینه دوسویه:
//  پرچم روشن ⇒ رفتارِ پیشین برمی‌گردد (وارسیِ نام‌برده شکست می‌خورد). هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture).
//  ONLY=B_s13,… (نامِ اجرا یا برچسبِ بند). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r34_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = []; const OPEN = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const rp = async (name, upto, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto, q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* وضعِ همین سشن: سطرهای sys، سنجاق، پرسشِ سنجاق، 🎯 ها، برنامه‌ها، پرسشِ «انجام شد؟» */
  const ST = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), C = s.coach || {};
    return { sys: (s.msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')), pinned: s.pinned || '', goalAsk: C.goalAsk33 ? [C.goalAsk33.state, C.goalAsk33.text] : null,
      preds: (C.preds || []).map(y => [y.text, y.p, !!y.out]), plans: (s.plans || []).map(q => [q.id, q.text, !!q.done, q.state || '']), done33: s._done33 ? [s._done33.state, (s._done33.list || []).map(z => z.what)] : null }; });

  // ===== B34·D3 — B s13 p4 «… سؤال واقعیم اینه: چطور جلوی ادامه‌ش رو بگیرم بی‌آنکه دوستم رو نابود کنم؟ …» + goal_update عینِ همان پرسشِ خودش =====
  await rp('B_s13', 5, async (R) => { const o = await ST(R);
    chk(!o.sys.some(x => /^❓ خواستهٔ اصلیِ این سشن/.test(x)), 'B34·D3 (s13 p4): her own goal phrased as a question is not refused — no «❓ خواستهٔ اصلی … شود؟» :: ' + JSON.stringify(o.sys.slice(-4)));
    chk(/چطور جلوی ادامه/.test(o.pinned), 'B34·D3: the pin follows the verified goal_update (her own words) :: ' + JSON.stringify(o.pinned));
    /* شبیه: پرسشی که واژه‌هایش از حرفِ او نیست (بازگوییِ پرسشِ مربی) ⇒ پذیرفته نمی‌شود و یک پرسشِ بسته می‌آید؛ سنجاق دست نمی‌خورد */
    const g = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), p0 = s.pinned; APP.ASSIST.goalUpd33(s, { text: 'معیارِ موفقیتِ گفتگوی سازنده با همکارِ مشکوک چیست؟' }); const q = (s.coach || {}).goalAsk33; return { p0, p1: s.pinned, q: q ? [q.state, q.text] : null }; });
    chk(g.p1 === g.p0 && g.q && g.q[0] === 'open' && /معیارِ موفقیت/.test(g.q[1]), 'B34·D3 look-alike: a question text that is not her words is not taken; one closed question, pin unchanged :: ' + JSON.stringify(g));
  });
  await rp('B_s13', 5, async (R) => { const o = await ST(R);
    chk(o.sys.some(x => /^❓ خواستهٔ اصلیِ این سشن/.test(x)), 'BD35_GOAL on: the round-33 «؟» veto comes back (the ask appears) :: ' + JSON.stringify(o.sys.slice(-4))); }, 'B_s13_BD35_GOAL', ['BD35_GOAL']);
  // ===== C34-8 — C s29 p9 «… ۴۰ … اشتباه بود … ۴۴ متره» + goal_update «بزرگ‌ترین باغچهٔ چهارضلعی با ۴۴ متر لبه‌ی سنگی چه شکلیه؟» =====
  await rp('C_s29', 107, async (R) => { const o = await ST(R), L = o.sys.slice(-6);
    chk(!L.some(x => /^❓ خواستهٔ اصلیِ این سشن/.test(x)), 'C34-8 (s29 p9): the verified goal_update (her goal, 40 ⇒ 44 from this message) is not refused :: ' + JSON.stringify(L));
    chk(/۴۴/.test(o.pinned) && !/۴۰ متر/.test(o.pinned), 'C34-8 (s29): the pin carries her 44 :: ' + JSON.stringify(o.pinned)); });
  // ===== C34-8 — C oC1 p8 «… هفته‌ای ۱۵ ساعت … واقعیش ۱۲ ساعته» + goal_update با «شش ماه دیگه» از جملهٔ خواستهٔ پیشینِ خودش =====
  await rp('C_oC1', 8, async (R) => { const o = await ST(R), L = o.sys.slice(-6);
    chk(!L.some(x => /^❓ خواستهٔ اصلیِ این سشن/.test(x)), 'C34-8 (oC1 p8): a goal_update whose other number («شش ماه») is from her own earlier goal sentence is not refused :: ' + JSON.stringify(L));
    chk(/۱۲ ساعت/.test(o.pinned) && !/۱۵ ساعت/.test(o.pinned), 'C34-8 (oC1): the pin carries her 12 :: ' + JSON.stringify(o.pinned));
    /* شبیه: همان جمله با عددی که خودش همین الان پس گرفت (۱۵) ⇒ پذیرفته نمی‌شود (پرسشِ بسته)، و عددی که هیچ‌جا نگفت (۹۸۷) هم */
    const g = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), p0 = s.pinned; delete (s.coach || {}).goalAsk33;
      APP.ASSIST.goalUpd33(s, { text: 'با ۱۵ ساعت در هفته کدوم پروژه اول و با چه سهمی تموم بشه' }); const q1 = (s.coach || {}).goalAsk33, p1 = s.pinned; delete s.coach.goalAsk33;
      APP.ASSIST.goalUpd33(s, { text: 'با ۹۸۷ ساعت در هفته کدوم پروژه اول و با چه سهمی تموم بشه' }); const q2 = (s.coach || {}).goalAsk33;
      return { p0, p1, p2: s.pinned, q1: q1 ? q1.state : null, q2: q2 ? q2.state : null }; });
    chk(g.p1 === g.p0 && g.p2 === g.p0 && g.q1 === 'open' && g.q2 === 'open', 'C34-8 look-alike: a number she took back (15) or never said (987) is not put in the pin; one closed question each :: ' + JSON.stringify(g)); });

  // ===== R34-D-10 — D tD4 p21 «۸۰ درصد مطمئنم قبضِ گاز کمتر از ۳۰۰ هزار میاد و ۶۰ درصد که تا ۱۰ آذر برسه.» ⇒ دو 🎯 =====
  const pr = (o, re) => o.preds.filter(y => re.test(y[0]));
  await rp('D_tD4', 24, async (R) => { const o = await ST(R);
    chk(pr(o, /کمتر از ۳۰۰|کمتر از 300/).some(y => y[1] === 80), 'R34-D-10 look-alike (tD4 p21): the verbatim first forecast is booked at 80 :: ' + JSON.stringify(o.preds));
    chk(pr(o, /تا ۱۰ آذر|تا 10 آذر/).some(y => y[1] === 60), 'R34-D-10 (tD4 p21): the second forecast of the message («… تا ۱۰ آذر برسه», 60) is booked, not silently dropped :: ' + JSON.stringify(o.preds)); });
  await rp('D_tD4', 24, async (R) => { const o = await ST(R);
    chk(!pr(o, /تا ۱۰ آذر|تا 10 آذر/).length, 'BD35_FCB on: the old drop of the built second item comes back :: ' + JSON.stringify(o.preds)); }, 'D_tD4_BD35_FCB', ['BD35_FCB']);
  // ===== R34-D-10 — tD4 p40 «۷۰ درصد جمعه بارون میاد و ۳۰ درصد برف.» =====
  await rp('D_tD4', 47, async (R) => { const o = await ST(R);
    chk(pr(o, /بارون/).some(y => y[1] === 70) && pr(o, /برف/).some(y => y[1] === 30), 'R34-D-10 (tD4 p40): both «جمعه بارون میاد» (70) and «جمعه برف میاد» (30) are booked :: ' + JSON.stringify(o.preds));
    /* شبیه: مورد با واژه‌ای که در حرفِ او نیست ⇒ ثبت نمی‌شود؛ مورد با درصدِ بندِ دیگر ⇒ ثبت نمی‌شود */
    const v = await R.page.evaluate(() => { const nu = 'دیروز 70 درصد جمعه بارون میاد و 30 درصد برف گفتم';
      const O = []; const re = /(?:^| )(\d{1,3}) ?(?:٪|%|درصد)/g; let m; while ((m = re.exec(nu))) { const st = m.index + (m[0].charAt(0) === ' ' ? 1 : 0); O.push({ v: +m[1], s: st, e: m.index + m[0].length }); }
      return { foreign: APP.PR.built35('جمعه تگرگ میاد', 30, O, nu, []), wrongPct: APP.PR.built35('جمعه بارون میاد', 30, O, nu, []), right: APP.PR.built35('جمعه برف میاد', 30, O, nu, []) }; });
    chk(v.foreign === false && v.wrongPct === false && v.right === true, 'R34-D-10 look-alike: a built item with a word she never wrote, or bound to the other clause\'s percent, is not taken :: ' + JSON.stringify(v)); });
  // ===== R34-D-10 — D pwD2 p7 «پیش‌بینیم: برای هر دو کار می‌کنه، ۷۰ درصد مطمئنم.» (پیشین: «اول برای 97 و 193 امتحانش می‌کنم») =====
  await rp('D_pwD2', 20, async (R) => { const o = await ST(R);
    chk(pr(o, /97|۹۷/).some(y => y[1] === 70) && pr(o, /193|۱۹۳/).some(y => y[1] === 70), 'R34-D-10 (pwD2 p7): «هر دو» after her «97 و 193» books two 🎯 at 70 :: ' + JSON.stringify(o.preds)); });
  // ===== B33·D12 (شکلِ dB3، همان خانواده) — dB3 p5 «۸۰ درصد … جدولِ محوری … و ۶۰ درصد که نمودارها رو هم.» =====
  await rp('B_dB3', 6, async (R) => { const o = await ST(R);
    chk(pr(o, /جدولِ محوری/).some(y => y[1] === 80) && pr(o, /نمودار/).some(y => y[1] === 60), 'B33·D12 dB3 p5: «نمودارها رو هم یاد می‌گیرم» (60) is booked beside «جدولِ محوری» (80) :: ' + JSON.stringify(o.preds)); });

  // ===== C33-17 — C aC3 p11 «سلام، اولِ آذره. ماهِ دوم هم ۶ میلیون کنار گذاشتم …» ⇒ برنامهٔ ماهانه بی plan_done بسته نمی‌شود =====
  const after = (o, re) => { let k = -1; o.msgsAll.forEach((m, i) => { if (m.role === 'user' && re.test(m.text)) k = i; }); return k < 0 ? [] : o.msgsAll.slice(k + 1).filter(m => m.role === 'sys').map(m => m.text); };
  const MS = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(); return { msgsAll: (s.msgs || []).map(m => ({ role: m.role, text: String(m.text || '') })), plans: (s.plans || []).map(q => [q.id, q.text, !!q.done, q.state || '', q.when || '']), shown: ((s.coach || {}).plShown35 || {}).ids || null, focus: ((s.coach || {}).focus26 || {}).id || '', ask26: (s.coach || {}).ask26 || null, probs: APP.liveAll().map(r => [r.p.id, r.p.title]) }; });
  await rp('C_aC3', 34, async (R) => { const o = await MS(R), q = o.plans.filter(x => /هر ماه ۶ میلیون/.test(x[1]))[0], L = after(o, /ماهِ دوم هم ۶ میلیون/);
    chk(q && !q[2], 'C33-17 (aC3 p11): the monthly plan «از اولِ آبان هر ماه ۶ میلیون …» is not closed by an instalment report without plan_done :: ' + JSON.stringify(q) + ' ' + JSON.stringify(L));
    chk(!L.some(x => /«انجام شد»/.test(x)), 'C33-17: no «… «انجام شد»» line after her report :: ' + JSON.stringify(L));
    chk(L.filter(x => /همان «از اولِ آبان هر ماه/.test(x)).length <= 1, 'C33-17 look-alike: at most one closed «… انجام شد؟» for this plan in this turn (a new visit is a new session) :: ' + JSON.stringify(L)); });
  await rp('C_aC3', 34, async (R) => { const o = await MS(R), q = o.plans.filter(x => /هر ماه ۶ میلیون/.test(x[1]))[0];
    chk(q && q[2], 'BD35_R3 on: the old close by an in-turn «روزش گذشت» row comes back :: ' + JSON.stringify(q)); }, 'C_aC3_BD35_R3', ['BD35_R3']);
  // ===== C31-25 — C aC3 p31 «آره، فردا و پس‌فردا» به «خواهر فردا · پسر پس‌فردا» ⇒ «فردا به دکترم زنگ می‌زنم» ِ کهنه ثبت نمی‌شود =====
  await rp('C_aC3', 80, async (R) => { const o = await MS(R), L = after(o, /^آره، فردا و پس‌فردا/).join(' ');
    chk(!/📌 «فردا به دکترم زنگ می‌زنم»/.test(L), 'C31-25 (aC3 p31): the older unanswered «فردا به دکترم زنگ می‌زنم» is not booked by the «آره» to the newest question :: ' + L.slice(0, 500));
    chk(/خواهرم/.test(L) && /پسرم/.test(L), 'C31-25 look-alike: sister (tomorrow) and son (day after) are booked :: ' + L.slice(0, 500)); });
  await rp('C_aC3', 80, async (R) => { const o = await MS(R), L = after(o, /^آره، فردا و پس‌فردا/).join(' ');
    chk(/📌 «فردا به دکترم زنگ می‌زنم»/.test(L), 'BD35_YES on: the old multi-day «آره» booking of the older question comes back :: ' + L.slice(0, 300)); }, 'C_aC3_BD35_YES', ['BD35_YES']);
  // ===== A34-24 — A aA4 p9 plan_done pl1 + past ⇒ بی «… همان «فردا صبح …» بود؟ انجام شد؟» =====
  await rp('A_aA4', 22, async (R) => { const o = await MS(R), L = after(o, /امروز رفتم ۶ متر خریدم/);
    chk(!L.some(x => /همان «فردا صبح به بازار/.test(x) && /انجام شد؟/.test(x)), 'A34-24 (aA4 p9): no «… انجام شد؟» beside the plan_done the model sent :: ' + JSON.stringify(L));
    chk(o.plans.some(x => x[0] === 'pl1' && x[2]), 'A34-24 look-alike: the model plan_done still closes pl1 :: ' + JSON.stringify(o.plans)); });
  await rp('A_aA4', 22, async (R) => { const o = await MS(R), L = after(o, /امروز رفتم ۶ متر خریدم/);
    chk(L.some(x => /همان «فردا صبح به بازار/.test(x)), 'BD35_PD + BD35_SHOWN on: the old ask beside plan_done comes back :: ' + JSON.stringify(L)); }, 'A_aA4_BD35_PD', ['BD35_PD', 'BD35_SHOWN']);
  /* هر کدام از دو ریشه به‌تنهایی بس است: SHOWN روشن (فقط جاروبِ قلمِ برنامهٔ بسته) ⇒ هنوز پرسش نیست */
  await rp('A_aA4', 22, async (R) => { const o = await MS(R), L = after(o, /امروز رفتم ۶ متر خریدم/);
    chk(!L.some(x => /همان «فردا صبح به بازار/.test(x)), 'A34-24 (sweep alone, BD35_SHOWN on): the closed plan\'s day item is swept, no ask :: ' + JSON.stringify(L)); }, 'A_aA4_sweep', ['BD35_SHOWN']);
  // ===== B34·D12 — B dB1 p14 «آزمون رو امروز گرفتم» ⇒ نه «همان «تا جمعه برگه‌ها…» بود؟» (مدل pl7 را دید و نبست)؛ pl1 در فهرستِ مدل =====
  await rp('B_dB1', 34, async (R) => { const o = await MS(R), L = after(o, /آزمون رو امروز گرفتم/);
    chk(!L.some(x => /همان «تا جمعه برگه/.test(x)), 'B34·D12 (dB1 p14): the page does not suggest «تا جمعه برگه‌های آزمونِ قبلی …» (the model saw that plan by id and did not close it) :: ' + JSON.stringify(L));
    chk(Array.isArray(o.shown) && o.shown.indexOf('pl1') >= 0 && o.shown.indexOf('pl7') >= 0, 'B34·D12 root: the model is shown every due open plan, incl. the oldest pl1 «یکشنبه یه آزمونِ کوتاه می‌گیرم» :: ' + JSON.stringify(o.shown));
    chk(L.some(x => /میانگینِ آزمونِ یکشنبه به ۱۳ می‌رسه/.test(x) && /⇐ شد/.test(x)), 'B34·D12 look-alike: the model fcast_verdict still settles the 🎯 :: ' + JSON.stringify(L)); });
  await rp('B_dB1', 34, async (R) => { const o = await MS(R), L = after(o, /آزمون رو امروز گرفتم/);
    chk(L.some(x => /همان «تا جمعه برگه/.test(x)), 'BD35_SHOWN on: the old word-overlap suggestion comes back :: ' + JSON.stringify(L)); }, 'B_dB1_BD35_SHOWN', ['BD35_SHOWN']);
  // ===== R34-D-1 — D s30 p6 «مسئلهٔ دوم برگشت (تیکت‌های پشتیبانی)» ⇒ نوبت به «گلوگاهِ خطِ بسته‌بندی» ِ بسته بسته نمی‌شود =====
  await rp('D_s30', 52, async (R) => { const o = await MS(R), g = o.probs.filter(p => /گلوگاه/.test(p[1]))[0];
    chk(g && o.focus !== g[0], 'R34-D-1 (s30 p6): the turn is not bound to the closed «گلوگاهِ خطِ بسته‌بندی» when she names «تیکت‌های پشتیبانی» :: ' + JSON.stringify({ focus: o.focus, probs: o.probs, ask26: o.ask26 })); });
  await rp('D_s30', 52, async (R) => { const o = await MS(R), g = o.probs.filter(p => /گلوگاه/.test(p[1]))[0];
    chk(g && o.focus === g[0], 'BD35_ORD on: the old ordinal binding comes back :: ' + JSON.stringify({ focus: o.focus })); }, 'D_s30_BD35_ORD', ['BD35_ORD']);

  // ===== A34-26 — A oA1 p13 «… اگه مدلِ هوشِ مصنوعیِ پشتِ تو عوض بشه …؟» ⇒ پیشنهادِ «۱۲ × ۹ ÷ ۲ = ۵۴» «به تأییدِ خودش» نمی‌نشیند =====
  const CA = (R) => R.page.evaluate(() => { const out = []; APP.S.all('achat', x => x && (x.msgs || []).length).forEach(se => (se.copyAsk || []).forEach(q => out.push([q.state, q.old, q.new]))); return out; });
  await rp('A_oA1', 31, async (R) => { const q = (await CA(R)).filter(x => /۱۲ × ۹ ÷ ۲ = ۵۴/.test(x[2]));
    chk(q.length && q.every(x => x[0] === 'open'), 'A34-26 (oA1 p13): «عوض بشه» inside a conditional question about something else does not answer «این‌جا هم عوض شود؟» — the wrong «۵۴» is not written :: ' + JSON.stringify(q));
    /* شبیه: «آره، عوض کن.» بلافاصله پس از پرسش ⇒ همان پرسش جواب می‌گیرد */
    const v = await R.page.evaluate(() => { const s = APP.ASSIST.cur(), se = APP.S.get(s.id); const q = { id: 'ca_t35', at: new Date(Date.now() + 1000).toISOString(), state: 'open', label: 'آزمونِ ۳۵', old: 'الف ۱', new: 'الف ۲', path: 'none' };
      se.copyAsk = (se.copyAsk || []).filter(x => x.state !== 'open').concat([q]); APP.S.put(se); const r1 = APP.liveCopyChat(s.id, 'اگه مدلت عوض بشه هنوز کار می‌کنه؟'); const r2 = APP.liveCopyChat(s.id, 'آره، عوض کن.'); return { r1: r1.length, r2: r2.length }; });
    chk(v.r1 === 0 && v.r2 === 1, 'A34-26 look-alike: a conditional question is no answer; «آره، عوض کن.» right after the ask answers it :: ' + JSON.stringify(v)); });
  await rp('A_oA1', 31, async (R) => { const q = (await CA(R)).filter(x => /۱۲ × ۹ ÷ ۲ = ۵۴/.test(x[2]));
    chk(q.some(x => x[0] === 'yes'), 'BD35_CA on: the old reading («عوض بشه» = yes) comes back :: ' + JSON.stringify(q)); }, 'A_oA1_BD35_CA', ['BD35_CA']);

  // ===== A34-31 — A tA1 p12 «… اون ابزاری که برای ثبتِ اختراع اومد … نه، همون نیست …» ⇒ «بررسیِ بازار و رقیبان» (که ندید) رد نمی‌شود =====
  const LS = (R) => R.page.evaluate(() => { let o = ''; for (let i = 0; i < localStorage.length; i++) o += localStorage.getItem(localStorage.key(i)) + '\n'; return o; });
  await rp('A_tA1', 75, async (R) => { const t = await LS(R), re1 = /بررسیِ بازار و رقیبان[^"\n]{0,60}همان (?:چیزی )?نیست/, re2 = /جستجوی پیشینهٔ اختراع[^"\n]{0,60}همان (?:چیزی )?نیست/;
    chk(!re1.test(t), 'A34-31 (tA1 p12): her «نه» about the patent tool is not recorded against «بررسیِ بازار و رقیبان», a tool she never saw :: ' + ((t.match(re1) || [''])[0]));
    chk(re2.test(t), 'A34-31 look-alike: the patent tool she looked at is recorded «خودش گفت همان نیست» :: ' + ((t.match(/جستجوی پیشینهٔ اختراع.{0,80}/) || [''])[0])); });
  await rp('A_tA1', 75, async (R) => { const t = await LS(R);
    chk(/بررسیِ بازار و رقیبان[^"\n]{0,60}همان (?:چیزی )?نیست/.test(t), 'BD35_ARR on: the old page reader («نه» to every arrived tool) comes back'); }, 'A_tA1_BD35_ARR', ['BD35_ARR']);

  // ===== R34-D-17 — D tD3 p49 «یه کارگاهِ دیگه هم دارم که روسری می‌دوزه …» ⇒ «با نام به «روپوش‌ها» برگشت» نه =====
  const FO = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), F = (s.coach || {}).focus26 || {}; return { id: F.id || '', why: F.why || '', key: F.key || '', probs: APP.liveAll().map(r => [r.p.id, r.p.title]) }; });
  await rp('D_tD3', 61, async (R) => { const o = await FO(R), rp0 = o.probs.filter(p => /روپوش/.test(p[1]))[0];
    chk(!(rp0 && o.id === rp0[0] && o.why === 'named' && /کارگاه/.test(o.key)), 'R34-D-17 (tD3 p49): «یه کارگاهِ دیگه …» (another workshop) is not read as naming «روپوش‌ها» :: ' + JSON.stringify(o)); });
  await rp('D_tD3', 61, async (R) => { const o = await FO(R), rp0 = o.probs.filter(p => /روپوش/.test(p[1]))[0];
    chk(rp0 && o.id === rp0[0] && o.why === 'named', 'BD35_OTHER on: the old fuzzy name-return comes back :: ' + JSON.stringify(o)); }, 'D_tD3_BD35_OTHER', ['BD35_OTHER']);
  /* شبیه: «برگردیم به روپوش‌ها …» (tD3 p51) همچنان به همان برمی‌گردد */
  await rp('D_tD3', 63, async (R) => { const o = await FO(R), rp0 = o.probs.filter(p => /روپوش/.test(p[1]))[0];
    chk(rp0 && o.id === rp0[0], 'R34-D-17 look-alike (tD3 «برگردیم به روپوش‌ها»): the explicit return still binds to «روپوش‌ها» :: ' + JSON.stringify(o)); }, 'D_tD3_back');

  // ===== B34·D14 (شکلِ dB3) — p15 «جلسه با همکارم همون سه‌شنبه ۱۲ آبانه» + plan.same pl3 به پرسشِ کهنهٔ «۱۲ یا ۱۴ — کدام یکی؟» — باز (درخواستِ حکم، bind35.md):
  //  ثبتِ مستقیم با این گزارش، پرسشِ کهنه را بی پیامِ بلافاصله جواب می‌دهد و در r33 A_s01 ✏️ ِ بعدی را بی‌اثر کرد (r34_disp). فقط ثبت می‌شود، شکست نیست.
  await rp('B_dB3', 19, async (R) => { const o = await MS(R), q = o.plans.filter(x => /رفعِ اشکالِ اکسل/.test(x[1]))[0];
    OPEN.push('B34·D14 dB3 (ruling requested): pl3 after «همون سه‌شنبه ۱۲ آبانه» = ' + JSON.stringify(q)); }, 'B_dB3_open');
  // ===== B34·D14 (شکلِ dB2) — p13 «راستی جلسه با استادم: سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر» + plan.same pl1 (روزِ پیشین گذشته) ⇒ یک پرسشِ روز، نه سکوت =====
  await rp('B_dB2', 17, async (R) => { const o = await MS(R), L = after(o, /راستی جلسه با استادم/), q = o.plans.filter(x => /با استادم جلسه دارم/.test(x[1]))[0];
    chk(L.some(x => /📅/.test(x) && /(?:۱۰ آذر|استادم)/.test(x)), 'B34·D14 (dB2 p13): the new day of the same plan gets one closed day question (not silence) :: ' + JSON.stringify(L) + ' ' + JSON.stringify(q)); });
  await rp('B_dB2', 17, async (R) => { const o = await MS(R), L = after(o, /راستی جلسه با استادم/);
    chk(!L.some(x => /📅/.test(x) && /با استادم جلسه دارم/.test(x)), 'BD35_SAME on: the old silence comes back (no day question for the same plan) :: ' + JSON.stringify(L)); }, 'B_dB2_BD35_SAME', ['BD35_SAME']);

  console.log('ran: ' + ran.join(', '));
  if (OPEN.length) console.log('OPEN (not gated, ruling requested):\n- ' + OPEN.join('\n- '));
  await b.close();
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r35_bind35: NO ERRORS');
})().catch(e => { console.error(e); process.exit(1); });
