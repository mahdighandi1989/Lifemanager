// تورِ پولیا (دستهٔ ۱، دورِ ۳۲ — fixer «dates32»، §10.2): پیش‌بینیِ عددی از گزارشِ مدل (coach_state.fcast [{text, p}]) — صفحه فقط می‌سنجد (متن عیناً در پیامِ او، عدد همان
//  درصدِ خودش) و ثبت می‌کند؛ گزارشِ ناسازگار کنار می‌رود و خوانندهٔ پیشینِ صفحه سرِ جایش می‌ماند. شناسه‌های بازشده با قرنطینهٔ دورِ ۳۱ (F1، F4، F14، F9، F18):
//  A31-7 (s01 p55 «الان ۸۰٪» ⇒ موعدِ امروز)، A31-9 (s01 p59 دو درصد ⇒ یک 🎯)، D31-20/C31-39 (tD4 p38 «۷۰ درصد … بارون … ۳۰ درصد برف»)، A30-14 (s05 p21 دادهٔ درونِ 🎯)،
//  B31·D32 (oB1 p37 «هر دو رو ۷۰ درصد»). جمله‌ها همان جمله‌های دونده‌هاست؛ جوابِ مدل این‌جا ساختگی است (گزارشی که قرارداد می‌خواهد) — داوریِ واقعی تورِ زندهٔ بعد است.
//  ساعت از «امروزِ» اجرای آزمون؛ هیچ تاریخِ ثابت. LLA_FILE = ساختِ دیگر.
const { chromium } = require('./lla_boot.js');
const path = require('path'), fs = require('fs');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const T0 = (() => { const d = new Date(); d.setUTCHours(6, 30, 0, 0); return d.getTime(); })();

(async () => {
  const b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = []; let ctx = null, p = null;
  const chk = (c, m) => { if (!c) errors.push(m); };
  const J = (x) => JSON.stringify(x).slice(0, 900);
  const open = async () => { if (ctx) await ctx.close().catch(() => { }); ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tehran' }); p = await ctx.newPage();
    p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('dialog', d => { d.dismiss(); }); await p.route('**/fonts.googleapis.com/**', r => r.abort());
    await p.clock.install({ time: new Date(T0) }); await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(150); await p.evaluate(HELPERS); };
  /* یک پیام با گزارشِ fcast ِ داده‌شده ⇒ 🎯 های گفت‌وگو و سطرهای صفحه */
  const say = async (t, fc, extra, q31) => { await open(); return p.evaluate(async (A) => { (A.q31 || []).forEach(k => { APP.Q31[k] = true; }); const n0 = __sys().length; const cs = __cs(Object.assign({ said: ['pred'] }, A.extra || {})); if (A.fc) cs.fcast = A.fc;
    await __say(A.t, 'خب.', [cs]); const C = (__cur().coach || {}); return { l: __sys().slice(n0), preds: (C.preds || []).map(y => ({ text: y.text, p: y.p, due: y.due || y.duePend || '', by: y.by })), fc: APP.S.all('fcast').filter(f => !f.sample).map(f => ({ q: f.q, p: f.p, due: f.due || '' })), td: APP.today() }; }, { t, fc, extra, q31 }); };
  try {
    await open(); const px = await p.evaluate(() => String(APP.ASSIST && APP.ASSIST.COACH_STATE_X || (window.AS && AS.COACH_STATE_X) || ''));
    // قرارداد در پرامپت (همان سطرِ «گزارشِ وضع»)
    const hasC = await p.evaluate(() => { try { return /fcast \[\{\\?"text\\?"/.test(String((APP.AS || APP.ASSIST || {}).COACH_STATE_X || '')) || [...document.scripts].some(s => /fcast \[\{/.test(s.textContent)); } catch (e) { return false; } });
    chk(hasC || /fcast \[\{/.test(px), 'contract: the coach prompt names coach_state.fcast');

    // D31-20 / C31-39 — tD4 p38: دو پیامد در یک جمله، هر کدام با درصدِ خودش ⇒ دو 🎯
    let r = await say('۷۰ درصد جمعه بارون میاد و ۳۰ درصد برف.', [{ text: 'جمعه بارون میاد', p: 70 }, { text: 'برف', p: 30 }]);
    chk(r.preds.some(y => y.text === 'جمعه بارون میاد' && y.p === 70) && r.preds.some(y => y.text === 'برف' && y.p === 30) && r.preds.length === 2, 'D31-20 tD4 p38: two 🎯 from the verified report :: ' + J(r));
    // A31-9 — s01 p59: دو درصد بی «که» ⇒ دو 🎯 (نه یک 🎯 ِ دوجمله‌ای)
    r = await say('آخرِ قرارداد ودیعه رو کامل پس میدن، ۹۰ درصد؛ ۴۰ درصد هم وامِ ماشین رو زودتر تسویه می‌کنم.', [{ text: 'آخرِ قرارداد ودیعه رو کامل پس میدن', p: 90 }, { text: 'وامِ ماشین رو زودتر تسویه می‌کنم', p: 40 }]);
    chk(r.preds.length === 2 && r.preds.some(y => /^آخرِ قرارداد ودیعه رو کامل پس میدن$/.test(y.text) && y.p === 90) && r.preds.some(y => /^وامِ ماشین/.test(y.text) && y.p === 40), 'A31-9 s01 p59: two 🎯 :: ' + J(r));
    // A31-7 — s01 p55: «الان» جزوِ پیامد نیست ⇒ موعدِ امروز نمی‌گیرد
    r = await say('الان ۸۰ درصد مطمئنم که صاحبخونه سرِ امضا میاد.', [{ text: 'صاحبخونه سرِ امضا میاد', p: 80 }]);
    chk(r.preds.length === 1 && r.preds[0].p === 80 && r.preds[0].due !== r.td && !r.fc.some(f => f.due === r.td), 'A31-7 s01 p55: no due «today» :: ' + J(r));
    // A30-14 — s05 p21: دادهٔ «دوره ۲۰٪ تخفیف داره» جزوِ 🎯 نیست
    r = await say('دوره ۲۰٪ تخفیف داره و فکر کنم ۶۰ درصد تا آخرِ ماه ظرفیتِ گروهیش پر میشه.', [{ text: 'تا آخرِ ماه ظرفیتِ گروهیش پر میشه', p: 60 }]);
    chk(r.preds.length === 1 && r.preds[0].text === 'تا آخرِ ماه ظرفیتِ گروهیش پر میشه' && r.preds[0].p === 60, 'A30-14 s05 p21 :: ' + J(r));
    // B31·D32 — oB1 p37: «هر دو رو ۷۰ درصد» ⇒ هر پیامد با ۷۰
    r = await say('بیداری ۶ روز از ۷ و شامِ سبک ۵ شب از ۷ — هر دو رو ۷۰ درصد مطمئنم.', [{ text: 'بیداری ۶ روز از ۷', p: 70 }, { text: 'شامِ سبک ۵ شب از ۷', p: 70 }]);
    chk(r.preds.length === 2 && r.preds.every(y => y.p === 70), 'B31·D32 oB1 p37 :: ' + J(r));

    // سنجش: گزارشِ ناسازگار کنار می‌رود (هم‌شکل‌ها — هیچ 🎯 با متنِ ساختگی یا عددِ ساختگی)
    r = await say('۷۰ درصد جمعه بارون میاد.', [{ text: 'جمعه برف میاد', p: 70 }]);
    chk(!r.preds.some(y => /برف/.test(y.text)), 'verify: text not in her message ⇒ not booked :: ' + J(r));
    r = await say('۷۰ درصد جمعه بارون میاد.', [{ text: 'جمعه بارون میاد', p: 90 }]);
    chk(!r.preds.some(y => y.p === 90), 'verify: a percent she did not say ⇒ not booked :: ' + J(r));
    r = await say('۷۰ درصد جمعه بارون میاد و ۳۰ درصد برف.', [{ text: 'بارون', p: 30 }]);
    chk(!r.preds.some(y => y.text === 'بارون' && y.p === 30), 'verify: a one-word outcome must sit next to its own percent :: ' + J(r));
    r = await say('چرا ۷۰ درصد گفتم جمعه بارون میاد؟', [{ text: 'گفتم جمعه بارون میاد', p: 70 }]);
    chk(!r.preds.length, 'verify: a question is no forecast :: ' + J(r));
    // بی گزارشِ مدل: دورِ ۳۳ (fcast33، §10.2) — خوانندهٔ پیشینِ صفحه قرنطینه است (APP.Q31.FC33_READ): خاموش ⇒ هیچ 🎯؛ روشن ⇒ همان کارِ پیش (یک 🎯 برای جملهٔ ساده) — دوسویه
    r = await say('۸۰ درصد مطمئنم فردا داروخونه بازه.', null, { said: [] });
    chk(!r.preds.length, 'FC33_READ off: no model report ⇒ no 🎯 from the page reader :: ' + J(r));
    r = await say('۸۰ درصد مطمئنم فردا داروخونه بازه.', null, { said: [] }, ['FC33_READ']);
    chk(r.preds.length === 1 && r.preds[0].p === 80, 'two-sided FC33_READ on: the page reader still books the simple case :: ' + J(r));
    // C31-41 / D31-28 / D31-27 — داوری از گزارشِ مدل: پرامپت شناسهٔ 🎯 ِ باز را دارد؛ fcast_verdict با نقلِ عینی ⇒ داوری با سطرِ خودش؛ نقلِ ساختگی ⇒ هیچ
    const settle = async (q, quote, res) => { await open(); return p.evaluate(async (A) => { await __say('۷۰ درصد فردا بارون میاد.', 'خب.', [Object.assign(__cs({ said: ['pred'] }), { fcast: [{ text: 'فردا بارون میاد', p: 70 }] })]);
      const f = APP.S.all('fcast').filter(x => !x.sample)[0]; let prompt = ''; const ca = APP.callAI; APP.callAI = async (sys, user, opts) => { prompt = String(user || ''); return ca(sys, user, opts); };
      const n0 = __sys().length; await __say(A.q, 'باشه.', [__cs({}), { do: 'fcast_verdict', id: f ? f.id : '', res: A.res, quote: A.quote }]); APP.callAI = ca;
      const g = APP.S.get(f.id); return { id: f && f.id, inPrompt: !!(f && prompt.indexOf(f.id) >= 0 && /پیش‌بینی‌های بازِ این گفت‌وگو/.test(prompt)), out: (g && g.outcome) || '', l: __sys().slice(n0) }; }, { q, quote, res }); };
    r = await settle('بارون نه.', 'بارون نه', 'نشد');
    chk(r.inPrompt && r.out === 'نشد' && r.l.some(x => /⇐ نشد/.test(x)), 'C31-41 pwC2 p44: the model settles the open 🎯 with her quote :: ' + J(r));
    r = await settle('بارون نه.', 'بارون نیومد', 'نشد');
    chk(!r.out, 'verify: a quote not in her message settles nothing :: ' + J(r));
  } catch (e) { errors.push('exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
  if (ctx) await ctx.close().catch(() => { }); await b.close();
  if (errors.length) { console.log('FAIL test_tour1_r32_fcast (' + errors.length + ')\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r32_fcast');
})();
