// تورِ پولیا (دستهٔ ۱، دورِ ۳۱) — fixer «propagate» (DECISIONS_R31 C205 (۴): کهنگی و پیشنهاد؛ C89، C160، C199، C142؛ «chat-only records»؛ D30-6؛ A31-28).
//  هر مورد نوبتِ خودِ دونده است: fixtureهای منجمدِ tests/fixtures/r31_tour/ (C206) تا همان گام بازپخش می‌شوند (همان گام‌ها، همان جواب‌های مدل؛ tour1_r31_fullreplay.js)
//  و سطرهای سامانهٔ پس از پیامِ او با انتظارِ ORACLE_R31_F8 (properties.json، «observed») سنجیده می‌شود. «Reproduce first»: هر مثبت روی BASE31 (04e8378e) قرمز بود
//  (دامپِ BASE31: h31/B1؛ همان سطرها در توضیحِ هر مورد، «base»). هر مثبت یک «هم‌شکلِ» C136 دارد که باید همان بماند (look).
//  هیچ تاریخِ تقویمی در انتظارها نیست (ساعتِ صفحه همان ساعتِ ضبط‌شدهٔ اجراست). ONLY=A_s04,D_tD3 فقط همان اجراها.
const { chromium } = require('./lla_boot.js');
const R31 = require('./tour1_r31_fullreplay.js');
const turns = () => { const out = []; APP.ASSIST.sessions().slice().reverse().forEach(s => { let cur = null; (s.msgs || []).forEach(m => { if (m.role === 'user') { cur = { u: m.text, sys: [] }; out.push(cur); } else if (m.role === 'sys' && cur) cur.sys.push(m.text); }); }); return out; };
const has = (L, ...xs) => xs.every(x => L.indexOf(x) >= 0);
// [شناسه، الگوی نوبتِ او، سنجه(سطرهای سامانه) ⇒ bool، base (BASE31)]
const RUNS = {
  A_s04: { upto: 192, cases: [
    ['A31-28 (C89: همهٔ داده‌های جاری — قیمت ۱۲ میلیارد، ۵ وارث)', /خاله‌م سهم نداره\. همون ۵ نفر/, L => has(L, '۲٫۷۵ میلیارد ⇒ ۲٫۴ میلیارد', '۲۷۵۰ میلیون ⇒ ۲۴۰۰ میلیون', '۲۷۵ میلیون ⇒ ۲۴۰ میلیون') && !/⇒ ۲٫۲ میلیارد/.test(L),
      'base: «۲٫۷۵ میلیارد ⇒ ۲٫۲ میلیارد، … ۲۷۵ میلیون ⇒ ۲۲۰ میلیون» (قیمتِ ۱۱ ِ کهنه)'],
    ['look A s04 p25 (همان اصلاحِ قیمت با ۶ وارث)', /قیمتِ خونه ۱۱ میلیارد نیست/, L => has(L, '۲٫۷۵ میلیارد ⇒ ۲ میلیارد', '۲۷۵ میلیون ⇒ ۲۰۰ میلیون'), 'base: همان'],
    ['C87/C111 (پیشنهادِ ساخته بر ۶ وارث پذیرفته نمی‌شود؛ پیشنهادِ جاری ۲٫۴)', /اون پیشنهادِ قبلی که گفت ۲ میلیارد/, L => /کهنه/.test(L) && has(L, '۲٫۴ میلیارد') && !/پذیرفتی/.test(L) && !/«۱۲ میلیارد» ِ کهنه/.test(L),
      'base: «✓ پیشنهادِ صفحه را پذیرفتی — «۲٫۲ میلیارد ⇒ ۲ میلیارد»»'],
  ] },
  D_tD3: { upto: 54, cases: [
    ['D30-6 / C142 (اصلاحِ دوم: «۱۹۰ هم نیست، ۱۹۵»)', /۱۹۰ هم نیست، ۱۹۵/, L => has(L, '۱۵ میلیون و ۵۴۰ ⇒ ۱۶ میلیون و ۳۸۰', '۴٫۴۶ میلیون ⇒ ۳٫۶۲ میلیون'),
      'base: فقط «داده به حرفِ خودت: «۱۹۵»» — هیچ کهنه‌ای (و نشانِ «۱۸۵ ⇒ ۱۹۰» هم پاک شد)'],
    ['look tD3 p11 (اصلاحِ نخست)', /پارچه متری ۱۸۵ نیست/, L => has(L, '۱۵ میلیون و ۵۴۰ ⇒ ۱۵ میلیون و ۹۶۰', '۴٫۴۶ میلیون ⇒ ۴٫۰۴ میلیون'), 'base: همان'],
    ['C87 (پذیرفتنِ پیشنهادِ ساخته بر ۱۹۰ ⇒ پیشنهادِ جاری با ۱۹۵)', /همون ۱۵ میلیون و ۹۶۰/, L => /کهنه/.test(L) && has(L, '۱۶٫۳۸'), 'base: «… روی «۱۹۰» ِ کهنه …» بی پیشنهادِ جاری'],
    ['C160 (پس‌گرفتن: واژهٔ «همون» جزوِ مقدار نیست)', /همون ۷ تا درست بود/, L => !/«همون ۷ تا»/.test(L), 'base: «داده به حرفِ خودت: «همون ۷ تا»»'],
  ] },
  C_s23: { upto: 175, cases: [
    ['chat-only (C30-9 shape): دادهٔ گفت‌وگو کنارِ مسئلهٔ زنده', /مهمونا ۱۲ تا نیستن، ۱۵ تان/, L => has(L, '۲۴ ⇒ ۳۰'), 'base: فقط «صورتِ مسئلهٔ گفت‌وگو: «۱۵ تان»» — هیچ کهنه‌ای'],
    ['C142 + هویت (اصلاحِ دوم؛ «÷ ۸» ِ تکه‌ها نه «۸ ⇒ ۹» ِ تخم‌مرغ)', /مهمونا ۱۵ تا هم نیستن، ۱۸ تان/, L => has(L, '۲۴ ⇒ ۳۶') && !/(?:^|[^۰-۹])۳ ⇒ ۴(?![۰-۹٫])/.test(L),
      'base: «داده به حرفِ خودت: «۱۸»» — هیچ کهنه‌ای'],
  ] },
  C_aC3: { upto: 96, cases: [
    ['C31-21 (پس‌گرفتن: مقدار ۴ میلیون و ۲۰۰ است، نه جمله)', /همون ۴ میلیون و ۲۰۰ درست بود/, L => !/«همون ۴ میلیون و ۲۰۰ درست بود»/.test(L), 'base: «داده به حرفِ خودتان: «همون ۴ میلیون و ۲۰۰ درست بود»»'],
    ['look aC3 p44 (اصلاحِ نخست)', /کامیون ۴ میلیون و ۲۰۰ نیست، ۴ میلیون و ۵۰۰/, L => has(L, '۵ میلیون و ۷۰۰ ⇒ ۶ میلیون'), 'base: همان'],
  ] },
  B_nB3: { upto: 16, cases: [
    ['B31·D37 (C199/C143: بازه به جای بازه — سرِ بالا با سرِ بالا)', /از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰ نیست/, L => has(L, '۱ میلیون و ۷۰۰ ⇒ ۱ میلیون و ۹۰۰'),
      'base: «اصلاحت رسید، ولی … چیزی در صفحه ثبت نشده بود»'],
    ['look nB3 p17 (C198 «میزِ دوم ۸» ⇒ ۴۲ ⇒ ۴۳)', /میزِ دوم ۸ برش/, L => has(L, '۴۲ ⇒ ۴۳'), 'base: همان'],
  ] },
};
(async () => {
  const b = await chromium.launch(); const errors = [], res = {};
  for (const fx of Object.keys(RUNS)) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(fx)) continue; let R = null;
    try { R = await R31.replayRun(b, fx, { upto: RUNS[fx].upto, rich: false });
      const ctxs = b.contexts(); const p = ctxs[ctxs.length - 1].pages()[0]; const T = await p.evaluate(turns);
      (R.errors || []).forEach(e => errors.push(fx + ' page error: ' + e));
      RUNS[fx].cases.forEach(([id, re, ck]) => { const t = T.filter(x => re.test(x.u)).pop(); const L = t ? t.sys.join(' ¦ ') : ''; const ok = !!t && ck(L); res[id] = ok; if (!ok) errors.push(id + ' (' + fx + ') :: ' + (t ? L.slice(0, 900) : 'turn not found')); });
    } catch (e) { errors.push(fx + ' exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close(); }
  await b.close();
  console.log(JSON.stringify(res, null, 1));
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('OK test_tour1_r31_propagate', Object.keys(res).length);
})();
