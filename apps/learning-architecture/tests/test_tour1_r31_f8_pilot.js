// تورِ پولیا، دستهٔ ۱، دورِ ۳۱ — پایلوتِ F8 (اصلاح‌ها؛ نقشهٔ راه §10.2؛ STATE «OWNER DECISIONS 2026-12-20» گامِ ۳).
//  گزارشِ retract ِ مدل تصمیم می‌گیرد؛ دروازه‌های واژه‌ای (F8-1 CORR20، F8-2 پرسش، F8-3 خطای دیگری، F8-4 REJ29، F8-5 olds ِ rooKon20، F8-8 selfCorr ِ a38) با APP.Q31.F8_*
//  قرنطینه‌اند. هر بند دو بار سنجیده می‌شود: پرچم‌ها خاموش (رفتارِ تازه: پرسشِ بسته، جوابِ او از راهِ داور) و روشن (رفتارِ پیشین دست‌نخورده: رد) — دوسویه، هرگز حذف.
//  + جوابِ او به پرسش (بله ⇒ همان گزارش اعمال می‌شود و سطرِ صفحه حرفِ خودش را بازمی‌گوید؛ نه ⇒ هیچ تغییر؛ پاسخِ نامربوط ⇒ پرسش کنار می‌رود)
//  + وارسی با رکوردها: key ِ ناموجود ⇒ «کدام؟»، یکای ناهم‌خانواده ⇒ پرسش.
//  + (اختیاری، ONLY=fresh یا FRESH=1) جواب‌های تازهٔ یخ‌زدهٔ مدل (variants/F8_PILOT_R31/replies.json) روی ۱۳ موقعیتِ واقعیِ دورِ ۳۱ — شمارِ رده‌ها.
const { chromium } = require('./lla_boot.js');
const BOOT = require('./lla_boot.js');
const ALL_ON = { F8_1: true, F8_2: true, F8_3: true, F8_4: true, F8_5: true, F8_8: true };
const T0 = '2026-10-17';
async function page(b, q31) {
  const ctx = await b.newContext(); if (q31) await ctx.addInitScript('window.__llaQ31=' + JSON.stringify(q31) + ';');
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await p.route('**/fonts.googleapis.com/**', r => r.abort());
  await p.goto(BOOT.FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(200);
  await p.evaluate(T0 => {
    APP.S.loaded = true; window.__q = []; window.__day = T0; window.__noNav = true; APP.today = () => window.__day;
    APP.HOST = { report: async () => ({ id: 'sh1', number: 1 }), sheets: async () => [], sheet: async () => null, note: async () => ({ ok: true }), remind: async () => ({ ok: true }), unremind: async () => ({ ok: true }), mail: async () => ({ status: 'sent' }) };
    window.__calls = [];
    APP.callAI = async (sys, user, opts) => { __calls.push(String(user || '')); let r = __q.shift(); const t = r === undefined ? { reply: 'باشه.', status: 'related', memory: 'm', actions: [] } : r; const text = JSON.stringify(t); return opts && opts.withMeta ? { text, files: [] } : text; };
    window.__turn = async (text, actions) => { __q.push({ reply: 'باشه.', status: 'related', memory: 'm', actions: actions || [] }); await APP.ASSIST.send(text); __q.length = 0; };
    window.__fresh = () => { APP.go('home'); localStorage.removeItem('lla.assist.cur'); const s = APP.ASSIST.newSession(); __q.length = 0; return s.id; };
    window.__st = () => { const s = APP.ASSIST.cur(), C = s.coach || {}, U = (s.msgs || []).filter(m => m.role === 'user'); const lastU = U[U.length - 1];
      return { ret: (C.retracts || []).map(x => ({ cur: x.cur, ok: !!x.ok, err: x.err || '', ask31: x.ask31 || '', keyMiss31: x.keyMiss31 || '' })), ask: C.corrAsk31 ? { q: C.corrAsk31.q, state: C.corrAsk31.state, ans: C.corrAsk31.ans || null, parked: !!C.corrAsk31.parked } : null,
        sys: (s.msgs || []).filter(m => m.role === 'sys').map(m => String(m.text || '')), rej29: (s.coachEv || []).filter(e => e && e.rej29).length, note: C.retNote ? { ask31: C.retNote.ask31 || '', refused: C.retNote.refused || [], ch: C.retNote.ch || [] } : null,
        last: APP.ASSIST.msgId(lastU), lastPrompt: __calls[__calls.length - 1] || '', stmt: C.stmt || '' }; };
  }, T0);
  return { p, errs, close: () => ctx.close() };
}
(async () => {
  const b = await chromium.launch(); const errors = [], info = {};
  const chk = (c, m) => { if (!c) errors.push(m); };
  const RT = (msg, fix, extra) => ({ do: 'coach_state', retract: Object.assign({ msg, fix, what: 'fact', key: 'datum:عرض' }, extra || {}) });
  const PROB = 'مسئله: حیاطی به طولِ ۸ متر و عرضِ ۵ متر داریم؛ محیطش چند متر است؟';
  for (const mode of ['off', 'on']) {
    const P = await page(b, mode === 'on' ? ALL_ON : null), p = P.p, ON = mode === 'on';
    const turn = (t, a) => p.evaluate(([t, a]) => __turn(t, a), [t, a || []]);
    const st = () => p.evaluate(() => __st());
    const flags = await p.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(APP.Q31).filter(([k]) => /^F8_/.test(k)))));
    chk(flags === JSON.stringify(ON ? ALL_ON : { F8_1: false, F8_2: false, F8_3: false, F8_4: false, F8_5: false, F8_8: false }), mode + ': APP.Q31.F8_* read at load ' + flags);

    /* F8-1: بازگوییِ عددِ تازه بی هیچ واژهٔ اصلاح (CORR20 نمی‌خورد)؛ گزارشِ مدل نقل‌هایش درست است */
    await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره، طولش ۸.');
    await turn('عرضِ حیاط ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]);
    let s1 = await st(); const r1 = s1.ret[s1.ret.length - 1] || {};
    if (ON) chk(!r1.ok && /نشانهٔ اصلاح/.test(r1.err) && !s1.ask, 'F8-1 on: CORR20 gate refuses as before ' + JSON.stringify(r1));
    else { chk(!r1.ok && r1.ask31 === 'confirm' && s1.ask && s1.ask.state === 'open' && /اصلاحِ «۵» به «۴ متر»؟/.test(s1.ask.q), 'F8-1 off: no correction word ⇒ one closed question, nothing changed ' + JSON.stringify([r1, s1.ask]));
      info.ask_line = s1.sys.slice(-2);
      /* «آره» ⇒ داور به همین پرسش می‌بندد؛ همان گزارش اعمال می‌شود و سطرِ صفحه حرفِ خودش را بازمی‌گوید */
      await turn('آره.'); const s1b = await st();
      chk(s1b.ask && s1b.ask.state === 'yes' && s1b.ask.ans && s1b.ask.ans.t === 'آره.', 'F8 answer: «آره» to the page\'s own question is stored as yes (her words) ' + JSON.stringify(s1b.ask));
      chk(s1b.ret.some(x => x.ok), 'F8 answer: after «آره» the model report is applied (retracts ok) ' + JSON.stringify(s1b.ret));
      chk(s1b.sys.some(t => /به گفتهٔ خودت: «آره\.»/.test(t)), 'F8 answer: the page line echoes her words ' + JSON.stringify(s1b.sys.slice(-2)));
      chk(/# اصلاحی که صفحه انجام داد \(همین نوبت/.test(s1b.lastPrompt), 'F8 answer: the model hears the applied correction in the same turn');
      /* پرسیدنِ دوباره در نوبتِ بعد نیست */
      await turn('خب محیطش چند میشه؟'); const s1c = await st(); chk(s1c.ask.state === 'yes', 'F8 answer: a closed ask is not reopened ' + JSON.stringify(s1c.ask)); }

    /* «نه» ⇒ هیچ تغییر */
    if (!ON) { await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
      await turn('عرضِ حیاط ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]); await turn('نه، همون ۵ درسته.'); const s2 = await st();
      chk(s2.ask && s2.ask.state === 'no' && !s2.ret.some(x => x.ok), 'F8 answer: «نه» ⇒ stored no, nothing applied ' + JSON.stringify([s2.ask, s2.ret]));
      chk(s2.sys.some(t => /«۵» همان ماند/.test(t) && /به گفتهٔ خودت: «نه، همون ۵ درسته\.»/.test(t)), 'F8 answer: «نه» line echoes her words ' + JSON.stringify(s2.sys.slice(-2)));
      /* پاسخِ نامربوط ⇒ پرسش کنار می‌رود، چیزی ثبت نمی‌شود */
      await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
      await turn('عرضِ حیاط ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]); await turn('راستی فردا باید برم خرید.'); const s3 = await st();
      /* دورِ ۳۲ (ask32، A32-10، C202): پرسشِ نادیده‌گرفته باز و کنار گذاشته (parked) می‌ماند — نه lapsed، نه «نه»؛ چیزی ثبت نمی‌شود */
      chk(s3.ask && s3.ask.state === 'open' && s3.ask.parked && !s3.ret.some(x => x.ok), 'F8 answer: an unrelated reply answers nothing (parked, nothing stored) ' + JSON.stringify(s3.ask));
      /* جوابی که هر دو مقدار را نام می‌برد و بله/نه ندارد ⇒ ناروشن: بسته می‌شود، چیزی ثبت نمی‌شود، و در نوبتِ بعد دوباره به آن بسته نمی‌شود */
      await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
      await turn('عرضِ حیاط ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]); await turn('با ۵ محیط ۲۶ میشه، با ۴ میشه ۲۴.'); const s3b = await st();
      await turn('آره.'); const s3c = await st();
      /* دورِ ۳۲ (ask32): عددهای بی یکا در جملهٔ بلند نامِ پرسش نیستند ⇒ پرسش parked (نه unclear)؛ همان قول: چیزی ثبت نمی‌شود و «آره» ِ بعدی به آن بسته نمی‌شود */
      chk(s3b.ask && (s3b.ask.state === 'unclear' || (s3b.ask.state === 'open' && s3b.ask.parked)) && !s3b.ret.some(x => x.ok) && s3c.ask.state === s3b.ask.state && !s3c.ret.some(x => x.ok) && !(s3c.ask.ans && s3c.ask.ans.pol), 'F8 answer: a reply naming both values without yes/no stores nothing and a later «آره» does not bind to it ' + JSON.stringify([s3b.ask, s3c.ask])); }

    /* F8-1 با واژهٔ اصلاح ⇒ مستقیم پذیرفته (هر دو حالت) */
    await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
    await turn('اشتباه گفتم: عرضش ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]); let s4 = await st();
    chk(s4.ret.length && s4.ret[s4.ret.length - 1].ok && !s4.ask, mode + ': a verified report with a correction word is accepted without a question ' + JSON.stringify(s4.ret));

    /* F8-3: «تو اشتباه گفتی» ⇒ روشن: رد؛ خاموش: پرسش */
    await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
    await turn('تو اشتباه گفتی، عرضش ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]); let s5 = await st(); const r5 = s5.ret[s5.ret.length - 1] || {};
    if (ON) chk(!r5.ok && /دستیار یا دیگری/.test(r5.err), 'F8-3 on: OTHER_ERR19b refuses as before ' + JSON.stringify(r5));
    else chk(!r5.ok && r5.ask31 === 'confirm' && s5.ask && s5.ask.state === 'open', 'F8-3 off: «تو اشتباه گفتی» with a verified report ⇒ closed question ' + JSON.stringify(r5));

    /* F8-2: جملهٔ اصلاح پرسشی است */
    await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
    await turn('عرضش ۴ متره؟', [RT('عرضش ۵ متره', '۴ متر', { old: '۵' })]); let s6 = await st(); const r6 = s6.ret[s6.ret.length - 1] || {};
    if (ON) chk(!r6.ok && /(?:پرسش است|نشانهٔ اصلاح)/.test(r6.err), 'F8-2 on: refused as before ' + JSON.stringify(r6));
    else chk(!r6.ok && r6.ask31 === 'confirm', 'F8-2 off: question shape ⇒ closed question, not a refusal ' + JSON.stringify(r6));

    /* F8-5: old ِ مدل در آن پیام نیست ⇒ خاموش: «کدام؟» (بی ذخیره)؛ روشن: «منظورش روشن نیست» */
    await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
    await turn('اشتباه گفتم، عرضش ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۷' })]); let s7 = await st(); const r7 = s7.ret[s7.ret.length - 1] || {};
    if (ON) chk(!r7.ok && /منظورش روشن نیست/.test(r7.err), 'F8-5 on: refused as before ' + JSON.stringify(r7));
    else chk(!r7.ok && /کدام عدد را اصلاح می‌کنی؟/.test(r7.err) && r7.ask31 === 'which' && !s7.ask, 'F8-5 off: the model old not in her message ⇒ «کدام؟», nothing stored ' + JSON.stringify(r7));

    /* key ِ ناموجود ⇒ «کدام؟» (خاموش)؛ یکای ناهم‌خانواده ⇒ پرسش */
    if (!ON) { await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
      await turn('اشتباه گفتم، عرضش ۴ متره.', [RT('عرضش ۵ متره', '۴ متر', { old: '۵', key: 'plan:pl9' })]); let s8 = await st(); const r8 = s8.ret[s8.ret.length - 1] || {};
      chk(r8.ok && /pl9/.test(r8.keyMiss31 || ''), 'key: a key that binds to no record neither asks nor blocks — the verified quote binds; the miss is recorded ' + JSON.stringify(r8));
      await p.evaluate(() => __fresh()); await turn(PROB); await turn('عرضش ۵ متره.');
      await turn('اشتباه گفتم، عرضش ۵ کیلوئه.', [RT('عرضش ۵ متره', '۵ کیلو', { old: '۵ متر' })]); let s9 = await st(); const r9 = s9.ret[s9.ret.length - 1] || {};
      chk(!r9.ok && (r9.ask31 === 'confirm' || /همان مقدارِ پیشین/.test(r9.err)), 'unit: «۵ متر» ⇒ «۵ کیلو» is never applied silently ' + JSON.stringify(r9)); }

    /* مقدارِ «درست» ِ گزارش عدد ندارد («جوابم ۲۴» ⇐ «غلط»، پس‌گرفتن) و جمله پرسشی است ⇒ خاموش: «… را پس می‌گیری؟»، هرگز «اصلاحِ … به «غلط»؟» */
    if (!ON) { await p.evaluate(() => __fresh()); await turn('مسئله: ۴ ضربدر ۶ چند است؟'); await turn('جوابم ۲۴ ـه.');
      await turn('جوابم غلط بود؟', [{ do: 'coach_state', retract: { msg: 'جوابم ۲۴', what: 'ans', fix: 'غلط' } }]); const s12 = await st(); const r12 = s12.ret[s12.ret.length - 1] || {};
      chk(!r12.ok && r12.ask31 === 'confirm' && s12.ask && s12.ask.q === '«جوابم ۲۴» را پس می‌گیری؟', 'take-back shape: a fix with no number for a numeric old asks «… را پس می‌گیری؟» ' + JSON.stringify([r12, s12.ask])); }

    /* F8-4: «پس جوابم غلط بود» با guess_res ِ مدل ⇒ ردشده به گزارشِ مدل، بی rej29 ِ صفحه (خاموش)؛ روشن: rej29 ِ صفحه */
    await p.evaluate(() => __fresh()); await turn('مسئله: ۵ به توانِ ۲ چند است؟'); await turn('جوابم ۲۵ است.', [{ do: 'coach_state', ans: ['جوابم ۲۵ است'] }]);
    await turn('دوباره حساب کردم، ۳۹ شد. پس جوابم غلط بود!', [{ do: 'coach_state', retract: { msg: 'جوابم ۲۵ است', fix: '۳۹', what: 'ans', key: 'ans', old: '۲۵' }, guess_res: { id: 'g1', res: 'refuted' } }]);
    let s10 = await st(); const r10 = s10.ret[s10.ret.length - 1] || {};
    if (ON) chk(!r10.ok && /رد شد/.test(r10.err), 'F8-4 on: REJ29 refuses (page store path) ' + JSON.stringify(r10));
    else chk(!r10.ok && /guess_res/.test(r10.err) && s10.rej29 === 0, 'F8-4 off: refutation comes from the model guess_res, the page stores no rej29 ' + JSON.stringify([r10, s10.rej29]));

    /* F8-4 بی guess_res ِ مدل ⇒ خاموش: پرسشِ «نتیجهٔ … را خودت رد کردی؟» (نه «اصلاح … به …»)؛ «آره» ⇒ فقط «ردشده به گفتهٔ خودت»، نوشته‌اش بازنویسی نمی‌شود (C142/C74) */
    /* دورِ ۳۲ (ask32، R32-D-11): retract ِ «ans» ِ خودِ مدل همان ردِ نتیجهٔ خودش است ⇒ بی پرسش ثبت می‌شود (هرگز بازنویسی)؛ دوسویه: ASK32_REJ روشن ⇒ همان پرسشِ پایلوت */
    if (!ON) { await p.evaluate(() => __fresh()); await turn('مسئله: ۵ به توانِ ۲ چند است؟'); await turn('جوابم ۲۵ است.', [{ do: 'coach_state', ans: ['جوابم ۲۵ است'] }]);
      await turn('دوباره حساب کردم، ۳۹ شد. پس جوابم غلط بود!', [{ do: 'coach_state', retract: { msg: 'جوابم ۲۵ است', fix: '۳۹', what: 'ans', key: 'ans', old: '۲۵' } }]);
      const s13n = await st(); chk(!(s13n.ask && s13n.ask.state === 'open') && !s13n.ret.some(x => x.ok) && s13n.sys.some(t => /ردشده ثبت شد.*نوشته‌ات همان می‌ماند — به گفتهٔ خودت: «پس جوابم غلط بود!»/.test(t)) && !s13n.sys.some(t => /رد کردی؟/.test(t)), 'F8-4 off + model «ans» (ask32): her refutation stored without a question, never rewritten ' + JSON.stringify([s13n.ask, s13n.ret.slice(-1), s13n.sys.slice(-1)])); }
    if (!ON) { const P2 = await page(b, { ASK32_REJ: true }), p = P2.p; const turn = (t, a) => p.evaluate(([t, a]) => __turn(t, a), [t, a || []]); const st = () => p.evaluate(() => __st());
      await p.evaluate(() => __fresh()); await turn('مسئله: ۵ به توانِ ۲ چند است؟'); await turn('جوابم ۲۵ است.', [{ do: 'coach_state', ans: ['جوابم ۲۵ است'] }]);
      await turn('دوباره حساب کردم، ۳۹ شد. پس جوابم غلط بود!', [{ do: 'coach_state', retract: { msg: 'جوابم ۲۵ است', fix: '۳۹', what: 'ans', key: 'ans', old: '۲۵' } }]);
      const s13 = await st(); chk(s13.ask && /^نتیجهٔ «جوابم ۲۵ است» را خودت رد کردی؟$/.test(s13.ask.q), 'F8-4 off, no guess_res: the closed question is about refuting, not rewriting ' + JSON.stringify(s13.ask));
      await turn('آره.'); const s14 = await st(); chk(s14.ask && s14.ask.state === 'yes' && !s14.ret.some(x => x.ok) && s14.sys.some(t => /ردشده ثبت شد.*نوشته‌ات همان می‌ماند — به گفتهٔ خودت: «آره\.»/.test(t)), 'F8-4 off: «آره» stores only her refutation, never rewrites ' + JSON.stringify([s14.ask, s14.ret.slice(-1), s14.sys.slice(-1)])); await P2.close(); }

    /* F8-8 (a38): liveRetractChat ِ مستقیم (بی تصمیمِ a27 در همان پیام) */
    const r11 = await p.evaluate(() => { const sid = __fresh(); const s = APP.S.get(sid); s.msgs.push({ role: 'user', text: 'عرضش ۵ متره.', at: '2026-10-17T10:00:00.000Z' }); s.msgs.push({ role: 'user', text: 'عرضِ حیاط ۴ متره.', at: '2026-10-17T10:01:00.000Z' }); APP.S.put(s);
      const v = APP.liveRetractCheck(sid, { msg: 'عرضش ۵ متره', fix: '۴ متره', old: '۵' }, 'عرضِ حیاط ۴ متره.'); const w = APP.liveRetractCheck(sid, { msg: 'عرضش ۵ متره', fix: '۴ متره', old: '۵', _her31: true }, 'عرضِ حیاط ۴ متره.'); return [v.ok, v.err || '', v.ask31 || '', w.ok]; });
    if (ON) chk(!r11[0] && /نشانهٔ اصلاح/.test(r11[1]) && !r11[3], 'F8-8 on: selfCorr gate refuses as before ' + JSON.stringify(r11));
    else chk(!r11[0] && r11[2] === 'confirm' && r11[3] === true, 'F8-8 off: no sign ⇒ ask (not a refusal); her «بله» (_her31) ⇒ accepted ' + JSON.stringify(r11));

    P.errs.forEach(e => errors.push(mode + ' ' + e)); await P.close();
  }
  /* جواب‌های تازهٔ یخ‌زدهٔ مدل (ابزارِ tour1_r31_f8_pilot.js) — شمارِ رده‌ها؛ فقط با FRESH=1 (بازپخشِ ۱۳ اجرا، کند) */
  if (process.env.FRESH) { const { run } = require('./tour1_r31_f8_pilot.js'); const o = await run(process.env.FRESH_OUT || ''); info.fresh = o.sum;
    o.res.forEach(r => { if (!r.used) errors.push('fresh ' + r.id + ': the frozen reply was not used (prompt key not matched)'); }); }
  await b.close();
  console.log(JSON.stringify(info));
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS test_tour1_r31_f8_pilot');
})();
