// تورِ پولیا (دستهٔ ۱، دورِ ۳۲ — fixer «dates32»، §10.2): پسرفت‌های تاریخ/برنامهٔ دورِ ۳۲ — بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۲ از fixtureهای یخ‌زدهٔ
//  tests/fixtures/r32_tour (جواب‌های مدل همان جواب‌های ضبط‌شده‌اند؛ فقط سطرهای صفحه سنجیده می‌شوند) + نمونه‌های هم‌شکلِ ساختگی که باید کار کنند (C136).
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعتِ بازپخش از fixture؛ نمونه‌های ساختگی از «امروزِ» اجرای آزمون). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه).
//  ONLY=<نام‌ها با ویرگول> (A_s01,C_s22,C_aC3,D_s38,synth)
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');
const path = require('path'), fs = require('fs');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const T0 = (() => { const d = new Date(); d.setUTCHours(6, 30, 0, 0); return d.getTime(); })();   /* ۱۰:۰۰ ِ تهرانِ امروز */

(async () => {
  const b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = [], ran = []; let nq = 0;
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const J = (x) => JSON.stringify(x).slice(0, 900);
  /* هر پیامِ او با سطرهای صفحه (sys) و جوابِ دستیار تا پیامِ بعدیِ او، در همهٔ سشن‌ها؛ + «امروز» و موعدها و برنامه‌ها */
  const ST = (R) => R.page.evaluate(() => { const o = { turns: [] };
    APP.S.all('achat').forEach(se => { const M = se.msgs || []; M.forEach((m, i) => { if (m.role !== 'user') return; const sys = []; for (let j = i + 1; j < M.length && M[j].role !== 'user'; j++) if (M[j].role === 'sys') sys.push(String(M[j].text)); o.turns.push({ u: String(m.text), sys }); }); });
    o.today = (APP.dueList() || []).map(x => (x.txt || '') + ' ‖ ' + (x.sub || ''));
    o.dl = APP.S.all('deadline', x => 1).map(x => ({ what: x.what, date: x.date, done: !!x.done }));
    o.pl = []; APP.S.all('achat').forEach(se => (se.plans || []).forEach(q => o.pl.push({ text: q.text, when: q.when, state: q.state || 'open' })));
    return o; });
  const at = (S, re) => S.turns.filter(t => re.test(t.u));
  /* پرسش‌های بستهٔ صفحه در یک بازپخش (برای شمارشِ پیش ⇒ پس): سطرهای sys ِ «… درست است؟ / کدام …؟ / … ؟» */
  const QRE = /(?:درست است\?|درست است؟|کدام[^«»]{0,30}؟|انجام شد؟|حساب می‌شود؟|عوض شود؟|رد کردی؟)/;
  const countQ = (S) => S.turns.reduce((n, t) => n + t.sys.filter(x => QRE.test(x) && !/بی‌جواب ماند/.test(x)).length, 0);
  const rp = async (name, fn) => { if (!want(name)) return; let R = null;
    try { R = await replayRun(b, 'r32_tour/' + name, { rich: false }); const S = await ST(R); const q = countQ(S); nq += q; console.log('questions ' + name + ': ' + q); await fn(S, R); ran.push(name); }
    catch (e) { errors.push(name + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };

  // C32-13 — C s22 p25: همان جملهٔ اصلاحِ مهلت پس از گذشتنِ روزِ پرسیده ⇒ پرسشِ «… — شنبه … — درست است؟»، نه ثبتِ بی‌تأیید با شاهدِ «اشتباه گفتم»
  await rp('C_s22', async (S) => { const T = at(S, /^یه اصلاح: اول گفتم مهلت گزارش تا پنجشنبه/), t = T[T.length - 1];
    /* rebuild37 (date37, R36-D-10): the moved question may show her corrected words («مهلتش تا شنبه‌ست»); the old text with Q31.RB37_DATE37_OLD */
    chk(T.length === 2 && !t.sys.some(x => /ثبت شد/.test(x)) && t.sys.some(x => /«مهلتش تا (?:پنج)?شنبه‌ست» — شنبه [^·]*درست است؟/.test(x)), 'C32-13 s22 p25: ask, no booking :: ' + J(t));
    chk(!S.dl.some(d => /مهلتش/.test(d.what) && !d.done), 'C32-13 s22: no deadline booked without her yes :: ' + J(S.dl));
    /* هم‌شکلِ باید-کار-کند در همان اجرا: نخستین اصلاح (پرسشِ بازِ تازه‌ترین) همان پرسشِ «(به‌جای …)» را دارد (C31-47) */
    chk(T[0] && T[0].sys.some(x => /«مهلتش تا (?:پنج)?شنبه‌ست» — شنبه [^·]*\(به‌جای [^)]*\)[^·]*درست است؟/.test(x)), 'C31-47 s22 p23 look-alike :: ' + J(T[0])); });

  // C32-18 / C32-19 — C aC3 p38, p42–p43
  await rp('C_aC3', async (S) => { const t = at(S, /^فردا بانک\.$/)[0];
    chk(t && !t.sys.some(x => /ثبت شد/.test(x)) && t.sys.some(x => /«فردا بانک» — [^·]*درست است؟/.test(x)), 'C32-18 aC3 p38: «فردا بانک.» books no open bank row; it is asked once :: ' + J(t));
    chk(!S.pl.some(q => /^(?:شنبه می‌رم بانک|ماهِ دیگه هم یه سر به بانک)/.test(q.text) && /^\d{4}-/.test(String(q.when)) && q.state === 'open'), 'C32-18 aC3: neither bank row got a day :: ' + J(S.pl.filter(q => /بانک/.test(q.text))));
    const d = at(S, /^نوبتِ دکترم افتاد/)[0], i = S.turns.indexOf(d), nx = S.turns[i + 1];
    chk(d && !d.sys.some(x => /به‌جای/.test(x)) && d.sys.join(' ').split('«نوبتِ دکترم افتاد').length === 2, 'C32-19 aC3 p42: one ask, not tied to «زنگ به دکتر» :: ' + J(d));
    chk(nx && !nx.sys.some(x => /«فردا به دکترم زنگ می‌زنم» — [^·]*به‌جای/.test(x)), 'C32-19 aC3 p43: no back-move ask :: ' + J(nx)); });

  // A32-17 — A s01 p55→p56 (+ هم‌شکلِ A31-6 در همان اجرا: «امضای دفترخونه افتاد …» هنوز «(به‌جای …)» را می‌پرسد)
  await rp('A_s01', async (S) => { const f = at(S, /^امضای دفترخونه افتاد/)[0], t = at(S, /^الان ۸۰ درصد مطمئنم که صاحبخونه/)[0];
    chk(f && f.sys.some(x => /«امضای دفترخونه افتاد سه‌شنبه‌ی هفته‌ی بعد» — [^·]*\(به‌جای [^)]*\)[^·]*درست است؟/.test(x)), 'A31-6 s01 p54 look-alike: the move is still asked :: ' + J(f));
    chk(t && !t.sys.some(x => /دفترخونه برای امضا» — [^·]*به‌جای/.test(x)), 'A32-17 s01 p55: no unprompted move ask :: ' + J(t)); });

  // D31-16 / R32-D-1 — D s38 p7: «… — امشب خودم گرفتمش.» (کارِ گذشته) ⇒ بی پرسشِ روز، و بی سطرِ ماندگار در «امروز»
  await rp('D_s38', async (S) => { const t = at(S, /امشب خودم گرفتمش/)[0];
    chk(t && !t.sys.some(x => /امشب خودم گرفتمش/.test(x)), 'D31-16 s38 p7: no date ask for a past act :: ' + J(t));
    chk(!S.today.some(x => /امشب خودم گرفتمش/.test(x)), 'R32-D-1 s38: no lasting row in «امروز» :: ' + J(S.today)); });

  /* ---------- نمونه‌های هم‌شکلِ ساختگی (C136) ---------- */
  if (want('synth')) { let ctx = null, p = null;
    const open = async () => { if (ctx) await ctx.close().catch(() => { }); ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tehran' }); p = await ctx.newPage();
      p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('dialog', d => { d.dismiss(); }); await p.route('**/fonts.googleapis.com/**', r => r.abort());
      await p.clock.install({ time: new Date(T0) }); await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(150); await p.evaluate(HELPERS); };
    const E = (fn, arg) => p.evaluate(fn, arg);
    try {
      // D31-16 هم‌شکل‌ها: کارِ آیندهٔ همان شکل («فردا دوباره می‌خونمش») هنوز پرسیده می‌شود؛ وقتی مدل برای همان پیام برنامه گزارش کرد، صفحه هنوز می‌پرسد
      await open(); let r = await E(async () => { const n0 = __sys().length; await __say('فصلِ دوم سخت بود. فردا دوباره می‌خونمش.'); return __sys().slice(n0); });
      chk(r.some(x => /«فردا دوباره می‌خونمش» — [^·]*درست است؟/.test(x)), 'D31-16 look-alike: a future act with the same shape is asked :: ' + J(r));
      await open(); r = await E(async () => { const n0 = __sys().length; await __say('امشب خودم گرفتمش.'); return __sys().slice(n0); });
      chk(!r.some(x => /📅/.test(x)), 'D31-16 synth: past act, no model plan ⇒ no ask :: ' + J(r));
      await open(); r = await E(async () => { const n0 = __sys().length; await __say('فردا صبح دیدمش، ولی فردا عصر هم می‌بینمش.', 'خب.', [__cs({ said: ['plan'], plan: { text: 'فردا عصر هم می‌بینمش', when: __D(1) } })]); return { l: __sys().slice(n0), pl: __pl() }; });
      chk(r.l.some(x => /📅/.test(x) && /درست است؟/.test(x)), 'D31-16 look-alike: the model reported a plan ⇒ still asked :: ' + J(r));
      // C32-19 هم‌شکل‌ها: «X افتاد ⟨روز⟩» — بی گزارشِ برنامه ⇒ پرسشِ «(به‌جای …)»؛ مدل plan.same ⇒ همان؛ مدل برنامهٔ تازه ⇒ بی پیوند
      const mk = async (acts) => { await open(); return E(async (A) => { await __say('فردا به دکترم زنگ می‌زنم.', 'خب.', [__cs({ said: ['plan'], plan: { text: 'فردا به دکترم زنگ می‌زنم', when: __D(1) } })]); await __say('آره');
        const n0 = __sys().length; const acts = A === 'new' ? [__cs({ said: ['plan'], plan: { text: 'زنگ به دکترم افتاد سه‌شنبه‌ی هفته‌ی بعد' } })] : A === 'same' ? [__cs({ said: ['plan'], plan: { text: 'زنگ به دکترم افتاد سه‌شنبه‌ی هفته‌ی بعد', same: 'pl1' } })] : [__cs({})];
        await __say('زنگ به دکترم افتاد سه‌شنبه‌ی هفته‌ی بعد.', 'باشه.', acts); return { l: __sys().slice(n0), pl: __pl() }; }, acts); };
      for (const k of ['none', 'same']) { r = await mk(k); chk(r.l.some(x => /\(به‌جای [^)]*\)/.test(x) && /درست است؟/.test(x)), 'C32-19 look-alike (' + k + '): the move of the booked plan is asked :: ' + J(r)); }
      r = await mk('new'); chk(!r.l.some(x => /به‌جای/.test(x)) && r.l.some(x => /درست است؟/.test(x)), 'C32-19 synth: the model reports a new plan ⇒ no tie to the booked one; one ask :: ' + J(r));
      // D11b (A31-5 برچسب، A31-16، C31-27، D31-35): «کارِ گذشته» از گزارشِ مدل (coach_state.past) با واژهٔ زمانِ خودش؛ گزارشِ ناسازگار هیچ؛ جملهٔ روزدار یک سطر (نه دو)
      const past = async (t, pa) => { await open(); return E(async (A) => { const n0 = __sys().length; const cs = __cs({}); if (A.pa) cs.past = A.pa; await __say(A.t, 'خب.', [cs]); return __sys().slice(n0); }, { t, pa }); };
      r = await past('ماهِ پیش هم یه بار رفتم بانک و درباره‌ی وام پرسیدم.', [{ text: 'ماهِ پیش هم یه بار رفتم بانک و درباره‌ی وام پرسیدم', when: 'ماهِ پیش' }]);
      chk(r.filter(x => /^📜 کارِ گذشته — ماهِ پیش: «ماهِ پیش هم یه بار رفتم بانک/.test(x)).length === 1, 'A31-5 s01 p53 label: «کارِ گذشته — ماهِ پیش» from the verified report :: ' + J(r));
      r = await past('ماهِ پیش رفتم بانک.', [{ text: 'ماهِ پیش رفتم بانک', when: 'هفتهٔ پیش' }]);
      chk(!r.some(x => /کارِ گذشته/.test(x)), 'verify: a time word not in her sentence ⇒ nothing :: ' + J(r));
      r = await past('ماهِ پیش رفتم بانک.', null);
      chk(!r.some(x => /کارِ گذشته/.test(x)), 'look-alike: no model report ⇒ no label from the page pattern (D11b stays quarantined) :: ' + J(r));
      r = await E(() => __dm(__D(-10)));
      const dp = r; r = await past(dp + ' رفتم بانک و قبضِ آب رو دادم.', [{ text: dp + ' رفتم بانک و قبضِ آب رو دادم', when: dp }]);
      chk(r.filter(x => /^📜 کارِ گذشته/.test(x)).length === 1, 'dated past act: one line (model report and the page reader do not both write) :: ' + J(r));
    } catch (e) { errors.push('synth — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (ctx) await ctx.close().catch(() => { }); ran.push('synth'); }

  await b.close();
  console.log('ran: ' + ran.join(', ') + ' · closed questions in the replays: ' + nq);
  if (errors.length) { console.log('FAIL test_tour1_r32_dates (' + errors.length + ')\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r32_dates');
})();
