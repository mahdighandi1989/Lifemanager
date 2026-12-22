// تورِ پولیا (دستهٔ ۱، دورِ ۳۳ — A33-2، S1 گمشدنِ داده، A s09): پس از اعتراضِ او به «✗» («نه، حسابم درسته») حافظهٔ بازسنجی (C.arithRe، دورِ ۲۶) با عددِ BigInt
//  در خودِ جلسه می‌ماند ⇒ JSON.stringify می‌شکند ⇒ هر ذخیره «ذخیره ناموفق (فضای مرورگر)» و با بارگذاری ۹ نوبت گم می‌شود.
//  ریشه: C.arithRe ناشمارا (با جلسه ذخیره نمی‌شود). نگهبان: BigInt در JSON رشتهٔ رقمی می‌شود. LLA_FILE = ساختِ دیگر.
const { chromium } = require('./lla_boot.js');
const path = require('path'), fs = require('fs');
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
(async () => {
  const b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = [];
  const chk = (c, m) => { if (!c) errors.push(m); };
  try {
    const ctx = await b.newContext(); const p = await ctx.newPage(); p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('dialog', d => d.dismiss());
    await p.route('**/fonts.googleapis.com/**', r => r.abort()); await p.goto(FILE); await p.waitForSelector('.nav'); await p.evaluate(HELPERS);
    const x = await p.evaluate(async () => {
      const r = {}; r.guard = JSON.stringify({ n: BigInt(12) });
      const ST = APP.STORY; await __say('سلام، یه حساب دارم.', 'خب.'); await __say('حسابم اینه: ۲۷ ضرب در ۳ میشه ۸۰، بعد ۸۰ تقسیم بر ۲ میشه ۴۰.', 'خب.'); r.sysA = __sys().slice(-3); await __say('نه، حسابم درسته.', 'خب.'); r.sysB = __sys().slice(-2); const s = __cur(); r.keysAfterSend = Object.keys(s.coach || {}).filter(k => /arith/.test(k)); r.hasSess = !!s;
      if (s) { s.coach = s.coach || {}; s.msgs = s.msgs || []; s.msgs.push({ role: 'user', text: 'نه، حسابم درسته.', at: new Date().toISOString() });
        r.out = !!ST.arithContest(s, 'نه، حسابم درسته.'); r.enumerable = Object.keys(s.coach).indexOf('arithRe') >= 0; r.cached = !!s.coach.arithRe;
        /* یک BigInt ِ واقعی درونِ جلسه (همان شکلِ sv30.v.n) هم نباید ذخیره را بشکند */
        s.coach.probe33 = { v: { n: BigInt(7), d: BigInt(1) } }; APP.S.put(s); await new Promise(z => setTimeout(z, 700));
        try { JSON.stringify(APP.S.recs || s); r.ser = true; } catch (e) { r.ser = 'throw: ' + e.message; }
        r.status = (document.body.innerText.match(/ذخیره ناموفق[^\n]*/) || [''])[0]; delete s.coach.probe33; APP.S.put(s); }
      return r; });
    console.log(JSON.stringify(x).slice(0,1200)); chk(x.guard === '{"n":"12"}', 'guard: BigInt serialises as a digit string :: ' + JSON.stringify(x));
    chk(x.hasSess, 'a chat session exists :: ' + JSON.stringify(x));
    chk(x.enumerable === false && x.cached === true, 'root: C.arithRe stays usable this turn but is not saved with the session :: ' + JSON.stringify(x));
    chk(x.ser === true && !x.status, 'save never fails because of a BigInt :: ' + JSON.stringify(x));
    await ctx.close();
  } catch (e) { errors.push('exception: ' + e.stack); }
  await b.close();
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); } else console.log('NO ERRORS test_tour1_r33_bigint');
})();
