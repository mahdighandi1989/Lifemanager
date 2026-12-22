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
      [!/(?:^|[(،]\s*)۲ ⇒ ۳/.test(L), tag + ' A33-16: «دو سال خیلی دیره» is not «computed from» the house price (no «۲ ⇒ ۳») :: ' + JSON.stringify(L.slice(-400))],
      [/۲٫۷۵ میلیارد ⇒ ۲ میلیارد/.test(L), tag + ' A33-16 look-alike: «۲٫۷۵ میلیارد» is recomputed with every current input (12 ÷ 6 = 2) :: ' + JSON.stringify(L.slice(-400))]]; };
  await rp('A_s04', 189, async (R) => { a3316(await SNAP(R), '').forEach(x => chk(x[0], x[1])); });
  await rp('A_s04', 189, async (R) => { const r = a3316(await SNAP(R), '[S33_* on]'); chk(!r[0][0], '[S33_* on] two-sided: with only one intermediate value per datum, «۲٫۷۵ میلیارد ⇒ ۳ میلیارد» comes back'); chk(!r[1][0], '[S33_* on] two-sided: the guessed one-op relation «۲ = ۸ ÷ ۴» comes back'); }, 'A_s04_q', ALL33);
  await rp('A_s04', 190, async (R) => { const o = await SNAP(R), L = o.sys[o.sys.length - 1] || '';
    chk(/۲٫۷۵ میلیارد ⇒ ۲٫۴ میلیارد/.test(L) && !/⇒ ۳ میلیارد/.test(L), 'A33-16 (A s04 p24 «همون ۵ نفر»): «۲٫۷۵ میلیارد ⇒ ۲٫۴ میلیارد» (12 ÷ 5), never «⇒ ۳ میلیارد» :: ' + JSON.stringify(L.slice(-400))); }, 'A_s04_p24');

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r33_stale: NO ERRORS (' + ran.length + ' replays)');
})();
