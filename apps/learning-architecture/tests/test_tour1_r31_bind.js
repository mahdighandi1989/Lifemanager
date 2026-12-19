// تورِ پولیا (دستهٔ ۱، دورِ ۳۱) — fixer «bind»: C205 (1)(2) — اصلاح به کمیت بسته می‌شود، نه به رقم؛ سطرِ خودش هرگز بازنویسی نمی‌شود.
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
};
module.exports = { CASES, step, at };
if (require.main === module) (async () => {
  const b = await chromium.launch(); const errors = [], res = {};
  for (const name of Object.keys(CASES)) { if (process.env.ONLY && !process.env.ONLY.split(',').includes(name)) continue;
    const fx = FR.loadFx(name), C = CASES[name].map(c => Object.assign({ k: step(fx, c.re, c.occ) }, c)); const upto = Math.max(...C.map(c => c.k)) + 1; let R = null;
    try { R = await FR.replayRun(b, name, { upto });
      (R.errors || []).forEach(e => errors.push(name + ' page error: ' + e));
      C.forEach(c => { if (c.k < 0) { res[c.id] = false; errors.push(c.id + ': turn not found'); return; } const d = at(R, c.k); const r = d ? c.check(d) : { ok: false, got: 'no dump' }; res[c.id] = !!r.ok; if (!r.ok) errors.push(c.id + ' (' + name + ' step ' + c.k + ') :: ' + r.got); });
    } catch (e) { errors.push(name + ' exception: ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | ')); }
    if (R) await R.close(); }
  await b.close();
  console.log(JSON.stringify(res));
  if (errors.length) { console.log('ERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('NO ERRORS test_tour1_r31_bind', Object.keys(res).length);
})();
