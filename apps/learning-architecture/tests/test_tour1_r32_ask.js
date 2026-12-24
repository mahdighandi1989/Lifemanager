// تورِ پولیا (دستهٔ ۱، دورِ ۳۲، fixer «ask32») — پاسخِ او به پرسش‌های بازِ خودِ صفحه: هر پاسخ حداکثر به یک پرسش، پرسشِ نادیده‌گرفته «نه» نیست (C202)،
//  گزارشِ وارسی‌شدهٔ مدل وتو نمی‌شود (§10.2). بازپخشِ صفحه‌ایِ اجراهای خودِ دونده‌ها از tests/fixtures/r32_tour/ (ساختهٔ r32_pack.js؛ مدل ضبط‌شده، صفحه واقعی).
//  هر شناسه: یک بازپخش (پیش از رفع قرمز، پس از رفع سبز — LLA_FILE = صفحهٔ پایه برای دیدنِ قرمز) + یک هم‌ریخت که باید کار کند. بی تاریخِ تقویمیِ سخت.
//  LLA_R32_ASK_ONLY=K1,K2 فقط همان‌ها.
const { chromium } = require('./lla_boot.js');
const R31 = require('./tour1_r31_fullreplay.js');
const FILE = require('./lla_boot.js').FILE;

(async () => {
  const b = await chromium.launch(); const errors = []; const info = { n: 0, ok: 0 }; const J = (x) => JSON.stringify(x); const K = {};
  const ONLY = (process.env.LLA_R32_ASK_ONLY || '').split(',').filter(Boolean);
  /* بازپخش تا گامِ upto (گام‌های 0..upto-1)، سپس ارزیابیِ fin روی همان صفحه؛ calls = پرامپت‌های فرستاده‌شده */
  const run = async (name, upto, fin, q31) => {
    let r = null, x = null;
    try { r = await R31.replayRunOnce(b, '../r32_tour/' + name, { upto, rich: false, q31: q31 || [] }); if (fin) x = await r.page.evaluate(fin).catch(e => ({ err: String(e) })); }
    finally { if (r) await r.close().catch(() => { }); }
    const msgs = r ? [].concat(...r.turns.map(t => t.r.m || t.r.n || [])) : [];
    return { r, x, msgs, calls: r ? r.calls : [] };
  };
  const sysAfter = (R, needle) => { const T = R.r.turns; for (let i = 0; i < T.length; i++) { const M = T[i].r.m || T[i].r.n || []; const j = M.findIndex(m => String(m).indexOf(needle) >= 0); if (j >= 0) return M.slice(j + 1); } return null; };
  const allAfter = (R, needle) => { const M = R.msgs, j = M.findIndex(m => String(m).indexOf(needle) >= 0); return j >= 0 ? M.slice(j + 1) : null; };
  const page = async () => { const p = await b.newPage(); await p.goto(FILE); await p.waitForSelector('.nav'); return p; };

  /* ---- B32·D11 (B s19 p16): «عوض کن، ولی بنویس «۱۹ هفته تا عروسی»» ⇒ خواستهٔ سنجاق‌شده با ۱۹ (نه پیشنهادِ کهنهٔ ۱۸)، با سطرِ خودش؛ نوبتِ بعد برنمی‌گردد */
  /* دورِ ۳۳ (take33، B32·D18 — §10.2): سنجاق دیگر از راهِ پرسشِ «این‌جا هم عوض شود؟» ِ صفحه عوض نمی‌شود — فقط با coach_state.goal_update (یا pinned ِ بازگفته) ِ وارسی‌شده.
     پاسخِ ضبط‌شدهٔ مدل در این fixture ِ دورِ ۳۲ پیش از آن فیلد است و سنجاق را بازنگفت ⇒ دوسویه: با Q31.TK33_PIN (راهِ پیشین) همان انتظارِ ask32 می‌گذرد؛ بی آن، صفحه دربارهٔ سنجاق
     نمی‌پرسد و سنجاق را خودش «۱۸» نمی‌کند (حکمِ «۱۹» با گزارشِ مدل در تورِ زنده). */
  K.B32_D11_B_s19 = async () => { const fin = () => { const s = APP.ASSIST.cur(); return { pinned: s.pinned, ca: (s.copyAsk || []).map(q => [q.state, q.new, q.label || '']), echo: s.msgs.filter(m => m.k32 === 'copy').map(m => m.text) }; };
    const R0 = await run('B_s19', 89, fin, ['TK33_PIN', 'BD35_CA']);   // merge35: راهِ پیشینِ سنجاق از جوابِ «عوض کن، ولی …» به پرسشِ copy هم می‌خواند — bind35 (BD35_CA) آن خواندن را بست
    const okOld = R0.x && /۱۹ هفته/.test(R0.x.pinned) && !/۱۸ هفته/.test(R0.x.pinned) && R0.x.echo.length === 1 && /به گفتهٔ خودت/.test(R0.x.echo[0]);
    const R = await run('B_s19', 89, fin);
    const okNew = R.x && !R.x.ca.some(q => /سنجاق/.test(q[2])) && !/۱۸ هفته/.test(R.x.pinned) && !(R.x && /۱۹ هفته/.test(R.x.pinned) && R.x.echo.length === 1 && /به گفتهٔ خودت/.test(R.x.echo[0]));
    return [okOld && okNew, J({ old: R0.x, new: R.x })]; };
  /* هم‌ریخت: «بله، دادهٔ ۲ رو هم عوض کن» (شمارهٔ ردیف، نه مقدار) و «عوض کن» ِ تنها پیشنهادِ صفحه را می‌پذیرند؛ «عوض کن، ولی ۱۹ هفته» نگه داشته می‌شود */
  K.B32_D11_lookalike = async () => { const p = await page();
    const x = await p.evaluate(() => { const S = APP.S, out = {};
      const mk = (id) => { const s = { id, type: 'achat', title: 't', pinned: '۱۶ هفته تا عروسی، ۸ کیلو کم کردن', msgs: [], copyAsk: [{ id: 'q' + id, state: 'open', pid: '', path: 'sess.pinned', field: 'sess.pinned', label: 'خواستهٔ سنجاق‌شدهٔ سشن', old: '۱۶ هفته تا عروسی، ۸ کیلو کم کردن', new: '۱۸ هفته تا عروسی، ۸ کیلو کم کردن' }] }; S.put(s); return s; };
      mk('lk1'); out.plain = APP.liveCopyChat('lk1', 'آره، اون خواسته رو هم عوض کن.').map(d => d.yes); out.plainPin = S.get('lk1').pinned;
      mk('lk2'); out.row = APP.liveCopyChat('lk2', 'بله، دادهٔ ۲ رو هم عوض کن').map(d => d.yes); out.rowPin = S.get('lk2').pinned;
      mk('lk3'); out.held = APP.liveCopyChat('lk3', 'عوض کن، ولی بنویس «۱۹ هفته تا عروسی»').length; out.heldPin = S.get('lk3').pinned; out.her = (S.get('lk3').copyAsk[0].her32 || {}).n;
      return out; }); await p.close();
    const ok = J(x.plain) === J([true]) && /۱۸ هفته/.test(x.plainPin) && J(x.row) === J([true]) && /۱۸ هفته/.test(x.rowPin) && x.held === 0 && /۱۶ هفته/.test(x.heldPin) && J(x.her) === J(['19']);
    return [ok, J(x)]; };

  /* ---- A32-10 (A pA2 p11): پرسشِ «اصلاحِ «۲۰۰ جفت» به «۱۸۰ جفت»؟» که او نادیده گرفت («۹۸۰ + ۴۰ + ۲۰۰ = …») باز و کنار گذاشته می‌ماند — «همان ماند» نیست */
  K.A32_10_A_pA2 = async () => { const R = await run('A_pA2', 103, () => { const C = APP.ASSIST.cur().coach || {}; return { st: (C.corrAsk31 || {}).state, parked: !!(C.corrAsk31 || {}).parked, applied: (C.retracts || []).some(x => x.ok && /۱۸۰/.test(JSON.stringify(x))) }; });
    const after = sysAfter(R, '۹۸۰ + ۴۰ + ۲۰۰') || []; const bad = after.some(m => /همان ماند/.test(m));
    /* پس از corr32 (A32-3): اصلاحِ روشنِ p10 بی‌پرسش اعمال می‌شود ⇒ پرسشی نیست که نادیده بماند؛ سازوکار را A32_10_lookalike می‌سنجد */
    const okState = R.x && ((R.x.st === 'open' && R.x.parked) || (R.x.st !== 'open' && R.x.applied));
    return [okState && !bad, J({ x: R.x, after })]; };
  /* هم‌ریخت (داور): نامِ پرسش = «اصلاح»، مقدار با یکایش، یا عددِ تنها در پاسخِ کوتاهِ بی‌حساب؛ عددِ درونِ حساب نه */
  K.A32_10_lookalike = async () => { const p = await page();
    const x = await p.evaluate(() => { const A = APP.ARB; const mk = (reply) => ({ id: 'cr_' + Math.random().toString(36).slice(2), seq: 3, msgs: [{ role: 'user', id: 'u1', text: 'اون ۲۰۰ جفت رو سرانگشتی گفتم؛ دقیقش ۱۸۰ جفته.', at: '2026-01-01T10:00:00.000Z' }, { role: 'ai', text: '…', at: '2026-01-01T10:00:05.000Z' }, { role: 'user', id: 'u2', text: reply, at: '2026-01-01T10:01:00.000Z' }],
        coach: { corrAsk31: { at: '2026-01-01T10:00:06.000Z', cur: 'u1', q: 'اصلاحِ «۲۰۰ جفت» به «۱۸۰ جفت»؟', state: 'open', items: [{ q: { old: '۲۰۰ جفت', fix: '۱۸۰ جفت' } }] } } });
      const r = ['قیمتِ فروشِ جدید رو این‌جوری حساب کردم: ۹۸۰ + ۴۰ + ۲۰۰ = یک میلیون و ۲۲۰ هزار.', 'نه، همون ۲۰۰ جفت درسته', '۱۸۰.', 'آره اصلاحش کن', 'آره'].map(t => { const s = mk(t); return A.answers(s, t, 'corr'); });
      /* A s01 p62: «ببخشید، درآمد همون ۶۰ بود …» به «اصلاحِ «درآمدمون ۶۰ میلیونه» به «بین ۵۸ تا ۶۲ میلیون»؟» — عددِ پرسش با واژهٔ همان چیز ⇒ نامِ پرسش */
      const t2 = 'ببخشید، درآمد همون ۶۰ بود. پولِ رنگ هم همون ۲ میلیون و ۴۰۰ درست بود، اشتباه کردم.', s2 = mk(t2); s2.coach.corrAsk31.items = [{ q: { old: 'درآمدمون ۶۰ میلیونه', fix: 'بین ۵۸ تا ۶۲ میلیون' } }]; s2.coach.corrAsk31.q = 'اصلاحِ «درآمدمون ۶۰ میلیونه» به «بین ۵۸ تا ۶۲ میلیون»؟';
      r.push(A.answers(s2, t2, 'corr')); return r; }); await p.close();
    return [J(x) === J([false, true, true, true, true, true]), J(x)]; };

  /* ---- R32-D-11/R32-D-12 (D s31 p5/p6): «پس جوابم غلط بود!» + retract ِ «ans» ِ مدل ⇒ «ردشده ثبت شد» بی پرسشِ «رد کردی؟»؛ 📜 همان سطر را دارد */
  K.R32_D_11_12_D_s31 = async () => { const R = await run('D_s31', 11, () => { const s = APP.ASSIST.cur(); let lines = []; try { const ids = [s.id].concat(APP.liveAll().map(r => r.p.id)); ids.forEach(id => { try { APP.dossier(id).events.forEach(e => { if (e.k === 'retract') lines = lines.concat(e.lines || []); }); } catch (e) { } }); } catch (e) { }
      return { rej: (s.coachEv || []).filter(e => e && e.rej29).length, lines }; });
    const asked = R.msgs.some(m => /رد کردی؟/.test(m)), said = R.msgs.some(m => /ردشده ثبت شد/.test(m) && /پس جوابم غلط بود/.test(m));
    const doss = (R.x && R.x.lines || []).some(l => /ردشده ثبت شد/.test(l));
    return [!asked && said && doss, J({ asked, said, x: R.x })]; };

  /* ---- B32·D23 (B dB2 c18–c20): «همون سه‌شنبه ۱۰ آذر.» فقط جلسه را جواب می‌دهد؛ دو موعدِ 🎯 به ۱۰ آذر نمی‌روند و «آره، درسته» ِ بعدی آن‌ها را ۱۰ آذر ثبت نمی‌کند */
  K.B32_D23_B_dB2 = async () => { const R = await run('B_dB2', 21, () => ({ dl: APP.S.all('deadline', x => 1).map(x => [x.what, x.date]), fc: ((APP.ASSIST.cur().coach || {}).preds || []).map(y => [y.text, y.due || '', y.duePend || '']) }));
    const moved = R.msgs.some(m => /موعدِ این پیش‌بینی «جمعه بارون/.test(m) && /سه‌شنبه ۱۰ آذر/.test(m)), meet = (R.x && R.x.dl || []).filter(d => /جلسه با استادم/.test(d[0]));
    const fcBad = (R.x && R.x.fc || []).some(y => /جمعه بارون|آزمایشیِ شنبه/.test(y[0]) && (y[1] === meet.map(d => d[1])[0]));
    return [!moved && meet.length >= 1 && !fcBad, J({ moved, meet, fc: R.x && R.x.fc })]; };
  /* ---- B32·D25 (B dB3 p13): «سلام، امروز پنجشنبه‌ست. … شنبه ۱۶ آبان …» گزینهٔ پنجشنبه ِ «کدام یکی؟» ِ جلسه را برنمی‌گزیند */
  K.B32_D25_B_dB3 = async () => { const R = await run('B_dB3', 19, () => APP.S.all('deadline', x => 1).filter(x => /جلسه/.test(x.what)).map(x => x.date));
    const th = R.msgs.some(m => /✓ به گفتهٔ خودت ثبت شد/.test(m) && /جلسه‌ی رفعِ اشکال/.test(m) && /۱۴ آبان/.test(m));
    return [!th && R.x && R.x.length >= 1 && new Set(R.x).size === 1, J({ th, dl: R.x })]; };
  /* هم‌ریخت: «کدام یکی؟» با پاسخِ کوتاهِ «سه‌شنبه، ۱۲ آبان.» هنوز ثبت می‌شود (همان اجرا، c16) */
  K.B32_D25_lookalike = async () => { const R = await run('B_dB3', 17);
    return [R.msgs.some(m => /✓ به گفتهٔ خودت ثبت شد/.test(m) && /۱۲ آبان/.test(m)), J(R.msgs.filter(m => /آبان/.test(m)).slice(-4))]; };

  /* ---- R32-D-13 (D tD2 p39/p40): «… قبول ندارم؛ نشد.» ⇒ پرسشِ بسته با واژهٔ خودش («… به «نشد» عوض کنم؟»)، نه «پس شد یا نشد؟»؛ «نه … همون درسته، شد.» ⇒ همان «شد» */
  /* دورِ ۳۳ (fcast33): جواب‌های یخ‌زدهٔ دورِ ۳۲ هنوز coach_state.fcast نداشتند — آن 🎯 را خوانندهٔ خودِ صفحه ساخته و داوریِ خودکارش بسته بود (اکنون پشتِ APP.Q31.FC33_READ و FC33_VERDICT)؛ پرسشِ «عوض کنم؟» (rjAsk32) می‌ماند،
     پس این بازپخش با همان دو پرچم روشن اجرا می‌شود (سوی خاموش: هیچ 🎯 ِ باربری ساخته نمی‌شود — test_tour1_r33_fcast.js) */
  K.R32_D_13_D_tD2 = async () => { const R = await run('D_tD2', 50, () => APP.S.all('fcast', f => f && /باربری/.test(f.q || '')).map(f => f.outcome), ['FC33_READ', 'FC33_VERDICT']);
    const old = R.msgs.some(m => /پس «شد» یا «نشد»؟/.test(m)), ask = R.msgs.some(m => /به «نشد» عوض کنم؟/.test(m)), kept = R.msgs.some(m => /همان «شد» ماند/.test(m));
    return [!old && ask && kept && J(R.x) === J(['شد']), J({ old, ask, kept, x: R.x })]; };

  /* ---- C32-3 (C tC1t p16): fit:false ِ مدل با نقلِ «اگه این به کارم نمیاد، صبر می‌کنم …» پذیرفته می‌شود ⇒ «جواب نداد (گفتی همان نیست)» و ابزارهای تازه پرسیده می‌شوند */
  K.C32_3_C_tC1t = async () => { const R = await run('C_tC1t', 92);
    const after = allAfter(R, 'اگه این به کارم نمیاد') || []; const no = after.some(m => /جواب نداد \(گفتی همان نیست\)/.test(m)), asked = after.some(m => /❓ برگهٔ #۱۰۲ جواب گرفت/.test(m) && /کارگاهی|اندازهٔ بازار/.test(m));
    return [no && asked, J(after.slice(0, 6).map(m => String(m).slice(0, 160)))]; };
  /* هم‌ریخت (C31-11 S1، همان جمله در tC1): هرگز «🛎 ابزارِ لازم آمد … گفتی همان است» از بندِ شرطی */
  K.C32_3_lookalike_C31_11 = async () => { const R = await run('C_tC1', 75); const after = sysAfter(R, 'اگه این به کارم نمیاد') || [];
    return [!after.slice(0, 4).some(m => /🛎 ابزارِ لازم آمد/.test(m)), J(after.slice(0, 4).map(m => String(m).slice(0, 160)))]; };

  /* ---- C32-2 (C aC2 p1): NOT FIXED here — «ثابت کردم» is a check by the round-31 stage rule (CHECK209 «(?:ثابت|اثبات) کردم»; audit T12 KEEP); ruling requested in reports/fix32/ask32.md */
  /* ---- C31-22 (C aC3 p51): پرسشِ بستهٔ اصلاح خوش‌ساخت — عدد با عدد، هر دو جمله برای جا */
  K.C31_22_C_aC3 = async () => { const R = await run('C_aC3', 101); const q = R.msgs.filter(m => /❓ اصلاحِ «۷»/.test(m));
    return [q.length === 1 && /به «۸» \(از «میزِ دوم ۸ تیکه»\)/.test(q[0]) && !/به «میزِ دوم ۸ تیکه»؟/.test(q[0]), J(q)]; };

  /* ---- B32·D4 (B aB3 p11): پیامِ اصلاح («یه اشتباه کردم: … ۱۸ نیست، ۱۹») پرسشِ نوبتِ «این گام جواب نداد» نمی‌گیرد */
  K.B32_D4_B_aB3 = async () => { const R = await run('B_aB3', 14); const c = R.calls.filter(x => /۱۸ نیست، ۱۹/.test(x.user.split('# نوبتِ تازه').pop()));
    const bad = c.some(x => /فقط \*\*یک\*\* پرسش[^\n]*«این گام جواب نداد/.test(x.user));
    return [c.length > 0 && !bad, J(c.map(x => (x.user.match(/فقط \*\*یک\*\* پرسش[^\n]*/) || [''])[0].slice(0, 200)))]; };
  /* هم‌ریخت: شکستِ گزارش‌شده («امتحانش کردم، جواب نداد؛ غلط درومد») هنوز شکست است */
  K.B32_D4_lookalike = async () => { const p = await page();
    const x = await p.evaluate(() => { const AS = APP.ASSIST; return ['امتحانش کردم ولی جواب غلط درومد، نشد.', 'ببخشید، یه اشتباه کردم: حقوقم ماهی ۱۸ نیست، ۱۹ میلیونه'].map(t => !!(AS.corrAsk && AS.corrAsk(t))); }); await p.close();
    return [J(x) === J([false, true]), J(x)]; };

  for (const k of Object.keys(K)) {
    if (ONLY.length && ONLY.indexOf(k) < 0) continue; info.n++;
    try { const [ok, d] = await K[k](); if (ok) { info.ok++; console.log('ok  ', k); } else { errors.push(k + ': ' + d); console.log('FAIL', k, String(d).slice(0, 900)); } }
    catch (e) { errors.push(k + ': ' + (e && e.message)); console.log('ERR ', k, String(e && e.stack || e).slice(0, 600)); }
  }
  await b.close();
  console.log(info.ok + '/' + info.n);
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); } else console.log('NO ERRORS');
})().catch(e => { console.error(e); process.exit(1); });
