/* ===== ML2 verifier: meaning-blind checks of the extractor's report (step S1 of docs/decisions/2026-12-23-ml2-design.md §3.2) — a50_verify.js =====
   What it is: pure functions (no DOM, no storage, no clock, no state) attached as APP.V50. They never decide what her words MEAN; they
   check what the extractor says about them:
     - span        norm(span) is an exact substring of norm(the named message) — no fuzzy match, no token overlap;
     - numerals    the value is one of the READINGS of its span (every reading is returned; the model picks, the verifier checks membership);
     - units       unit ⊂ span; a dimension check only when a calc adds or subtracts units the closed unit table classifies;
     - ids         every referenced id is in the context's open lists or is a local id of the same output;
     - calc        expr is evaluated by its own small parser over + - * / % ^ ( ) (no eval); her number is accepted when it is the exact
                   value, or the CORRECT ROUNDING of it at her own last written digit times her scale word (C9): |exact − hers| ≤ half a
                   unit of that digit (ruling R1 of 2026-12-23) — then exact:false; no conventional tolerance;
     - calendar    a when.span inside the closed calendar grammar is resolved with a43's own converter (APP.AGE.j2g / g2j) and must agree
                   with when.iso; outside the grammar the model's iso is kept and labelled as the coach's reading.
   Contract ml2.x4 (S6): results[].calc_id names a calc of this output or an open calc (checkIds); deadline_done.outcome.span is a span of
   her message (checkSpans walks every span key). Contract ml2.x3 (S4, ruling R1): a correct rounding at her last digit is accepted whether or not she wrote a sign of approximation; the
   sign (approxOk: approx_span ⊂ her message or the problem's statement) is kept as evidence, never required. Contract ml2.x2 (S0): a confidence
   written as a fraction in (0,1) is p/100 (pIn); calc.replaces / deadlines.replaces are open ids; retract.fix_expr targets a calc and
   retract.when a plan, deadline or forecast; the calendar also reads Gregorian month names and the next / last Jalali month (a month span
   names no day: its iso is «unresolved»).
   Closed classes only: every Arabic-script character of this file sits in the TABLES block below (ten table literals: three for norm,
   two for numerals, one for units, four for the calendar); tests/test_ml2_verify.js enforces it. The comments are in English for that reason.
   Nothing calls this module yet (shadow mode is S3); the page behaves exactly as before. The eval runner tests/test_ml2_eval_schema.js
   imports these same functions, so there is one implementation. */
(function (A) {
  "use strict";
  var V = {};

  /* V50:TABLES:BEGIN — closed-class tables, no meaning. Entries are separated by spaces, sections by a bar; a vertical bar inside an
     entry marks where the written word may break (space or zero-width non-joiner); a slash separates variants of one entry. In UNITS the sections
     are dim=entry,entry and a space inside an entry is such a break; «*f» after an entry is its EXACT ratio to the first unit of its group
     (definitions: 1 toman = 10 rial, 1 inch = 0.0254 m, 1 year = 12 months, 1 week = 7 days …), «~g» names a group inside the dimension
     (months and years have no exact ratio to days, so they are their own group), and an entry without «*f» (a currency with a market
     rate) is commensurable only with itself. In MONTHS a « ; » separates the Jalali months from the Gregorian ones (S0, required before the DATE switch). */
  var T = {
    LETTERS: "\u064A\u06CC \u0649\u06CC \u0643\u06A9",
    DIGITS: "\u06F0\u06F9\u0660\u0669",
    STRIP: "\u200C\u200D\u0640\u064B-\u065F\u0670",
    TOKENIZER: "\u066B\u066C\u060C\u066A|\u0600-\u06FF|?\u061F|\u061B\u060C",
    NUMWORDS: "صفر=0 یک=1 یه=1 یکی=1 دو=2 سه=3 چهار=4 پنج=5 شش=6 شیش=6 هفت=7 هشت=8 نه=9 ده=10 یازده=11 دوازده=12 سیزده=13 چهارده=14 پانزده=15 پونزده=15 شانزده=16 شونزده=16 هفده=17 هیفده=17 هجده=18 هیجده=18 نوزده=19 بیست=20 سی=30 چهل=40 پنجاه=50 شصت=60 هفتاد=70 هشتاد=80 نود=90 صد=100 یکصد=100 دویست=200 سیصد=300 چهارصد=400 پانصد=500 پونصد=500 ششصد=600 شیشصد=600 هفتصد=700 هشتصد=800 نهصد=900 نیم=0.5 نصف=0.5 ربع=0.25|هزار=1e3 میلیون=1e6 ملیون=1e6 میلیارد=1e9 ملیارد=1e9|join=و dec=ممیز neg=منفی poss=ش,اش,شون,شان|ord=امین,مین,ام,م|سوم=3 سومین=3 اول=1",
    UNITS: "length=متر*1,سانتیمتر*0.01,سانتی متر*0.01,سانت*0.01,میلیمتر*0.001,میلی متر*0.001,کیلومتر*1000,اینچ*0.0254,km*1000,m*1,cm*0.01,mm*0.001|area=مترمربع*1,متر مربع*1,هکتار*10000,m2*1,km2*1000000,cm2*0.0001|volume=لیتر*1,میلیلیتر*0.001,میلی لیتر*0.001,سیسی*0.001,مترمکعب*1000,متر مکعب*1000,l*1,ml*0.001,cc*0.001|mass=گرم*1,کیلوگرم*1000,کیلو*1000,تن*1000000,میلیگرم*0.001,g*1,kg*1000,mg*0.001|time=ثانیه*1,دقیقه*60,ساعت*3600,روز*86400,هفته*604800,ماه*1~cal,سال*12~cal,min*60,h*3600,s*1|money=تومان*10,تومن*10,ریال*1,دلار,یورو,درهم|percent=درصد*1,٪*1,%*1|count=تا*1,عدد*1,نفر*1|suffix=ی,ه|per=بر|perin=در|label=مسئله,مساله,سوال,سؤال,تمرین,فصل,گام,درس,صفحه,بخش,قسمت,بند",
    WEEKDAYS: "شنبه یک|شنبه دو|شنبه سه|شنبه چهار|شنبه پنج|شنبه جمعه",
    MONTHS: "فروردین اردی|بهشت خرداد تیر مرداد/امرداد شهریور مهر آبان آذر دی بهمن اسفند ; ژانویه فوریه مارس آوریل/آپریل مه ژوئن ژوئیه/جولای اوت/آگوست سپتامبر اکتبر نوامبر دسامبر",
    RELDAYS: "امروز=0 امشب=0 فردا=1 فرداشب=1 پس|فردا=2 پس|فرداشب=2 دیروز=-1 دیشب=-1 پریروز=-2 پریشب=-2",
    CALWORDS: "day=روز week=هفته month=ماه,برج year=سال|fwd=دیگه,دیگر,بعد,بعدی,آینده back=پیش,قبل,گذشته|start=اول,ابتدای,ابتدا,سر end=آخر,پایان|ref=از this=همین,این|suf=ی,ام,م,ماه|cop=ست|fold=\u06C0\u0647"
  };
  /* V50:TABLES:END */
  V.TABLE_NAMES = Object.keys(T);
  /* ml2-b3 (ruling Q3): does a text ask a question (a question mark of the table)? — the coach's reply already asks */
  var QM_RE = new RegExp("[" + T.TOKENIZER.split("|")[2].replace(/[\]\\^-]/g, "\\$&") + "]");   // TOKENIZER's third section: the question marks (ml2-b3)
  V.asks = function (text) { return QM_RE.test(String(text == null ? "" : text)); };
  /* ml2-b5: the sentence / clause marks — ASCII . ! ; , and a newline, the question marks (section 3) and TOKENIZER's fourth section (the
     Arabic semicolon and comma); punctuation only */
  var SM = T.TOKENIZER.split("|"), SENT_CH = (".!;,\n" + SM[2] + (SM[3] || "")).replace(/[\]\\^-]/g, "\\$&");
  var END_RE = new RegExp("[" + SENT_CH + "\u2014]"), SPLIT_RE = new RegExp("[" + SENT_CH + "]+");   // END: her clause ends (a comma or a dash too — the question is the last clause's); SPLIT: a clause

  function words(s) { return String(s).split(/\s+/).filter(function (x) { return x !== ""; }); }
  function kv(s) { var o = {}; words(s).forEach(function (e) { var i = e.indexOf("="); o[e.slice(0, i)] = e.slice(i + 1); }); return o; }

  /* ---------- norm: the only text transformation (NFC; Arabic yeh/kaf -> Persian; digits -> ASCII; ZWNJ/ZWJ/tatweel/harakat removed; spaces) ---------- */
  var LET = {}; words(T.LETTERS).forEach(function (p) { LET[p.charAt(0)] = p.charAt(1); });
  var LET_RE = new RegExp("[" + Object.keys(LET).join("") + "]", "g");
  var DG = T.DIGITS, DG_P = new RegExp("[" + DG.charAt(0) + "-" + DG.charAt(1) + "]", "g"), DG_A = new RegExp("[" + DG.charAt(2) + "-" + DG.charAt(3) + "]", "g");
  var STRIP_RE = new RegExp("[" + T.STRIP + "]", "g");
  function norm(t) {
    return String(t == null ? "" : t).normalize("NFC")
      .replace(LET_RE, function (c) { return LET[c]; })
      .replace(DG_P, function (c) { return String(c.charCodeAt(0) - DG.charCodeAt(0)); })
      .replace(DG_A, function (c) { return String(c.charCodeAt(0) - DG.charCodeAt(2)); })
      .replace(STRIP_RE, "").replace(/\s+/g, " ").trim();
  }
  V.norm = norm;
  /* span containment: exact, after norm only. The empty span is «nothing of hers» and is trivially contained. */
  V.spanIn = function (span, text) { return norm(text).indexOf(norm(span)) >= 0; };

  /* ---------- tokenizer: numeric literals (with their separators), percent signs, Arabic-script words, Latin words ---------- */
  var TK = T.TOKENIZER.split("|"), SEPS = TK[0], RANGE = TK[1];
  var C_DEC = SEPS.charAt(0), C_THOU = SEPS.charAt(1), C_COMMA = SEPS.charAt(2), C_PCT = SEPS.charAt(3);
  var TOK_RE = new RegExp("(\\d+(?:[\\-.,/:" + C_DEC + C_THOU + C_COMMA + "]\\d+)*)|([%" + C_PCT + "])|((?:(?![" + SEPS + "])[" + RANGE + "])+)|([A-Za-z]+)|(-)", "g");
  function tokens(normed) {
    var out = [], m; TOK_RE.lastIndex = 0;
    while ((m = TOK_RE.exec(normed))) {
      if (m[1]) out.push({ k: "num", v: m[1] });
      else if (m[2]) out.push({ k: "pct", v: m[2] });
      else if (m[3]) out.push({ k: "w", v: m[3] });
      else if (m[4]) out.push({ k: "lat", v: m[4] });
      else { var prev = normed.charAt(m.index - 1), next = normed.charAt(m.index + 1); out.push({ k: /\d/.test(next) && !/[0-9A-Za-z]/.test(prev) && !(prev && new RegExp("[" + RANGE + "]").test(prev)) ? "minus" : "x", v: "-" }); }
    }
    return out;
  }

  /* ---------- numerals: every reading ---------- */
  var NWS = T.NUMWORDS.split("|"), UNITW = {}, SCALE = {}, IRR = {}, NWK = kv(NWS[2]);
  words(NWS[0]).forEach(function (e) { var p = e.split("="); UNITW[norm(p[0])] = Number(p[1]); });
  words(NWS[1]).forEach(function (e) { var p = e.split("="); SCALE[norm(p[0])] = Number(p[1]); });
  words(NWS[4]).forEach(function (e) { var p = e.split("="); IRR[norm(p[0])] = Number(p[1]); });
  var JOIN = norm(NWK.join), DECW = norm(NWK.dec), NEGW = norm(NWK.neg);
  var ORDSUF = kv(NWS[3]).ord.split(",").map(norm).sort(function (a, b) { return b.length - a.length; });
  var NUMEQ = function (a, b) { return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); };
  V.numEq = NUMEQ;
  function wstep(v) { if (v !== Math.floor(v) || v === 0) return v === 0 ? 1 : v; var s = 1; while (v % (s * 10) === 0) s *= 10; return s; }
  // fused number words: parts joined by the joiner letter, or a unit word directly followed by a scale word; null when not a numeral
  function seg(w) {
    for (var L = w.length; L >= 1; L--) {
      var p = w.slice(0, L), it = p in UNITW ? { k: "n", v: UNITW[p], st: wstep(UNITW[p]) } : p in SCALE ? { k: "s", v: SCALE[p] } : null;
      if (!it) continue;
      var r = w.slice(L);
      if (r === "") return [it];
      /* ml2-gaps2 (ruling Q2): a scale word with a suffix of the unit table's own suffix section (the copula -e, the adjective -i: «12 billion-is»)
         reads with that scale — the same closed class the units already take (infoOfJoined) */
      if (it.k === "s" && USUF.indexOf(r) >= 0) return [it];
      if (r.charAt(0) === JOIN && r.length > 1) { var a = seg(r.slice(1)); if (a) return [it, { k: "j" }].concat(a); }
      if (it.k === "n") { var b = seg(r); if (b && b[0].k === "s") return [it].concat(b); }
    }
    return null;
  }
  function wordItems(w) {
    if (w === JOIN) return [{ k: "j" }];
    if (w === DECW) return [{ k: "dec" }];
    if (w === NEGW) return [{ k: "neg" }];
    if (w in IRR) return [{ k: "o", v: IRR[w] }];
    var s = seg(w); if (s) return s;
    for (var i = 0; i < ORDSUF.length; i++) {
      var f = ORDSUF[i];
      if (w.length > f.length && w.slice(-f.length) === f) { var b = seg(w.slice(0, -f.length)); if (b) { var v = phraseStd(b); if (v && v.v >= 1 && v.v === Math.floor(v.v)) return [{ k: "o", v: v.v }]; } }
    }
    return null;
  }
  // a numeric literal: every value its separators allow; pieces = the integers in it (a list reading), when a list is possible
  function lit(raw) {
    var parts = raw.split(/[^0-9]/), seps = raw.replace(/[0-9]/g, ""), alts = [], pieces = [];
    /* ml2-gaps2 (ruling Q2): an integer written in digits gets the step a number word of the same value has (wstep: the place of its last
       non-zero digit — 1200 like the words «one thousand two hundred», 100; 300 like «three hundred», 100); decimals keep the step of their last
       written decimal */
    if (!seps) return { alts: [{ v: Number(raw), st: wstep(Number(raw)) }], pieces: [] };
    var c0 = seps.charAt(0), same = seps.split("").every(function (x) { return x === c0; });
    var tail3 = parts.slice(1).every(function (p) { return p.length === 3; });
    var dec1 = function (a, b) { return { v: Number(a + "." + b), st: Math.pow(10, -b.length) }; };
    if (same) {
      if (seps.length === 1 && (c0 === "." || c0 === C_DEC || c0 === "," || c0 === C_COMMA || c0 === "/")) alts.push(dec1(parts[0], parts[1]));
      if (((c0 === "," || c0 === C_THOU) && tail3) || ((c0 === "." || c0 === C_DEC) && seps.length >= 2 && tail3)) alts.unshift({ v: Number(parts.join("")), st: wstep(Number(parts.join(""))) });
      if (c0 === "/" && seps.length === 1 && Number(parts[1])) alts.push({ v: Number(parts[0]) / Number(parts[1]), st: 1 / Number(parts[1]) });
      if (c0 === "/" || c0 === ":" || c0 === "-" || c0 === "," || c0 === C_COMMA) pieces = parts.map(Number);
    } else {
      var last = seps.charAt(seps.length - 1), first = seps.slice(0, -1);
      if (first.split("").every(function (x) { return x === first.charAt(0); }) && first.charAt(0) !== last && parts.slice(1, -1).every(function (p) { return p.length === 3; }))
        alts.push(dec1(parts.slice(0, -1).join(""), parts[parts.length - 1]));
      pieces = parts.map(Number);
    }
    return { alts: alts, pieces: pieces };
  }
  // the standard value of one phrase (items: n = number, s = scale, j = joiner) and its step at her last written digit
  function phraseStd(items) {
    var total = 0, cur = null, big = 0, step = null, groups = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.k === "n") { cur = (cur == null ? 0 : cur) + it.v; step = it.st; }
      else if (it.k === "s") { var c = (cur == null ? 1 : cur) * it.v; step = (step == null || cur == null) ? it.v : step * it.v;
        if (it.v >= 1000) { total += c; groups.push({ v: c, st: step }); big = it.v; cur = null; } else cur = c; }
    }
    if (cur == null && !groups.length) return null;
    /* sc (ml2-gaps, ruling 3b): the CARRIED scale of the reading — the scale of its last written group (a number that ends on a scale word
       carries that scale; the thousand reading of «15 million and 600» carries the thousand; a units reading carries nothing, sc 1) */
    var tail = cur, out = { v: total + (tail || 0), st: step == null ? 1 : step, sc: tail == null && big >= 1000 ? big : 1, alt: [], groups: groups };
    if (tail != null && big >= 1000) {
      out.alt.push({ v: total + tail * big / 1000, st: step * big / 1000, sc: big / 1000 });  // the thousand reading (15 million and 600 read as 15 600 000)
      if (tail === 0.5) out.alt.push({ v: total + 0.5 * big, st: 0.5 * big, sc: big / 1000 }); // one million and a half
    }
    if (tail != null && groups.length) out.groups = groups.concat([{ v: tail, st: step }]);
    return out;
  }
  function combos(atoms) {   // atoms: n/s/j items and d (literal with alts) ⇒ every n/s/j sequence (bounded)
    var seqs = [[]];
    atoms.forEach(function (a) {
      if (a.k !== "d") { seqs.forEach(function (s) { s.push(a); }); return; }
      var next = []; seqs.forEach(function (s) { a.lit.alts.forEach(function (x) { if (next.length < 64) next.push(s.concat([{ k: "n", v: x.v, st: x.st }])); }); }); seqs = next;
    });
    return seqs;
  }
  function detailed(span, all) {
    var tk = tokens(norm(span)), R = [], add = function (v, st, sc, bare, st1) { if (isFinite(v)) { st = st == null ? 1 : st; R.push({ v: v, st: st, sc: sc || 1, bare: !!bare, st1: st1 == null ? st : st1 }); } };
    // atoms
    var atoms = tk.map(function (t) {
      if (t.k === "num") return { k: "d", lit: lit(t.v) };
      if (t.k === "pct") return { k: "pct" };
      if (t.k === "minus") return { k: "neg" };
      if (t.k === "w") { if (UNIT_PCT[t.v]) return { k: "pct" }; var it = wordItems(t.v); return it ? { k: "w", items: it } : { k: "x" }; }
      return { k: "x" };
    });
    var flat = []; atoms.forEach(function (a) { if (a.k === "w") a.items.forEach(function (i) { flat.push(i); }); else flat.push(a); });
    // the decimal word (2 point 5)
    for (var q = 1; q + 1 < flat.length; q++) if (flat[q].k === "dec" && flat[q - 1].k === "d" && flat[q + 1].k === "d" && !flat[q - 1].lit.pieces.length && !flat[q + 1].lit.pieces.length) {
      var a0 = flat[q - 1].lit.alts[0], b0 = String(flat[q + 1].lit.alts[0].v);
      flat.splice(q - 1, 3, { k: "d", lit: { alts: [{ v: Number(a0.v + "." + b0), st: Math.pow(10, -b0.length) }], pieces: [] } });
    }
    // phrases
    var ph = [], curP = null, neg = false;
    var isNum = function (a) { return a.k === "d" || a.k === "n" || a.k === "s"; };
    for (var i = 0; i < flat.length; i++) {
      var a = flat[i];
      if (a.k === "neg") { neg = true; continue; }
      if (isNum(a)) {
        var prev = curP && curP.atoms[curP.atoms.length - 1];
        var cont = curP && (prev.k === "j" || a.k === "s" || (a.k !== "d" && prev.k !== "d") || (a.k === "d" && prev.k === "s"));
        if (!cont) { curP = { atoms: [], neg: neg, pct: false, ord: null }; ph.push(curP); }
        curP.atoms.push(a); neg = false; continue;
      }
      if (a.k === "j" && curP && i + 1 < flat.length && isNum(flat[i + 1])) { curP.atoms.push(a); continue; }
      if (a.k === "pct" && curP) { curP.pct = true; curP = null; continue; }
      if (a.k === "o") { if (curP && !curP.ord) { curP.ord = a.v; } else ph.push({ atoms: [{ k: "n", v: a.v, st: 1 }], neg: false, pct: false, ord: null }); add(a.v, 1); curP = null; continue; }
      curP = null; neg = false;
    }
    ph.forEach(function (p) {
      var local = [], bare = !p.atoms.some(function (x) { return x.k === "s"; });   // bare: a phrase without a scale word of its own
      var put = function (v, st, sc) { local.push({ v: v, st: st, sc: sc || 1 }); };
      combos(p.atoms).forEach(function (seq) {
        var std = phraseStd(seq); if (!std) return;
        put(std.v, std.st, std.sc); std.alt.forEach(function (x) { put(x.v, x.st, x.sc); });
        if (std.groups.length > 1) std.groups.forEach(function (g) { put(g.v, g.st); });
        if (p.ord && p.ord >= 2) put(std.v / p.ord, std.st / p.ord);
      });
      /* ml2-b1 (G14): a MIXED number — a whole, the joiner, then a fraction written as a count and an ordinal denominator («2 and 4 tenths»
         = 2 + 4/10; «3 and one quarter» = 3 + 1/4). The same closed classes as above (number words, the joiner, the ordinal suffix); its step
         is the fraction's unit (1/ord). Added to the readings, never replacing one */
      if (p.ord && p.ord >= 2) {
        var lastJ = -1; p.atoms.forEach(function (x, k) { if (x.k === "j") lastJ = k; });
        if (lastJ > 0 && lastJ < p.atoms.length - 1) {
          var hs = combos(p.atoms.slice(0, lastJ)), ts = combos(p.atoms.slice(lastJ + 1));
          hs.forEach(function (h) { var hv = phraseStd(h); if (!hv) return; ts.forEach(function (t) { var tv = phraseStd(t); if (!tv || tv.v >= p.ord) return; put(hv.v + tv.v / p.ord, 1 / p.ord); }); });
        }
      }
      // every single number of the phrase is also a reading (a list: two-or-three; 8 and 9 make 72)
      p.atoms.forEach(function (x) { if (x.k === "n") put(x.v, x.st); if (x.k === "d") { x.lit.alts.forEach(function (y) { put(y.v, y.st); }); x.lit.pieces.forEach(function (y) { put(y, 1); }); } });
      if (p.ord) put(p.ord, 1);
      /* st1 (ml2-gaps2, coordinator ruling on Q1): the step of her number with NO scale word and no sign of approximation — a whole number
         is exact to the unit (step 1, digits and number words alike: 70 and «seventy»); a decimal keeps its last written decimal. Trailing
         zeros count toward the step (st) only under a scale word, written (the phrase has one) or carried (herUnit), or with her approx_span */
      local.forEach(function (r) { var s1 = bare ? (r.st >= 1 ? 1 : r.st) : r.st;
        add(r.v, r.st, r.sc, bare && !p.pct, s1); if (p.neg) add(-r.v, r.st, r.sc, bare, s1); if (p.pct) add(r.v / 100, r.st / 100, 1, false, s1 / 100); });
    });
    if (all) return R;
    // dedupe (first occurrence keeps its step: the phrase's standard reading comes first)
    var seen = [], out = [];
    R.forEach(function (r) { if (!seen.some(function (s) { return NUMEQ(s, r.v); })) { seen.push(r.v); out.push(r); } });
    return out;
  }
  V.readingsDetailed = detailed;
  /* ml2-b4 (coordinator ruling A11, used only behind ML2_A11): does her span name a PART of something — a share? Closed classes only:
     a number word, an ordinal fraction or the percent word carrying a third-person possessive clitic (NUMWORDS «poss»: «of it / of them»),
     (an ordinal only from the second on: the first-of-it reads as «at first»), or a fraction word of the numeral table (a unit word below 1) that is not the fraction of a mixed number (not right after the joiner).
     ⇒ the words that do it (empty: no share). Grammar, not a lexicon: the clitic class is the language's closed pronoun set */
  var POSS = (NWK.poss || "").split(",").map(norm).filter(Boolean).sort(function (a, b) { return b.length - a.length; });
  V.shares = function (span) {
    var tk = tokens(norm(span)), out = [];
    tk.forEach(function (t, k) {
      if (t.k !== "w") return;
      var w = t.v, prev = k > 0 ? tk[k - 1] : null;
      for (var i = 0; i < POSS.length; i++) {
        var c = POSS[i]; if (w.length <= c.length || w.slice(-c.length) !== c) continue;
        var b = w.slice(0, -c.length), bi = wordItems(b);
        if (UNIT_PCT[b] || (bi && bi.length && bi.every(function (x) { return x.k === "n" || (x.k === "o" && x.v >= 2) || x.k === "j" || x.k === "s"; }))) { out.push(t.v); return; }
      }
      if (Object.prototype.hasOwnProperty.call(UNITW, w) && UNITW[w] > 0 && UNITW[w] < 1 && !(prev && prev.k === "w" && prev.v === JOIN)) out.push(t.v);
    });
    return out;
  };
  V.readings = function (span) { return detailed(span).map(function (r) { return r.v; }).sort(function (a, b) { return a - b; }); };
  V.hasReading = function (span, v) { var n = Number(v); return detailed(span).some(function (r) { return NUMEQ(r.v, n); }); };
  /* ---------- the carried scale (ml2-gaps, STATE ruling 3b of «ml2-s5 DONE»): a closed-class grammar rule, never a word list ----------
     A number of hers that ends on a scale word carries that scale to the bare numbers that follow it in her reasoning: a budget of
     «2 million and 500», a server of «3 million and 100», «600 short» ⇒ the 600 stands for 600 thousand. The scales are the table's own
     scale words (SCALE).
     carried(span, value): the scales the value carries AS SHE WROTE IT — the carried scale of the reading of span that equals value (sc > 1);
       a value no reading gives directly but a bare reading times a scale word gives (a line already stored under a carried scale: her «600» kept
       as 600 000) carries that scale on; plain digits and a units reading carry nothing.
     carryReadings(span, scales): the readings of a bare number (her span has no scale word of its own) under each carried scale. They are
       readings ONLY with the scales of a line's operands; the readings of the span alone are unchanged. */
  var SCALES = Object.keys(SCALE).map(function (k) { return SCALE[k]; }).filter(function (v, i, a) { return v >= 1000 && a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
  V.SCALES = SCALES.slice();
  V.carried = function (span, value) {
    var n = Number(value), R = detailed(span, true), out = []; if (value === "" || value == null || !isFinite(n)) return out;
    var put = function (s) { if (s > 1 && out.indexOf(s) < 0) out.push(s); };
    var hit = R.filter(function (r) { return NUMEQ(r.v, n); });
    if (hit.length) hit.forEach(function (r) { put(r.sc); });
    else R.forEach(function (r) { if (r.bare && r.v) SCALES.forEach(function (S) { if (NUMEQ(r.v * S, n)) put(S); }); });
    return out.sort(function (a, b) { return a - b; });
  };
  function bareOf(span) { return detailed(span, true).filter(function (r) { return r.bare && r.v; }); }
  V.carryReadings = function (span, scales) {
    var R = detailed(span, true); if (!R.length || R.some(function (r) { return !r.bare && r.sc > 1; }) || !(scales || []).length) return [];
    var out = []; bareOf(span).forEach(function (r) { scales.forEach(function (S) { var v = r.v * S; if (S > 1 && !out.some(function (x) { return NUMEQ(x, v); })) out.push(v); }); });
    return out.sort(function (a, b) { return a - b; });
  };
  /* a range (ruling 1: a range is its pair): lo < hi, each a reading of her span; when the other end carries a scale, a bare end is read
     ONLY under that scale («from 11.5 to 12.5 billion»: the scale written once after the range carries to its first end — 11.5 alone is
     not her first end) */
  V.rangeOk = function (span, lo, hi) {
    var a = Number(lo), b = Number(hi); if (lo === "" || hi === "" || lo == null || hi == null || !isFinite(a) || !isFinite(b) || !(a < b)) return false;
    var R = detailed(span, true), B = bareOf(span);
    var end = function (x, other) { var sc = V.carried(span, other);
      return R.some(function (r) { return NUMEQ(r.v, x) && (!r.bare || !sc.length); }) || sc.some(function (S) { return B.some(function (r) { return NUMEQ(r.v * S, x); }); }); };
    return end(a, b) && end(b, a);
  };
  /* her unit: one unit of her last WRITTEN digit times her scale word (C9). With her value, the step of the reading that gives it.
     approx (ml2-gaps2): her verified sign of approximation (approx_span). Without it, a number with no scale word has the strict step (st1:
     a whole number is exact to the unit); with it, or under a scale word, the place of her last non-zero digit (st). Under a CARRIED scale
     (her bare number stored as reading × S, ruling Q2): the place of her last non-zero digit × S. */
  V.herUnit = function (span, her, approx) {
    var R = detailed(span); if (!R.length) return 1; var pick = function (r) { return approx ? r.st : r.st1; };
    if (her !== undefined && her !== null && her !== "") { var h = Number(her);
      for (var i = 0; i < R.length; i++) if (NUMEQ(R[i].v, h)) return pick(R[i]);
      for (var k = 0; k < R.length; k++) if (R[k].bare && R[k].v) for (var q = 0; q < SCALES.length; q++) if (NUMEQ(R[k].v * SCALES[q], h)) return R[k].st * SCALES[q]; }
    var tk = tokens(norm(span)), lastSpan = "";
    // the last phrase of the span is her last written number
    for (var j = tk.length - 1; j >= 0; j--) { if (tk[j].k === "num" || (tk[j].k === "w" && wordItems(tk[j].v))) { lastSpan = tokSpan(tk, j); break; } }
    var L = lastSpan ? detailed(lastSpan) : R; return L.length ? pick(L[0]) : 1;
  };
  function tokSpan(tk, j) {   // the maximal run of numeral tokens that ends at j
    var i = j; while (i > 0 && (tk[i - 1].k === "num" || (tk[i - 1].k === "w" && wordItems(tk[i - 1].v)))) i--;
    return tk.slice(i, j + 1).map(function (t) { return t.v; }).join(" ");
  }
  /* ruling R1 (2026-12-23): her number is the CORRECT rounding of the computed value at her last written digit — within half a unit of
     that digit (a tie, exactly half, rounds either way). One full unit (S1) accepted 2.67 written as 2; half a unit does not. */
  V.withinStep = function (computed, her, span, approx) { return Math.abs(Number(computed) - Number(her)) <= V.herUnit(span, her, approx) / 2 * (1 + 1e-9); };
  /* ruling Q2 (coordinator, ml2-gaps2): under a carried scale R1 applies — the reading bare × S nearest the computed value, when it is within
     half of (the place of her last non-zero digit × S); null when none is. Only with the scales of a line's operands (carryReadings' rule) */
  V.carryRound = function (span, scales, computed) {
    var R = detailed(span, true), c = Number(computed), best = null; if (!R.length || R.some(function (r) { return !r.bare && r.sc > 1; }) || !isFinite(c)) return null;
    R.forEach(function (r) { if (!r.bare || !r.v) return; (scales || []).forEach(function (S) { if (!(S > 1)) return; var v = r.v * S;
      if (Math.abs(c - v) <= r.st * S / 2 * (1 + 1e-9) && (best == null || Math.abs(c - v) < Math.abs(c - best))) best = v; }); });
    return best;
  };
  V.roundOk = V.withinStep;

  /* ---------- calc: a small parser over the expr alphabet ($k, digits, + - * / % ^ ( ), spaces); no eval ---------- */
  function parseExpr(src) {
    var s = String(src == null ? "" : src), i = 0;
    if (!/^[$0-9+\-*/%().^ ]*$/.test(s)) throw new Error("expr not arithmetic: " + s);
    var peek = function () { while (s.charAt(i) === " ") i++; return s.charAt(i); };
    var bad = function () { throw new Error("expr malformed at " + i + ": " + s); };
    function primary() {
      var c = peek(), m;
      if (c === "(") { i++; var e = sum(); if (peek() !== ")") bad(); i++; return e; }
      if (c === "$") { i++; m = /^[0-9]+/.exec(s.slice(i)); if (!m) bad(); i += m[0].length; return { ref: Number(m[0]) }; }
      m = /^[0-9]+(\.[0-9]+)?/.exec(s.slice(i)); if (m) { i += m[0].length; return { num: Number(m[0]) }; }
      return bad();
    }
    function power() { var b = primary(); if (peek() === "^") { i++; return { op: "^", a: b, b: unary() }; } return b; }
    function unary() { var c = peek(); if (c === "-") { i++; return { op: "neg", a: unary() }; } if (c === "+") { i++; return unary(); } return power(); }
    function prod() { var v = unary(); for (;;) { var c = peek(); if (c === "*" && s.charAt(i + 1) === "*") bad(); if (c === "*" || c === "/" || c === "%") { i++; v = { op: c, a: v, b: unary() }; } else return v; } }
    function sum() { var v = prod(); for (;;) { var c = peek(); if (c === "+" || c === "-") { i++; v = { op: c, a: v, b: prod() }; } else return v; } }
    var tree = sum(); if (peek() !== "") bad(); return tree;
  }
  function evalNode(n, vals) {
    if ("num" in n) return n.num;
    if ("ref" in n) { var v = vals[n.ref - 1]; if (v === undefined || v === null || v === "" || isNaN(Number(v))) throw new Error("input $" + n.ref + " has no value"); return Number(v); }
    var a = evalNode(n.a, vals); if (n.op === "neg") return -a;
    var b = evalNode(n.b, vals);
    if (n.op === "+") return a + b; if (n.op === "-") return a - b; if (n.op === "*") return a * b;
    if (n.op === "/") { if (b === 0) throw new Error("division by zero"); return a / b; }
    if (n.op === "%") { if (b === 0) throw new Error("remainder by zero"); return a % b; }
    return Math.pow(a, b);
  }
  V.evalExpr = function (expr, vals) { var r = evalNode(parseExpr(expr), vals || []); if (!isFinite(r)) throw new Error("expr not finite: " + expr); return r; };
  /* one calc item {expr, result, result_span} over its inputs' values ⇒ {ok, value, exact, rounded, reason}; never throws.
     ok = her number is the exact value, or its correct rounding at her last written digit (R1; x.approx is not consulted: her sign of
     approximation is evidence, not a requirement). exact:false + rounded:true is shown with «≈» and asks nothing. */
  V.calcCheck = function (x, vals) {
    var r;
    try { r = V.evalExpr(x.expr, vals); } catch (e) { return { ok: false, value: null, exact: false, rounded: false, reason: e.message }; }
    if (x.result === "" || x.result == null) return { ok: true, value: r, exact: true, rounded: false, reason: "" };
    var her = Number(x.result), exact = NUMEQ(r, her), rounded = !exact && V.withinStep(r, her, x.result_span, !!x.approx), ok = exact || rounded;
    return { ok: ok, value: r, exact: exact, rounded: rounded, reason: ok ? "" : x.expr + " = " + r + " ≠ " + x.result + " (not its rounding at her last digit: half of " + V.herUnit(x.result_span, her, !!x.approx) + ")" };
  };

  /* ---------- units ---------- */
  var UNIT_KEYS = {}, UNIT_PCT = {}, USUF = [], UPER = [], UPIN = [], ULAB = [], UNIT_INFO = {};
  T.UNITS.split("|").forEach(function (sec) {
    var i = sec.indexOf("="), dim = sec.slice(0, i), list = sec.slice(i + 1).split(",");
    if (dim === "suffix") { USUF = list.map(norm); return; }
    if (dim === "per") { UPER = list.map(norm); return; }   // ml2-b1 (G10): the word joining a compound unit («metre per second»)
    if (dim === "label") { ULAB = list.map(norm); return; }   // ml2-b3 (A2, behind APP.Q31.ML2_A2): item words a number after them NAMES (problem 4), not a quantity
    if (dim === "perin") { UPIN = list.map(norm); return; }   // ml2-b3 (ruling Q4): the «in» word before a TIME unit joins a compound too («9 m3 in an hour»)
    list.forEach(function (e) {
      var star = e.indexOf("*"), name = star >= 0 ? e.slice(0, star) : e, fx = star >= 0 ? e.slice(star + 1).split("~") : null;
      var k = norm(name.split("|").join("")).replace(/ /g, ""); UNIT_KEYS[k] = dim; if (dim === "percent") UNIT_PCT[k] = true;
      UNIT_INFO[k] = { key: k, dim: dim, cls: fx ? dim + (fx[1] ? "~" + fx[1] : "") : "u:" + k, f: fx ? Number(fx[0]) : null };
    });
  });
  V.unitDim = function (u) { var k = norm(u).replace(/ /g, ""); if (Object.prototype.hasOwnProperty.call(UNIT_KEYS, k)) return UNIT_KEYS[k]; var c = compoundOf(u); return c ? c.dim : ""; };
  V.unitIn = function (unit, span) { return !unit || V.spanIn(unit, span); };
  function infoOfJoined(j) {   // a table unit, also fused to a scale word or followed by a suffix (the adjective -i, the copula -e)
    var cands = [j]; USUF.forEach(function (f) { if (j.length > f.length && j.slice(-f.length) === f) cands.push(j.slice(0, -f.length)); });
    for (var i = 0; i < cands.length; i++) {
      if (Object.prototype.hasOwnProperty.call(UNIT_INFO, cands[i])) return UNIT_INFO[cands[i]];
      for (var s in SCALE) if (cands[i].indexOf(s) === 0 && Object.prototype.hasOwnProperty.call(UNIT_INFO, cands[i].slice(s.length))) return UNIT_INFO[cands[i].slice(s.length)];
    }
    return null;
  }
  function unitOfJoined(j) { var x = infoOfJoined(j); return x ? x.dim : ""; }
  /* the classified units written in a span, in her order, with their table entry {key, dim, cls, f} (a unit may sit before or after the
     number, fused or with a suffix) */
  V.unitsIn = function (span) {
    var all = tokens(norm(span)), tk = all.map(function (t, k) { return { k: t.k, v: t.v, at: k }; }).filter(function (t) { return t.k !== "num" && t.k !== "minus"; }), out = [];
    /* ml2-b3 (ruling Q4): «X dar saat / dar ruz / dar mah / dar sanie» (the table's «perin» word) is a compound unit with the same exact
       ratio as the «per» word — Persian grammar, not a convention. Only before a TIME unit written bare or with the copula suffix, both words
       written next to it, and never when the time word is a moment, not a rate: followed by a number («at hour 5»), by a numeral or calendar
       word («on the first day», «next month»), or carrying the adjective -i («in an hour that») */
    function inRate(b, j, from, L2) {
      if (b.dim !== "time" || (j !== b.key && j !== b.key + USUF[1])) return false;   // the table's suffixes are «adjective -i, copula -e»: bare or the copula only
      var nx = all[tk[from + L2 - 1].at + 1];
      if (!nx) return true;
      if (nx.k === "num" || nx.k === "minus" || nx.k === "pct") return false;
      return !(nx.k === "w" && (detailed(nx.v).length || V.calWord(nx.v)));
    }
    for (var i = 0; i < tk.length;) {
      var hit = 0;
      for (var L = Math.min(3, tk.length - i); L >= 1 && !hit; L--) { var d = infoOfJoined(tk.slice(i, i + L).map(function (t) { return t.v; }).join("")); if (d) { out.push(d); hit = L; } }
      /* ml2-b1 (G10): a compound unit — a unit, the table's «per» word, a unit («metre per second») — is ONE unit: its dimension the ratio of
         the two, its factor the ratio of their factors (null when either has none), its key her words joined by the per word */
      var perW = hit && i + hit + 1 < tk.length ? tk[i + hit].v : "", isIn = !!perW && UPIN.indexOf(perW) >= 0;
      if (hit && i + hit + 1 < tk.length && (UPER.indexOf(perW) >= 0 || isIn) && (!isIn || (tk[i + hit].at === tk[i + hit - 1].at + 1 && tk[i + hit + 1].at === tk[i + hit].at + 1))) {   // the «in» word joins only words written next to it («9 m3 in 2 hours» is no rate)
        for (var L2 = Math.min(3, tk.length - i - hit - 1); L2 >= 1; L2--) { var jw = tk.slice(i + hit + 1, i + hit + 1 + L2).map(function (t) { return t.v; }).join(""), b = infoOfJoined(jw);
          if (b && isIn && !inRate(b, jw, i + hit + 1, L2)) b = null;
          if (b) { var a = out.pop(); out.push({ key: a.key + " " + tk[i + hit].v + " " + b.key, dim: a.dim + "/" + b.dim, cls: a.cls + "/" + b.cls, f: a.f != null && b.f != null ? a.f / b.f : null, fn: a.f, fd: b.f }); hit += 1 + L2; break; } }
      }
      i += hit || 1;
    }
    return out;
  };
  V.unitsOf = function (span) { return V.unitsIn(span).map(function (x) { return x.dim; }); };
  /* one unit word ⇒ its table entry, or null when the table does not classify it */
  function compoundOf(u) { var L = V.unitsIn(u || ""); return L.length === 1 && L[0].dim.indexOf("/") > 0 ? L[0] : null; }
  V.unitInfo = function (u) { var k = norm(u).replace(/ /g, ""); return k ? infoOfJoined(k) || compoundOf(u) : null; };
  /* commensurable units: the EXACT factor r with 1 a = r b, or null (unclassified, another dimension, another group, or a unit without a
     fixed ratio). Same unit ⇒ 1. No conventional conversion (a month is not 30 days). */
  V.unitRatio = function (a, b) {
    var x = V.unitInfo(a), y = V.unitInfo(b); if (!x || !y) return null;
    if (x.key === y.key) return 1;
    if (x.cls !== y.cls || x.f == null || y.f == null) return null;
    if (x.fd != null || y.fd != null) { var xn = x.fd != null ? x.fn : x.f, xd = x.fd != null ? x.fd : 1, yn = y.fd != null ? y.fn : y.f, yd = y.fd != null ? y.fd : 1; return (xn * yd) / (xd * yn); }   // a compound unit: one division of the products, so 3600 / 1000 stays exact
    return x.f / y.f;
  };
  /* additive mixing only: a + or - whose two sides carry different table dimensions; products, ratios, powers have no table dimension */
  V.dimCheck = function (expr, dims) {
    var bad = [];
    (function dim(n) {
      if ("num" in n) return "";
      if ("ref" in n) return (dims || [])[n.ref - 1] || "";
      if (n.op === "neg") return dim(n.a);
      var a = dim(n.a), b = dim(n.b);
      if (n.op === "+" || n.op === "-") { if (a && b && a !== b) bad.push(a + " " + n.op + " " + b); return a || b; }
      if (n.op === "%") return a;
      return "";
    })(parseExpr(expr));
    return { ok: !bad.length, conflicts: bad };
  };

  /* ---------- calendar: the closed grammar, resolved with a43's converter ---------- */
  var CW = {}; T.CALWORDS.split("|").forEach(function (sec) { var o = kv(sec); for (var k in o) CW[k] = o[k].split(",").map(norm); });
  var FOLD = CW.fold[0], FOLD_RE = new RegExp(FOLD.charAt(0), "g");
  var WD = words(T.WEEKDAYS).map(function (e) { return e.split("|").map(norm); });                         // Saturday .. Friday
  var MSEC = T.MONTHS.split(" ; "), mtab = function (sec) { return words(sec).map(function (e) { return e.split("/").map(function (v) { return v.split("|").map(norm); }); }); };
  var MO = mtab(MSEC[0]), MG = mtab(MSEC[1]);                                                                      // Jalali, Gregorian
  var RD = words(T.RELDAYS).map(function (e) { var p = e.split("="); return { parts: p[0].split("|").map(norm), n: Number(p[1]) }; });
  V.MONTHS_JALALI = MO.map(function (vs) { return vs[0].join(""); });
  V.MONTHS_GREGORIAN = MG.map(function (vs) { return vs[0].join(""); });
  /* ml2-b1 (item 5): a word of the calendar grammar's own tables (a month, a weekday, a relative day, a calendar word), with the table's suffixes */
  V.calWord = function (w) {
    w = norm(w).replace(/ /g, ""); if (!w) return false;
    var L = []; MO.concat(MG).forEach(function (vs) { vs.forEach(function (v) { L.push(v.join("")); }); }); WD.forEach(function (v) { L.push(v.join("")); }); RD.forEach(function (r) { L.push(r.parts.join("")); });
    Object.keys(CW).forEach(function (k) { if (k !== "suf" && k !== "fold" && k !== "cop") CW[k].forEach(function (x) { L.push(x.replace(/ /g, "")); }); });
    return inL(L, w);
  };
  /* ml2-b1 (item 5, WORKLOG 213): the words of a goal_update.text come from her span — or, for a PARAMETER-only change (ruling go13: the
     open goal's words with her changed part), every word not in her span is the open goal's and every word not in the open goal (her
     changed part) is a parameter: a numeral reading or a calendar word. Word = a token of norm(); «in» = a substring of the normed text.
     ⇒ "" or the reason. No word list: the numeral and calendar tables are the module's own */
  /* ml2-b3 (A2): does her span name an ITEM by a number — a number written right after an item word of the units table's «label» list (the
     word may carry the ezafe or a suffix of the table)? */
  V.itemNumber = function (span) {
    var tk = tokens(norm(span)), lab = function (v) { return ULAB.some(function (l) { return v === l || (v.indexOf(l) === 0 && USUF.concat([""]).indexOf(v.slice(l.length)) >= 0); }); };
    for (var i = 1; i < tk.length; i++) if ((tk[i].k === "num" || (tk[i].k === "w" && detailed(tk[i].v).length)) && tk[i - 1].k === "w" && lab(tk[i - 1].v)) return true;
    return false;
  };
  V.goalWordsOk = function (text, span, goal, opts) {
    var tk = function (x) { return norm(x).split(/[^\p{L}\p{N}]+/u).filter(Boolean); };
    var ns = norm(span), ng = norm(goal || ""), W = tk(text), notS = W.filter(function (w) { return ns.indexOf(w) < 0; });
    if (!notS.length) return "";
    if (!ng) return "words not in her span: " + notS.join(" ");
    if (opts && opts.a2 && V.itemNumber(span)) return "A2: her number names WHICH item the goal is about — no go13 parameter; words not in her span: " + notS.join(" ");
    var notG = notS.filter(function (w) { return ng.indexOf(w) < 0; }); if (notG.length) return "words in neither her span nor the open goal: " + notG.join(" ");
    var mine = W.filter(function (w) { return ng.indexOf(w) < 0; }), nonParam = mine.filter(function (w) { return !V.readings(w).length && !V.calWord(w); });
    if (nonParam.length) return "the open goal's words (" + notS.join(" ") + ") kept for a change that is not a parameter (" + nonParam.join(" ") + ")";
    return "";
  };
  /* ml2-b3 (ruling Q4's reading, applied to the calendar — reported for review): the fused copula (the table's «cop»: «Thursday-is» written as
     one word) is Persian grammar, like the «in» rate word; a calendar word may carry it (CW.cop), never a detached ordinal (CW.suf as it was) */
  var inL = function (list, w) { if (list.indexOf(w) >= 0) return true; var S2 = CW.suf.concat(CW.cop || []); for (var i = 0; i < S2.length; i++) { var f = S2[i]; if (w.length > f.length && w.slice(-f.length) === f && list.indexOf(w.slice(0, -f.length)) >= 0) return true; } return false; };
  function matchParts(cells, i, parts) {   // a table entry at cell i: fused in one word (optionally with a suffix) or spread over consecutive words
    var c = cells[i]; if (!c || c.k !== "w") return 0;
    if (inL([parts.join("")], c.v)) return 1;
    if (parts.length < 2) return 0;
    for (var k = 0; k < parts.length; k++) { var x = cells[i + k]; if (!x || x.k !== "w") return 0; if (k < parts.length - 1 ? x.v !== parts[k] : !inL([parts[k]], x.v)) return 0; }
    return parts.length;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function isoAdd(iso, n) { var p = iso.split("-"); var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)); return d.getUTCFullYear() + "-" + pad2(d.getUTCMonth() + 1) + "-" + pad2(d.getUTCDate()); }
  function wdOf(iso) { var p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay(); }
  function gOk(y, m, d) { var x = new Date(Date.UTC(y, m - 1, d)); return x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? y + "-" + pad2(m) + "-" + pad2(d) : null; }
  function jOk(G, y, m, d) { if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null; var iso = G.j2g(y, m, d); if (!iso) return null; var b = G.g2j(iso); return b && b[0] === y && b[1] === m && b[2] === d ? iso : null; }
  function nearestJ(G, today, m, d) {   // the nearest past and the nearest future occurrence of a Jalali day-month
    var jy = G.g2j(today)[0], c = [jy - 1, jy, jy + 1].map(function (y) { return jOk(G, y, m, d); }).filter(Boolean), out = [];
    var past = c.filter(function (x) { return x <= today; }).pop(), fut = c.filter(function (x) { return x >= today; })[0];
    if (past) out.push(past); if (fut && fut !== past) out.push(fut); return out;
  }
  function monthLast(G, y, m) { return isoAdd(m === 12 ? G.j2g(y + 1, 1, 1) : G.j2g(y, m + 1, 1), -1); }
  function isNumCell(c) { return c && (c.k === "num" ? /^\d+$/.test(c.v) : c.k === "w" && !!wordItems(c.v)); }
  function numRun(cells, j) { var i = j; while (i > 0 && isNumCell(cells[i - 1])) i--; return i; }   // start of the numeral run ending at j
  function intReadings(cells, a, b) { return V.readings(cells.slice(a, b + 1).map(function (c) { return c.v; }).join(" ")).filter(function (v) { return v >= 1 && v === Math.floor(v); }); }
  function monthAt(cells, i) {
    for (var m = 0; m < 12; m++) for (var v = 0; v < MO[m].length; v++) { var n = matchParts(cells, i, MO[m][v]); if (n) return { m: m + 1, n: n, g: false }; }
    for (var mg = 0; mg < 12; mg++) for (var vg = 0; vg < MG[mg].length; vg++) { var ng = matchParts(cells, i, MG[mg][vg]); if (ng) return { m: mg + 1, n: ng, g: true }; }
    return null;
  }
  function gLast(y, m) { return gOk(y, m, new Date(Date.UTC(y, m, 0)).getUTCDate()); }
  function nearestG(today, m, d, last) {   // the nearest past and the nearest future occurrence of a Gregorian day-month (or of the month's last day)
    var gy = Number(today.slice(0, 4)), c = [gy - 1, gy, gy + 1].map(function (y) { return last ? gLast(y, m) : gOk(y, m, d); }).filter(Boolean), out = [];
    var past = c.filter(function (x) { return x <= today; }).pop(), fut = c.filter(function (x) { return x >= today; })[0];
    if (past) out.push(past); if (fut && fut !== past) out.push(fut); return out;
  }
  function jShift(tj, k) { var m = tj[1] - 1 + k, y = tj[0] + Math.floor(m / 12); m = ((m % 12) + 12) % 12; return [y, m + 1]; }   // the Jalali month k months from today's
  function wdAt(cells, i) { for (var d = 0; d < 7; d++) { if (WD[d].length > 1) { var n2 = matchParts(cells, i, WD[d]); if (n2) return { d: (d + 6) % 7, n: n2 }; } } for (var e = 0; e < 7; e++) { if (WD[e].length === 1) { var n1 = matchParts(cells, i, WD[e]); if (n1) return { d: (e + 6) % 7, n: n1 }; } } return null; }
  function rdAt(cells, i) { var best = null; RD.forEach(function (r) { var n = matchParts(cells, i, r.parts); if (n && (!best || n > best.len || (n === best.len && r.parts.join("").length > best.l2))) best = { n: r.n, len: n, l2: r.parts.join("").length }; }); return best; }
  var isW = function (c, list) { return c && c.k === "w" && inL(list, c.v); };
  /* calReadings(span, todayIso, G) ⇒ {inGrammar, isos[], conflict}. G = a43's APP.AGE (j2g/g2j); the page's own calendar, never a second one. */
  V.calReadings = function (span, today, G) {
    G = G === undefined ? (A && A.AGE) : G;
    if (!G || typeof G.j2g !== "function" || typeof G.g2j !== "function") throw new Error("a50: the calendar needs a43 (APP.AGE.j2g / g2j)");
    var cells = tokens(norm(span).replace(FOLD_RE, FOLD.charAt(1))), sets = [], wds = [], months = [], ref = false;
    var tj = G.g2j(today);
    for (var i = 0; i < cells.length;) {
      var c = cells[i], r, m, w;
      if ((r = rdAt(cells, i))) { sets.push([isoAdd(today, r.n)]); i += r.len; continue; }
      if ((w = wdAt(cells, i))) {
        var j = i + w.n; while (isW(cells[j], CW["this"])) j++;
        var mode = isW(cells[j], CW.fwd) ? "fwd" : isW(cells[j], CW.back) ? "back" : "";
        if (mode) j++;
        var nx = isoAdd(today, 1); while (wdOf(nx) !== w.d) nx = isoAdd(nx, 1);
        var pv = isoAdd(today, -1); while (wdOf(pv) !== w.d) pv = isoAdd(pv, -1);
        var s = [pv, nx]; if (wdOf(today) === w.d) s.push(today); if (mode === "fwd") s.push(isoAdd(nx, 7)); if (mode === "back") s.push(isoAdd(pv, -7));
        wds.push({ d: w.d, set: s }); i = j; continue;
      }
      if (isW(c, CW.start) || isW(c, CW.end)) {
        var isEnd = isW(c, CW.end), k = i + 1; while (isW(cells[k], CW["this"])) k++;
        if (isW(cells[k], CW.month) && !monthAt(cells, k)) {
          var k2 = k + 1, fw = isW(cells[k2], CW.fwd), bk = isW(cells[k2], CW.back);
          if (bk) { var pm = jShift(tj, -1); sets.push([isEnd ? monthLast(G, pm[0], pm[1]) : G.j2g(pm[0], pm[1], 1)]); i = k2 + 1; continue; }   // start / end of LAST month
          if (fw && isEnd) { var xm = jShift(tj, 1); sets.push([monthLast(G, xm[0], xm[1])]); i = k2 + 1; continue; }                          // end of NEXT month
          var nm = tj[1] === 12 ? [tj[0] + 1, 1] : [tj[0], tj[1] + 1];
          if (isEnd) sets.push([monthLast(G, tj[0], tj[1])]);
          else { var st = [G.j2g(nm[0], nm[1], 1)]; if (tj[2] === 1 && !fw) st.push(today); sets.push(st); }
          i = fw ? k2 + 1 : k2; continue;
        }
        if (isW(cells[k], CW.year)) {
          if (isEnd) sets.push([isoAdd(G.j2g(tj[0] + 1, 1, 1), -1)]); else sets.push([G.j2g(tj[0] + 1, 1, 1)]);
          i = k + 1; continue;
        }
        if ((m = monthAt(cells, k)) && m.g) { sets.push(isEnd ? nearestG(today, m.m, 0, true) : nearestG(today, m.m, 1)); i = k + m.n; continue; }
        if ((m = monthAt(cells, k))) {
          var out = [];
          if (isEnd) { var jy = tj[0]; [jy - 1, jy, jy + 1].forEach(function (y) { out.push(monthLast(G, y, m.m)); }); var pa = out.filter(function (x) { return x <= today; }).pop(), fu = out.filter(function (x) { return x >= today; })[0]; out = [pa, fu].filter(Boolean); }
          else out = nearestJ(G, today, m.m, 1);
          sets.push(out); i = k + m.n; continue;
        }
        i++; continue;
      }
      if (isNumCell(c)) {
        var e = i; while (isNumCell(cells[e + 1])) e++;
        var after = e + 1; if (cells[after] && cells[after].k === "w" && CW.suf.indexOf(cells[after].v) >= 0 && !monthAt(cells, after)) after++;   // a detached ordinal suffix (5 -th Dey)
        var unit = isW(cells[after], CW.day) ? 1 : isW(cells[after], CW.week) ? 7 : 0;
        if (unit) {
          var f2 = isW(cells[after + 1], CW.fwd), b2 = isW(cells[after + 1], CW.back);
          if (f2 || b2) {
            if (isW(cells[after + 2], CW.ref)) { ref = true; i = after + 3; continue; }       // three days after THE EXAM: relative to an event
            sets.push(intReadings(cells, i, e).map(function (n) { return isoAdd(today, (f2 ? 1 : -1) * n * unit); })); i = after + 2; continue;
          }
          i = after + 1; continue;
        }
        if ((m = monthAt(cells, after))) {
          var days = intReadings(cells, i, e).filter(function (d) { return d <= 31; }), y = after + m.n, years = [];
          if (isW(cells[y], CW.year)) y++;
          if (cells[y] && cells[y].k === "num" && /^\d{4}$/.test(cells[y].v)) years = [Number(cells[y].v)];
          else if (cells[y] && cells[y].k === "num" && /^\d{2}$/.test(cells[y].v)) years = [1300 + Number(cells[y].v), 1400 + Number(cells[y].v)];
          var o2 = [];
          if (m.g && years.length && years[0] < 1700) years = years.slice(0, 1).map(function (yy) { return yy - 1300 + 1900; }).concat(years.slice(0, 1).map(function (yy) { return yy - 1300 + 2000; }));   // two digits: 19yy / 20yy
          days.forEach(function (d) {
            if (m.g) { if (years.length) years.forEach(function (yy) { var xg = gOk(yy, m.m, d); if (xg) o2.push(xg); }); else nearestG(today, m.m, d).forEach(function (x) { o2.push(x); }); return; }
            if (years.length) years.forEach(function (yy) { var x = jOk(G, yy, m.m, d); if (x) o2.push(x); }); else nearestJ(G, today, m.m, d).forEach(function (x) { o2.push(x); });
          });
          sets.push(o2); i = years.length ? y + 1 : after + m.n; continue;
        }
        i = e + 1; continue;
      }
      if (c.k === "num" && /^\d+([\/\-.])\d+(\1\d+)?$/.test(c.v)) {
        var pp = c.v.split(/[\/\-.]/).map(Number), sep = c.v.replace(/\d/g, "").charAt(0), o3 = [];
        if (pp.length === 3) {
          var Y, M, D; if (String(c.v.split(sep)[0]).length === 4) { Y = pp[0]; M = pp[1]; D = pp[2]; } else if (String(c.v.split(sep)[2]).length === 4) { Y = pp[2]; M = pp[1]; D = pp[0]; }
          if (Y != null) { var x3 = Y < 1700 ? jOk(G, Y, M, D) : gOk(Y, M, D); if (x3) o3.push(x3); }
          else if (String(c.v.split(sep)[0]).length === 2) [1300 + pp[0], 1400 + pp[0]].forEach(function (yy) { var x4 = jOk(G, yy, pp[1], pp[2]); if (x4) o3.push(x4); });
          sets.push(o3);
        } else if (sep === "/") { nearestJ(G, today, pp[0], pp[1]).concat(nearestJ(G, today, pp[1], pp[0])).forEach(function (x) { if (o3.indexOf(x) < 0) o3.push(x); }); sets.push(o3); }
        i++; continue;
      }
      if (isW(c, CW.month) && !monthAt(cells, i) && (isW(cells[i + 1], CW.fwd) || isW(cells[i + 1], CW.back)) && !isNumCell(cells[i - 1])) {   // next / last month: a month, no day
        var sm = jShift(tj, isW(cells[i + 1], CW.fwd) ? 1 : -1); months.push({ from: G.j2g(sm[0], sm[1], 1), to: monthLast(G, sm[0], sm[1]) }); i += 2; continue;
      }
      if (isW(c, CW.week) && isW(cells[i + 1], CW.fwd) && !isNumCell(cells[i - 1])) {           // next week: the next Jalali week (Saturday), or seven days on
        var sat = isoAdd(today, 1); while (wdOf(sat) !== 6) sat = isoAdd(sat, 1);
        sets.push(sat === isoAdd(today, 7) ? [sat] : [sat, isoAdd(today, 7)]); i += 2; continue;
      }
      i++;
    }
    if (!ref && !sets.length && !wds.length && months.length === 1) return { inGrammar: true, isos: [], conflict: false, granular: "month", month: months[0] };   // a month named, no day: iso «unresolved»
    if (ref || (!sets.length && !wds.length)) return { inGrammar: false, isos: [], conflict: false };
    var res;
    if (sets.length) { res = sets[0].slice(); sets.slice(1).forEach(function (s) { res = res.filter(function (x) { return s.indexOf(x) >= 0; }); }); wds.forEach(function (w) { res = res.filter(function (x) { return wdOf(x) === w.d; }); }); }
    else { res = wds[0].set.slice(); wds.slice(1).forEach(function (w) { res = res.filter(function (x) { return w.set.indexOf(x) >= 0; }); }); }
    var uniq = []; res.forEach(function (x) { if (uniq.indexOf(x) < 0) uniq.push(x); }); uniq.sort();
    var anyEmpty = sets.some(function (s) { return !s.length; });
    return { inGrammar: true, isos: uniq, conflict: !uniq.length && !anyEmpty };
  };
  /* when {span, hour, iso}: inside the grammar the page's day must be the model's; outside it the model's iso is kept, as the coach's reading */
  V.whenCheck = function (when, today, G) {
    if (!when || !when.span) return { ok: true, inGrammar: false, isos: [], by: "none" };
    var r = V.calReadings(when.span, today, G);
    if (!r.inGrammar) return { ok: true, inGrammar: false, isos: [], by: "coach" };
    if (r.granular === "month") return { ok: when.iso === "unresolved", inGrammar: true, isos: [], month: r.month, granular: "month", by: "page" };   // she named a month, not a day: no day is picked for her
    return { ok: r.isos.indexOf(when.iso) >= 0, inGrammar: true, isos: r.isos, conflict: r.conflict, by: "page" };
  };
  /* ml2-b3 (coordinator ruling A4, used only behind APP.Q31.ML2_A4): a weekday said on that same weekday reads today AND seven days on (and
     seven days back) — the page's calendar gives them all; null when the span is not such a weekday. ⇒ the readings, sorted */
  /* ml2-b5 (APP.Q31.ML2_FCCAL, used only for a FORECAST's due): a due named as a period of the calendar, read the way the page's own DATE
     readers already read it — never a window invented here:
       «this week» (the table's «this» word + «week»)  ⇒ the end of the Iranian week (the coming Friday; today when today is Friday) — the
                                                        reading A.willWhen (a36) gives «the end of the week»;
       «this month» / «this year»                       ⇒ the last day of the Jalali month / year — the day calReadings gives «the end of the
                                                        month / year» (a forecast «this month» is judged when the month is over);
       «next week» («week» + the table's «fwd» word)    ⇒ seven days on — A.willWhen's reading of «next week» (calReadings alone offers two
                                                        days: the next Saturday and seven days on).
     Only when the span is exactly that shape (at most one other word before it, which must not be a number or a calendar word: «until this
     month»); ⇒ the ISO day, or "" (not such a span: the caller keeps its own rules). */
  V.periodDue = function (span, today, G) {
    G = G === undefined ? (A && A.AGE) : G;
    if (!G || typeof G.j2g !== "function" || typeof G.g2j !== "function" || !/^\d{4}-\d\d-\d\d$/.test(String(today || ""))) return "";
    var cells = tokens(norm(span).replace(FOLD_RE, FOLD.charAt(1))).filter(function (c) { return c.k === "w" || c.k === "num" || c.k === "lat"; });
    if (cells.length < 2 || cells.length > 3) return "";
    var a = cells[cells.length - 2], b = cells[cells.length - 1], pre = cells.length === 3 ? cells[0] : null;
    if (pre && (pre.k !== "w" || isNumCell(pre) || V.calWord(pre.v))) return "";
    var tj = G.g2j(today);
    if (isW(a, CW["this"])) {
      if (isW(b, CW.week)) { var fr = today; while (wdOf(fr) !== 5) fr = isoAdd(fr, 1); return fr; }
      if (isW(b, CW.month) && !monthAt(cells, cells.length - 1)) return monthLast(G, tj[0], tj[1]);
      if (isW(b, CW.year)) return isoAdd(G.j2g(tj[0] + 1, 1, 1), -1);
      return "";
    }
    if (isW(a, CW.week) && isW(b, CW.fwd)) return isoAdd(today, 7);
    return "";
  };
  /* ml2-b5 (APP.Q31.ML2_FCSURE): is her span ASKED, not stated? — the span holds a question mark of the table, or the first clause mark after
     the span in her message is one («so it came out right, didn't it?»). A fact she states in an earlier clause («the deposit has not come
     yet, — so it came true?») is stated: the question is the last clause's. Punctuation only (the question marks, . ! ; , the dash, newline). */
  V.askedIn = function (span, text) {
    var ns = norm(span), nt = norm(text); if (!ns) return false;
    if (V.asks(ns)) return true;
    var at = nt.indexOf(ns); if (at < 0) return false;
    var rest = nt.slice(at + ns.length), m = END_RE.exec(rest);
    return !!m && V.asks(m[0]);
  };
  /* ml2-b5 (APP.Q31.ML2_FCOMIT): the percents she wrote — every numeral directly followed by a percent sign or the unit table's percent word,
     with the segment of her message that holds it (her own words between the sentence / clause marks . ! ? ; , and a newline — punctuation
     only). ⇒ [{v, seg}] (seg is an exact substring of her text) */
  V.percents = function (text) {
    var raw = String(text == null ? "" : text), out = [];
    raw.split(SPLIT_RE).forEach(function (seg) {
      var tk = tokens(norm(seg));
      tk.forEach(function (t, k) {
        var isP = t.k === "pct" || (t.k === "w" && !!UNIT_PCT[t.v]); if (!isP || k === 0) return;
        var j = k - 1; while (j > 0 && isNumCell(tk[j - 1])) j--;
        if (!isNumCell(tk[k - 1]) && tk[k - 1].k !== "num") return;
        var rs = V.readings(tk.slice(j, k).map(function (c) { return c.v; }).join(" "));
        if (rs.length) { var s0 = seg.trim(); out.push({ v: rs[rs.length - 1], seg: s0 }); }
      });
    });
    return out;
  };
  /* ---------- ml2-b6 (runners/ML2B6.md) — punctuation, numerals, quote marks and the unit table's percent only; no word list ---------- */
  var QM_CH = SM[2].replace(/[\]\\^-]/g, "\\$&"), SEMI_CH = (";" + (SM[3] || "").charAt(0)).replace(/[\]\\^-]/g, "\\$&");
  /* her sentences: split after . ! (followed by a space or the end), a question mark, a semicolon (ASCII or Arabic) or a newline — a decimal
     point inside a number («0.746») is no sentence end. ⇒ [exact substrings, trimmed] */
  /* does a text hold a numeral (a digit, ASCII or of the digit table; a number word or a share word is no numeral)? */
  V.hasNumeral = function (text) { return /[0-9]/.test(norm(text)); };
  V.sentences = function (text) {
    var t = String(text == null ? "" : text), out = [], re = new RegExp("[.!](?=\\s|$)|[" + QM_CH + SEMI_CH + "]|\\n", "g"), m, a = 0;
    while ((m = re.exec(t))) { var seg = t.slice(a, m.index + m[0].length).trim(); if (seg) out.push(seg); a = m.index + m[0].length; }
    var last = t.slice(a).trim(); if (last) out.push(last); return out;
  };
  /* her clauses: the segments between the clause marks . ! ? ; , (ASCII and Arabic) and a newline (as V.percents) — exact substrings, trimmed */
  V.clauses = function (text) { return String(text == null ? "" : text).split(SPLIT_RE).map(function (x) { return x.trim(); }).filter(Boolean); };
  /* ML2_FCONE: do her words name only a PART of a forecast that lists its parts? The forecast's clauses (V.clauses, a colon too); the clause
     that names the count (a reading of 2 or more) is the whole, the others its parts. Her words (4 letters or more; equal, or one stem
     beginning the other — V.namesApart's rule) meet a part clause, not the whole clause, and not every part ⇒ the clauses they meet, else [] */
  V.partNamed = function (span, ftx) {
    var cl = String(ftx == null ? "" : ftx).split(/[:\uFF1A]/).map(V.clauses).reduce(function (a, b) { return a.concat(b); }, []);
    var same = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
    var H = V.words(span).filter(function (w) { return w.length >= 4; }), meets = function (c) { return V.words(c).some(function (x) { return x.length >= 4 && H.some(function (w) { return same(w, x); }); }); };
    var whole = cl.filter(function (c) { return V.readings(c).some(function (v) { return v >= 2 && v === Math.floor(v); }); }), parts = cl.filter(function (c) { return whole.indexOf(c) < 0; });
    if (!whole.length || parts.length < 2 || whole.some(meets)) return [];
    var m = parts.filter(meets); return m.length && m.length < parts.length ? m : [];
  };
  /* the sentence of her text that holds span (span itself when it is not inside one sentence) */
  V.sentenceOf = function (text, span) { var sp = String(span || ""); if (!sp) return ""; var hit = V.sentences(text).filter(function (x) { return V.spanIn(sp, x); })[0];
    return hit ? hit.replace(/[.!\n]+$/, "").replace(new RegExp("[" + SEMI_CH + "]+$"), "").trim() : sp; };
  /* ML2_FCASK2: does the coach's reply ask THE SAME thing the page would ask about her words `span` (and the forecast words `row`, when the
     item names one)? A question of the reply — the sentence that ends with a question mark — that holds one of her span's numbers, or a quote
     («…», two letters or more) inside that question's stretch (from the previous question mark) that is her own words in span or in row (a whole
     word or more of them). Any other question mark (the coach asks about something else) is not the same question. */
  V.asksSame = function (reply, span, row) {
    var t = String(reply == null ? "" : reply); if (!V.asks(t)) return false;
    var nums = V.readings(span || ""), re = new RegExp("[^" + QM_CH + "]*[" + QM_CH + "]", "g"), m, hit = false;
    var wordIn = function (q, x) { var nq = norm(q), nx = " " + norm(x).replace(/[^\p{L}\p{N}]+/gu, " ") + " "; nq = nq.replace(/[^\p{L}\p{N}]+/gu, " ").trim(); return nq.length >= 2 && nx.indexOf(" " + nq + " ") >= 0; };
    while (!hit && (m = re.exec(t))) {
      var stretch = m[0], ss = V.sentences(stretch), qs = ss.length ? ss[ss.length - 1] : stretch;
      if (nums.length && V.readings(qs).some(function (x) { return nums.some(function (y) { return NUMEQ(x, y); }); })) hit = true;
      var qre = /\u00ab([^\u00bb]+)\u00bb/g, qm; while (!hit && (qm = qre.exec(stretch))) { if (wordIn(qm[1], span) || (row && wordIn(qm[1], row))) hit = true; }
    }
    return hit;
  };
  /* ---------- ml2-b7 (runners/ML2B7.md) — punctuation, numerals, «…» quote marks and the $ formula marks only; no word list ---------- */
  /* ML2_FCMISS2: her clauses as V.clauses, except that a mark between two digits («7.4», «0,5») ends no clause and nothing inside a $…$
     formula is split (s31 t10: «…\approx7.4\times10^{15}$» had been cut into «4\times10^{15}$») ⇒ exact substrings, trimmed */
  var SENT1_RE = new RegExp("[" + SENT_CH + "]"), isDig = function (c) { return !!c && /[0-9]/.test(norm(c)); };
  V.clauses2 = function (text) {
    var t = String(text == null ? "" : text), out = [], a = 0, inM = false;
    for (var k = 0; k < t.length; k++) { var c = t.charAt(k);
      if (c === "$") { inM = !inM; continue; }
      if (inM || !SENT1_RE.test(c)) continue;
      if (c !== "\n" && isDig(t.charAt(k - 1)) && isDig(t.charAt(k + 1))) continue;
      var seg = t.slice(a, k).trim(); if (seg) out.push(seg); a = k + 1; }
    var last = t.slice(a).trim(); if (last) out.push(last);
    return out;
  };
  /* ML2_FCTOL3: the numerals of her text — digits of ASCII or of the digit table with one decimal mark between digits (TOKENIZER's first
     section too, as dropPercent) ⇒ [{raw, at}] (raw an exact substring at index at) */
  V.numerals = function (text) {
    var raw = String(text == null ? "" : text), DGC = "0-9" + DG.charAt(0) + "-" + DG.charAt(1) + DG.charAt(2) + "-" + DG.charAt(3), SEC0 = SM[0].replace(/[\]\\^-]/g, "\\$&");
    var re = new RegExp("[" + DGC + "]+(?:[.," + SEC0 + "][" + DGC + "]+)?", "g"), m, out = [];
    while ((m = re.exec(raw))) out.push({ raw: m[0], at: m.index });
    return out;
  };
  /* ML2_FCMISS2: the «…» quote of a page question's text ("" when it has none) */
  V.quoteIn = function (qtext) { var t = String(qtext == null ? "" : qtext), a = t.indexOf("\u00ab"), b = a < 0 ? -1 : t.lastIndexOf("\u00bb"); return a >= 0 && b > a ? t.slice(a + 1, b) : ""; };
  /* ML2_FCASK3: V.asksSame tightened to the forecast's claim and her outcome on it (pwC2 t12: the coach's «why "3 events"?» holds her 3, a
     number of her working, not of her outcome on «about 500»). rows = the words of the open forecasts the item may be about. A number of the
     coach's question counts only when it is a number of a row (the claim) or the number of her span nearest to a row's number (her outcome
     on it); with no row that has a number, every number of her span counts, as before. A «…» quote counts when it is words of the row the
     item NAMES (`named`, as asksSame's row), or words of her span whose numbers are all such numbers */
  V.asksSame3 = function (reply, span, rows, named) {
    var t = String(reply == null ? "" : reply); if (!V.asks(t)) return false;
    var sn = V.readings(span || ""), R = (rows || []).map(function (x) { return String(x == null ? "" : x); }).filter(Boolean), keep = [], rowNum = false;
    R.forEach(function (r) { V.readings(r).forEach(function (F) { rowNum = true; keep.push(F); if (sn.length) keep.push(sn.reduce(function (a, b) { return Math.abs(b - F) < Math.abs(a - F) ? b : a; })); }); });
    var nums = rowNum ? keep : sn, inNums = function (v) { return nums.some(function (y) { return NUMEQ(v, y); }); };
    var re = new RegExp("[^" + QM_CH + "]*[" + QM_CH + "]", "g"), m, hit = false;
    var wordIn = function (q, x) { var nq = norm(q), nx = " " + norm(x).replace(/[^\p{L}\p{N}]+/gu, " ") + " "; nq = nq.replace(/[^\p{L}\p{N}]+/gu, " ").trim(); return nq.length >= 2 && nx.indexOf(" " + nq + " ") >= 0; };
    while (!hit && (m = re.exec(t))) {
      var stretch = m[0], ss = V.sentences(stretch), qs = ss.length ? ss[ss.length - 1] : stretch;
      if (nums.length && V.readings(qs).some(inNums)) hit = true;
      var qre = /\u00ab([^\u00bb]+)\u00bb/g, qm; while (!hit && (qm = qre.exec(stretch))) {
        if ((named && wordIn(qm[1], named)) || (wordIn(qm[1], span) && V.readings(qm[1]).every(inNums))) hit = true; }
    }
    return hit;
  };
  /* ML2_FCHELD2: her sentence without the clauses that hold another forecast item's words of the same message (s20 t2: «60 % … the lab is
     full by the month's end, and 70 % sure I'm invited to an interview» — the second clause is another forecast with its own confidence).
     Clauses as V.clauses2; the clauses that hold `keep` (or lie inside it) always stay, and the cut keeps one unbroken stretch around them
     ⇒ an exact substring of sent (sent itself when nothing is cut, or when a clause of `keep` holds another item's words) */
  V.cutOthers = function (sent, keep, others) {
    var s = String(sent == null ? "" : sent), kp = String(keep == null ? "" : keep), O = (others || []).map(function (x) { return String(x == null ? "" : x); }).filter(function (x) { return x && !V.spanIn(x, kp); });
    if (!O.length || !kp) return s;
    var cl = V.clauses2(s), pos = [], from = 0; cl.forEach(function (c) { var at = s.indexOf(c, from); pos.push(at); from = at + c.length; });
    var hasO = function (c) { return O.some(function (o) { return V.spanIn(o, c); }); }, K = [];
    cl.forEach(function (c, j) { if (V.spanIn(c, kp) || V.spanIn(kp, c)) K.push(j); });
    if (!K.length || K.some(function (j) { return hasO(cl[j]); })) return s;
    var lo = K[0], hi = K[K.length - 1]; for (var j = lo; j <= hi; j++) if (hasO(cl[j])) return s;
    while (lo > 0 && !hasO(cl[lo - 1])) lo--; while (hi < cl.length - 1 && !hasO(cl[hi + 1])) hi++;
    if (lo === 0 && hi === cl.length - 1) return s;
    return s.slice(pos[lo], pos[hi] + cl[hi].length).trim();
  };
  /* ML2_FCHELD: span without the percent token whose reading is v (a numeral directly followed by the percent sign or the unit table's
     percent word) — the claim once she has said that percent is her confidence. "" when no such token */
  V.dropPercent = function (span, v) {
    /* a numeral (digits of ASCII or of the digit table, the decimal marks . , and TOKENIZER's first section), spaces, then the percent sign
       (TOKENIZER's first section or %) or a word that begins with a percent word of the unit table */
    var raw = String(span == null ? "" : span), DGC = "0-9" + DG.charAt(0) + "-" + DG.charAt(1) + DG.charAt(2) + "-" + DG.charAt(3), SEC0 = SM[0].replace(/[\]\\^-]/g, "\\$&");
    var re = new RegExp("([" + DGC + "]+(?:[.," + SEC0 + "][" + DGC + "]+)?)(\\s*)([%" + SEC0 + "]|[^\\s.,!?;:" + QM_CH + SEMI_CH + "]+)", "g"), m;
    var pctW = function (w) { var k = norm(w).replace(/ /g, ""); return Object.keys(UNIT_PCT).some(function (u) { return k.indexOf(u) === 0; }); };
    while ((m = re.exec(raw))) {
      var tk0 = tokens(norm(m[3]))[0], isP = !!tk0 && (tk0.k === "pct" || pctW(m[3]));
      if (isP && V.readings(m[1]).some(function (x) { return NUMEQ(x, Number(v)); })) return (raw.slice(0, m.index) + " " + raw.slice(m.index + m[0].length)).replace(/\s+/g, " ").replace(/^[\s,]+|[\s,]+$/g, "").trim();
    }
    return "";
  };
  V.sameWeekday = function (span, base, G) {
    var r; try { r = V.calReadings(span, base, G); } catch (e) { return null; }
    if (!r.inGrammar || r.isos.indexOf(base) < 0 || r.isos.indexOf(isoAdd(base, 7)) < 0) return null;
    return r.isos.filter(function (x) { return x === base || x === isoAdd(base, 7) || x === isoAdd(base, -7); });
  };
  /* her clock time: «H:MM» written as such, or H (+ MM/60) a reading of her message (H - 12 for an afternoon hour on the 12-hour clock) */
  V.hourIn = function (hour, text) {
    var h = String(hour || ""); if (!h) return true;
    var m = /^(\d{1,2})(?::(\d{2}))?$/.exec(h); if (!m) return false;
    var s = norm(text), H = Number(m[1]);
    var F = m[2] != null ? Number(m[2]) / 60 : 0;   // ten and a half = 10.5 = 10:30; ten and a quarter = 10:15
    if (m[2] != null) { var re = /(\d{1,2}):(\d{2})/g, x; while ((x = re.exec(s))) if (Number(x[1]) % 12 === H % 12 && x[2] === m[2]) return true; if (!F) return false; }
    return V.hasReading(s, H + F) || (H > 12 && V.hasReading(s, H - 12 + F));
  };
  /* a confidence: p is a reading of p_span, and p_span lies outside the outcome span */
  V.pOk = function (p, pSpan, outcomeSpan) { return V.pIn(p, pSpan) && !(outcomeSpan && pSpan && V.spanIn(pSpan, outcomeSpan)); };
  /* p (a percent) is a reading of her span, or p/100 is a reading she wrote as a fraction in (0,1) («0.7» = 70 %, by the definition of percent;
     contract ml2.x2) — never a scaled integer («7» is not 70) */
  V.pIn = function (p, pSpan) {
    if (V.hasReading(pSpan, p)) return true;
    var n = Number(p) / 100; if (!(n > 0 && n < 1)) return false;
    return detailed(pSpan).some(function (r) { return r.v > 0 && r.v < 1 && NUMEQ(r.v, n); });
  };

  /* ---------- spans and ids of one extractor output against its context {msg, prev, open} ---------- */
  V.IDLIST = { plan_id: "plans", fc_id: "fcasts", guess_id: "guesses", deadline_id: "deadlines", question_id: "questions", step_id: "steps", held_id: "held" };
  var TARGET = { datum: "data", plan: "plans", guess: "guesses", fcast: "fcasts", deadline: "deadlines", correction: "corrections", step: "steps" };
  function msgsOf(ctx) { var o = {}, m = (ctx && ctx.msg) || {}; o[m.id] = m.text; ((ctx && ctx.prev) || []).forEach(function (x) { o[x.id] = x.text; }); return o; }
  function idsOf(ctx) { var o = {}, O = (ctx && ctx.open) || {}; Object.keys(O).forEach(function (k) { if (Array.isArray(O[k])) { o[k] = {}; O[k].forEach(function (x) { o[k][String(x.id != null ? x.id : x.n)] = true; }); } }); return o; }
  var has = function (set, id) { return !!(set && Object.prototype.hasOwnProperty.call(set, String(id))); };
  function probText(ctx, pid) {
    var o = ""; (((ctx && ctx.open) || {}).problems || []).forEach(function (p) { if (String(p.id) === String(pid)) o = [p.title, p.statement, p.text].filter(Boolean).join(" \n "); });
    return o;
  }
  function fcText(ctx, id) { var o = ""; (((ctx && ctx.open) || {}).fcasts || []).forEach(function (f) { if (String(f.id) === String(id)) o = String(f.text || f.q || ""); }); return o; }
  V.fcText = fcText;
  /* ml2-b2 (ruling Q4c): the WORDS of a span — the tokens of norm() (the same tokenizer as goalWordsOk); no word list */
  V.words = function (x) { return norm(x).split(/[^\p{L}\p{N}]+/u).filter(Boolean); };
  /* namesApart(span, chosen, others) ⇒ [] when her words name the chosen record apart from every other one, else the other texts her
     words fit at least as well: W(t) = her span's words that are words of t; an other text o is a rival when W(o) is non-empty and W(o) ⊇
     W(chosen) — nothing she wrote tells the chosen one from it. Only when her words fit the chosen record at all (W(chosen) non-empty):
     a pick her words do not touch came from the context, not from a fit. A check of the model's pick against her own words, never a pick */
  V.namesApart = function (span, chosen, others) {
    /* a word of hers counts when it has 3 letters or more (a one- or two-letter particle names nothing apart), and meets a word of the text
       when the two are equal or, both of 4 letters or more, one begins the other (one stem written with another ending) — letters only, no list */
    var same = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
    var H = V.words(span).filter(function (w) { return w.length >= 3; }), inT = function (t) { var T = V.words(t); return H.filter(function (w) { return T.some(function (x) { return same(w, x); }); }); };
    var wc = inT(chosen); if (!wc.length) return [];
    var riv = (others || []).filter(function (o) { var wo = inT(o); return wo.length && wc.every(function (w) { return wo.indexOf(w) >= 0; }); });
    return riv;
  };
  /* her sign of approximation (approx_span), checked by containment in her message or in the statement of the calc's problem. Since
     ruling R1 (contract ml2.x3) it is evidence kept with the record, not a condition: calcCheck accepts a correct rounding without it */
  V.approxOk = function (x, out, ctx) {
    if (!x || !x.approx || !x.approx_span) return false;
    var me = ((ctx && ctx.msg) || {}).text || "", pid = x.problem_ref && x.problem_ref !== "none" ? x.problem_ref : (out || {}).problem_ref;
    return V.spanIn(x.approx_span, me) || (!!probText(ctx, pid) && V.spanIn(x.approx_span, probText(ctx, pid)));
  };
  /* a held item (contract ml2.x5, ruling 2): an item that names a held item of the context by held_id completes it — its own spans (span,
     what_span) are the HELD item's words (inside the span the hold kept, verified against its own message when it was held); everything nested
     in it (its when) is her new message's */
  function heldOf(ctx, id) { var o = null; (((ctx && ctx.open) || {}).held || []).forEach(function (h) { if (h && String(h.id) === String(id)) o = h; }); return o; }
  V.checkSpans = function (out, ctx) {
    var msgs = msgsOf(ctx), me = ((ctx && ctx.msg) || {}).id, errs = [];
    (function walk(v, at, mid0) {
      if (Array.isArray(v)) { v.forEach(function (x, i) { walk(x, at + "[" + i + "]", mid0); }); return; }
      if (!v || typeof v !== "object") return;
      var mid = v.msg_id && msgs[v.msg_id] !== undefined ? v.msg_id : mid0, hd = v.held_id ? heldOf(ctx, v.held_id) : null;
      Object.keys(v).forEach(function (k) {
        var x = v[k];
        if (k === "approx_span" && typeof x === "string" && x && v.fc_id) {   // ml2.x6: a verdict's approx_span is the FORECAST's own sign, in its text
          if (!V.spanIn(x, fcText(ctx, v.fc_id))) errs.push(at + ".approx_span not in the text of forecast " + v.fc_id + ": «" + x + "»");
          return;
        }
        if (k === "approx_span" && typeof x === "string" && x) {   // her signal in her message, or the problem's own words asking for a whole number
          if (!V.spanIn(x, msgs[me] || "") && !V.spanIn(x, probText(ctx, v.problem_ref && v.problem_ref !== "none" ? v.problem_ref : out.problem_ref)))
            errs.push(at + ".approx_span not in her message nor in the statement of the calc's problem: «" + x + "»");
          return;
        }
        if ((k === "span" || /_span$/.test(k)) && typeof x === "string" && x) {
          if (hd && (k === "span" || k === "what_span")) { if (!V.spanIn(x, String(hd.span || ""))) errs.push(at + "." + k + " not inside the held item " + hd.id + " («" + hd.span + "»): «" + x + "»"); return; }
          var inMsg = k === "old_span" || k === "ask_span" ? mid : me;
          if (!V.spanIn(x, msgs[inMsg] || "")) errs.push(at + "." + k + " not an exact span of " + inMsg + ": «" + x + "»");
        }
        if (x && typeof x === "object") walk(x, at + "." + k, mid);
      });
    })(out, "$", me);
    return errs;
  };
  V.checkIds = function (out, ctx) {
    var msgs = msgsOf(ctx), ids = idsOf(ctx), errs = [], parts = out.parts || {}, local = {};
    (parts.data || []).forEach(function (d) { local[d.id] = true; }); (out.calc || []).forEach(function (x) { local[x.id] = true; }); (out.new_problems || []).forEach(function (p) { local[p.key] = true; });
    var prefOk = function (r) { return r === "" || r === "none" || has(local, r) || has(ids.problems, r); };   // "": an item on the message's problem (ml2.x6 errata)
    (function walk(v, at) {
      if (Array.isArray(v)) { v.forEach(function (x, i) { walk(x, at + "[" + i + "]"); }); return; }
      if (!v || typeof v !== "object") return;
      if (v.msg_id && msgs[v.msg_id] === undefined && at !== "$") errs.push(at + ".msg_id not in context: " + v.msg_id);
      Object.keys(v).forEach(function (k) {
        var x = v[k];
        if (k in V.IDLIST && x && !has(ids[V.IDLIST[k]], x)) errs.push(at + "." + k + " not in context.open." + V.IDLIST[k] + ": " + x);
        if (k === "problem_ref" && !prefOk(x)) errs.push(at + ".problem_ref unknown: " + x);
        if (x && typeof x === "object") walk(x, at + "." + k);
      });
    })(out, "$");
    (parts.data || []).forEach(function (d, i) { if (d.replaces && !has(ids.data, d.replaces)) errs.push("data[" + i + "].replaces unknown id " + d.replaces); });
    /* a calc's inputs: data and calcs of the context (an open calc feeds a later line — the staleness edge across messages; ml2-s5 finding:
       open calcs were missing here, so every cross-message chain was dropped), local data, and the earlier calcs of this output */
    var known = {}; Object.keys(ids.data || {}).forEach(function (k) { known[k] = true; }); Object.keys(ids.calcs || {}).forEach(function (k) { known[k] = true; }); (parts.data || []).forEach(function (d) { known[d.id] = true; });
    (out.calc || []).forEach(function (x, i) { (x.inputs || []).forEach(function (id) { if (!/^lit:/.test(id) && !known[id]) errs.push("calc[" + i + "] input unknown: " + id); }); known[x.id] = true; });
    (out.retract || []).forEach(function (r, i) {
      var t = r.target || {};
      if (t.id) { var k = TARGET[t.kind]; if (k && !has(ids[k], t.id)) errs.push("retract[" + i + "].target.id not in context.open." + k + ": " + t.id); }
      if (r.mode === "undo" && t.kind !== "correction") errs.push("retract[" + i + "] undo must target a correction");
    });
    (out.calc || []).forEach(function (x, i) { if (x.replaces && !has(ids.calcs, x.replaces)) errs.push("calc[" + i + "].replaces unknown id " + x.replaces); });
    var cIds = {}; (out.calc || []).forEach(function (x) { cIds[x.id] = true; });   // results[].calc_id (contract ml2.x4): a calc of this output or an open calc
    (out.results || []).forEach(function (r, i) { if (r.calc_id && !has(cIds, r.calc_id) && !has(ids.calcs, r.calc_id)) errs.push("results[" + i + "].calc_id unknown id " + r.calc_id); });
    (out.deadlines || []).forEach(function (d, i) { if (d.replaces && !has(ids.deadlines, d.replaces)) errs.push("deadlines[" + i + "].replaces unknown id " + d.replaces); });
    (out.retract || []).forEach(function (r, i) {
      var t = r.target || {};
      if (r.fix_expr && t.kind !== "calc") errs.push("retract[" + i + "].fix_expr on a " + t.kind + " (a derivation fix targets a calc)");
      if (r.when && r.when.span && ["plan", "deadline", "fcast"].indexOf(t.kind) < 0) errs.push("retract[" + i + "].when on a " + t.kind + " (a day fix targets a plan, deadline or forecast)");
    });
    (out.plans || []).forEach(function (p, i) { ["same_as", "on_guess"].forEach(function (k) { var L = k === "same_as" ? ids.plans : ids.guesses; if (p[k] && !has(L, p[k])) errs.push("plans[" + i + "]." + k + " unknown " + p[k]); }); });
    (out.sys || []).forEach(function (x, i) { if (!has(ids.sheets, x.sheet)) errs.push("sys[" + i + "].sheet not in context.open.sheets"); });
    return errs;
  };

  if (A) A.V50 = V;
  if (typeof module === "object" && module && module.exports) module.exports = V;
})(typeof APP !== "undefined" ? APP : null);
