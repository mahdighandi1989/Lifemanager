// تورِ پولیا دورِ ۳۶ — fix36b: چهار نقصِ FILTER36 روی merge36 (reports/fix36/merge36_filter.md). قرمزِ نخست = همین آزمون روی ساختِ 3eadec08؛ هر مورد با هم‌شکلِ منفی و دو سوی پرچمش.
//  D1 FX36_RETRY: ارسالِ دوبارهٔ اصلاحِ ردشده (۲٫۵ ⇒ ۳ هکتار، رد در p28 چون نقل از همان پیام بود) کنارِ اصلاحِ تازهٔ همین پیام (۶ ⇒ ۷ میلی‌متر، p29) — هر قلم با پیامِ خودش؛ هر دو ترتیبِ آرایه
//      و دو شکلِ «دو کنش» ⇒ هر دو اصلاح می‌نشینند و در p30 «آره، همون ۱۸۰ درسته» هرگز «۱۰۰ ⇒ ۱۸۰» ِ پذیرفته ثبت نمی‌شود (۳ هکتار × ۷ میلی‌متر = ۲۱۰). قلمِ ردشده کنارِ قلمِ نشسته
//      به خودش (یک سطر) و به پرامپتِ بعد می‌رسد. پرچم روشن ⇒ راهِ merge36.
//  D2 FX36_LEDGER: همان ارسالِ دوباره دفترِ «کارِ پیشینِ تو» را با پیامِ اصلاح به‌روز می‌کند — گام‌های ۱، ۲، ۳، ۷، ۸ کهنه، مثلِ راهِ مستقیم.
//  D3 FX36_REVB: A tA1 t77 — مدل «بازنگری» (ph b) و صفحه از همین پیام درس/پرسشِ کمک‌کرده/سلیقه ثبت کرد ⇒ «بازنگری +» و ردیفِ بازنگریِ «کارنامهٔ ذهن» ۸۰٪ (۳/۳)، هرچند مرحلهٔ صفحه
//      هنوز «اجرای طرح» بود (bind36 BN36_STAGE همان می‌ماند). هم‌شکلِ منفی: ph b بی ثبتِ بازنگریِ صفحه ⇒ هیچ.
//  W1 FX36_PDONE: A oA1 t63 — plan_done ای که شناسه‌اش هیچ برنامهٔ بازی نیست ⇒ راهِ پیشین (پرسشِ «همان … بود؟ انجام شد؟»)، نه «دید و نبست». هم‌شکل: plan_done ِ برنامهٔ باز ⇒ بسته، بی پرسش.
// بازپخش از tests/fixtures/r35_tour (pwC1) و tests/fixtures/r31_tour (tA1، oA1)؛ ساعتِ نمونه‌های ساختگی از «امروزِ» اجرا (بی تاریخِ ثابت).
const { chromium } = require('./lla_boot.js');
const path = require('path');
const fs = require('fs');
const FILE = 'file://' + (process.env.LLA_FILE || path.join(__dirname, '..', 'dist', 'learning-architecture.html'));
const SRC = fs.readFileSync(path.join(__dirname, 'test_tour1_r29_dates_bank.js'), 'utf8');
const HELPERS = eval('(' + SRC.split('const HELPERS = ')[1].split('\n};\n')[0] + '\n})');
const FX35 = path.join(__dirname, 'fixtures', 'r35_tour'), FX31 = path.join(__dirname, 'fixtures', 'r31_tour');
/* tour1_r31_fullreplay.js reads LLA_FX_DIR once at require time ⇒ one fresh module per fixture dir */
const RP = {}; const replayFor = (fx) => { if (!RP[fx]) { process.env.LLA_FX_DIR = fx; const k = require.resolve('./tour1_r31_fullreplay.js'); delete require.cache[k]; RP[fx] = require('./tour1_r31_fullreplay.js').replayRun; } return RP[fx]; };
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const T0 = (() => { const d = new Date(); d.setUTCHours(6, 30, 0, 0); return d.getTime(); })();
(async () => {
  let b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = []; let n = 0;
  const X = (name, ok, x) => { n++; if (!ok) errors.push(name + ' :: ' + JSON.stringify(x).slice(0, 1600)); else console.log('ok  ' + name); };
  const want = (k) => !ONLY.length || ONLY.includes(k);
  const replay = async (fx, run, upto, flags) => replayFor(fx)(b, run, { rich: false, upto, q31: flags });

  /* ---------- D1 / D2: r35 C_pwC1 تا p28 (ردِ «۳ هکتار»)، سپس p29 و p30 با گزارش‌های تزریقی ---------- */
  const A = { msg: '۲٫۵ هکتاره', key: 'datum:مساحت', what: 'fact', fix: '۳ هکتار', old: '۲٫۵ هکتار' };
  const D = { msg: '۶ میلی‌متره', key: 'datum:نیاز', what: 'fact', fix: '۷ میلی‌متر', old: '۶ میلی‌متر' };
  const U29 = 'و نیازِ روزانه هم ۶ نبود، ۷ میلی‌متره.', U30 = 'آره، همون ۱۸۰ درسته.';
  const pw = async (flags, seq) => { const R = await replay(FX35, 'C_pwC1', 84, flags);
    try { return await R.page.evaluate(async (seq) => { const out = []; let ACT = [], cap = '';
      APP.callAI = async (sys, user, opts) => { cap = String(user); const t = JSON.stringify({ reply: 'باشه.', status: 'related', memory: 'm', actions: ACT }); return opts && opts.withMeta ? { text: t, files: [] } : t; };
      const base = { do: 'coach_state', ph: 'e', said: [], ans: [], stuck: false, fail: false, role: 'self' };
      for (const [txt, acts] of seq) { ACT = acts.map(r => Object.assign({}, base, r ? { retract: r } : {}));
        const s = APP.ASSIST.cur(), n0 = s.msgs.length; await APP.ASSIST.send(txt); for (let i = 0; i < 80 && APP.ASSIST.busy(); i++) await new Promise(z => setTimeout(z, 100));
        const S2 = APP.ASSIST.cur(), C2 = S2.coach || {}; let pr = null;
        try { const pg = S2.lprob && APP.S.get('eprog_' + S2.lprob), P = pg && pg.solve && pg.solve.live && pg.solve.live.prior; pr = P ? P.steps.filter(x => x.stale).map(x => x.n + ':' + x.stale.fix) : null; } catch (e) { }
        const blk = (cap.match(/# اصلاحی که صفحه[^\n]*\n[^#]*/g) || []).join('\n');
        out.push({ sys: S2.msgs.slice(n0 + 1).filter(m => m.role === 'sys').map(m => String(m.text || '')), ok: (C2.retracts || []).filter(r => r.ok).map(r => r.fix), stale: pr, blk }); }
      return out; }, seq); } finally { await R.close().catch(() => { }); } };
  const LAND = (t, f) => t.ok.includes(f);
  const ACC180 = (t) => t.sys.some(x => /پذیرفتی — «۱۰۰ ⇒ ۱۸۰»/.test(x));
  const S210 = (r) => r.some(t => t.sys.some(x => /۱۰۰ ⇒ ۲۱۰/.test(x)));
  if (want('D1')) {
    /* هر عضوِ فهرست یک کنشِ coach_state است؛ عضوِ آرایه = یک کنش با retract ِ آرایه */
    for (const [nm, acts] of [['[A,D]', [[A, D]]], ['[D,A]', [[D, A]]], ['two actions [D],[A]', [D, A]], ['two actions [A],[D]', [A, D]]]) {
      const r = await pw([], [[U29, acts], [U30, [null]]]);
      X('D1 ' + nm + ': both corrections land at p29 (3 ha against her p28 correction, 7 mm against p29)', LAND(r[0], '۳ هکتار') && LAND(r[0], '۷ میلی‌متر'), r[0]);
      X('D1 ' + nm + ': p30 «آره، همون ۱۸۰ درسته» never records «۱۰۰ ⇒ ۱۸۰» as accepted; the current value ۱۰۰ ⇒ ۲۱۰ is what the page names', !ACC180(r[1]) && S210(r), r); }
    { const r = await pw([], [[U29, [[Object.assign({}, A, { fix: '۴ هکتار' }), D]]], ['باشه.', [null]]]);
      X('D1 look-alike: an item refused beside a landed one reaches her (one plain line) and the next prompt', LAND(r[0], '۷ میلی‌متر') && !LAND(r[0], '۴ هکتار') && r[0].sys.some(x => /اصلاحِ «۴ هکتار» انجام نشد/.test(x)) && /این اصلاح‌ها انجام نشد[^\n]*۴ هکتار/.test(r[1].blk), r); }
    { const r = await pw([], [[U29, [D]], ['باشه.', [null]]]);
      X('D1 look-alike: a refused re-send that the model did not send this turn stays in the next prompt (one more turn)', LAND(r[0], '۷ میلی‌متر') && /این اصلاح‌ها انجام نشد[^\n]*۳ هکتار/.test(r[1].blk) && /از او نپرس/.test(r[1].blk), r); }
    { const r = await pw(['FX36_RETRY'], [[U29, [[A, D]]], [U30, [null]]]);
      X('D1 FX36_RETRY on: the merge36 path (the whole report checked against the refused message ⇒ 7 mm lost, «۱۰۰ ⇒ ۱۸۰» accepted)', !LAND(r[0], '۷ میلی‌متر') && ACC180(r[1]), r); }
  }
  if (want('D2')) {
    const ST = (t) => JSON.stringify((t.stale || []).filter(x => /۳ هکتار/.test(x)).map(x => +x.split(':')[0]).sort((p, q) => p - q));
    { const r = await pw([], [['باشه.', [A]]]);
      X('D2: the re-send that lands marks steps 1, 2, 3, 7, 8 of «کارِ پیشینِ تو» stale (3 ha) and says so to her, as on the direct path', ST(r[0]) === '[1,2,3,7,8]' && r[0].sys.some(x => /در «کارِ پیشینِ تو» نشست: گام‌های ۳، ۷، ۸، ۱، ۲ کهنه شدند/.test(x)), r); }
    { const r = await pw([], [[U29, [[A, D]]]]);
      X('D2 with D1: in the mixed turn the 3 ha steps are stale too', ST(r[0]) === '[1,2,3,7,8]', r); }
    { const r = await pw(['FX36_LEDGER'], [['باشه.', [A]]]);
      X('D2 FX36_LEDGER on: the merge36 path (the re-send lands, the ledger is not marked)', LAND(r[0], '۳ هکتار') && ST(r[0]) === '[]', r); }
  }

  /* ---------- D3: r31 A_tA1 تا t84 (کارنامهٔ ذهن) ---------- */
  if (want('D3')) {
    const tA = async (flags, extra) => { const R = await replay(FX31, 'A_tA1', 92, flags);
      try { const e84 = (R.turns.filter(t => t.c === 84)[0] || { r: {} }).r.e || '';
        const ev = await R.page.evaluate(async (extra) => { const s = APP.ASSIST.cur(), les = (s.msgs || []).filter(m => m.role === 'user' && /^درسم:/.test(String(m.text || '')))[0];
          const o = { b: (s.coachEv || []).filter(e => e.ph === 'b' && e.how === 'ans' && !e.wd && les && e.msg === APP.ASSIST.msgId(les)).length };
          if (extra) { const n0 = (s.coachEv || []).filter(e => e.ph === 'b' && !e.wd).length;
            APP.callAI = async (sys, user, opts) => { const t = JSON.stringify({ reply: 'باشه.', status: 'related', memory: 'm', actions: [{ do: 'coach_state', ph: 'b', said: [], ans: ['b2'], stuck: false, fail: false, role: 'self' }] }); return opts && opts.withMeta ? { text: t, files: [] } : t; };
            await APP.ASSIST.send('فکر کنم همین روش رو برای کیتِ بعدی هم به کار ببرم.'); for (let i = 0; i < 80 && APP.ASSIST.busy(); i++) await new Promise(z => setTimeout(z, 100));
            o.extra = (APP.ASSIST.cur().coachEv || []).filter(e => e.ph === 'b' && !e.wd).length - n0; }
          return o; }, extra);
        return { e84: String(e84).split('\n').filter(l => /^بازنگری\t/.test(l)), ev }; } finally { await R.close().catch(() => { }); } };
    { const r = await tA([], true);
      X('D3: her lesson at t77 (model ph b, review recorded by the page from that message) counts as the review answer ⇒ «بازنگری» ۸۰٪ (۳/۳) in «کارنامهٔ ذهن»', r.ev.b === 1 && r.e84.some(l => /۸۰٪ \(۳\)\t۳ از ۳/.test(l)), r);
      X('D3 look-alike: ph b with no review content recorded by the page from that message adds no review answer', r.ev.extra === 0, r); }
    { const r = await tA(['FX36_REVB'], false);
      X('D3 FX36_REVB on: the merge36 path (۷۵٪ (۲/۲))', r.ev.b === 0 && r.e84.some(l => /۷۵٪ \(۲\)\t۲ از ۲/.test(l)), r); }
  }

  /* ---------- W1: r31 A_oA1 t63 + نمونهٔ ساختگی ---------- */
  if (want('W1')) {
    /* راهِ پیشین = همان راهِ نامزدِ «انجام شد»: یا پرسشِ بستهٔ «… همان ⟨کار⟩ بود؟ انجام شد؟»، یا — چون ردیفِ «روزش گذشت — انجام شد؟» ِ همان کار پس از پیامِ پیشینش در «امروز» نشان داده
       شده بود (merge36 M36_R3) — بستن با سطرِ ✓ ِ حرفِ خودش. هرگز «دید و نبست» (هیچ سطری) */
    const ASK63 = (l) => l.some(x => /همان «پنج‌شنبه رسماً جواب می‌دم» بود؟ انجام شد؟/.test(x) || /^sys: ✓ به «فاصله‌ش این بود[^»]*» ِ خودت «انجام شد»: «پنج‌شنبه رسماً جواب می‌دم»/.test(x));
    const oA = async (flags) => { const R = await replay(FX31, 'A_oA1', 63, flags); try { const t = R.turns.filter(x => x.c === 63)[0] || { r: {} }; return (t.r.m || []).filter(x => /^sys:/.test(x)); } finally { await R.close().catch(() => { }); } };
    { const l = await oA([]); X('W1: A oA1 t63 — plan_done {pl3} names no open plan ⇒ unverifiable ⇒ the old path: the ask, or the R3 close of the «امروز» row she was shown, with her own words — not «seen, not closed»', ASK63(l), l); }
    { const l = await oA(['FX36_PDONE']); X('W1 FX36_PDONE on: the merge36 path (seen, not closed ⇒ no line)', !ASK63(l), l); }
    const syn = async (good) => { const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'Asia/Tehran' }); const p = await ctx.newPage(); p.on('pageerror', e => errors.push('pageerror: ' + e.message));
      try { await p.route('**/fonts.googleapis.com/**', r => r.abort()); await p.clock.install({ time: new Date(T0) }); await p.goto(FILE); await p.waitForSelector('.nav'); await p.waitForTimeout(150); await p.evaluate(HELPERS);
        await p.evaluate(async () => { const t0 = 'پس‌فردا به مادربزرگ زنگ می‌زنم'; await __say(t0, 'خب.', __plan(t0)); await __say('آره'); });
        await p.clock.setSystemTime(new Date(T0 + 3 * 864e5));
        return await p.evaluate(async (good) => { const s = __cur(), id = ((s.plans || []).filter(q => /مادربزرگ/.test(q.text))[0] || {}).id, n0 = __sys().length;
          await __say('به مادربزرگ زنگ زدم، حالش خوبه', 'خب.', [__cs({ plan_done: { id: good ? id : 'pl999', done: true } })]);
          return { l: __sys().slice(n0), pl: __pl(), rep: (__cur().coach || {}).csRep36 || null }; }, good); } finally { await ctx.close().catch(() => { }); } };
    const ASKG = (l) => l.some(x => /همان «پس‌فردا به مادربزرگ زنگ می‌زنم» بود؟ انجام شد؟/.test(x));
    { const r = await syn(false); X('W1 synthetic: plan_done with an id of no open plan ⇒ the one closed ask, plan open', r.rep && r.rep.pdBad === true && ASKG(r.l) && r.pl.some(q => /مادربزرگ/.test(q.text) && q.state === 'open'), r); }
    { const r = await syn(true); X('W1 look-alike: plan_done naming the open plan closes it, no ask', !(r.rep && r.rep.pdBad) && !ASKG(r.l) && r.pl.some(q => /مادربزرگ/.test(q.text) && q.state === 'done'), r); }
  }

  await b.close();
  console.log(errors.length ? 'ERRORS (' + errors.length + '/' + n + '):\n' + errors.join('\n') : 'NO ERRORS (' + n + ' checks)');
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
