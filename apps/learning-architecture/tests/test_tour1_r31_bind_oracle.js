// تورِ پولیا (دستهٔ ۱، دورِ ۳۱) — fixer «bind»: مجموعهٔ ویژگیِ C205 (3) (tests/variants/ORACLE_R31_F8/properties.json، ساختهٔ سازندهٔ مستقلِ اوراکل؛ هرگز ویرایش نمی‌شود)
//  — ویژگی‌های **بستن** (C205 (1)(2)) روی موتورِ خودِ صفحه (dist): برای هر اصلاحِ ساخته‌شده (correction، lookalike_natural، lookalike_synthetic، second_correction)
//  جملهٔ اصلاح با «retract» ِ همان شکلی که مدل در اجراهای دورِ ۳۱ فرستاد (msg = بندِ پیامِ منبعِ او که دادهٔ بسته‌شده را دارد، fix = همان بند با مقدارِ تازه؛
//  پیامِ منبع از her_sentences.json ِ همان اوراکل) به جفتِ اصلاحِ صفحه (A.liveCoreDiff) می‌رسد و سنجیده می‌شود:
//   (۱) bound: جفتِ صفحه همان یک کمیت است — مقدارِ پیشینش (با بزرگیِ نوشتهٔ خودش) همان مقدارِ دادهٔ بسته‌شده است، نه رقمی از کمیتِ دیگر؛
//   (۲) must_not_change: متن‌های هم‌رقمِ کمیت‌های دیگر (C66/C143، برخوردِ رقمی) هرگز با این جفت بازنویسی نمی‌شوند (A.liveFixVal ⇒ null)؛
//   (۳) her_text_unchanged: سطرِ حسابِ خودش که عددی حاصل از همان داده دارد بازنویسی نمی‌شود — یا جفت جایی در آن نمی‌یابد یا سطر «⟳ کهنه» می‌گیرد (A.liveStaleOf31، C205 (2)).
//  ویژگی‌های «builder_only» (C234) انتظارِ «کدام …؟» دارند و این‌جا داوری نمی‌شوند (شمرده)؛ ویژگی‌های انتشار (stale set، پیشنهاد، پس‌گرفتن، بازه، نفی) مالِ fixer «propagate» اند.
//  «observed» (جمله‌های واقعیِ دونده‌ها) در صفحه از راهِ بازپخشِ کامل سنجیده می‌شوند (test_tour1_r31_bind.js و دیفِ C206). خروجی: شمارِ سبز/کل و هر قرمز با دلیل.
//  این آزمون «unit-only» است برای جمله‌های ساخته‌شده: پاسخِ مدلی برای آن‌ها نیست، پس راهِ صفحه از گفت‌وگو تا retract بسته است (C101 — دلیل نام برده شد).
const { chromium } = require('./lla_boot.js');
const fs = require('fs'), path = require('path');
const OR = path.join(__dirname, 'variants', 'ORACLE_R31_F8');
const P = JSON.parse(fs.readFileSync(path.join(OR, 'properties.json'), 'utf8'));
const CX = {}; JSON.parse(fs.readFileSync(path.join(OR, 'contexts.json'), 'utf8')).contexts.forEach(c => { CX[c.id] = c; });
const HS = JSON.parse(fs.readFileSync(path.join(OR, 'her_sentences.json'), 'utf8'));
const KINDS = { correction: 1, lookalike_natural: 1, lookalike_synthetic: 1, second_correction: 1 };
const srcMsg = (src) => { const m = /^(round31[A-D]\/[^ ]+) p(\d+)/.exec(String(src || '')); if (!m) return null; const L = HS[m[1]]; return L ? L[+m[2] - 1] || null : null; };
(async () => {
  const items = [];
  P.forEach(p => { if (!KINDS[p.kind]) return; const e = p.expect || {}; const b = (e.bound || [])[0]; const c = CX[p.context]; if (!c) return;
    if (p.phrase_test === 'builder_only') { items.push({ id: p.id, kind: p.kind, skip: 'builder_only (C234: ask «کدام …؟»)' }); return; }
    const d = c.data[b]; if (!d) { items.push({ id: p.id, kind: p.kind, skip: 'bound is not a datum' }); return; }
    const da = (e.datum_after || {})[b] || {}; const hist = da.history || []; const prevV = hist.length >= 2 ? hist[hist.length - 2] : d.value;
    items.push({ id: p.id, kind: p.kind, sentence: p.sentence, setup: p.setup || [], src: srcMsg(d.src), her: d.her, phrase: d.phrase, val: d.value, prev: prevV, newDisp: da.display, newV: da.value,
      mnc: e.must_not_change || [], htu: e.her_text_unchanged || [], stale: (e.stale || []).map(s => s.her_line) }); });
  const b = await chromium.launch(); const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(require('./lla_boot.js').FILE); await p.waitForSelector('.nav');
  const R = await p.evaluate((items) => {
    const A = APP, fa = (t) => String(t).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
    const occV = (t) => { try { return (A.liveOccs30(String(t)) || []).map(o => o.v * (o.mag || 1)); } catch (e) { return []; } };
    const scaleOf = (her) => { const o = (A.liveOccs30(String(her)) || [])[0]; return o && o.mag ? o.mag : 1; };
    return items.map(it => { if (it.skip) return { id: it.id, kind: it.kind, skip: it.skip };
      const why = [], info = []; const src = String(it.src || ''); const tok = String(it.her);
      /* بندِ پیامِ منبع که نشانهٔ او را دارد (همان تکه‌ای که مدل نقل می‌کرد) */
      const cls = src.split(/(?<=[.!؟?؛;\n])\s+|،\s*/).filter(x => x.indexOf(tok) >= 0);
      if (!cls.length) return { id: it.id, kind: it.kind, skip: 'her token not in the source message (context built from several turns)' };
      const frag = cls[0].trim();
      /* مقدارِ تازه به خطِ خودش: عددِ تازه از جملهٔ اصلاح (پس از «نیست،») با بزرگیِ همان جمله */
      const mY = /(?:نیست|نبود)[^،,]*[،,]\s*([^.!؟?]*)/.exec(it.sentence); const yTxt = mY ? mY[1].trim() : String(it.newDisp || '');
      /* واژه‌های پس از عددِ تازه که همان دم پس از نشانهٔ او در بند آمده‌اند («۹ متر» برای «۵» ِ «۵ متر») تکرار نمی‌شوند — مدل هم بندِ خودش را با عددِ تازه می‌فرستاد */
      let y = yTxt.replace(/\s*(?:ـه|ه)$/, ''); const after = frag.slice(frag.indexOf(tok) + tok.length).trim().split(/\s+/), yw = y.split(/\s+/);
      while (yw.length > 1 && after.length && after[0].replace(/(?:ه|ـه)$/, '').indexOf(yw[yw.length - 1]) === 0 && !/[0-9۰-۹]/.test(yw[yw.length - 1])) { yw.pop(); }
      y = yw.join(' ');
      /* نشانه فقط به‌تمامی (مرزِ عدد/واژه) — «۱۲» درونِ «۱۲۵» نیست */
      const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); const bre = (t) => new RegExp('(^|[^0-9۰-۹٠-٩.٫])' + esc(t) + '(?![0-9۰-۹٠-٩]|[.٫][0-9۰-۹٠-٩])');
      if (!bre(tok).test(frag)) return { id: it.id, kind: it.kind, skip: 'her token not whole in the source clause' };
      let fragE = frag, cur = it.sentence;
      /* اصلاحِ دوم (C142): مدل بندِ او را با مقدارِ اصلاحِ نخست نقل می‌کند؛ X ِ جملهٔ دوم همان مقدارِ نخست است */
      if (it.kind === 'second_correction') { const m1 = /(?:نیست|نبود)[^،,]*[،,]\s*([^.!؟?]*)/.exec(it.setup[0] || ''); if (!m1) return { id: it.id, kind: it.kind, skip: 'no first correction' };
        let y1 = m1[1].trim().replace(/\s*(?:ـه|ه)$/, ''); const w1 = y1.split(/\s+/); while (w1.length > 1 && after.length && after[0].replace(/(?:ه|ـه)$/, '').indexOf(w1[w1.length - 1]) === 0 && !/[0-9۰-۹]/.test(w1[w1.length - 1])) w1.pop(); y1 = w1.join(' ');
        fragE = frag.replace(bre(tok), (m0, a) => a + y1); }
      let fix = frag.replace(bre(tok), (m0, a) => a + y);
      if (it.kind === 'second_correction') { const m1 = /(?:نیست|نبود)[^،,]*[،,]\s*([^.!؟?]*)/.exec(it.setup[0] || ''); let y1 = m1[1].trim().replace(/\s*(?:ـه|ه)$/, ''); const w1 = y1.split(/\s+/);
        while (w1.length > 1 && after.length && after[0].replace(/(?:ه|ـه)$/, '').indexOf(w1[w1.length - 1]) === 0 && !/[0-9۰-۹]/.test(w1[w1.length - 1])) w1.pop(); y1 = w1.join(' '); fragE = frag.replace(bre(tok), (m0, a) => a + y1); }
      let D = null; try { D = A.liveCoreDiff(fragE, fix, cur); } catch (e) { why.push('coreDiff threw ' + e); }
      if (!D) return { id: it.id, kind: it.kind, ok: false, why: ['no pair'], frag: fragE, fix };
      /* (۱) bound */
      const vo = occV(D.o); const herV = it.kind === 'second_correction' ? occV((/(?:نیست|نبود)[^،,]*[،,]\s*([^.!؟?]*)/.exec(it.setup[0]) || [, ''])[1])[0] : occV(tok)[0];
      /* همان کمیت: مقدارِ پیشینِ جفت (با بزرگی‌اش، یا رقمِ خامش وقتی نشانهٔ او بزرگی را در بند جدا آورده بود — «۳۲۰» ِ «۳۲۰ هزار») همان مقدارِ نشانهٔ اوست */
      const raw = (t) => { try { return (A.liveOccs30(String(t)) || []).map(o => o.v); } catch (e) { return []; } };
      const eqv = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
      const herR = it.kind === 'second_correction' ? null : raw(tok)[0];
      if (!(vo.length >= 1 && (vo.some(v => eqv(v, herV)) || (herR != null && raw(D.o).some(v => eqv(v, herR)))))) why.push('bound: pair «' + D.o + '» ⇒ «' + D.n + '» is not the datum «' + tok + '»');
      /* (۲) must_not_change */
      /* صفحه جفتِ اصلاح را فقط بر رکوردهای همان پیامِ منبع (و صورتی که آن پیام را دارد) می‌گذارد: متنِ هم‌رقمی که در همان پیام است با همان پیام سنجیده می‌شود —
         جایگزینی در کلِ پیام فقط درونِ بندِ نقل‌شده می‌نشیند؛ متنِ هم‌رقمِ پیامِ دیگر به این جفت نمی‌رسد (پیوندِ رکورد به پیامش)، و جداگانه هم سنجیده می‌شود (اطلاع) */
      const srcE = it.kind === 'second_correction' ? src.split(frag).join(fragE) : src; let vS = null; try { vS = A.liveFixVal(srcE, D); } catch (e) { vS = null; }
      it.mnc.forEach(t => { if (frag.indexOf(t) >= 0 || t.indexOf(frag) >= 0) return; if (srcE.indexOf(t) >= 0) { if (vS != null && vS.indexOf(t) < 0) why.push('must_not_change rewritten in her message: «' + t + '»'); return; }
        let v = null; try { v = A.liveFixVal(t, D); } catch (e) { v = null; } if (v != null && v !== t) info.push('other-message text would match by itself: «' + t + '»'); });
      /* (۳) her lines: never rewritten (held as stale) */
      it.htu.forEach(t => { const inSrc = srcE.indexOf(t) >= 0; let v = null; try { v = inSrc ? (vS != null && vS.indexOf(t) < 0 ? 'x' : null) : A.liveFixVal(t, D); } catch (e) { v = null; } if (v == null || v === t) return;
        const h = A.liveHeld31 ? A.liveHeld31(t, D) : false; if (h) return; if (inSrc) why.push('her line rewritten (not held as stale): «' + t + '»'); else info.push('her line of another message would match by itself: «' + t + '»'); });
      return { id: it.id, kind: it.kind, ok: !why.length, why, info, frag: fragE, fix, D: { o: D.o, n: D.n } }; });
  }, items);
  await b.close();
  const by = {}; let g = 0, t = 0, sk = 0; const red = [];
  R.forEach(r => { by[r.kind] = by[r.kind] || { green: 0, red: 0, skip: 0 }; if (r.skip) { by[r.kind].skip++; sk++; return; } t++; if (r.ok) { g++; by[r.kind].green++; } else { by[r.kind].red++; red.push(r); } });
  console.log(JSON.stringify({ green: g, judged: t, skipped: sk, by }, null, 0));
  if (process.env.VERBOSE) red.forEach(r => console.log('RED', r.id, r.kind, '«' + r.frag + '» ⇒ «' + r.fix + '»', JSON.stringify(r.D), '::', r.why.join(' | ')));
  if (process.env.SKIPS) R.filter(r => r.skip).forEach(r => console.log('SKIP', r.id, r.skip));
  if (errs.length) { console.log('ERRORS:', errs.join('\n')); process.exit(1); }
  if (red.length && !process.env.LLA_BIND_ORACLE_REPORT) { console.log('ERRORS: ' + red.length + ' binding properties red (VERBOSE=1 lists them)'); process.exit(1); }
  console.log('NO ERRORS test_tour1_r31_bind_oracle (green ' + g + '/' + t + ', builder_only/unreachable ' + sk + ')');
})();
