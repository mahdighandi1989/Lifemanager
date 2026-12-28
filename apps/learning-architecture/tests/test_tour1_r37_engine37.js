// REBUILD37 · engine37 replay suite — the correction / take-back / stale / proposal engine (a50_engine37.js) over the recorded round-36 turns.
//  Each case replays the frozen run (tests/fixtures/r36_tour, packed by r36_pack.js from T/round36X) up to the turn of the finding and reads the
//  page's own lines to her after that turn. Expected behaviour comes from the finding's stated need, not from today's output.
//  Red-first: on the base build (6c809fa7, no a50_engine37.js) every DEFECT check is red and every LOOK-ALIKE check green; on this branch all green.
//  Two-sided flag: RB37_ENGINE37_OLD set ⇒ the old path (the defect comes back) — checked per case.
//  ONLY=A36-4,R35-D-10 … runs a subset.
const { chromium } = require('./lla_boot.js');
const path = require('path');
/* tour1_r31_fullreplay.js reads LLA_FX_DIR once at require time ⇒ one fresh module per fixture dir («r31:NAME» = tests/fixtures/r31_tour) */
const RP = {}; const replayFor = (d) => { if (!RP[d]) { process.env.LLA_FX_DIR = path.join(__dirname, 'fixtures', d); const k = require.resolve('./tour1_r31_fullreplay.js'); delete require.cache[k]; RP[d] = require('./tour1_r31_fullreplay.js').replayRun; } return RP[d]; };
const dirOf = (n) => /^r31:/.test(n) ? ['r31_tour', n.slice(4)] : ['r36_tour', n];
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const want = (k) => !ONLY.length || ONLY.includes(k);
const fx = (n) => { const [d, m] = dirOf(n); return require(path.join(__dirname, 'fixtures', d, m + '.json')); };
const stepOf = (n, pat) => { const S = fx(n).steps; for (let i = 0; i < S.length; i++) if (S[i] && S[i].say && S[i].say.indexOf(pat) >= 0) return i + 1; throw new Error(n + ': no step «' + pat + '»'); };
(async () => {
  const b = await chromium.launch({ args: ['--disable-dev-shm-usage'] }); const errors = []; let n = 0, nd = 0, nl = 0;
  const open = [];   /* kind O = a defect instance of the family that this rebuild does NOT fix yet: counted (remaining instances), never fails the run */
  const X = (kind, name, ok, x) => { if (kind === 'O') { if (!ok) { open.push(name); console.log('OPEN [O] ' + name + ' :: ' + JSON.stringify(x).slice(0, 600)); } else console.log('ok  [O] ' + name); return; }
    n++; if (kind === 'D') nd++; else if (kind === 'L') nl++; if (!ok) errors.push('[' + kind + '] ' + name + ' :: ' + JSON.stringify(x).slice(0, 1400)); else console.log('ok  [' + kind + '] ' + name); };
  /* replay NAME up to the step of the last pattern; return, per pattern, the page's sys lines after that user message (until her next message) */
  const run = async (name, pats, flags, ex) => { const upto = Math.max.apply(null, pats.map(p => stepOf(name, p)));
    const [dd, nn] = dirOf(name); const R = await replayFor(dd)(b, nn, { rich: false, upto, q31: flags || [] });
    try { return await R.page.evaluate(([pats, ex]) => { const s = APP.ASSIST.cur(), M = s.msgs || [], out = {}; if (ex) { try { out.ex = eval(ex); } catch (e) { out.ex = 'ERR ' + e.message; } }
        pats.forEach(p => { let i = -1; for (let k = M.length - 1; k >= 0; k--) if (M[k].role === 'user' && String(M[k].text || '').indexOf(p) >= 0) { i = k; break; }
          const L = []; if (i >= 0) for (let k = i + 1; k < M.length && M[k].role !== 'user'; k++) if (M[k].role === 'sys') L.push(String(M[k].text || '')); out[p] = L; });
        return out; }, [pats, ex || '']); } finally { await R.close().catch(() => { }); } };
  const has = (L, re) => (L || []).some(x => re.test(x)), none = (L, re) => !(L || []).some(x => re.test(x));
  const OLD = ['RB37_ENGINE37_OLD'];

  /* ---- A36-4 (S2, A s06 p15–p16): take-back of a correction that was only a pending ❓ ---- */
  if (want('A36-4')) { const P10 = 'آره ۸ تا می‌مونه', P15 = 'نه، اون ۸ تا لایسنس رو پس می‌گیرم', P16 = 'آره، ۵۰ − ۴۲ = ۸';
    const r = await run('A_s06', [P10, P15, P16]);
    X('D', 'A36-4 p15: the pending ask is withdrawn, nothing changes (no new correction of her line, no stale proposals)', has(r[P15], /↩ اصلاحِ «۸ تا» را پس گرفتی — هنوز ثبت نشده بود/) && none(r[P15], /اصلاح شد: شرط به حرفِ خودت|۵۶ ⇒ ۴۹|۵۰ ⇒ ۴۳|⟳ کهنه/), r[P15]);
    X('D', 'A36-4 p16: «همون ۸ درسته» = her yes to the original ask ⇒ 8 lands; 42 (= 6 × 7 servers) is not its dependant', has(r[P16], /✓ اصلاح شد: [^\n]*«۸»/) && none(r[P16], /۴۲ ⇒ ۴۸/), r[P16]);
    X('L', 'A36-4 look-alike p10: the said-correction still gets its one closed ask', has(r[P10], /اصلاحِ «۷ تا» به «۸ تا»؟/), r[P10]);
    const o = await run('A_s06', [P15], OLD);
    X('F', 'A36-4 RB37_ENGINE37_OLD: the old path (new correction of her line)', has(o[P15], /اصلاح شد: شرط به حرفِ خودت: «۷»/), o[P15]); }

  /* ---- R35-D-10 (S2, D dp2 p9–p10): a time correction across units ---- */
  if (want('R35-D-10')) { const P9 = 'تو سؤال ۱۰ ثانیه نبود، یه دقیقه بود', P10 = 'یه دقیقه هم نه، نیم دقیقه', P11 = 'سرعتش هم ۷۲ کیلومتر بر ساعت نبود';
    const r = await run('D_dp2', [P9, P10, P11]);
    X('D', 'R35-D-10 p9: ۱۰ ثانیه ⇐ یه دقیقه ⇒ 200 m becomes 1200 m (one unit), never 20', has(r[P9], /۲۰۰ ⇒ ۱۲۰۰/) && none(r[P9], /۲۰۰ ⇒ ۲۰(?![۰-۹])/), r[P9]);
    X('D', 'R35-D-10 p10: ½ minute ⇒ 600, never 10', has(r[P10], /۲۰۰ ⇒ ۶۰۰/) && none(r[P10], /۲۰۰ ⇒ ۱۰(?![۰-۹])/), r[P10]);
    X('L', 'R35-D-10 look-alike p11: the speed correction (km/h ⇒ m/s) still lands', has(r[P11], /اصلاح شد/), r[P11]);
    const o = await run('D_dp2', [P9], OLD);
    X('F', 'R35-D-10 RB37_ENGINE37_OLD: the old path (200 ⇒ 20)', has(o[P9], /۲۰۰ ⇒ ۲۰(?![۰-۹])/), o[P9]); }

  /* ---- B36·D5 (S2, B nB3 p12–p13, arm s): re-send of a take-back refused for a quote not found ---- */
  if (want('B36·D5')) { const P12 = 'نه ببخشید، همون ۲۷ درست بود', P13 = 'سالن ۲ میلیون و ۴۰۰ نیست';
    const r = await run('B_nB3', [P12, P13]);
    X('L', 'B36·D5 look-alike p12: the inexact quote is still refused with its plain reason', has(r[P12], /پیدا نشد/), r[P12]);
    X('D', 'B36·D5 p13: the re-send with her exact quote lands (28 ⇒ 27), no «انجام نشد»', has(r[P13], /↩ اصلاحِ «۲۸ نفر» را پس گرفتی/) && none(r[P13], /اصلاحِ «۲۷» انجام نشد/), r[P13]);
    X('L', 'B36·D5 look-alike p13: the hall correction of the same turn still lands', has(r[P13], /۲ میلیون و ۷۰۰/), r[P13]);
    const o = await run('B_nB3', [P13], OLD);
    X('F', 'B36·D5 RB37_ENGINE37_OLD: the old path (re-send refused)', has(o[P13], /اصلاحِ «۲۷» انجام نشد/), o[P13]); }

  /* ---- B36·D4 (S2 nB2 p8, S3 nB1 p4): rests [] and a class key ---- */
  if (want('B36·D4')) { const P7 = 'کارتن‌ها ۱۵ هزار نیست، ۱۸ هزاره', P8 = '۱۸ هم نه، ۲۰ هزار تومنه';
    const r = await run('B_nB2', [P7, P8]);
    X('D', 'B36·D4 nB2 p8: rests [] ⇒ no unrelated result «دیگر برقرار نیست — بر «۱۸ هزار» بنا بود»', none(r[P8], /دیگر برقرار نیست — بر «۱۸ هزار» بنا بود/), r[P8]);
    X('L', 'B36·D4 look-alike nB2 p8: the derived numbers are still proposed (450 ⇒ 600)', has(r[P8], /۴۵۰ هزار ⇒ ۶۰۰ هزار/), r[P8]);
    X('L', 'B36·D4 look-alike nB2 p7: the first carton correction still lands', has(r[P7], /اصلاح شد/), r[P7]);
    X('D', 'B34·D8 nB2 p8: the statement takes «۲۰ هزار تومن», not her clitic «تومنه»', none(r[P8], /۲۰ هزار تومنه/) && has(r[P8], /۲۰ هزار تومن/), r[P8]);
    const P4 = 'نه، اولی درسته! ۹ میلیون و ۹۰۰ هزار';
    const q = await run('B_nB1', [P4]);
    X('D', 'B36·D4 nB1 p4: key «ans» does not withdraw the mind event of the other, correct result (12.7 M)', none(q[P4], /رویدادِ کارنامه از همان بخش پس گرفته شد \(نتیجه «۹ میلیون و ۹۰۰/), q[P4]);
    X('L', 'B36·D4 look-alike nB1 p4: the corrected subtraction is still marked stale', has(q[P4], /«۲ میلیون و ۵۰۰» اصلاح شد/), q[P4]);
    const o = await run('B_nB2', [P8], OLD);
    X('F', 'B36·D4 RB37_ENGINE37_OLD: the old path (unrelated results set aside)', has(o[P8], /دیگر برقرار نیست — بر «۱۸ هزار» بنا بود/), o[P8]); }

  /* ---- A35-4 (S2, A s05 p28): the correction of the message a 🎯 verdict was judged from ---- */
  if (want('A35-4')) { const P28 = 'جلسهٔ شنبه یک ساعت و نیم نبود، ۸۰ دقیقه بود', P29 = 'برای مقایسه: جلسه‌های این ماه';
    const r = await run('A_s05', [P28, P29]);
    X('D', 'A35-4 p28: the correction lands beside the 🎯 verdict evidence; never «چیزی ثبت نشده بود»', has(r[P28], /مدرکِ داوری‌اش همین جمله بود — اصلاحت \(«۸۰ دقیقه» به‌جای «یک ساعت و نیم»\)/) && none(r[P28], /چیزی در صفحه ثبت نشده بود/), r[P28]);
    X('L', 'A35-4 look-alike p29: a comparison with two durations changes nothing', none(r[P29], /اصلاح شد/), r[P29]);
    const o = await run('A_s05', [P28], OLD);
    X('F', 'A35-4 RB37_ENGINE37_OLD: the old path («چیزی ثبت نشده بود»)', has(o[P28], /چیزی در صفحه ثبت نشده بود/), o[P28]); }

  /* ---- A36-5 (S3, A s01 p74–p75): a take-back changes the value the ledger's rewritten steps were built on ---- */
  if (want('A36-5')) { const P72 = 'آره، همون ۲۳٫۱۸ درسته؛ سهمش', P74 = 'همون ۱۸ میلیون درست بود، اجاره ۱۸ میلیونه', P75 = 'آره، با ۱۸ همون ۳۷ درصده';
    const LED = "(()=>{const C=APP.ASSIST.cur().coach||{};const o=[];Object.keys(C.story||{}).forEach(k=>{const T=C.story[k];if(T&&T.prior&&T.prior.steps)o.push(T.prior.steps.map(x=>({n:x.n,stale:!!x.stale,ok:x.verdict,t:x.fixed?String(x.fixed.t):''})));});return o;})()";
    const r = await run('A_s01', [P72, P74, P75], [], LED);
    X('D', 'A36-5 p74: the take-back marks the ledger steps she rewrote from 19 as stale (⟳ with 18)', has(r[P74], /«کارِ پیشینِ تو»: گام‌های ۱، ۲ که با «۱۹ میلیون» بازنویسی کرده بودی کهنه شد — با «۱۸ میلیون» دوباره حساب شود/), r[P74]);
    X('D', 'A36-5 p75: step 2 «سهمش هم حدودِ ۰٫۳۹» (from 19) is not «✓ همه درست» after the take-back — it is ⟳, or it carries her recomputation with 18 («با ۱۸ همون ۳۷ درصده», engine37b E15b)', (r.ex || []).some(L => L.some(x => x.n === 2 && (x.stale || /با ۱۸ همون ۳۷/.test(x.t)))), r.ex);
    X('L', 'A36-5 look-alike p72: accepting the proposals built on 19 still lands as one list', has(r[P72], /✓ پیشنهادِ صفحه را پذیرفتی/), r[P72]);
    X('D', 'A36-5 residual p75: «با ۱۸ همون ۳۷ درصده» (the model names «سهم از درآمد») binds step 2, step 1 stays ⟳ (engine37b E15b)', (r.ex || []).some(L => L.some(x => x.n === 1 && x.stale)), r.ex);
    const o = await run('A_s01', [P74], OLD);
    X('F', 'A36-5 RB37_ENGINE37_OLD: the old path (no ledger line)', none(o[P74], /«کارِ پیشینِ تو»: گام/), o[P74]); }

  /* ---- C s23 proposals (C36-10, C32-7; engine37b E9/E12/E14): a recomputed number only from her written derivation with verified operands ---- */
  if (want('C-s23')) { const P17 = 'مهمونا ۱۲ تا نیستن، ۱۵ تان', P19 = 'هر کیک ۸ تیکه نمیشه، ۱۰ تیکه میشه', P21 = 'مهمونا ۱۵ تا هم نیستن، ۱۸ تان', P23 = 'مهمونا ۱۸ تا نمیشن، ۱۶ تا میشن', P25 = 'هر کیک ۱۰ تیکه نیست، ۹ تیکه‌ست';
    const r = await run('C_s23', [P17, P19, P21, P23, P25], null, 'String((APP.E37 && APP.E37.lastErr) || "")');
    X('D', 'engine37c: E9 verifyItems never fails silently on C s23 (a thrown error leaves the engine items unverified)', r.ex === '', r.ex);
    X('D', 'C36-10 p17: 3 (= 24 ÷ 8) with 15 guests is 3.75 (30 ÷ 8), never 3.33', has(r[P17], /۳ ⇒ ۳٫۷۵/) && none(r[P17], /۳ و ۱ سوم/), r[P17]);
    X('D', 'C36-10 p17: the statement takes her value without the verb clitic («۱۵ تا», never «۱۵ تان»)', none(r[P17], /۱۵ تان/) && has(r[P17], /تولدم ۱۵ تا/), r[P17]);
    X('D', 'C32-7 p21: a datum (10 pieces per cake) is never proposed as a result («۱۰ ⇒ ۱۶»)', none(r[P21], /۱۰ ⇒ ۱۶/), r[P21]);
    X('D', 'C s23 p23: no datum proposal «۳ ⇒ ۰»', none(r[P23], /۳ ⇒ ۰(?![۰-۹٫])/), r[P23]);
    X('D', 'C36-10 p25: 3.75 (= 30 ÷ 8, 30 itself stale) is never recomputed as 30 ÷ 9 = 3.33 — no number, one plain line', none(r[P25], /۳٫۷۵ ⇒ ۳ و ۱ سوم/) && has(r[P25], /«۳٫۷۵»: بی پیشنهاد — عددِ «۳۰» در حسابش نتیجهٔ گامِ ۱ است که خودش کهنه شد/) && none(r[P25], /«۳٫۷۵»: بی پیشنهاد — یکی از عددهای حسابش در هیچ نوشته‌ای خاستگاه ندارد/), r[P25]);   // engine37c: the true reason
    X('L', 'C s23 look-alike p19 «۸ ⇒ ۱۰ تیکه»: 3.75 ⇒ 3 (30 ÷ 10) is right and stays', has(r[P19], /۳٫۷۵ ⇒ ۳(?![۰-۹٫])/), r[P19]);
    X('D', 'C s23 p21/p23: the guest recomputes use the current inputs (24 ⇒ 36, 3 ⇒ 3.6; 24 ⇒ 48) — red on base, so a defect check, not a look-alike', has(r[P21], /۲۴ ⇒ ۳۶/) && has(r[P21], /۳ ⇒ ۳٫۶/) && has(r[P23], /۲۴ ⇒ ۴۸/), [r[P21], r[P23]]);
    const o = await run('C_s23', [P17], OLD);
    X('F', 'C36-10 RB37_ENGINE37_OLD: the old path (3 ⇒ 3.33)', has(o[P17], /۳ ⇒ ۳ و ۱ سوم/), o[P17]);
    const q = await run('B_nB3', ['سالن ۲ میلیون و ۴۰۰ نیست']);
    X('O', 'R36-D-28 shape nB3 p13: one value per number in one turn (10.4 M ⇒ 12.15 only, not also ⇒ 11.85)', none(q['سالن ۲ میلیون و ۴۰۰ نیست'], /۱۰ میلیون و ۴۰۰ ⇒ ۱۱ میلیون و ۸۵۰/), q); }

  /* ---- engine37b look-alikes: correct recomputations that must still be offered ---- */
  if (want('E9-look')) {
    { const P = 'اولِ کار که گفتم پشت‌بوم ۵۰ متر مربعه اشتباه بود'; const r = await run('B_bp2', [P]);
      X('L', 'bp2: «۵۰ ⇒ ۶۰ متر مربع» still proposes 7.5 ⇒ 9, 7500 ⇒ 9000, 75 ⇒ 90', has(r[P], /۷٫۵ ⇒ ۹، ۷۵۰۰ ⇒ ۹۰۰۰/), r[P]); }
    { const P13 = 'قیمتِ کیک از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰ نیست', P14 = 'میزِ دوم ۸ برش می‌خواد'; const r = await run('r31:B_nB3', [P13, P14]);
      X('L', 'r31 nB3: the cake range still proposes 1.7 M ⇒ 1.9 M; one table of six to 8 slices still 42 ⇒ 43', has(r[P13], /۱ میلیون و ۷۰۰ ⇒ ۱ میلیون و ۹۰۰/) && has(r[P14], /۴۲ ⇒ ۴۳/), [r[P13], r[P14]]); }
    { const P = '۳۵ ثانیه نیست، ۴۵ ثانیه‌ست'; const r = await run('D_pwD1', [P]);
      X('L', 'pwD1: «۳۵ ⇒ ۴۵ ثانیه» still proposes 1330 ⇒ 1710 and 1190 ⇒ 1530', has(r[P], /۱۳۳۰ ⇒ ۱۷۱۰/) && has(r[P], /۱۱۹۰ ⇒ ۱۵۳۰/), r[P]);
      X('O', 'R33-D-5 pwD1 (optional «also» id): the metro datum 40 after «پس» still gets «۴۰ ⇒ ۵۲» — «پس» also introduces her own written results (r26 A26-34 «پس روزی حدودِ ۱۳ دقیقه»)', none(r[P], /۴۰ ⇒ ۵۲/), r[P]); }
    { const P = 'طولِ اتاق ۵ نیست، ۶ متره'; const r = await run('D_xP', [P]);
      X('L', 'xP: «۵ ⇒ ۶ متر» still proposes 20 ⇒ 24, 4000 ⇒ 4800 هزار', has(r[P], /۲۰ ⇒ ۲۴، ۴۰۰۰ هزار ⇒ ۴۸۰۰ هزار/), r[P]); }
  }

  /* ---- engine37c (FILTER37 stage 2a): F37-2 D_tD1 t7/t14, F37-3 A_s07 t215 ---- */
  if (want('F37')) {
    { const P7 = 'طولِ پذیرایی رو اشتباه گفتم: ۵ متر نیست، ۵٫۵ متره', P14 = 'منظورم طول بود: ۵٫۵ متر در ۴ متر میشه ۲۲ مترمربع'; const r = await run('r31:D_tD1', [P7, P14], null, 'String((APP.E37 && APP.E37.lastErr) || "")');
      X('D', 'engine37c: E9 verifyItems never fails silently on D_tD1', r.ex === '', r.ex);
      const FALSE = /«۲۲٫۴»: بی پیشنهاد — یکی از عددهای حسابش در هیچ نوشته‌ای خاستگاه ندارد/;
      X('D', 'F37-2 D_tD1 t7: her accepted step 2 «۲۰ × ۱٫۱۲ = ۲۲٫۴» gets «۲۲٫۴ ⇒ ۲۴٫۶۴» (the prose «۱۲ درصد» is no operand; step 6 has no result); no untrue «خاستگاه ندارد»', has(r[P7], /۲۲٫۴ ⇒ ۲۴٫۶۴/) && none(r[P7], FALSE), r[P7]);
      X('D', 'F37-2 D_tD1 t14: the same at «۵٫۵ متر در ۴ متر»', has(r[P14], /۲۲٫۴ ⇒ ۲۴٫۶۴/) && none(r[P14], FALSE), r[P14]); }
    { const P = 'گلدانِ دوم ۸ سانت نیست، ۹ سانته'; const r = await run('r31:A_s07', [P]);
      X('D', 'F37-3 A_s07 t215: «۱» (her «۱۶ − ۱۵ = ۱», no operand changed) is not offered «۱ ⇒ ۳»', none(r[P], /۱ ⇒ ۳/) && has(r[P], /«۹» \(اصلاح شد ⇐ «۸»\)/), r[P]); }
    { const P = 'نیازِ روزانه هم ۶ نبود، ۷ میلی‌متره'; const r = await run('r31:C_pwC1', [P]);
      X('L', 'C_pwC1 t85: «۱۰۰ ⇒ ۲۱۰» (3 ha × 7 mm) still offered', has(r[P], /۱۰۰ ⇒ ۲۱۰/), r[P]); }
  }

  /* ---- R36-D-17 / R36-D-18: a chat result should not become a ledger step's text by naming the step — OPEN (kind O): E15a was withdrawn ---- */
  if (want('R36-D-17')) { const LED = "(()=>{const out=[];(APP.liveAll?APP.liveAll():[]).forEach(r=>{const pg=APP.S.get('eprog_'+r.p.id);const P=pg&&pg.solve&&pg.solve.live&&pg.solve.live.prior;if(P)out.push(P.steps.map(x=>({n:x.n,v:x.verdict,t:x.fixed?String(x.fixed.t):''})))});return out})()";
    { const P = 'سلام، برگشتم. سه روز آمار گرفتم'; const r = await run('D_pwD1', [P], [], LED);
      X('O', 'R36-D-17 pwD1 (E15a withdrawn — it broke the C8 resume binding): step 3 is not rewritten with her total «با ۲۰ دقیقهٔ کارت‌های تازه میشه ۴۹٫۵ …»', !(r.ex || []).some(L => L.some(x => x.n === 3 && /۴۹٫۵/.test(x.t))), r.ex);
      X('L', 'R36-D-17 look-alike pwD1: step 4 keeps her own correction «۱۷۰ ضربدر ۱۰ میشه ۱۷۰۰ ثانیه یعنی ۲۸ دقیقه»', (r.ex || []).some(L => L.some(x => x.n === 4 && /۱۷۰۰ ثانیه یعنی ۲۸/.test(x.t))), r.ex); }
    { const P = 'امتحان کردم با m = 7'; const r = await run('D_pwD2', [P], [], LED);
      X('O', 'R36-D-18 pwD2 (E15a withdrawn): step 4 is not rewritten with her refutation «پس 3/7 به دو کسرِ واحد نمی‌شکنه …» and stays wrong', (r.ex || []).some(L => L.some(x => x.n === 4 && x.v === 'wrong' && !/3\/7/.test(x.t))), r.ex); }
  }

  await b.close();
  console.log('remaining open instances (kind O): ' + open.length + (open.length ? ' — ' + open.join(' | ') : ''));
  console.log('defect checks ' + nd + ' · look-alikes ' + nl + ' · flag checks ' + (n - nd - nl));
  console.log(errors.length ? 'ERRORS (' + errors.length + '/' + n + '):\n' + errors.join('\n') : 'NO ERRORS (' + n + ' checks)');
  process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
