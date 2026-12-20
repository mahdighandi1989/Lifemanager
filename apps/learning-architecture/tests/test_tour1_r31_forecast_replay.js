// تورِ پولیا (دستهٔ ۱، دورِ ۳۱، سهمِ «forecast» — F4): بازپخشِ صفحه‌ایِ خودِ اجراهای دورِ ۳۱ از fixtureهای یخ‌زدهٔ tests/fixtures/r31_tour (C137/C206) —
//  هر شناسهٔ F4 و دمِ forecast در اجرایی که دونده دیده بود، با جملهٔ خودِ او؛ جواب‌های مدل همان جواب‌های ضبط‌شده‌اند (فقط سطرهای صفحه سنجیده می‌شوند).
//  هیچ انتظاری به تاریخِ تقویم بسته نیست (ساعت از fixture). LLA_FILE = ساختِ دیگر (قرمزِ نخست: ساختِ BASE31). ONLY=<نامِ اجراها با ویرگول>
const { chromium } = require('./lla_boot.js');
const { replayRun } = require('./tour1_r31_fullreplay.js');

(async () => {
  const b = await chromium.launch(); const errors = []; const ran = [];
  /* EXPECTED-REOPENED (decisions/RULINGS_S10_2.md, integration integrate31): the checks whose message starts with a prefix below test behaviour that
     the §10.2 integration QUARANTINED — code kept, store path off by a flag in APP.Q31 (docs/overhaul/REMOVAL_CANDIDATES.md). Such a run is replayed
     twice: flags ON (set before load) ⇒ every check must pass (the kept code still does what the fixer proved); flags OFF (the shipped state) ⇒ the
     named checks must FAIL (the id is reopened and stays on the round-31 defect list) and every other check must still pass.
     Remove an entry only when the id is redone through a model report. */
  const REOPEN31 = {
    A_s01: [['F4'], ['A31-9 s01 p59'], 'A31-9'],
    C_pwC2: [['F14', 'F3', 'F6'], ['C31-39/C30-20 pwC2', 'C31-40 pwC2 p41', 'C31-41 pwC2 p44'], 'C31-39, C31-40, C31-41 single case'],
    D_tD2: [['F16', 'F10'], ['D31-27 tD2 p37', 'D31-28 tD2 p39'], 'D31-27, D31-28 auto part'],
    D_tD4: [['F3', 'F14', 'F17'], ['D31-36 tD4 p24', 'D31-20 tD4 p38', 'tD4 p44'], 'D31-36, C31-39 (D31-20 «۷۰٪ باران/۳۰٪ برف» is the dayConf31 rewrite), tD4 p44'],
    A_s05: [['F9'], ['A30-14 s05 p21'], 'A30-14'],
    A_aA4: [['F9'], ['A30-14 aA4 p8'], 'A30-14'],
    B_oB1: [['F18', 'F9'], ['B31·D32 oB1 p37'], 'B31·D32'] };
  let OFF = null;
  const chk = (c, m) => { const n = OFF && OFF.names.filter(x => String(m).indexOf(x) === 0)[0]; if (n) { if (!c) OFF.fail[n] = 1; return; } if (!c) errors.push(m); };
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(n) >= 0;
  /* سطرهای صفحه پس از نخستین پیامِ او که با re می‌خواند (تا پیامِ بعدیِ او)، در همهٔ سشن‌ها */
  const ST = (R) => R.page.evaluate(() => { const o = { turns: [], fc: APP.S.all('fcast').filter(x => !x.sample).map(x => ({ q: x.q, p: x.p, due: x.due || '', out: x.outcome || '' })) };
    APP.S.all('achat').forEach(se => { const M = se.msgs || []; M.forEach((m, i) => { if (m.role !== 'user') return; const sys = []; for (let j = i + 1; j < M.length && M[j].role !== 'user'; j++) if (M[j].role === 'sys') sys.push(String(M[j].text)); o.turns.push({ u: String(m.text), sys }); }); });
    return o; });
  const at = (S, re) => S.turns.filter(t => re.test(t.u));
  const J = (x) => JSON.stringify(x).slice(0, 900);
  const rp = async (name, fn) => { const Q = REOPEN31[name]; if (!Q || !want(name)) return rp0(name, fn);
    await rp0(name, fn, Q[0]);
    OFF = { names: Q[1], fail: {} }; try { await rp0(name, fn); } finally { const o = OFF; OFF = null; Q[1].forEach(n => { if (!o.fail[n]) errors.push(n + ' :: quarantined (' + Q[0].join('+') + ', ' + Q[2] + ') but it still passes with the flag off'); }); } };
  const rp0 = async (name, fn, q31) => { if (!want(name)) return; let R = null;
    try { R = await replayRun(b, name, { rich: false, q31: q31 || [] }); const S = await ST(R); await fn(S, R); ran.push(name); } catch (e) { errors.push(name + ' — exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close().catch(() => { }); };

  // B31·D18 — bp2 p12 «هشتاد درصد مطمئنم. راستش …» ⇒ «اطمینانِ کدام پیامد؟» (نه 🎯 با متنِ «هشتاد درصد مطمئنم»)
  await rp('B_bp2', async (S) => { const t = at(S, /^هشتاد درصد مطمئنم/)[0];
    chk(t && t.sys.some(x => /^🎯 «۸۰ درصد» — اطمینانِ کدام پیامد؟/.test(x)) && !S.fc.some(f => /هشتاد|۸۰ درصد/.test(f.q)), 'B31·D18 bp2 p12 :: ' + J(t)); });

  // A31-7 / A31-8 / A31-9 — s01 p55–p59
  await rp('A_s01', async (S) => { const f7 = S.fc.filter(f => f.q === 'صاحبخونه سرِ امضا میاد')[0];
    chk(f7 && f7.p === 80 && !(at(S, /^الان ۸۰ درصد مطمئنم که صاحبخونه/)[0] || { sys: [] }).sys.some(x => /موعدِ داوری|امروز/.test(x) && /صاحبخونه سرِ امضا/.test(x)), 'A31-7 s01 p55: «الان ۸۰٪» makes no due «امروز» :: ' + J([f7, at(S, /^الان ۸۰ درصد مطمئنم که صاحبخونه/)]));
    for (const re of [/^فکر کنم الان صاحبخونه داره/, /^پنجشنبه\. فکر کنم ۹۰ درصد/]) { const t = at(S, re)[0]; chk(t && !t.sys.some(x => /نتیجه‌اش معلوم شده|پرسشِ داوری بی‌جواب/.test(x)), 'A31-8 s01 :: ' + J(t)); }
    chk(S.fc.some(f => f.q.replace(/\s+/g, ' ') === 'آخرِ قرارداد ودیعه رو کامل پس میدن' && f.p === 90) && S.fc.some(f => /^وامِ ماشین رو زودتر تسویه می/.test(f.q) && f.p === 40), 'A31-9 s01 p59: two 🎯 :: ' + J(S.fc)); });

  // C31-38 / C31-39 / C31-40 / C31-41 — pwC2 p32, p37–p38, p41, p44
  await rp('C_pwC2', async (S) => {
    chk(at(S, /پس شد\.$/)[0] && at(S, /پس شد\.$/)[0].sys.some(x => /⇐ شد/.test(x)) && !at(S, /پس شد\.$/)[0].sys.some(x => /بی‌جواب ماند — چیزی داوری نشد/.test(x)), 'C31-38 pwC2 p32 :: ' + J(at(S, /پس شد\.$/)));
    const q = S.fc.filter(f => /امتحانِ آمارم رو قبول میشم/.test(f.q)), n = S.fc.filter(f => /نمره‌م بالای ۱۸/.test(f.q));
    chk(q.length === 1 && q[0].p === 80 && n.length === 1 && n[0].p === 40 && at(S, /^جمعه ۶۰ درصد/)[0].sys.some(x => /^🎯 موعدِ این پیش‌بینی «جمعه امتحانِ آمارم/.test(x)) && !S.fc.some(f => f.q === 'امتحان رو قبول میشم'), 'C31-39/C30-20 pwC2 p37–p38 :: ' + J([S.fc.filter(f => /امتحان|نمره/.test(f.q)), at(S, /^جمعه ۶۰ درصد/)]));
    chk(S.fc.some(f => /همکارم فردا زنگ بزنه/.test(f.q) && f.p === 40), 'C31-40 pwC2 p41 :: ' + J(S.fc));
    chk(S.fc.some(f => f.q === 'فردا بارون بیاد' && f.out === 'نشد') && at(S, /^بارون نه\.$/)[0].sys.some(x => /⇐ نشد/.test(x)), 'C31-41 pwC2 p44 :: ' + J(at(S, /^بارون نه/))); });

  // D31-24 — tD1 p23, p33
  await rp('D_tD1', async (S) => { for (const re of [/^کارتن‌های پارکت:/, /^برگردیم به پارکت\./]) { const t = at(S, re)[0]; chk(t && !t.sys.some(x => /پارکت تا آخرِ آذر نصب میشه.*(?:نتیجه‌اش معلوم شده|شد یا نشد)|پرسشِ داوری بی‌جواب/.test(x)), 'D31-24 tD1 :: ' + J(t)); } });

  // D31-20 / D31-27 / D31-28 — tD2 p16, p36, p37, p39–p40
  await rp('D_tD2', async (S) => {
    const t16 = at(S, /^۸۰ درصد مطمئنم کارگرها/)[0], t36 = at(S, /^۷۰ درصد مطمئنم کارتن‌ها روی هم/)[0];
    chk(t16 && t16.sys.filter(x => /^🎯 ثبت شد/.test(x)).length === 2 && t36 && t36.sys.some(x => /^🎯 ثبت شد/.test(x) && /حدودِ ۴۰ تا/.test(x)), 'D31-20 tD2 p16/p36 :: ' + J([t16, t36]));
    chk(at(S, /^کارتن‌ها رو شمردم: ۴۲/)[0].sys.some(x => /این ۴۲ «حدودِ ۴۰» حساب می‌شود؟/.test(x)), 'D31-27 tD2 p37 :: ' + J(at(S, /^کارتن‌ها رو شمردم/)));
    const t39 = at(S, /^اون داوریِ پیش‌بینیِ باربری/)[0], t40 = at(S, /^نه ببخشید، اشتباه کردم؛ همون درسته، شد/)[0];
    chk(t39 && t39.sys.some(x => /^↩ داوریِ 🎯 «باربری/.test(x) && /«شد» ⇒ «نشد»/.test(x)) && !t39.sys.some(x => /کدام پیش‌بینی/.test(x)) && t40 && t40.sys.some(x => /«نشد» ⇒ «شد»/.test(x)) && S.fc.some(f => /^باربری/.test(f.q) && f.out === 'شد'), 'D31-28 tD2 p39–p40 :: ' + J([t39, t40])); });

  // D31-20 / D31-36 — tD4 p24, p37, p38, p44
  await rp('D_tD4', async (S) => {
    chk(at(S, /برمی‌گردونه/)[0].sys.some(x => /برمی‌گردونه» — چند درصد مطمئنی؟/.test(x)), 'D31-36 tD4 p24 :: ' + J(at(S, /برمی‌گردونه/)));
    chk(at(S, /^۸۰ درصد مطمئنم داروخونه/)[0].sys.some(x => /^🎯 ثبت شد/.test(x) && /نسخه‌م آماده باشه/.test(x)), 'D31-20 tD4 p37 :: ' + J(at(S, /^۸۰ درصد مطمئنم داروخونه/)));
    chk(S.fc.some(f => f.q === 'جمعه بارون میاد' && f.p === 70) && S.fc.some(f => f.q === 'جمعه برف میاد' && f.p === 30), 'D31-20 tD4 p38 «۷۰٪ باران/۳۰٪ برف» :: ' + J(S.fc));
    chk(S.fc.some(f => /داروخونه فردا بازه/.test(f.q) && f.out === 'شد') && S.fc.some(f => /نسخه‌م آماده باشه/.test(f.q) && f.out === 'نشد'), 'tD4 p44 (D31-20 consequence) :: ' + J(S.fc)); });

  // A30-14 / A31-29 — s05 p18, p21; aA4 p8
  await rp('A_s05', async (S) => { chk(S.fc.some(f => f.q.replace(/\s+/g, ' ') === 'تا آخرِ ماه ظرفیتِ گروهیش پر میشه'), 'A30-14 s05 p21 :: ' + J(S.fc));
    chk(at(S, /^اون یکی پیش‌بینیم درست درنیومد/)[0].sys.some(x => /رضا/.test(x) && /⇐ نشد/.test(x)), 'A31-29 s05 p18 :: ' + J(at(S, /^اون یکی پیش‌بینیم/))); });
  await rp('A_aA4', async (S) => { chk(S.fc.length === 1 && S.fc[0].q === '۱۵ سانت اضافه بماند' && S.fc[0].out === 'شد', 'A30-14 aA4 p8 :: ' + J(S.fc)); });

  // A31-41 — oA1 p22; B31·D46 — nB1
  await rp('A_oA1', async (S) => { const t = at(S, /^جمعه شد: دیروز مدیرم/)[0]; chk(t && !t.sys.some(x => /موعدِ پیش‌بینی بی‌جواب ماند/.test(x)), 'A31-41 oA1 p22 :: ' + J(t)); });
  await rp('B_nB1', async (S) => { const t = at(S, /^سلام، امروز شنبه‌ست و نصب تموم شد/)[0]; chk(t && t.sys.some(x => /نصب تا عصرِ شنبه.*⇐ شد/.test(x)) && !t.sys.some(x => /موعدِ پیش‌بینی بی‌جواب ماند/.test(x)), 'B31·D46 nB1 :: ' + J(t)); });

  // B31·D32 / B31·D33 / B29·D2 — oB1 p37, p42 (+ 📜 ِ مسئله‌ها)
  const DOS = (R) => R.page.evaluate(() => (APP.liveAll ? APP.liveAll() : []).map(r => ({ pid: r.p.id, t: r.p.title, f: APP.dossier(r.p.id).events.filter(e => e.k === 'fcast').map(e => e.lines[0]) })));
  await rp('B_oB1', async (S, R) => { chk(S.fc.some(f => f.q === 'بیداری ۶ روز از ۷' && f.p === 70) && S.fc.some(f => f.q === 'شامِ سبک ۵ شب از ۷' && f.p === 70), 'B31·D32 oB1 p37 :: ' + J(S.fc));
    chk(!S.fc.some(f => /چرا جمله‌های پیش‌بینیم/.test(f.q)), 'B31·D33 oB1 p42: a question is no 🎯 :: ' + J(S.fc));
    const D = await DOS(R); chk(D.some(x => /بی‌خوابی/.test(x.t) && x.f.length) && D.some(x => /بیداری/.test(x.t) && x.f.length), 'B29·D2 oB1 📜 :: ' + J(D)); });
  for (const n of ['B_nB2', 'B_dB2', 'B_aB3']) await rp(n, async (S, R) => { const D = await DOS(R); chk(D.length && D.every(x => x.f.length), 'B29·D2 ' + n + ' 📜 of the live problem has its 🎯 :: ' + J(D)); });

  // D31-38 — s31 🧠: Brier ِ کالیبراسیونِ برگه‌ها با ممیزِ فارسی
  await rp('D_s31', async (S, R) => { const m = await R.page.evaluate(async () => { try { APP.ASSIST.toggle(false); } catch (e) { } APP.go('mind'); await new Promise(r => setTimeout(r, 800)); return [...document.querySelectorAll('#main .mind-tech-cal, #main .mind-fc-cal')].map(e => e.textContent).join(' | '); });
    chk(m && /Brier/.test(m) && !/[۰-۹0-9]\.[۰-۹0-9]/.test(m), 'D31-38 s31 🧠 Brier :: ' + m.slice(0, 400)); });

  await b.close();
  console.log('ran: ' + ran.join(', '));
  if (errors.length) { console.log('FAIL test_tour1_r31_forecast_replay (' + errors.length + ')\n- ' + errors.join('\n- ')); process.exit(1); }
  console.log('PASS test_tour1_r31_forecast_replay');
})();
