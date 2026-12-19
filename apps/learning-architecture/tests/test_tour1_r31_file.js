// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «file») — C210 (D31-1، B25·D24) و B31·D40: یک جمله یک بار، در ردهٔ برچسبِ خودش؛ جوابِ پرسشِ صفحه «داده» نیست.
//  جمله‌ها همان جمله‌های دونده‌ها (round31D oD1* p2/p3، arD2 p7؛ round31B pwB3 p2، aB3، dB1، dB3، dB2، nB1). قرمز روی BASE31 04e8378e (ST.untold31 نبود؛
//  ownCalc28 کلِ جمله را کنارِ تکه‌هایش «داده» می‌کرد). هر بخش هم‌شکلِ منفیِ خودش را دارد (C136). ساعتِ صفحه دست نمی‌خورد؛ هیچ تاریخِ تقویمی در انتظارها نیست.
//  گواهِ سطحِ صفحه (C137/C206): بازپخشِ کاملِ اجراها با tests/tour1_r31_fullreplay.js (گزارشِ docs/tours/polya-batch1/reports/fix31/file.md).
const { chromium } = require('./lla_boot.js');
const path = require('path');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));

(async () => {
  const b = await chromium.launch(); const errors = []; const info = { n: 0, ok: 0 };
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(250);
  const J = (x) => JSON.stringify(x);
  /* یک نوبت روی نشستی ساختگی: قلم‌های پیشینِ همین پیام (have، مثلاً تکه‌هایی که dataOf ِ گزارشِ مدل نشاند)، پیام‌های پیش از آن (prev: نوبت‌های صفحه/مربی)؛
     خروجی = قلم‌هایی که ST.untold31 می‌افزاید ({k, t}) */
  const run = (ut, have, prev, stmt) => p.evaluate(([ut, have, prev, stmt]) => {
    const ST = APP.STORY; if (!ST.untold31) return { none: true };
    const um = { role: 'user', text: ut, at: '2026-01-01T10:00:00.000Z', id: 'm_t' };
    const s = { id: 'achat_t31', type: 'achat', msgs: (prev || []).map((x, i) => ({ role: x[0], text: x[1], at: '2026-01-01T09:59:0' + i + '.000Z' })).concat([um]), coach: { stmt: stmt || 'یه مسئلهٔ آزمایشی' } };
    const H = (have || []).map(x => ({ k: x[0], t: x[1], mid: 'm_t' })), I = [];
    ST.untold31(s, um, ut, [], H, I, '', s.coach); return I.map(x => ({ k: x.k, t: x.t }));
  }, [ut, have, prev, stmt]);
  const K = {};
  const OD1_P2 = 'یه جمله: می‌خوام بدونم «مادرم قرصِ امروزش رو برداشته یا نه»، فقط از روی وزنِ قرص‌دون، بی دوربین. داده‌هام: ترازوی دیجیتالِ کوچیک با سنسور لودسل که دقتش ۰٫۰۱ گرمه ولی نویزش حدود ۰٫۰۵ گرمه؛ هر قرص ۰٫۳ گرمه؛ قرص‌دون ۷ خونه داره. شرط: ارزون، بی دوربین، و مادرم هیچ کار اضافه‌ای نکنه. این چیزایی که گفتم یه جا ثبت میشه که بعداً ببینم؟';
  const OD1_P3 = 'آره، تو 🔭 بسازش. نامعلوم‌ها: یکی اینکه ۰٫۳ گرم از دلِ نویز قابل تشخیصه یا نه؛ اون یکی سخت‌تره: وقتی مادرم درِ قرص‌دون رو باز و بسته می‌کنه یا قرص‌دون رو جابه‌جا می‌کنه، وزن یه لحظه می‌پره؛ و با گرم و سرد شدنِ اتاق هم آروم آروم عوض میشه (دریفت). چطوری بفهمم یه پلهٔ واقعیِ ۰٫۳ گرمی بوده؟';
  const PIECES = ['ترازوی دیجیتالِ کوچیک با سنسور لودسل که دقتش ۰٫۰۱ گرمه', 'نویزش حدود ۰٫۰۵ گرمه', 'هر قرص ۰٫۳ گرمه', 'قرص‌دون ۷ خونه داره'];

  /* ---------- D31-1 (oD1* p2): «داده‌هام: …» بند به بند، و کلِ جمله کنارِ تکه‌هایش نمی‌آید ---------- */
  K.U_D31_1_whole = async () => { const x = await run(OD1_P2, PIECES.map(t => ['d', t]).concat([['c', 'ارزون، بی دوربین، و مادرم هیچ کار اضافه‌ای نکنه']]));
    return [!x.none && !x.some(i => /داده‌هام/.test(i.t)) && !x.some(i => i.k === 'd'), J(x)]; };
  /* بی گزارشِ مدل (هیچ قلمی از پیش): همان برچسب ⇒ چهار «داده» ِ بند به بند (همان بُرشِ dataOf)، شرط زیرِ «شرط»؛ کلِ جمله هرگز */
  K.U_D31_1_label = async () => { const x = await run(OD1_P2, []);
    const d = x.filter(i => i.k === 'd').map(i => i.t), c = x.filter(i => i.k === 'c').map(i => i.t);
    return [!x.none && J(d) === J(PIECES) && c.length === 1 && /^ارزون/.test(c[0]) && !x.some(i => /داده‌هام|شرط:/.test(i.t)), J(x)]; };
  /* D31-1 (oD1* p3): «نامعلوم‌ها: …» زیرِ ردهٔ نامعلوم، با شمارنده‌های خودش — هرگز «داده» */
  K.U_D31_1_unk = async () => { const x = await run(OD1_P3, []);
    return [!x.none && !x.some(i => i.k === 'd') && x.filter(i => i.k === 'usub').length === 2 && /^یکی اینکه ۰٫۳ گرم/.test(x[0].t) && /^اون یکی سخت‌تره/.test(x[1].t) && /\(دریفت\)$/.test(x[1].t), J(x)]; };
  /* D31-1 (arD2 p7): بندی که 🎯 ِ ثبت‌شدهٔ همین گفت‌وگوست «داده» نمی‌شود (C170) */
  K.U_D31_1_fcast = async () => { const x = await p.evaluate(() => { const ST = APP.STORY; if (!ST.untold31) return { none: true };
      const id = 'fc_t31'; APP.S.put({ id, type: 'fcast', q: 'برقِ چراغ‌ها ماهی زیرِ ۵۰ هزار تومن درمیاد', p: 50, due: '', dim: 's_decision', src: { chat: 'achat_t31f', quote: 'x' }, by: 'chat' });
      const ut = 'دو تا پیش‌بینی هم بنویسم: یک، حصار تا آخرِ آبان تموم میشه — هفتاد درصد مطمئنم. دو، برقِ چراغ‌ها ماهی زیرِ ۵۰ هزار تومن درمیاد — پنجاه‌پنجاه.';
      const um = { role: 'user', text: ut, at: '2026-01-01T10:00:00.000Z' }, s = { id: 'achat_t31f', msgs: [um], coach: { stmt: 'حصار و چراغ' } }, I = [];
      ST.untold31(s, um, ut, [], [], I, '', s.coach);
      const s2 = { id: 'achat_other', msgs: [um], coach: { stmt: 'حصار و چراغ' } }, I2 = []; ST.untold31(s2, um, ut, [], [], I2, '', s2.coach);
      APP.S.del && APP.S.del(id); return { mine: I.map(x => x.t), other: I2.map(x => x.t) }; });
    /* هم‌شکلِ منفی: همان جمله در گفت‌وگویی که این 🎯 را ثبت نکرده همان رفتارِ پیشین را دارد (صفحه پیش‌بینی را از گفت‌وگوی دیگر حدس نمی‌زند) */
    return [!x.none && !x.mine.some(t => /برقِ چراغ‌ها/.test(t)) && x.other.some(t => /برقِ چراغ‌ها/.test(t)), J(x)]; };
  /* هم‌شکل‌های منفی (C210): «داده‌هام رو بعداً می‌گم» هیچ؛ جملهٔ دادهٔ بی‌برچسبی که هیچ بندش ننشسته همان یک سطرِ کل (C149/D28-17) */
  K.U_D31_1_neg = async () => { const a = await run('داده‌هام رو بعداً می‌گم.', []), b2 = await run('هزینهٔ جمع کردنِ موکتِ قدیمی هم ۵۰۰ هزار تومنه.', []),
      c = await run('دیوار ۳ متره و هر قفسه ۶۰ سانت پهنا داره.', []);
    return [!a.none && a.length === 0 && b2.length === 1 && b2[0].k === 'd' && /۵۰۰ هزار تومنه/.test(b2[0].t) && c.length === 1 && /دیوار ۳ متره و هر قفسه ۶۰ سانت/.test(c[0].t), J([a, b2, c])]; };

  /* ---------- B25·D24 (pwB3 p2): جمله‌ای که بندهایش «حساب» و «نتیجه» شد، دوباره کامل «داده» نمی‌شود ---------- */
  K.U_B25_D24_pwB3 = async () => { const x = await run('خب، طول دو برابرِ عرضه، پس ۳ × عرض = ۱۸، یعنی عرض = ۶ سانت و طول = ۱۲ سانت.', [['calc', 'پس ۳ × عرض = ۱۸'], ['res', 'عرض = ۶ سانت و طول = ۱۲ سانت']]);
    return [!x.none && x.length === 0, J(x)]; };
  /* B25·D24 (aB3): تکه‌های ویرگولی نشسته‌اند ⇒ کلِ جمله نه؛ بندِ پوشش‌نیافته‌اش تنها می‌آید */
  K.U_B25_D24_aB3 = async () => { const x = await run('خرج‌مون هر سال حدود ۳۰ درصد زیاد میشه، ولی حقوقم هر سال فقط حدود ۲۰ درصد.', [['d', 'خرج‌مون هر سال حدود ۳۰ درصد زیاد میشه']]);
    return [!x.none && x.length === 1 && x[0].k === 'd' && /^ولی حقوقم هر سال فقط حدود ۲۰ درصد$/.test(x[0].t), J(x)]; };
  /* B25·D24 (aB3، مسیرِ گزارشِ مدل): بندِ استنتاجِ خودش «پس سالی حدود ۳۰ میلیون» داده نیست — حسابِ اوست; هم‌شکلِ منفی: «سال قبلش ۲۵ میلیون» داده می‌ماند */
  K.U_B25_D24_inf = async () => { const x = await p.evaluate(() => { const ST = APP.STORY; return [ST.dataKind29('دفترچه‌م رو نگاه کردم: پارسال حدود ۴۰ میلیون خرج دندون و دکتر داشتیم، سال قبلش ۲۵ میلیون، پس سالی حدود ۳۰ میلیون.', 'پس سالی حدود ۳۰ میلیون', []),
      ST.dataKind29('دفترچه‌م رو نگاه کردم: پارسال حدود ۴۰ میلیون خرج دندون و دکتر داشتیم، سال قبلش ۲۵ میلیون، پس سالی حدود ۳۰ میلیون.', 'سال قبلش ۲۵ میلیون', [])]; });
    return [x[0] === 'calc' && x[1] === 'd', J(x)]; };

  /* ---------- B31·D40: جوابِ او به پرسشِ صفحه/مربی «داده» نیست ---------- */
  const DAYASK = ['sys', '📅 از حرفِ خودت: «آزمونِ ارتقای شغلیم ۱۵ آذره و بخشِ اکسلش برام سخته» — … — در «امروز» بیاید؛ درست است؟'];
  K.U_B31_D40_conf = async () => { const x = await run('آره، فردا و پس‌فردا. ۱۵ آذر هم درسته. بیشتر تو تابع‌های جست‌وجو مثلِ VLOOKUP گیر می‌کنم.', [], [['ai', 'کدام بخش؟'], DAYASK]);
    const ok1 = await p.evaluate(() => { const S = APP.STORY; if (!S.ansClause31) return null; const um = { role: 'user', text: 'x' }, s = { msgs: [{ role: 'sys', text: 'درست است؟' }, um] }; return [S.ansClause31(s, um, '۱۵ آذر هم درسته'), S.ansClause31(s, um, 'آزمون هم: وسطِ ماهِ دیگه یعنی حدودِ ۱۵ دی'), S.ansClause31(s, um, '۶۵ درصد.'), S.ansClause31(s, um, 'اون ۶۰ درصدی و ۹۰ درصدی یکی‌ان، همون ۲۳ کارتن: شد.')]; });
    return [!x.none && x.length === 0 && J(ok1) === J([true, true, true, true]), J([x, ok1])]; };
  K.U_B31_D40_bare = async () => { const x = await run('نه، هنوز آزمون رو نگرفتم. ۶۵ درصد. میانگینِ ۱۳ رو هم الان ۸۰ درصد مطمئنم، نه ۷۰.', [], [['sys', '🎯 «بچه‌ها از آزمونِ کوتاه استقبال می‌کنن» — چند درصد مطمئنی؟']]);
    return [!x.none && !x.some(i => /^۶۵ درصد/.test(i.t)), J(x)]; };
  K.U_B31_D40_settle = async () => { const x = await run('اون ۶۰ درصدی و ۹۰ درصدی یکی‌ان، همون ۲۳ کارتن: شد. کاشی: شد. ۲۲ کارتن: نشد.', [], [['ai', '… کدام پیش‌بینی را می‌گویی، و هر کدام شد یا نشد؟']]);
    return [!x.none && x.length === 0, J(x)]; };
  /* هم‌شکل‌های منفی (C136): دادهٔ نام‌دار پس از پرسش داده می‌ماند؛ بی پرسشِ پیشین «۶۵ درصد.» هم جواب شمرده نمی‌شود (هیچ دستی در رفتارِ پیشین) */
  K.U_B31_D40_neg = async () => { const a = await run('حقوقم ماهی ۱۸ میلیون تومنه.', [], [DAYASK]), b2 = await run('۶۵ درصدِ بچه‌ها قبول شدن.', [], [DAYASK]),
      c = await p.evaluate(() => { const S = APP.STORY; const um = { role: 'user', text: 'x' }; return S.ansClause31 ? S.ansClause31({ msgs: [{ role: 'ai', text: 'خوب است.' }, um] }, um, '۶۵ درصد.') : null; });
    return [a.length === 1 && a[0].k === 'd' && b2.length === 1 && b2[0].k === 'd' && c === false, J([a, b2, c])]; };

  const only = process.env.ONLY;
  for (const k of Object.keys(K)) { if (only && k.indexOf(only) !== 0) continue; info.n++;
    let r; try { r = await K[k](); } catch (e) { r = [false, 'EXC ' + e.message]; }
    if (r[0]) info.ok++; console.log((r[0] ? 'PASS ' : 'FAIL ') + k + (r[0] ? '' : ' — ' + String(r[1]).slice(0, 900))); }
  await b.close();
  if (errors.length) console.log(errors.join('\n'));
  console.log(info.ok === info.n && !errors.length ? 'NO ERRORS (' + info.ok + '/' + info.n + ')' : 'ERRORS ' + (info.n - info.ok) + '/' + info.n);
  process.exit(info.ok === info.n && !errors.length ? 0 : 1);
})();
