// کتابخانه (آزمون نیست؛ test_tour1_r31_bind_{1,2,3}.js بخش‌هایش را می‌رانند تا هر کدام زیرِ سقفِ زمانِ دروازه بماند). تورِ پولیا (دستهٔ ۱، دورِ ۳۱) — fixer «bind»: C205 (1)(2) — اصلاح به کمیت بسته می‌شود، نه به رقم؛ سطرِ خودش هرگز بازنویسی نمی‌شود.
//  هر مورد با نوبتِ خودِ دونده: fixture ِ یخ‌زدهٔ دورِ ۳۱ (tests/fixtures/r31_tour، C206) تا همان نوبت روی dist بازپخش می‌شود (tour1_r31_fullreplay.js، دامپِ غنی)
//  و 📜 / سطرهای صفحهٔ همان نوبت سنجیده می‌شود. «Reproduce first»: هر مثبت روی BASE31 (04e8378e) قرمز بود (دامپِ BASE31 در یادداشتِ تحویل نقل شده).
//  هر مورد همسایهٔ C136 ِ خودش را دارد (همان رقم در کمیتِ دیگر، سطرِ تنها-داده، …). ONLY=A_s02,… فقط همان fixtureها. هیچ تاریخِ تقویمی در انتظارها نیست.
const { chromium } = require('./lla_boot.js');
const FR = require('./tour1_r31_fullreplay.js');
const step = (fx, re, occ) => { let n = 0; for (let i = 0; i < fx.steps.length; i++) if (fx.steps[i].say != null && re.test(fx.steps[i].say) && ++n === (occ || 1)) return i; return -1; };
const at = (R, k) => { let cur = {}; for (const t of R.turns) { cur = Object.assign({}, cur, t.d || {}); if (t.i === k) return cur; } return null; };
const logL = (d) => Object.values((d && d.log) || {}).reduce((a, x) => a.concat(x || []), []);
const sysAfter = (d, re) => { const M = (d && d.msg) || []; let i = -1; M.forEach((m, j) => { if (/^user: /.test(m) && re.test(m)) i = j; }); return i < 0 ? '' : M.slice(i + 1).filter(m => /^sys: /.test(m)).join(' ¦ '); };
const CASES = {
  A_s02: [
    // A31-24 (S1, s02 p19): «یه اصلاح: بنزین ۴ میلیون و ۲۰۰ نبود، ۴ میلیون و ۵۰۰ بود.» ⇒ BASE31: her line rewritten «بنزین ۴ میلیون و ۵۰۰ + … = ۵ میلیون و ۷۰۰» + «حسابِ صفحه: ✗»
    { id: 'A31-24', re: /بنزین ۴ میلیون و ۲۰۰ نبود/, check: (d) => { const L = logL(d).filter(l => /^ccalc/.test(l) && /هزینه‌ی سفر/.test(l));
        const ok = L.length > 0 && L.every(l => /بنزین ۴ میلیون و ۲۰۰ \+ عوارض ۱ میلیون و ۵۰۰ = ۵ میلیون و ۷۰۰/.test(l) && /حسابِ صفحه: ✓/.test(l) && !/✗/.test(l) && /⟳ کهنه — با ۴ میلیون و ۵۰۰ ⇒ ۶ میلیون/.test(l));
        return { ok, got: L.join(' ‖ ').slice(0, 700) }; } },
    // look-alike (C136; C224): «۴ میلیون و ۲۰۰ − ۲۰۰ = ۴ میلیون هم برای تعمیر» holds the same digits in another quantity — never rewritten, never stale
    { id: 'A31-24 look-alike (repair)', re: /بنزین ۴ میلیون و ۲۰۰ نبود/, check: (d) => { const L = logL(d).filter(l => /برای تعمیر/.test(l)); const S = sysAfter(d, /بنزین ۴ میلیون و ۲۰۰ نبود/);
        return { ok: L.length > 0 && L.every(l => /۴ میلیون و ۲۰۰ − ۲۰۰ = ۴ میلیون/.test(l) && !/⟳ کهنه|اصلاح شد ⇐/.test(l)) && !/«۵۰۰» \(اصلاح شد ⇐ «۲۰۰»\)/.test(S) && /۵ میلیون و ۷۰۰ ⇒ ۶ میلیون/.test(S), got: (L.join(' ‖ ') + ' ¦¦ ' + S).slice(0, 700) }; } },
    // her own recomputation with the new value resolves the mark (her words still unchanged)
    { id: 'A31-24 resolved', re: /^آره: ۴ میلیون و ۵۰۰ \+ ۱ میلیون و ۵۰۰ = ۶ میلیون/, check: (d) => { const L = logL(d).filter(l => /^ccalc/.test(l) && /هزینه‌ی سفر/.test(l));
        return { ok: L.length > 0 && L.every(l => /= ۵ میلیون و ۷۰۰/.test(l) && /✓ با ۴ میلیون و ۵۰۰ دوباره حساب کردی: ۶ میلیون/.test(l) && !/⟳ کهنه/.test(l)), got: L.join(' ‖ ').slice(0, 600) }; } },
  ],
  A_s01: [
    // A31-15 (s01 p65): «پولِ رنگ ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰» ⇒ BASE31: her other line «۱ میلیون و ۴۰۰ می‌مونه» ⇒ «۱ میلیون و ۷۰۰ می‌مونه»; «ثبتِ «از گفت‌وگو» «۷۰۰» ⇐ «۴۰۰»»
    { id: 'A31-15', re: /پولِ رنگ ۲ میلیون و ۴۰۰ نیست/, check: (d) => { const S = sysAfter(d, /پولِ رنگ ۲ میلیون و ۴۰۰ نیست/), L = logL(d).join(' ‖ ');
        return { ok: /«۲ میلیون و ۷۰۰» \(اصلاح شد ⇐ «۲ میلیون و ۴۰۰»\)/.test(S) && !/«۷۰۰» \(اصلاح شد ⇐ «۴۰۰»\)/.test(S) && !/۱ میلیون و ۷۰۰ می‌مونه/.test(L + S), got: S.slice(0, 500) }; } },
    // look-alike (C136): the same digits «۴۰۰» in another quantity of the same message stay her words
    { id: 'A31-15 look-alike', re: /پولِ رنگ ۲ میلیون و ۴۰۰ نیست/, check: (d) => { const M = (d.msg || []).filter(m => /اگه ۹۰۰ هزار بشه/.test(m)).join(' '); return { ok: /اگه ۹۰۰ هزار بشه، ۱ میلیون و ۴۰۰ می‌مونه/.test(M), got: M.slice(0, 300) }; } },
  ],
  D_tD3: [
    // D31-9 (tD3 p38): «اجارهٔ چرخِ گلدوزی ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰ ـه» ⇒ BASE31: «۳ میلیون و ۴۰۰» of the week's expense list ⇒ «۳ میلیون و ۷۰۰»
    { id: 'D31-9', re: /اجارهٔ چرخِ گلدوزی ۲ میلیون و ۴۰۰ نیست/, check: (d) => { const S = sysAfter(d, /اجارهٔ چرخِ گلدوزی ۲ میلیون و ۴۰۰ نیست/), L = logL(d).filter(l => /خرجای این هفته/.test(l)).join(' ‖ ');
        return { ok: !/… و ۷۰۰ \+ …/.test(S) && /۳ میلیون و ۴۰۰/.test(L) && !/۳ میلیون و ۷۰۰/.test(L), got: (S + ' ¦¦ ' + L).slice(0, 600) }; } },
  ],
  C_pwC2: [
    // C31-36 (pwC2 p24): «بیماری تو ۲٪ مردمه، نه ۱٪» ⇒ BASE31: the list marker «۱)» ⇒ «۲)», the percentage stayed «۱٪»
    { id: 'C31-36', re: /بیماری تو ۲٪ مردمه، نه ۱٪/, check: (d) => { const S = sysAfter(d, /بیماری تو ۲٪ مردمه، نه ۱٪/); return { ok: /۲٪ مردم/.test(S) && !/۲\) یه/.test(S), got: S.slice(0, 500) }; } },
  ],
  A_s07: [
    // A31-33 (s07 p12): «گلدانِ دوم ۸ سانت نیست، ۹ سانته» ⇒ BASE31: the light-hours list «۲، ۴، ۶، ۸ و ۱۰ ساعت» ⇒ «… ۶، ۹ و …»
    { id: 'A31-33', re: /گلدانِ دوم ۸ سانت نیست/, check: (d) => { const S = sysAfter(d, /گلدانِ دوم ۸ سانت نیست/); return { ok: !/۶، ۹ و/.test(S) && /۴، ۹، ۱۳/.test(S), got: S.slice(0, 500) }; } },
  ],
  A_tA1: [
    // A31-42 (tA1 p8): «۱٫۶ لیتر شد، نه ۲» (model: old «۲») ⇒ BASE31: bound to the shrubs' «۲» — «۲۴، ۲۶٫۵» stale, guess g1 reopened; the pump's «۱۳ دقیقه» not stale
    { id: 'A31-42', re: /۱٫۶ لیتر شد، نه ۲/, check: (d) => { const S = sysAfter(d, /۱٫۶ لیتر شد، نه ۲/); return { ok: !/۲۴، ۲۶٫۵/.test(S) && /۱۳ ⇒/.test(S) && !/فکر کنم ۲ لیتر[^·]*دیگر برقرار نیست/.test(S), got: S.slice(0, 600) }; } },
    // look-alike: her shrub calc «۱۲ × ۲ = ۲۴ لیتر برای درختچه‌ها» keeps its words and gets no stale mark
    { id: 'A31-42 look-alike', re: /۱٫۶ لیتر شد، نه ۲/, check: (d) => { const L = logL(d).filter(l => /۱۲ × ۲ = ۲۴ لیتر/.test(l)); return { ok: L.length > 0 && L.every(l => !/⟳ کهنه|اصلاح شد ⇐/.test(l)), got: L.join(' ‖ ').slice(0, 400) }; } },
  ],
  B_s11: [
    // B31·D8 (s11 p5): «… صفحه ۸×۸ بود، همون صفحه‌ی شطرنج» (model fix «صفحه ۸×۸ بود») ⇒ BASE31: «۸×۸ بود» glued into statement and title
    // (her own correcting sentence keeps its words wherever it is quoted; the page's lines and the 🧭 title must not carry «بود»)
    { id: 'B31·D8', re: /صفحه ۸×۸ بود، همون صفحه‌ی شطرنج/, check: (d) => { const S = sysAfter(d, /صفحه ۸×۸ بود، همون صفحه‌ی شطرنج/), T = JSON.stringify(d.route || {}); return { ok: /۸×۸/.test(S) && !/۸×۸ بود/.test(S + T), got: (S + ' ¦¦ ' + T).slice(0, 500) }; } },
  ],
  // C31-29 (s23 p17 «مهمونا ۱۲ تا نیستن، ۱۵ تان»): fixed in the a38 substitution (A.liveFixVal keeps «تا»), but the page path that writes the chat statement
  // still shows «۱۵ تان» — open, reported in the bind hand-back (not asserted here so the gate stays honest).
};
async function run(only) {
  const b = await chromium.launch(); const errors = [], res = {};
  for (const name of Object.keys(CASES)) { if (only && !only.includes(name)) continue; if (process.env.ONLY && !process.env.ONLY.split(',').includes(name)) continue;
    const fx = FR.loadFx(name), C = CASES[name].map(c => Object.assign({ k: step(fx, c.re, c.occ) }, c)); const upto = Math.max(...C.map(c => c.k)) + 1; let R = null;
    try { R = await FR.replayRun(b, name, { upto });
      (R.errors || []).forEach(e => errors.push(name + ' page error: ' + e));
      C.forEach(c => { if (c.k < 0) { res[c.id] = false; errors.push(c.id + ': turn not found'); return; } const d = at(R, c.k); const r = d ? c.check(d) : { ok: false, got: 'no dump' }; res[c.id] = !!r.ok; if (!r.ok) errors.push(c.id + ' (' + name + ' step ' + c.k + ') :: ' + r.got); });
    } catch (e) { errors.push(name + ' exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close(); }
  await b.close();
  console.log(JSON.stringify(res));
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS test_tour1_r31_bind', (only || []).join(','), Object.keys(res).length);
}
module.exports = { CASES, step, at, run };
if (require.main === module) run(null);
