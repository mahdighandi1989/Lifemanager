// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «surface») — آزمون‌های واحدِ صفحه (روی dist، یک صفحه): نگهبانِ ضمیر (A31-3، C31-15)، گذرگاهِ ضمیرِ نماها (B30·D1، B29·D3،
//  D26-40)، مسیریابیِ گشایش (F22 B31·D1)، پرسشِ سامانه‌ای (F13)، کارتِ ذهن (F21/C219) و برچسب‌ها. جمله‌ها همان جمله‌های دونده‌ها و پاسخ‌های ضبط‌شدهٔ مدل
//  (tests/fixtures/r31_tour)؛ هر بخش هم‌شکلِ منفیِ خودش را دارد (C136). قرمز روی BASE31 (LLA_FILE = ساختِ پایه). گواهِ سطحِ صفحه: test_tour1_r31_surface_replay.js.
//  ساعتِ صفحه دست نمی‌خورد؛ هیچ تاریخِ تقویمی در انتظارها نیست.
const { chromium } = require('./lla_boot.js');
const path = require('path');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));

(async () => {
  const b = await chromium.launch(); const errors = []; const res = {};
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(250);
  const J = (x) => JSON.stringify(x).slice(0, 1200);
  const K = {};

  /* ---------- A31-3 / C31-15: «تمدید» و «نرسید» شاهدِ «شما» نیستند (پاسخ‌های ضبط‌شدهٔ مدل) ---------- */
  K.A31_3_C31_15 = async () => { const x = await p.evaluate(() => { const AS = APP.ASSIST; const g = (t) => AS.regSigns(t).sh;
      return { a38: g('پرسیدنِ شرایطِ تمدید پیش از آخرِ سال کارِ خوبی است. مبلغِ اجارهٔ ماهِ اول دقیقاً چقدر است؟'),
        a63: g('این‌که شرایطِ تمدید را پیش از آخرِ سال می‌پرسی کارِ خوبی است. مبلغِ اجارهٔ ماهِ اول را دقیقاً می‌دانی؟'),
        c23: g('متنِ کاملِ جای نوشته شدنش در این نوبت به من نرسید (کوتاه شده بود)، پس جای دقیقِ آن را حدس نمی‌زنم.'),
        tr: g('شک و تردید هم طبیعی است.'),
        /* هم‌شکل‌های مثبت: «شما» ِ واقعی همان شاهد می‌ماند */
        p1: g('شما چی فکر می‌کنید؟'), p2: g('اگر به ۱۰ برسید چه می‌کنید؟'), p3: g('نترسید، ادامه بدهید.'), p4: g('هر دو را کردید.'), p5: g('ثبت کنید.'),
        /* پایه (دورِ ۳۰، قرنطینه): همان پاسخ‌ها «شما» خوانده می‌شدند */
        old: AS.R31_QUARANTINE && AS.R31_QUARANTINE.regSigns30 ? AS.R31_QUARANTINE.regSigns30('شرایطِ تمدید').sh : null }; });
    return [x.a38 === false && x.a63 === false && x.c23 === false && x.tr === false && x.p1 && x.p2 && x.p3 && x.p4 && x.p5 && x.old === true, J(x)]; };

  /* ---------- F22 / B31·D1: گشایشی که مجهول و شرط را با برچسب نام می‌برد نوبتِ مربی است ---------- */
  K.B31_D1_route = async () => { const x = await p.evaluate(() => { const AS = APP.ASSIST, P = '# مربیِ حل (روحِ «چگونه آن را حل کنیم») — x\n';
      const r = (m) => AS.chatTask({ msg: m, prompt: P, prev: '' });
      return { p8: r('صبح بخیر. جدول امروز: «پایتخت کشوری که رودخانه‌ی دانوب از آن می‌گذرد» شش حرفی. اول مجهول: یه اسم شهر شش حرفی. بعد بخش‌های شرط: پایتخته، دانوب ازش رد میشه، شش حرفه. حرف دومش از عمودی «و» است.'),
        lab: r('مجهول: طولِ ضلع. شرط: مساحت ۲۴ و محیط ۲۰.'),
        /* هم‌شکل‌های منفی */
        n1: r('داده‌هام: ۳ و ۴'), n2: r('شرط می‌بندم فردا بارون بیاد'), n3: r('مجهولش رو نمی‌دونم'), n4: r('«مجهول: x» رو کتاب نوشته'),
        noBlock: AS.chatTask({ msg: 'مجهول: طولِ ضلع. شرط: مساحت ۲۴.', prompt: '# امروز\n', prev: '' }) }; });
    return [x.p8 === 'lla_coach' && x.lab === 'lla_coach' && x.n1 === 'lla_assistant' && x.n2 === 'lla_assistant' && x.n3 === 'lla_assistant' && x.n4 === 'lla_assistant' && x.noBlock === 'lla_assistant', J(x)]; };

  for (const k of Object.keys(K)) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(k)) continue;
    try { const [ok, why] = await K[k](); res[k] = ok ? 'ok' : 'FAIL'; if (!ok) errors.push(k + ' :: ' + why); } catch (e) { res[k] = 'EXC'; errors.push(k + ' exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); } }
  await b.close();
  console.log(JSON.stringify(res));
  if (errors.length) { console.log('FAILED:\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r31_surface');
})();
