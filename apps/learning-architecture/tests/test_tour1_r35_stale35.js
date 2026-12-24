// تورِ پولیا، دستهٔ ۱، دورِ ۳۵ — اصلاح‌گرِ «stale35» (خانوادهٔ کهنگی و بازحساب؛ نقشهٔ راه §10.2، FIX35/FIX33).
//  پسرفت‌های دورِ ۳۴ نسبت به دورِ ۳۳، هر کدام در ریشهٔ خانواده: عددی کهنه است فقط وقتی رکورد نشان دهد از همان داده ساخته شده، و پیشنهاد فقط با ورودی‌های **جاریِ** همان حساب
//  (ثبتِ اصلاح‌ها، نشان‌های بازِ اصلاح‌های دیگر) — صفحه فقط می‌سنجد و عددی را که نمی‌تواند وارسی کند پیشنهاد نمی‌کند.
//  بازپخشِ صفحه‌ایِ اجراهای دورِ ۳۴ از tests/fixtures/r34_tour (ساختهٔ r34_pack.js). مدل ضبط‌شده است، صفحه واقعاً اجرا می‌شود.
//  هر شناسه: وارسی‌ای که پیش از رفع قرمز است و پس از آن سبز + شبیه‌ای که باید کار کند؛ هر پرچمِ قرنطینه دوسویه (پرچم روشن ⇒ همان وارسی با نام می‌شکند).
//  نوبت با متنِ پیامِ خودِ او پیدا می‌شود (نه شمارهٔ گام). هیچ انتظاری به تاریخِ تقویم بسته نیست. ONLY=<برچسب>,… ؛ LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
const path = require('path');
process.env.LLA_FX_DIR = process.env.LLA_FX_DIR || path.join(__dirname, 'fixtures', 'r34_tour');
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  /* گامِ پیامی از او که این متن را دارد (نخستین) ⇒ upto */
  const at = (name, text) => { const fx = require(path.join(process.env.LLA_FX_DIR, name + '.json')); const i = fx.steps.findIndex(s => s.say != null && String(s.say).indexOf(text) >= 0); if (i < 0) throw new Error('no step «' + text + '» in ' + name); return i + 1; };
  const rp = async (name, text, fn, tag, q31) => { const id = tag || name; if (!want(name) && !want(id)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, upto: at(name, text), q31: q31 || [] }); await fn(R); ran.push(id); } catch (e) { errors.push(id + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };
  /* سطرهای sys ِ نوبتِ آخر (پس از آخرین پیامِ او) */
  const LAST = (R) => R.page.evaluate(() => { const M = APP.ASSIST.cur().msgs || []; let i = M.length - 1; while (i >= 0 && M[i].role !== 'user') i--; return M.slice(i + 1).filter(m => m.role === 'sys').map(m => String(m.text || '')).join(' ¦ '); });
  const two = async (name, text, tag, flags, fn) => rp(name, text, async (R) => fn(await LAST(R)), tag, flags);

  // ===== A34-13 (S2) — A s08 «نه، جوابم عوض شد: معمای خودم … نمیشه ۱۳، میشه ۱۴ دقیقه» (گزارشِ مدل: retract.what = "ans", rests [solved, verdict]) =====
  //  جوابِ خودش داده نیست: عددهای معمای دیگر («۱۱ + ۷ = ۱۸») و عبارتِ خودِ جواب («۹−۵=۴») از «۱۳» حساب نشده‌اند. «حل شد»/حکم به گزارشِ مدل کنار می‌رود (A33-9، باید بماند).
  const a3413 = (L) => [[!/عددهای حساب‌شده از «۱۳ دقیقه»/.test(L) && !/۱۸ ⇒ ۱۹|۴ ⇒ ۵|۱۵ ⇒ ۱۷/.test(L), 'A34-13 (A s08): an answer correction (what=ans) marks no numbers of the other puzzle stale :: ' + JSON.stringify(L.slice(0, 500))],
    [/«حل شد» ِ «ساعت‌های شنی ۵ و ۹ برای ۱۳ دقیقه» کنار رفت/.test(L) && /دیگر «وارسی شد» نیست/.test(L), 'A34-13 look-alike / A33-9: «حل شد» and the verdict still withdrawn by the model report :: ' + JSON.stringify(L.slice(0, 400))]];
  await two('A_s08', 'نه، جوابم عوض شد', 'A_s08', [], (L) => a3413(L).forEach(x => chk(x[0], x[1])));
  await two('A_s08', 'نه، جوابم عوض شد', 'A_s08_q', ['S35_ANS'], (L) => chk(!a3413(L)[0][0], '[S35_ANS on] two-sided: the old path lists «۱۸ ⇒ ۱۹ …» again'));

  // ===== A34-16 (S3) — A s03 «نه، دوباره شمردم، ۴۹ تا بود.» (۵۰ ⇒ ۴۸ ⇒ ۴۹؛ rests []) =====
  //  برهانِ پنج نقطه (پیامِ ۵ و ۶) پیش از نخستین «۵۰ نقطه» نوشته شد ⇒ بر این داده بنا نیست. «۶ ⇒ ۷» (۴۸ − ۴۲) می‌ماند.
  const a3416 = (L) => [[!/۵ نقطه تو ۴ تا مربع[^¦]*دیگر برقرار نیست/.test(L), 'A34-16 (A s03): the five-point proof (written before the datum was first said) is not «دیگر برقرار نیست — بر «۴۸» بنا بود» :: ' + JSON.stringify(L.slice(0, 500))],
    [/۶ ⇒ ۷/.test(L), 'A34-16 look-alike: «۴۸ − ۴۲ = ۶» still proposed «۶ ⇒ ۷» :: ' + JSON.stringify(L.slice(0, 400))],
    [/عددهای حساب‌شده از «۴۸»/.test(L), 'A34-16 label: the list names the value this correction replaced («۴۸»), not the chain\'s first «۵۰» :: ' + JSON.stringify(L.slice(0, 300))]];
  await two('A_s03', 'نه، دوباره شمردم', 'A_s03', [], (L) => a3416(L).forEach(x => chk(x[0], x[1])));
  await two('A_s03', 'نه، دوباره شمردم', 'A_s03_q', ['S35_ORDRES', 'S35_LAB'], (L) => { const r = a3416(L); chk(!r[0][0], '[S35_ORDRES on] two-sided: the old path marks the five-point proof again'); chk(!r[2][0], '[S35_LAB on] two-sided: the old label «از «۵۰»» again'); });

  // ===== B34·D9 (S2) — B nB3 p11 «غذا نفری ۳۲۰ نیست، ۳۵۰ هزاره» (مهمان‌ها پیش‌تر ۲۵ ⇒ ۲۷ ⇒ ۲۸) =====
  const bd9 = (L) => [[/۲۵ × ۳۲۰ هزار = ۸ میلیون» — ⟳ کهنه — با ۳۵۰ هزار ⇒ ۹ میلیون و ۸۰۰/.test(L) && !/۸ میلیون و ۷۵۰/.test(L), 'B34·D9 (B nB3 p11): her calc row is recomputed with the CURRENT 28 guests (9,800), never with the stale 25 (8,750) :: ' + JSON.stringify(L.slice(0, 500))],
    [/۸ میلیون ⇒ ۹ میلیون و ۸۰۰/.test(L) && /۱ میلیون و ۶۰۰ ⇒ −۲۰۰ هزار/.test(L), 'B34·D9 look-alike: the stale list itself unchanged (8M ⇒ 9.8M, 1.6M ⇒ −200K) :: ' + JSON.stringify(L.slice(0, 500))]];
  await two('B_nB3', 'غذا نفری ۳۲۰ نیست', 'B_nB3', [], (L) => bd9(L).forEach(x => chk(x[0], x[1])));
  await two('B_nB3', 'غذا نفری ۳۲۰ نیست', 'B_nB3_q', ['S35_HELD'], (L) => chk(!bd9(L)[0][0], '[S35_HELD on] two-sided: the old single-datum recompute «⇒ ۸ میلیون و ۷۵۰» again'));

  // ===== R34-D-13 (S2) — D tD1 p5 «۵ متر نیست، ۵٫۵ متره» پس از «پرت ۱۰ ⇒ ۱۲ درصد» (نشانِ بازِ «۱٫۱ ⇒ ۱٫۱۲») و پذیرشِ «۲۲ ⇒ ۲۲٫۴» =====
  const rd13 = (L) => [[/۲۲ ⇒ ۲۴٫۶۴/.test(L) && /۱۸ میلیون و ۷۰۰ ⇒ ۲۰ میلیون و ۹۴۴/.test(L) && !/۲۴٫۲|۲۰ میلیون و ۵۷۰/.test(L), 'R34-D-13 (D tD1 p5): proposals use the current 12% (×1.12): 24.64 and 20,944 — never ×1.1 (24.2, 20,570) :: ' + JSON.stringify(L.slice(0, 500))],
    [/۲۰ ⇒ ۲۲/.test(L) && /۳۰۰۰ هزار ⇒ ۳۳۰۰ هزار/.test(L), 'R34-D-13 look-alike: numbers that do not use the waste factor unchanged (20 ⇒ 22, 3000 ⇒ 3300) :: ' + JSON.stringify(L.slice(0, 400))]];
  await two('D_tD1', 'طولِ پذیرایی رو اشتباه گفتم', 'D_tD1', [], (L) => rd13(L).forEach(x => chk(x[0], x[1])));
  await two('D_tD1', 'طولِ پذیرایی رو اشتباه گفتم', 'D_tD1_q', ['S35_PREV'], (L) => chk(!rd13(L)[0][0], '[S35_PREV on] two-sided: the old recompute with ×1.1 again'));

  // ===== A34-5 (S2) — A s09 p25 «۳۲ تا نفروختم، ۳۳ تا فروختم» («۲۸۸۰۰ − ۱۲۱۶۰ = ۱۶۶۴۰» ِ نوهٔ همسایه؛ ۱۲۱۶۰ = ۳۲ × ۳۸۰ هیچ‌جا نوشته نشده) =====
  const a345 = (L) => [[!/۱۶۶۴۰ ⇒/.test(L) && /۱۶۶۴۰/.test(L), 'A34-5 (A s09 p25): «۱۶۶۴۰» stays stale but gets NO number (its operand «۱۲۱۶۰» has no recorded origin) — never «۱۶۶۴۰ ⇒ ۱۷۵۴۰» :: ' + JSON.stringify(L.slice(0, 500))],
    [/۲۸۸۰۰ ⇒ ۲۹۷۰۰/.test(L), 'A34-5 look-alike: «۳۲ × ۹۰۰ = ۲۸۸۰۰» still proposed «۲۸۸۰۰ ⇒ ۲۹۷۰۰» :: ' + JSON.stringify(L.slice(0, 400))],
    [/عددهای حساب‌شده از «۳۲ تا»/.test(L), 'A34-5 label: the list names «۳۲ تا» (the value this correction replaced), not «۳۵ تا» :: ' + JSON.stringify(L.slice(0, 300))],
    [!/۱۶۶۴۰»?: از «[^»]*» حساب شده بود؟/.test(L), 'A34-5: no closed question for «۱۶۶۴۰» (its dependency is known; only an operand is not) :: ' + JSON.stringify(L.slice(0, 500))]];
  await two('A_s09', '۳۲ تا نفروختم', 'A_s09', [], (L) => a345(L).forEach(x => chk(x[0], x[1])));
  await two('A_s09', '۳۲ تا نفروختم', 'A_s09_q', ['S35_ORPH', 'S35_LAB'], (L) => { const r = a345(L); chk(!r[0][0], '[S35_ORPH on] two-sided: the old recompute «۱۶۶۴۰ ⇒ ۱۷۵۴۰» again'); chk(!r[2][0], '[S35_LAB on] two-sided: the old label «از «۳۵ تا»» again'); });

  // ===== A34-33 (S2) — A s01 «یه اصلاح: اجاره‌ی الان ۱۸ میلیون نیست، ۱۸ میلیون و ۵۰۰.» (مبلغ با دو گروهِ رقم: «۱۸ میلیون» ⇒ «۱۸ میلیون و ۵۰۰») =====
  //  «۱۸ × ۱٫۲۲ = ۲۱٫۹۶»، «۲۱٫۹۶ / ۶۰ = ۰٫۳۷» (پیامِ منبع، پس از جملهٔ داده) و «۶۰ − ۱۸ − ۱۲ = ۳۰» (پیامِ بعدی) از ۱۸ ساخته شده‌اند ⇒ کهنه با پیشنهادِ درست (۱۸٫۵ × ۱٫۲۲ = ۲۲٫۵۷؛ ۲۲٫۵۷ / ۶۰ ≈ ۰٫۳۸؛ ۶۰ − ۱۸٫۵ − ۱۲ = ۲۹٫۵).
  const a3433 = (L) => [[/عددهای حساب‌شده از «۱۸ میلیون»/.test(L) && /۲۱٫۹۶ ⇒ ۲۲٫۵۷/.test(L) && /۰٫۳۷ ⇒ ≈ ۰٫۳۸/.test(L) && /۳۰ میلیون ⇒ ۲۹ میلیون و ۵۰۰/.test(L), 'A34-33 (A s01): the rent correction 18 ⇒ 18.5 million marks 21.96, 0.37 and 30 stale with the right proposals :: ' + JSON.stringify(L.slice(0, 600))]];
  await two('A_s01', 'یه اصلاح: اجاره‌ی الان', 'A_s01', [], (L) => a3433(L).forEach(x => chk(x[0], x[1])));
  await two('A_s01', 'یه اصلاح: اجاره‌ی الان', 'A_s01_q', ['S35_AMT'], (L) => chk(!a3433(L)[0][0], '[S35_AMT on] two-sided: the digit-count gate skips the engine again (nothing stale)'));

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('test_tour1_r35_stale35: NO ERRORS (' + ran.length + ' replays)');
})();
