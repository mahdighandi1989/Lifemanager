// تورِ پولیا دورِ ۳۶ — ادغامِ merge36: دو حکمِ بانک (rulings36 §date36). قرمزِ نخست = خودِ بانک‌ها (r28 R3 #16/#18، r29 R4 #3/#23، r31_dates C211) روی ساختِ پیش از این تغییر؛
// این‌جا هر حکم با هم‌شکلِ منفی (C136) و دو سوی پرچمش. ساعتِ صفحه از «امروزِ» اجرا ساخته می‌شود (بی تاریخِ ثابت).
//  (a) M36_SHOWN: نوبتی که گزارشِ coach_state ِ آن دربارهٔ کار/برنامهٔ او چیزی نگفت (plan/plan_done/past/step) «مدل دید و نبست» نیست ⇒ پیشنهادِ «… همان ⟨کار⟩ بود؟ انجام شد؟» برمی‌گردد؛
//      گزارشی که past را گفت و plan_done نداد همان داوریِ bind35 است ⇒ پیشنهاد نیست. پرچم روشن ⇒ هر نوبتِ نشان‌داده «دید» (bind35).
//  (b) M36_R3: ردیفِ «روزش گذشت — انجام شد؟» که پس از پیامِ پیشینِ او در «امروز» ساخته/نشان داده شد پرسیده شده است ⇒ «گزارش رو فرستادم» همان را می‌بندد؛ ردیفی که از آن پیام به این سو
//      نشان داده نشد بسته نمی‌شود. پرچم روشن ⇒ فقط سطرِ گفت‌وگو (bind35).
const { chromium } = require('./lla_boot.js');
const path = require('path');
const fs = require('fs');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const T0 = (() => { const d = new Date(); d.setUTCHours(6, 30, 0, 0); return d.getTime(); })();   /* ۱۰:۰۰ ِ تهرانِ امروز */
(async () => {
  let b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = []; let ctx = null, p = null, n = 0;
  const open = async (ms, flags) => { if (ctx) await ctx.close().catch(() => { }); ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tehran' }); p = await ctx.newPage();
    p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('dialog', d => { d.dismiss(); }); await p.route('**/fonts.googleapis.com/**', r => r.abort());
    await p.clock.install({ time: new Date(ms) }); await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(150); await p.evaluate(HELPERS);
    await p.evaluate(F => { F.forEach(f => { APP.Q31[f] = true; }); }, flags || []); };
  const E = (fn, arg) => p.evaluate(fn, arg);
  const day = async (k) => { await p.clock.setSystemTime(new Date(T0 + k * 864e5)); };
  const X = (name, ok, x) => { n++; if (!ok) errors.push(name + ' :: ' + JSON.stringify(x).slice(0, 1400)); else console.log('ok  ' + name); };

  /* ---------- (a) ---------- */
  const caseA = async (flags, rep) => { await open(T0, flags);
    await E(async () => { const t0 = 'پس‌فردا به مادربزرگ زنگ می‌زنم'; await __say(t0, 'خب.', __plan(t0)); await __say('آره'); });
    await day(3);
    return E(async (rep) => { const n0 = __sys().length; const t1 = 'به مادربزرگ زنگ زدم، حالش خوبه';
      await __say(t1, 'خب.', [__cs(rep === 'past' ? { past: [{ text: 'به مادربزرگ زنگ زدم', when: 'امروز' }] } : {})]);
      const s = __cur(); return { l: __sys().slice(n0), pl: __pl(), shown: ((s.coach || {}).plShown35 || {}).ids || [], rep: (s.coach || {}).csRep36 || null }; }, rep); };
  const ASK = (l) => l.some(x => /همان «پس‌فردا به مادربزرگ زنگ می‌زنم» بود؟ انجام شد؟/.test(x));
  { const r = await caseA([], 'none');
    X('(a) M36: a coach_state that says nothing about her plans is not «the model saw it and did not close it» ⇒ the one closed ask comes back', r.shown.length > 0 && r.rep && r.rep.plan === false && ASK(r.l) && r.pl.some(q => /مادربزرگ/.test(q.text) && q.state === 'open'), r); }
  { const r = await caseA([], 'past');
    X('(a) look-alike: a report that names the past act (past) and no plan_done is still the model\'s verdict ⇒ no ask, plan open', r.shown.length > 0 && r.rep && r.rep.plan === true && !ASK(r.l) && r.pl.some(q => /مادربزرگ/.test(q.text) && q.state === 'open'), r); }
  { const r = await caseA(['M36_SHOWN'], 'none');
    X('(a) M36_SHOWN on: the bind35 path (any turn that showed the list counts as seen) ⇒ no ask', r.shown.length > 0 && !ASK(r.l), r); }
  { const r = await caseA(['BD35_SHOWN'], 'past');
    X('(a) BD35_SHOWN on (bind35\'s own old path) still suggests, report or not', ASK(r.l), r); }

  /* ---------- (b) ---------- */
  const caseB = async (flags, show) => { await open(T0, flags.concat(['D6']));
    await E(async () => { const W2 = __wn(__D(2)); const t = 'تا ' + W2 + ' باید گزارش رو برای مدیرعامل بفرستم.'; await __say(t, 'خب.', __plan('تا ' + W2 + ' باید گزارش رو برای مدیرعامل بفرستم')); });
    await day(1); await E(async () => { await __say('امروز فقط داده‌ها رو مرتب کردم.'); });
    await day(3); await E(async () => { await __say('سلام، برگشتم سرِ گزارش.'); });
    await day(5);
    return E(async (show) => { const gone = (rows) => rows.filter(x => /گزارش/.test(x) && /روزش \(.*\) گذشت — انجام شد؟/.test(x));
      const o = {}; if (show === 'today') o.before = gone(__rows()); if (show === 'home') { APP.go('home'); await new Promise(z => setTimeout(z, 300)); o.dom = /روزش \(.*\) گذشت — انجام شد؟/.test(document.getElementById('main').innerText); }
      const n0 = __sys().length; await __say('گزارش رو فرستادم.'); o.l = __sys().slice(n0); o.rows = gone(__rows()); o.pend = __pend().filter(x => /گزارش/.test(x.what)); return o; }, show); };
  const CLOSED = (r) => !r.rows.length && !r.pend.length && r.l.some(x => /^✓ به «گزارش رو فرستادم/.test(x));
  { const r = await caseB([], 'today');
    X('(b) M36: the «روزش گذشت — انجام شد؟» row shown in «امروز» after her previous message was asked ⇒ «گزارش رو فرستادم» closes it (R3)', r.before.length === 1 && CLOSED(r), r); }
  { const r = await caseB([], 'home');
    X('(b) M36: the same row rendered on the home page (the «امروز» list) counts', r.dom === true && CLOSED(r), r); }
  { const r = await caseB([], 'none');
    X('(b) look-alike: a row not shown since her previous message was not asked ⇒ not closed, the row stays', !CLOSED(r) && r.rows.length === 1, r); }
  { const r = await caseB(['M36_R3'], 'today');
    X('(b) M36_R3 on: only the chat line counts (bind35) ⇒ not closed, the row stays', !CLOSED(r) && r.rows.length === 1, r); }

  await b.close();
  console.log(errors.length ? 'ERRORS (' + errors.length + '/' + n + '):\n' + errors.join('\n') : 'NO ERRORS (' + n + ' checks)');
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
