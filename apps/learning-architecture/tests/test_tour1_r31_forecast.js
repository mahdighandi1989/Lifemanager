// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «forecast»: خانوادهٔ F4؛ DECISIONS_R31 + C208 (a)–(f) برای پرسش‌گرهای 🎯) — قرمزِ نخست با جمله‌های خودِ دونده‌های
// هر چهار گروه (fixtures/r31_tour)، هر مثبت با بدلِ منفیِ خودش (C136). روی ساختِ BASE31 (پس از ادغامِ harness/oracle/prior/arith) قرمز.
//  ساعتِ صفحه روی «دوشنبهٔ بعد از امروزِ خودِ اجرا، ۹ صبح» ثابت است؛ هیچ تاریخِ تقویمی در انتظارها نیست.  LLA_FILE = ساختِ دیگر؛ ONLY=<نامِ بخش‌ها با ویرگول>.
//  نوبتِ {u, ai}: پیامِ او با جوابِ مربیِ همان نوبت (برای پرسشِ خودِ مربی، B31·D18).
const { chromium } = require('./lla_boot.js');
const path = require('path');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const D0 = (() => { const d = new Date(); d.setHours(9, 0, 0, 0); do { d.setDate(d.getDate() + 1); } while (d.getDay() !== 1); return d; })();

(async () => {
  const b = await chromium.launch(); const errors = []; const info = { n: 0, ok: 0 };
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  p.on('pageerror', e => errors.push('pageerror: ' + e.message));
  p.on('dialog', d => { d.dismiss(); });
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  await p.clock.install({ time: D0 });
  await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(250);
  await p.evaluate(() => {
    APP.S.loaded = true; window.__q = []; window.__noNav = true;
    APP.HOST = { report: async () => ({ id: 'sh1', number: 1 }), sheets: async () => [], sheet: async () => null, note: async () => ({ ok: true }), remind: async () => ({ ok: true }), unremind: async () => ({ ok: true }), mail: async () => ({ status: 'sent' }) };
    APP.callAI = async (sys, user, opts) => { let r = __q.shift(); const t = r === undefined ? { reply: 'باشه.', status: 'related', memory: 'm', actions: [] } : r; const text = typeof t === 'string' ? t : JSON.stringify(t); return opts && opts.withMeta ? { text, files: [] } : text; };
    window.__turn = async (text, acts) => { __q.push({ reply: 'خوب.', status: 'related', memory: 'm', actions: acts || [] }); await APP.ASSIST.send(text); __q.length = 0; };
    window.__live = () => { ['achat', 'eprog', 'eprob', 'kcase', 'pr', 'card', 'deadline', 'fcast', 'prereq', 'topic', 'wchain', 'case', 'practice', 'prc', 'ex'].forEach(t => APP.S.all(t).forEach(r => APP.S.del(r.id))); localStorage.removeItem('lla.assist.cur');
      APP.go('home'); APP.ASSIST.newSession(); const pid = APP.liveCreate('مسئلهٔ آزمون', 'یه مسئلهٔ واقعی دارم که باید حلش کنم و ببینم چی میشه.', 'find', { by: 'user', sess: APP.ASSIST.cur().id }).p.id; APP.liveBindSession(pid, APP.ASSIST.cur(), { force: true }); return pid; };
    window.__st = () => { const s = APP.ASSIST.cur(); let dq = []; try { dq = (APP.dueList() || []).filter(x => x.k === 'dq').map(x => x.txt); } catch (e) { dq = ['ERR ' + e.message]; }
      return { fc: APP.S.all('fcast').filter(x => !x.sample).map(x => ({ q: x.q, p: x.p, due: x.due || '', out: x.outcome || '' })), sys: s.msgs.filter(m => m.role === 'sys').map(m => m.text), dq }; };
  });
  const run = async (turns) => { await p.evaluate(() => __live()); const out = []; for (const t of turns) { if (t && t.clock) { await p.clock.runFor(t.clock); continue; } const [x, a, r] = Array.isArray(t) ? t : (t && t.u ? [t.u, t.a || null, t.ai] : [t, null]); await p.evaluate(([x, a, r]) => { if (r) { __q.push({ reply: r, status: 'related', memory: 'm', actions: a || [] }); return APP.ASSIST.send(x).then(() => { __q.length = 0; }); } return __turn(x, a); }, [x, a, r || null]); out.push(await p.evaluate(() => __st())); } return out; };

  const J = (x) => JSON.stringify(x);
  const nz = (x) => String(x || '').replace(/[‌\s]+/g, ' ').trim();
  const newSys = (A, i) => A[i].sys.slice(i ? A[i - 1].sys.length : 0);
  const K = {};
  const ASKQ = 'پیش از خرید پیش‌بینی کن: مخزنِ ۱۰ هزار لیتری در سالِ اول چقدر پر می‌شود، و چقدر به این پیش‌بینی مطمئنی؟';

  /* ---------- B31·D18 (bp2 p12): اطمینانِ تنها در پاسخِ درخواستِ پیش‌بینیِ مربی ⇒ «اطمینانِ کدام پیامد؟» و پاسخش 🎯 — هرگز 🎯 با متنِ «هشتاد درصد مطمئنم» (B28·D15) ---------- */
  K.B31_D18 = async () => { const bad = [];
    let A = await run([{ u: 'با ۱۴۰ میلی‌متر: ۶۰ × ۰.۱۴ = ۸.۴ متر مکعب، یعنی ۸۴۰۰ لیتر. تصمیم گرفتم یه مخزن پلی‌اتیلن ۱۰ هزار لیتری بخرم که یه کم هم جای اضافه داشته باشه.', ai: ASKQ }, 'هشتاد درصد مطمئنم. راستش اولش که میلی‌متر و متر رو قاطی کردم فکر کردم دیگه سنم رفته بالا و ریاضیم ضعیفه.', 'سالِ اول حدودِ ۸ هزار لیتر پر میشه.']);
    if (A[1].fc.length || !newSys(A, 1).some(x => /^🎯 «۸۰ درصد» — اطمینانِ کدام پیامد؟/.test(x))) bad.push('ask ' + J([A[1].fc, newSys(A, 1)]));
    if (!(A[2].fc.length === 1 && A[2].fc[0].p === 80 && /۸ هزار لیتر پر میشه/.test(A[2].fc[0].q))) bad.push('answer ' + J(A[2].fc));
    /* بدل: مربی پیامد را نام برد ⇒ 🎯 ِ همان بی پرسش */
    A = await run([{ u: 'تصمیم گرفتم مخزن ۱۰ هزار لیتری بخرم.', ai: 'چقدر مطمئنی که مخزن تا آخرِ سال پر میشه؟' }, 'هشتاد درصد مطمئنم. راستش خیلی بارون نمیاد.']);
    if (!(A[1].fc.length === 1 && A[1].fc[0].p === 80 && /مخزن تا آخرِ سال پر میشه/.test(A[1].fc[0].q)) || newSys(A, 1).some(x => /کدام پیامد/.test(x))) bad.push('named ' + J([A[1].fc, newSys(A, 1)]));
    /* بدل: پیامِ بعدی پاسخ نیست ⇒ هیچ 🎯 */
    A = await run([{ u: 'تصمیم گرفتم یه مخزن ۱۰ هزار لیتری بخرم.', ai: ASKQ }, 'هشتاد درصد مطمئنم.', 'مرسی، فعلاً همین.']); if (A[2].fc.length) bad.push('noans ' + J(A[2].fc));
    /* بدل: مربی پیش‌بینی نخواست ⇒ نه 🎯، نه پرسش */
    A = await run([{ u: 'مخزن رو خریدم.', ai: 'خوب است.' }, 'هشتاد درصد مطمئنم. راستش خسته‌م.']); if (A[1].fc.length || newSys(A, 1).some(x => /کدام پیامد/.test(x))) bad.push('nocoach ' + J(newSys(A, 1)));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- A31-7 (s01 p55): «الان N٪ مطمئنم» زمانِ اطمینان است ⇒ موعدِ «امروز» نمی‌سازد + بدل‌ها (روزِ خودِ ادعا) ---------- */
  K.A31_7 = async () => { const bad = [];
    let A = await run(['الان ۸۰ درصد مطمئنم که صاحبخونه سرِ امضا میاد.']); if (!(A[0].fc.length === 1 && A[0].fc[0].due === '' && A[0].fc[0].p === 80)) bad.push('A31-7 ' + J(A[0].fc));
    A = await run(['الان ۸۰ درصد مطمئنم که صاحبخونه فردا سرِ امضا میاد.']); if (!newSys(A, 0).some(x => /^🎯 موعدِ این پیش‌بینی/.test(x))) bad.push('fardā ' + J(newSys(A, 0)));
    A = await run(['۸۰ درصد مطمئنم که همین امروز صاحبخونه سرِ امضا میاد.']); if (!(A[0].fc.length === 1 && A[0].fc[0].due)) bad.push('emruz ' + J(A[0].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- A31-9 / C30-20: درصدِ دوم پس از «،» ⇒ 🎯 ِ دوم + بدل (C148/QW30: «…، ۲۰ درصد تخفیف …» داده است) ---------- */
  K.A31_9 = async () => { const bad = [];
    let A = await run(['فکر کنم ۹۰ درصد آخرِ قرارداد ودیعه رو کامل پس میدن، ۴۰ درصد هم وامِ ماشین رو زودتر تسویه می‌کنم.']);
    if (!(A[0].fc.length === 2 && A[0].fc.some(f => nz(f.q) === nz('آخرِ قرارداد ودیعه رو کامل پس میدن') && f.p === 90) && A[0].fc.some(f => nz(f.q) === nz('وامِ ماشین رو زودتر تسویه می‌کنم') && f.p === 40))) bad.push('A31-9 ' + J(A[0].fc));
    A = await run(['فکر کنم ۹۰ درصد آخرِ قرارداد ودیعه رو کامل پس میدن، ۲۰ درصد تخفیف هم می‌گیرم.']); if (A[0].fc.length !== 1) bad.push('QW ' + J(A[0].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- C31-40 / D31-36: «شاید N٪ … زنگ بزنه»، «تقریباً مطمئنم … برمی‌گردونه» آینده‌اند + بدل (گذشته) ---------- */
  K.FUT31 = async () => { const bad = [];
    let A = await run(['شاید ۴۰٪ همکارم فردا زنگ بزنه.']); if (!(A[0].fc.length === 1 && A[0].fc[0].p === 40)) bad.push('C31-40 ' + J(A[0].fc));
    A = await run(['تقریباً مطمئنم هفتهٔ بعد بیمه پولِ اضافه رو برمی‌گردونه.']); if (!newSys(A, 0).some(x => /برمی‌گردونه» — چند درصد مطمئنی؟/.test(x))) bad.push('D31-36 ' + J(newSys(A, 0)));
    A = await run(['تقریباً مطمئنم هفتهٔ پیش بیمه پولِ اضافه رو برگردوند.']); if (A[0].fc.length || newSys(A, 0).some(x => /چند درصد مطمئنی/.test(x))) bad.push('past ' + J(newSys(A, 0)));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- C31-38 (pwC2 p32): نتیجه‌گیریِ «… پس شد» پاسخِ پرسشِ «حدودِ N حساب می‌شود؟» ِ صفحه + بدل‌ها («پس نشد»، پیامِ بی‌ربط) ---------- */
  K.C31_38 = async () => { const bad = []; const pre = ['۷۰ درصد مطمئنم حدودِ ۱۰ تا مشتری تا جمعه میان.', 'تا جمعه ۹ تا مشتری اومدن.'];
    let A = await run(pre.concat(['حدودِ ۱۰ برای من یعنی ۹ تا ۱۱؛ پس شد.'])); if (A[2].fc[0].out !== 'شد' || newSys(A, 2).some(x => /بی‌جواب ماند — چیزی داوری نشد/.test(x))) bad.push('C31-38 ' + J([A[2].fc, newSys(A, 2)]));
    A = await run(pre.concat(['برای من حدودِ ۱۰ یعنی دقیقاً ۱۰؛ پس نشد.'])); if (A[2].fc[0].out !== 'نشد') bad.push('nashod ' + J(A[2].fc));
    A = await run(pre.concat(['یه سؤال دیگه دارم دربارهٔ قیمت.'])); if (A[2].fc[0].out) bad.push('unrelated ' + J(A[2].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- C31-41 (pwC2 p44) + A31-41 / B31·D46: «بارون نه.» 🎯 ِ یگانه‌ای را که نامش را دارد می‌بندد و پرسشِ موعدش هم بسته می‌شود؛ بدل‌ها (دو نامزد ⇒ «کدام؟»؛ «جمعه نه»؛ نامِ دیگر) ---------- */
  K.C31_41 = async () => { const bad = [];
    let A = await run(['فکر کنم ۷۰ درصد فردا بارون بیاد.', { clock: 86400000 }, 'بارون نه.']);
    if (A[1].fc[0].out !== 'نشد' || newSys(A, 1).some(x => /موعدِ پیش‌بینی بی‌جواب ماند/.test(x)) || A[1].dq.some(x => /بارون/.test(x))) bad.push('C31-41 ' + J([A[1].fc, newSys(A, 1), A[1].dq]));
    A = await run(['فکر کنم ۷۰ درصد فردا بارون بیاد. ۶۰ درصد هم مطمئنم بارون تا شنبه بند میاد.', 'بارون نه.']); if (A[1].fc.some(f => f.out) || !newSys(A, 1).some(x => /^🎯 کدام پیش‌بینی؟/.test(x))) bad.push('two ' + J(newSys(A, 1)));
    A = await run(['۷۰ درصد مطمئنم جمعه امتحانِ آمارم رو قبول میشم.', 'جمعه نه.']); if (A[1].fc.some(f => f.out)) bad.push('day ' + J(A[1].fc));
    A = await run(['فکر کنم ۷۰ درصد فردا بارون بیاد.', 'ماشین نه.']); if (A[1].fc.some(f => f.out)) bad.push('noun ' + J(A[1].fc));
    A = await run(['۷۰ درصد مطمئنم فردا جلسه برگزار میشه.', 'آره، جلسه برگزار شد.']); if (A[1].fc[0].out !== 'شد' || newSys(A, 1).some(x => /موعدِ پیش‌بینی بی‌جواب ماند/.test(x))) bad.push('A31-41 ' + J(newSys(A, 1)));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- D31-24 (tD1 p23/p33) + A31-8 (s01 p56/p59): نهادِ ادعا به‌تنهایی، یا جمله‌ای با اطمینانِ تازه، گزارشِ سرانجام نیست + بدل‌ها (گزارشِ واقعی) ---------- */
  K.D31_24 = async () => { const bad = []; const P = '۸۰ درصد مطمئنم پارکت تا آخرِ آذر نصب میشه.';
    let A = await run([P, 'کارتن‌های پارکت: ۱۸ تا کارتن داشتیم، ۱۲ تا رو باز کردیم، ۶ تا می‌مونه.', 'برگردیم به پارکت. گامِ ۳ رو قبول ندارم؛ ۲۲ × ۸۵۰ هزار میشه ۱۸ میلیون و ۷۰۰ هزار تومن.']);
    if ([1, 2].some(i => newSys(A, i).some(x => /نتیجه‌اش معلوم شده|پرسشِ داوری بی‌جواب/.test(x)))) bad.push('D31-24 ' + J([newSys(A, 1), newSys(A, 2)]));
    A = await run([P, 'پارکت نصب شد.']); if (A[1].fc[0].out !== 'شد') bad.push('real ' + J(A[1].fc));
    A = await run([P, 'نصب تموم شد.']); if (!(A[1].fc[0].out === 'شد' || newSys(A, 1).some(x => /نتیجه‌اش معلوم شده/.test(x)))) bad.push('verb ' + J(newSys(A, 1)));
    A = await run(['۸۰ درصد مطمئنم که صاحبخونه سرِ امضا میاد.', 'فکر کنم الان صاحبخونه داره متنِ قرارداد رو می‌خونه، شاید ۷۰ درصد.', 'پنجشنبه. فکر کنم ۹۰ درصد آخرِ قرارداد ودیعه رو کامل پس میدن، ۴۰ درصد هم وامِ ماشین رو زودتر تسویه می‌کنم.']);
    if ([1, 2].some(i => newSys(A, i).some(x => /نتیجه‌اش معلوم شده|پرسشِ داوری بی‌جواب/.test(x)))) bad.push('A31-8 ' + J([newSys(A, 1), newSys(A, 2)]));
    A = await run(['۸۰ درصد مطمئنم که صاحبخونه سرِ امضا میاد.', 'صاحبخونه اومد و امضا کرد.']); if (A[1].fc[0].out !== 'شد') bad.push('A31-8 real ' + J(A[1].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- D31-20 (tD2 p16/p36): هر 🎯 ِ تازه سطرِ خبرِ خودش را دارد — بی موعد هم؛ بدل: سطرِ پرسشِ موعد/درصدِ همان 🎯 خودش خبر است (تکرار نمی‌شود) ---------- */
  K.D31_20 = async () => { const bad = [];
    let A = await run(['۸۰ درصد مطمئنم کارگرها کمتر از ۵ ساعت کار می‌کنن و ۶۰ درصد مطمئنم هیچ ظرفی نمی‌شکنه.', '۷۰ درصد مطمئنم کارتن‌ها روی هم حدودِ ۴۰ تا میشن.']);
    const L0 = newSys(A, 0), L1 = newSys(A, 1);
    if (!(L0.filter(x => /^🎯 ثبت شد/.test(x)).length === 2 && L0.some(x => /کارگرها کمتر از ۵ ساعت/.test(x) && /۸۰٪/.test(x) && /بی موعد/.test(x)) && L1.some(x => /^🎯 ثبت شد/.test(x) && /حدودِ ۴۰ تا/.test(x)))) bad.push('D31-20 ' + J([L0, L1]));
    A = await run(['۷۰ درصد مطمئنم فردا جلسه برگزار میشه.', 'تقریباً مطمئنم گاز به موقع وصل میشه.', '۶۰ درصد.']);
    if ([0, 1, 2].some(i => newSys(A, i).some(x => /^🎯 ثبت شد/.test(x)))) bad.push('dup ' + J([newSys(A, 0), newSys(A, 2)]));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- D31-28 (tD2 p39–p40): «اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد.» همان 🎯 ِ داوری‌شده را برمی‌گرداند و «… همون درسته، شد» دوباره؛ بدل: 🎯 ِ بازِ دیگر دست نمی‌خورد ---------- */
  K.D31_28 = async () => { const A = await run(['احتمالش ۷۰ درصده که باربری قیمت رو بالای ۸ میلیون بده.', 'باربری زنگ زد: قیمت رو ۹ میلیون داد.', '۷۰ درصد مطمئنم کارتن‌ها روی هم حدودِ ۴۰ تا میشن.', 'اون داوریِ پیش‌بینیِ باربری رو قبول ندارم؛ نشد.', 'نه ببخشید، اشتباه کردم؛ همون درسته، شد.']);
    const b = (i) => A[i].fc.filter(f => /باربری/.test(f.q))[0], k = (i) => A[i].fc.filter(f => /کارتن‌ها/.test(f.q))[0];
    return [b(1).out === 'شد' && b(3).out === 'نشد' && !k(3).out && newSys(A, 3).some(x => /^↩ داوریِ 🎯 «باربری/.test(x)) && b(4).out === 'شد' && !k(4).out, J([A[3].fc, newSys(A, 3), A[4].fc])]; };

  /* ---------- A30-14 (s05 p21، aA4 p8): متنِ 🎯 بی بندِ داده، دلیل و شرط + بدل (C168: «فکر کنم ۷۰ درصد نصب …» دست نمی‌خورد) ---------- */
  K.A30_14 = async () => { const bad = [];
    let A = await run(['دوره ۲۰٪ تخفیف داره و فکر کنم ۶۰ درصد تا آخرِ ماه ظرفیتِ گروهیش پر میشه. نمرهٔ آزمونِ دوره‌م هم از ۱۰ حدودِ ۶.۵ میشه، ۸۰ درصد مطمئنم.']);
    if (!A[0].fc.some(f => nz(f.q) === nz('تا آخرِ ماه ظرفیتِ گروهیش پر میشه') && f.p === 60)) bad.push('s05 ' + J(A[0].fc));
    A = await run(['واحدها را نگاه کردم: همه را به سانت نوشته‌ام و ۶ متر یعنی ۶۰۰ سانت؛ به متر هم همان درمی‌آید. فکر می‌کنم ۱۵ سانت اضافه بماند، چون ۶۰۰ منهای ۵۸۵ می‌شود ۱۵؛ نود درصد مطمئنم، مگر این‌که فروشنده کج ببُرد.']);
    if (!(A[0].fc.length === 1 && nz(A[0].fc[0].q) === nz('۱۵ سانت اضافه بماند') && A[0].fc[0].p === 90)) bad.push('aA4 ' + J(A[0].fc));
    A = await run(['فکر کنم ۷۰ درصد نصب تا عصرِ شنبه تموم میشه']); if (!(A[0].fc.length === 1 && nz(A[0].fc[0].q) === nz('نصب تا عصرِ شنبه تموم میشه'))) bad.push('C168 ' + J(A[0].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- A31-29 (s05 p18): «اون یکی پیش‌بینیم درست درنیومد» با یک 🎯 ِ باز ⇒ همان، با سطرِ خودش (هرگز بی‌صدا) ---------- */
  K.A31_29 = async () => { const A = await run(['۷۰ درصد مطمئنم مدیرم درخواستم رو تأیید می‌کنه.', '۴۰ درصد مطمئنم رضا تا آخرِ هفته جواب میده.', 'مدیرم امروز درخواستم رو تأیید کرد!', 'اون یکی پیش‌بینیم درست درنیومد.']);
    const r = A[3].fc.filter(f => /رضا/.test(f.q))[0]; return [r && r.out === 'نشد' && newSys(A, 3).some(x => /^🎯 «رضا/.test(x) && /⇐ نشد/.test(x)), J([A[3].fc, newSys(A, 3)])]; };

  /* ---------- C31-39 (pwC2 p37 ⇒ p38) + tD4 p38: «جمعه N درصد …» اطمینانِ پیامدِ همان روز (C132: موعد با یک تأیید)؛ «الان ۸۰ درصد … قبول میشم» به‌روزرسانیِ همان 🎯 (A31-7)؛
     «و ۳۰ درصد برف» ⇒ «جمعه برف میاد»؛ بدل‌ها: بی روز، «درصدِ»، «تخفیف» مقدارند ---------- */
  K.C31_39 = async () => { const bad = [];
    let A = await run(['جمعه ۶۰ درصد امتحانِ آمارم رو قبول میشم و ۴۰ درصد که نمره‌م بالای ۱۸ بشه.', 'الان ۸۰ درصد مطمئنم که امتحان رو قبول میشم.']);
    const q = (i) => A[i].fc.filter(f => /قبول میشم/.test(f.q));
    if (!(A[0].fc.length === 2 && q(0).length === 1 && q(0)[0].p === 60 && A[0].fc.some(f => /نمره‌م بالای ۱۸/.test(f.q) && f.p === 40) && newSys(A, 0).some(x => /^🎯 موعدِ این پیش‌بینی «جمعه امتحانِ آمارم/.test(x) && /جمعه/.test(x)))) bad.push('p37 ' + J([A[0].fc, newSys(A, 0)]));
    if (!(A[1].fc.length === 2 && q(1).length === 1 && q(1)[0].p === 80)) bad.push('p38 update ' + J(A[1].fc));
    A = await run(['۷۰ درصد جمعه بارون میاد و ۳۰ درصد برف.']); if (!(A[0].fc.length === 2 && A[0].fc.some(f => nz(f.q) === 'جمعه بارون میاد' && f.p === 70) && A[0].fc.some(f => nz(f.q) === 'جمعه برف میاد' && f.p === 30))) bad.push('tD4 p38 ' + J(A[0].fc));
    for (const l of ['۳۰ درصد حقوقم رو پس‌انداز می‌کنم.', 'فردا ۲۰ درصد تخفیف میدن.', 'جمعه ۷۰ درصدِ کارتن‌ها رو می‌بریم.']) { A = await run([l]); if (A[0].fc.length) bad.push('look-alike ' + l + ' ' + J(A[0].fc)); }
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- tD4 p44 (D31-20 پیامد): «داروخونه باز بود، ولی نسخه‌م آماده نبود» دو 🎯 ِ اسنادی را می‌بندد؛ بدل: نامِ همان نهاد بی صفت/فعلِ ربطی داوری نیست ---------- */
  K.COP31 = async () => { const bad = [];
    let A = await run(['۸۰ درصد مطمئنم داروخونه فردا بازه و ۵۰ درصد که نسخه‌م آماده باشه.', 'داروخونه باز بود، ولی نسخه‌م آماده نبود.']);
    if (!(A[1].fc.some(f => /داروخونه/.test(f.q) && f.out === 'شد') && A[1].fc.some(f => /نسخه‌م/.test(f.q) && f.out === 'نشد'))) bad.push('tD4 p44 ' + J(A[1].fc));
    A = await run(['۸۰ درصد مطمئنم داروخونه فردا بازه.', 'دیروز داروخونهٔ محل رو دیدم.']); if (A[1].fc[0].out) bad.push('look-alike ' + J(A[1].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* ---------- B31·D32 (oB1 p37): «X و Y — هر دو رو ۷۰ درصد مطمئنم» ⇒ دو 🎯؛ بدل: «علی و رضا فردا قبول میشن، هر دو رو …» یک پیامد است (بی «هر دو رو» در متن) ---------- */
  K.B31_D32 = async () => { const bad = [];
    let A = await run(['یه پیش‌بینی برای هفته‌ی بعد: بیداری ۶ روز از ۷ و شامِ سبک ۵ شب از ۷ — هر دو رو ۷۰ درصد مطمئنم. این دو تا پیش‌بینی جدا ثبت شد یا یکی؟']);
    if (!(A[0].fc.length === 2 && A[0].fc.some(f => nz(f.q) === nz('بیداری ۶ روز از ۷') && f.p === 70) && A[0].fc.some(f => nz(f.q) === nz('شامِ سبک ۵ شب از ۷') && f.p === 70))) bad.push('B31·D32 ' + J(A[0].fc));
    A = await run(['علی و رضا فردا قبول میشن، هر دو رو ۷۰ درصد مطمئنم.']); if (!(A[0].fc.length === 1 && nz(A[0].fc[0].q) === nz('علی و رضا فردا قبول میشن'))) bad.push('look-alike ' + J(A[0].fc));
    return [!bad.length, bad.join(' | ')]; };

  /* EXPECTED-REOPENED (decisions/RULINGS_S10_2.md, integration integrate31): the cases below test behaviour that the §10.2 integration
     QUARANTINED — its code is kept, its store path is off by a flag in APP.Q31 (docs/overhaul/REMOVAL_CANDIDATES.md). Each such case runs twice:
     flag off (the shipped state) ⇒ it must FAIL — the id is reopened and stays on the round-31 defect list; flag on ⇒ it must PASS — the kept code
     still does what the fixer proved. Remove an entry only when the id is redone through a model report. */
  const REOPEN31 = { B31_D18: [['F2c'], 'B31·D18 «مطمئنی که X؟» half'], A31_7: [['F1'], 'A31-7'], A31_9: [['F4'], 'A31-9'], FUT31: [['F3'], 'C31-40, D31-36'],
    C31_41: [['F6'], 'C31-41 single case'], D31_28: [['F10'], 'D31-28 auto part'], A30_14: [['F9'], 'A30-14'], C31_39: [['F14'], 'C31-39'], COP31: [['F17'], 'tD4 p44'], B31_D32: [['F18', 'F9'], 'B31·D32 (its trailing «هر دو رو» trim is trim31 step 4)'] };
  const q31 = (F, v) => p.evaluate(([F, v]) => { F.forEach(f => { APP.Q31[f] = v; }); }, [F, v]);
  for (const k of Object.keys(K)) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(k)) continue; info.n++;
    try { const Q = REOPEN31[k];
      if (Q) { const off = await K[k](); await q31(Q[0], true); let on = [false, '']; try { on = await K[k](); } finally { await q31(Q[0], false); }
        if (!off[0] && on[0]) { info.ok++; info.reopened = (info.reopened || 0) + 1; }
        else errors.push(k + (off[0] ? ' ⇒ quarantined (' + Q[0].join('+') + ', ' + Q[1] + ') but it still passes with the flag off' : ' ⇒ fails even with ' + Q[0].join('+') + ' on: ' + String(on[1]).slice(0, 800)));
        continue; }
      const r = await K[k](); if (r[0]) info.ok++; else errors.push(k + ' ⇒ ' + String(r[1]).slice(0, 1200)); } catch (e) { errors.push(k + ' exception: ' + String(e && e.stack || e).split('\n').slice(0, 2).join(' | ')); } }
  console.log(JSON.stringify(info));
  console.log(errors.length ? 'ERRORS(' + errors.length + '):\n' + errors.join('\n') : 'NO ERRORS');
  await b.close(); process.exit(errors.length ? 1 : 0);
})();
