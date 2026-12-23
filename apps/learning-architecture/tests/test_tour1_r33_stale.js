// تورِ پولیا، دستهٔ ۱، دورِ ۳۳ — اصلاح‌گرِ «stale33» (خانوادهٔ کهنگی و بازحساب؛ نقشهٔ راه §10.2، FIX33).
//  قاعده: عددی «کهنه» است فقط وقتی رکورد نشان دهد از همان داده ساخته شده (منبع، ترتیبِ نوشتن، یکای نوشته‌شده در منبع)؛ هم‌رقمی میانِ مقدارها/یکاها
//  تصمیم نمی‌گیرد؛ سطرِ خودِ او بی «آره» ِ خودش بازنویسی نمی‌شود. بازپخشِ صفحه‌ایِ اجراهای دورِ ۳۳ از tests/fixtures/r33_tour (ساختهٔ r33_pack.js).
//  مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود. هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز، و شبیه‌ای که باید کار کند.
//  آزمونِ دوسویهٔ قرنطینه: با پرچم‌های Q31.S33_* (راهِ پیشین) همان وارسی‌ها باید با نام بشکنند.
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). ONLY=<برچسب>,… ؛ LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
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
  /* سطرهای sys ِ گفت‌وگوی جاری و رویدادهای 📜 ِ همهٔ پرونده‌ها */
  const SNAP = (R) => R.page.evaluate(() => { const o = { sys: [], ev: [] }; const s = APP.ASSIST.cur();
    (s && s.msgs || []).forEach(m => { if (m.role === 'sys') o.sys.push(String(m.text || '')); });
    const ids = (APP.liveAll ? APP.liveAll() : []).map(r => r.p.id); if (s) ids.push(s.id);
    ids.forEach(id => { try { (APP.dossier(id).events || []).forEach(e => o.ev.push((e.lines || []).join(' ¦ '))); } catch (e) { } });
    return o; });

  // ===== S1 C33-15 — C pwC1 p36 «پمپش ۱۲ نیست، ۹ متر مکعب در ساعته.» (retract msg «پمپِ مخزنِ برادرم ساعتی ۱۲ متر مکعب می‌کشه»، key datum:دبیِ پمپِ برادر) =====
  //  داده در همان پیامِ p35 گفته شد؛ «… ⇒ ۱۲ پنل» ِ گامِ ۳ (پیامِ p12) و «۴۰ + ۱۲ = ۵۲» ِ افتِ فشار (متر، پیامِ p20) هم‌رقم‌اند و از آن ساخته نشده‌اند.
  const c3315 = (o, tag) => { const last = o.sys[o.sys.length - 1] || '', J = JSON.stringify(o);
    return [
      [!/۹ پنل/.test(J), tag + ' C33-15 (pwC1 p36): her prior step 3 «… ⇒ ۱۲ پنل» is never rewritten to «۹ پنل» (no «آره» from her; not the datum) :: ' + JSON.stringify(o.ev.filter(l => /۹ پنل/.test(l)).map(l => l.slice(0, 200)))],
      [!/۵۲ ⇒ ۴۹|۴۹ ⇐ ۵۲/.test(J) && !/حساب‌شده از «۱۲ متر»/.test(J), tag + ' C33-15: no «۵۲ ⇒ ۴۹» — «۱۲ متره» (pressure loss, metres, written 40 messages earlier) is not the flow «۱۲ متر مکعب در ساعت» :: ' + JSON.stringify(last.slice(0, 400))],
      [/۱۶۰ ÷ ۱۲/.test(last) && /⟳ کهنه/.test(last), tag + ' C33-15 look-alike: her own line «۱۶۰ ÷ ۱۲ ≈ ۱۳٫۳» (same message as the datum) gets «⟳ کهنه» :: ' + JSON.stringify(last.slice(0, 300))]]; };
  await rp('C_pwC1', 92, async (R) => { c3315(await SNAP(R), '').forEach(x => chk(x[0], x[1])); });
  /* دوسویه: با همهٔ پرچم‌های قرنطینهٔ stale33 (راهِ پیشین) هر دو پسرفت برمی‌گردد */
  const ALL33 = ['S33_RX', 'S33_UNIT', 'S33_ORD', 'S33_IMPL', 'S33_CUR', 'S33_BACK', 'S33_DER'];
  await rp('C_pwC1', 92, async (R) => { const r = c3315(await SNAP(R), '[S33_* on]'); chk(!r[0][0], '[S33_* on] two-sided: the old digit+word step choice rewrites step 3 to «۹ پنل» again'); chk(!r[1][0], '[S33_* on] two-sided: the old cut-core unit and order-less chat path give «۵۲ ⇒ ۴۹» again'); }, 'C_pwC1_q', ALL33);
  /* شبیه‌ها در همان اجرا: اصلاحِ واقعیِ داده‌ای که حساب‌ها از آن ساخته شده‌اند هنوز کار می‌کند */
  await rp('C_pwC1', 30, async (R) => { const o = await SNAP(R), last = o.sys[o.sys.length - 1] || '';
    chk(/۱۰۰ ⇒ ۱۲۵/.test(last) && /گام‌های ۱، ۲، ۳ کهنه شدند/.test(last), 'look-alike (pwC1 p10 «۲ ⇒ ۲٫۵ هکتار»): «۱۰۰ ⇒ ۱۲۵» proposed and prior steps 1–3 stale :: ' + JSON.stringify(last.slice(0, 400))); }, 'C_pwC1_p10');
  await rp('C_pwC1', 54, async (R) => { const o = await SNAP(R), last = o.sys[o.sys.length - 1] || '';
    chk(/۵۴ میلیون ⇒ ۶۰ میلیون/.test(last) && /۴۵ ⇒ ۵۱/.test(last), 'look-alike (pwC1 p24 «۴٫۵ ⇒ ۵ میلیون»): her written cost chain in the same message is recomputed :: ' + JSON.stringify(last.slice(0, 400))); }, 'C_pwC1_p24');

  // ===== S2 A33-16 — A s04 p23 «قیمتِ خونه ۱۱ میلیارد نیست، ۱۲ میلیارده» (شمارِ وارث‌ها پیش‌تر ۴ ⇒ ۵ ⇒ ۴ ⇒ ۵ ⇒ ۶) و p24 «همون ۵ نفر درست بود» =====
  //  «۱۱ / ۴ = ۲٫۷۵» وقتی نوشته شد که ۴ دوباره جاری بود؛ ورودیِ جاری ۶ (سپس ۵) است ⇒ ۲ (سپس ۲٫۴)، هرگز ۳. «دو سال خیلی دیره» (نتیجهٔ جلسه) از ۸ ÷ ۴ ساخته نشده.
  const a3316 = (o, tag) => { const L = o.sys[o.sys.length - 1] || '';
    return [[!/۲٫۷۵ میلیارد ⇒ ۳ میلیارد/.test(L), tag + ' A33-16 (A s04 p23): no «۲٫۷۵ میلیارد ⇒ ۳ میلیارد» — the proposal uses the current heir count (6), not the stale 4 :: ' + JSON.stringify(L.slice(-400))],
      /* «دو سال خیلی دیره» ⇒ «۲ ⇒ ۳» (ردهٔ ج میانِ رکوردها) باز است — درخواستِ حکم در گزارش (stale33)؛ وارسی‌اش این‌جا نیست */
      [true, ''],
      [/۲٫۷۵ میلیارد ⇒ ۲ میلیارد/.test(L), tag + ' A33-16 look-alike: «۲٫۷۵ میلیارد» is recomputed with every current input (12 ÷ 6 = 2) :: ' + JSON.stringify(L.slice(-400))]]; };
  await rp('A_s04', 189, async (R) => { a3316(await SNAP(R), '').forEach(x => chk(x[0], x[1])); });
  await rp('A_s04', 189, async (R) => { const r = a3316(await SNAP(R), '[S33_* on]'); chk(!r[0][0], '[S33_* on] two-sided: with only one intermediate value per datum, «۲٫۷۵ میلیارد ⇒ ۳ میلیارد» comes back'); }, 'A_s04_q', ALL33);
  await rp('A_s04', 190, async (R) => { const o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    chk(/۲٫۷۵ میلیارد ⇒ ۲٫۴ میلیارد/.test(L) && !/⇒ ۳ میلیارد/.test(L), 'A33-16 (A s04 p24 «همون ۵ نفر»): «۲٫۷۵ میلیارد ⇒ ۲٫۴ میلیارد» (12 ÷ 5), never «⇒ ۳ میلیارد» :: ' + JSON.stringify(L.slice(-400))); }, 'A_s04_p24');

  // ===== S2 R33-D-14 — D tD3 p39 «میزِ دوم ۸ تا آستین می‌گیره، نه ۷» (در پیامِ منبع «۷» دو بار؛ بی کلید ⇒ ترتیبِ نوشتن از پیامِ نقل‌شده) =====
  await rp('D_tD3', 52, async (R) => { const o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    chk(/۴۲ ⇒ ۴۳/.test(L), 'R33-D-14 look-alike (tD3 p39): «۶ × ۷ = ۴۲» of the same message is recomputed for one table of 8 (5 × 7 + 8 = 43) :: ' + JSON.stringify(L.slice(0, 300)));
    chk(!/۹۲٫۴|۱۲۶|۵۰۴۰|۱۵ میلیون و ۵۴۰|گام‌های ۱، ۲، ۳، ۴ کهنه/.test(L), 'R33-D-14 (tD3 p39): numbers written before she ever stated «۷ تا آستین» (92.4, 126, 5040 هزار, prior steps 1–4) are not «computed from ۷» :: ' + JSON.stringify(L.slice(0, 500))); });
  // ===== S2 R33-D-15 — D tD3 p15 «نه، همون ۱۲۰ درست بود» (پس‌گرفتنِ ۱۲۰ ⇒ ۱۳۰): نشانِ کهنهٔ گام‌هایی که از «۱۸۵ ⇐ ۱۹۵» بودند می‌ماند =====
  const PRIOR = (R) => R.page.evaluate(() => { const o = []; (APP.liveAll ? APP.liveAll() : []).forEach(r => { const pg = APP.S.get('eprog_' + r.p.id), L = ((pg && pg.solve) || {}).live || {};
    ((L.prior && L.prior.steps) || []).forEach(x => o.push([x.n, !!(x.stale || x.stale25), JSON.stringify(x.stale25 || x.stale || '').slice(0, 120)])); }); return o; });
  await rp('D_tD3', 25, async (R) => { const before = await PRIOR(R); R.__b = before; chk(before.some(x => x[1]), 'R33-D-15 precondition (tD3 p14): some prior step carries a stale mark before the take-back :: ' + JSON.stringify(before)); }, 'D_tD3_p14');
  await rp('D_tD3', 26, async (R) => { const P = await PRIOR(R), o = await SNAP(R);
    chk(P.some(x => x[1] && /۱۹۵|۱۸۵/.test(x[2])), 'R33-D-15 (tD3 p15): the take-back of «۱۳۰ ⇐ ۱۲۰» keeps the stale marks made by the other correction («۱۸۵ ⇐ ۱۹۵») :: ' + JSON.stringify(P)); });
  // ===== S2 A33-6 — A s02 p20 «نه، جوابم عوض شد: برای هر تکه ۲ تا میله بسه، نه ۳ تا» =====
  //  «۴ تقسیم بر ۳ = ۱٫۳۳ متر هر تکه» (سه تکه) پیش از بندِ «۸ ÷ ۳ = ۳ تا میله» در همان پیام نوشته شده — از آن ساخته نشده.
  await rp('A_s02', 233, async (R) => { const o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    chk(!/۱٫۳۳ ⇒ ۲/.test(L), 'A33-6 (A s02 p20): «۱٫۳۳» (4 ÷ 3 pieces) is not recomputed from the taken-back «۳ تا میله» :: ' + JSON.stringify(L.slice(0, 400))); });
  // ===== S2 C32-17 — C pwC1 p32 «مساحتِ باغ ۲٫۵ هکتار نبود، ۳ هکتاره» — گام‌هایی که خودش پس از «۲ ⇒ ۲٫۵» بازنوشت (der33) کهنه می‌شوند =====
  await rp('C_pwC1', 84, async (R) => { const o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    chk(/گام‌های ۱، ۲، ۳ کهنه شدند/.test(L), 'C32-17 (pwC1 p32): the prior steps she rewrote with «۲٫۵ هکتار» are stale after «۲٫۵ ⇒ ۳» (stored derivation der33) :: ' + JSON.stringify(L.slice(0, 500))); });
  // ===== S3 A32-8 (A31-33 باز) — A s07 p12 «گلدانِ دوم ۸ سانت نیست، ۹ سانته» =====
  await rp('A_s07', 215, async (R) => { const o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    /* A31-33 «۱۶ ⇒ ۱۸، ۱ ⇒ ۳» (ردهٔ ج) باز است — درخواستِ حکم در گزارش */
    chk(!/«۱۱»: از «۸» حساب شده بود/.test(L), 'A32-8 (A s07 p12): her measured «۱۱» is not asked about as computed from «۸» :: ' + JSON.stringify(L.slice(0, 400)));
    chk(/اندازهٔ ۲»: «۹»/.test(L), 'A31-33 look-alike: the corrected chart point itself becomes «۹» :: ' + JSON.stringify(L.slice(0, 300))); });

  // ===== replay side effects (round-31 whole-tour fixtures) — judged by records, not digits =====
  //  A_s01 c361 «اجاره‌ی الان ۱۸ میلیون نیست، ۱۸ میلیون و ۵۰۰»: گامِ ۱ ِ کارِ پیشین «۱۸ × ۱٫۲۲ = ۲۱٫۹۶» در **همان پیامِ منبع، پس از** «اجاره الان ۱۸ میلیونه» نوشته شد ⇒ به داده وابسته است و باید کهنه شود (بازنویسی نه).
  const PSTEPS = (R) => R.page.evaluate(() => { const s = APP.ASSIST.cur(), o = []; Object.values((s.coach || {}).story || {}).forEach(T => ((T.prior && T.prior.steps) || []).forEach(x => o.push([x.n, !!x.stale, String(x.fixed ? x.fixed.t : x.quote)]))); return o; });
  await rp('../r31_tour/A_s01', 361, async (R) => { const P = await PSTEPS(R), o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    chk(P.some(x => x[0] === 1 && x[1] && /۱۸ × ۱٫۲۲ = ۲۱٫۹۶/.test(x[2])), 'A_s01 c361: prior step 1 «۱۸ × ۱٫۲۲ = ۲۱٫۹۶» (written after the datum in its source message) is stale and NOT rewritten :: ' + JSON.stringify(P));
    chk(/گامِ ۱ کهنه شد/.test(L), 'A_s01 c361: her line names step 1 as stale :: ' + JSON.stringify(L.slice(-300))); }, 'A_s01_r31');
  //  D_pwD1 c17 «میانگینِ هر مرور ۸ ثانیه بود نه ۱۰ … گامِ تازه‌م …»: گامِ ۴ را **در همین پیام** با ۸ بازنوشت («۲۲۱ ضربدر ۸ میشه ۱۷۶۸») ⇒ نشانِ «کهنه — با ۸ دوباره حساب شود» (۱۷۶۸ ⇒ ۱۸۷۰) نادرست است.
  const pw17 = (o) => !/گامِ ۴ کهنه شد — با «میانگینِ هر مرور ۸ ثانیه بود»/.test(o.sys[o.sys.length - 1] || '');
  await rp('../r31_tour/D_pwD1', 17, async (R) => { const o = await SNAP(R); chk(pw17(o), 'D_pwD1 c17: no stale mark on step 4 that she rewrote with the new value in the correcting message :: ' + JSON.stringify((o.sys[o.sys.length - 1] || '').slice(-300))); }, 'D_pwD1_r31');
  await rp('../r31_tour/D_pwD1', 17, async (R) => { const o = await SNAP(R); chk(!pw17(o), '[S33_RX on] two-sided: the digit+word step choice marks her rewritten step 4 again'); }, 'D_pwD1_r31_q', ['S33_RX']);

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r33_stale: NO ERRORS (' + ran.length + ' replays)');
})();
