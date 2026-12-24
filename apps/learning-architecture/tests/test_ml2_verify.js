// ml2 step S1 (docs/decisions/2026-12-23-ml2-design.md §3.2, §8.2): unit tests of the meaning-blind verifier src/app/a50_verify.js.
// Plain node, no browser, no model. The calendar runs through a43's own converter (G.j2g / G.g2j, loaded from src/app/a43_age.js);
// the expected days are computed by an INDEPENDENT oracle (the platform's ICU Persian calendar, Intl 'u-ca-persian') and every date
// is derived from the real today — nothing is frozen. Sections:
//   1. norm + span containment (exact containment after norm; look-alikes that must fail)
//   2. numeral readings (every reading of ambiguous numerals: separators, words, scale, thousand reading, fractions, ordinals)
//   3. units (unit ⊂ span, the unit table's dimensions, additive mixing in a calc)
//   4. calc arithmetic (+ − × ÷ % ^ ( ), decimals, division, errors) and rounding at her own last digit (edges)
//   5. calendar (Jalali and Gregorian day-month, numeric, relative days, weekdays over a whole week, month/year edges, next/last month; outside the grammar)
//   6. ids (existence in the context's open lists and local ids; unknown ids fail)
//   7. the closed-class literal budget of a50 (Arabic-script characters only inside its TABLES block; the literal count)
//   8. the labelled eval set: every `when` inside the grammar agrees with the label, every hour is in her message
// Exit code 1 on any failure; prints «NO ERRORS» otherwise.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const SRC = path.join(__dirname, '..', 'src', 'app');
const V = require(path.join(SRC, 'a50_verify.js'));

let pass = 0; const fails = []; const sect = {};
let cur = '';
function section(n) { cur = n; sect[n] = sect[n] || { pass: 0, fail: 0 }; }
function ok(cond, what) { if (cond) { pass++; sect[cur].pass++; } else { fails.push('[' + cur + '] ' + what); sect[cur].fail++; } }
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const has = (arr, v) => arr.some(x => near(x, v));

/* ---------- a43 in a sandbox: the page's own calendar ---------- */
function loadA43() {
  const realToday = isoOf(new Date());
  const A = { S: {}, h: () => '', fa: x => String(x), today: () => realToday };
  const ctx = { APP: A, window: {}, console };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(SRC, 'a43_age.js'), 'utf8'), ctx, { filename: 'a43_age.js' });
  return A.AGE;
}
function isoOf(d) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); }
const utc = iso => new Date(iso + 'T00:00:00Z');
const addD = (iso, n) => { const d = utc(iso); d.setUTCDate(d.getUTCDate() + n); return isoOf(d); };
const G = loadA43();
// the independent oracle: ICU's Persian calendar
const PF = new Intl.DateTimeFormat('en-u-ca-persian', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
function jOf(iso) { const p = {}; PF.formatToParts(utc(iso)).forEach(x => { p[x.type] = x.value; }); return [Number(p.year), Number(p.month), Number(p.day)]; }
function isoOfJ(jy, jm, jd) {   // 1 Farvardin falls on 20–22 March; scan the few candidate days with ICU — independent of a43
  if (jm < 1 || jm > 12 || jd < 1 || jd > 31) return null;
  const off = jm <= 7 ? (jm - 1) * 31 : 186 + (jm - 7) * 30;
  for (let k = -3; k <= 3; k++) { const d = addD((jy + 621) + '-03-21', off + jd - 1 + k); const j = jOf(d); if (j[0] === jy && j[1] === jm && j[2] === jd) return d; }
  return null;
}
const TODAY = isoOf(new Date());
const FA = n => String(n).replace(/\d/g, c => '۰۱۲۳۴۵۶۷۸۹'[c]);
// Jalali month and weekday names used to WRITE test sentences (the test's own text, not the module's tables)
const JMN = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
const WDN = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];   // index = JS getUTCDay()
const wd = iso => utc(iso).getUTCDay();

/* ================= 1. norm + span ================= */
section('norm+span');
ok(V.norm('  كتاب   يك  ') === 'کتاب یک', 'Arabic kaf/yeh → Persian, whitespace collapsed');
ok(V.norm('۱۲۳٤٥') === '12345', 'Persian and Arabic-Indic digits → ASCII');
ok(V.norm('می‌خواهم') === 'میخواهم', 'ZWNJ removed');
ok(V.norm('كَتَـــاب') === 'کتاب', 'harakat and tatweel removed');
ok(V.norm('ى') === 'ی', 'alef maksura → Persian yeh');
ok(V.norm(null) === '' && V.norm(undefined) === '' && V.norm(42) === '42', 'null/undefined/number');
const MSG = 'فردا ساعت ۷ می‌خوام ۱۲ تا مسئله حل کنم، شايد هم بیشتر';
ok(V.spanIn('ساعت 7', MSG), 'Latin digit span inside Persian-digit message');
ok(V.spanIn('میخوام ۱۲ تا', MSG), 'span without the ZWNJ');
ok(V.spanIn('شاید هم', MSG), 'Persian yeh span inside Arabic-yeh message');
ok(V.spanIn('فردا   ساعت', MSG), 'whitespace runs');
ok(V.spanIn('', MSG) === true, 'the empty span is trivially contained (nothing of hers)');
ok(!V.spanIn('فردا ساعت هفت', MSG), 'look-alike: number word for a digit she wrote — not her text');
ok(!V.spanIn('فردا ... مسئله', MSG), 'look-alike: an ellipsis');
ok(!V.spanIn('فردا ساعت ۷ می‌خواهم', MSG), 'look-alike: a paraphrase (می‌خواهم for می‌خوام)');
ok(!V.spanIn('۱۲ مسئله', MSG), 'look-alike: words dropped from the middle');
ok(!V.spanIn('فردا ساعت ۸', MSG), 'look-alike: one digit changed');
ok(!V.spanIn('حل کنم.', MSG), 'look-alike: punctuation she did not write');
ok(!V.spanIn('بیشترر', MSG), 'look-alike: a span longer than her word');
const COACH = 'خوبه! پس فردا ساعت ۷ شروع کن.';
ok(!V.spanIn('شروع کن', MSG) && V.spanIn('شروع کن', COACH), 'look-alike: a span from the coach message is not in hers');
ok(V.spanIn('۱۲ تا مسئله', MSG) && !V.spanIn('۱۲ تا مسئله', 'یه تا مسئله'), 'containment is exact, both ways checked');

/* ================= 2. numeral readings ================= */
section('readings');
const R = s => V.readings(s);
ok(eq(R('۱۲'), [12]) && eq(R('12'), [12]) && eq(R('١٢'), [12]), 'one reading for a plain number, whatever the digit script');
ok(has(R('۴٫۱۷'), 4.17), 'Persian decimal separator U+066B');
ok(has(R('4.17'), 4.17), 'Latin decimal point');
ok(has(R('۴۲٬۰۰۰'), 42000) && !has(R('۴۲٬۰۰۰'), 42), 'Persian thousands separator U+066C (no decimal reading)');
const c1 = R('4,170');
ok(has(c1, 4170) && has(c1, 4.17), 'ambiguous comma: thousands AND decimal readings both returned');
const c2 = R('2,5');
ok(has(c2, 2.5) && has(c2, 2) && has(c2, 5) && !has(c2, 25), 'comma with one digit after: decimal, or a list — never 25');
const s1 = R('۳/۸');
ok(has(s1, 0.375) && has(s1, 3.8), 'slash: the fraction 3/8 AND the Persian decimal 3.8');
const s2 = R('۱/۵');
ok(has(s2, 0.2) && has(s2, 1.5), '«۱/۵»: 0.2 or 1.5 — the model picks, the verifier only checks membership');
ok(has(R('۳،۵'), 3.5), 'Arabic comma U+060C as decimal separator');
ok(eq(R('صفر'), [0]) && has(R('یه'), 1) && has(R('یکی'), 1) && has(R('یک'), 1), 'number words صفر/یک/یه/یکی');
ok(has(R('هشتاد و یک'), 81), '«هشتاد و یک» = 81');
ok(has(R('هشتاد‌ویک'), 81), 'fused with ZWNJ «هشتاد‌ویک» = 81');
ok(has(R('سیصد و بیست و پنج'), 325), '«سیصد و بیست و پنج» = 325');
ok(has(R('دو و نیم'), 2.5) && has(R('نیم'), 0.5), '«دو و نیم» = 2.5; «نیم» = 0.5');
ok(has(R('دو میلیون'), 2e6) && has(R('۲ میلیون'), 2e6), 'scale word after word or digit');
ok(has(R('۴٫۱۷ میلیون'), 4170000), 'decimal × scale «۴٫۱۷ میلیون»');
const th = R('۱۵ میلیون و ۶۰۰');
ok(has(th, 15000600) && has(th, 15600000), '«۱۵ میلیون و ۶۰۰»: the units reading 15 000 600 AND the thousand reading 15 600 000');
const thw = R('یک میلیون و نیم');
ok(has(thw, 1500000), '«یک میلیون و نیم» = 1 500 000');
ok(has(R('دو میلیون و سیصد هزار و پانصد'), 2300500), 'three groups joined by «و»');
ok(has(R('دوهزار'), 2000) && has(R('صدهزار'), 100000), 'fused unit+scale «دوهزار», «صدهزار»');
ok(has(R('هزار'), 1000), 'bare scale word «هزار» = 1000');
ok(has(R('سه هشتم'), 0.375) && has(R('سه هشتم'), 8), 'word fraction «سه هشتم» = 3/8 (and the ordinal 8 itself)');
ok(has(R('یک سوم'), 1 / 3), 'irregular ordinal «سوم»: «یک سوم» = 1/3');
ok(has(R('سی‌ام'), 30) && has(R('دهم'), 10), 'ordinals «سی‌ام» = 30, «دهم» = 10');
const ds = R('دو سه');
ok(has(ds, 2) && has(ds, 3), '«دو سه» (2 or 3): each number is a reading');
ok(has(R('-3'), -3) && has(R('منفی ۳'), -3) && has(R('منفی ۳'), 3), 'negative: «-3», «منفی ۳»');
ok(has(R('۷۰٪'), 70) && has(R('۷۰٪'), 0.7) && has(R('۷۰ درصد'), 70) && has(R('65%'), 65), 'percent: 70 and 0.7');
ok(has(R('۲ ممیز ۵'), 2.5), 'the decimal word «ممیز»');
ok(eq(R('سینه'), []) && eq(R('سهو'), []) && eq(R('هفته'), []) && eq(R('دوست'), []), 'look-alikes: words that only contain number words read as nothing');
ok(eq(R(''), []) && eq(R('هیچی'), []), 'no numeral ⇒ no reading');
ok(has(R('۸ و ۹ میشه ۷۲'), 72) && has(R('۸ و ۹ میشه ۷۲'), 8) && has(R('۸ و ۹ میشه ۷۲'), 9), 'several numbers in one span: each is a reading');
ok(V.hasReading('۴٫۱۷ میلیون', 4170000) && !V.hasReading('۴٫۱۷ میلیون', 4170001), 'hasReading is membership, never tolerance');
ok(has(R('۱٬۲۳۴٫۵'), 1234.5) && has(R('1,234.5'), 1234.5), 'thousands + decimal in one literal');

/* ================= 3. units ================= */
section('units');
ok(V.unitIn('متر', '۵ متر طناب') && !V.unitIn('سانت', '۵ متر طناب'), 'unit ⊂ span');
ok(V.unitIn('', '۵ متر') === true, 'no unit ⇒ nothing to check');
ok(V.unitDim('متر') === 'length' && V.unitDim('سانتی‌متر') === 'length' && V.unitDim('سانتی متر') === 'length' && V.unitDim('km') === 'length', 'length, with ZWNJ / space / Latin forms');
ok(V.unitDim('مترمربع') === 'area' && V.unitDim('متر مربع') === 'area', 'area is not length (longest entry wins)');
ok(V.unitDim('لیتر') === 'volume' && V.unitDim('کیلو') === 'mass' && V.unitDim('دقیقه') === 'time', 'volume, mass, time');
ok(V.unitDim('تومن') === 'money' && V.unitDim('ریال') === 'money' && V.unitDim('٪') === 'percent' && V.unitDim('درصد') === 'percent', 'money, percent');
ok(V.unitDim('نفر') === 'count' && V.unitDim('تا') === 'count', 'count');
ok(V.unitDim('مداد') === '' && V.unitDim('شیرینی') === '' && V.unitDim('کیلومتر بر مداد') === '', 'a unit outside the table is unclassified ⇒ no dimension check');
/* ml2-b1 (G10): a compound unit «U per U» of two table units is one unit (it was unclassified before: «کیلومتر بر ساعت» ⇒ "") */
ok(V.unitDim('کیلومتر بر ساعت') === 'length/time' && V.unitsIn('۲۵ متر بر ثانیه').length === 1 && V.unitRatio('متر بر ثانیه', 'کیلومتر بر ساعت') === 3.6 && V.unitRatio('متر بر ثانیه', 'متر') === null, 'compound unit: one unit, dimension length/time, the exact ratio 3.6; not commensurable with a length');
ok(V.unitsOf('۵ متر و ۳۰ سانت').join(',') === 'length,length', 'unitsOf lists the classified units in her order');
ok(V.dimCheck('$1+$2', ['length', 'length']).ok, 'length + length');
ok(!V.dimCheck('$1+$2', ['length', 'money']).ok, 'length + money is a mismatch');
ok(!V.dimCheck('($1-$2)*3', ['time', 'mass']).ok, 'mismatch inside parentheses');
ok(V.dimCheck('$1*$2', ['length', 'length']).ok && V.dimCheck('$1/$2', ['money', 'count']).ok, 'products and ratios mix units legitimately');
ok(V.dimCheck('$1+$2', ['length', '']).ok, 'an unclassified side ⇒ no check');
ok(V.dimCheck('$1+$2*$3', ['money', 'money', 'count']).ok, 'money + money×count is not flagged (a product has no table dimension)');
// units across her sentence positions (unit before, after, between the number and the noun; fused)
const POS = [['۵ متر طناب', 'متر'], ['طنابِ ۵ متری', 'متر'], ['طناب ۵ متر', 'متر'], ['متری ۵۰ هزار تومن', 'تومن'], ['۵۰هزارتومن', 'تومن'], ['دویست و پنجاه گرم آرد', 'گرم']];
POS.forEach(([s, u]) => ok(V.unitIn(u, s) && V.unitsOf(s).indexOf(V.unitDim(u)) >= 0, 'unit in her sentence position: «' + s + '»'));
// S2 (commensurable units, STATE 2026-12-23 ruling Q3): exact ratios from the same table; no conventional conversion
ok(V.unitRatio('تومان', 'ریال') === 10 && V.unitRatio('ریال', 'تومن') === 0.1 && V.unitRatio('تومن', 'تومان') === 1, 'toman ⇄ rial = 10, spelling variants commensurable');
ok(near(V.unitRatio('هفته', 'روز'), 7) && near(V.unitRatio('سال', 'ماه'), 12) && near(V.unitRatio('ساعت', 'دقیقه'), 60), 'week = 7 days, year = 12 months, hour = 60 minutes');
ok(V.unitRatio('ماه', 'روز') === null && V.unitRatio('سال', 'روز') === null, 'a month / a year has no fixed number of days ⇒ not commensurable (never 30)');
ok(V.unitRatio('دلار', 'تومان') === null && V.unitRatio('دلار', 'دلار') === 1, 'a currency with a market rate is commensurable only with itself');
ok(near(V.unitRatio('متر', 'سانتی‌متر'), 100) && near(V.unitRatio('کیلو', 'گرم'), 1000) && near(V.unitRatio('اینچ', 'سانت'), 2.54) && near(V.unitRatio('هکتار', 'متر مربع'), 10000), 'length, mass, inch, area ratios');
ok(V.unitRatio('متر', 'لیتر') === null && V.unitRatio('متر', 'مترمربع') === null && V.unitRatio('هزار', 'تومان') === null && V.unitRatio('مداد', 'مداد') === null, 'other dimensions, a scale word, an unclassified word ⇒ null');
ok(V.unitInfo('میلی‌متر').key === V.unitInfo('میلیمتر').key && V.unitInfo('تومن').dim === 'money' && V.unitInfo('شیرینی') === null, 'unitInfo: ZWNJ variants are one entry; unclassified ⇒ null');
ok(eq(V.unitsIn('۵ میلیون ریاله').map(u => u.key), ['ریال']) && eq(V.unitsOf('۱۵ ماهه'), ['time']) && eq(V.unitsOf('۱۳ متره'), ['length']), 'unitsIn / unitsOf read her copula suffix («متره», «ماهه», «ریاله»)');
ok(eq(V.unitsOf('۵ متر و ۳۰ سانت'), V.unitsIn('۵ متر و ۳۰ سانت').map(u => u.dim)), 'unitsOf = the dimensions of unitsIn');

/* ================= 4. calc + rounding ================= */
section('calc+rounding');
const E = (e, v) => V.evalExpr(e, v || []);
ok(E('$1+$2', [2, 3]) === 5 && E('$1-$2', [2, 3]) === -1 && E('$1*$2', [8, 9]) === 72, '+ − ×');
ok(near(E('$1/$2', [200000000, 48]), 4166666.6666666665), 'division');
ok(E('(24-24%5)/5') === 4 && E('(19-19%3)/3') === 6 && E('$1%$2', [17, 5]) === 2, '% = integer remainder («N تا می‌مونه»)');
ok(E('2^3^2') === 512 && E('-2^2') === -4 && E('(-2)^2') === 4, '^ right-associative, binds tighter than unary minus');
ok(near(E('0.1+0.2'), 0.3) && E('2.5*4') === 10 && E('$1*$2', [1.5, 2]) === 3, 'decimals');
ok(E('$1/$2*100', [3, 8]) === 37.5, 'percent of a ratio');
ok(E('$1-(-$2)', [2, 3]) === 5 && E('-$1', [-4]) === 4, 'negative values');
ok(E('2+3*4') === 14 && E('(2+3)*4') === 20 && E('20/4/5') === 1 && E('20-4-5') === 11, 'precedence and left associativity');
const thr = (e, v) => { try { V.evalExpr(e, v || []); return false; } catch (x) { return true; } };
ok(thr('$1/0', [3]) && thr('5%0'), 'division / remainder by zero is an error, never Infinity');
ok(thr('$2+1', [3]) && thr('$1+1', [NaN]), 'missing or non-numeric input');
ok(thr('alert(1)') && thr('2**3') && thr('2+') && thr('(2+3') && thr('2 3') && thr('Math.PI'), 'outside the expr alphabet / malformed');
ok(V.herUnit('۴٫۱۷ میلیون') === 10000, 'step of «۴٫۱۷ میلیون» = 0.01 × 10^6');
ok(V.herUnit('۵٫۳۳ متر') === 0.01 && V.herUnit('۱٫۳') === 0.1 && V.herUnit('۳ تا') === 1 && V.herUnit('۱۲۰۰') === 1, 'steps of decimals and integers (her last WRITTEN digit; a bare whole number is exact to the unit)');
ok(V.herUnit('۱۲۰۰', undefined, true) === 100 && V.herUnit('۱۲۰۰', undefined, true) === V.herUnit('هزار و دویست', undefined, true), 'ml2-gaps2: with her sign of approximation «۱۲۰۰» has the step of «هزار و دویست» (100: the place of its last non-zero digit)');
ok(V.herUnit('دو میلیون') === 1e6 && V.herUnit('بیست') === 1 && V.herUnit('بیست', undefined, true) === 10 && V.herUnit('یازده') === 1 && V.herUnit('سیصد و بیست هزار') === 10000, 'steps of number words × scale');
ok(V.herUnit('هزار') === 1000 && V.herUnit('هیچی') === 1, 'bare scale; no numeral ⇒ 1');
// edges: exactly one step passes, a hair beyond fails; no conventional tolerance anywhere
ok(V.withinStep(4166666.67, 4170000, '۴٫۱۷ میلیون'), '200 000 000 / 48 ≈ «۴٫۱۷ میلیون»');
ok(V.withinStep(4175000, 4170000, '۴٫۱۷ میلیون') && V.withinStep(4165000, 4170000, '۴٫۱۷ میلیون'), 'R1: exactly half a unit (5 000) away is a correct rounding (a tie rounds either way)');
ok(!V.withinStep(4175001, 4170000, '۴٫۱۷ میلیون') && !V.withinStep(4180000, 4170000, '۴٫۱۷ میلیون'), 'R1: half a unit + 1 fails; one full unit (the S1 rule) fails now');
ok(!V.withinStep(2.67, 2, '۲') && V.withinStep(2.67, 3, '۳') && V.withinStep(1.3333, 1.33, '۱٫۳۳') && !V.withinStep(1.3333, 1.34, '۱٫۳۴'), 'R1: 2.67 written as 2 is a wrong rounding; as 3 a correct one; 4/3 = 1.33 correct, 1.34 wrong');
ok(V.roundOk === V.withinStep, 'roundOk is the same rule (one implementation)');
ok(V.withinStep(5.3333, 5.33, '۵٫۳۳ متر') && !V.withinStep(5.35, 5.33, '۵٫۳۳ متر'), '8/1.5 ≈ «۵٫۳۳» passes; 5.35 fails');
ok(!V.withinStep(1.5, 1.33, '۱٫۳۳ متر'), 'a conventional ±15 % would pass this; her own step does not');
ok(V.withinStep(2.667, 3, '۳ تا') && !V.withinStep(1.9, 3, '۳ تا'), 'integer step 1');
const cx = (x, vals) => V.calcCheck(x, vals);
ok(cx({ expr: '$1*$2', result: '72', result_span: '۷۲', approx: false }, [8, 9]).ok, 'calcCheck exact');
ok(!cx({ expr: '$1*$2', result: '71', result_span: '۷۱', approx: false }, [8, 9]).ok, 'calcCheck: her wrong product is reported, with the computed value');
ok(cx({ expr: '$1*$2', result: '71', result_span: '۷۱', approx: false }, [8, 9]).value === 72, 'calcCheck returns the page\'s value');
ok(cx({ expr: '200000000/48', result: '4170000', result_span: '۴٫۱۷ میلیون', approx: true }, []).ok, 'calcCheck: a correct rounding at her digit');
{ const r = cx({ expr: '200000000/48', result: '4170000', result_span: '۴٫۱۷ میلیون', approx: false }, []); ok(r.ok && r.exact === false && r.rounded === true, 'R1: the same line without a sign of approximation is accepted too: ok, exact:false, rounded (approx is evidence, not a requirement)'); }
{ const r = cx({ expr: '8/3', result: '2', result_span: '۲', approx: true }, []); ok(!r.ok && !r.rounded && /not its rounding/.test(r.reason), 'R1: 8/3 written as 2 is wrong even with a sign of approximation'); }
{ const r = cx({ expr: '$1*$2', result: '72', result_span: '۷۲', approx: false }, [8, 9]); ok(r.ok && r.exact === true && r.rounded === false, 'calcCheck: exact ⇒ exact:true, rounded:false'); }
ok(!cx({ expr: '$1/0', result: '1', result_span: '۱', approx: false }, [1]).ok, 'calcCheck: an eval error is a failed check, not a throw');

/* ================= 5. calendar ================= */
section('calendar');
const CAL = (span, today) => V.calReadings(span, today || TODAY, G);
const inG = (span, iso, today) => { const r = CAL(span, today); return r.inGrammar && r.isos.indexOf(iso) >= 0; };
ok(V.MONTHS_JALALI.length === 12 && V.MONTHS_JALALI.every((m, i) => V.norm(G.faJal([1405, i + 1, 1]).split(' ')[1]) === m),
  'a50\'s Jalali month table is the one a43 renders (no second calendar)');
// relative days, over every day of the current week as «today»
for (let k = 0; k < 7; k++) {
  const t = addD(TODAY, k);
  [['امروز', 0], ['امشب', 0], ['فردا', 1], ['فردا صبح', 1], ['پس‌فردا', 2], ['پس فردا عصر', 2], ['دیروز', -1], ['دیشب', -1], ['پریروز', -2]].forEach(([w, n]) =>
    ok(eq(CAL(w, t).isos, [addD(t, n)]), '«' + w + '» from ' + t));
  // weekdays: the previous, today's (if it is that day) and the next occurrence; «X بعد» adds the one after
  for (let d = 0; d < 7; d++) {
    const r = CAL('تا ' + WDN[d], t);
    let nx = addD(t, 1); while (wd(nx) !== d) nx = addD(nx, 1);
    let pv = addD(t, -1); while (wd(pv) !== d) pv = addD(pv, -1);
    ok(r.inGrammar && r.isos.indexOf(nx) >= 0 && r.isos.indexOf(pv) >= 0 && (wd(t) === d) === (r.isos.indexOf(t) >= 0) && r.isos.length === (wd(t) === d ? 3 : 2),
      'weekday «' + WDN[d] + '» from ' + t + ' ⇒ ' + r.isos.join(','));
    ok(CAL(WDN[d] + 'ٔ بعد', t).isos.indexOf(addD(nx, 7)) >= 0 && CAL(WDN[d] + '‌ی بعد', t).isos.indexOf(nx) >= 0, '«' + WDN[d] + ' بعد» from ' + t);
  }
  // next Jalali week start: the next Saturday (and today + 7)
  let sat = addD(t, 1); while (wd(sat) !== 6) sat = addD(sat, 1);
  ok(inG('از هفته‌ی بعد', sat, t) && inG('هفته بعد', addD(t, 7), t), '«هفتهٔ بعد» from ' + t);
}
ok(eq(CAL('سه شنبه').isos, CAL('سه‌شنبه').isos) && eq(CAL('پنجشنبه').isos, CAL('پنج‌شنبه').isos), 'weekday with space / ZWNJ / fused');
ok(eq(CAL('جمعهٔ همین هفته').isos, CAL('جمعه').isos), '«جمعهٔ همین هفته» = the weekday readings');
ok(eq(CAL('جمع\u06C0 بعد').isos, CAL('جمعه\u0654 بعد').isos) && CAL('جمع\u06C0 بعد').inGrammar, 'ezafe as precomposed U+06C0 or heh + hamza-above');
// N days
[3, 10, 25].forEach(n => ok(eq(CAL(FA(n) + ' روز دیگه').isos, [addD(TODAY, n)]), '«' + FA(n) + ' روز دیگه»'));
ok(eq(CAL('سه روز بعد').isos, [addD(TODAY, 3)]) && eq(CAL('دو هفته دیگه').isos, [addD(TODAY, 14)]) && eq(CAL('۵ روز پیش').isos, [addD(TODAY, -5)]), 'N روز بعد / N هفته دیگه / N روز پیش');
ok(!CAL('سه روز بعد از امتحان').inGrammar && !CAL('۳ روز زودتر').inGrammar && !CAL('دو ساعت قبل از ددلاین').inGrammar, 'relative to another event ⇒ outside the grammar (the model\'s iso is kept)');
// Jalali day-month, without and with a year; nearest past and nearest future occurrence
const tj = jOf(TODAY);
for (let m = 1; m <= 12; m++) {
  const day = m <= 6 ? 31 : (m <= 11 ? 30 : 29);
  for (const d of [1, 15, day]) {
    const span = FA(d) + ' ' + JMN[m - 1];
    const cands = [tj[0] - 1, tj[0], tj[0] + 1].map(y => isoOfJ(y, m, d)).filter(Boolean);
    const past = cands.filter(x => x <= TODAY).pop(), fut = cands.filter(x => x >= TODAY)[0];
    const r = CAL(span);
    ok(r.inGrammar && r.isos.indexOf(past) >= 0 && r.isos.indexOf(fut) >= 0, '«' + span + '» ⇒ ' + r.isos.join(',') + ' (oracle ' + past + ' / ' + fut + ')');
    const y1 = tj[0] + 1, withY = CAL(FA(d) + ' ' + JMN[m - 1] + ' ' + FA(y1));
    ok(eq(withY.isos, [isoOfJ(y1, m, d)]), 'with year «' + d + ' ' + JMN[m - 1] + ' ' + y1 + '»');
  }
}
const nearest = (m, d) => { const cs = [tj[0] - 1, tj[0], tj[0] + 1].map(y => isoOfJ(y, m, d)).filter(Boolean); return [cs.filter(x => x <= TODAY).pop(), cs.filter(x => x >= TODAY)[0]]; };
ok(nearest(10, 30).every(x => CAL('سی‌امِ ' + JMN[9] + '‌ماه').isos.indexOf(x) >= 0), 'ordinal day + fused «…ماه»');
ok(nearest(11, 1).every(x => CAL('اولِ ' + JMN[10]).isos.indexOf(x) >= 0), '«اولِ <month>» = day 1');
ok(eq(CAL('۳۱ ' + JMN[7]).isos, []) && CAL('۳۱ ' + JMN[7]).inGrammar, '«۳۱ آبان» is not a day (Aban has 30) ⇒ in the grammar, no reading ⇒ ask');
// numeric dates
const j0 = jOf(addD(TODAY, 40));
ok(eq(CAL(FA(j0[0] + '/' + j0[1] + '/' + j0[2])).isos, [addD(TODAY, 40)]), 'numeric Jalali Y/M/D');
ok(eq(CAL(addD(TODAY, 40)).isos, [addD(TODAY, 40)]), 'ISO Gregorian');
const g40 = addD(TODAY, 40).split('-').map(Number);
ok(eq(CAL(g40[2] + '/' + g40[1] + '/' + g40[0]).isos, [addD(TODAY, 40)]), 'numeric Gregorian D/M/Y');
// month and year edges
const curStart = isoOfJ(tj[0], tj[1], 1), nm = tj[1] === 12 ? [tj[0] + 1, 1] : [tj[0], tj[1] + 1];
const nextStart = isoOfJ(nm[0], nm[1], 1), monthEnd = addD(nextStart, -1), yearEnd = addD(isoOfJ(tj[0] + 1, 1, 1), -1);
['سرِ برج', 'اولِ ماه', 'ابتدای ماه آینده', 'اول ماه بعد'].forEach(w => ok(CAL(w).isos.indexOf(nextStart) >= 0, '«' + w + '» = the next Jalali month start ' + nextStart));
ok(CAL('اول ماه', curStart).isos.indexOf(curStart) >= 0 && CAL('اول ماه', curStart).isos.indexOf(isoOfJ(tj[1] === 12 ? tj[0] + 1 : tj[0], tj[1] === 12 ? 1 : tj[1] + 1, 1)) >= 0, '«اولِ ماه» on the 1st reads today and the next month start');
ok(eq(CAL('تا آخرِ ماه').isos, [monthEnd]), '«آخرِ ماه» = the last day of this Jalali month ' + monthEnd);
ok(eq(CAL('آخرِ سال').isos, [yearEnd]), '«آخرِ سال» = the last day of this Jalali year ' + yearEnd);
ok(eq(CAL('تا آخرِ ماه', monthEnd).isos, [monthEnd]), '«آخرِ ماه» on its last day');
// S0 (STATE ruling Q1 of 2026-12-23, required before the DATE switch): next / last month, start and end of next / last month, Gregorian month names
const pmJ = tj[1] === 1 ? [tj[0] - 1, 12] : [tj[0], tj[1] - 1], prevStart = isoOfJ(pmJ[0], pmJ[1], 1), prevEnd = addD(curStart, -1);
const nnJ = nm[1] === 12 ? [nm[0] + 1, 1] : [nm[0], nm[1] + 1], nextEnd = addD(isoOfJ(nnJ[0], nnJ[1], 1), -1);
['ماهِ بعد', 'ماه آینده', 'ماهِ دیگه', 'برجِ بعد'].forEach(w => { const r = CAL(w); ok(r.inGrammar && r.granular === 'month' && r.month.from === nextStart && r.month.to === nextEnd, '«' + w + '» = the next Jalali month ' + nextStart + '…' + nextEnd + ' (a month, no day)'); });
['ماهِ پیش', 'ماه قبل', 'ماهِ گذشته'].forEach(w => { const r = CAL(w); ok(r.inGrammar && r.granular === 'month' && r.month.from === prevStart && r.month.to === prevEnd, '«' + w + '» = the previous Jalali month ' + prevStart + '…' + prevEnd); });
ok(V.whenCheck({ span: 'ماهِ پیش', hour: '', iso: 'unresolved' }, TODAY, G).ok && !V.whenCheck({ span: 'ماهِ پیش', hour: '', iso: prevStart }, TODAY, G).ok, 'a month-granular span: iso «unresolved» passes, a day picked for her fails');
ok(eq(CAL('اولِ ماهِ پیش').isos, [prevStart]) && eq(CAL('آخرِ ماهِ پیش').isos, [prevEnd]), '«اول/آخرِ ماهِ پیش» = ' + prevStart + ' / ' + prevEnd);
ok(eq(CAL('آخرِ ماهِ بعد').isos, [nextEnd]) && CAL('اولِ ماهِ بعد').isos.indexOf(nextStart) >= 0, '«آخرِ ماهِ بعد» = ' + nextEnd + ', «اولِ ماهِ بعد» = ' + nextStart);
const GMN = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];   // the test's own spelling
ok(V.MONTHS_GREGORIAN.length === 12 && V.MONTHS_GREGORIAN.every((m, i) => m === V.norm(GMN[i])), 'a50 holds the twelve Gregorian month names');
const gNear = (m, d) => { const y = Number(TODAY.slice(0, 4)), c = [y - 1, y, y + 1].map(yy => { const x = new Date(Date.UTC(yy, m - 1, d)); return x.getUTCMonth() === m - 1 ? isoOf(x) : null; }).filter(Boolean);
  const pa = c.filter(x => x <= TODAY).pop(), fu = c.filter(x => x >= TODAY)[0]; return [pa, fu].filter((x, i, a) => x && a.indexOf(x) === i).sort(); };
for (let m = 1; m <= 12; m++) ok(eq(CAL(FA(28) + ' ' + GMN[m - 1]).isos, gNear(m, 28)), '«۲۸ ' + GMN[m - 1] + '» = the nearest 28th of Gregorian month ' + m + ' ' + gNear(m, 28).join('|'));
ok(eq(CAL('۳۰ ' + GMN[1]).isos, []) && CAL('۳۰ ' + GMN[1]).inGrammar, '«۳۰ فوریه» is not a day ⇒ in the grammar, no reading ⇒ ask');
const g9 = addD(TODAY, 100).split('-').map(Number);
ok(eq(CAL(FA(g9[2]) + ' ' + GMN[g9[1] - 1] + ' ' + FA(g9[0])).isos, [addD(TODAY, 100)]), 'Gregorian day month year');
ok(eq(CAL('اولِ ' + GMN[2]).isos, gNear(3, 1)), '«اولِ مارس» = the nearest 1 March');
ok(V.whenCheck({ span: FA(28) + ' ' + GMN[0], hour: '', iso: gNear(1, 28).slice(-1)[0] }, TODAY, G).by === 'page', 'a Gregorian date is now checked by the page, not kept as the coach\'s reading');
// combined anchors: a weekday filters a date; conflicts are reported, never resolved by the page
let sun = addD(TODAY, 20); while (wd(sun) !== 0) sun = addD(sun, 1);
const js = jOf(sun);
ok(eq(CAL(WDN[0] + ' ' + FA(js[2]) + ' ' + JMN[js[1] - 1] + ' ساعت ۱۷').isos, [sun]), 'weekday + day-month, far ahead');
const wrong = CAL(WDN[1] + ' ' + FA(js[2]) + ' ' + JMN[js[1] - 1]);
ok(wrong.inGrammar && wrong.conflict && eq(wrong.isos, []), 'a weekday that contradicts the date ⇒ conflict ⇒ ask');
ok(CAL('فردا ' + WDN[wd(addD(TODAY, 1))]).isos[0] === addD(TODAY, 1) && CAL('فردا ' + WDN[wd(addD(TODAY, 3))]).conflict, '«فردا <weekday>»');
// outside the grammar (design §3.2): the model's iso is kept «به برداشتِ مربی»
['آخر هفته', 'تا آخر همین هفته', 'بعد از عید', 'هر شب', 'بعداً', 'از این به بعد', 'امتحانِ نوبتِ اول', 'ساعت ۱۰', '۵ ماهِ بعد', 'این چند روز'].forEach(w =>
  ok(!CAL(w).inGrammar, 'outside the grammar: «' + w + '»'));
// whenCheck
ok(V.whenCheck({ span: 'فردا', hour: '', iso: addD(TODAY, 1) }, TODAY, G).ok, 'whenCheck agrees');
ok(!V.whenCheck({ span: 'فردا', hour: '', iso: addD(TODAY, 2) }, TODAY, G).ok, 'whenCheck disagrees ⇒ not ok');
ok(!V.whenCheck({ span: 'فردا', hour: '', iso: 'unresolved' }, TODAY, G).ok, 'in the grammar but «unresolved» ⇒ not ok');
const out1 = V.whenCheck({ span: 'آخر هفته', hour: '', iso: addD(TODAY, 3) }, TODAY, G);
ok(out1.ok && out1.by === 'coach', 'outside the grammar ⇒ kept, labelled as the coach\'s reading');
ok(V.whenCheck({ span: '', hour: '', iso: '' }, TODAY, G).ok, 'no time stated');
ok(V.hourIn('22:30', 'هر شب ساعت ۱۰ و نیم') && V.hourIn('10:15', 'ساعت ده و ربع') && !V.hourIn('10:45', 'ساعت ده و ربع') && V.hourIn('10:30', 'پنج‌شنبه ساعت ۱۰:۳۰') && V.hourIn('7', 'فردا ساعت ۷') && V.hourIn('17', 'ساعت ۵ عصر') && !V.hourIn('8', 'فردا ساعت ۷') && !V.hourIn('10:15', 'ساعت ۱۰:۳۰'), 'hourIn: her clock time');
let threw = false; try { V.calReadings('فردا', TODAY, null); } catch (e) { threw = true; }
ok(threw || !V.calReadings('فردا', TODAY, {}).inGrammar, 'without a43 the calendar refuses (no second converter)');

/* ================= 6. ids ================= */
section('ids');
const ctx = { msg: { id: 'm9', text: 'گامِ ۲ رو انجام دادم و پلن ۳ هم شد' }, prev: [{ id: 'm8', text: 'قبلی' }],
  open: { plans: [{ id: 'pl3', text: 'x' }], fcasts: [{ id: 'fc_1' }], steps: [{ id: 'st2' }], problems: [{ id: 'p1' }], data: [{ id: 'd1', value: '5' }], sheets: [{ n: 7 }],
    guesses: [{ id: 'g1' }], deadlines: [{ id: 'dl1' }], questions: [{ id: 'q_round_1' }], corrections: [{ id: 'corr1' }] } };
const base = () => ({ problem_ref: 'none', plans: [], plan_done: [], steps: [], fcast_update: [], fcast_verdict: [], guess_res: [], deadline_done: [], answers: [],
  retract: [], sys: [], new_problems: [], parts: { unknown: [], data: [], conditions: [], whole: '' }, calc: [], results: [], check: [], prereq: [] });
const P = o => V.checkIds(Object.assign(base(), o), ctx);
ok(eq(P({}), []), 'nothing referenced ⇒ nothing to fail');
ok(eq(P({ plan_done: [{ plan_id: 'pl3', done: 'yes', span: '' }], steps: [{ step_id: 'st2', done: 'yes', span: '' }], problem_ref: 'p1' }), []), 'listed ids pass');
ok(P({ plan_done: [{ plan_id: 'pl4', done: 'yes', span: '' }] }).length === 1, 'an unlisted plan id fails');
ok(P({ fcast_update: [{ fc_id: 'fc_2', p: 1, p_span: '' }] }).length === 1 && P({ answers: [{ question_id: 'q_x', value: 'yes', value_span: '', span: '' }] }).length === 1, 'unlisted fc / question ids fail');
ok(P({ problem_ref: 'p9' }).length === 1 && eq(P({ problem_ref: 'new:1', new_problems: [{ key: 'new:1' }] }), []) && P({ problem_ref: 'new:2', new_problems: [{ key: 'new:1' }] }).length === 1, 'problem_ref: listed, local new:k, unknown');
ok(eq(P({ parts: { unknown: [], data: [{ id: 'n1', replaces: 'd1' }], conditions: [], whole: '' }, calc: [{ id: 'c1', inputs: ['n1', 'd1', 'lit:3'] }, { id: 'c2', inputs: ['c1'] }] }), []), 'calc inputs: local n-id, listed datum, literal, chain');
/* ml2-s5 finding: a later line computed from an OPEN calc (her sum of an earlier message) is the staleness edge across messages — it was dropped */
ok(eq(V.checkIds(Object.assign(base(), { calc: [{ id: 'c1', inputs: ['cs1', 'd1'] }] }), { msg: ctx.msg, open: { data: [{ id: 'd1' }], calcs: [{ id: 'cs1' }] } }), []), 'calc inputs: an open calc of the context (a chain across messages)');
ok(P({ calc: [{ id: 'c1', inputs: ['n7'] }] }).length === 1 && P({ calc: [{ id: 'c1', inputs: ['c2'] }, { id: 'c2', inputs: [] }] }).length === 1, 'unknown input / forward reference fails');
ok(P({ parts: { unknown: [], data: [{ id: 'n1', replaces: 'd9' }], conditions: [], whole: '' } }).length === 1, 'datum.replaces unknown');
ok(eq(P({ calc: [{ id: 'c1', inputs: [] }], results: [{ calc_id: 'c1' }, { calc_id: '' }] }), []) && P({ calc: [{ id: 'c1', inputs: [] }], results: [{ calc_id: 'c2' }] }).length === 1
  && eq(V.checkIds(Object.assign(base(), { results: [{ calc_id: 'cs1' }] }), { msg: ctx.msg, open: { calcs: [{ id: 'cs1' }] } }), []), 'results[].calc_id (ml2.x4): a calc of this output or an open calc; any other id fails');
ok(eq(V.checkSpans({ deadline_done: [{ span: 'گامِ ۲', outcome: { span: 'پلن ۳ هم شد' } }] }, ctx), []) && V.checkSpans({ deadline_done: [{ span: 'گامِ ۲', outcome: { span: 'چهار تاش' } }] }, ctx).length === 1,
  'deadline_done.outcome.span (ml2.x4) must be her exact words');
ok(eq(P({ retract: [{ mode: 'undo', target: { kind: 'correction', id: 'corr1', msg_id: 'm8', old_span: '' } }] }), []), 'retract target listed');
ok(P({ retract: [{ mode: 'fix', target: { kind: 'plan', id: 'pl9', msg_id: '', old_span: '' } }] }).length === 1, 'retract target unlisted');
ok(P({ retract: [{ mode: 'fix', target: { kind: 'datum', id: 'd1', msg_id: 'm5', old_span: '' } }] }).length === 1, 'retract target.msg_id not in the context');
ok(P({ retract: [{ mode: 'undo', target: { kind: 'plan', id: 'pl3', msg_id: '', old_span: '' } }] }).length === 1, 'undo must target a correction');
ok(eq(P({ sys: [{ sheet: 7, kind: 'fit', span: '' }] }), []) && P({ sys: [{ sheet: 8, kind: 'fit', span: '' }] }).length === 1, 'sys.sheet');
ok(eq(P({ plans: [{ same_as: 'pl3', on_guess: 'g1' }] }), []) && P({ plans: [{ same_as: 'pl8', on_guess: '' }] }).length === 1, 'plans.same_as / on_guess');
ok(eq(V.checkSpans({ plans: [{ span: 'پلن ۳ هم شد' }], retract: [{ target: { msg_id: 'm8', old_span: 'قبلی' } }] }, ctx), []), 'checkSpans: her message, and old_span in the named message');
ok(V.checkSpans({ plans: [{ span: 'پلن ۴' }] }, ctx).length === 1 && V.checkSpans({ retract: [{ target: { msg_id: 'm8', old_span: 'گامِ ۲' } }] }, ctx).length === 1, 'checkSpans: look-alike spans fail');
ok(V.pIn(70, '۰٫۷') && V.pIn(70, '0.7') && V.pIn(50, 'نیم') && !V.pIn(70, '۷') && !V.pIn(100, '۱') && V.pIn(35, '۳۵ درصد'), 'a confidence written as a fraction in (0,1) is p/100; an integer is never scaled');
ok(V.approxOk({ approx: true, approx_span: 'حدود' }, {}, { msg: { text: 'حدود ۵ متر میشه' } }) && !V.approxOk({ approx: true, approx_span: '' }, {}, { msg: { text: 'x = ۵' } }) && !V.approxOk({ approx: false, approx_span: 'حدود' }, {}, { msg: { text: 'حدود' } }), 'approxOk: rounding only with a signal she wrote');
ok(V.approxOk({ approx: true, approx_span: 'چند تا', problem_ref: 'p1' }, {}, { msg: { text: '۸ ÷ ۳ = ۳' }, open: { problems: [{ id: 'p1', title: 'چند تا میله لازم است؟' }] } }), 'approxOk: the problem asking for a whole number');
ok(V.checkSpans({ calc: [{ approx_span: 'نیست', problem_ref: 'none' }] }, ctx).length === 1 && eq(V.checkSpans({ calc: [{ approx_span: 'پلن', problem_ref: 'none' }] }, ctx), []), 'checkSpans: approx_span by containment');
ok(P({ calc: [{ id: 'c1', inputs: [], replaces: 'cx' }] }).length === 1 && P({ deadlines: [{ replaces: 'dl9' }] }).length === 1 && eq(P({ deadlines: [{ replaces: 'dl1' }] }), []), 'calc.replaces / deadlines.replaces must be open ids');
ok(P({ retract: [{ mode: 'fix', fix_expr: '$1*$2', target: { kind: 'datum', id: 'd1', msg_id: '', old_span: '' } }] }).length === 1 && P({ retract: [{ mode: 'fix', when: { span: 'فردا' }, target: { kind: 'datum', id: 'd1', msg_id: '', old_span: '' } }] }).length === 1, 'retract.fix_expr only on a calc; retract.when only on a plan/deadline/forecast');
ok(V.pOk(70, '۷۰ درصد', 'تا جمعه تموم میشه') && !V.pOk(70, '۷۰ درصد', '۷۰ درصد کارتن‌ها بسته میشن') && !V.pOk(60, '۷۰ درصد', 'x'), 'percent: a reading, and outside the outcome span');

/* ================= 6b. ml2-gaps (STATE «Rulings on the gaps» of «ml2-s5 DONE»): the carried scale of the operands, ranges, held items ================= */
section('gaps');
{
  /* (3b) a closed-class grammar rule, never a word list: a bare number of a calc's result carries the SCALE of its operands' last written
     group («۳ میلیون و ۱۰۰» read as 3 100 000: its last group «۱۰۰» stands for hundreds of thousands ⇒ the scale 1000). V.carried(span, value)
     gives the scales a value carries as written; V.carryReadings(span, scales) the readings of a bare number under them. */
  const S = (sp, v) => (typeof V.carried === 'function' ? V.carried(sp, v) : null);
  ok(eq(S('۳ میلیون و ۱۰۰', 3100000), [1000]) && eq(S('۲ میلیون و ۵۰۰', 2500000), [1000]), 'carried: «۳ میلیون و ۱۰۰» read as 3 100 000 carries the thousand (its last group is thousands)');
  ok(eq(S('۱۲ میلیارد', 12e9), [1e9]) && eq(S('۴ میلیون', 4e6), [1e6]) && eq(S('۳۰۰ هزار تومن', 300000), [1000]), 'carried: a number with its own scale word carries that scale');
  ok(eq(S('۳ میلیون و ۱۰۰', 3000100), []) && eq(S('۵۰۰۰', 5000), []) && eq(S('۱۲۰۰ تراکنش', 1200), []), 'carried: the units reading (3 000 100) and plain digits carry nothing');
  ok(eq(S('۶۰۰', 600000), [1000]), 'carried: a bare number stored with a carried scale (600 ⇒ 600 000) carries it on to the next line');
  const CR = (sp, sc) => (typeof V.carryReadings === 'function' ? V.carryReadings(sp, sc) : []);
  ok(has(CR('۶۰۰', [1000]), 600000) && has(CR('۲٫۴', [1e9]), 2.4e9) && has(CR('۴۰۰', [1000, 1e6]), 400000) && has(CR('۴۰۰', [1000, 1e6]), 4e8), 'carryReadings: the bare number under each carried scale');
  ok(eq(CR('۲۴ میلیون', [1000]), []) && eq(CR('۶۰۰', []), []) && eq(CR('', [1000]), []), 'carryReadings: a result with its own scale word, no scale, or no number ⇒ nothing added');
  ok(!V.hasReading('۶۰۰', 600000), 'readings of the span alone stay as they were (the carried scale needs the operands)');
  /* (1) a range is its pair: both ends are readings of her span; a scale written once after the range carries to its first end */
  const RG = (sp, lo, hi) => (typeof V.rangeOk === 'function' ? V.rangeOk(sp, lo, hi) : false);
  ok(RG('از ۱۱٫۵ تا ۱۲٫۵ میلیارد', 11.5e9, 12.5e9), 'rangeOk: «از ۱۱٫۵ تا ۱۲٫۵ میلیارد» = 11.5e9 … 12.5e9 (the scale carries to the first end)');
  ok(RG('بین ۴ تا ۶ متر', 4, 6) && RG('۸۰۰ هزار تا ۱ میلیون', 800000, 1e6), 'rangeOk: plain ends, and ends with their own scale words');
  ok(!RG('از ۱۱٫۵ تا ۱۲٫۵ میلیارد', 11.5, 12.5e9) && !RG('از ۱۱٫۵ تا ۱۲٫۵ میلیارد', 11e9, 12.5e9) && !RG('از ۱۱٫۵ تا ۱۲٫۵ میلیارد', 12.5e9, 11.5e9) && !RG('۱۲ میلیارد', 12e9, 12e9),
    'rangeOk: a first end without the carried scale, a number she did not write, a reversed pair, or one number ⇒ not her range');
  /* (2) a held item: the completing plan of a later message names it by held_id; its spans are checked against the held item's own words,
     its when against her new message */
  const hctx = { msg: { id: 'u11', text: 'جمعهٔ بعد.' }, prev: [{ id: 'u10', text: 'تا جمعه چیدمانِ نهایی رو برای خواهرم می‌فرستم.' }],
    open: { held: [{ id: 't10#h1', field: 'plans', span: 'تا جمعه چیدمانِ نهایی رو برای خواهرم می‌فرستم', options: ['a', 'b'], msg_id: 'u10' }] } };
  const hp = (o) => Object.assign({ span: 'تا جمعه چیدمانِ نهایی رو برای خواهرم می‌فرستم', what_span: 'چیدمانِ نهایی رو برای خواهرم می‌فرستم', when: { span: 'جمعهٔ بعد', hour: '', iso: '' }, held_id: 't10#h1' }, o || {});
  ok(eq(V.checkSpans({ plans: [hp()] }, hctx), []), 'held_id: the plan\'s spans are the held item\'s words, its when is in her new message');
  ok(V.checkSpans({ plans: [hp({ held_id: '' })] }, hctx).length === 2, 'without held_id the same spans are not in her new message');
  ok(V.checkSpans({ plans: [hp({ what_span: 'چیدمانِ اولیه' })] }, hctx).length === 1 && V.checkSpans({ plans: [hp({ when: { span: 'جمعه', hour: '', iso: '' }, span: 'جمعه' })] }, Object.assign({}, hctx, { msg: { id: 'u11', text: 'بعد.' } })).length === 1,
    'held_id: a span that is not in the held item\'s words, or a when that is not in her new message, fails');
  ok(eq(V.checkIds({ plans: [hp()] }, hctx), []) && V.checkIds({ plans: [hp({ held_id: 't9#h1' })] }, hctx).length === 1, 'held_id must be an open held item of the context');
  /* (5) a forecast told with its outcome: the outcome span is her exact words */
  const fctx = { msg: { id: 'm', text: 'پیش‌بینی کرده بودم «برای جمع ۳۰ بهترین تعداد جزء ۱۱ است» با ۷۰٪ اطمینان — امروز حساب کردم، درست بود.' }, open: {} };
  ok(eq(V.checkSpans({ fcast: [{ span: 'برای جمع ۳۰ بهترین تعداد جزء ۱۱ است', p_span: '۷۰٪', outcome: { span: 'امروز حساب کردم، درست بود', verdict: 'hit' } }] }, fctx), [])
    && V.checkSpans({ fcast: [{ span: 'برای جمع ۳۰ بهترین تعداد جزء ۱۱ است', p_span: '۷۰٪', outcome: { span: 'غلط بود', verdict: 'miss' } }] }, fctx).length === 1, 'fcast.outcome.span (x5) must be her exact words');
}

/* ================= 6c. ml2-gaps2 (STATE ruling Q2 of «ml2-gaps DONE»): numeral grammar — closed-class rules over V50's own tables, no word list ================= */
section('gaps2');
{
  /* (a) a mixed number has both readings, and its thousand reading carries the thousand: «۱ میلیون و ۳۰۰» = 1 000 300 or 1 300 000 */
  ok(has(V.readings('۱ میلیون و ۳۰۰'), 1000300) && has(V.readings('۱ میلیون و ۳۰۰'), 1300000), 'mixed: «۱ میلیون و ۳۰۰» reads 1 000 300 and 1 300 000');
  ok(eq(V.carried('۱ میلیون و ۳۰۰', 1300000), [1000]) && eq(V.carried('۱ میلیون و ۳۰۰', 1000300), []), 'mixed: its thousand reading carries the thousand; its units reading nothing');
  /* (b) digits with trailing zeros get the step of the number word of the same value (wstep: the place of the last non-zero digit) */
  /* coordinator ruling on Q1: a bare whole number (no scale word, no approx_span) is exact to the unit — digits and words alike; trailing zeros
     count only under a scale word (written or carried) or with her sign of approximation */
  ok(V.herUnit('۳۰۰') === 1 && V.herUnit('سیصد') === 1 && V.herUnit('۷۰') === 1 && V.herUnit('هفتاد') === 1, 'step: bare «۳۰۰», «سیصد», «۷۰», «هفتاد» ⇒ 1');
  ok(V.herUnit('۳۰۰', undefined, true) === 100 && V.herUnit('۳۰۰', undefined, true) === V.herUnit('سیصد', undefined, true) && V.herUnit('۷۰', undefined, true) === 10 && V.herUnit('۵۰۰۰', undefined, true) === V.herUnit('پنج هزار'),
    'step with approx_span: «۳۰۰» = «سیصد» (100), «۷۰» (10); «پنج هزار» (scale word) = «۵۰۰۰» with approx (1000)');
  ok(V.herUnit('۳۰۰ هزار') === 100000 && V.herUnit('پنج هزار') === 1000, 'step under a written scale word: the place of the last non-zero digit × the scale');
  ok(V.herUnit('۱ میلیون و ۳۰۰', 1300000) === 100000 && V.herUnit('۱ میلیون و ۳۰۰', 1300000) === V.herUnit('یک میلیون و سیصد هزار'), 'step: the thousand reading of «۱ میلیون و ۳۰۰» = that of «یک میلیون و سیصد هزار» (100 000)');
  ok(V.herUnit('۱,۲۰۰') === 1 && V.herUnit('۱,۲۰۰', undefined, true) === 100 && V.herUnit('۲٫۵۰') === 0.01 && V.herUnit('۱۲۰۱') === 1 && V.herUnit('۰') === 1, 'step: a thousands separator changes nothing; a written decimal zero is a written digit (0.01); no trailing zero ⇒ 1');
  /* R1 still holds: half a unit of that step, never more */
  ok(V.withinStep(1260000, 1300000, '۱ میلیون و ۳۰۰') && V.withinStep(1250000, 1300000, '۱ میلیون و ۳۰۰') && !V.withinStep(1249999, 1300000, '۱ میلیون و ۳۰۰'),
    'R1: 2 520 000 / 2 = 1 260 000 written «۱ میلیون و ۳۰۰» is its rounding at her last written digit (|40 000| ≤ 50 000); a tie rounds either way; one more is wrong');
  ok(!V.withinStep(400000, 500000, '۵۰۰ هزار') && !V.withinStep(200000, 300000, '۳۰۰ هزار') && !V.withinStep(25600000, 24000000, '۲۴ میلیون'), 'R1: her wrong lines stay wrong (400 000 vs «۵۰۰ هزار», 200 000 vs «۳۰۰ هزار», 25.6e6 vs «۲۴ میلیون»)');
  ok(!V.withinStep(72, 70, '۷۰') && !V.withinStep(72, 70, 'هفتاد') && V.withinStep(72, 70, '۷۰', true) && V.withinStep(72, 70, 'هفتاد', true) && !V.withinStep(75.1, 70, '۷۰', true), 'Q1 ruling: «۷۰» / «هفتاد» for 72 is ✗; with her approx_span it is a rounding; 75.1 never');
  const C9 = (res, rs, ap) => V.calcCheck({ expr: '8*9', result: res, result_span: rs, approx: ap }, []);
  ok(!C9('70', '۷۰', false).ok && !C9('70', 'هفتاد', false).ok && C9('70', '۷۰', true).ok && C9('70', '۷۰', true).rounded, 'calcCheck: «۸ × ۹ = ۷۰» ✗, «۸ × ۹ = هفتاد» ✗, «۸ × ۹ = ۷۰» with approx ≈');
  /* coordinator ruling on Q2: under a carried scale R1 applies, step = the place of her last non-zero digit × the scale */
  ok(V.carryRound('۶۰۰', [1000], 590000) === 600000 && V.carryRound('۶۰۰', [1000], 549999) === null && V.carryRound('۶۰۰', [1000], 550000) === 600000 && V.carryRound('۶۰۱', [1000], 590000) === null,
    'carryRound: «۶۰۰» under the carried thousand for 590 000 ⇒ 600 000 (half of 100 × 1000); 549 999 ⇒ none; «۶۰۱» (step 1000) for 590 000 ⇒ none');
  ok(V.carryRound('۵۰۰', [1000], 400000) === null && V.carryRound('۳۰۰', [1000], 200000) === null && V.carryRound('۲۴ میلیون', [1000], 24e6) === null, 'carryRound: her wrong A_s06 lines stay wrong; a span with its own scale word is not carried');
  ok(V.herUnit('۶۰۰', 600000) === 100000 && V.herUnit('۶۰۱', 601000) === 1000, 'herUnit of a stored carried value: last non-zero digit × the carried scale');
  /* (c) a copula (or the adjective -i) on a scale word reads with that scale: the unit table's own suffix section, the class the units already take */
  ok(V.hasReading('۱۲ میلیارده', 12e9) && V.hasReading('۱۲ میلیاردی', 12e9) && V.hasReading('دو میلیونه', 2e6) && V.hasReading('۳۰۰ هزاره', 300000), 'copula: «۱۲ میلیارده», «۱۲ میلیاردی», «دو میلیونه», «۳۰۰ هزاره» read with their scale');
  ok(eq(V.carried('۱۲ میلیارده', 12e9), [1e9]) && V.hasReading('۱۲ میلیارده', 12), 'copula: «۱۲ میلیارده» carries the billion (its own number 12 stays a reading, as for «۱۲ میلیارد»)');
  ok(eq(V.readings('۱۲ متره'), [12]) && eq(V.readings('سه تاه'), [3]) && !V.hasReading('میلیاردها', 1e9), 'copula: only a scale word takes it (a unit or count word is unchanged; the plural «ها» is not in the suffix class)');
}

/* ================= 7. the closed-class literal budget ================= */
section('literals');
const srcText = fs.readFileSync(path.join(SRC, 'a50_verify.js'), 'utf8');
const B = srcText.indexOf('V50:TABLES:BEGIN'), Eend = srcText.indexOf('V50:TABLES:END');
ok(B > 0 && Eend > B, 'one TABLES block');
const outside = srcText.slice(0, B) + srcText.slice(Eend);
const AR = /[\u0600-\u06FF\uFB50-\uFDFF\uFE70-\uFEFF]|\\u0[67][0-9A-Fa-f]{2}|\\u[Ff][BbEe][0-9A-Fa-f]{2}|\\x[0-9A-Fa-f]{2}|\\u\{/;
ok(!AR.test(outside), 'no Arabic-script character (nor an escape of one) outside the TABLES block' + (AR.test(outside) ? ': «' + (outside.match(AR) || [''])[0] + '»' : ''));
const block = srcText.slice(B, Eend);
const lits = block.match(/"(?:[^"\\]|\\.)*"/g) || [];
const faLits = lits.filter(l => { const v = JSON.parse(l); return /[\u0600-\u06FF]/.test(v); });
ok(faLits.length === V.TABLE_NAMES.length && faLits.length <= 10, 'Persian/Arabic table literals: ' + faLits.length + ' (' + V.TABLE_NAMES.join(', ') + ')');
ok(!/\/[^/\n*]*[\u0600-\u06FF]/.test(block.replace(/"(?:[^"\\]|\\.)*"/g, '""').replace(/\/\*[\s\S]*?\*\//g, '')), 'no regex literal with Arabic script inside the block either');
try { const acorn = require(process.env.ACORN || '/opt/node-tools/node_modules/acorn'); let n = 0;
  (function walk(nd) { if (!nd || typeof nd.type !== 'string') return; if (nd.type === 'Literal' && /[\u0600-\u06FF]/.test(String(nd.regex ? nd.regex.pattern : nd.value))) n++; if (nd.type === 'TemplateLiteral') nd.quasis.forEach(q => { if (/[\u0600-\u06FF]/.test(q.value.cooked)) n++; });
    for (const k in nd) { const v = nd[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); } })(acorn.parse(srcText, { ecmaVersion: 2020 }));
  ok(n === faLits.length, 'acorn cross-check: ' + n + ' Arabic-script literals in the whole file');
} catch (e) { console.log('(acorn not available — the source-scan count above stands: ' + e.message.split('\n')[0] + ')'); }
ok(!/\bdocument\b|\bwindow\.|localStorage|\bA\.S\b|Date\.now|new Date\(\)/.test(outside.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')), 'pure: no DOM, no storage, no clock');
ok(!/\bFunction\(|\beval\(/.test(outside.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')), 'no eval / Function (calc has its own parser)');

/* ================= 8. the labelled eval set ================= */
section('eval-set');
function evalDir() { const here = path.join(__dirname, 'ml2_eval'); if (fs.existsSync(here)) return here; return path.join(path.dirname(fs.realpathSync(path.join(__dirname, '..', 'src'))), 'tests', 'ml2_eval'); }
const CD = path.join(evalDir(), 'cases');
let nWhen = 0, nIn = 0, nHour = 0;
for (const f of fs.readdirSync(CD).filter(x => /\.json$/.test(x)).sort()) {
  for (const c of JSON.parse(fs.readFileSync(path.join(CD, f), 'utf8')).cases) {
    (function walk(v) {
      if (Array.isArray(v)) return v.forEach(walk); if (!v || typeof v !== 'object') return;
      if ('span' in v && 'hour' in v && 'iso' in v && v.span) {
        nWhen++; const r = V.whenCheck(v, c.context.today.iso, G);
        if (r.inGrammar) nIn++;
        ok(r.ok, c.id + ': «' + v.span + '» labelled ' + v.iso + ', grammar gives ' + (r.isos || []).join(','));
        if (v.hour) { nHour++; ok(V.hourIn(v.hour, c.context.msg.text), c.id + ': hour ' + v.hour + ' in her message'); }
      }
      for (const x of Object.values(v)) walk(x);
    })(c.expect);
  }
}
console.log('eval-set: ' + nWhen + ' labelled times, ' + nIn + ' inside the calendar grammar, ' + nHour + ' hours');

/* ---------- report ---------- */
for (const [n, s] of Object.entries(sect)) console.log(n.padEnd(15) + String(s.pass).padStart(5) + ' passed' + (s.fail ? '  ' + s.fail + ' FAILED' : ''));
console.log('total: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log('FAILURES:\n' + fails.slice(0, 120).join('\n')); process.exitCode = 1; }
else console.log('NO ERRORS');
