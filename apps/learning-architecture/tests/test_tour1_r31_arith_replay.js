// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «arith») — C137 + C206: بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۱ از fixtureهای یخ‌زده (tests/fixtures/r31_tour) روی ساختِ تازه
//  و وارسیِ همان چیزی که دونده دید: بلوکِ «# حسابِ صفحه روی همین پیام» در پرامپتِ همان نوبت (آنچه مربی خواند؛ با opt.onAsk ِ tour1_r31_fullreplay) و سطرهای 📜 (دامپِ غنیِ همان نوبت).
//  D tD3 p31 (S1 D31-8) · A s01 p61/p62 (فقط با ONLY=A_s01) (A31-11، A31-21، A30-9) · B nB3 p2/p19 (B30·D10، C214) · B pwB1 p1 (B31·D23) · C s25 p18 (C216) · D arD1 p8/p14 (D31-30، D31-29)
//  · B aB3 p13 (U26) · A aA1 p10 (A31-36) · D tD1 p25 (C136: «جمع کردنِ موکت» جوابِ «ضرب کردی؟» نیست).
//  ساعت: همان ساعتِ fixture؛ هیچ تاریخِ تقویمی در انتظارها نیست. LLA_FILE = ساختِ دیگر (قرمزِ نخست روی BASE31)؛ ONLY=D_tD3,A_s01,…
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const res = {};
  const chk = (c, m) => { if (!c) errors.push(m); };
  const turnOf = (u) => String(u || '').split('# نوبتِ تازه').pop();
  const head = (u) => String(u || '').split('# نوبتِ تازه')[0];
  const blockOf = (u) => { const H = head(u), i = H.indexOf('# حسابِ صفحه روی همین پیام'); return i < 0 ? '' : H.slice(i).split('\n#')[0]; };
  /* دو نیمه برای سقفِ ۹۰۰ ثانیه‌ایِ هر پرونده در استخرِ دروازه: این پرونده نیمهٔ a، test_tour1_r31_arith_replay_b.js نیمهٔ b */
  const PART_B = ['C_s25', 'B_aB3', 'A_aA1', 'D_tD1'], part = process.env.R31_ARITH_PART || 'a';
  const run = async (name, fn) => { if (process.env.ONLY ? !process.env.ONLY.split(',').includes(name) : (part === 'b') !== PART_B.includes(name)) return; const calls = []; let R = null;
    try { R = await replayRun(b, name, { onAsk: (pl) => calls.push(String(pl.user || '')) });
      /* 📜: دامپِ غنی دلتایی است — آخرین مقدارِ هر کلید */
      let log = {}; (R.turns || []).forEach(t => { if (t.d && t.d.log) log = t.d.log; });
      const L = []; Object.keys(log).forEach(k => (log[k] || []).forEach(x => L.push(String(x))));
      const callFor = (re) => { const c = calls.filter(u => re.test(turnOf(u))); return c.length ? c[c.length - 1] : ''; };
      await fn({ callFor, L, dz: (re) => L.filter(l => re.test(l)) }); res[name] = 'ran ' + calls.length; }
    catch (e) { errors.push(name + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R && R.close) await R.close().catch(() => { }); };
  const J = (x) => JSON.stringify(x).slice(0, 1500);

  await run('D_tD3', async ({ callFor, dz }) => {
    const B = blockOf(callFor(/۱۳ تا قرقره رو بین ۶ تا/));
    chk(/✓ «۱۳ − ۶ × ۲ = یکی می‌مونه» می‌خواند/.test(B) && !/۱۳ − ۶»/.test(B), 'D_tD3 p31 (S1 D31-8): the coach reads 13 − 6 × 2 = 1 ✓, never «۱۳ − ۶» :: ' + B);
    const P = dz(/۱۳ تا قرقره/);
    chk(P.length && P.every(l => !/۱۳ − ۶»/.test(l)) && P.some(l => /حسابِ صفحه: ✓/.test(l)), 'D_tD3 📜 (S1 D31-8): the line is ✓, never ✗ «۱۳ − ۶» :: ' + J(P));
  });
  /* A s01 (۳۸۰ نوبت) از سقفِ ۹۰۰ ثانیه‌ایِ دروازه می‌گذرد: فقط با ONLY=A_s01 (اثباتِ صفحه‌ای در دیفِ C206 ِ کلِ تور، A_s01 t354) */
  if (process.env.ONLY) await run('A_s01', async ({ callFor, dz }) => {
    const B = blockOf(callFor(/اگه اجاره ۲۱٫۹۶ بشه/));
    chk(/✗ «۶۰ میلیون − ۲۱.۹۶» را «۴۰ میلیون می‌مونه» نوشته — حسابِ صفحه: با «۲۱٫۹۶ هزار» .*؛ با «۲۱٫۹۶ میلیون» ۳۸ میلیون و ۴۰ هزار/.test(B) && !/«۶۰ − ۱۸ − ۱۲» را «۴۰/.test(B), 'A_s01 p61 (A31-11): judged against its own sentence with both readings :: ' + B);
    chk(/— حسابِ «۶۰۰ میلیون کم دارم» را صفحه نسنجیده/.test(B), 'A_s01 p61 (A31-21): «۶۰۰ میلیون کم دارم» «؟ نسنجیده» :: ' + B);
    const B2 = blockOf(callFor(/برای ۳ اتاق هر کدوم ۲ تا/));
    chk(/✓ «۷ − ۳ × ۲ = یکی می‌مونه» می‌خواند/.test(B2), 'A_s01 p62 (A30-9 / C215-L2): 7 − 3 × 2 = 1 ✓ :: ' + B2);
    chk(dz(/از ۶۰ میلیون ۴۰ میلیون می‌مونه/).some(l => /۲۱.۹۶/.test(l)), 'A_s01 📜 (A31-11): the ✗ names its own sentence :: ' + J(dz(/۴۰ میلیون می‌مونه/)));
  });
  await run('B_nB3', async ({ callFor }) => {
    const B2 = blockOf(callFor(/سالن هم گفتن نصفش رو الان بدین/));
    chk(/✗ «نصفِ «سالن ۲ میلیون و ۴۰۰» ِ صورتِ ثبت‌شده» را «۱ میلیون و ۳۰۰» نوشته — حسابِ صفحه: ۱ میلیون و ۲۰۰ هزار/.test(B2), 'B_nB3 p2 (B30·D10, F2-029): «نصفش» of the recorded hall ⇒ ✗ 1,200 :: ' + B2);
    const B19 = blockOf(callFor(/با سالنِ ۲ میلیون و ۷۰۰ میشه ۱۲ میلیون و ۱۵۰/));
    chk(/✓ «۹ میلیون و ۴۵۰ با ۲ میلیون و ۷۰۰ = ۱۲ میلیون و ۱۵۰» می‌خواند/.test(B19) && /✓ «۱۲ میلیون و ۱۵۰ هزار − ۱۲ میلیون = ۱۵۰ هزار کم دارم» می‌خواند/.test(B19), 'B_nB3 p19 (C214, F2-034): running sum ✓ and the shortfall against the budget ✓ :: ' + B19);
  });
  await run('B_pwB1', async ({ callFor }) => {
    const B = blockOf(callFor(/انرژیِ برقیِ روزانه = ۰٫۲۹ ÷ ۰٫۵ = ۰٫۵۹/));
    chk(/؟ «۰.۲۹ \/ ۰.۵» با همان «۰.۲۹» ِ نوشته‌اش دقیقاً ۰٫۵۸ می‌شود/.test(B) && !/✓ «۰.۲۹ \/ ۰.۵ = ۰.۵۹»/.test(B), 'B_pwB1 p1 (B31·D23): a rounding ask, never ✓ :: ' + B);
  });
  await run('C_s25', async ({ dz }) => {
    chk(dz(/با ۱\/۲۰ میشه ۲\/۵/).some(l => /به‌صورتِ کسر «۱\/۳ با ۱\/۲۰» ۲۳\/۶۰/.test(l)), 'C_s25 p18 (C216): 📜 names both readings :: ' + J(dz(/۲\/۵/)));
  });
  await run('D_arD1', async ({ dz }) => {
    chk(dz(/۱۲ × ۳۰ همون ۳۵۰/).some(l => /✗ حسابِ «۱۲ × ۳۰» با عددِ نوشته‌شده/.test(l)) && !dz(/۱۲ × ۳۰ همون ۳۵۰ میشه و ۵۰۰» را صفحه نسنجیده/).length, 'D_arD1 p8 (D31-30): two ✗, no garbled «نسنجیده» :: ' + J(dz(/همون ۳۵۰/)));
    chk(dz(/پاسخِ تو به «؟» ِ صفحه/).some(l => /۱۰۰ \/ ۷ ≈ ۱۴.*گرد کرده بودی ⇒ ✓/.test(l)), 'D_arD1 p14 (D31-29): «اون ۱۴ رو گرد کردم» reaches 📜 :: ' + J(dz(/پاسخِ تو/)));
  });
  await run('B_aB3', async ({ callFor }) => {
    const B = blockOf(callFor(/۲۰ درصدِ ۳۰۰ میلیون رو بذارم طلا/));
    chk(/✓ «۲۰٪ × ۳۰۰ میلیون = ۶۰ میلیون» می‌خواند/.test(B), 'B_aB3 p13 (U26): read ✓ :: ' + B);
  });
  await run('A_aA1', async ({ dz }) => {
    chk(dz(/۶ تا شد یکی هم موند/).some(l => /حسابِ «۶ تا شد یکی هم موند»/.test(l)) && !dz(/۶ تا میشه یکی هم موند/).length, 'A_aA1 p10 (A31-36): her own verb in the «نسنجیده» label :: ' + J(dz(/یکی هم موند/)));
  });
  await run('D_tD1', async ({ dz }) => {
    chk(!dz(/پاسخِ تو به «؟» ِ صفحه/).some(l => /ضرب نکرده بودی/.test(l)), 'C136 D_tD1 p25: «هزینهٔ جمع کردنِ موکت» is not an answer to «ضرب کردی؟» :: ' + J(dz(/پاسخِ تو/)));
  });

  console.log('replays: ' + JSON.stringify(res));
  console.log(errors.length ? 'ERRORS (' + errors.length + '):\n' + errors.join('\n') : 'NO ERRORS');
  await b.close(); process.exit(errors.length ? 1 : 0);
})();
