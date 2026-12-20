// تورِ پولیا (دستهٔ ۱، دورِ ۳۱ — سهمِ «dates»، DECISIONS_R31 F6 + C207 چرخهٔ عمر، C211–C213، پسرفت‌های A31-32 و B31·D39) — قرمزِ اول از جمله‌های خودِ دونده‌ها.
//  ساعتِ صفحه یخ‌زده و از «امروزِ» اجرای آزمون ساخته می‌شود (هیچ تاریخِ تقویمیِ ثابت در آزمون نیست): T0 = ساعتِ ۱۰ ِ تهرانِ امروز، و هر مورد روی هفت روزِ هفته
//  (T0 + k) اجرا می‌شود؛ هر روزِ انتظار از تقویمِ خودِ صفحه (APP.addDays/fdate) ساخته می‌شود. چرخهٔ عمر (C207): روزهای پشتِ‌سرِ‌هم با p.clock.setSystemTime.
//  هر مورد یک منفیِ هم‌شکل دارد (C136). ONLY=<نام‌ها> WD=<k‌ها>
const { chromium } = require('./lla_boot.js');
const path = require('path');
const fs = require('fs');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const T0 = (() => { const d = new Date(); d.setUTCHours(6, 30, 0, 0); return d.getTime(); })();   /* ۱۰:۰۰ ِ تهرانِ امروز */

(async () => {
  let b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = [], res = {};
  let ctx = null, p = null, K = 0;
  /* EXPECTED-REOPENED (decisions/RULINGS_S10_2.md, integration integrate31): the checks named below test behaviour that the §10.2 integration
     QUARANTINED — code kept, store path off by a flag in APP.Q31 (docs/overhaul/REMOVAL_CANDIDATES.md). Such a block runs twice: flags ON ⇒ every check
     must pass (the kept code still does what the fixer proved); flags OFF (the shipped state) ⇒ the named checks must FAIL at least once (the id is
     reopened and stays on the round-31 defect list) and every other check of the block must still pass. Remove an entry only when the id is redone
     through a model report. */
  const REOPEN31 = {
    'C211 lifecycle': [['D6'], ['C211 «فرستادم» ⇒ ردیف بسته'], 'D31-22 «فرستادم» half'],
    'F6-031 s01': [['D7'], ['F6-031: روزِ ثبت‌شده برداشته شد (پیش‌تر ثبت بود)'], 'C212 / F6-031 removal half'],
    'C213 tD4': [['D9', 'D6'], ['C213: سه نیتِ بی‌روز سه ردیفِ باز («کدام روز؟»)', 'C213/C117: «زنگ زدم» ⇒ سطرِ صفحهٔ «کدام؟» با دو تماس (نه داروخانه)؛ چیزی بسته نشد', 'C213: پاسخِ «به تعمیرکارِ کولر» فقط همان را می‌بندد'], 'C213, F6-063 (the «زنگ زدم» close needs D6 «باید … زنگ بزنم» ⇒ «زدم»)'],
    'C213 F6-042 dB3': [['D9', 'D6'], ['C213 F6-042: «زنگ زدم» ⇒ «کدام؟» با بیمه و داروخانه؛ بیمه هنوز باز'], 'C213, F6-042'],
    'C182 rel past': [['D11b'], ['C182 rel: «📜 کارِ گذشته — ماهِ پیش» و «… — هفتهٔ پیش»'], 'C182 / A31-5 / C31-27 / D31-35 label half'],
    'A31-6 s01': [['D12'], ['A31-6: «آره» ⇒ یک رکورد روی روزِ تازه، بی ثبتِ کهنه'], 'A31-6 / C203 move half'] };
  let Q31ON = [], OFF = null;
  const open = async (ms) => { if (ctx) await ctx.close().catch(() => { }); if (!b.isConnected()) b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tehran' }); p = await ctx.newPage();
    p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('dialog', d => { d.dismiss(); }); await p.route('**/fonts.googleapis.com/**', r => r.abort());
    await p.clock.install({ time: new Date(ms) }); await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(150); await p.evaluate(HELPERS); if (Q31ON.length) await p.evaluate(F => { F.forEach(f => { APP.Q31[f] = true; }); }, Q31ON); };
  const E = (fn, arg) => p.evaluate(fn, arg);
  const fresh = async (n) => { await open(T0 + (K + (n || 0)) * 864e5); };
  const day = async (n) => { await p.clock.setSystemTime(new Date(T0 + (K + n) * 864e5)); };
  const WDS = (process.env.WD ? process.env.WD.split(',').map(Number) : [0, 1, 2, 3, 4, 5, 6]);
  const X = (name, ok, x) => { if (OFF && OFF.names.indexOf(name) >= 0) { if (!ok) OFF.fail[name] = 1; return; } res[name] = (res[name] === undefined ? true : res[name]) && !!ok; if (!ok) errors.push(name + ' (k=' + K + ') :: ' + JSON.stringify(x).slice(0, 1600)); };
  const run = async (name, fn) => { const R = REOPEN31[name]; if (!R || (process.env.ONLY && !process.env.ONLY.split(',').some(o => name.indexOf(o) === 0))) return run0(name, fn);
    Q31ON = R[0]; try { await run0(name, fn); } finally { Q31ON = []; }
    OFF = { names: R[1], fail: {} }; try { await run0(name, fn); } finally { const o = OFF; OFF = null; R[1].forEach(n => { if (!o.fail[n]) { errors.push(n + ' :: quarantined (' + R[0].join('+') + ', ' + R[2] + ') but it still passes with the flag off'); res[n] = false; } }); } };
  const run0 = async (name, fn) => { if (process.env.ONLY && !process.env.ONLY.split(',').some(o => name.indexOf(o) === 0)) return; for (const k of WDS) { K = k; for (let t = 0; t < 2; t++) { try { await fn(); break; } catch (e) { const m = String(e && e.message || e).split('\n')[0]; if (t === 0 && /crashed|ERR_|closed/i.test(m)) { try { await b.close(); } catch (e2) { } b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); ctx = null; continue; } errors.push(name + ' k=' + k + ' exception: ' + m); res[name] = false; break; } } } };
  const Y = (d) => +String(d).slice(0, 4);

  /* ---------- A31-32 (A s07 p11، F6-115، پسرفت؛ C93/C116/C147): «اندازه‌گیریِ بعدی ⟨روز و ماهِ گذشته⟩ه.» و مدل plan.when = همان روزِ گذشته ⇒ «این روز … گذشته — کدام روز؟»؛ هرگز سالِ بعد ---------- */
  await run('A31-32 s07', async () => { await fresh(0);
    const r = await E(async () => { const o = { past: __D(-33) }; o.dm = __dm(o.past); const t = '۱۶ − ۱۵ = ۱. اندازه‌گیریِ بعدی ' + o.dm + 'ه.';
      const n0 = __sys().length; await __say(t, 'درست است. اندازه‌گیریِ بعدی را برای چه روزی می‌گذاری؟', [__cs({ said: ['d', 'plan'], plan: { text: 'اندازه‌گیریِ بعدی ' + o.dm + 'ه', when: o.past } })]);
      o.l = __sys().slice(n0); o.pend = __pend(); o.pl = __pl(); o.y = +APP.today().slice(0, 4); return o; });
    X('A31-32: پرسشِ «… گذشته — کدام روز؟» (C93)', r.pend.some(x => x.free && x.past === r.past) && r.l.some(x => /گذشته — کدام روز؟/.test(x)), r);
    X('A31-32: هیچ پرسش/برنامه‌ای با سالِ بعد', !r.pend.some(x => !x.free && x.date > r.past && Y(x.date) > r.y && x.date.slice(5) === r.past.slice(5)) && !r.pl.some(q => /^\d{4}/.test(q.when) && q.when.slice(5) === r.past.slice(5)), r); });
  /* منفیِ A31-32 (C136؛ بانکِ R26 U50 «اولیش ۱ اردیبهشت»): مدل همان روز را با سالِ بعد گزارش کرد و رخدادِ آینده نزدیک‌تر نیست ⇒ همان یک پرسشِ «… سالِ بعد — درست است؟» می‌ماند */
  await run('A31-32 neg U50', async () => { await fresh(0);
    const r = await E(async () => { const o = { past: __D(-170) }; o.dm = __dm(o.past); const I = APP.PR.whenInfo(o.dm); o.next = I && I.date; const t = 'کلاسِ پیشرفته دو دوره داره، اولیش ' + o.dm + '.';
      await __say(t, 'خب.', [__cs({ said: ['plan'], plan: { text: 'اولیش ' + o.dm, when: o.next } })]); o.pend = __pend(); return o; });
    X('A31-32 neg: یک پرسش با روزِ سالِ بعد (از گزارشِ مدل)، بی پرسشِ «گذشته»', r.pend.filter(x => x.date === r.next && !x.free).length === 1 && !r.pend.some(x => x.free && x.past), r); });

  /* ---------- B31·D39 (B dB3 c15، F6-044، پسرفت از d540ae09): ✏️ ِ «پس‌فردا ⇐ ⟨روزِ هفته⟩» فقط بیمه را می‌پرسد؛ «فردا بانک» ِ دست‌نخورده (انجام‌شده) دوباره پرسیده نمی‌شود ---------- */
  await run('B31·D39 dB3', async () => { await fresh(0);
    const r = await E(async () => { const o = { d1: __D(1), d2: __D(2), d4: __D(4) }; const W4 = __wn(o.d4);
      const t = 'سلام. آزمونِ ارتقای شغلیم نزدیکه و بخشِ اکسلش برام سخته. اینم بگم: فردا بانک. پس‌فردا هم باید به بیمه زنگ بزنم که بیمه‌ی ماشین رو تمدید کنه.';
      await __say(t); o.p0 = __pend(); await __say('آره، فردا و پس‌فردا.'); o.dl0 = __dlAll(); o.pl0 = __pl(); return o; });
    await day(1); await E(async () => { await __say('بانک هم امروز رفتم.'); });
    await day(2);
    const r2 = await E(async (o) => { const W4 = __wn(o.d4); const m = __um(0); const nt = m.text.replace('پس‌فردا هم باید', W4 + ' هم باید'); const n0 = __sys().length;
      o.ok = await __edit(m, nt); o.l = __sys().slice(n0); o.pend = __pend(); o.bankDone = __done(/بانک/); return o; }, r);
    X('B31·D39: ✏️ بانک را دوباره نپرسید', !r2.pend.some(x => /بانک/.test(x.what)) && !r2.l.some(x => /«فردا بانک»/.test(x)), r2);
    X('B31·D39 neg (F6-044): بیمه با روزِ تازه پرسیده شد', r2.pend.some(x => /بیمه/.test(x.what) && x.date === r2.d4) || r2.l.some(x => /بیمه/.test(x) && /به‌جای/.test(x)), r2); });

  /* ---------- B30·D20 (B dB3 c15/c29، T38): «جلسه … افتاد سه‌شنبه‌ی هفته‌ی بعد، ⟨تاریخِ ناجور⟩» ⇒ «کدام یکی؟» با هر دو؛ هم‌خوان ⇒ همان یک روز ---------- */
  await run('B30·D20', async () => { await fresh(0);
    const r = await E(async () => { const o = {}; o.tu = APP.PR.whenInfo('سه‌شنبه‌ی هفته‌ی بعد').date; o.th = APP.addDays(o.tu, 2);
      const n0 = __sys().length; await __say('جلسه‌ی رفعِ اشکالِ اکسل با همکارم افتاد سه‌شنبه‌ی هفته‌ی بعد، ' + __dm(o.th) + '.'); o.l = __sys().slice(n0); o.pend = __pend();
      await __say('سه‌شنبه، ' + __dm(o.tu) + '.'); o.pend2 = __pend(); o.when = __when(/جلسه/); return o; });
    X('B30·D20: یک «کدام یکی؟» با هر دو روز', r.pend.length === 1 && r.pend[0].amb && r.l.some(x => /کدام یکی؟/.test(x)), r);
    X('B30·D20: پاسخِ «سه‌شنبه، …» همان سه‌شنبه را می‌گذارد', (r.when === r.tu || (r.pend2[0] && r.pend2[0].date === r.tu && !r.pend2[0].amb)) && !r.pend2.some(x => x.amb), r); });
  await run('B30·D20 neg', async () => { await fresh(0);
    const r = await E(async () => { const o = {}; o.tu = APP.PR.whenInfo('سه‌شنبه‌ی هفته‌ی بعد').date;
      await __say('جلسه‌ی مرور با همکارم افتاد سه‌شنبه‌ی هفته‌ی بعد، ' + __dm(o.tu) + '.'); o.pend = __pend(); return o; });
    X('B30·D20 neg: روزِ هم‌خوان ⇒ یک پرسشِ همان روز (بی «کدام یکی؟»)', r.pend.length === 1 && !r.pend[0].amb && r.pend[0].date === r.tu, r); });

  /* ---------- C211 / C207 چرخهٔ عمر (D31-22 s32/s35/tD2/tD4، C31-48 s22، A oA1): پرسشِ بی‌جواب پس از روزش گم نمی‌شود و «قولِ بی‌تاریخ» نمی‌شود ---------- */
  await run('C211 lifecycle', async () => { await fresh(0);
    const r = await E(async () => { const o = { d2: __D(2), d1: __D(1) }; const W2 = __wn(o.d2);
      await __say('امروز خسته‌ام. فردا بانک.'); await __say('آره.'); o.bank0 = __when(/بانک/);
      const t = 'تا ' + W2 + ' باید گزارش رو برای مدیرعامل بفرستم.'; await __say(t, 'خب.', __plan('تا ' + W2 + ' باید گزارش رو برای مدیرعامل بفرستم'));
      o.p0 = __pend(); o.rows0 = __rows(); return o; });
    await day(1); const r1 = await E(async () => { await __say('امروز فقط داده‌ها رو مرتب کردم.'); return { pend: __pend(), rows: __rows(), bank: __when(/بانک/) }; });
    await day(3); const r3 = await E(async () => ({ rows: __rows() }));
    const r3b = await E(async () => { await __say('سلام، برگشتم سرِ گزارش.'); return { pend: __pend(), rows: __rows(), pl: __pl() }; });
    await day(5); const r5 = await E(async () => ({ rows: __rows(), pend: __pend() }));
    const r6 = await E(async () => { await __say('گزارش رو فرستادم.'); return { pend: __pend(), rows: __rows(), pl: __pl() }; });
    const gone = (rows) => rows.filter(x => /گزارش/.test(x) && /روزش \(.*\) گذشت — انجام شد؟ یا روزِ تازه؟/.test(x));
    X('C211 روزِ ۰: پرسیده (روزِ +۲)', r.p0.some(x => /گزارش/.test(x.what) && x.date === r.d2), r);
    X('C211 روزِ ۱: پرسش هنوز باز، بانک دست‌نخورده', r1.pend.some(x => /گزارش/.test(x.what) && x.date === r.d2) && r1.bank === r.bank0, r1);
    X('C211 روزِ ۳ (پیش از پیام): یک ردیفِ «روزش گذشت — انجام شد؟ یا روزِ تازه؟»؛ نه «قولِ بی‌تاریخ»', gone(r3.rows).length === 1 && !r3.rows.some(x => /گزارش/.test(x) && /قولِ بی‌تاریخ/.test(x)), r3);
    X('C211 روزِ ۳ (پس از پیام): همان یک ردیف، کار باز، بی ثبتِ بی‌صدا', gone(r3b.rows).length === 1 && !r3b.rows.some(x => /گزارش/.test(x) && /قولِ بی‌تاریخ/.test(x)) && !r3b.pl.some(q => /گزارش/.test(q.text) && /^\d{4}/.test(q.when)), r3b);
    X('C211 روزِ ۵: ردیف گم نشد', gone(r5.rows).length === 1, r5);
    X('C211 «فرستادم» ⇒ ردیف بسته', !gone(r6.rows).length && !r6.pend.some(x => /گزارش/.test(x.what)), r6); });
  /* منفیِ C211: پرسشی که خودش پس گرفت («نه، نمی‌فرستم») ناپدید می‌شود و پس از روزش برنمی‌گردد */
  await run('C211 neg withdrawn', async () => { await fresh(0);
    await E(async () => { const W2 = __wn(__D(2)); await __say('تا ' + W2 + ' باید گزارش رو برای مدیرعامل بفرستم.', 'خب.', __plan('تا ' + W2 + ' باید گزارش رو برای مدیرعامل بفرستم')); await __say('تاریخ نه.'); });
    await day(4); const r = await E(async () => ({ rows: __rows(), pend: __pend() }));
    X('C211 neg: پس‌گرفته ⇒ هیچ ردیفی', !r.rows.some(x => /گزارش/.test(x) && /گذشت/.test(x)) && !r.pend.some(x => /گزارش/.test(x.what)), r); });

  /* ---------- C212 / C193 (F6-031، A s01 p48 «بیمه رو بعداً.»): روزِ ثبت‌شده برداشته می‌شود و کار ردیفِ بازِ «کدام روز؟» می‌شود ---------- */
  const book = async () => E(async () => { const o = { d3: __D(3) }; await __say(__wn(o.d3) + ' به بیمه زنگ می‌زنم که بیمه‌ی ماشین رو تمدید کنه.'); await __say('آره.'); o.w0 = __when(/بیمه/); return o; });
  await run('F6-031 s01', async () => { await fresh(0); const r = await book();
    const r2 = await E(async () => { const n0 = __sys().length; await __say('بیمه رو بعداً.'); return { l: __sys().slice(n0), pend: __pend(), w: __when(/بیمه/), rows: __rows() }; });
    X('F6-031: روزِ ثبت‌شده برداشته شد (پیش‌تر ثبت بود)', r.w0 === r.d3 && r2.w !== r.d3, [r, r2]);
    X('F6-031: یک ردیفِ بازِ «کدام روز؟» برای بیمه، یک سطرِ صفحه', r2.pend.filter(x => /بیمه/.test(x.what) && x.free).length === 1 && r2.l.filter(x => /بیمه/.test(x) && /کدام روز؟/.test(x)).length === 1, r2); });
  await run('F6-031 neg same day', async () => { await fresh(0); const r = await book();
    const r2 = await E(async (o) => { await __say('بیمه رو بعداً زنگ می‌زنم، همون ' + __wn(o.d3) + '.'); return { pend: __pend(), w: __when(/بیمه/) }; }, r);
    X('F6-031 neg: «… بعداً زنگ می‌زنم، همون ⟨روز⟩» روز را نگه می‌دارد', r2.w === r.d3 && !r2.pend.some(x => /بیمه/.test(x.what) && x.free), r2); });
  await run('F6-031 neg no act', async () => { await fresh(0); const r = await book();
    const r2 = await E(async () => { await __say('بعداً بهت می‌گم.'); return { pend: __pend(), w: __when(/بیمه/) }; });
    X('F6-031 neg: «بعداً بهت می‌گم» چیزی را عوض نمی‌کند', r2.w === r.d3 && !r2.pend.length, r2); });

  /* ---------- C212 / C194 (F6-050، B dB3 c25): «کلاسِ … دو دوره داره، اولیش ⟨روز⟩» ِ کلاسِ خودش ⇒ پرسیده؛ منفی (C19، D31-14): کلاسِ داداش/نوه ⇒ نه ---------- */
  await run('F6-050 dB3', async () => { await fresh(0);
    const r = await E(async () => { const o = { d: __D(150) }; await __say('سلام. ' + __dm(__D(-2)) + ' رفتم بانک و قسطِ وام رو دادم. کلاسِ پیشرفته‌ی اکسل دو دوره داره، اولیش ' + __dm(o.d) + '.'); o.pend = __pend();
      o.n1 = APP.PR.herDates('کلاسِ داداشم دو دوره داره، اولیش ' + __dm(o.d) + '.', null).length; o.n2 = APP.PR.herDates('کلاسِ خیاطیِ نوه‌م سه جلسه‌ست، اولیش ' + __dm(o.d) + '.', null).length; return o; });
    X('F6-050: کلاسِ خودش ⇒ یک پرسشِ همان روز', r.pend.filter(x => /اکسل|اولیش/.test(x.what) && x.date === r.d && !x.free).length === 1, r);
    X('F6-050 neg (C19، D31-14): کلاسِ داداش/نوه ⇒ هیچ پرسشی', r.n1 === 0 && r.n2 === 0, r); });

  /* ---------- C213 (F6-063 D tD4 p6/p12/p13؛ F6-042 B dB3 p7/p8): نیتِ بی‌روزِ خودش ردیف است؛ «زنگ زدم» با دو تماسِ باز ⇒ سطرِ صفحهٔ «کدام؟» ---------- */
  await run('C213 tD4', async () => { await fresh(0);
    const r = await E(async () => { const o = {}; await __say('یه روز باید برم داروخونه نسخه‌م رو تمدید کنم.'); o.l0 = __sys().slice(-1);
      await __say('یه روز هم باید به تعمیرکارِ کولر زنگ بزنم.'); await __say('یه روز هم باید به مدرسهٔ نوه‌م زنگ بزنم.'); o.p = __pend();
      const n0 = __sys().length; await __say('زنگ زدم.'); o.l = __sys().slice(n0); o.p2 = __pend(); await __say('به تعمیرکارِ کولر.'); o.p3 = __pend(); return o; });
    X('C213: سه نیتِ بی‌روز سه ردیفِ باز («کدام روز؟»)', r.p.filter(x => x.free).length === 3 && /کدام روز؟/.test(r.l0[0] || ''), r);
    X('C213/C117: «زنگ زدم» ⇒ سطرِ صفحهٔ «کدام؟» با دو تماس (نه داروخانه)؛ چیزی بسته نشد', r.l.some(x => /کدام؟/.test(x) && /کولر/.test(x) && /نوه/.test(x) && !/داروخونه/.test(x)) && r.p2.length === 3, r);
    X('C213: پاسخِ «به تعمیرکارِ کولر» فقط همان را می‌بندد', !r.p3.some(x => /کولر/.test(x.what)) && r.p3.some(x => /نوه/.test(x.what)) && r.p3.some(x => /داروخونه/.test(x.what)), r); });
  await run('C213 F6-042 dB3', async () => { await fresh(0);
    const r = await E(async () => { const o = { d2: __D(2) }; await __say('پس‌فردا هم باید به بیمه زنگ بزنم که بیمه‌ی ماشین رو تمدید کنه.'); await __say('آره.');
      await __say('امروز خسته‌ام. باید به داروخونه هم زنگ بزنم که نسخه‌ی مامانم رو تمدید کنه.'); const n0 = __sys().length; await __say('زنگ زدم.'); o.l = __sys().slice(n0); o.ins = __when(/بیمه/); return o; });
    X('C213 F6-042: «زنگ زدم» ⇒ «کدام؟» با بیمه و داروخانه؛ بیمه هنوز باز', r.l.some(x => /کدام؟/.test(x) && /بیمه/.test(x) && /داروخونه/.test(x)) && r.ins === r.d2, r); });
  await run('C213 neg', async () => { await fresh(0);
    const r = await E(async () => ['داداشم یه روز زنگ می‌زنه.', 'همیشه یه روز زنگ می‌زدم.', 'اگه یه روز وقت کنم به تعمیرکار زنگ می‌زنم.', 'سلام، یه روز گذشت.', 'یه روز خوب بود.'].map(x => APP.PR.dayless31(x).length));
    X('C213 neg: نیتِ دیگری، عادتِ گذشته، فرضی و روایت ثبت نمی‌شوند', r.every(n => n === 0), r); });

  /* ---------- C182 (A31-5 s01 p53، C31-27 aC3 p41، D31-35 tD4 p32): «ماهِ پیش … رفتم بانک» ⇒ یک سطرِ «📜 کارِ گذشته — ماهِ پیش»؛ «فردا بانک» ِ ثبت‌شده باز می‌ماند ---------- */
  await run('C182 rel past', async () => { await fresh(0);
    const r = await E(async () => { const o = { d1: __D(1) }; await __say('امروز خسته‌ام. فردا بانک.'); await __say('آره.'); o.w0 = __when(/بانک/);
      const n0 = __sys().length; await __say('ماهِ پیش هم یه بار رفتم بانک و درباره‌ی وام پرسیدم.'); o.l = __sys().slice(n0); o.w1 = __when(/بانک/); o.open = __open(/بانک/);
      const n1 = __sys().length; await __say('هفته‌ی پیش رفتم بانک و دفترچه‌م رو گرفتم.'); o.l2 = __sys().slice(n1); o.w2 = __when(/بانک/); return o; });
    X('C182 rel: بانکِ فردا باز ماند (ثبت بود)', r.w0 === r.d1 && r.w1 === r.d1 && r.w2 === r.d1 && r.open, r);
    X('C182 rel: «📜 کارِ گذشته — ماهِ پیش» و «… — هفتهٔ پیش»', r.l.some(x => /کارِ گذشته — ماهِ پیش/.test(x)) && r.l2.some(x => /کارِ گذشته — هفتهٔ پیش/.test(x)), r); });
  /* منفی‌ها (F6R31-082/168/284/353): زمانِ گذشتهٔ نسبی در گزارشِ چیزِ دیگر یا کسِ دیگر ⇒ هیچ سطرِ کارِ گذشته */
  await run('C182 rel neg', async () => { await fresh(0);
    const r = await E(async () => ['فروشنده گفت رنگ از ماهِ پیش ۱۲٪ گرون‌تر شده.', 'قبضِ ماهِ پیش ۵۰۰ کیلووات‌ساعت بود.', 'برگ‌هاش ۱۰ روز پیش زرد شد — درست درومد.', 'پارسال یعنی ۳۷٪ مشتری‌ها دوباره سفارش دادن.'].map(x => APP.PR.pastActs30(x, APP.today()).length));
    X('C182 rel neg: هیچ کارِ گذشته‌ای', r.every(n => n === 0), r); });

  /* ---------- A31-6 (A s01 p54، C203): «امضای دفترخونه افتاد سه‌شنبه‌ی هفته‌ی بعد.» ⇒ همان کارِ ثبت‌شده با روزِ تازه پرسیده («به‌جای …»)؛ منفی: «… افتاد» ِ گذشته (روزِ گذشته) ⇒ نه ---------- */
  await run('A31-6 s01', async () => { await fresh(0);
    const r = await E(async () => { const o = { d2: __D(2) }; o.tu = APP.PR.whenInfo('سه‌شنبه‌ی هفته‌ی بعد').date; await __say(__wn(o.d2) + ' می‌رم دفترخونه برای امضا.'); await __say('آره.'); o.w0 = __when(/دفترخونه/);
      const n0 = __sys().length; await __say('امضای دفترخونه افتاد سه‌شنبه‌ی هفته‌ی بعد.'); o.l = __sys().slice(n0); o.pend = __pend(); o.w1 = __when(/دفترخونه/); await __say('آره.'); o.w2 = __when(/دفترخونه/); o.pl = __pl(); o.dl = __dlAll(); return o; });
    X('A31-6: همان کار با سه‌شنبهٔ هفتهٔ بعد پرسیده («به‌جای»)', r.w0 === r.d2 && r.pend.some(x => x.date === r.tu) && r.l.some(x => /به‌جای/.test(x)), r);
    X('A31-6: «آره» ⇒ یک رکورد روی روزِ تازه، بی ثبتِ کهنه', r.w2 === r.tu && (r.pl.filter(q => /دفترخونه/.test(q.text) && q.state === 'open').length + r.dl.filter(x => /دفترخونه/.test(x.what) && !x.done).length) === 1, r); });
  await run('A31-6 neg', async () => { await fresh(0);
    const r = await E(async () => APP.PR.herDates('امضای دفترخونه دیروز افتاد عقب، خیلی بد شد.', null).length + APP.PR.herDates('امضای دفترخونه ' + __wn(__D(-2)) + 'ِ پیش افتاد عقب.', null).length);
    X('A31-6 neg: «… افتاد» با روزِ گذشته ⇒ هیچ پرسشی', r === 0, r); });

  /* ---------- C31-26 (C aC3 p38): «فردا بانک.» کارِ تازه است و ردیفِ «کدام روز؟» ِ کارِ دیگر را جواب نمی‌دهد؛ منفی: «⟨روز⟩.» ِ خالی همان ردیف را جواب می‌دهد ---------- */
  await run('C31-26 aC3', async () => { await fresh(0);
    const r = await E(async () => { const o = { d1: __D(1), d3: __D(3) }; await __say('ماهِ دیگه باید برم چکاپ.'); o.p0 = __pend();
      await __say('فردا بانک.'); o.p1 = __pend(); o.ck = __when(/چکاپ/); await __say(__wn(o.d3) + '.'); o.ck2 = __when(/چکاپ/); o.p2 = __pend(); return o; });
    X('C31-26: «فردا بانک.» ⇒ پرسشِ تازهٔ بانک؛ ردیفِ چکاپ باز و ثبت‌نشده', r.p0.some(x => /چکاپ/.test(x.what) && x.free) && r.p1.some(x => /چکاپ/.test(x.what) && x.free) && r.p1.some(x => /بانک/.test(x.what) && x.date === r.d1) && r.ck !== r.d1, r); });

  try { await b.close(); } catch (e) { }
  const ks = Object.keys(res); console.log(JSON.stringify({ cases: ks.length, ok: ks.filter(k => res[k]).length, red: ks.filter(k => !res[k]) }));
  if (errors.length) { console.log('ERRORS (' + errors.length + '):\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS — test_tour1_r31_dates');
})();
