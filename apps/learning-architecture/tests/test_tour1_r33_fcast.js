// تورِ پولیا (دستهٔ ۱، دورِ ۳۳ — fixer «fcast33»، §10.2؛ ریشهٔ خانوادهٔ 🎯): 🎯 فقط از گزارشِ سنجیدهٔ مدل ثبت/به‌روز/داوری می‌شود —
//  coach_state.fcast [{text,p}] و {id,p} (عددِ تازهٔ 🎯 ِ باز)، و کنشِ fcast_verdict {id,res,quote}. خوانندهٔ الگوییِ خودِ صفحه (PR.predExplicit،
//  same28، vagueGoal27، predTurn23) پشتِ APP.Q31.FC33_READ و داوریِ خودکارش (PR.predVerdict جز جوابِ پرسشِ بستهٔ خودش) پشتِ APP.Q31.FC33_VERDICT است.
//  (۱) بازپخشِ صفحه‌ایِ اجراهای زندهٔ دورِ ۳۳ از tests/fixtures/r33_tour (جواب‌های مدل همان جواب‌های ضبط‌شده‌اند؛ فقط سطرهای صفحه و دفترِ 🎯 سنجیده می‌شوند):
//      B33·D12 (nB1 p17، dB1 p13، dB3 p5)، B33·D19 (dB1 p16، dB3 p17/p19)، R33-D-13 (tD2 p11)، C33-10 (pwC2 p28، p36)، C33-11 (pwC2 p29)، A33-18 (s05 p26)
//      + هم‌شکل‌هایی که باید کار کنند (داوری‌های سنجیدهٔ مدل در همان اجراها). دو‌سویه: با پرچمِ روشن (رفتارِ قرنطینه‌شده) همان شکست‌های نام‌برده برمی‌گردند.
//  (۲) نمونه‌های ساختگیِ قرارداد (جوابِ مدل این‌جا ساختگی است — گزارشی که قراردادِ تازه می‌خواهد؛ داوریِ واقعی تورِ زندهٔ بعد است).
//  هیچ انتظاری به تاریخِ تقویم بسته نیست. LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ پایه). ONLY=<نام‌ها با ویرگول> (B_nB1,B_dB1,B_dB3,C_pwC2,D_tD2,A_s05,synth,twoside)
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');
const path = require('path'), fs = require('fs');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const T0 = (() => { const d = new Date(); d.setUTCHours(6, 30, 0, 0); return d.getTime(); })();

(async () => {
  const b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = [], ran = []; let nq = 0;
  const chk = (c, m) => { if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  const J = (x) => String(JSON.stringify(x === undefined ? null : x)).slice(0, 900);
  /* هر پیامِ او با سطرهای صفحه پس از آن (همهٔ سشن‌ها) + دفترِ 🎯 */
  const ST = (R) => R.page.evaluate(() => { const o = { turns: [] };
    APP.S.all('achat').forEach(se => { const M = se.msgs || []; M.forEach((m, i) => { if (m.role !== 'user') return; const sys = []; for (let j = i + 1; j < M.length && M[j].role !== 'user'; j++) if (M[j].role === 'sys') sys.push(String(M[j].text)); o.turns.push({ u: String(m.text), sys }); }); });
    o.fc = APP.S.all('fcast', x => 1).filter(f => !f.sample).map(f => ({ q: f.q, p: f.p, out: f.outcome || '', by: (f.judgedBy || {}).kind || '' }));
    return o; });
  const at = (S, re) => S.turns.filter(t => re.test(t.u));
  const QRE = /(?:درست است\?|درست است؟|کدام[^«»]{0,30}؟|انجام شد؟|حساب می‌شود؟|عوض شود؟|رد کردی؟|شد یا نشد؟|چند درصد مطمئنی؟)/;
  const countQ = (S) => S.turns.reduce((n, t) => n + t.sys.filter(x => QRE.test(x) && !/بی‌جواب ماند/.test(x)).length, 0);
  const fcOf = (S, re) => S.fc.filter(f => re.test(f.q));
  const rp = async (name, fn, q31, tag) => { const nm = tag || name; if (!want(nm)) return; let R = null;
    try { R = await replayRun(b, 'r33_tour/' + name, { rich: false, q31: q31 || undefined }); const S = await ST(R); const q = countQ(S); if (!q31) nq += q; console.log('questions ' + nm + ': ' + q); await fn(S, R); ran.push(nm); }
    catch (e) { errors.push(nm + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };

  // B33·D12 (nB1 p17): «پیش‌بینیِ ۲۳ تا رو الان ۶۰ درصد مطمئنم، نه ۷۰» — fcast ِ مدل {text:«۲۳ تا», p:60} ⇒ همان 🎯 ۶۰٪ (پیش‌تر ۷۰٪)، نه رکوردِ دوم، نه افتادنِ بی‌صدا
  await rp('B_nB1', async (S) => { const t = at(S, /^از روی کارتن‌های خالی می‌فهمم/)[0], F = fcOf(S, /^۲۳ تا/);
    chk(t && t.sys.some(x => /«۲۳ تا مصرف بشه و یکی بمونه» — اطمینان: ۶۰٪ \(پیش‌تر ۷۰٪/.test(x)), 'B33·D12 nB1 p17: the % update is applied with its line :: ' + J(t));
    chk(F.length === 1 && F[0].p === 60, 'B33·D12 nB1: one 🎯 for «۲۳ تا …», at 60 :: ' + J(S.fc));
    /* هم‌شکل: دو پیش‌بینیِ تازهٔ همان پیام ثبت می‌شوند */
    chk(fcOf(S, /^نصب تا عصرِ شنبه/).some(f => f.p === 70) && fcOf(S, /کاشی‌ها بشکنن/).some(f => f.p === 50), 'nB1 p17 look-alike: the two new forecasts are booked :: ' + J(S.fc));
    /* هم‌شکل (بازوی c): سه fcast_verdict ِ p18 می‌نشینند */
    const t18 = at(S, /نصب تموم شد! تا ساعتِ ۴ عصر تموم شد/)[0]; chk(t18 && (t18.sys.join(' ').match(/⇐ شد — به گفتهٔ خودت/g) || []).length >= 3, 'nB1 p18 look-alike: the model verdicts settle :: ' + J(t18)); });

  // B33·D12 (dB1 p13) + B33·D19 (dB1 p16)
  await rp('B_dB1', async (S) => { const t = at(S, /^نه، هنوز آزمون رو نگرفتم\. ۶۵ درصد/)[0], F = S.fc.filter(f => /میانگین/.test(f.q) && /۱۳/.test(f.q));
    chk(t && t.sys.some(x => /اطمینان: ۸۰٪ \(پیش‌تر ۷۰٪/.test(x)) && !t.sys.some(x => /ثبت شد در «🎯 دفترِ پیش‌بینی»: «میانگینِ ۱۳»/.test(x)), 'B33·D12 dB1 p13: «۸۰ درصد، نه ۷۰» updates the open 🎯, no second record :: ' + J(t));
    chk(F.length === 1 && F[0].p === 80, 'B33·D12 dB1: one «میانگین … ۱۳» 🎯 at 80 :: ' + J(S.fc));
    const z = fcOf(S, /هیچ‌کس زیرِ ۱۰ نگیره/); chk(z.length === 1 && !z[0].out, 'B33·D19 dB1 p16: «هیچ‌کس زیرِ ۱۰ نگیره» stays open (no page auto-verdict) :: ' + J(z)); });

  // B33·D12 (dB3 p5) + B33·D19 (dB3 p17, p19)
  await rp('B_dB3', async (S) => {
    chk(fcOf(S, /^شنبه جدولِ محوری/).some(f => f.p === 80) && fcOf(S, /^نمودارها رو هم$/).some(f => f.p === 60), 'B33·D12 dB3 p5: both forecasts of the sentence are booked :: ' + J(S.fc));
    const ar = S.fc.filter(f => /آرایه‌ای/.test(f.q)), vl = S.fc.filter(f => /VLOOKUP/.test(f.q));
    chk(ar.length && ar.every(f => !f.out), 'B33·D19 dB3 p17: «… آرایه‌ای …» is not closed by a sentence about another 🎯 :: ' + J(ar));
    chk(vl.length && vl.every(f => !f.out), 'B33·D19 dB3 p19: «VLOOKUP …» is not closed by «حدودِ ۱۳٫۵ نشد» :: ' + J(vl));
    /* هم‌شکل: داوری‌های سنجیدهٔ مدل می‌نشینند */
    chk(fcOf(S, /^شنبه جدولِ محوری/).some(f => f.out === 'شد') && S.fc.some(f => /۱۳[٫.]۵/.test(f.q) && f.out === 'نشد'), 'dB3 p17/p19 look-alike: the model verdicts settle :: ' + J(S.fc)); });

  // C33-10 (pwC2 p28, p36) + C33-11 (pwC2 p29)
  await rp('C_pwC2', async (S) => {
    chk(fcOf(S, /^احتمالِ دو قرمز حدودِ ۳۰٪ درمیاد$/).some(f => f.p === 60) && fcOf(S, /تاس رو ۶۰ بار بندازم/).some(f => f.p === 70), 'C33-10 pwC2 p28: both forecasts are booked :: ' + J(S.fc));
    chk(fcOf(S, /^جمعه امتحانِ آمارم رو قبول میشم$/).some(f => f.p === 60) && fcOf(S, /نمره‌م بالای ۱۸ بشه/).some(f => f.p === 40), 'C33-10 pwC2 p36: both forecasts are booked :: ' + J(S.fc));
    const t = at(S, /^مهره‌ها رو حساب کردم/)[0];
    chk(t && !t.sys.some(x => /تاس[^]*⇐ شد/.test(x)), 'C33-11 pwC2 p29: the dice 🎯 is not settled by «درست درومد» of the beads :: ' + J(t)); });

  // R33-D-13 (tD2 p11): سهمِ «۷۰ درصد کارتن‌ها» بی fcast ِ مدل 🎯 نمی‌شود
  await rp('D_tD2', async (S) => { const t = at(S, /۷۰ درصد کارتن‌ها تا جمعه بسته میشن/)[0];
    chk(t && !t.sys.some(x => /کارتن‌ها تا جمعه بسته میشن/.test(x) && /🎯/.test(x)), 'R33-D-13 tD2 p11: no 🎯 line for the share :: ' + J(t));
    chk(!S.fc.some(f => /کارتن‌ها تا جمعه بسته میشن/.test(f.q)), 'R33-D-13 tD2: no 🎯 record for the share :: ' + J(S.fc));
    /* هم‌شکل (NEW-FIELD c، p17): داوریِ سنجیدهٔ مدل «باربری … ⇐ شد» */
    chk(S.fc.some(f => /باربری/.test(f.q) && f.out === 'شد'), 'tD2 p17 look-alike: the model verdict settles :: ' + J(S.fc)); });

  // A33-18 (s05 p26): «نه، ۷ دیگه حدودِ ۶.۵ نیست.» ⇒ فقط «⇐ نشد»، نه «پرسشِ داوری بی‌جواب ماند» کنارش
  await rp('A_s05', async (S) => { const t = at(S, /^نه، ۷ دیگه حدودِ ۶\.۵ نیست/)[0];
    chk(t && t.sys.some(x => /⇐ نشد/.test(x)) && !t.sys.some(x => /بی‌جواب ماند/.test(x)), 'A33-18 s05 p26: one consistent line :: ' + J(t)); });

  /* ---------- دوسویه: پرچمِ روشن ⇒ رفتارِ قرنطینه‌شده (همان شکست‌های نام‌برده) ---------- */
  await rp('D_tD2', async (S) => { chk(S.fc.some(f => /کارتن‌ها تا جمعه بسته میشن/.test(f.q)), 'two-sided FC33_READ on: R33-D-13 comes back (page reader books the share) :: ' + J(S.fc)); }, ['FC33_READ'], 'twoside');
  await rp('B_dB3', async (S) => { chk(S.fc.some(f => /آرایه‌ای|VLOOKUP/.test(f.q) && f.out), 'two-sided FC33_VERDICT on: B33·D19 comes back (page auto-verdict) :: ' + J(S.fc)); }, ['FC33_VERDICT'], 'twoside');

  /* ---------- نمونه‌های ساختگیِ قرارداد ---------- */
  if (want('synth')) { let ctx = null, p = null;
    const open = async (q31) => { if (ctx) await ctx.close().catch(() => { }); ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tehran' }); if (q31) await ctx.addInitScript('window.__llaQ31=' + JSON.stringify(q31) + ';'); p = await ctx.newPage();
      p.on('pageerror', e => errors.push('pageerror: ' + e.message)); p.on('dialog', d => { d.dismiss(); }); await p.route('**/fonts.googleapis.com/**', r => r.abort());
      await p.clock.install({ time: new Date(T0) }); await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(150); await p.evaluate(HELPERS); };
    const run = (steps) => p.evaluate(async (L) => { const out = []; for (const s of L) { const n0 = __sys().length; let acts = [__cs(s.cs || {})];
        if (s.fc) acts[0].fcast = s.fc; if (s.fcId) { const f = APP.S.all('fcast').filter(x => !x.sample && !x.outcome)[0]; acts[0].fcast = [{ id: s.fcId === 'bad' ? 'fc_nope' : f && f.id, p: s.p }]; }
        if (s.v) { const f = APP.S.all('fcast').filter(x => !x.sample)[0]; acts.push({ do: 'fcast_verdict', id: f ? f.id : '', res: s.v.res, quote: s.v.quote }); }
        await __say(s.t, 'خب.', acts); out.push(__sys().slice(n0)); }
      return { l: out, fc: APP.S.all('fcast').filter(f => !f.sample).map(f => ({ q: f.q, p: f.p, out: f.outcome || '' })) }; }, steps);
    try {
      await open();
      const hasC = await p.evaluate(() => [...document.scripts].some(s => /\{\\"id\\":\\"شناسهٔ همان 🎯\\",\\"p\\":N\}/.test(s.textContent)));
      chk(hasC, 'contract: the coach prompt names coach_state.fcast {id, p}');
      // {id, p}: عددِ تازهٔ 🎯 ِ باز، حتی با پیامِ کوتاه
      let r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'الان ۵۰ درصد.', fcId: 'ok', p: 50 }]);
      chk(r.fc.length === 1 && r.fc[0].p === 50 && r.l[1].some(x => /اطمینان: ۵۰٪ \(پیش‌تر ۷۰٪/.test(x)), 'id update: the open 🎯 takes the new % with its line :: ' + J(r));
      await open(); r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'الان ۵۰ درصد.', fcId: 'bad', p: 50 }]);
      chk(r.fc.length === 1 && r.fc[0].p === 70, 'verify: an unknown id changes nothing :: ' + J(r));
      await open(); r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'الان یه کم کمتر.', fcId: 'ok', p: 50 }]);
      chk(r.fc.length === 1 && r.fc[0].p === 70, 'verify: a % she did not say changes nothing :: ' + J(r));
      // بی گزارشِ مدل: صفحه از حرفش 🎯 نمی‌سازد و خودش داوری نمی‌کند
      await open(); r = await run([{ t: '۸۰ درصد مطمئنم فردا داروخونه بازه.' }]);
      chk(!r.fc.length, 'FC33_READ off: no model report ⇒ no 🎯 :: ' + J(r));
      await open(); r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'فردا شد و بارون اومد.' }]);
      chk(r.fc.length === 1 && !r.fc[0].out, 'FC33_VERDICT off: no model verdict ⇒ the 🎯 stays open :: ' + J(r));
      // fcast_verdict با نقلِ ناموجود ⇒ یک پرسشِ بسته؛ «آره» ⇒ شد
      await open(); r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'دیروز یه چیزایی شد.', v: { res: 'شد', quote: 'بارون اومد' } }, { t: 'آره' }]);
      chk(r.l[1].some(x => /شد یا نشد؟/.test(x)) && r.fc[0].out === 'شد' && r.l[2].some(x => /⇐ شد/.test(x)), 'bad quote ⇒ one closed question; her «آره» settles :: ' + J(r));
      await open(); r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'بارون اومد، شد.', v: { res: 'شد', quote: 'بارون اومد' } }]);
      chk(r.fc[0].out === 'شد' && !r.l[1].some(x => /شد یا نشد؟/.test(x)), 'look-alike: a verified quote settles with no question :: ' + J(r));
      // دوسویه: پرچم‌های روشن ⇒ خواننده و داوریِ پیشینِ صفحه
      await open({ FC33_READ: true }); r = await run([{ t: '۸۰ درصد مطمئنم فردا داروخونه بازه.' }]);
      chk(r.fc.length === 1 && r.fc[0].p === 80, 'two-sided FC33_READ on: the page reader books the simple case :: ' + J(r));
      await open({ FC33_VERDICT: true }); r = await run([{ t: '۷۰ درصد فردا بارون میاد.', fc: [{ text: 'فردا بارون میاد', p: 70 }] }, { t: 'پیش‌بینیم درست درومد، بارون اومد.' }]);
      chk(r.fc[0].out === 'شد', 'two-sided FC33_VERDICT on: the page auto-verdict settles :: ' + J(r));
      ran.push('synth');
    } catch (e) { errors.push('synth — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (ctx) await ctx.close().catch(() => { }); }

  await b.close();
  console.log('ran: ' + ran.join(', ') + ' · closed questions to her (flags off): ' + nq);
  if (errors.length) { console.log('FAIL test_tour1_r33_fcast (' + errors.length + ')\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r33_fcast');
})();
