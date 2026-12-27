/* ===== لایهٔ پیش‌نیاز (P1) و «🧭 نقشهٔ مسیرِ مسئله» (P2) — دورِ ۲۲ ِ تورِ پولیا (DECISIONS_R22؛ نقشهٔ راهِ منبع‌ها §۱۵–§۱۶) — a44_route.js =====
   مالک (۲۰۲۶-۱۰-۱۸): «کمبودِ پیش‌نیاز ≠ گرهٔ ذهنی ≠ کم‌هوشی … دقیق، نه کلی … در همان حینِ حل … جای اصلی را گم نمی‌کند … نقشهٔ مسیر از مبدأ تا مقصد،
   انحراف‌ها نقطه‌چین، اصلاح‌ها پرشِ برگشت، موس روی هر نقطه، نوارِ جغرافیا در بخش‌های دیگر؛ داده از همان دفترِ رویدادها، نه نسخهٔ دوم».
   P1 — مدل گزارش می‌دهد، صفحه می‌سنجد (experiences/model-reports-state-page-validates.md):
     • coach_state.prereq {concept, step, quote, q?, topic?, parent?} (یا آرایه، به ترتیبِ اولویتِ همین حل) — صفحه می‌سنجد: نقل در آخرین پیامِ خودِ اوست،
       مفهوم دقیق است (نامِ یک رشته مثلِ «جبر» نیست)، مسئله باز است و گامِ نام‌برده بسته نیست. سپس پشته: مسئلهٔ اصلی ⇐ پیش‌نیاز ⇐ پیش‌نیازِ تو‌در‌تو؛
       چند پیش‌نیازِ یک گام پشتِ هم (wait) و برگشت به گام پس از همه. پیش‌نیازی که پیش‌تر آموخته شده دوباره درس داده نمی‌شود (فقط «کاربست»).
     • coach_state.prereq_res {id, diag: missing|had, quote} و {id, mastery: yes|no, quote}؛ coach_state.learned {concept, quote} (آموختنِ خودش، نقشِ «معلم» هم)؛
       coach_state.cause {kind: knot|skill, quote} برای گیرِ بی پیش‌نیاز — همه با نقلِ همان پیام.
     • هر مورد در «🧩 نقشهٔ پیش‌نیازها» ِ همان مسئله (با pid) می‌نشیند و پیش‌نیازِ نبوده یک موضوعِ یادگیری می‌گیرد؛ رویدادها با A.EVLOG در پروندهٔ همان مسئله.
     • گیرهایی که علتشان این پیش‌نیاز بود در کارنامه علتِ «پیش‌نیاز» می‌گیرند (a29 آن‌ها را در مرحله نمی‌شمارد)؛ «بود» ⇒ علت «مهارت» با شاهدِ آزمون.
   P2 — A.ROUTE.model(id) فقط از A.dossier(pid) / A.dossierSess(sid) (همان رویدادهای پرونده و A.EVLOG) و پشتهٔ همین لایه ساخته می‌شود؛ هیچ دفترِ دومی نیست. */
(function (A) {
  var AS = A.ASSIST, S = A.S, h = A.h, fa = A.fa;
  if (!AS || !S || !A.V) return;
  var PRE = A.PRE = A.PRE || {};
  /* دورِ ۳۱ — قرنطینهٔ §10.2 (decisions/RULINGS_S10_2.md؛ docs/overhaul/REMOVAL_CANDIDATES.md): کد می‌ماند، مسیرِ ذخیره با پرچم خاموش است.
     L2: نامزدهای ناپرسیده (extCands) فقط در سنجشِ گزارشِ مدل (opt.ext === true)، نه در خواندنِ پیامِ خامِ او. L3: pickOther31 (گزینش/ردِ نامزدِ ناپرسیده از پیامِ خام) خاموش. */
  var Q31 = A.Q31 = A.Q31 || Object.assign({}, (typeof window !== "undefined" && window.__llaQ31) || {});   /* window.__llaQ31: فقط برای آزمون‌ها (پرچم پیش از بارگذاری)؛ پیش‌فرض همه خاموش */
  ["L2", "L3"].forEach(function (k) { if (!(k in Q31)) Q31[k] = false; });
  /* دورِ ۳۲ (ask32): ASK32_HYPO روشن ⇒ وتوی بندِ شرطی گزارشِ «همان نیست» (fit:false) ِ مدل را هم کنار می‌گذارد (رفتارِ پیشین؛ C32-3 باز) */
  if (!("ASK32_HYPO" in Q31)) Q31.ASK32_HYPO = false;
  function nowIso() { return A.nowISO(); }
  function txt(t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim(); }
  /* دورِ ۳۰ (B30·D1 s12): بریدنِ متنی که «…» ِ درونی دارد («جدول امروز: «پایتخت کشوری که رودخانه‌ی …») گیومهٔ باز را بی‌جفت می‌گذاشت؛ گیومهٔ بیرونیِ سطر
     («🧭 «…» — مبدأ: …») آن را می‌بست و خودش باز می‌ماند ⇒ گذرگاهِ ضمیر (a27 outMap25) همهٔ باقیِ سطر را «درونِ نقلِ او» می‌خواند و «فقط بازنگریِ خودت» برای کاربرِ
     «شما» تبدیل نمی‌شد. بریده هر «» را که درونِ خودش باز مانده می‌بندد (پس از «…»). */
  /* (C179 — A tA1 c68: پاره‌ای که خودش با «…» ِ نیمه آغاز می‌شود — «X» و «Y» از names.join — نباید »‌ِ اضافه بگیرد: فقط گیومه‌ای بسته می‌شود که **درونِ همین بریده** باز شد
     و در متنِ کامل بسته بود؛ شمارشِ خالص، نه عمقِ از-صفر) */
  function net30(x) { var d = 0; for (var i = 0; i < x.length; i++) { var ch = x.charAt(i); if (ch === "«") d++; else if (ch === "»") d--; } return d; }
  function clip(t, n) { var s = txt(t); if (s.length <= n) return s; var c = s.slice(0, n - 1), k = net30(c) - Math.max(0, net30(s)); return c + "…" + (k > 0 ? new Array(k + 1).join("»") : ""); }
  function noq(t) { return String(t == null ? "" : t).replace(/[«»]/g, ""); }
  function isUser(m) { return !!m && m.role === "user" && !/^\[(?:سامانه|اصلاحِ?[\s‌]*پیامِ?[\s‌]*قبلی)/.test(String(m.text || "")); }
  function lastUser(s) { var M = (s && s.msgs) || []; for (var i = M.length - 1; i >= 0; i--) if (isUser(M[i])) return M[i]; return null; }
  function mid(m) { try { return m && AS.msgId ? AS.msgId(m) : ""; } catch (e) { return ""; } }
  function nk(t) { return String(t || "").replace(/[ً-ٰٟ‌\s«»"'.,،؛:!؟?…()\[\]{}ِ]/g, "").toLowerCase(); }
  function quoteIn0(q, t) { try { return AS.quoteIn ? AS.quoteIn(q, t) : String(t || "").indexOf(String(q || "")) >= 0; } catch (e) { return false; } }
  /* نیم‌فاصله و کسرهٔ اضافه («معادله ی» ≡ «معادلهٔ» ≡ «معادله‌ی») هم همان نقل است؛ نقل با املای خودِ او نگه داشته می‌شود (herSpan) */
  function zn(t) { return String(t || "").replace(/ك/g, "ک").replace(/ي/g, "ی").replace(/ۀ/g, "ه").replace(/ه[\s‌]+ی(?=$|[\s.،؛!؟?])/g, "ه").replace(/هٔ/g, "ه"); }
  function quoteIn(q, t) { return !!txt(q) && (quoteIn0(q, t) || quoteIn0(zn(q), zn(t))); }
  function nmap(t) {
    var o = "", ix = [], T = String(t || ""), lastK = "", gap = false;
    for (var i = 0; i < T.length; i++) {
      var c = T[i];
      if (/[\s‌]/.test(c)) { gap = true; continue; }
      if (/[ً-ٰٟ«»"'.,،؛:!؟?…()\[\]{}]/.test(c)) continue;
      if (c === "ی" && lastK === "ه" && gap && (i + 1 >= T.length || /[\s.،؛!؟?]/.test(T[i + 1]))) { gap = false; continue; }
      c = c === "ك" ? "ک" : c === "ي" ? "ی" : c === "ۀ" ? "ه" : /[۰-۹]/.test(c) ? String(c.charCodeAt(0) - 1776) : c.toLowerCase();
      o += c; ix.push(i); lastK = c; gap = false;
    }
    return { s: o, ix: ix };
  }
  function herSpan(q, t) { var T = String(t || ""), Q = txt(q); if (!Q || T.indexOf(Q) >= 0) return Q; var a = nmap(T), b = nmap(Q); if (!b.s) return Q; var k = a.s.indexOf(b.s); if (k < 0) return Q; return T.slice(a.ix[k], a.ix[k + b.s.length - 1] + 1); }
  PRE.herSpan = herSpan; PRE.quoteIn = quoteIn;

  /* ---------- دامنه: مسئلهٔ زندهٔ بازِ این سشن، وگرنه مسئلهٔ گفت‌وگوی در کانون (سشن + pk) ---------- */
  PRE.scope = function (s) {
    try { var b = AS.boundLive ? AS.boundLive(s) : null; if (b && b.pid && !b.done) { follow(b.pid); return { pid: b.pid }; } } catch (e) { }
    try { if (s && AS.chatFocus && AS.chatFocus(s)) return { sess: s.id, pk: String((s.coach || {}).pk || "c:0"), s: s }; } catch (e) { }
    try { var o = openingScope(s); if (o) return o; } catch (e) { }
    return null;
  };
  /* دورِ ۲۳ (Q2، C23-3): نوبتِ گشایش — صورتِ مسئله هنوز در s.coach نیست (مربی پس از پاسخ ثبتش می‌کند)، ولی همین پیام مسئله‌ای را بیان می‌کند
     ⇒ همان دامنهٔ مسئلهٔ گفت‌وگو با شناسه‌ای که coachPhase به آن خواهد داد؛ تا قراردادِ «# پیش‌نیاز» از نوبتِ اول در پرامپت باشد و گزارشِ همان نوبت پذیرفته شود */
  function openingScope(s) {
    if (!s || !AS.statesProblem) return null;
    var hc = AS._hookCtx, t = hc && hc.s === s && hc.msg != null ? String(hc.msg) : String((lastUser(s) || {}).text || "");
    if (!txt(t) || /^\s*\[/.test(t)) return null;
    if ((AS.notProblem && AS.notProblem(t)) || !AS.statesProblem(t)) return null;
    var b = AS.boundLive ? AS.boundLive(s) : null; if (b && !b.done) return null;
    var C = s.coach || {}, g = (C.gen || 0) + ((C.stmt || (b && b.done && C.closedPid !== b.pid)) ? 1 : 0);
    return { sess: s.id, pk: "c:" + g, s: s, opening: true };
  }
  /* دورِ ۲۳ (Q2، D23-16 / B·D22): مسئلهٔ گفت‌وگو که زنده شد (live_new، chat_solved، «🎯 مسئلهٔ زنده بساز») ⇒ پشته و «🧩» ِ همان گفت‌وگو دنبالش می‌روند:
     پشتهٔ بازِ گفت‌وگو به رکوردِ مسئلهٔ زنده منتقل می‌شود (نه نسخهٔ دوم: نسخهٔ گفت‌وگو movedTo می‌گیرد) و رکوردِ 🧩 pid ِ مسئلهٔ زنده را می‌گیرد */
  var FOL = {};
  function follow(pid) {
    if (!pid) return; var n = S.all("prereq").length + ":" + S.all("achat").length; if (FOL[pid] === n) return; FOL[pid] = n;
    var r = A.liveRec && A.liveRec(pid); if (!r) return;
    var SE = S.all("achat", function (x) { return x && (x.lprob === pid || (r.sess && x.id === r.sess) || (x.lprobLog || []).some(function (e) { return e && e.p === pid; })); });
    SE.forEach(function (se) {
      var P = (se.coach && se.coach.pre22) || {}, best = null, bk = "";
      /* فقط پشتهٔ مسئلهٔ گفت‌وگوی کنونیِ همان سشن (همان نسلِ c:N که مسئلهٔ زنده از آن ساخته شد) — نه پشتهٔ مسئلهٔ گفت‌وگوی پیشینی که مسئلهٔ دیگری بود */
      var curK = "c:" + (((se.coach || {}).gen) || 0);
      Object.keys(P).forEach(function (k) { var Y = P[k]; if (k !== curK || !Y || Y.movedTo || !((Y.st || []).length || (Y.sys || []).length)) return; var t = ((Y.st || []).concat(Y.sys || []).map(function (e) { return e.at || ""; }).sort().pop()) || ""; if (!best || t > bk) { best = Y; bk = t; best._k = k; } });
      if (!best) return; var k0 = best._k; delete best._k;
      var pg = S.get("eprog_" + pid) || S.put({ id: "eprog_" + pid, type: "eprog" }), so = pg.solve = pg.solve || {}, L = so.live = so.live || {}, X = L.pre22 = L.pre22 || { st: [], n: 0 };
      /* «story» (a45) پشته را هنگامِ ساختِ مسئلهٔ زنده خودش کپی می‌کند (X.from) — آن‌گاه فقط نشانِ movedTo و پیوندِ 🧩، نه کپیِ دوم */
      if ((X.st || []).length || (X.sys || []).length) { best.movedTo = pid; S.put(se); S.all("prereq", function (p) { return p && p.sess === se.id && p.pk === k0 && !p.pid; }).forEach(function (p) { p.pid = pid; p.followed = nowIso(); S.put(p); }); return; }
      X.st = JSON.parse(JSON.stringify(best.st || [])); X.n = best.n || X.st.length; if (best.sys) { X.sys = JSON.parse(JSON.stringify(best.sys)); X.sn = best.sn || X.sys.length; } if (best.ret) X.ret = JSON.parse(JSON.stringify(best.ret));
      X.from = { sess: se.id, pk: k0, at: nowIso() }; best.movedTo = pid; S.put(pg);
      S.all("prereq", function (p) { return p && p.sess === se.id && p.pk === k0 && !p.pid; }).forEach(function (p) { p.pid = pid; p.followed = nowIso(); S.put(p); });
      (se.coachEv || []).forEach(function (x) { if (x && x.cause === "prereq" && !x.prePid && (X.st || []).some(function (e) { return e.id === x.pre; })) x.prePid = pid; });
      S.put(se);
    });
  }
  PRE.follow = follow;
  function store(sc) {
    if (!sc) return null;
    if (sc.pid) {
      try { follow(sc.pid); } catch (e) { }
      var pg = S.get("eprog_" + sc.pid); if (!pg) { if (!(A.liveRec && A.liveRec(sc.pid))) return null; pg = S.put({ id: "eprog_" + sc.pid, type: "eprog" }); }
      var so = pg.solve = pg.solve || {}, L = so.live = so.live || {}, X = L.pre22 = L.pre22 || { st: [], n: 0 };
      return { X: X, put: function () { S.put(pg); } };
    }
    var se = sc.s || S.get(sc.sess); if (!se) return null;
    var C = se.coach = se.coach || {}, P = C.pre22 = C.pre22 || {}, Y = P[sc.pk] = P[sc.pk] || { st: [], n: 0 };
    return { X: Y, put: function () { S.put(se); } };
  }
  PRE.store = store;
  var OPEN = { diag: 1, teach: 1, wait: 1 };
  function openOf(X) { return ((X && X.st) || []).filter(function (e) { return e && OPEN[e.state]; }); }
  function topOf(X) { var o = openOf(X); return o.length ? o[o.length - 1] : null; }
  function byId(X, id) { return ((X && X.st) || []).filter(function (e) { return e && e.id === String(id || ""); })[0] || null; }
  PRE.stack = function (sc) { var R = store(sc); return R ? openOf(R.X) : []; };
  PRE.all = function (sc) { var R = store(sc); return R ? R.X.st.slice() : []; };
  function scTitle(sc) {
    if (sc.pid) { var r = A.liveRec && A.liveRec(sc.pid); return r ? r.p.title : ""; }
    var se = sc.s || S.get(sc.sess); return clip(((se && se.coach) || {}).stmt || (se && se.title) || "مسئلهٔ گفت‌وگو", 70);
  }
  function scStmt(sc) { if (sc.pid) { var r = A.liveRec && A.liveRec(sc.pid); return r ? r.p.statement : ""; } var se = sc.s || S.get(sc.sess); return clip(((se && se.coach) || {}).stmt || "", 1500); }
  function solved(sc) {
    if (sc.pid) { var pg = S.get("eprog_" + sc.pid), L = pg && pg.solve && pg.solve.live; if (L && L.state === "solved") return true; try { return A.livePhase && A.livePhase(sc.pid) === "done"; } catch (e) { return false; } }
    return false;
  }
  /* «گامِ باز»: گامی از مسئلهٔ زنده که با شماره/شناسه نام برده شد و با «انجام شد» بسته است، باز نیست */
  function stepClosed(sc, step) {
    if (!sc.pid) return false; var pg = S.get("eprog_" + sc.pid), L = (pg && pg.solve && pg.solve.live) || {}, ST = L.steps || [];
    var m = /(?:^|\s|گامِ?\s*)(?:s|S)?([0-9۰-۹]+)(?=\s|$|[.،:)])/.exec(String(step || "")); if (!m) return false;
    var n = +String(m[1]).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }), st = ST[n - 1];
    return !!(st && st.closed && st.out && !st.out.auto && st.out.done === "yes");
  }
  /* «دقیق، نه کلی» (§۱۵): نامِ یک رشته یا شاخهٔ کامل پیش‌نیاز نیست */
  var BROAD = /^(?:ریاضی|ریاضیات|جبر|هندسه|حساب|حسابان|مثلثات|فیزیک|شیمی|آمار|احتمال|منطق|علوم|زیست|زیست‌شناسی|اقتصاد|ادبیات|اتحادها|فرمول‌ها|فرمولها|مفهوم|پایه|درس|همه‌چیز)$/;
  function broad(c) { var x = txt(c).replace(/^(?:مفهومِ?|علمِ?|درسِ?)\s+/, "").replace(/[ِ‌\s]+$/, ""); return BROAD.test(x.replace(/\s+/g, "")) || BROAD.test(x); }
  PRE.broad = broad;
  /* «پارسال یاد گرفتم» — کمبودِ گذشته که دیگر نیست، پیش‌نیازِ امروز نیست */
  var PASTLEARN = /(?:قبلاً|قبلا|پارسال|اون[\s‌]*موقع|آن[\s‌]*موقع|سابقاً|بچه[\s‌]*که[\s‌]*بودم)[^.؟?!]{0,40}(?:بلد[\s‌]*نبودم|نمی[‌\s]?(?:دونستم|دانستم))[^.؟?!]{0,50}(?:یاد[\s‌]*گرفتم|بلد[\s‌]*شدم|فهمیدم)/;
  function sameConcept(a, b) { var x = nk(a), y = nk(b); if (!x || !y) return false; if (x === y) return true; var s = x.length <= y.length ? x : y, l = s === x ? y : x; return s.length >= 5 && l.indexOf(s) >= 0; }
  PRE.sameConcept = sameConcept;

  /* ---------- «🧩 نقشهٔ پیش‌نیازها» ِ همان مسئله (یک رکورد برای هر مسئله، با pid) ---------- */
  PRE.rec = function (sc, make) {
    if (sc && sc.pid) { try { follow(sc.pid); } catch (e) { } }
    var L = S.all("prereq", function (p) { return p && (sc.pid ? p.pid === sc.pid : (p.sess === sc.sess && p.pk === sc.pk)); });
    if (L.length || !make) return L[0] || null;
    return S.put({ id: A.uid("pq"), type: "prereq", title: scTitle(sc) || "پیش‌نیازهای این مسئله", statement: scStmt(sc), items: [], kcase: "", pid: sc.pid || "", sess: sc.sess || "", pk: sc.pk || "", from: "coach" });
  };
  function itemOf(sc, e, make) {
    var p = PRE.rec(sc, make); if (!p) return null; p.items = p.items || [];
    var x = p.items.filter(function (y) { return y && y.eid === e.id; })[0];
    /* همان مفهوم دوباره در همین مسئله ⇒ همان مورد به‌روز می‌شود (بانکِ R22 #38) */
    if (!x) { x = p.items.filter(function (y) { return y && sameConcept(y.concept, e.concept); })[0]; if (x) { (x.eids = x.eids || []).push(x.eid || ""); x.eid = e.id; x.rediag = (x.rediag || 0) + 1; } }
    if (!x && make) { x = { concept: clip(e.concept, 120), sci: "", sub: clip(e.topic || "", 80), why: "گامِ «" + clip(e.step, 120) + "»", q: clip(e.q || "", 300), ref: "", by: "coach", self: "", ans: "", eid: e.id, step: clip(e.step, 200), quote: clip(e.quote, 300), state: e.state, at: e.at, parent: e.parent || "", depth: e.depth || 0 }; p.items.push(x); }
    return { p: p, x: x };
  }
  function syncItem(sc, e) {
    var o = itemOf(sc, e, true); if (!o || !o.x) return; var x = o.x;
    x.state = e.state; x.step = clip(e.step, 200); if (e.diagAns) x.ans = clip(e.diagAns, 400);
    if (e.state === "teach" || e.state === "learned") { if (!x.self) { x.self = "بلد نیستم"; x.selfAt = e.diagAt || nowIso(); x.selfBy = "diag"; } }
    if (e.state === "had" && !x.self) { x.self = "بلدم"; x.selfAt = e.diagAt || nowIso(); x.selfBy = "diag"; }
    if (e.state === "learned") { x.learned = e.learnedAt; x.mastery = clip(e.mastQuote || "", 300); if (e.selfMade) x.how = "خودش ساخت"; if (e.role) x.role = e.role; }
    /* پیش‌نیازِ نبوده ⇒ موضوعِ یادگیری برای موضوعِ بزرگ‌تر (سفر و مرور) — یک بار */
    if ((e.state === "teach" || e.state === "learned") && !(x.topic && S.get(x.topic)) && A.prereqMkTopic) { try { A.prereqMkTopic(o.p, x); } catch (er) { } }
    S.put(o.p);
  }
  /* پیش‌نیازی که در هر مسئله‌ای پیش‌تر آموخته شد (بانکِ R22 #35) */
  function learnedAnywhere(c) {
    var hit = null; S.all("prereq").forEach(function (p) { (p.items || []).forEach(function (x) { if (!hit && x && x.state === "learned" && sameConcept(x.concept, c)) hit = { p: p, x: x }; }); }); return hit;
  }

  /* ---------- دفترِ رویداد (A.EVLOG) — همان پرونده و همان نقشهٔ مسیر ---------- */
  function evScope(sc) { return sc.pid ? { pid: sc.pid } : { sess: sc.sess }; }
  function evlog(sc, e, k, title, lines, out, srcM, se) {
    if (!A.EVLOG || !A.EVLOG.add) return;
    var src = srcM ? { sess: (se && se.id) || sc.sess || "", mid: mid(srcM), text: srcM.text, at: srcM.at || "", title: (se && se.title) || "" } : null;
    try { A.EVLOG.add(Object.assign(evScope(sc), { id: "pre22_" + e.id + "_" + k, k: k, at: (srcM && srcM.at) || nowIso(), title: title, lines: lines, out: out || "", src: src, by: "coach" })); } catch (er) { }
  }
  PRE.evId = function (id) { var m = /^pre22_(pq\d+)_(\w+)$/.exec(String(id || "")); return m ? { eid: m[1], k: m[2] } : null; };

  /* ---------- علتِ گیر در کارنامه (a29 می‌خواند): گیرهای همین مسئله از آخرین موفقیت تا تشخیص ⇒ «پیش‌نیاز» ---------- */
  function causeMark(s, sc, e, um) {
    var E = (s && s.coachEv) || [], m0 = mid(um), lastOk = "";
    try { var R0 = store(sc); lastOk = stepFloor(s, sc, R0 ? R0.X : null, e); } catch (er) { }   // دورِ ۲۳: مرزِ گام هم (گیرِ گامِ بسته‌شدهٔ دیگر بازنگاشته نمی‌شود)
    E.forEach(function (x) { if (x && x.ok && !x.wd && (sc.pid ? x.pid === sc.pid : !x.pid) && String(x.at || "") <= String(um.at || nowIso()) && x.msg !== m0) lastOk = String(x.at || "") > lastOk ? String(x.at || "") : lastOk; });
    E.forEach(function (x) {
      if (!x || x.ok || x.wd || x.src !== "chat" || x.cause === "prereq" || x.cause === "sys") return;
      if (sc.pid ? x.pid !== sc.pid : !!x.pid) return;
      if (x.msg !== m0 && !(String(x.at || "") >= lastOk && String(x.at || "") <= String(nowIso()))) return;
      x.cause = "prereq"; x.pre = e.id; x.preC = clip(e.concept, 80); x.preStep = clip(e.step, 80); x.preQ = clip(e.quote, 120); x.prePid = sc.pid || ""; x.preRec = (PRE.rec(sc) || {}).id || "";
    });
  }
  /* دورِ ۲۳ (Q2، A23-22 / C23-2 / D23-14 / B·D18 / A23-18): (الف) هر گیرِ نوبتی که پشتهٔ پیش‌نیاز باز بود (پاسخِ نادرستِ تشخیصی، تلاشِ ناموفقِ تسلط،
     گیر روی پیش‌نیازِ تو‌در‌تو) علتِ «پیش‌نیاز» می‌گیرد؛ (ب) وقتی تشخیص نشست (نبود)، گیرهای «نامعلوم» ِ پیشینِ **همان گام** هم — از آخرین مرزِ گام
     (گامِ زندهٔ بسته‌شده، نتیجه/طرحِ انجام‌شده/«حل شد» ِ گفت‌وگو، یا بسته شدنِ پیش‌نیازِ دیگر) تا خودِ تشخیص. گیری که به گامِ زندهٔ دیگری بسته است بازنگاشته نمی‌شود.
     گیری که علتِ دیگری با شاهد دارد (گره/مهارت/سامانه) دست نمی‌خورد. کارنامه (a29) و پرونده (a40) همین علت را می‌خوانند. */
  function evIn(s, sc, x) {
    if (sc.pid) return x.pid === sc.pid || (!x.pid && !!s && (s.lprob === sc.pid || (s.lprobLog || []).some(function (q) { return q && q.p === sc.pid; })));
    return !x.pid;
  }
  function markPre(x, sc, e, why) { x.cause = "prereq"; x.pre = e.id; x.preC = clip(e.concept, 80); x.preStep = clip(e.step, 80); x.preQ = clip(e.quote, 120); x.prePid = sc.pid || ""; x.preRec = (PRE.rec(sc) || {}).id || ""; if (why) x.preWhy = why; }
  function liveStepOf(sc, stepText) {
    if (!sc.pid) return ""; var pg = S.get("eprog_" + sc.pid), ST = ((pg && pg.solve && pg.solve.live) || {}).steps || [];
    var m = /(?:^|\s|گامِ?\s*)(?:s|S)?([0-9۰-۹]+)(?=\s|$|[.،:)])/.exec(String(stepText || ""));
    if (m) { var n = +String(m[1]).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); return ST[n - 1] ? String(ST[n - 1].id) : ""; }
    var hit = ST.filter(function (st) { return st && st.text && sameConcept(st.text, stepText); })[0]; return hit ? String(hit.id) : "";
  }
  function stepFloor(s, sc, X, e) {
    var fl = "", t0 = String(e.at || nowIso());
    if (sc.pid) { var pg = S.get("eprog_" + sc.pid); (((pg && pg.solve && pg.solve.live) || {}).steps || []).forEach(function (st) { var o = st && st.out; if (st && st.closed && o && !o.auto && o.done === "yes" && o.at && String(o.at) < t0 && String(o.at) > fl) fl = String(o.at); }); }
    ((s && s.coachEv) || []).forEach(function (x) { if (x && x.ok && !x.wd && /^(?:res|plan_done|solved)$/.test(String(x.how || "")) && evIn(s, sc, x) && String(x.at || "") < t0 && String(x.at || "") > fl) fl = String(x.at); });
    ((X && X.st) || []).forEach(function (y) { if (!y || y === e) return; var t = y.learnedAt || (y.state === "had" ? y.diagAt : ""); if (t && String(t) < t0 && String(t) > fl) fl = String(t); });
    return fl;
  }
  function rebook(s, sc, X, e) {
    var fl = stepFloor(s, sc, X, e), t0 = String(e.at || nowIso()), myStep = liveStepOf(sc, e.step), n = 0;
    ((s && s.coachEv) || []).forEach(function (x) {
      if (!x || x.ok || x.wd || x.src !== "chat" || x.cause || !evIn(s, sc, x)) return;
      var at = String(x.at || ""); if (!(at > fl && at <= t0)) return;
      var xs = /^lstep:[^:]+:(.+)$/.exec(String(x.act || "")); if (xs && myStep && xs[1] !== myStep) return;   // گیرِ گامِ زندهٔ دیگر
      markPre(x, sc, e, "تشخیص نشست — گیرِ پیشینِ همین گام"); n++;
    });
    return n;
  }
  function markOpen(s, sc, e, m0) {
    ((s && s.coachEv) || []).forEach(function (x) { if (x && !x.ok && !x.wd && x.msg === m0 && x.cause !== "prereq" && x.cause !== "sys" && evIn(s, sc, x)) markPre(x, sc, e, "گیر در میانهٔ پیش‌نیازِ باز"); });
  }
  PRE.rebook = function (s, sc, eid) { var R = store(sc); if (!R) return 0; var e = byId(R.X, eid); return e ? rebook(s, sc, R.X, e) : 0; };
  function causeUnmark(s, sc, e) {
    ((s && s.coachEv) || []).forEach(function (x) { if (x && x.pre === e.id && x.cause === "prereq") { x.cause = "skill"; x.causeWhy = "پرسشِ تشخیصی نشان داد «" + clip(e.concept, 60) + "» را داشت" + (e.diagAns ? ": «" + clip(e.diagAns, 80) + "»" : ""); } });
  }

  /* ---------- جای منتظر و بازگویی‌اش ---------- */
  function gotSoFar(sc) {
    if (sc.pid) {
      var pg = S.get("eprog_" + sc.pid), so = (pg && pg.solve) || {}, L = so.live || {}, u = (so.u && so.u[1]) || L.uDraft || {}, out = [];
      /* دورِ ۲۴ (R2، بانکِ R24 #41، pA1-stack): مسئلهٔ اثباتی «حکم» دارد، نه «مجهول» */
      var pv24 = false; try { pv24 = ((A.liveKindInfo && A.liveKindInfo(sc.pid)) || {}).type === "prove"; } catch (e) { }
      if (txt(u.u)) out.push((pv24 ? "حکم" : "مجهول") + ": «" + clip(u.u, 70) + "»");
      if (L.plan && txt(L.plan.t)) out.push("طرح: «" + clip(L.plan.t, 80) + "»");
      var done = (L.steps || []).filter(function (st) { return st && st.out && !st.out.auto && st.out.done === "yes"; }); if (done.length) out.push(fa(done.length) + " گامِ انجام‌شده (آخری: «" + clip(done[done.length - 1].text, 50) + "»)");
      return out.join("؛ ");
    }
    var se = sc.s || S.get(sc.sess), C = (se && se.coach) || {}; return C.stmt ? "صورت: «" + clip(C.stmt, 90) + "»" : "";
  }
  PRE.gotSoFar = gotSoFar;
  function placeOf(sc, X, e) {
    /* چند پیش‌نیازِ یک گام (بانکِ R22 #14): پس از یکی، سراغِ بعدیِ همان گام — برگشت به گام فقط پس از همه */
    var O = openOf(X), i = O.indexOf(e), sib = null; for (var j = i - 1; j >= 0; j--) { if (O[j].state === "wait" && (O[j].parent || "") === (e.parent || "")) { sib = O[j]; break; } }
    if (sib) return { to: "sib", id: sib.id, fa: "پیش‌نیازِ بعدیِ همین گام «" + clip(sib.concept, 60) + "»", step: sib.concept, sib: sib };
    /* دورِ ۲۳ (Q2، A23-23): برگشت به «نزدیک‌ترین جای منتظرِ باز» — پدری که دیگر باز نیست (آموخته/بود) جای منتظر نیست؛ تا اولین نیای باز یا مسئلهٔ اصلی بالا می‌رود */
    var par = e.parent ? byId(X, e.parent) : null, low = e;
    while (par && !OPEN[par.state]) { low = par; par = par.parent ? byId(X, par.parent) : null; }
    if (par) return { to: "pre", id: par.id, fa: "پیش‌نیازِ «" + clip(par.concept, 60) + "» (همان‌جا که برای «" + clip(par.step, 50) + "» یادش می‌گرفتی)", step: par.concept, par: par };
    return { to: "main", fa: "مسئلهٔ اصلی «" + clip(scTitle(sc), 60) + "»، گامِ «" + clip(low.step, 70) + "»", step: low.step, got: gotSoFar(sc) };
  }
  /* فرزندانِ بازِ یک پیش‌نیاز (تو‌در‌تو): تا یکی باز است، پدر بسته نمی‌شود (A23-23) */
  function openKids(X, e) { return ((X && X.st) || []).filter(function (y) { return y && y.parent === e.id && OPEN[y.state]; }); }
  PRE.openKids = function (sc, eid) { var R = store(sc); if (!R) return []; var e = byId(R.X, eid); return e ? openKids(R.X, e) : []; };
  /* «همین پیام همان گام را برداشت» (B·D10، D23-13، بانکِ R23 #44): نتیجه یا طرحِ تازه در گزارشِ همین نوبت — بازگوییِ اجباری و پرسشِ برگشت لازم نیست */
  function tookStep(a) { var sd = [].concat((a && a.said) || []); return !!(a && (sd.indexOf("result") >= 0 || sd.indexOf("plan") >= 0 || (a.result && (typeof a.result === "string" ? txt(a.result) : txt(a.result.text))))); }
  PRE.tookStep = tookStep;
  PRE.placeOf = function (sc, eid) { var R = store(sc); if (!R) return null; var e = byId(R.X, eid); return e ? placeOf(sc, R.X, e) : null; };
  function restate(sc, X, e) {
    var pl = placeOf(sc, X, e);
    if (pl.to === "sib") return "«" + clip(e.concept, 60) + "» را داری؛ همین گامِ «" + clip(e.step, 60) + "» «" + clip(pl.sib.concept, 60) + "» را هم لازم دارد — " + (pl.sib.q ? "پرسشِ تشخیصی‌اش: «" + noq(pl.sib.q) + "»" : "اول ببینیم آن را داری یا نه (یک پرسشِ تشخیصیِ کوتاه)") + ".";
    if (pl.to === "pre" && pl.par && pl.par.mastPending) return "برگردیم به " + pl.fa + ": «" + clip(pl.par.concept, 60) + "» را پیش‌تر نشان داده بودی («" + noq(clip(pl.par.mastPending.q, 80)) + "»)؛ حالا که «" + clip(e.concept, 60) + "» را هم داری، گامِ «" + clip(pl.par.step, 60) + "» را با آن تا آخر برمی‌داری؟";
    return "برگردیم به " + pl.fa + (pl.got ? ". تا این‌جا داری: " + pl.got : "") + ". حالا که «" + clip(e.concept, 60) + "» را داری، همان " + (pl.to === "pre" ? "پیش‌نیاز" : "گام") + " را چطور برمی‌داری؟";
  }
  PRE.restate = function (sc, eid) { var R = store(sc); if (!R) return ""; var e = byId(R.X, eid); return e ? restate(sc, R.X, e) : ""; };

  /* ---------- سنجشِ گزارشِ مدل ---------- */
  function num(X) { X.n = (X.n || 0) + 1; return "pq" + X.n; }
  function learnedOne(s, sc, X, e, q, um, notes, took) {
    var pl = placeOf(sc, X, e); e.state = "learned"; e.learnedAt = nowIso(); e.mastQuote = q; e.back = { to: pl.to, id: pl.id || "", fa: pl.fa, at: nowIso() }; delete e.mastPending;
    if (pl.to === "sib" && pl.sib) pl.sib.state = "diag";   // پرسشِ تشخیصیِ بعدی همین نوبت پرسیده می‌شود (رهنمودِ همین نوبت)
    /* دورِ ۲۳ (Q2، A23-23، بانکِ R23 #42/#56): پدری که تسلطش پیش‌تر گزارش شده بود ولی فرزندِ باز داشت، فقط وقتی با فرزند بسته می‌شود که همین پیام گامِ پدر را هم برداشت؛
       وگرنه برگشت به همان پدر (نزدیک‌ترین جای منتظرِ باز) و وارسیِ دوباره‌اش */
    var casc = pl.to === "pre" && pl.par && pl.par.mastPending && took && !openKids(X, pl.par).length;
    if (casc) { learnedOne(s, sc, X, pl.par, pl.par.mastPending.q, um, notes, took); e.back = Object.assign({}, pl.par.back, { via: pl.par.id }); }
    var bk = e.back.fa;
    if (!casc && pl.to === "main") X.ret = { eid: e.id, key: mid(um), at: nowIso(), used: took ? nowIso() : undefined };
    notes.push("«" + clip(e.concept, 40) + "» آموخته شد — برگشت به " + bk);
    evlog(sc, e, "preok", "🧩 آموخته شد: «" + clip(e.concept, 60) + "»", ["وارسیِ تسلط: «" + clip(q, 200) + "»"].concat(e.selfMade ? ["خودش ساخت — از پرسشِ تشخیصی"] : []), "برگشت به " + bk, um, s);
    try { s.msgs.push({ role: "sys", at: nowIso(), text: "🧩 «" + clip(e.concept, 60) + "» آموخته شد (پیشرفت، نه ضعف) — برگشت به " + bk + "." }); } catch (er) { }
    /* دورِ ۳۰ (surface، A26-19 pA3): پدری که با فرزندش آموخته شد (casc، فراخوانِ بازگشتیِ همین تابع) در رکوردِ «🧩 نقشهٔ پیش‌نیازها» همگام نمی‌شد — فراخواننده فقط
       فرزند را همگام می‌کرد؛ 📜 «🧩 آموخته شد: «قضیهٔ فیثاغورس»» می‌گفت و کارنامه «در حالِ یاد گرفتن: «قضیهٔ فیثاغورس»». هر آموخته‌شدن همان دم همگام می‌شود. */
    try { syncItem(sc, e); } catch (er) { }
  }
  PRE.report = function (s, a) {
    var um = lastUser(s); if (!um || !a) return "";
    var ut = String(um.text || ""), sc = PRE.scope(s), notes = [];
    var raws = [].concat(Array.isArray(a.prereq) ? a.prereq : a.prereq ? [a.prereq] : []), ress = [].concat(Array.isArray(a.prereq_res) ? a.prereq_res : a.prereq_res ? [a.prereq_res] : []);
    var lrn = a.learned && typeof a.learned === "object" ? [].concat(a.learned) : [];
    if (!raws.length && !ress.length && !lrn.length) return "";
    if (!sc) { s.pre22note = { key: mid(um), lines: ["پیش‌نیاز ثبت نشد: مسئلهٔ بازی در کانون نیست"] }; return ""; }
    var R = store(sc); if (!R) return ""; var X = R.X, dirty = false, took = tookStep(a);
    /* (۱) پاسخ‌ها (پرسشِ تشخیصی / تسلط) */
    ress.forEach(function (rs) {
      if (!rs || typeof rs !== "object") return; var e = rs.id ? byId(X, rs.id) : topOf(X);
      if (!e || !OPEN[e.state]) { notes.push("پاسخِ پیش‌نیاز رد شد: «" + (rs.id || "؟") + "» در پشته باز نیست"); return; }
      var q0 = txt(rs.quote); if (!q0 || !quoteIn(q0, ut)) { notes.push("پاسخِ پیش‌نیازِ «" + clip(e.concept, 40) + "» رد شد: نقل در پیامِ خودش نیست"); return; }
      var q = herSpan(q0, ut);
      if (e.state === "wait") e.state = "diag";
      if (rs.mastery === "yes" && e.state === "diag") e.selfMade = true;   // پاسخِ همان پرسشِ تشخیصی مفهوم را ساخت (بانکِ R22 #15)
      if (rs.diag && e.state === "diag") {
        e.diagAns = q; e.diagAt = nowIso();
        if (rs.diag === "had") { var plh = placeOf(sc, X, e); e.state = "had"; causeUnmark(s, sc, e); if (plh.to === "sib" && plh.sib) plh.sib.state = "diag"; notes.push("«" + clip(e.concept, 40) + "» را داشت — گیر از نبودنِ آن نبود؛ برگشت به " + plh.fa);
          evlog(sc, e, "prediag", "🧩 پرسشِ تشخیصی: «" + clip(e.concept, 60) + "»", ["پاسخِ تو: «" + clip(q, 200) + "»"], "بود — پیش‌نیاز کم نبود", um, s); }
        else if (rs.diag === "missing") { e.state = "teach"; rebook(s, sc, X, e); notes.push("«" + clip(e.concept, 40) + "» واقعاً نبود — حالا فقط به اندازهٔ گامِ «" + clip(e.step, 40) + "» یاد بده و تسلط را بسنج");
          evlog(sc, e, "prediag", "🧩 پرسشِ تشخیصی: «" + clip(e.concept, 60) + "»", ["پاسخِ تو: «" + clip(q, 200) + "»"], "نبود — یاد گرفتنِ همین مفهوم به اندازهٔ همین گام", um, s); }
        syncItem(sc, e); dirty = true;
      }
      if (rs.mastery) {
        /* پاسخِ پرسشِ تشخیصی که خودش مفهوم را ساخت همان وارسیِ تسلط است (بانکِ R22 #15) */
        if (e.state === "diag" && rs.mastery === "yes") { e.state = "teach"; e.diagAns = e.diagAns || q; e.diagAt = e.diagAt || nowIso(); rebook(s, sc, X, e); }
        if (e.state !== "teach") return;
        if (rs.mastery === "yes" && openKids(X, e).length) {
          /* دورِ ۲۳ (Q2، A23-23): تا پیش‌نیازِ درونی باز است، پدر بسته نمی‌شود — تسلطِ گزارش‌شده نگه داشته می‌شود و پس از فرزند به کار می‌آید */
          var kd = openKids(X, e); e.mastPending = { q: q, at: nowIso(), key: mid(um) };
          notes.push("تسلط بر «" + clip(e.concept, 40) + "» ثبت شد، ولی پیش‌نیازِ درونیِ «" + clip(kd[kd.length - 1].concept, 40) + "» هنوز باز است — اول همان؛ «" + clip(e.concept, 40) + "» پس از آن بسته می‌شود");
        }
        else if (rs.mastery === "yes") learnedOne(s, sc, X, e, q, um, notes, took);
        else { e.tries = (e.tries || 0) + 1; notes.push("تسلط بر «" + clip(e.concept, 40) + "» هنوز نیست — همان سطح می‌ماند؛ از راهِ دیگری دوباره یاد بده"); }
        syncItem(sc, e); dirty = true;
      }
    });
    /* (۲) پیش‌نیازهای تازه — سنجش، ترتیب، پشته */
    if (raws.length) {
      if (solved(sc)) notes.push("پیش‌نیاز رد شد: این مسئله حل شده است");
      else {
        var top0 = topOf(X), ok = [];
        raws.forEach(function (x) {
          if (!x || typeof x !== "object") return; var c = clip(x.concept, 120), st = clip(x.step, 200), qt = txt(x.quote);
          var par = x.parent ? byId(X, x.parent) : null; if (x.parent && !(par && OPEN[par.state])) par = null;
          if (!par && top0 && !x.main) par = top0;   // تو‌در‌تو: پیش‌نیازی که هنگامِ یاد گرفتنِ پیش‌نیازِ باز پیدا شد زیرِ همان است
          if (!st && par) st = par.concept;
          if (c.length < 3) { notes.push("پیش‌نیاز رد شد: نامِ مفهوم نیامد"); return; }
          if (broad(c)) { notes.push("پیش‌نیاز رد شد: «" + c + "» نامِ یک رشته است، نه مفهومِ مشخص — بگو کدام مفهوم در کدام گام (مثلاً «تجزیهٔ x²−y² به (x−y)(x+y)»)"); return; }
          if (!st) { notes.push("پیش‌نیازِ «" + c + "» رد شد: گامی که آن را لازم دارد نیامد"); return; }
          if (!qt || !quoteIn(qt, ut)) { notes.push("پیش‌نیازِ «" + c + "» رد شد: نقل در آخرین پیامِ خودش نیست"); return; }
          if (PASTLEARN.test(ut)) { notes.push("پیش‌نیازِ «" + c + "» رد شد: گفت پیش‌تر یادش گرفته — کمبودِ امروز نیست"); return; }
          if (stepClosed(sc, st)) { notes.push("پیش‌نیازِ «" + c + "» رد شد: گامِ «" + clip(st, 40) + "» بسته است"); return; }
          if (openOf(X).some(function (e) { return sameConcept(e.concept, c); }) || ok.some(function (o) { return sameConcept(o.c, c); })) { notes.push("«" + c + "» همین حالا در پشته است"); return; }
          var la = learnedAnywhere(c);
          if (la) { (la.x.uses = la.x.uses || []).push({ pid: sc.pid || "", sess: sc.sess || s.id, at: nowIso(), step: st, quote: herSpan(qt, ut) }); S.put(la.p);
            notes.push("«" + c + "» را پیش‌تر آموخته (" + (la.x.learned ? A.fdate(String(la.x.learned).slice(0, 10)) : "پیش‌تر") + "، «" + clip(la.p.title, 40) + "») — دوباره درس نده؛ فقط یک یادآوریِ یک‌خطی و برو سرِ همین گام (کاربستش در این مسئله ثبت شد)"); return; }
          ok.push({ c: c, st: st, qt: herSpan(qt, ut), q: clip(x.q || "", 300), topic: clip(x.topic || x.subject || "", 80), par: par });
        });
        /* ترتیبِ اولویت: نخستینِ گزارش (آن‌که راه را زودتر بسته) بالای پشته و همین حالا «تشخیص»؛ بقیهٔ همان گام «در نوبت» (wait) */
        var n0 = ok.length;
        ok.slice().reverse().forEach(function (o, k) {
          var first = k === n0 - 1;
          var e = { id: num(X), concept: o.c, step: o.st, quote: o.qt, q: o.q, topic: o.topic, parent: o.par ? o.par.id : "", depth: o.par ? (o.par.depth || 0) + 1 : 0, state: first ? "diag" : "wait", at: nowIso(), msg: mid(um), sess: s.id };
          X.st.push(e); causeMark(s, sc, e, um); syncItem(sc, e);
          evlog(sc, e, "pre", "🧩 پیش‌نیاز تشخیص داده شد: «" + clip(e.concept, 60) + "»", ["گامِ منتظر: «" + clip(e.step, 120) + "»", "از حرفِ خودت: «" + clip(e.quote, 200) + "»"].concat(e.q ? ["پرسشِ تشخیصی: «" + noq(e.q) + "»"] : []).concat(o.par ? ["تو‌در‌تو، زیرِ «" + clip(o.par.concept, 60) + "»"] : []), first ? "" : "در نوبت — پس از پیش‌نیازِ قبلیِ همین گام", um, s);
          notes.push("پیش‌نیازِ «" + clip(e.concept, 50) + "» (" + e.id + ") برای گامِ «" + clip(e.step, 50) + "» در پشته نشست" + (o.par ? " — زیرِ «" + clip(o.par.concept, 40) + "»" : "") + (first ? "" : " (در نوبت)"));
          dirty = true;
        });
      }
    }
    /* (۳) آموختنِ خودش — نقشِ «معلم» هم (بانکِ R22 #11): «به داداشم یاد دادم … خودمم تازه فهمیدم» */
    lrn.forEach(function (x) {
      var c = clip(x.concept, 120), q0 = txt(x.quote); if (c.length < 3 || broad(c)) { notes.push("آموختنِ گزارش‌شده رد شد: مفهومِ مشخص نیامد"); return; }
      if (!q0 || !quoteIn(q0, ut)) { notes.push("آموختنِ «" + c + "» رد شد: نقل در پیامِ خودش نیست"); return; }
      var q = herSpan(q0, ut), e = openOf(X).filter(function (y) { return sameConcept(y.concept, c); })[0], teach = !!((s.coach || {}).teach) || /یاد[\s‌]*(?:دادم|میدم|می[‌\s]دهم)|درس[\s‌]*دادم|توضیح[\s‌]*دادم/.test(ut);
      if (e) { if (e.state === "diag" || e.state === "wait") { e.state = "teach"; } e.role = teach ? "teacher" : ""; learnedOne(s, sc, X, e, q, um, notes, took); syncItem(sc, e); dirty = true; return; }
      var la = learnedAnywhere(c); if (la) { (la.x.practised = la.x.practised || []).push({ at: nowIso(), quote: q, role: teach ? "teacher" : "self" }); S.put(la.p); notes.push("کاربستِ «" + c + "» ثبت شد" + (teach ? " (در نقشِ معلم)" : "")); return; }
      var e2 = { id: num(X), concept: c, step: clip(x.step || "", 200) || "یادگیریِ خودش", quote: q, q: "", topic: clip(x.topic || "", 80), parent: "", depth: 0, state: "teach", at: nowIso(), msg: mid(um), sess: s.id, role: teach ? "teacher" : "", self: true };
      X.st.push(e2); e2.state = "learned"; e2.learnedAt = nowIso(); e2.mastQuote = q; syncItem(sc, e2);
      evlog(sc, e2, "preok", "🧩 آموخت: «" + clip(c, 60) + "»" + (teach ? " (در نقشِ معلم)" : ""), ["از حرفِ خودت: «" + clip(q, 200) + "»"], "پیشرفت", um, s);
      notes.push("آموختنِ «" + c + "» ثبت شد" + (teach ? " (در نقشِ معلم — یادگیریِ خودِ اوست)" : "")); dirty = true;
    });
    X.note = { key: mid(um), at: nowIso(), lines: notes };
    if (dirty) R.put();
    try { S.put(s); } catch (e) { }
    return "";
  };
  /* علتِ گیرِ بی پیش‌نیاز: گره (مفهوم را دارد، راه/بازنمایی را نمی‌بیند) یا مهارت (روش را می‌داند و در اجرا لغزید) — با نقل */
  PRE.cause = function (s, a) {
    var um = lastUser(s), c = a && a.cause; if (!um || !c || typeof c !== "object" || !/^(?:knot|skill)$/.test(String(c.kind || ""))) return;
    var q = txt(c.quote); if (!q || !quoteIn(q, um.text)) return; var m0 = mid(um), sp = herSpan(q, um.text);
    ((s && s.coachEv) || []).forEach(function (x) { if (x && !x.ok && x.msg === m0 && x.cause !== "prereq") { x.cause = c.kind; x.causeWhy = (c.kind === "knot" ? "گره — مفهوم را دارد، راه را نمی‌بیند" : "مهارت — روش را می‌داند، در اجرا لغزید") + ": «" + clip(sp, 80) + "»"; } });
  };
  if (AS.DO && AS.DO.coach_state && !AS.DO.coach_state._r22pre) {
    var rawCS22 = AS.DO.coach_state;
    AS.DO.coach_state = function (a) {
      /* دورِ ۲۳ (Q2، A23-22): بالای پشته پیش از همین پیام — گیرِ این پیام اگر پشته باز بود علتِ «پیش‌نیاز» می‌گیرد */
      var s0 = AS._turnSession, sc0 = null, top0 = null; try { sc0 = s0 && PRE.scope(s0); var R0 = sc0 && store(sc0); top0 = R0 ? topOf(R0.X) : null; } catch (e) { }
      var r = rawCS22.apply(this, arguments);
      /* علتِ «گره/مهارت» با شاهدِ همان پیام (بانکِ R22 #24/#31) بر پیش‌فرضِ «پشتهٔ باز» مقدم است — شاهد بر حدس */
      try { var um0 = s0 && lastUser(s0), cv = a && a.cause && typeof a.cause === "object" && /^(?:knot|skill)$/.test(String(a.cause.kind || "")) && um0 && quoteIn(txt(a.cause.quote), um0.text);
        if (top0 && s0 && !cv) { var m0 = mid(um0); if (m0 && top0.msg !== m0) { markOpen(s0, sc0, top0, m0); S.put(s0); } } } catch (e) { }
      try { if (a && (a.prereq || a.prereq_res || a.learned)) PRE.report(AS._turnSession, a); } catch (e) { console.warn(e); }
      try { if (a && a.cause) { PRE.cause(AS._turnSession, a); S.put(AS._turnSession); } } catch (e) { }
      return r;
    };
    Object.keys(rawCS22).forEach(function (k) { AS.DO.coach_state[k] = rawCS22[k]; });
    AS.DO.coach_state._r22pre = true;
  }

  /* ---------- پرسشِ نوبت از پشته (a38 coachCore آن را بر هر پرسشِ دیگر مقدم می‌کند؛ یک منبع) ---------- */
  function curMsgKey() { var hc = AS._hookCtx, s = (hc && hc.s) || (AS.cur ? AS.cur() : null); return mid(lastUser(s)); }
  function turnQ(sc) {
    var R = store(sc); if (!R) return null; var X = R.X, e = topOf(X);
    if (!e) {
      /* نوبتِ پس از برگشت از آخرین پیش‌نیاز (بانکِ R22 #13): پرسشِ نوبت همان گامِ منتظر است، نه «گامِ بعدیِ تو» یا «کلِ مسئله» — فقط یک نوبت */
      var rt = X.ret, k = curMsgKey(); if (rt && !rt.used && k && k !== rt.key) { var er = byId(X, rt.eid); if (er) return { q: "با «" + clip(er.concept, 50) + "» که حالا داری، گامِ «" + clip(er.step, 70) + "» را چطور برمی‌داری؟", st: "back", e: er }; }
      return null;
    }
    if (e.state !== "teach") return { q: e.q || "«" + clip(e.concept, 60) + "» را می‌شناسی؟ با یک مثالِ کوچک (نه همین مسئله) نشان بده.", st: "diag", e: e };
    return { q: "«" + clip(e.concept, 60) + "» را حالا روی یک مثالِ تازه خودت به کار ببر.", st: e.tries ? "teach-again" : "teach", e: e };
  }
  A.prereqTurnQ = function (pid) { try { return pid ? turnQ({ pid: pid }) : null; } catch (e) { return null; } };
  PRE.turnQ = turnQ;

  /* ---------- پرامپت: قراردادِ گزارش (هر نوبتِ مربی) + پشته و یک پرسشِ نوبت (وقتی باز است) ---------- */
  /* دورِ ۲۳ (Q2، D23-15، بانکِ R23 #46/#47/#54): «مغزم دیگه نمی‌کشه» (قیدِ میانی)، «استعدادِ ریاضی ندارم» (واژهٔ میانی) هم برچسبِ خود است؛
     «داداشم خنگه» (سومِ شخص) برچسبِ خودِ او نیست — «خنگه/کودنه» کنار رفت */
  var ABILITY = /(?:^|[\s،.!])(?:خنگ(?:م|ی|یم)?|کودن(?:م)?|بی[‌\s]?استعداد(?:م)?|نفهم(?:م)?)(?![آ-ی])|(?:ریاضی(?:م|ات(?:م)?)?|جبر(?:م)?|هندسه(?:‌ام|م)?|حساب(?:م)?|فیزیک(?:م)?|هوش(?:م)?|مغز(?:م)?|ذهن(?:م)?|استعداد(?:م)?)[\s‌]*(?:(?:خیلی|دیگه|دیگر|اصلاً|اصلا|کلاً|کلا|هیچ|واقعاً|واقعا)[\s‌]*){0,2}(?:ضعیفه|ضعیف[\s‌]*(?:است|ـه|ه)|کمه|کم[\s‌]*است|خوب[\s‌]*نیست|نمی[‌\s]?کشه|نمی[‌\s]?کشد)|استعداد(?:ش|ِ|ی)?(?:[\s‌]+(?!ندارم)[آ-ی‌]+){0,2}[\s‌]*(?:رو|را)?[\s‌]*ندارم|(?:من|ما)[\s‌]*(?:آدمِ?[\s‌]*)?(?:ریاضی|درس)[\s‌]*نیستم|عقلم[\s‌]*نمی[‌\s]?رسه|(?:^|[\s،.!])(?:مغز|ذهن|حافظه|فکر|هوش)(?:م)?[\s‌]+[^.!؟?\n]{0,30}?(?:کار[\s‌]*نمی[‌\s]?(?:کنه|کند)|یاری[\s‌]*نمی[‌\s]?(?:کنه|کند)|کُ?ند[\s‌]*شده|ضعیف[\s‌]*شده|زنگ[\s‌]*زده)/;   // دورِ ۲۴ (R4، D24-7 aD4 p3): «پیر شدم، مغزم دیگه مثلِ قدیم کار نمی‌کنه» — برچسب ادعا دربارهٔ فکر/مغز است؛ «پیر شدم» ِ تنها («نوه‌م رفت دانشگاه») برچسب نیست (بانکِ R24 #98)
  PRE.ability = function (t) { return ABILITY.test(String(t || "").replace(/«[^»]*»/g, " ")); };
  /* خودِ برچسب با جمله‌اش (نه ۸۰ نویسهٔ اولِ پیام — D23-15) */
  PRE.abilitySpan = function (t) {
    var T = String(t || "").replace(/«[^»]*»/g, function (x) { return " ".repeat(x.length); }), m = ABILITY.exec(T); if (!m) return clip(t, 80);
    var a = m.index, b = m.index + m[0].length, S0 = String(t || "");
    while (a > 0 && !/[.،!؟?\n؛]/.test(S0[a - 1])) a--; while (b < S0.length && !/[.،!؟?\n؛]/.test(S0[b])) b++;
    return clip(S0.slice(a, b), 80);
  };
  var CTX = "- زمینه (نه پرسشِ دوم): ";
  var RULE = CTX + "اگر حرفِ همین پیامش نشان می‌دهد **مفهومِ مشخصی** را که همین گام لازم دارد ندارد (مثلاً «از اتحادها فقط (a+b)² یادمه» وقتی گام تجزیهٔ a²−b² را می‌خواهد؛ «یادم نیست مساحتِ مثلث چطور بود»؛ «فیثاغورس رو بلد نیستم»؛ حدسِ نادرست دربارهٔ خودِ مفهوم)، آن را گرهِ ذهنی یا کم‌توانی نخوان: " +
    "{\"do\":\"coach_state\",\"prereq\":{\"concept\":\"نامِ دقیقِ مفهوم (نه «جبر»/«ریاضی»)\",\"step\":\"گامی از همین حل که آن را لازم دارد\",\"quote\":\"عینِ حرفش\",\"q\":\"یک پرسشِ تشخیصیِ کوتاه\",\"topic\":\"موضوعِ بزرگ‌ترش (اختیاری)\"}} بده؛ تنها پرسشِ همین پاسخ همان پرسشِ تشخیصی است. " +
    "چند پیش‌نیاز ⇒ آرایه به ترتیبِ اولویتِ همین حل (آن‌که راه را زودتر بسته اول)؛ پیش‌نیازی که هنگامِ یاد گرفتنِ پیش‌نیازِ دیگر پیدا شد ⇒ \"parent\":\"شناسهٔ آن\". گیرِ بی پیش‌نیاز ⇒ \"cause\":{\"kind\":\"knot|skill\",\"quote\":\"عینِ حرفش\"} (knot = مفهوم را دارد و راه را نمی‌بیند؛ skill = روش را می‌داند و در اجرا لغزید). " +
    "گفت مفهومی را آموخت (حتی وقتی به دیگری یاد می‌داد) ⇒ \"learned\":{\"concept\":\"…\",\"quote\":\"عینِ حرفش\"}. صفحه نقل را با پیامش می‌سنجد. " +
    "برگهٔ کمبودِ سامانه (status=gap) برای گامی از همین مسئله ⇒ gap.step = همان گام (زیرمسئله‌ای که منتظرِ برگه می‌ماند)؛ برگه‌ای دربارهٔ خودِ سامانه (اصلاح، خودشناسیِ سامانه، کتابِ همراه، سنجشِ مدل‌ها) gap.step ندارد و هیچ گامی را منتظر نمی‌کند. گامِ منتظرِ برگه را خودش از راهِ دیگری برداشت (گزارشِ انجام، نه پرسش) ⇒ \"sys_done\":{\"sheet\":شماره,\"quote\":\"عینِ حرفش\"}؛ به پرسشِ صفحه «این ابزارِ تازه همان است…؟» جواب داد، یا پس از «ابزارِ لازم آمد» گفت آن ابزار همان نیست / به کارِ گامش نمی‌آید ⇒ \"sys_fit\":{\"sheet\":شماره,\"fit\":true|false,\"quote\":\"عینِ حرفش\"} (fit=false ⇒ گام دوباره منتظر می‌شود)" + (A.DS37 && A.DS37.on() ? A.DS37.TOOL_FA : "") + ". " +
    "قاعدهٔ «نامِ قضیه را لو نده» فقط برای پیش‌نیازِ تشخیص‌داده‌شده برقرار نیست: آن‌جا نامِ دقیقِ مفهوم و گام را بگو (هرگز «جبر بلد نیستی»)؛ جاهای دیگر همان قاعده می‌ماند.";
  /* دورِ ۲۳ (A23-23): «پرسیده شد» فقط وقتی واقعاً پرسیده شد (پاسخِ همان نوبت پرسید، یا رهنمودِ پرسشِ این نوبت برای همان بود) */
  function stLabel(e) { return e.state === "diag" ? "پرسشِ تشخیصی" + (e.asked ? " پرسیده شد" : " هنوز پرسیده نشده") : e.state === "wait" ? "در نوبت" : "در حالِ یاد گرفتن" + (e.tries ? "، تلاشِ " + fa(e.tries + 1) : "") + (e.mastPending ? "، تسلطش گزارش شد — پس از پیش‌نیازِ درونی بسته می‌شود" : ""); }
  function stackLines(sc, X) {
    var O = openOf(X); if (!O.length) return [];
    var main = O[0], L = ["- پشتهٔ جاهای منتظر (از پایین به بالا): ۰) مسئلهٔ اصلی «" + noq(clip(scTitle(sc), 60)) + "» — منتظر در گامِ «" + noq(clip(main.step, 80)) + "»" + (gotSoFar(sc) ? " (تا این‌جا: " + noq(gotSoFar(sc)) + ")" : "")];
    O.forEach(function (e, i) { L[0] += " ⇐ " + fa(i + 1) + ") «" + noq(clip(e.concept, 60)) + "» [" + e.id + "، " + stLabel(e) + "]"; });
    L.push(CTX + "پیش‌نیازِ تشخیص‌داده‌شده: " + O.map(function (e) { return "«" + noq(clip(e.concept, 60)) + "»"; }).join("، ") + " — نامش را صریح بگو؛ فقط به اندازه‌ای که همین گام لازم دارد (نه فرمول‌ها و برهان‌های دیگرِ همان موضوع).");
    return L;
  }
  /* دورِ ۳۰ (surface، C186 — C26-18 tC1/tC1t/pC1 p6: پرسشِ تشخیصیِ «نقطهٔ شبنم» پس از جوابِ p5 دوباره «پرسشِ این نوبت» شد): مدل prereq_res را نداد و صفحه منتظرِ گزارشِ
     مدل ماند. صفحه خودش می‌خواند: نخستین پیامِ او پس از پرسیده‌شدنِ پرسشِ تشخیصی (e.asked) که خودش پرسش نیست، جوابِ همان پرسش است ⇒ «جواب گرفت؛ مربی حکمی نداد»
     (سطرِ 📜) و پرسش دیگر هرگز همان‌طور دوباره پرسیده نمی‌شود. پرسشِ تازهٔ او پس از پرسشِ تشخیصی جواب نیست (C186 look-alike). */
  function ansNJ30(s, sc, X, um) {
    var e = topOf(X); if (!e || e.state !== "diag" || !e.asked || e.ansNJ) return false; var M = (s && s.msgs) || [], k0 = mid(um), a = null;
    for (var i = 0; i < M.length; i++) { var m = M[i]; if (!isUser(m) || String(m.at || "") <= String(e.asked) || (k0 && mid(m) === k0)) continue; if (/[؟?]\s*$/.test(String(m.text || "").trim())) continue;
      /* دورِ ۳۱ (answer، C221 — C31-9 pC2 p3→p4 «… جوابش ۲۷۰ میلیون میشه که غلطه. گیر کردم.»): گزارشِ گیر («نمی‌دونم»، «گیر کردم»، «نمی‌فهمم چی می‌خواد»)
         جوابِ پرسشِ تشخیصی نیست — پرسش باز می‌ماند (و عیناً تکرار نمی‌شود: directive). «فکر کنم ۱۲ باشه» جواب است. */
      try { if (A.ARB && A.ARB.stuck(String(m.text || ""))) { e.stuck31 = { q: clip(m.text, 200), at: m.at || nowIso(), key: mid(m) }; continue; } } catch (eS) { }
      a = m; break; }
    if (!a) return false;
    e.ansNJ = { q: clip(a.text, 300), at: a.at || nowIso(), key: mid(a) }; if (!e.diagAns) { e.diagAns = clip(a.text, 400); e.diagAt = a.at || nowIso(); }
    evlog(sc, e, "prediag", "🧩 پرسشِ تشخیصی: «" + clip(e.concept, 60) + "»", ["پاسخِ تو: «" + clip(a.text, 200) + "»"], "جواب داد — مربی حکمی نداد (بود یا نبود گزارش نشد)", a, s);
    try { syncItem(sc, e); } catch (er) { } return true;
  }
  function directive(sc, X) {
    var e = topOf(X); if (!e) return "";
    var back = restate(sc, X, e);
    if (e.state === "diag" && e.ansNJ) return "- **پرسشِ این نوبت همین است:** او به پرسشِ تشخیصیِ «" + noq(clip(e.concept, 60)) + "» پیش‌تر جواب داد («" + noq(clip(e.ansNJ.q, 120)) + "») و حکمی گزارش نشد — آن پرسش را دوباره نپرس. اگر همین پیام یا آن جواب نشان می‌دهد مفهوم را دارد یا ساخت: {\"do\":\"coach_state\",\"prereq_res\":{\"id\":\"" + e.id + "\",\"diag\":\"had\",\"quote\":\"عینِ حرفش در همین پیام\"}} ⇒ «" + noq(back) + "»؛ اگر نشان می‌دهد ندارد: \"diag\":\"missing\" ⇒ فقط به اندازهٔ گامِ «" + noq(clip(e.step, 60)) + "» یاد بده و **یک** پرسشِ تسلط با مثالِ تازه بپرس.";
    /* دورِ ۳۱ (C221): پس از گزارشِ گیرِ او پرسشِ تشخیصی باز است ولی عیناً دوباره پرسیده نمی‌شود — از راهِ کوچک‌ترِ همان مفهوم */
    if (e.state === "diag" && e.stuck31 && !e.ansNJ) return "- **پرسشِ این نوبت همین است:** او گفت گیر کرده («" + noq(clip(e.stuck31.q, 120)) + "») — این جوابِ پرسشِ تشخیصیِ «" + noq(clip(e.concept, 60)) + "» نیست و آن پرسش باز می‌ماند؛ همان را عیناً تکرار نکن: یک پرسشِ کوچک‌ترِ همان مفهوم با یک مثالِ ساده بپرس. اگر همین پیام پاسخش است: {\"do\":\"coach_state\",\"prereq_res\":{\"id\":\"" + e.id + "\",\"diag\":\"missing|had\",\"quote\":\"عینِ پاسخش\"}}.";
    if (e.state !== "teach") return "- **پرسشِ این نوبت همین است:** " + (e.q ? "پرسشِ تشخیصیِ «" + noq(clip(e.concept, 60)) + "» («" + noq(e.q) + "»)." : "پرسشِ تشخیصیِ کوتاهِ «" + noq(clip(e.concept, 60)) + "».") + " اگر همین پیام پاسخش است: {\"do\":\"coach_state\",\"prereq_res\":{\"id\":\"" + e.id + "\",\"diag\":\"missing|had\",\"quote\":\"عینِ پاسخش\"}} (اگر پاسخش نشان داد خودش ساختش، \"mastery\":\"yes\" هم بده). " +
      "missing ⇒ «" + noq(clip(e.concept, 60)) + "» را فقط به اندازهٔ گامِ «" + noq(clip(e.step, 60)) + "» یاد بده (کوتاه، با یک مثالِ کوچکِ غیرِ همین مسئله؛ نامش را صریح بگو) و **یک** پرسشِ تسلط با مثالِ تازه بپرس؛ had ⇒ «" + noq(back) + "». اگر پاسخ نداد، همان پرسشِ تشخیصی را کوتاه‌تر دوباره بپرس.";
    if (e.mastPending) return "- **پرسشِ این نوبت همین است:** «" + noq(clip(e.concept, 60)) + "» را پیش‌تر نشان داده بود («" + noq(clip(e.mastPending.q, 100)) + "») و پیش‌نیازِ درونی‌اش هم حالا بسته است؛ برگرد به همین پیش‌نیاز و بپرس گامِ «" + noq(clip(e.step, 60)) + "» را با آن تا آخر چطور برمی‌دارد. اگر همین پیام آن را برداشت: {\"do\":\"coach_state\",\"prereq_res\":{\"id\":\"" + e.id + "\",\"mastery\":\"yes\",\"quote\":\"عینِ حرفش\"}} ⇒ برگشت به «" + noq(restate(sc, X, e)) + "».";
    return "- **پرسشِ این نوبت همین است:** «" + noq(clip(e.concept, 60)) + "» را یاد دادی و پرسشِ تسلط پرسیدی. اگر همین پیام پاسخش است: {\"do\":\"coach_state\",\"prereq_res\":{\"id\":\"" + e.id + "\",\"mastery\":\"yes|no\",\"quote\":\"عینِ پاسخش\"}}. " +
      "yes ⇒ دقیقاً به جای منتظر برگرد و آن را بازگو کن: «" + noq(back) + "»؛ no ⇒ همین سطح می‌ماند: از راهِ دیگری (شکل، مثالِ عددی) دوباره یاد بده و **یک** پرسشِ تسلطِ تازه بپرس. پیش از تسلط به مسئلهٔ اصلی، بازنگری یا گامِ تازه نرو.";
  }
  /* دورِ ۲۳ (Q2، B·D1): دامنهٔ آخرین مسئلهٔ همین سشن که پیش‌نیاز داشت — حتی وقتی بسته شده (chat_solved)؛ قاعدهٔ «خنگم» پس از بستن هم سرِ جایش است */
  function latestAt(X) { return ((X && X.st) || []).map(function (e) { return String(e.learnedAt || e.diagAt || e.at || ""); }).sort().pop() || ""; }
  function lastScope(s) {
    if (!s) return null; var best = null, bt = "", P = (s.coach && s.coach.pre22) || {};
    Object.keys(P).forEach(function (k) { var Y = P[k], t = latestAt(Y); if (t && t > bt) { bt = t; best = Y.movedTo ? { pid: Y.movedTo } : { sess: s.id, pk: k, s: s }; } });
    [s.lprob].concat((s.lprobLog || []).map(function (e) { return e && e.p; })).forEach(function (p) { if (!p) return; var pg = S.get("eprog_" + p), X = pg && pg.solve && pg.solve.live && pg.solve.live.pre22, t = latestAt(X); if (t && t > bt) { bt = t; best = { pid: p }; } });
    return best;
  }
  PRE.lastScope = lastScope;
  function shoma(s) { return !!(s && s.coach && s.coach.reg === "shoma"); }
  function abilityLine(s, m, O, lr) {
    var gap = O.length ? O[O.length - 1] : lr.length ? lr[lr.length - 1] : null, sh = shoma(s);
    return CTX + "خودش را کم‌توان خواند («" + noq(PRE.abilitySpan(m)) + "»). دلداریِ کلی نده (نه «" + (sh ? "شما باهوشید" : "تو باهوشی") + "/نگران نباش»)؛ " + (gap ? "با شاهد بگو گیر از کجا بود: نبودِ «" + noq(clip(gap.concept, 60)) + "» در گامِ «" + noq(clip(gap.step, 60)) + "» — کمبودِ یک پیش‌نیازِ مشخص، نه کم‌هوشی" + (gap.state === "learned" ? "، و همان را همین‌جا آموخت" : "") + "." : "گیر را دقیق کن: کدام مفهوم در کدام گام کم است، یا اگر همه را بلد است کجای کار گره خورده — همان یک پرسش؛ هرگز برچسبِ رشته («جبر بلد نیستی»).") + (sh ? " با «شما» (همان ضمیرِ گفت‌وگو)." : "");
  }
  PRE.block = function (s, msg) {
    var m = String(msg || ""); if (/^\s*\[/.test(m)) return "";
    var sc = PRE.scope(s);
    /* دورِ ۲۷ (C27-7): گفت‌وگویی که تکهٔ پس از بستنِ مسئلهٔ بستهٔ خودش را منتظر دارد ⇒ همان راهِ «تکهٔ منتظر» (پاسخ‌هایش به آن تکه خوانده شود) */
    try { var lc0 = closedChat(s, sc), Rc0 = lc0 && store(lc0); if (Rc0 && (Rc0.X.sys || []).some(function (e) { return e.late && e.state === "wait"; })) sc = null; } catch (e) { }
    if (!sc) {
      /* دورِ ۲۵ (A25-22): تکهٔ پس از بستن که منتظرِ برگه است — همان خط‌های حلقه، برای مسئلهٔ بسته */
      var lt = null, LT = []; try { lt = sysScope(s); var Rl = lt && store(lt); if (Rl) LT = sysLines(s, lt, Rl.X, m, false, function (e) { return !!e.late; }); } catch (e) { LT = []; }
      var lateB = LT.length ? ["# تکهٔ منتظرِ ابزار — مسئلهٔ «" + noq(clip(scTitle(lt), 60)) + "» بسته است و بسته می‌ماند"].concat(LT).join("\n") : "";
      var ls = PRE.ability(m) ? lastScope(s) : null, RL = ls && store(ls); if (!RL) return lateB;
      return (lateB ? lateB + "\n" : "") + ["# پیش‌نیاز (کمبودِ پیش‌نیاز ≠ گرهٔ ذهنی ≠ کم‌هوشی) — مسئلهٔ «" + noq(clip(scTitle(ls), 60)) + "» بسته است", abilityLine(s, m, openOf(RL.X), RL.X.st.filter(function (e) { return e && e.state === "learned"; }))].join("\n");
    }
    var R = store(sc), X = R ? R.X : { st: [] }, L = ["# پیش‌نیاز (کمبودِ پیش‌نیاز ≠ گرهٔ ذهنی ≠ کم‌هوشی)", RULE];
    var nt = X.note, um = lastUser(s); if (nt && (nt.lines || []).length && nt.key !== mid(um) && !nt.shown) { L.push(CTX + "نتیجهٔ گزارشِ پیش‌نیازِ نوبتِ پیش: " + nt.lines.map(noq).join("؛ ") + "."); }
    var lr = X.st.filter(function (e) { return e && e.state === "learned"; }), O = openOf(X);
    if (lr.length) L.push(CTX + "پیش‌نیازهایی که در همین مسئله آموخت (پیشرفت): " + lr.map(function (e) { return "«" + noq(clip(e.concept, 50)) + "»"; }).join("، ") + ".");
    if (PRE.ability(m)) L.push(abilityLine(s, m, O, lr));
    var busy = false;
    if (O.length) { busy = true; try { if (ansNJ30(s, sc, X, um)) R.put(); } catch (e30) { } L = L.concat(stackLines(sc, X)); L.push(directive(sc, X)); var tp = O[O.length - 1], k0 = mid(um); if (tp.state === "diag" && k0 && tp.dirKey !== k0) { tp.dirKey = k0; try { R.put(); } catch (e) { } } }
    else { var tq = turnQ(sc); if (tq && tq.st === "back") busy = true; if (tq && tq.st === "back") L.push("- **پرسشِ این نوبت همین است:** (برگشت از پیش‌نیاز) اگر پیامش همین گام را برداشت، همان را دنبال کن؛ وگرنه: «" + noq(tq.q) + "» — «گامِ بعدیِ تو چیست» یا «کلِ مسئله» را این نوبت نپرس."); }
    try { L = L.concat(sysLines(s, sc, X, m, busy)); } catch (e) { }   // دورِ ۲۳ (Q6): گام‌های منتظرِ برگه و نوبتِ از سر گرفتن
    return L.join("\n");
  };
  AS.promptHooks = AS.promptHooks || [];
  AS.promptHooks.push(function (s, msg) { try { return PRE.block(s, msg); } catch (e) { return ""; } });
  /* یک پرسشِ نوبت در کلِ پرامپت: وقتی پشته باز است، هر «پرسشِ این نوبت» ِ بلوک‌های دیگر زمینه می‌شود (همان الگوی R7 ِ a27) */
  AS.promptFilters = AS.promptFilters || [];
  AS.promptFilters.push(function (outs, s, msg) {
    var mine = (outs || []).filter(function (x) { return /^# پیش‌نیاز \(/.test(String(x || "")) && /\*\*پرسشِ این نوبت همین است:\*\*/.test(String(x || "")); })[0];
    if (!mine) return outs;
    /* دورِ ۲۷ (B27·D17 — tB1 p11): پرسشِ نوبتِ این بلوک گاهی از حلقهٔ قلمرو است (sysLines: از سر گرفتنِ گامِ منتظرِ ابزار، یا «همان است؟») — برچسبِ بلوک‌های دیگر
       نامِ همان پرسش را می‌برد، نه «پیش‌نیاز» ای که باز نیست */
    var tqL = String(mine).split("\n").filter(function (l) { return /\*\*پرسشِ این نوبت همین است:\*\*/.test(l); })[0] || "", OWN = /گامِ منتظرِ ابزار/.test(tqL) ? "گامِ منتظرِ ابزار" : "پیش‌نیاز";
    var Z = "- زمینه (نه پرسشِ دوم؛ پرسشِ این نوبت همان «" + OWN + "» است): ";
    return outs.map(function (x) {
      if (x === mine) return x;
      return String(x || "").split("\n").map(function (l) {
        l = l.replace(/ · پیشنهادِ این نوبت: «[^»]*»\.?/, "");
        if (/\*\*پرسشِ این نوبت همین است:?\*\*/.test(l)) return Z + l.replace(/^-\s*/, "").replace(/\*\*پرسشِ این نوبت همین است:?\*\*\s*/, "");
        if (/^- در این نوبت فقط \*\*یک\*\* پرسش/.test(l)) return Z + l.replace(/^- در این نوبت فقط \*\*یک\*\* پرسش/, "پرسشِ صفحه برای پس از " + (OWN === "پیش‌نیاز" ? "پیش‌نیاز" : "آن"));
        if (/پرسشِ (?:پیشنهادیِ )?این نوبت|پرسشِ نوبت(?:ِ صفحه)?:/.test(l) && !/^- زمینه/.test(l) && !/^#/.test(l)) return Z + l.replace(/^-\s*/, "");
        return l;
      }).join("\n");
    });
  });
  /* نتیجهٔ گزارش یک بار دیده می‌شود؛ نوبتِ «برگشت» یک بار مصرف می‌شود */
  AS.afterTurnHooks = AS.afterTurnHooks || [];
  AS.afterTurnHooks.push(function (s) {
    try { var sc = PRE.scope(s), R = sc && store(sc), k = mid(lastUser(s)); if (!R) return; var d = false;
      if (R.X.note && R.X.note.key !== k && !R.X.note.shown) { R.X.note.shown = true; d = true; }
      if (R.X.ret && !R.X.ret.used && R.X.ret.key !== k) { R.X.ret.used = true; d = true; }
      if (d) R.put(); } catch (e) { }
  });
  /* دورِ ۲۳ (A23-23): پرسشِ تشخیصی «پرسیده شد» فقط وقتی پاسخِ همین نوبت آن را پرسید یا رهنمودِ همین نوبت برای همان بود */
  AS.afterTurnHooks.push(function (s, o) {
    try { var sc = PRE.scope(s), R = sc && store(sc); if (!R) return; var k = mid(lastUser(s)), rp = String((o && o.reply) || ""), d = false;
      openOf(R.X).forEach(function (e) { if (e.state !== "diag" || e.asked) return; if ((e.dirKey && e.dirKey === k) || (e.q && rp && quoteIn(e.q, rp))) { e.asked = nowIso(); d = true; } });
      if (d) R.put(); } catch (e) { }
  });
  /* دورِ ۲۴ (R6، C24-16 aC1 p5، pC3 p10): برگشتِ طبیعی («برگردیم به سؤالِ خودت: ۲۴ تا تیله و ۴ تا جعبهٔ هم‌اندازه …»، «برگردیم به فیثاغورس، همان‌جا که برای
     پیدا کردنِ ارتفاعِ زمین …») همان جای منتظر است — واژه‌های معنادار و عددهای همان گام/پیش‌نیاز در پاسخ آمده‌اند؛ قالبِ سنگینِ صفحه (به‌ویژه برای کودک) لازم نیست.
     معیار از خودِ گام: دست‌کم نیمی از واژه‌ها/عددهای معنادارش، یا سه تا از آن‌ها. */
  var BSTOP24 = " برای از به با در را رو که این آن اون یک یه هم تا یا و کردن کردنِ شدن داری دارد است ";
  function tk24(x) { return String(x || "").replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); }).replace(/[ً-ٰٟ]/g, "").replace(/‌/g, " ").replace(/ٔ/g, "").split(/[^0-9a-zA-Zآ-ی]+/).filter(function (w) { return (w.length >= 3 || /^[0-9]+$/.test(w)) && BSTOP24.indexOf(" " + w + " ") < 0; }); }
  function backTo24(pl, rp) { if (!pl) return false; var W = tk24(pl.step).concat(pl.to === "pre" && pl.par ? tk24(pl.par.step) : []), R = tk24(rp); if (!W.length) return false;
    var hit = W.filter(function (w, i) { return W.indexOf(w) === i && R.some(function (v) { return v === w || (Math.min(v.length, w.length) >= 3 && !/^[0-9]+$/.test(w) && (v.indexOf(w) === 0 || w.indexOf(v) === 0)); }); }).length, n = W.filter(function (w, i) { return W.indexOf(w) === i; }).length;
    return hit * 2 >= n || hit >= 3; }
  PRE.backTo24 = backTo24;
  /* وارسیِ پیش از نمایش: تسلطِ «آری» ⇒ پاسخ باید به جای منتظر برگردد و آن را بازگو کند (نه بازنگری یا گامِ تازه) */
  if (typeof AS.replyCheck === "function" && !AS.replyCheck._r22pre) {
    var rawRC22 = AS.replyCheck;
    AS.replyCheck = function (o, opts) {
      var w = rawRC22.apply(this, arguments);
      try {
        var s = AS._turnSession, um = lastUser(s), acts = (o && Array.isArray(o.actions)) ? o.actions : [], sc = s && PRE.scope(s), R = sc && store(sc); if (!um || !R) return w;
        var add = [];
        /* دورِ ۲۳ (Q2): بازگوییِ اجباری نه وقتی (۱) همین پیام گام را برداشت (نتیجه/طرح — B·D10)، (۲) همین نوبت پیش‌نیازِ تازه‌ای تشخیص داد و تنها پرسش
           همان پرسشِ تشخیصیِ آن است (D23-13، بانکِ R23 #43)، یا (۳) پیش‌نیازی که تسلطش گزارش شد هنوز فرزندِ باز دارد — پاسخ باید سراغِ فرزند برود (A23-23) */
        var newPre = acts.some(function (x) { return x && x.do === "coach_state" && [].concat(x.prereq || []).some(function (p0) { return p0 && typeof p0 === "object" && txt(p0.concept).length >= 3 && quoteIn(txt(p0.quote), um.text); }); });
        acts.forEach(function (x) { if (!x || x.do !== "coach_state") return; if (newPre) return; var tk = tookStep(x); [].concat(x.prereq_res || []).forEach(function (rs) {
          if (!rs || rs.mastery !== "yes" || !quoteIn(txt(rs.quote), um.text)) return; var e = rs.id ? byId(R.X, rs.id) : topOf(R.X); if (!e || !OPEN[e.state] || openKids(R.X, e).length) return;
          var pl = placeOf(sc, R.X, e), rp = String(o.reply || "");
          if (tk && (pl.to === "main" || (pl.par && pl.par.mastPending))) return;   // گامِ همان جای منتظر را خودش برداشت (نه تمرینِ پیش‌نیاز برای پدری که هنوز باز است)
          if (!quoteIn(pl.step, rp) && !(nk(pl.step).length >= 4 && nk(rp).indexOf(nk(pl.step).slice(0, Math.min(12, nk(pl.step).length))) >= 0) && !backTo24(pl, rp)) add.push("«" + clip(e.concept, 40) + "» آموخته شد — دقیقاً به جای منتظر برگرد و آن را بازگو کن: " + restate(sc, R.X, e));
        }); });
        if (!add.length) return w;
        if (w) return w.replace(/\. همان پاسخ را/, "؛ " + add.join("؛ ") + ". همان پاسخ را");
        return "[سامانه — وارسیِ صفحه پیش از نشان دادنِ پاسخ؛ یک بار بازنویسی کن: " + add.join("؛ ") + ". همان پاسخ را با همان actions دوباره بده و فقط متنِ reply را درست کن.]";
      } catch (e) { return w; }
    };
    Object.keys(rawRC22).forEach(function (k) { AS.replyCheck[k] = rawRC22[k]; });
    AS.replyCheck._r22pre = true;
  }
  /* «خنگم / ریاضیم ضعیفه» با گیرِ شناخته ⇒ صفحه خودش با نامِ کمبود پاسخ می‌دهد (نه دلداری) */
  AS.afterTurnHooks.push(function (s) {
    try {
      var um = lastUser(s); if (!um || !PRE.ability(um.text)) return; var sc = PRE.scope(s) || lastScope(s), R = sc && store(sc); if (!R) return;
      var O = openOf(R.X), lr = R.X.st.filter(function (e) { return e && e.state === "learned"; }), gap = O.length ? O[O.length - 1] : lr.length ? lr[lr.length - 1] : null; if (!gap) return;
      /* دورِ ۳۰ (surface، B26·D12 bp3 s19 «اینکه اسم قضیه رو همون اول گفتی خیلی کمک کرد؛ قبلش فکر می‌کردم شاید خنگم»): سطر آخرین پیش‌نیاز («مساحتِ مثلث») را نام می‌برد،
         نه همان که خودش گفت. پیش‌نیازی که **جملهٔ همان برچسبِ خودش** نامش را می‌برد (واژه‌ای از نامِ مفهوم، ≥ ۳ حرف) مقدم است؛ وگرنه همان قاعدهٔ پیشین. */
      try { var sent30 = (String(um.text || "").split(/[.!؟?\n]+/).filter(function (x) { return PRE.ability(x); })[0] || ""), sw30 = zk(sent30);
        var nm30 = O.concat(lr).filter(function (e) { return e && e.concept && String(e.concept).split(/[\s‌=()،,]+/).map(function (w) { return zk(w).trim(); }).some(function (w) { return w.length >= 3 && sw30.indexOf(" " + w + " ") >= 0; }); });
        if (nm30.length) gap = nm30[nm30.length - 1]; } catch (e30) { }
      var k = "ab|" + mid(um); if ((s.msgs || []).some(function (m) { return m && m.role === "sys" && m.k22 === k; })) return;
      var sh = shoma(s);
      s.msgs.push({ role: "sys", at: nowIso(), k22: k, text: "🧩 این کم‌هوشی نیست: گیر از نبودنِ «" + clip(gap.concept, 60) + "» در گامِ «" + clip(gap.step, 60) + "» بود — کمبودِ یک پیش‌نیازِ مشخص، نه " + (sh ? "استعدادِ شما" : "توانِ تو") + (gap.state === "learned" ? (sh ? "؛ که همین‌جا آموختید (پیشرفت)." : "؛ که همین‌جا آموختی (پیشرفت).") : "؛ که همین حالا با هم یادش می‌گیریم.") });
      S.put(s); try { AS.paint(); } catch (e) { }
    } catch (e) { }
  });

  /* =================== P2 — «🧭 نقشهٔ مسیرِ مسئله» =================== */
  var MAIN_K = { sysresume: 1, stmt: 1, u: 1, udraft: 1, restate: 1, plan: 1, step: 1, out: 1, ans: 1, verdict: 1, state: 1, back: 1, cplan: 1, cplandone: 1, checkin: 1, incub: 1, incubback: 1, woke: 1, claim: 1, newprobs: 1, deadline: 1, act: 1,
    /* دورِ ۲۳ (Q3، a45): کارِ سنجیدهٔ گفت‌وگو روی خطِ اصلی — کل، مجهول، داده، شرط، طرح (هر گامش یک نقطه، به ترتیبِ خودش)، گزارشِ گام، نتیجه، پاسخِ بازنگری */
    cwhole: 1, cunk: 1, ccond: 1, cdata: 1, cplan23: 1, cstep: 1, cres: 1, clb: 1,
    /* دورِ ۲۴ (R8، §۲۱): «کارِ پیشینِ تو» با حکمِ هر گام یک نقطه روی خطِ اصلی (گام‌های طرح فقط از نشانه‌گذاریِ خودش — a45 planPieces؛ بُرش در ویرگول هرگز) */
    cprior: 1 };
  /* رویدادِ گفت‌وگویی که همان رکوردِ صفحه را دارد دوبار روی خط نمی‌آید (بانکِ R23 #84): فرمِ فهمِ ثبت‌شده ⇐ کل/مجهول/داده/شرط؛ طرحِ صفحه ⇐ طرحِ گفت‌وگو */
  var CHAT_COVER = { cwhole: "u", cunk: "u", ccond: "u", cdata: "u", cplan23: "plan" };
  var DET_K = { aux: "aux", guess: "guess", gold: "guess", pre: "pre", prediag: "pre", preok: "pre", syswait: "sys", sysback: "sys", sysno: "sys", sysother: "sys", sysmis: "sys", sysask: "sys", sysundo: "sys" };   // دورِ ۲۳ (Q6): انتظارِ برگه هم انحرافِ نقطه‌چین است
  var BACK_K = { retract: 1, copyans: 1, stepold: 1, uold: 1, planold: 1, accept: 1 };   // دورِ ۳۱ (prior، C31-34): پذیرشِ پیشنهادِ صفحه هم‌خانوادهٔ اصلاح است — نقطهٔ برگشت، نه گامِ خطِ اصلی
  var SKIP_K = { mind: 1, chatwork: 1, copyask: 1, fcast: 1, practice: 1 };
  var DET_FA = { pre: "پیش‌نیاز", aux: "مسئلهٔ کمکی", guess: "آزمودنِ حدس", sys: "منتظرِ ابزار" };
  var PH_FA = { u: "فهمِ مسئله", p: "طرحِ نقشه", c: "اجرای طرح", b: "بازنگری", done: "تمام شد" };
  var GUESS_DONE = /رد شد|تأیید شد|پیامدی تأیید شد|داوریِ خودت|درست بود|نادرست بود/;
  function routeId(id) { var x = id && S.get(id); if (x && x.type === "achat") return { sess: id }; if (A.liveRec && A.liveRec(id)) return { pid: id }; var r0 = S.get("eprob_" + id); return r0 && r0.p ? { pid: id } : null; }
  function stores(rid) {
    if (rid.pid) { var R = store({ pid: rid.pid }); return R ? [R.X] : []; }
    var se = S.get(rid.sess), P = (se && se.coach && se.coach.pre22) || {}; return Object.keys(P).map(function (k) { return P[k]; });
  }
  /* قرنطینه (دورِ ۲۳، Q3 — REMOVAL_CANDIDATES): مقصدِ دورِ ۲۲ — مسئلهٔ گفت‌وگو «خواستهٔ مسئلهٔ گفت‌وگو» یا هر جملهٔ پرسشیِ پیامش (B·D2 «ولی خب ۵ منهای ۳ چرا نمیشه»)؛
     جانشین: A.STORY.dest (مجهولِ سنجیده ⇐ جملهٔ پرسشیِ صورت ⇐ مجهولِ به حرفِ خودش فقط اگر به صورت می‌خورد) */
  function destOfR22(rid) {
    if (rid.pid) { var pg = S.get("eprog_" + rid.pid), so = (pg && pg.solve) || {}, u = (so.u && so.u[1]) || (so.live && so.live.uDraft) || {}; if (txt(u.u)) return clip(u.u, 80); var r = A.liveRec && A.liveRec(rid.pid); return r ? "خواستهٔ «" + clip(r.p.title, 60) + "»" : "خواستهٔ مسئله"; }
    var se = S.get(rid.sess), C = (se && se.coach) || {}; return C.unkBy && C.pk && C.unkBy[C.pk] ? clip(C.unkBy[C.pk], 80) : "خواستهٔ مسئلهٔ گفت‌وگو";
  }
  function destOf(rid) { try { if (A.STORY && A.STORY.dest) return A.STORY.dest(rid); } catch (e) { } return destOfR22(rid); }
  /* «چقدر مانده» فقط از طرحِ خودش (گام‌های اعلام‌شده در برابرِ گام‌های انجام‌شده) — بی طرح «نامعلوم»، هرگز درصدِ ساختگی */
  function planLeft(rid) {
    /* دورِ ۲۳ (Q3، C23-11/D23-21، بانکِ R23 #65): بی طرحِ صفحه، طرحِ سنجیدهٔ گفت‌وگو (A.STORY.plan) — «طرح هنوز نیست» فقط وقتی هیچ‌جا طرحی نیست */
    var cp = null; try { cp = A.STORY && A.STORY.plan ? A.STORY.plan(rid) : null; } catch (e) { cp = null; }
    if (cp && cp.src === "chat") return { n: cp.pieces.length, done: cp.done, chat: true, cur: cp.cur };
    if (!rid.pid) { var prS = null; try { prS = A.STORY && A.STORY.priorFor ? A.STORY.priorFor(S.get(rid.sess), "") : null; } catch (e) { prS = null; }
      if (prS && prS.steps && prS.steps.length) { var rsS = prS.resume ? prS.steps[prS.resume - 1] : null; return { n: prS.steps.length, done: prS.steps.filter(function (x) { return x.verdict === "ok" && !x.stale && !((x.depStale || []).length); }).length, prior: true, cur: rsS ? rsS.step || rsS.quote : "" }; }
      return null; } var pg = S.get("eprog_" + rid.pid), L = (pg && pg.solve && pg.solve.live) || {};
    /* دورِ ۲۵ (P1، C25-16): بی طرح، ولی با دفترِ «کارِ پیشین» ⇒ «مانده» از همان گام‌ها (گام‌های درست رفته‌اند)، نه «طرح هنوز نیست» */
    if (!(L.plan && txt(L.plan.t))) { var pr25 = null; try { pr25 = A.STORY && A.STORY.priorFor ? A.STORY.priorFor(null, rid.pid) : null; } catch (e) { pr25 = null; }
      if (pr25 && pr25.steps && pr25.steps.length) { var rs25 = pr25.resume ? pr25.steps[pr25.resume - 1] : null; return { n: pr25.steps.length, done: pr25.steps.filter(function (x) { return x.verdict === "ok" && !x.stale && !((x.depStale || []).length); }).length, prior: true, cur: rs25 ? rs25.step || rs25.quote : "" }; }
      return { none: true }; }
    var pcs = String(L.plan.t).split(/\n|؛|،?\s(?:سپس|بعد|بعدش|آنگاه|آن‌گاه|و\s*بعد|و\s*سپس)\s|[.]\s|،\s*(?=(?:بعد|سپس|آخر|در\s*آخر))/).map(txt).filter(function (x) { return x.length >= 3; });
    var done = (L.steps || []).filter(function (st) { return st && st.out && !st.out.auto && st.out.done === "yes"; }).length;
    return { n: pcs.length, done: done };
  }
  /* دورِ ۲۴ (R3، B24·D16): سرسطرِ اصلاح در پرونده «تازه» (اصلاح شد ⇐ «پیشین») است — تکهٔ پیشین پس از «⇐»؛ شکلِ پیشینِ «پیشین» ⇐ «تازه» هم خوانده می‌شود */
  function fragOf(e) { var l0 = (e.lines || [])[0] || "", m2 = /\(اصلاح شد ⇐ «([^»]{2,})»\)/.exec(l0); if (m2) return m2[1]; var m = /«([^»]{2,})»\s*⇐/.exec(l0); return m ? m[1] : ""; }
  A.ROUTE = A.ROUTE || {};
  /* دورِ ۲۳ (Q3، B·D2/D23-20): پیش‌نیازهای یک رویداد از دفترِ همان دامنه — رویدادِ سشن (e.sess) از پشته‌های همان سشن (pk ِ همان لحظه)، رویدادِ مسئله از پشتهٔ مسئله؛
     پیش‌تر فقط پشتهٔ مسئلهٔ زنده خوانده می‌شد و پس از chat_solved عمقِ تو‌در‌تو، مفهوم و برگشت‌ها گم می‌شد */
  function entOf(rid, XS, e, eid) {
    var hitOf = function (X) { return ((X && X.st) || []).filter(function (x) { return x && x.id === eid; }); }, cand = [];
    if (e.sess) { var se = S.get(e.sess), P = (se && se.coach && se.coach.pre22) || {}, pk0 = A.STORY && A.STORY.pkAt ? A.STORY.pkAt(se, e.at) : "";
      /* دورِ ۲۶ (Q10، C26-34 pC3 🧭 — سهمِ classify): پشتهٔ گفت‌وگویی که با زنده شدنِ مسئله «منتقل» شد (movedTo) نسخهٔ کهنه است — وضعِ هر پیش‌نیاز (آموخته/باز) در پشتهٔ خودِ
         مسئلهٔ زنده پیش می‌رود. خواندنِ نسخهٔ کهنه پیش‌نیازِ آموخته را برای همیشه «باز» نشان می‌داد («اکنون: پیش‌نیازِ … · ۱ پیش‌نیازِ باز تا برگشت به خط»). */
      var liveY26 = function (Y) { return Y && !Y.movedTo ? Y : null; };
      if (pk0 && liveY26(P[pk0])) cand = hitOf(P[pk0]); if (!cand.length) Object.keys(P).forEach(function (k) { if (liveY26(P[k])) cand = cand.concat(hitOf(P[k])); }); }
    if (!cand.length) XS.forEach(function (X) { cand = cand.concat(hitOf(X)); });
    if (cand.length > 1) { var t = String(e.title || ""), c2 = cand.filter(function (x) { return t.indexOf(clip(x.concept, 60)) >= 0; }); if (c2.length) cand = c2; }
    return cand[0] || null;
  }
  /* دورِ ۲۶ (Q10، C26-34): رویدادِ پیش‌نیازِ دورانِ گفت‌وگو (e.sess) و رویدادِ بعدیِ همان پیش‌نیاز در مسئلهٔ زنده یک انحراف‌اند، نه دو — وقتی پشتهٔ همان سشن به همین مسئله منتقل شده، کلیدِ انحراف سشن ندارد */
  function movedSess26(rid, e) { try { if (!rid.pid || !e.sess) return false; var se = S.get(e.sess), P = (se && se.coach && se.coach.pre22) || {}, pk0 = A.STORY && A.STORY.pkAt ? A.STORY.pkAt(se, e.at) : ""; var Y = pk0 && P[pk0]; if (Y) return Y.movedTo === rid.pid; return Object.keys(P).some(function (k) { return P[k] && P[k].movedTo === rid.pid; }); } catch (x) { return false; } }
  A.ROUTE.model = function (id) {
    var rid = routeId(id); if (!rid) return null;
    var D = rid.pid ? (A.dossier ? A.dossier(rid.pid) : null) : (A.dossierSess ? A.dossierSess(rid.sess) : null); if (!D) return null;
    var XS = stores(rid), E = {}, SW = {}; XS.forEach(function (X) { (X.st || []).forEach(function (e) { E[e.id] = e; }); (X.sys || []).forEach(function (e) { SW[e.id] = e; }); });
    var se0 = rid.sess ? S.get(rid.sess) : null, C0 = (se0 && se0.coach) || {}, pkNow = String(C0.pk || ""), ST = A.STORY || {};
    /* دورِ ۲۳ (Q3، A23-32، بانکِ R23 #67/#89): نقشهٔ مسئلهٔ گفت‌وگو فقط رویدادهای همان مسئله (پنجرهٔ pk ِ کنونی) را دارد */
    var win = rid.sess && ST.pkWindow && pkNow && (C0.pkLog || []).length ? ST.pkWindow(se0, pkNow) : null;
    var originTx = rid.sess ? (ST.stmtOfSess ? ST.stmtOfSess(se0) : "") || D.statement : D.statement;
    var pgL = rid.pid ? S.get("eprog_" + rid.pid) : null, soL = (pgL && pgL.solve) || {}, LL = soL.live || {}, cover = { u: !!(soL.u && soL.u[1] && soL.u[1].done && soL.u[1].from !== "chat"), plan: !!(LL.plan && LL.plan.at) };   // فرمی که خودِ گفت‌وگو بست (chat_solved) تکرارِ رویدادهای گفت‌وگو نیست
    var pts = [], dets = [], backs = [], lastMain = -1, preDet = {}, originEv = null;
    function addPt(p) { p.i = pts.length; pts.push(p); return p; }
    var seen25 = {};
    (D.events || []).forEach(function (e) {
      if (SKIP_K[e.k] || /^prc:/.test(String(e.kind || ""))) return;
      if (win && e.k !== "stmt" && e.at && (String(e.at) < String(win.from) || String(e.at) >= String(win.to))) return;
      if (CHAT_COVER[e.k] && cover[CHAT_COVER[e.k]]) return;
      if (e.k === "stmt") { originEv = { lines: (e.lines || []).slice(0, 4), hist: (e.hist || []).length }; return; }   // مبدأ خودش گره است؛ نقطهٔ دوم نمی‌گیرد
      /* دورِ ۲۵ (P7، B24·D18 aB4/aB2 «نتیجه (از گفت‌وگو)» ×۳، A23-8 نقطه‌های هم‌نام؛ بانکِ R25 #226/#238): ریشه — هر رویدادِ گفت‌وگو فقط نامِ نوعش را برچسب داشت،
         پس سه نتیجهٔ جدا «سه بار همان» خوانده می‌شد و همان حرف که دو بار ثبت شده بود دو نقطه می‌گرفت. حالا: همان نوع با همان متن ⇒ یک نقطه؛ و برچسبِ هر نقطه
         محتوای خودش را دارد («نتیجه: مساحت شد ۴۰»). دو نتیجهٔ واقعاً جدا دو نقطه می‌مانند. */
      var chatK25 = /^c(?:res|lb|data|unk|cond|whole|step|tried)$/.test(String(e.k || "")), l025 = String((e.lines || [])[0] || "");
      if ((chatK25 || e.k === "guess") && l025) { var k25 = e.k + "|" + nk(l025); if (seen25[k25]) return; seen25[k25] = 1; }
      var base = { k: e.k, at: e.at || "", title: e.title, lines: (e.lines || []).slice(0, 6), out: e.out || "", from: e.from || "" };
      if (chatK25 && l025) base.short = String(e.title || "").replace(/\s*\(از گفت‌وگو\)\s*$/, "") + ": " + clip(l025, 60);
      var isBack = BACK_K[e.k] || (e.withdrawn && MAIN_K[e.k]);
      var dk = DET_K[e.k];
      var mainLike = false;
      if (dk === "guess" && !GUESS_DONE.test(e.out || "")) { base.title = (e.title || "حدس") + " · آزموده نشده"; dk = null; mainLike = true; }   // حدسِ نیازموده حلقهٔ انحراف با نتیجه نیست (بانکِ R22 #55)
      if (dk === "sys") {
        var sw = PRE.sysEvId(e.id), swE = sw ? SW[sw.eid] : null, skey = "sys:" + (sw ? sw.eid : e.id), sd = preDet[skey];
        if (!sd) { sd = { key: skey, kind: "sys", fa: DET_FA.sys, from: lastMain, fromDet: -1, pts: [], rejoin: null, depth: 0, open: !!(swE && swE.state === "wait"), concept: swE ? swE.step : "", state: swE ? swE.state : "", step: swE ? swE.step : "", parent: -1, sheet: swE ? swE.number : "", wait: swE ? { sheet: swE.number, since: swE.at } : null }; dets.push(sd); preDet[skey] = sd; }
        var sp0 = addPt(Object.assign(base, { cls: "det", det: dets.indexOf(sd), depth: 0 })); sd.pts.push(sp0.i);
        if (e.k === "sysback" && !/^پس گرفته شد/.test(e.out || "")) { var srp = addPt({ k: "rejoin", at: e.at || "", title: "برگشت به گامِ منتظر: «" + clip(sd.step, 60) + "»", lines: [e.out || ""].filter(Boolean), out: "", cls: "main", depth: 0, rejoinOf: dets.indexOf(sd) }); lastMain = srp.i; sd.rejoin = srp.i; }
        return;
      }
      if (dk) {
        var pe = dk === "pre" ? PRE.evId(e.id) : null, ent = pe ? (entOf(rid, XS, e, pe.eid) || E[pe.eid]) : null, ks26 = e.sess && !movedSess26(rid, e) ? e.sess + "|" : "", key = dk === "pre" ? "pre:" + ks26 + (pe ? pe.eid : e.id) : dk + ":" + pts.length;
        var d = dk === "pre" ? preDet[key] : null;
        if (!d) {
          var parD = ent && ent.parent ? preDet["pre:" + ks26 + ent.parent] : null;
          d = { key: key, kind: dk, fa: DET_FA[dk], from: parD && parD.pts.length ? parD.pts[parD.pts.length - 1] : lastMain, fromDet: parD ? dets.indexOf(parD) : -1, pts: [], rejoin: null, depth: ent ? ent.depth || 0 : 0, open: dk === "pre" ? !!(ent && OPEN[ent.state]) : false, concept: ent ? ent.concept : "", state: ent ? ent.state : "", step: ent ? ent.step : "", quote: ent ? ent.quote || "" : "", parent: parD ? dets.indexOf(parD) : -1, guess: dk === "guess" ? String((e.lines || [])[0] || "") : "" };
          dets.push(d); if (dk === "pre") preDet[key] = d;
        }
        var p = addPt(Object.assign(base, { cls: "det", det: dets.indexOf(d), depth: d.depth })); d.pts.push(p.i);
        /* بستنِ پیش‌نیاز (آموخته/بود) ⇒ برگشت دقیقاً به جای منتظر: نقطهٔ «برگشت» روی خطِ اصلی یا ستونِ پیش‌نیازِ پدر (بانکِ R22 #43/#44) */
        if (dk === "pre" && ent && (e.k === "preok" || (e.k === "prediag" && ent.state === "had"))) {
          var par = d.parent >= 0 ? dets[d.parent] : null;
          var rp = addPt({ k: "rejoin", at: e.at || "", title: par ? "برگشت به پیش‌نیازِ «" + clip(par.concept, 50) + "»" : "برگشت به جای منتظر: «" + clip(d.step, 60) + "»", lines: [e.out || ""].filter(Boolean), out: "", cls: par ? "det" : "main", det: par ? dets.indexOf(par) : undefined, depth: par ? par.depth : 0, rejoinOf: dets.indexOf(d) });
          if (par) par.pts.push(rp.i); else lastMain = rp.i;
          d.rejoin = rp.i;
        }
        return;
      }
      if (!MAIN_K[e.k] && !isBack && !mainLike) return;
      /* طرحِ گفت‌وگو ⇒ هر گامش یک نقطه روی خط، به ترتیبِ خودش (بانکِ R23 #58) */
      if (e.k === "cplan23") { var pcs = (e.lines || []).slice(1).filter(function (l) { return /^گامِ /.test(l); }).map(function (l) { return l.replace(/^گامِ [۰-۹0-9]+:\s*/, ""); });
        if (pcs.length > 1) { pcs.forEach(function (pc, j) { var q0 = addPt({ k: "cplan23", at: e.at || "", title: "گامِ " + fa(j + 1) + " ِ طرح: " + pc, short: pc, lines: j ? [] : [(e.lines || [])[0] || ""], out: "", from: "از گفت‌وگو", cls: "main" });
          dets.forEach(function (dd) { if (dd.rejoin == null && !dd.open && dd.kind !== "pre" && dd.kind !== "sys") dd.rejoin = q0.i; }); lastMain = q0.i; }); return; } }
      /* دورِ ۲۵ (P1، C25-16): کارِ پیشین ⇒ هر گامش یک نقطه روی خطِ اصلی با حکمِ خودش (گامِ درست گذشته، گامِ ازسرگیری نشان‌دار) — نه فقط یک نقطهٔ کناری */
      if (e.k === "cprior" && !isBack) { var sl25 = (e.lines || []).filter(function (l) { return /^گامِ [۰-۹0-9]+ · /.test(l); });
        if (sl25.length > 1 && /^کارِ پیشینِ تو:/.test((e.lines || [])[0] || "")) { sl25.forEach(function (l, j) { var q5 = addPt({ k: "cprior", at: e.at || "", title: "کارِ پیشین — " + clip(l, 110), short: l, lines: j ? [l] : [(e.lines || [])[0] || "", l], out: "", from: "از گفت‌وگو", cls: "main", verdict: /✓ درست/.test(l) ? "ok" : /✗/.test(l) ? "wrong" : /⚠️/.test(l) ? "incomplete" : "unchecked" });
          dets.forEach(function (dd) { if (dd.rejoin == null && !dd.open && dd.kind !== "pre" && dd.kind !== "sys") dd.rejoin = q5.i; }); lastMain = q5.i; }); return; } }
      var q = addPt(Object.assign(base, { cls: isBack ? "back" : (e.k === "stmt" ? "origin" : "main") }));
      if (isBack) {
        var fr = fragOf(e), t = -1;
        if (fr) for (var j = q.i - 1; j >= 0; j--) { var pj = pts[j]; if (pj.cls !== "back" && nk((pj.lines || []).join(" ") + " " + pj.title).indexOf(nk(fr)) >= 0) { t = j; break; } }
        if (t < 0 && fr && (nk(D.statement).indexOf(nk(fr)) >= 0 || nk(originTx).indexOf(nk(fr)) >= 0 || (originEv && nk((originEv.lines || []).join(" ")).indexOf(nk(fr)) >= 0))) t = -1.5;   // اصلاحِ صورت ⇒ پرش به مبدأ
        if (t === -1) for (var j2 = q.i - 1; j2 >= 0; j2--) if (pts[j2].cls === "main" || pts[j2].cls === "origin") { t = j2; break; }
        if (t === -1.5) t = -1; else if (t < 0) t = null;
        if (t != null) backs.push({ from: q.i, to: t, why: fr ? "«" + clip(fr, 40) + "» اصلاح شد" : q.title });
        return;
      }
      /* انحرافِ بسته‌ای که هنوز به خط برنگشته (کمکی، حدسِ آزموده) در نخستین نقطهٔ اصلیِ پس از خودش برمی‌گردد */
      dets.forEach(function (d) { if (d.rejoin == null && !d.open && d.kind !== "pre" && d.kind !== "sys") d.rejoin = q.i; });
      lastMain = q.i;
    });
    /* مسئلهٔ گفت‌وگویی که همین pk اش مسئلهٔ زنده شد و حل شد ⇒ مقصد رسیده (نه «اکنون: فهمِ مسئله» ِ کهنه — D23-21) */
    var livedP = rid.sess && ST.livedPk ? ST.livedPk(se0, pkNow) : "", livedPh = livedP && A.livePhase ? A.livePhase(livedP) : "";
    var solvedNow = /^حل شد/.test(D.state || "") || D.phase === "done" || livedPh === "done" || livedPh === "b";
    /* دورِ ۲۶ (story Q6، C26-2 — s21، pC1–pC3: 🧭 «مقصد — حل شد ✓ · هیچ — به مقصد رسیدی» در حالی که صفحهٔ مسئله می‌گوید «در بازنگری — هنوز بسته نشده»): «حل شد» فقط از بستنِ
       خودِ صفحه (A.liveClosure). «✅ حل شد» زده شده و بازنگری هنوز ثبت نشده ⇒ نقشه «بازنگری» می‌گوید، مقصد همان خواستهٔ اوست و مانده «فقط بازنگریِ خودت». */
    var rev26 = false; try { var cp26 = rid.pid || livedP, cl26 = cp26 && A.liveClosure ? A.liveClosure(cp26) : null; rev26 = !!(cl26 && cl26.state === "review"); } catch (e) { }
    if (rev26) solvedNow = false;
    var openW = dets.filter(function (d) { return d.open && d.kind === "sys"; });
    var openD = dets.filter(function (d) { return d.open && d.kind !== "sys"; }), nowI = solvedNow ? -2 : openD.length ? openD[openD.length - 1].pts.slice(-1)[0] : lastMain;
    var st = D.stages || [], left = st.filter(function (x) { return !x.reached; }).length, cur = st.filter(function (x) { return x.now; })[0];
    var phNow = rid.pid ? D.phase : (ST.phaseSess ? ST.phaseSess(se0) : String(C0.ph || ""));
    var pl = planLeft(rid), planTx = !pl ? "" : pl.none ? "نامعلوم — طرح هنوز نیست" : pl.prior ? fa(Math.max(0, pl.n - pl.done)) + " گام از " + fa(pl.n) + " گامِ کارِ پیشینت" + (pl.cur && pl.done < pl.n ? " (ازسرگیری: «" + clip(pl.cur, 40) + "»)" : "") : fa(Math.max(0, pl.n - pl.done)) + " گام از " + fa(pl.n) + " گامِ طرحت" + (pl.chat ? " (از گفت‌وگو" + (pl.cur && pl.done < pl.n ? "؛ گامِ کنونی: «" + clip(pl.cur, 40) + "»" : "") + ")" : "");
    /* «مانده» فقط آنچه مانده — «اکنون» جای خودش را دارد و در «مانده» تکرار نمی‌شود (A23-8، D23-21) */
    /* دورِ ۲۴ (R7، C24-17): پس از نتیجه (مرحلهٔ بازنگری، یا همهٔ مرحله‌ها رسیده) «طرح هنوز نیست» دروغ است — مانده فقط بازنگری است */
    var atBack24 = !solvedNow && (rev26 || phNow === "b" || (st.length > 0 && left === 0));
    if (atBack24) planTx = "";
    /* دورِ ۲۶ (Q2، U31/B26·D2 s16، بانکِ R26 #45): نتیجه‌ای که پیش از اصلاحِ یک داده به دست آمد «حل به نتیجه رسید» ِ ساده نیست — a38 A.liveCorrStale می‌گوید */
    var cs26 = null; try { cs26 = !solvedNow && typeof A.liveCorrStale === "function" ? A.liveCorrStale({ pid: rid.pid || "", sess: (se0 && se0.id) || rid.sess || "" }) : null; } catch (e26) { cs26 = null; }
    /* دورِ ۳۱ (stage، C209 — F20): «حل به نتیجه رسید» فقط پس از وارسیِ نتیجه (به دستِ او یا صفحه: a45 ST.checked209، حکمِ «وارسی شد» ِ پرونده، یا فرمِ بازنگری).
       نتیجه‌ای که هنوز وارسی نشده ⇒ «مانده: وارسیِ نتیجه» — نه «حل به نتیجه رسید». */
    /* دورِ ۳۳ (take33، B33·D1 B s14 «نه، جوابم عوض شد: ۰.۱۹ است»): پس از پس‌گرفتنِ جواب، وارسی‌ها و بازنگریِ پیش از آن مالِ جوابِ پس‌گرفته‌اند — «فقط بازنگریِ خودت — حل به نتیجه رسید» دروغ بود.
       وارسیِ رکورد (نه واژه): زمانِ آخرین پس‌گرفتن = حکمِ «وارسی شد» که به‌خاطرِ همان کنار رفت (b.chkSup / b.superseded) یا اصلاحِ پذیرفتهٔ جواب در دفترِ اصلاح‌های همان سشن (what = ans).
       فقط رویدادها و وارسی‌های پس از آن شمرده می‌شوند. قرنطینه: Q31.TK33_CHK ⇒ راهِ پیشین. */
    var tb33 = ""; try { if (!Q31.TK33_CHK) { var mx33 = function (t) { t = String(t || ""); if (t > tb33) tb33 = t; };
        if (rid.pid) { var pg33 = A.S.get("eprog_" + rid.pid), b33 = pg33 && pg33.solve && pg33.solve.b && pg33.solve.b[1]; if (b33 && b33.verdict !== "verified") { if (b33.chkSup) mx33(b33.chkSup.at); if (b33.superseded) mx33(b33.superseded.at); } }
        var se33 = se0 || (rid.sess ? A.S.get(rid.sess) : null); (((se33 && se33.coach) || {}).retracts || []).forEach(function (x) { if (x && x.ok && x.what === "ans" && !x.undone33 && !(x.undo33)) mx33(x.at); }); } } catch (e33) { tb33 = ""; }
    var aft33 = function (e) { return !tb33 || String((e && e.at) || "") > tb33; };
    var chk209 = null; try { if (atBack24 && !cs26) { var EV209 = (D.events || []).filter(function (e) { return e && !e.withdrawn && aft33(e); }), vr209 = EV209.filter(function (e) { return e.k === "verdict"; }).pop();
      if (vr209 && !/کنار رفت/.test(String(vr209.out || "")) && /^(?:وارسی شد|اثبات شد|ناممکن \(اثبات شد\)|درست در دامنه)/.test(String((vr209.lines || [])[0] || ""))) chk209 = { by: "verdict" };
      else if (EV209.some(function (e) { return e.k === "back"; })) chk209 = { by: "back" };
      else chk209 = ST.checked209 ? ST.checked209(rid.pid ? { pid: rid.pid, since: tb33 } : { sess: (se0 && se0.id) || rid.sess, since: tb33 }) : null;
      if (!chk209 && rev26) chk209 = { by: "closed" }; } } catch (e209) { chk209 = null; }
    /* C209 (B31·D6 s20 p5 «فرضم اینه که … تموم شد دیگه!»): فرضیهٔ اکتشافیِ او مرحله را جابه‌جا نمی‌کند و نوار برچسبِ «ناتمام — اکتشافی» (B162) را نشان می‌دهد */
    var ex209 = null; try { if (!solvedNow && !atBack24 && ST.lastRes209) { var lr209 = ST.lastRes209(rid.pid ? { pid: rid.pid } : { sess: (se0 && se0.id) || rid.sess }); if (Q31.T5 && lr209 && lr209.x209 === "explore") ex209 = lr209; } } catch (e209b) { ex209 = null; }
    var remain = solvedNow ? (/کنار رفت/.test(String(D.state || "")) ? "وارسیِ نتیجه با مقدارِ اصلاح‌شده — حکمِ پیشین کنار رفت" : "هیچ — به مقصد رسیدی") : atBack24 ? [cs26 ? "نتیجه با عددِ پیشین به دست آمده بود" + (cs26.o && cs26.n ? " («" + clip(cs26.o, 24) + "» ⇐ «" + clip(cs26.n, 24) + "»)" : "") + " — با مقدارِ درست دوباره حساب شود" : chk209 ? "فقط بازنگریِ خودت — حل به نتیجه رسید" : "وارسیِ نتیجه و بازنگری — نتیجه هنوز وارسی نشده", openD.length ? fa(openD.length) + " پیش‌نیازِ باز تا برگشت به خط" : "", openW.length ? openW.map(function (d) { return "⏸ «" + clip(d.step, 40) + "» منتظرِ برگهٔ " + (d.sheet ? "#" + fa(d.sheet) : "محلی"); }).join("، ") : ""].filter(Boolean).join(" · ") : [ex209 ? "ناتمام — اکتشافی: «" + clip(String(ex209.t || "").replace(/[«»]/g, "").trim(), 50) + "» هنوز ثابت نشده" : "", planTx, st.length ? fa(left) + " مرحله از " + fa(st.length) : "", openD.length ? fa(openD.length) + " پیش‌نیازِ باز تا برگشت به خط" : "", openW.length ? openW.map(function (d) { return "⏸ «" + clip(d.step, 40) + "» منتظرِ برگهٔ " + (d.sheet ? "#" + fa(d.sheet) : "محلی"); }).join("، ") : ""].filter(Boolean).join(" · ");
    var nowFa = solvedNow ? (livedPh === "b" ? "بازنگری — حل شد" : "مقصد — حل شد") : rev26 ? "بازنگری — هنوز بسته نشده" : openD.length ? "پیش‌نیازِ «" + clip(openD[openD.length - 1].concept, 50) + "»" : (cur ? cur.fa.replace(/^[۰-۹0-9]\)\s*/, "") : PH_FA[phNow] || "");
    /* دورِ ۳۰ (story، C183 — A23-8 s10 «مقصد: هیچ چیدمانی نیست که همهٔ قوانین را با هم برآورد» پس از آنکه چیدمان پیدا و وارسی شد): وقتی نتیجهٔ وارسی‌شده‌ای خواسته را جواب
       داده و فقط بازنگری مانده، مقصد «پیدا شد: <نتیجه>» است و مرحلهٔ بعد را نام می‌برد — نه خواستهٔ آغازین چنانکه هنوز جسته شود. هم‌شکلِ منفی: پیش از وارسی (حدس، نتیجه‌ای که
       صفحه نسنجید، «شاید»، یا نتیجه‌ای که با عددِ کهنه به دست آمد — cs26) مقصد همان خواسته می‌ماند. */
    var found30 = ""; try { if (atBack24 && !cs26) { var EV30 = (D.events || []).filter(function (e) { return e && !e.withdrawn && aft33(e); });   /* دورِ ۳۳ (take33): نتیجهٔ پس‌گرفته «پیدا شد» نیست */
      var ver30 = EV30.filter(function (e) { return e.k === "verdict"; }).pop(), okV30 = ver30 && !/کنار رفت/.test(String(ver30.out || "")) && /^(?:وارسی شد|اثبات شد|ناممکن \(اثبات شد\)|درست در دامنه)/.test(String((ver30.lines || [])[0] || ""));
      var res30 = EV30.filter(function (e) { return (e.k === "ans" || e.k === "cres") && txt(String((e.lines || [])[0] || "")); }).pop();
      if (okV30 && res30) found30 = "پیدا شد: «" + clip(String(res30.lines[0]), 70) + "» — گامِ بعد: بازنگری"; } } catch (e30) { found30 = ""; }
    return { id: id, kind: rid.pid ? "live" : "sess", title: rid.sess && originTx ? clip(originTx, 70) : D.title, origin: clip(originTx, 160), originEv: originEv, dest: solvedNow ? (/کنار رفت/.test(String(D.state || "")) ? "حل شد — وارسی پس از اصلاح مانده" : "حل شد ✓") : found30 || destOf(rid), destQ: destOf(rid), found30: found30, reached: solvedNow, now: nowI, nowFa: nowFa, remain: remain, pts: pts, dets: dets, backs: backs, state: D.state, phase: rid.pid ? D.phase : phNow };
  };
  /* شکلِ عمودی: مبدأ بالا، مقصد پایین، خطِ اصلی راست (RTL)، انحراف‌ها نقطه‌چین به چپ و برگشت به خط، پرشِ برگشت قوسِ خط‌چین سمتِ راست */
  var SVGNS = "http://www.w3.org/2000/svg";
  function sv(tag, at, kids) { var n = document.createElementNS(SVGNS, tag); Object.keys(at || {}).forEach(function (k) { if (at[k] != null) n.setAttribute(k, at[k]); }); (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return n; }
  function hm(at) { var d = new Date(at); if (!at || isNaN(d)) return ""; return fa(String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0")); }
  function when(at) { return at ? A.fdate(String(at).slice(0, 10)) + (hm(at) ? " " + hm(at) : "") : ""; }
  A.ROUTE.svg = function (M, wrap) {
    var W = 360, X0 = 326, DX = 44, ROW = 46, top = 34, n = M.pts.length, H = top + (n + 1) * ROW + 30;
    var y = function (i) { return top + (i + 1) * ROW; }, xOf = function (p) { return p.cls === "det" ? X0 - DX * ((p.depth || 0) + 1) : X0; };
    var g = sv("svg", { viewBox: "0 0 " + W + " " + H, width: "100%", class: "rt-svg", role: "img", "aria-label": "نقشهٔ مسیرِ مسئله: از صورت تا " + M.dest, preserveAspectRatio: "xMidYMin meet" });
    g.appendChild(sv("defs", {}, [sv("marker", { id: "rtArr", viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" }, [sv("path", { d: "M0 0 L10 5 L0 10 z", class: "rt-arrhead" })])]));
    var mains = M.pts.filter(function (p) { return p.cls !== "det"; }), lastY = mains.length ? y(mains[mains.length - 1].i) : top;
    g.appendChild(sv("line", { x1: X0, y1: top, x2: X0, y2: lastY, class: "rt-spine" }));
    g.appendChild(sv("line", { x1: X0, y1: lastY, x2: X0, y2: H - 22, class: "rt-spine rt-rest" + (M.reached ? " rt-done" : "") }));
    M.dets.forEach(function (d) {
      if (!d.pts.length) return; var own = d.pts.filter(function (pi) { return M.pts[pi].det === M.dets.indexOf(d); }); if (!own.length) return;
      var a = d.from, xa = a >= 0 ? xOf(M.pts[a]) : X0, ya = a >= 0 ? y(a) : top, p0 = M.pts[own[0]], x = xOf(p0);
      var dd = "M" + xa + " " + ya + " C" + (xa - 10) + " " + (ya + 10) + " " + (x + 10) + " " + (y(p0.i) - 14) + " " + x + " " + y(p0.i);
      own.slice(1).forEach(function (pi) { dd += " L" + x + " " + y(pi); });
      if (d.rejoin != null) { var rp = M.pts[d.rejoin], yl = y(own[own.length - 1]), yr = y(d.rejoin), xr = xOf(rp); dd += " C" + (x + 10) + " " + (yl + 14) + " " + (xr - 10) + " " + (yr - 10) + " " + xr + " " + yr; }
      g.appendChild(sv("path", { d: dd, class: "rt-det rt-det-" + d.kind + (d.open ? " rt-open" : ""), "data-kind": d.kind, "data-depth": String(d.depth || 0), "data-rejoin": d.rejoin != null ? "1" : "0", "data-concept": d.concept || null }));
    });
    M.backs.forEach(function (b) { var y1 = y(b.from), y2 = y(b.to), bx = Math.min(W - 6, X0 + 18 + Math.min(14, (y1 - y2) / 20));
      g.appendChild(sv("path", { d: "M" + X0 + " " + y1 + " C" + bx + " " + y1 + " " + bx + " " + y2 + " " + (X0 + 4) + " " + y2, class: "rt-backjump", "marker-end": "url(#rtArr)", "data-from": String(b.from), "data-to": String(b.to) }, [sv("title", {}, ["پرشِ برگشت: " + b.why])])); });
    function wrapLab(t, n) { var W = String(t || "").split(/\s+/), L = [], cur = ""; W.forEach(function (w) { if (cur && (cur + " " + w).length > n) { L.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }); if (cur) L.push(cur); return L.length ? L : [""]; }
    function node(cls, x, yy, title, data, label) {
      var gg = sv("g", { class: "rt-pt " + cls, tabindex: "0", role: "button", "aria-label": title, "data-k": data.k || "", "data-i": data.i != null ? String(data.i) : "" }, [sv("title", {}, [title])]);
      gg.appendChild(sv("circle", { cx: x, cy: yy, r: cls.indexOf("rt-end") >= 0 ? 9 : cls.indexOf("rt-p-det") >= 0 ? 6 : 7 }));
      /* دورِ ۲۳ (Q3، A23-8/C23-13): برچسب بریده نمی‌شود — چند سطر (tspan)، هر سطر تا ۲۸ نویسه، بی «…» */
      if (label) { var LN = wrapLab(label, 28), tx = sv("text", { x: x - 13, y: yy + 4 - (LN.length - 1) * 6, "text-anchor": "start", direction: "rtl", class: "rt-lab", "data-full": label });
        LN.forEach(function (ln, k) { tx.appendChild(sv("tspan", { x: x - 13, dy: k ? "12" : "0" }, [ln])); }); gg.appendChild(tx); }
      return gg;
    }
    g.appendChild(node("rt-end rt-origin", X0, top, "مبدأ — صورتِ مسئله: " + M.origin, { k: "origin" }, "مبدأ: " + clip(M.origin, 56)));
    M.pts.forEach(function (p) {
      var d = p.cls === "det" ? M.dets[p.det] : null, cls = "rt-p-" + p.cls + (d ? " rt-p-" + d.kind : "") + (p.k === "rejoin" ? " rt-p-rejoin" : "") + (p.i === M.now ? " rt-now" : "");
      /* برچسب: پیش‌نیاز ⇐ نامِ مفهوم (یک بار «پیش‌نیاز»)؛ حدس ⇐ متنِ حدس و سرانجامِ واقعی؛ گامِ طرحِ گفت‌وگو ⇐ همان گام */
      var lab = d && d.kind === "sys" ? (p.k === "syswait" ? "⏸ منتظرِ برگهٔ " + (d.sheet ? "#" + fa(d.sheet) : "محلی") + " — " + d.step : String(p.title || "")) : d && p.k !== "rejoin" ? (d.kind === "pre" && d.concept ? "پیش‌نیاز: " + d.concept : d.kind === "guess" ? "حدس: " + (d.guess || String(p.title || "").replace(/^حدس[^:]*:?\s*/, "")) + (p.out ? " — " + p.out : "") : DET_FA[d.kind] + ": " + String(p.title || "").replace(/^🧩\s*/, ""))
        : (p.k === "rejoin" ? "↩ " : "") + (p.short || String(p.title || "").replace(/^🧩\s*/, "").replace(/^برگشت به /, ""));
      g.appendChild(node(cls, xOf(p), y(p.i), p.title, p, lab));
      if (p.i === M.now) g.appendChild(sv("circle", { cx: xOf(p), cy: y(p.i), r: 12, class: "rt-nowring" }));
    });
    g.appendChild(node("rt-end rt-dest" + (M.reached ? " rt-reached rt-now" : ""), X0, H - 22, "مقصد — " + M.dest, { k: "dest" }, "مقصد: " + M.dest));
    if (M.reached) g.appendChild(sv("circle", { cx: X0, cy: H - 22, r: 13, class: "rt-nowring" }));
    /* نگه داشتنِ موس / فوکوس ⇒ آن نقطه چه بود و چه شد */
    var tip = wrap.querySelector(".rt-tip");
    function show(gg) {
      var i = gg.getAttribute("data-i"), k = gg.getAttribute("data-k"), p = i !== "" && i != null ? M.pts[+i] : null; tip.innerHTML = "";
      if (p) { var d = p.cls === "det" ? M.dets[p.det] : null;
        tip.appendChild(h("strong", {}, p.title)); tip.appendChild(h("div", { class: "small muted" }, [when(p.at), d ? "انحراف (" + DET_FA[d.kind] + (d.depth ? "، تو‌در‌تو " + fa(d.depth) : "") + ")" : p.cls === "back" ? "اصلاح / پرشِ برگشت" : p.k === "rejoin" ? "برگشت به خط" : "خطِ اصلی", p.from].filter(Boolean).join(" · ")));
        if (d && d.kind === "sys" && d.wait) tip.appendChild(h("p", { class: "small rt-tip-w" }, "⏸ منتظرِ برگهٔ " + (d.wait.sheet ? "#" + fa(d.wait.sheet) : "محلی") + " از " + when(d.wait.since) + " — گامِ «" + d.step + "»" + (d.open ? " (هنوز منتظر)" : "")));   // دورِ ۲۳ (Q6)
        if (d && d.kind === "pre" && d.concept) tip.appendChild(h("p", { class: "small rt-tip-c" }, "مفهوم: «" + d.concept + "»" + (d.step ? " — برای گامِ «" + d.step + "»" : "") + (d.quote ? " · از حرفِ خودت: «" + d.quote + "»" : "") + " · " + ({ diag: "پرسشِ تشخیصی", wait: "در نوبت", teach: "در حالِ یاد گرفتن", learned: "آموخته شد ✓", had: "بود (کمبود نبود)" }[d.state] || "")));
        if (p.lines.length) tip.appendChild(h("ul", { class: "small" }, p.lines.map(function (l) { return h("li", {}, l); })));
        if (p.out) tip.appendChild(h("p", { class: "small" }, "سرانجام: " + p.out)); }
      else { tip.appendChild(h("strong", {}, k === "origin" ? "مبدأ — صورتِ مسئله" : "مقصد: " + M.dest + (M.reached ? "" : " — مانده: " + M.remain)));
        if (k === "origin") tip.appendChild(h("p", { class: "small" }, M.origin + (M.originEv && M.originEv.hist ? " (" + fa(M.originEv.hist) + " بار اصلاح شد)" : ""))); }
      tip.hidden = false; var r0 = wrap.getBoundingClientRect(), r1 = gg.getBoundingClientRect();
      tip.style.top = Math.max(0, r1.bottom - r0.top + 6) + "px"; tip.style.right = "8px"; tip.style.left = "8px";
    }
    Array.prototype.forEach.call(g.querySelectorAll(".rt-pt"), function (gg) {
      gg.addEventListener("mouseenter", function () { show(gg); }); gg.addEventListener("focus", function () { show(gg); }); gg.addEventListener("click", function () { show(gg); });
      gg.addEventListener("mouseleave", function () { tip.hidden = true; }); gg.addEventListener("blur", function () { tip.hidden = true; });
    });
    return g;
  };
  A.ROUTE.box = function (id) {
    var M = A.ROUTE.model(id); if (!M) return null;
    var wrap = h("div", { class: "rt-wrap", dir: "rtl", "data-id": id, "data-n": String(M.pts.length), "data-det": String(M.dets.length), "data-back": String(M.backs.length) });
    wrap.appendChild(h("div", { class: "rt-tip card small", hidden: true, role: "status", "aria-live": "polite" }));
    wrap.insertBefore(A.ROUTE.svg(M, wrap), wrap.firstChild);
    return { M: M, el: wrap };
  };
  A.V.route = function (id) {
    var root = h("div", { class: "page rt-page", dir: "rtl" });
    var B = id ? A.ROUTE.box(id) : null;
    if (!B) {
      root.appendChild(A.head("🧭 نقشهٔ مسیرِ مسئله", "از صورت تا خواسته", "مسئله‌ای را باز کن تا مسیرش را ببینی: گام‌ها روی خط، انحراف‌ها (پیش‌نیاز، مسئلهٔ کمکی، آزمودنِ حدس) نقطه‌چین، اصلاح‌ها پرشِ برگشت."));
      var L = (A.liveAll ? A.liveAll() : []).filter(function (r) { return r && r.p && !r.sample; });
      root.appendChild(L.length ? h("ul", { class: "card" }, L.map(function (r) { return h("li", {}, h("button", { class: "linkish", type: "button", onclick: function () { A.go("route", r.p.id); } }, "🧭 «" + r.p.title + "»")); })) : A.empty("هنوز مسئلهٔ زنده‌ای نیست."));
      return root;
    }
    var M = B.M;
    root.appendChild(A.head("🧭 نقشهٔ مسیرِ مسئله", "«" + M.title + "»", "از مبدأ (صورت) تا مقصد (" + (M.reached ? "حل شد" : "خواسته") + "): کجا هستی، چقدر مانده، و هر نقطه چه بود — موس یا فوکوس روی نقطه.",
      h("div", { class: "row gap wrap" },
        M.kind === "live" ? h("button", { class: "btn ghost sm", type: "button", onclick: function () { A.go("lprob", id); } }, "← صفحهٔ مسئله") : null,
        A.V.dossier ? h("button", { class: "btn ghost sm", type: "button", onclick: function () { A.go("dossier", id); } }, "📜 پروندهٔ کامل") : null)));
    root.appendChild(h("section", { class: "card rt-summary", dir: "rtl" },
      h("p", { class: "small" }, h("strong", {}, "اکنون: "), M.nowFa || "—", " · ", h("strong", {}, "مانده: "), M.remain || "—", " · ", h("strong", {}, "مقصد: "), M.dest),
      h("p", { class: "small muted rt-legend" }, "خطِ پر = خطِ اصلیِ حل · نقطه‌چین = انحراف (پیش‌نیاز، مسئلهٔ کمکی، آزمودنِ حدس) که به خط برمی‌گردد · قوسِ خط‌چین ↶ = اصلاح و پرشِ برگشت · حلقه = جایی که الان هستی.")));
    root.appendChild(h("section", { class: "card rt-card" }, B.el));
    root.appendChild(h("details", { class: "card small rt-listbox" }, h("summary", {}, "همهٔ نقطه‌ها به ترتیب (" + fa(M.pts.length) + ")"),
      h("ol", { class: "rt-list" }, M.pts.map(function (p) { var d = p.cls === "det" ? M.dets[p.det] : null; return h("li", { "data-cls": p.cls }, (d ? "┈ " + DET_FA[d.kind] + " · " : p.cls === "back" ? "↶ " : p.k === "rejoin" ? "↩ " : "— ") + (p.short && /^c(?:res|lb|data|unk|cond|whole|step|tried)$/.test(String(p.k || "")) ? p.short : p.title) + (p.at ? " · " + when(p.at) : "") + (p.out ? " — " + p.out : "")); }))));
    return root;
  };
  A.VIEW_META = A.VIEW_META || {};
  A.VIEW_META.route = { j: "untie", what: "نقشهٔ مسیرِ مسئله: خطِ زمانِ زنده از صورت (مبدأ) تا خواسته یا «حل شد» (مقصد) — گام‌ها روی خط، جایی که الان هستی و چقدر مانده؛ انحراف‌ها نقطه‌چین (پیش‌نیاز، مسئلهٔ کمکی، آزمودنِ حدس) با برگشت به خط؛ اصلاح‌ها پرشِ برگشت؛ موس روی هر نقطه نشان می‌دهد چه بود و چه شد. از همان دفترِ رویدادهای پرونده. «نقشهٔ مسیرم رو نشون بده» ⇒ همین نما با شناسهٔ مسئلهٔ زندهٔ سشن.",
    why: "تا وسطِ یک مسئلهٔ چندپیش‌نیازی جای اصلی گم نشود و ببینی از کجا آمدی و چقدر مانده.", next: [["dossier", "📜 پروندهٔ کامل"]] };
  A.SUB_VIEWS = A.SUB_VIEWS || {}; if (!A.SUB_VIEWS.route) A.SUB_VIEWS.route = "e_prob";

  /* ---------- نوارِ «جغرافیا» در نماهای دیگر، تا مسئله‌ای باز است ---------- */
  function openRouteId() {
    var s = null; try { s = AS.cur ? AS.cur() : null; } catch (e) { } if (!s) return "";
    try { var b = AS.boundLive ? AS.boundLive(s) : null; if (b && b.pid && !b.done) { var pg = S.get("eprog_" + b.pid), L = pg && pg.solve && pg.solve.live; return L && (L.state === "solved" || L.state === "abandoned") ? "" : b.pid; } } catch (e) { }
    /* دورِ ۲۳ (Q3، C23-14/D23-21، بانکِ R23 #69): مسئلهٔ گفت‌وگویی که مسئلهٔ زنده شد دیگر نوارِ گفت‌وگو ندارد — نه مرحلهٔ کهنهٔ «فهمِ مسئله» پس از حل
       (مسئلهٔ زندهٔ حل‌شده نوار ندارد — بانکِ R22 #59) */
    try { var C2 = s.coach || {}; if (A.STORY && A.STORY.livedPk && A.STORY.livedPk(s, String(C2.pk || ""))) return ""; } catch (e) { }
    /* مسئلهٔ زندهٔ همین سشن بسته شد و پس از آن مسئلهٔ گفت‌وگوی تازه‌ای آغاز نشد ⇒ نوارِ گفت‌وگو نیست (همان مسئلهٔ بسته‌شده بود) */
    try { var b3 = AS.boundLive ? AS.boundLive(s) : null; if (b3 && b3.done) { var pg3 = S.get("eprog_" + b3.pid), L3 = (pg3 && pg3.solve && pg3.solve.live) || {}, PL = ((s.coach || {}).pkLog || []), lastPk = PL.length ? String(PL[PL.length - 1].at) : "";
      if (!lastPk || lastPk <= String(L3.stateAt || "~")) return ""; } } catch (e) { }
    /* rebuild37 dossier37 (B29·D15 bp1: the n²−1 dossier carried the bar of her opening sentence «امروز تو تمرین‌های کتاب x²−9 بود…»): the chat bar only for a chat
       problem the prompt's own list still shows as a chat problem (not the same problem already registered in 🔭) */
    try { if (A.DS37 && A.DS37.on() && !A.DS37.chatOpen(s)) return ""; } catch (e) { }
    try { if (AS.chatFocus && AS.chatFocus(s) && (s.msgs || []).filter(isUser).length >= 2) return s.id; } catch (e) { }
    return "";
  }
  A.ROUTE.openId = openRouteId;
  A.ROUTE.strip = function (id) {
    var M = A.ROUTE.model(id); if (!M) return null;
    return h("div", { class: "rt-geo small", dir: "rtl", role: "note", "aria-label": "جای تو در مسیرِ مسئله" },
      h("span", {}, "🧭 «" + clip(M.title, 40) + "» — مبدأ: صورت · اکنون: " + (M.nowFa || "—") + " · مانده: " + (M.remain || "—") + " · مقصد: " + clip(M.dest, 60) + " "),
      M.kind === "live" ? h("button", { class: "linkish small rt-geo-back", type: "button", onclick: function () { A.go("lprob", id); } }, "🔭 برگرد به مسئله") : null,
      h("button", { class: "linkish small rt-geo-go", type: "button", onclick: function () { A.go("route", id); } }, "نقشهٔ مسیر"));
  };
  function preCard(sc) {
    var R = store(sc); if (!R || !R.X.st.length) return null; var X = R.X, O = openOf(X), p = PRE.rec(sc);
    return h("section", { class: "card soft lp-precard", dir: "rtl" }, h("h4", {}, "🧩 پیش‌نیازهای همین مسئله"),
      O.length ? h("p", { class: "small" }, "جای منتظر: " + placeOf(sc, X, O[0]).fa + " — اکنون: «" + clip(O[O.length - 1].concept, 50) + "» (" + stLabel(O[O.length - 1]) + ")") : null,
      h("ul", { class: "small" }, X.st.map(function (e) { return h("li", { "data-state": e.state }, (e.depth ? "↳ ".repeat(e.depth) : "") + "«" + e.concept + "» — گامِ «" + clip(e.step, 50) + "» · " + ({ diag: "پرسشِ تشخیصی", wait: "در نوبت", teach: "در حالِ یاد گرفتن", learned: "آموخته شد ✓", had: "بود (کمبود نبود)" }[e.state] || e.state)); })),
      p ? h("button", { class: "linkish small", type: "button", onclick: function () { A.go("prereq", p.id); } }, "🧩 در نقشهٔ پیش‌نیازها") : null);
  }
  PRE.card = preCard;
  if (typeof A.render === "function" && !A.render._r22route) {
    var rawRenderR = A.render;
    A.render = function () {
      var out = rawRenderR.apply(this, arguments);
      /* دورِ ۲۳ (Q6): صفحه هنگامِ بارگذاری/رسم خودش می‌سنجد که ابزارِ منتظر آمد یا نه (ثبت‌گاه هم‌زمان؛ برگه‌ها با درنگِ همان حافظهٔ برگه‌ها) */
      try { if (A.S && A.S.loaded && PRE.sysSweep) PRE.sysSweep(); } catch (e) { }
      try {
        var st = A.state || {}, id = openRouteId(), m = document.getElementById("main");
        /* rebuild37 dossier37 (B29·D15 bp1): a view whose subject is one live problem (its 📜 or its page) carries that problem's bar, never another problem's */
        try { if (A.DS37 && A.DS37.on()) id = A.DS37.stripFor(st, id); } catch (e37) { }
        if (m && id && st.view !== "route" && !(st.view === "lprob" && st.arg === id) && !m.querySelector(".rt-geo")) { var g0 = A.ROUTE.strip(id); if (g0) { var pg = m.querySelector(".page"); if (pg) pg.insertBefore(g0, pg.firstChild); else m.appendChild(g0); } }
        /* صفحهٔ مسئله: دکمهٔ نقشهٔ مسیر کنارِ «📜» و کارتِ پیش‌نیازهای همین مسئله (🧩 دیگر جزیره نیست) */
        if (m && st.view === "lprob" && st.arg && A.liveRec && A.liveRec(st.arg) && !m.querySelector(".lp-route")) {
          var dz = m.querySelector(".lp-dossier"); if (dz && dz.parentNode) dz.parentNode.insertBefore(h("button", { class: "btn ghost sm lp-route", type: "button", onclick: function () { A.go("route", st.arg); } }, "🧭 نقشهٔ مسیرِ مسئله"), dz.nextSibling);
          var pc = preCard({ pid: st.arg }); if (pc) { var hd = m.querySelector(".page .phead"); if (hd && hd.parentNode) hd.parentNode.insertBefore(pc, hd.nextSibling); }
          var swc = PRE.sysCard ? PRE.sysCard({ pid: st.arg }) : null; if (swc && !m.querySelector(".lp-syscard")) { var hd2 = m.querySelector(".lp-precard") || m.querySelector(".page .phead"); if (hd2 && hd2.parentNode) hd2.parentNode.insertBefore(swc, hd2.nextSibling); }
        }
      } catch (e) { console.warn(e); }
      return out;
    };
    A.render._r22route = true;
  }
  /* دستیار: «🧭» کنارِ «📜» ِ مسئلهٔ سشن */
  if (typeof AS.sessTools === "function" && !AS.sessTools._r22route) {
    var rawST = AS.sessTools;
    AS.sessTools = function (s) {
      var box = rawST.apply(this, arguments), id = "";
      try { var b = AS.boundLive ? AS.boundLive(s) : null; id = b && b.pid ? b.pid : (s && s.lprob && A.liveRec && A.liveRec(s.lprob) ? s.lprob : (AS.chatFocus && AS.chatFocus(s) ? s.id : "")); } catch (e) { }
      if (!id) return box;
      var btn = h("button", { class: "linkish small as-route", type: "button", onclick: function () { A.go("route", id); } }, "🧭 نقشهٔ مسیرِ مسئله");
      if (box) { box.appendChild(btn); return box; }
      return h("div", { class: "as-dos small", dir: "rtl" }, btn);
    };
    Object.keys(rawST).forEach(function (k) { AS.sessTools[k] = rawST[k]; });
    AS.sessTools._r22route = true;
  }
  /* =================== Q6 — حلقهٔ قلمرو (دورِ ۲۳؛ نقشهٔ راهِ منبع‌ها §۱۹.۶) ===================
     «زیرمسئلهٔ منتظر با شناسهٔ برگه علامت می‌خورد … وقتی روتینِ مالک قلمرو را ساخت، صفحه خودش متوجه می‌شود (ثبت‌گاه یا برگهٔ بسته‌شده با «پاسخ به
     برگهٔ دستیار #n») … در «امروز» و در همان مسئله گفته می‌شود که ابزارِ لازم آمد … پیش از ادامه می‌سنجد که قلمروِ تازه واقعاً نیازِ همان گام را پاسخ
     می‌دهد؛ اگر نه، برگه دوباره باز می‌شود … سپس همان گام را با او ادامه می‌دهد».
     • داده: همان ظرفِ پشتهٔ پیش‌نیاز (eprog_<pid>.solve.live.pre22.sys یا achat.coach.pre22[pk].sys) — یک مدخل برای هر برگهٔ کمبودی که در میانهٔ
       یک مسئله ثبت شد: {id:"swN", number, sheet, title, area, step, stepBy, need, at, state: wait|arrived|resumed|declined|other|moot, fp, tool, checks[]}.
       برگه‌ای که بی مسئلهٔ در کانون ثبت شد (ایده، پرسشِ کلی) مدخل نمی‌گیرد — نقطهٔ منتظرِ ساختگی ساخته نمی‌شود (بانکِ R23 #167).
     • رویدادها با A.EVLOG (sys23_<id>_wait|back|resume|no|other|mis) ⇒ همان پرونده و همان «🧭 نقشهٔ مسیر»؛ هیچ دفترِ دومی نیست.
     • سنجش قطعی و بی مدل: ثبت‌گاهِ کنونی در برابرِ عکسِ لحظهٔ ثبتِ برگه (fp) — نمای تازه، حوزهٔ تازه، حوزه‌ای که ابزار گرفت یا کمبودش بسته شد —
       یا چیزی که جوابِ روتین زیرِ برگه نام برد و در ثبت‌گاه هست؛ «جواب می‌دهد» = دست‌کم دو واژهٔ کاملِ مشترک میانِ آن چیز و نیازِ گام
       (همان قاعدهٔ «دو واژه» ِ R6 در a27/a28 — نه عددِ تازه). نامربوط ⇒ هیچ؛ ساخته‌شدهٔ ناهم‌خوان ⇒ ثبتِ ناهم‌خوانی و یادداشت زیرِ برگه (دوباره باز). */
  var SWK = /^sys23_(sw\d+)_(\w+)$/;
  PRE.sysEvId = function (id) { var m = SWK.exec(String(id || "")); return m ? { eid: m[1], k: m[2] } : null; };
  /* دورِ ۲۵ (P3، D25-21 — S1): تکه‌واژه واژه نیست. ریشه‌یابیِ a28 «آرام» را «آر» می‌کرد و همان تکه «واژهٔ مشترک» شمرده می‌شد ⇒ ریشه‌ای که از سه حرف
     کوتاه‌تر شد دور ریخته می‌شود. ولی واژهٔ **کاملِ** دوحرفی («آب»، «نخ») واژه است و شمرده می‌شود (a28 همه را می‌انداخت) — جز حرف‌ها و ضمیرهای دوحرفی (ردهٔ بسته). */
  function rawW(t) { return String(t || "").replace(/[\u064B-\u065F\u0670\u0654\u200c]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u060C\u061B\u061F\u066B\u066C\u06D4«»]+/g, " ").replace(/[^\u0600-\u06FFa-zA-Z0-9 ]+/g, " ").split(/\s+/).filter(Boolean); }
  var W2_STOP = /^(?:از|به|با|در|که|را|تا|یا|هم|من|تو|ما|او|چه|هر|پس|بر|بی|نه|کی|چی|یک|دو|سه|ای|آن|شد|کن|رو|ها|هی|اش|ام|ات|بس|پی|کم|پر|وی|جز|تر|یه|می|اگ|ان|نی|شش|نه|ده|صد|آی|ول|خب|آه|اه)$/;
  var TKC = Object.create(null);
  /* دورِ ۲۶ (Q7، C26-20 — tC1 روزِ ۶): صفحه «ریختِ نوشته» را می‌سنجید، نه «واژه» را. گامِ او گفتاری است («باغدارها واقعاً حاضرن چقدر بدن — بی تعارف بفهمم…») و متنِ
     حوزه نوشتاری («حاضری الان پیش‌پرداختِ کوچکی بدهی؟»، «…بفهمیم مشتری واقعاً…»): «حاضرن» ≠ «حاضر» و «بفهمم» ≠ «بفهمیم» شمرده می‌شد ⇒ هیچ واژه‌ای از خودِ گامِ او
     با ابزاری که روشن همان بود مشترک نبود و (C3) پرسیده شد. ریخت‌شناسیِ a28 فقط پسوندِ اسم را برمی‌دارد. این‌جا دو ردهٔ **بسته** از صرف به بنِ خودشان برمی‌گردند،
     و فقط وقتی آن بن در واژگانِ خودِ ثبت‌گاهِ قلمرو **هست** (واژه‌نامهٔ گواه — نه تطبیقِ پیشوندی، نه حدس):
       (۱) فعلِ صرف‌شده: پیشوندِ «می/ب» **و** شناسه («م، ی، د، یم، ید، ند، ن») با هم — «بفهمم» و «بفهمیم» ⇒ «فهم». پیشوندِ نفی هرگز برداشته نمی‌شود («نفهمم» ≠ «بفهمم»).
       (۲) «ـن/ـند» ِ پایانیِ گفتاری (حاضرن = حاضرند) فقط برای ریختی که خودش در ثبت‌گاه **نیست** و بی آن پسوند **هست** — «پایان»، «روشن»، «ذهن» که خودشان واژه‌اند دست نمی‌خورند. */
  var VEND = ["یم", "ید", "ند", "م", "ی", "د", "ن"];
  function foldW(w, o) {
    var LX = DFC.lex; if (!LX || !o) return o;   // واژه‌نامه را toksOf (یک بار برای هر متن) تازه نگه می‌دارد — نه یک بار برای هر واژه
    var pm = /^(?:می|ب)/.exec(w);
    if (pm) for (var i = 0; i < VEND.length; i++) { var en = VEND[i]; if (w.length > pm[0].length + en.length && w.slice(-en.length) === en) { var st = w.slice(pm[0].length, w.length - en.length); if (st.length >= 3 && LX[st]) return st; } }
    if (!LX[o] && !LX[w]) { var m2 = /^(.{3,}?)(?:ند|ن)$/.exec(w); if (m2 && LX[m2[1]]) return m2[1]; }
    /* دورِ ۲۷ (بانکِ R27 #279): صفتِ برتر/برترین ِ واژه‌ای که خودش در ثبت‌گاه هست («امن‌تر» = «امن» + تر) — فقط وقتی ریختِ کامل گواه ندارد و ریشه ≥ ۳ حرف دارد */
    if (!LX[o] && !LX[w]) { var m3 = /^(.{3,}?)(?:ترین|تر)$/.exec(w); if (m3 && LX[m3[1]]) return m3[1]; }
    return o;
  }
  function tok1(w) {
    if (w in TKC) return TKC[w]; var o = null;
    if (w.length === 2) o = /^[\u0600-\u06FF]{2}$/.test(w) && !/[\u06F0-\u06F9\u0660-\u0669]/.test(w) && !W2_STOP.test(w) ? w : null;
    else { var st = A.SYST.toks(w); o = st.length === 1 && st[0].length >= 3 ? st[0] : null; if (o) o = foldW(w, o); }
    return (TKC[w] = o);
  }
  function toksOf(t) { try { if (!(A.SYST && A.SYST.toks)) return String(t || "").split(/\s+/).filter(function (w) { return w.length >= 3; }); areaIdx(); var out = []; rawW(t).forEach(function (w) { var o = tok1(w); if (o) out.push(o); }); return out; } catch (e) { return []; } }
  function areaText(a) { return [a.fa, a.en || "", a.desc_fa || "", (a.key_questions_fa || []).join(" "), (a.claims || []).map(function (c) { return c && c.fa; }).join(" ")].join(" "); }
  /* واژه‌ای که در بیش از نیمِ حوزه‌های قلمرو هست دربارهٔ «کدام» چیزی نمی‌گوید (همان معیارِ distinctFor ِ a28 از A4) — در هم‌خوانی شمرده نمی‌شود */
  /* دورِ ۲۵ (P3): یک نمایه از واژه‌های هر حوزه (کلیدش شناسه‌های ثبت‌گاه، نه شمارشان — افزودن و برداشتنِ هم‌زمان نمایهٔ کهنه نمی‌گذارد) */
  var DFC = { k: null, d: {}, N: 0, m: {} };
  function areaIdx() {
    var L0 = A.SYST && A.SYST.areas ? A.SYST.areas() : [], k = L0.map(function (x) { return x.a && x.a.id; }).join("|");
    if (DFC.k !== k) {
      /* دورِ ۲۶: واژه‌نامهٔ گواه (ریخت‌های خودِ ثبت‌گاه، پیش از برگرداندنِ صرف) نخست ساخته می‌شود؛ نمایه پس از آن و با همان برگرداندن */
      var LX = Object.create(null); L0.forEach(function (x) { try { A.SYST.toks(areaText(x.a)).forEach(function (w) { if (w.length >= 3) LX[w] = 1; }); } catch (er) { } });
      DFC = { k: k, d: {}, N: L0.length, m: {}, sys: {}, lex: LX }; TKC = Object.create(null);
      L0.forEach(function (x) { var seen = {}; toksOf(areaText(x.a)).forEach(function (t) { if (!seen[t]) { seen[t] = 1; DFC.d[t] = (DFC.d[t] || 0) + 1; } }); DFC.m[x.a.id] = seen; DFC.sys[x.a.id] = x.sys ? x.sys.id : "epi"; });
    }
    return DFC;
  }
  function dfWide(w) { var D = areaIdx(); return D.N > 0 && (D.d[w] || 0) * 2 > D.N; }
  function regFP() {
    var v = Object.keys(A.V || {}).filter(function (k) { return typeof A.V[k] === "function"; }).sort(), a = {};
    try { (A.SYST && A.SYST.areas ? A.SYST.areas() : []).forEach(function (x) { a[x.a.id] = (A.SYST.stage(x.a) || 0) + "/" + (x.a.tools || []).length + "/" + (txt(x.a.gap_fa) ? 1 : 0); }); } catch (e) { }
    var T = window.EPI_TERR || {}, EL = ((window.EPI_BT_LEDGER || {}).territory || {}).areas || {};
    (T.groups || []).forEach(function (g) { (g.areas || []).forEach(function (x) { a[x.id] = ((EL[x.id] || {}).stage || 0) + "/e"; }); });
    return { v: v, a: a };
  }
  PRE.regFP = regFP;
  function viewItem(id) { var M = (A.VIEW_META || {})[id] || {}; return { kind: "view", id: id, fa: (AS.labelOf ? AS.labelOf(id) : id), text: [AS.labelOf ? AS.labelOf(id) : id, M.what || "", M.why || ""].join(" "), go: [id] }; }
  function areaItem(id) {
    var x = A.SYST && A.SYST.byId ? A.SYST.byId(id) : null; if (!x || !x.a) return null;
    return { kind: "area", id: id, fa: x.a.fa || id, text: areaText(x.a), go: x.epi ? ["e_terr", id] : ["sterr", x.sys ? x.sys.id : null] };
  }
  /* آنچه از لحظهٔ ثبتِ برگه تا حالا به ثبت‌گاه افزوده یا کامل شد */
  function regDiff(fp) {
    if (!fp) return []; var now = regFP(), out = [], ov = {}; (fp.v || []).forEach(function (k) { ov[k] = 1; });
    now.v.forEach(function (k) { if (!ov[k]) out.push(viewItem(k)); });
    Object.keys(now.a).forEach(function (id) {
      var o = (fp.a || {})[id], n = now.a[id]; if (o === n) return;
      if (o == null) { var it = areaItem(id); if (it) out.push(it); return; }
      var po = String(o).split("/"), pn = String(n).split("/");
      if (pn[1] === "e") { if ((+pn[0] || 0) > (+po[0] || 0)) { var ie = areaItem(id); if (ie) out.push(ie); } return; }
      if ((+pn[1] || 0) > (+po[1] || 0) || (po[2] === "1" && pn[2] === "0") || ((+pn[0] || 0) >= 4 && (+po[0] || 0) < 4)) { var ia = areaItem(id); if (ia) out.push(ia); }
    });
    return out;
  }
  PRE.regDiff = regDiff;
  /* ---------- دورِ ۲۴ (R1، تنها S1 ِ دور: D24-1، A24-4/-5، C24-14، B24·D19) — هم‌خوانیِ حلقهٔ قلمرو ----------
     • فقط **جوابِ روتین** خوانده می‌شود: یادداشت‌هایی که متنِ خودِ برگه (`[دستیار · کمبودِ سامانه]`)، یادداشت‌های خودِ صفحه (`[دستیار · …]`) و
       متنِ پیامِ نخستِ برگه نیستند — نه «کجا افزوده شود»، نه تشخیصِ افتراقیِ دستیار، نه `whole` (پیش‌تر همهٔ یادداشت‌ها با هم خوانده می‌شد و
       pr_representation ِ «کجا افزوده شود» «رسید» شد).
     • حوزه‌ای که تشخیصِ افتراقی کنار گذاشت (why_not، یا حوزه‌ای که «چه کم است» با آن مقایسه کرد) نامزد نیست.
     • نفی‌آگاه: واژه‌های بندِ «نه/بی/بدون …» و بندی که فعلش منفی است («… جواب نمی‌دهد»، «… ساخته نشد») شمرده نمی‌شوند؛ تنها استثنا جملهٔ خودِ
       کمبود است («حوزه‌ای **برای** X نیست» ⇒ X همان نیاز است). بندی که حوزهٔ دیگری را با شناسه نام می‌برد مقایسه است، نه نیاز.
     • واژه‌های عام (همان فهرستِ DECISIONS_R24: مسئله، تغییر، ابزار، هیچ، واقع، نمودار — و واژگانِ خودِ حلقه: حوزه، قلمرو، سامانه، برگه، کمبود،
       روتین، صفحه، کاربر، ساخته، تازه — و حرف‌های اضافهٔ «پیش/قبل/میان/بین» که toks ِ a28 نمی‌اندازد) و واژه‌ای که در بیش از نیمِ حوزه‌ها هست (dfWide) شمرده نمی‌شوند.
     • هر نامزد امتیاز می‌گیرد (شمارِ واژه‌های کاملِ مشترک با نیاز) و بهترین برمی‌گزیده می‌شود، نه نخستین. «رسید» فقط وقتی روشن است: دست‌کم دو
       واژه (همان قاعدهٔ «دو واژه» ِ R6)، دست‌کم یکی از خودِ گام یا عنوانِ برگه (لنگر — واژهٔ حاشیه‌ایِ متنِ کمبود به‌تنهایی کافی نیست)، و
       بی‌رقیبِ هم‌امتیاز. نه روشن ولی با لنگر ⇒ پیش از از سر گرفتن از خودِ او می‌پرسد «این ابزارِ تازه همان است که برای گامِ … لازم بود؟» (هر
       نامزد یک بار). بی لنگر یا صفر ⇒ ناهم‌خوانی: خطِ صفحه، یادداشت زیرِ برگه (دوباره باز)، گام منتظر می‌ماند.
     دورِ ۲۵ (P3): «دو واژه» دیگر هم‌وزن نیست و لنگر فقط خودِ گام است — بلوکِ «وزنِ واژه» پایین‌تر جای این قاعدهٔ امتیاز را گرفته (امتیازِ هم‌وزن: R24_QUARANTINE.rank24). */
  var GEN = null;
  function generic(w) {
    if (!GEN) { GEN = {}; toksOf("دستیار مسئله مسئله‌ها تغییر تغییری ابزار ابزاری هیچ واقع واقعاً واقعا نمودار حوزه حوزه‌ای قلمرو قلمروِ سامانه سامانه‌ها برگه برگهٔ کمبود روتین صفحه کاربر ساخته ساختن ساخت تازه جدید فقط بیشتر بهتر اینکه چیز درباره کار خود دیگر بدون پیش قبل میان بین").forEach(function (t) { GEN[t] = 1; }); }
    return !!GEN[w] || dfWide(w);
  }
  var CL_SPLIT = /[،,؛;.:!?؟\n()\[\]«»"—–⇐⇒|]+|\s(?:ولی|اما|بلکه)\s/;
  var NEG_PRE = /^(?:نه|بی|بدون|نه‌فقط)$/;
  var NEG_POST = /^(?:نیست|نیستند|نبود|نبودند|ندارد|ندارند|نداره|ندارن|نشد|نشده|نشدند|نکرد|نکردیم|نکرده|نساختیم|نخواهد|نمی[‌]?\S*)$/;
  /* متنِ بی‌نفی: هر بند جدا؛ پیشوندِ نفی ⇒ از همان‌جا تا پایانِ بند می‌افتد؛ فعلِ منفی ⇒ کلِ بند می‌افتد مگر «… برای X نیست» (جملهٔ کمبود) */
  function negFree(t, keepIds) {
    return String(t || "").split(CL_SPLIT).map(function (cl) {
      var W = String(cl || "").trim().split(/\s+/).filter(Boolean), i0 = -1, j0 = -1;
      if (!keepIds && /\b[a-z]{1,4}_[a-z0-9_]+\b/.test(cl)) return "";   // مقایسه با حوزهٔ دیگر
      for (var i = 0; i < W.length; i++) { if (NEG_PRE.test(W[i])) { i0 = i; break; } }
      if (i0 >= 0) W = W.slice(0, i0);
      for (var j = 0; j < W.length; j++) { if (NEG_POST.test(W[j])) { j0 = j; break; } }
      if (j0 >= 0) { var b = W.slice(0, j0).lastIndexOf("برای"); W = b >= 0 ? W.slice(b + 1, j0) : []; }
      return W.join(" ");
    }).filter(Boolean).join(" ، ");
  }
  PRE.sysNegFree = negFree;
  function shared(a, b) { var A0 = {}, out = {}; toksOf(a).forEach(function (w) { A0[w] = 1; }); toksOf(b).forEach(function (w) { if (A0[w] && !generic(w)) out[w] = 1; }); return Object.keys(out); }
  /* نیازِ گام = نامِ گام + عنوانِ برگه + «دقیقاً چه کم است» (نه «کجا افزوده شود» که واژه‌های ساختارِ خودِ صفحه است) — بی‌نفی */
  function needText(e) { return [negFree(e.step), negFree(e.title), negFree(e.miss != null ? e.miss : e.need)].join(" ، "); }
  function anchorText(e) { return [negFree(e.step), negFree(e.title)].join(" ، "); }
  /* ---------- دورِ ۲۵ (P3؛ S1 ِ دور: B25·D1 = D25-21؛ روشن‌سازی‌های C2–C3) — وزنِ واژه: صفر، کم، کامل ----------
     ریشه: «دو واژهٔ مشترک» همهٔ واژه‌ها را هم‌وزن می‌شمرد. tB1: «بررسیِ بازار و رقیبان» با «ایده» و «جایگاه» «رسید» شد — «ایده» از عنوانِ برگه و «جایگاه» از
     نامِ نمای موجودِ «💡 جایگاهِ ایده» در متنِ خودِ برگه؛ oD1u: «هموارسازیِ نویزِ اندازه‌گیری» با «نویز» (عنوان)، «عدد» (عام)، «آر» (تکه) و «پنجره» (حاشیهٔ متنِ کمبود).
       • صفر (شمرده نمی‌شود): واژگانِ عامِ R24 و خودِ حلقه، و واژهٔ بیش از نیمِ حوزه‌ها (dfWide) — بی‌تغییر؛ و تکه‌واژه.
       • کم‌وزن: (۱) واژهٔ **پخش** میانِ سامانه‌ها — همان معیارِ «متمایز» ِ a28 از A4: در حوزه‌های موجودِ لحظهٔ ثبت (نه نامزد) هیچ سامانه‌ای بیش از نیمِ حوزه‌های
         دارندهٔ آن واژه را ندارد («عدد»، «داده»، «اندازه»، «برآورد»، «ایده») ⇒ دربارهٔ «کدام حوزه» چیزی نمی‌گوید؛ (۲) واژهٔ نامِ نما یا حوزه‌ای که در لحظهٔ ثبت بود
         و متنِ برگه نامش را برده (قابِ خودِ برگه)، مگر خودِ همان نامزد — و مگر (C2) واژه در خودِ گامِ او هم باشد **و** جوابِ روتین آن را دربارهٔ ساخته به کار برده باشد.
       • کامل: بقیه.
     «رسید» (C3) فقط وقتی دست‌کم یک واژهٔ کامل از **خودِ گامِ او** با متنِ ساخته مشترک است (عنوان و متنِ کمبودِ برگه نوشتهٔ دستیارند: پشتیبان‌اند، لنگر نه)،
     همراهِ همان قاعدهٔ «دو واژه» ِ R6 (دو واژهٔ کامل؛ عددِ تازه‌ای نیست)، بی‌رقیبِ هم‌امتیاز، و بیش از امتیازِ چیزی که خودش رد کرده (e.rejS). گامی که خودش
     هیچ واژهٔ کاملی ندارد (فقط برچسب: «۵ ایمنی») لنگرش را از عنوانِ برگه می‌گیرد. هر هم‌واژگیِ دیگر (کم‌وزن، قاب، بی‌لنگرِ گام) ⇒ از خودش می‌پرسد؛ صفر ⇒ ناهم‌خوانی. */
  function labelToks(fa0) { return toksOf(String(fa0 || "")).filter(function (w) { return !generic(w); }); }
  function quotedIs(T, fa0) { var z = zk(String(fa0 || "").replace(/[^\u0600-\u06FFa-zA-Z0-9 \u200c]/g, " ")); return z.trim().length >= 2 && (String(T || "").match(/«[^»]{1,60}»/g) || []).some(function (q) { return zk(q.replace(/[^\u0600-\u06FFa-zA-Z0-9 \u200c]/g, " ")) === z; }); }
  /* نام‌های موجودِ لحظهٔ ثبت که متنِ برگه برده: نامِ چندواژه‌ای در متن، نامِ تک‌واژه‌ای فقط درونِ «…»، یا شناسهٔ نما (`idea`، view=idea، VIEW_META.idea) */
  function framing(e) {
    var T = [e.title, e.need, e.step].join(" ، "), out = [], fp = e.fp || null, vs = fp && fp.v ? fp.v : Object.keys(A.V || {});
    vs.forEach(function (id) {
      var fa0 = ""; try { fa0 = AS.labelOf ? AS.labelOf(id) : ""; } catch (er) { } if (!fa0 || fa0 === id) return;
      var multi = zk(fa0).trim().split(" ").length >= 2;
      if ((multi ? Z_IN(fa0, T) : quotedIs(T, fa0)) || new RegExp("(?:`|view\\s*[=:]\\s*|VIEW_META\\.)" + id + "(?![a-z0-9_])").test(T)) out.push({ id: id, w: labelToks(fa0) });
    });
    /* نامی که برگه خودش به‌عنوانِ نما آورده — «…» ِ آغازشده با نشانه (💡، 🧮) یا پس از «نمای» — قاب است حتی اگر در این نسخه نمایی به آن نام نباشد */
    (T.match(/(?:نما(?:ی)?[\s‌]*)?«[^»]{2,60}»/g) || []).forEach(function (q) {
      var inner = q.replace(/^[^«]*«/, "").replace(/»$/, ""), mark = /^نما/.test(q) || /^[^\u0600-\u06FFa-zA-Z0-9\s]/.test(inner); if (!mark) return;
      var w = labelToks(inner); if (w.length) out.push({ id: "q:" + zk(inner).trim(), w: w });
    });
    try { (A.SYST && A.SYST.areas ? A.SYST.areas() : []).forEach(function (x) {
      var id = x.a && x.a.id; if (!id || (fp && fp.a && fp.a[id] == null)) return;
      var multi = zk(x.a.fa).trim().split(" ").length >= 2;
      if (multi ? Z_IN(x.a.fa, T) : quotedIs(T, x.a.fa)) out.push({ id: id, w: labelToks(x.a.fa) });
    }); } catch (er) { }
    return out;
  }
  function Z_IN(fa0, T) { return zk(T).indexOf(zk(fa0)) >= 0; }
  PRE.sysFraming = function (e) { return framing(e).map(function (f) { return f.id + ":" + f.w.join("+"); }); };
  function ctxOf(e, C, tx) {
    var D = areaIdx(), cand = {}, fp = e.fp || null, FR = framing(e), RT = {}; (C || []).forEach(function (it) { cand[it.id] = 1; });
    if (tx) toksOf(negFree(String(tx), true)).forEach(function (w) { RT[w] = 1; });
    var pre = Object.keys(D.m).filter(function (id) { return !cand[id] && !(fp && fp.a && fp.a[id] == null); }), SP = {};
    function spread(w) { if (w in SP) return SP[w]; var by = {}, n = 0, mx = 0; pre.forEach(function (id) { if (D.m[id][w]) { n++; var k = D.sys[id]; by[k] = (by[k] || 0) + 1; if (by[k] > mx) mx = by[k]; } }); return (SP[w] = n > 0 && mx * 2 <= n); }
    function framed(w, cid) { return FR.some(function (f) { return f.id !== cid && f.w.indexOf(w) >= 0; }); }
    return { framed: framed, low: function (w, cid, inStep) { return spread(w) || (framed(w, cid) && !(inStep && RT[w])); } };
  }
  function score(e, it, cx) {
    cx = cx || ctxOf(e, [it]);
    /* خودِ گام یا عنوانِ برگه نامِ همین نامزد را (کامل یا تکه‌ای دوواژه‌ای از آن) برده ⇒ واژه‌های همان نام کامل‌اند («(تخمینِ فرمی)» ⇄ «تخمینِ فرمی و برآوردِ مرتبهٔ بزرگی») */
    var nm = {}; if (namedIn(it.fa, anchorText(e))) toksOf(it.fa).forEach(function (x) { nm[x] = 1; });
    var ST = {}; toksOf(negFree(e.step)).forEach(function (x) { ST[x] = 1; });
    var full = function (x) { return !!nm[x] || !cx.low(x, it.id, !!ST[x]); };
    var stepHas = Object.keys(ST).some(function (x) { return !generic(x) && full(x); });
    var w = shared(needText(e), it.text), aw = shared(anchorText(e), it.text), s = w.filter(full);
    var sw = (stepHas ? shared(negFree(e.step), it.text) : aw).filter(full);
    /* دورِ ۲۷ (B27·D19): واژه‌های کاملِ مشترک با نیاز از **شرح** ِ نامزد (متن بی نامِ خودش) — برای چیرگیِ مجموعه‌ای در rank */
    var rest = String(it.text || ""), fi = rest.indexOf(String(it.fa || "")); if (it.fa && fi >= 0) rest = rest.slice(0, fi) + " " + rest.slice(fi + String(it.fa).length);
    var dsc = shared(needText(e), rest).filter(full);
    return { it: it, w: w, n: w.length, a: aw.length, s: s, sn: s.length, sa: sw.length, sw: sw, d: dsc, nm: txt(it.fa).length >= 2 && Z_IN(it.fa, anchorText(e)), st: shared(negFree(e.step), it.text), fr: w.some(function (x) { return cx.framed(x, it.id); }) };
  }
  /* همهٔ نامزدها امتیاز می‌گیرند؛ بهترین (بیشترین واژهٔ کامل، سپس لنگرِ گام، سپس همهٔ واژه‌ها).
     دورِ ۲۶ (Q7، D26-20 — oD1e): گره را واژه‌های **خودِ برگه** می‌شکستند. دو حوزهٔ هم‌شرح («آشکارسازیِ تغییرِ ماندگار (پله)…» و «تشخیصِ پلهٔ ماندگار…») با گامِ او
     دقیقاً یک‌جور می‌خواندند (همان واژهٔ گام: «پله») و اولی فقط چون «آشکارسازی» ِ عنوانِ برگه را هم داشت «رسید» شد — نه پرسید، نه نامِ دومی را برد. عنوان و «چه کم
     است» نوشتهٔ دستیارند (C3: پشتیبان، نه لنگر)، و «سه واژهٔ مشترک در برابرِ دو» هم عددی قراردادی است که صفحه با آن میانِ دو چیزِ درست برنمی‌گزیند. قاعده:
     نامزدی «به‌تنهایی روشن» است که شرطِ «رسید» را دارد (دو واژهٔ کامل، دست‌کم یکی از خودِ گام، بیش از ردشدهٔ او). **یکی** چنین است ⇒ می‌رسد (بهترینِ تنها — C26-20).
     **چند تا** چنین‌اند ⇒ گرهِ واقعی: می‌پرسد و همه را نام می‌برد — مگر گام یا عنوانِ برگه **نامِ کاملِ** دقیقاً یکی‌شان را برده باشد (tB1y: «جست‌وجوی پیشینهٔ اختراع» =
     عنوانِ برگه؛ نه تکه‌ای دوواژه‌ای از نام — tB1d). ترتیبِ نام‌بردن همان ترتیبِ جوابِ روتین است (تا «دومی» ِ او همان دومیِ جواب باشد). */
  function rank(e, C, tx) {
    var cx = ctxOf(e, C, tx), R0 = C.map(function (it) { return score(e, it, cx); }).sort(function (x, y) { return (y.sn - x.sn) || (y.sa - x.sa) || (y.n - x.n) || (y.a - x.a); });
    var b = R0[0] || null, s2 = R0[1] || null;
    var EL = R0.filter(function (x) { return x.sn >= 2 && x.sa >= 1 && x.sn > (e.rejS || 0); });
    if (EL.length) {
      var NM = EL.filter(function (x) { return x.nm; }), G = NM.length ? NM : EL;
      if (G.length === 1) return { best: G[0], second: R0.filter(function (x) { return x !== G[0]; })[0] || null, clear: true, all: R0, tie: [] };
      /* دورِ ۲۷ (C54 «بهترینِ روشنِ تنها پرسیده نمی‌شود»؛ B27·D19 — tB1z): «جستجوی پیشینهٔ اختراع» و «نوشتنِ ادعاهای ثبتِ اختراع» هر دو «اختراع» و «ثبت» ِ گامِ
         او را داشتند و گره خوانده شدند، در حالی که شرحِ اولی **هر** واژهٔ نیازی را که شرحِ دومی دارد دارد و بیشتر («پیشینه»، «پایگاه»، «محصول»). قاعده بی عدد است —
         شمول: نامزدی که واژه‌های گامِ او را دست‌کم به‌اندازهٔ هر رقیب دارد (⊇) و واژه‌های نیازِ **شرحش** (بی نامِ خودش) اکیداً شاملِ واژه‌های شرحِ هر رقیب است (⊋)
         روشن است. دو شرحِ یکسان (oD1e، tB1y، tC1t: فقط نام فرق دارد) هیچ‌کدام دیگری را شامل نمی‌شود ⇒ گرهِ واقعی می‌ماند؛ واژهٔ عنوانِ برگه که فقط در **نامِ** یکی
         هست گره را نمی‌شکند (C3، دورِ ۲۶). */
      var sup = function (a, b, strict) { return (b || []).every(function (w) { return (a || []).indexOf(w) >= 0; }) && (!strict || (a || []).length > (b || []).length); };
      var DOM = G.filter(function (x) { return G.every(function (y) { return y === x || (sup(x.d, y.d, true) && sup(x.sw, y.sw)); }); });
      if (DOM.length === 1) return { best: DOM[0], second: R0.filter(function (x) { return x !== DOM[0]; })[0] || null, clear: true, all: R0, tie: [] };
      var Z = tx ? zk(String(tx)) : "", pos = function (x) { if (!Z) return 0; var i = Z.indexOf(zk(x.it.fa)); if (i < 0) i = String(tx).indexOf(x.it.id); return i < 0 ? 1e9 : i; };
      G = G.map(function (x, i) { return { x: x, i: i, p: pos(x) }; }).sort(function (u, v) { return (u.p - v.p) || (u.i - v.i); }).map(function (u) { return u.x; });
      return { best: G[0], second: G[1], clear: false, all: R0, tie: G.slice(1) };
    }
    return { best: b, second: s2, clear: false, all: R0, tie: b && s2 && s2.sn === b.sn && s2.sa === b.sa && s2.n === b.n ? R0.filter(function (x) { return x !== b && x.sn === b.sn && x.sa === b.sa && x.n === b.n; }) : [] };
  }
  function fits(e, it) { var r = score(e, it); return r.sn >= 2 && r.sa >= 1 ? r.s : null; }
  PRE.sysFits = function (e, it) { return fits(e, it); };
  PRE.sysRank = function (e, C, tx) { var r = rank(e, C, tx); return { clear: r.clear, tie: (r.tie || []).map(function (x) { return x.it.id; }), best: r.best ? { id: r.best.it.id, n: r.best.n, a: r.best.a, w: r.best.w, sn: r.best.sn, sa: r.best.sa, s: r.best.s } : null, all: r.all.map(function (x) { return x.it.id + ":" + x.n + "/" + x.a; }), full: r.all.map(function (x) { return x.it.id + ":" + x.sn + "/" + x.sa; }) }; };
  PRE.sysToks = toksOf;
  /* نامِ فارسیِ یک قلم در متن: کلِ عنوان یا بخشی دوواژه‌ای از آن (جدا با «و»، «،»، پرانتز) — «آزمونِ فرضیه» ⊂ «استدلالِ علمی و آزمونِ فرضیه» */
  function zk(t) { return " " + String(t || "").replace(/[ً-ٰٟ]/g, "").replace(/[‌]/g, " ").replace(/ك/g, "ک").replace(/ي/g, "ی").replace(/ۀ|هٔ/g, "ه").replace(/[«»"'.,،؛:!؟?…()\[\]{}\-–—]/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function namedIn(fa0, T) {
    var Z = zk(T); if (!txt(fa0)) return false; if (Z.indexOf(zk(fa0)) >= 0) return true;
    return String(fa0).split(/\s+و\s+|[،,()\/]|\s[—–-]\s/).some(function (seg) { var z = zk(seg); return z.trim().split(" ").length >= 2 && Z.indexOf(z) >= 0; });
  }
  /* چیزهایی که جوابِ روتین نام برد و در ثبت‌گاه هست (شناسهٔ حوزه، `view`، یا نامِ فارسیِ حوزه) — فقط از بندهای بی‌نفیِ جواب */
  function namedItems(text) {
    var out = [], seen = {}, T = negFree(String(text || ""), true);
    (T.match(/\b[a-z]{1,4}_[a-z0-9_]+\b/g) || []).forEach(function (id) { if (seen[id]) return; seen[id] = 1; var it = areaItem(id); if (it) out.push(it); });
    (T.match(/(?:view\s*[=:]\s*|`)([a-z][a-z0-9_]{1,30})`?/g) || []).forEach(function (m) { var id = m.replace(/^(?:view\s*[=:]\s*|`)/, "").replace(/`$/, ""); if (seen["v:" + id] || !(A.V && typeof A.V[id] === "function")) return; seen["v:" + id] = 1; out.push(viewItem(id)); });
    try { (A.SYST && A.SYST.areas ? A.SYST.areas() : []).forEach(function (x) { var id = x.a && x.a.id; if (!id || seen[id] || !namedIn(x.a.fa, T)) return; seen[id] = 1; var it = areaItem(id); if (it) out.push(it); }); } catch (e) { }
    return out;
  }
  /* قرنطینه (دورِ ۲۴، R1؛ docs/overhaul/REMOVAL_CANDIDATES.md): هم‌خوانی و نام‌خوانیِ دورِ ۲۳ — در دسترس، صدا زده نمی‌شود. حذف فقط با تأییدِ مالک. */
  PRE.R24_QUARANTINE = {
    fits23: function (e, it) { var A0 = {}, out = {}; toksOf([e.step, e.title, e.miss != null ? e.miss : e.need].join(" ")).forEach(function (w) { A0[w] = 1; }); toksOf(it.text).forEach(function (w) { if (A0[w] && !dfWide(w)) out[w] = 1; }); var w2 = Object.keys(out); return w2.length >= 2 ? w2 : null; },
    namedItems23: function (text) { var out = [], seen = {}, T = String(text || "");
      (T.match(/\b[a-z]{1,4}_[a-z0-9_]+\b/g) || []).forEach(function (id) { if (seen[id]) return; seen[id] = 1; var it = areaItem(id); if (it) out.push(it); });
      (T.match(/(?:view\s*[=:]\s*|`)([a-z][a-z0-9_]{1,30})`?/g) || []).forEach(function (m) { var id = m.replace(/^(?:view\s*[=:]\s*|`)/, "").replace(/`$/, ""); if (seen["v:" + id] || !(A.V && typeof A.V[id] === "function")) return; seen["v:" + id] = 1; out.push(viewItem(id)); });
      return out; },
    /* قرنطینه (دورِ ۲۵، P3): امتیازِ هم‌وزنِ دورِ ۲۴ — «رسید» با هر دو واژهٔ غیرعام */
    rank24: function (e, C) { var R0 = C.map(function (it) { var w = shared(needText(e), it.text); return { it: it, w: w, n: w.length, a: shared(anchorText(e), it.text).length }; }).sort(function (x, y) { return (y.n - x.n) || (y.a - x.a); }), b = R0[0] || null, s2 = R0[1] || null; return { best: b, second: s2, clear: !!(b && b.n >= 2 && b.a >= 1 && !(s2 && s2.n === b.n)), all: R0 }; },
    /* قرنطینه (دورِ ۲۶، Q7): رتبه‌بندیِ دورِ ۲۵ — «رسید» برای بیشترین واژهٔ کامل، گره فقط با شمارِ برابر (واژه‌های خودِ برگه گره را می‌شکستند: D26-20) */
    rank25: function (e, C, tx) { var cx = ctxOf(e, C, tx), R0 = C.map(function (it) { return score(e, it, cx); }).sort(function (x, y) { return (y.sn - x.sn) || (y.sa - x.sa) || (y.n - x.n) || (y.a - x.a); }), b = R0[0] || null, s2 = R0[1] || null;
      return { best: b, second: s2, clear: !!(b && b.sn >= 2 && b.sa >= 1 && !(s2 && s2.sn === b.sn && s2.sa === b.sa) && b.sn > (e.rejS || 0)), all: R0, tie: b && s2 && s2.sn === b.sn && s2.sa === b.sa && s2.n === b.n ? R0.filter(function (x) { return x !== b && x.sn === b.sn && x.sa === b.sa && x.n === b.n; }) : [] }; },
    stepNow23: function (s, g) { var now = ((s && s.steps || []).filter(function (x) { return x && x.s === "now"; })[0] || {}).t || ""; return txt(g && g.step) ? clip(g.step, 200) : now ? clip(now, 200) : clip((g && g.title) || "", 200); }
  };
  PRE.sysNamed = function (t) { return namedItems(t).map(function (it) { return it.kind + ":" + it.id; }); };
  /* حوزه‌هایی که تشخیصِ افتراقی کنار گذاشت: شناسه یا نامِ فارسی در why_not، و شناسه‌هایی که «چه کم است» با آن‌ها مقایسه کرد */
  var RULE_CL = /(?:^|[\s‌])(?:فقط|نه|نیست|ندارد|ندارند|هیچ|هیچ‌کدام)(?=[\s‌]|$)|نمی[‌\s]?\S/;
  function ruledOf(whyNot, other) {
    var o = {}, W = String(whyNot || ""), M = String(other || "");
    (W.match(/\b[a-z]{1,4}_[a-z0-9_]+\b/g) || []).forEach(function (id) { o[id] = 1; });
    /* شاهد و «چه کم است»: فقط شناسه‌ای که در بندِ مقایسه/نفی آمده («pr_x فقط … را می‌گوید»، «هیچ‌کدام … ندارد») — نه «کنارِ pr_y» */
    M.split(/[؛;.\n]+/).forEach(function (cl) { if (!RULE_CL.test(cl)) return; (cl.match(/\b[a-z]{1,4}_[a-z0-9_]+\b/g) || []).forEach(function (id) { o[id] = 1; }); });
    if (txt(W)) try { (A.SYST && A.SYST.areas ? A.SYST.areas() : []).forEach(function (x) { if (x.a && x.a.id && namedIn(x.a.fa, W)) o[x.a.id] = 1; }); } catch (e) { }
    return Object.keys(o);
  }
  PRE.sysRuled = ruledOf;
  /* متنِ ثبت‌شدهٔ برگه (یادداشتِ نخست) ⇒ «چرا نه بقیه» و «چه کم است» برای مدخل‌هایی که پیش از این دور ساخته شدند */
  function filingParts(t) {
    var T = String(t || ""), wn = /چرا نه بقیه — ([\s\S]*?)(?: · شاهد — |\n|$)/.exec(T), ev = / · شاهد — ([\s\S]*?)(?: · اطمینان|\n|$)/.exec(T), ms = /■ دقیقاً چه کم است: ([^\n]*)/.exec(T), kd = /نوع: (build|priority|fix)/.exec(T);
    return { whyNot: wn ? wn[1] : "", other: kd && kd[1] === "priority" ? "" : [ev ? ev[1] : "", ms ? ms[1] : ""].join(" ، ") };
  }
  var PAGE_NOTE = /^\s*\[دستیار\s*·/;
  /* فقط جوابِ روتین: نه متنِ خودِ برگه، نه یادداشت‌های خودِ صفحه */
  function replyNotes(rep) {
    var N = (rep && rep.notes) || [], body = txt(rep && rep.text);
    return N.filter(function (n, i) { var t = txt(n && n.text); if (!t) return false; if (PAGE_NOTE.test(t)) return false; if (body && t === body) return false; if (i === 0 && n.by === "owner" && !REPLY23_ANY.test(t)) return false; return true; });
  }
  var REPLY23_ANY = /پاسخ[\s‌]*به[\s‌]*برگه/;
  PRE.sysReplies = function (rep) { return replyNotes(rep).map(function (n) { return n.id || ""; }); };
  function sysStores() {
    var out = [];
    S.all("eprog").forEach(function (pg) { var X = pg && pg.solve && pg.solve.live && pg.solve.live.pre22; if (X && ((X.sys || []).length || (X.sysPend || []).length)) out.push({ sc: { pid: String(pg.id).replace(/^eprog_/, "") }, X: X, put: function () { S.put(pg); } }); });
    S.all("achat").forEach(function (se) { var P = (se.coach && se.coach.pre22) || {}; Object.keys(P).forEach(function (k) { var Y = P[k]; if (Y && !Y.movedTo && ((Y.sys || []).length || (Y.sysPend || []).length)) out.push({ sc: { sess: se.id, pk: k, s: se }, X: Y, put: function () { S.put(se); } }); }); });
    return out;
  }
  PRE.sysAll = function () { var L = []; sysStores().forEach(function (o) { (o.X.sys || []).forEach(function (e) { L.push({ sc: o.sc, e: e }); }); }); return L; };
  function sessOf(e) { var se = e.sess && S.get(e.sess); return se && se.type === "achat" ? se : null; }
  function shE(e) { var se = sessOf(e); return shoma(se); }
  function sysMsg(e, text) { var se = sessOf(e); if (!se) return; se.msgs = se.msgs || []; se.msgs.push({ role: "sys", at: nowIso(), text: text, k23: e.id }); S.put(se); }
  /* رویدادهای یک مدخل به ترتیبِ زمان: هیچ رویدادی پیش از رویدادِ قبلیِ همان مدخل نمی‌نشیند (B24·D18 — ساعتِ صفحه‌ای که عقب رفت) */
  function evAtFor(e, k, um) {
    if (k === "wait") return e.waitAt || (um && um.at) || nowIso();
    var t = nowIso(); if (e.lastEvAt && String(e.lastEvAt) >= t) t = new Date(Date.parse(e.lastEvAt) + 1000).toISOString(); e.lastEvAt = t; return t;
  }
  function swEv(sc, e, k, title, lines, out, idk) {
    if (!A.EVLOG || !A.EVLOG.add) return; var se = sessOf(e), um = null;
    if (k === "wait" && se) um = ((se.msgs || []).filter(function (m) { return isUser(m) && mid(m) === e.msg; })[0]) || null;
    var at = evAtFor(e, k, um); if (k === "wait") { if (!e.waitAt) e.waitAt = at; if (!e.lastEvAt || e.lastEvAt < at) e.lastEvAt = at; }
    try { evHome(sc, e); } catch (er) { }
    try { A.EVLOG.add(Object.assign(evScope(sc), { id: "sys23_" + e.id + "_" + (idk || k), k: "sys" + k, at: at, title: title, lines: lines, out: out || "", src: um ? { sess: se.id, mid: mid(um), text: um.text, at: um.at || "", title: se.title || "" } : (k === "wait" && e.waitSrc ? e.waitSrc : null), by: "page" })); } catch (er) { }
    if (k === "wait" && um) e.waitSrc = { sess: se.id, mid: mid(um), text: um.text, at: um.at || "", title: se.title || "" };
  }
  /* دورِ ۲۵ (P3، B25·D19 — «⏸ منتظرِ برگهٔ #۱۰۱» دو بار در 📜 و 🧭): مدخلی که در مسئلهٔ گفت‌وگو ساخته شد و با پشته به مسئلهٔ زنده رفت، رویدادهایش در دفترِ
     سشن مانده بود و نوشتنِ بعدی همان شناسه را در دفترِ مسئله می‌ساخت — دو سطر با دو سرانجام. رویدادهای همان مدخل با خودش می‌آیند (یک دفتر، یک سطر). */
  function evHome(sc, e) {
    if (!sc.pid || !e.sess) return; var se = S.get(e.sess); if (!se || !(se.evlog || []).length) return;
    var P = (se.coach && se.coach.pre22) || {}; if (Object.keys(P).some(function (k) { var Y = P[k]; return Y && !Y.movedTo && (Y.sys || []).some(function (x) { return x.id === e.id; }); })) return;   // مدخلِ هم‌شناسهٔ مسئلهٔ گفت‌وگوی دیگری که هنوز همان‌جاست
    var pre = "sys23_" + e.id + "_", since = String(e.waitAt || e.at || ""), mv = se.evlog.filter(function (x) { return x && String(x.id).indexOf(pre) === 0 && !x.pid && String(x.at || "") >= since; }); if (!mv.length) return;
    se.evlog = se.evlog.filter(function (x) { return mv.indexOf(x) < 0; }); S.put(se);
    var pg = S.get("eprog_" + sc.pid); if (!pg) return; var so = pg.solve = pg.solve || {}, L0 = so.live = so.live || {}, EL = L0.evlog = L0.evlog || [], have = {}; EL.forEach(function (x) { have[x.id] = 1; });
    mv.forEach(function (x) { if (!have[x.id]) EL.push(Object.assign({}, x, { pid: sc.pid, sess: "" })); }); S.put(pg);
  }
  /* رویدادِ «⏸ منتظر» در 📜 سرانجامِ کنونی را دارد (D24-8) و نامِ گامِ کنونی را (A24-15) — همان شناسه، همان زمان، دوباره‌نویسی */
  var WOUT = { wait: "منتظر", arrived: "رسید", resumed: "رسید — همان گام از سر گرفته شد", other: "از راهِ دیگری برداشته شد", declined: "برگه بی ساختن بسته شد — راهِ دیگر", moot: "مسئله پیش از رسیدن بسته شد" };
  function waitEv(sc, e) {
    var out = e.otherVia37 && A.DS37 && A.DS37.on() ? A.DS37.toolDoneFa(e.otherTool37) : WOUT[e.state] || "منتظر"; if ((e.state === "arrived" || e.state === "resumed") && e.how === "ask") out = out.replace(/^رسید/, "رسید (تأییدِ تو)");
    if (e.state === "wait" && (e.checks || []).some(function (c) { return c.mismatch; })) out = "منتظر — پاسخِ آمده گام را جواب نداد؛ برگه دوباره باز شد";
    if (backNow(e)) out = "منتظر — به گفتهٔ خودش «" + clip(e.backBy.fa, 50) + "» همان نبود؛ برگه دوباره باز شد";
    if (e.state === "wait" && e.ask) out = (e.ask.alt || []).length ? (e.ask.unc ? "منتظر — چند ابزار آمد و هیچ‌کدام روشن نیست؛ پرسیدم کدام همان است" : "منتظر — دو ابزارِ هم‌امتیاز آمد؛ پرسیدم کدام همان است") : "منتظر — ابزاری آمد؛ پرسیدم همان است یا نه";
    /* دورِ ۲۶ (U63 = B26x·D30): تکه‌ای که پس از بستنِ مسئله آمد «گام» ِ آن مسئله نیست و چیزی «از سر گرفته» نمی‌شود — مسئله بسته می‌ماند */
    swEv(sc, e, "wait", "⏸ منتظرِ برگهٔ " + nn(e) + ": «" + clip(e.step, 70) + "»", ["کمبودِ سامانه: «" + clip(e.title, 120) + "»" + (e.area ? " · قلمرو: " + e.area : ""), e.late ? "تکه‌ای پس از بستنِ مسئله — مسئله بسته می‌ماند؛ وقتی ساخته شد، صفحه خودش می‌فهمد، می‌سنجد که همین تکه را جواب می‌دهد و در «امروز» خبر می‌دهد" : "بقیهٔ کار ادامه دارد — وقتی ساخته شد، صفحه خودش می‌فهمد، می‌سنجد که همین گام را جواب می‌دهد و همین گام از سر گرفته می‌شود"], out);
  }
  PRE.sysWaitEv = waitEv;
  function nn(e) { return e.number ? "#" + fa(e.number) : "برگهٔ محلی"; }
  function closedProb(sc) { if (!sc.pid) return false; var pg = S.get("eprog_" + sc.pid), L = pg && pg.solve && pg.solve.live; return !!(L && (L.state === "solved" || L.state === "abandoned")) || solved(sc); }
  /* ---------- دورِ ۲۶ (Q7 — پرداختِ حلقهٔ قلمرو) ----------
     • هر رسیدن و هر پرسش رویدادِ خودش را در 📜 دارد (U58 = B26·D27، U62 = B26x·D29): شناسه‌های `sys23_<sw>_back|ask|resume` یکتا نبودند و رسیدنِ دوم (پس از «نه» و
       پس‌گرفتنش) رسیدنِ نخست را دوباره‌نویسی می‌کرد — ردِ او **پیش از** تنها «🛎 ابزارِ لازم آمد» دیده می‌شد. حالا back، back2، …؛ ask، ask2، …؛ و سرانجامِ رویدادِ
       پیشین با آنچه پس از آن شد به‌روز می‌شود («پس گرفته شد — به گفتهٔ خودش همان نبود»، «جواب: همان است»).
     • برگه‌ای که خودِ صفحه با یادداشتش دوباره باز کرد، وقتی نیازِ گام جواب گرفت با یادداشت بسته می‌شود (U59 = B26x·D25، A26-35، D26-21): `e.openBy`. بستن = تیکِ
       «approved» ِ میزبان فقط با تأییدِ خودِ او (how=ask)؛ رسیدنِ سنجیدهٔ صفحه فقط یادداشت می‌گذارد و بستن با روتینِ مالک می‌ماند.
     • فهرستِ «برگه‌های باز» ِ پرامپت (AS._sheets، حافظهٔ دو دقیقه‌ایِ a26) پس از هر یادداشت/بستنِ خودِ صفحه همان‌جا به‌روز می‌شود (D26-22). */
  function nOf(e, f) { return (e.checks || []).filter(f).length; }
  function idN(base, n) { return n > 1 ? base + n : base; }
  function evOut(sc, e, idk, out) {
    try { if (!idk || !A.EVLOG || !A.EVLOG.of) return; var id = "sys23_" + e.id + "_" + idk, x = A.EVLOG.of(evScope(sc)).filter(function (y) { return y.id === id; })[0]; if (!x || x.out === out) return;
      A.EVLOG.add(Object.assign({}, x, evScope(sc), { out: out, sign: x.mind })); } catch (er) { }
  }
  function sheetSeen(e, st) { try { (AS._sheets || []).forEach(function (x) { if (x && String(x.number) === String(e.number)) x.status = st; }); } catch (er) { } }
  function sheetClose(o, e, it, conf) {
    var custom = e.closeNote || ""; delete e.closeNote;
    if (!e.openBy || !e.sheet || !(A.HOST && A.HOST.note)) return false;
    delete e.openBy;
    var can = !!conf && typeof A.HOST.status === "function";
    var note = (custom || "[دستیار · حلقهٔ قلمرو — نیازِ گام جواب گرفت]\n«" + clip(it.fa, 80) + "» همان چیزی است که گامِ «" + e.step + "» لازم داشت (" + (conf ? "به گفتهٔ خودِ کاربر" : "سنجشِ صفحه با ثبت‌گاهِ تازه") + "). یادداشتِ پیشینِ «جواب نداد» دیگر برقرار نیست؛ این گام دیگر منتظرِ این برگه نیست.") +
      (can ? "\nبرگه با همین یادداشت بسته شد (تأییدِ خودِ کاربر)." : "\nاین گام چیزی از این برگه کم ندارد؛ بستنِ برگه با روتینِ مالک است.");
    Promise.resolve(A.HOST.note(e.sheet, note)).then(function () {
      if (!can) return; return Promise.resolve(A.HOST.status(e.sheet, "approved")).then(function () { e.sheetClosedAt = nowIso(); sheetSeen(e, "approved"); o.put(); });
    }).then(null, function () { if (can) { sheetSeen(e, "open"); sysMsg(e, "⚠️ بستنِ برگهٔ " + nn(e) + " نشد — برگه باز مانده، ولی گامِ «" + clip(e.step, 70) + "» دیگر منتظرش نیست."); } });
    sheetSeen(e, can ? "approved" : "open");
    return can;
  }
  function arrive(o, e, it, how, w, extra) {
    var also = e._also || []; delete e._also;   // دورِ ۲۷ (B27·D16): هر نامزدی که با همین رسیدن سنجیده شد در 📜 (سطرِ «سنجش») سرانجامِ دیدنی دارد — در گفت‌وگو پیشنهاد نمی‌شود
    if (also.length) extra = (extra || "") + " — «" + also.map(function (x) { return clip(x, 50); }).join("» و «") + "» هم آمد و سنجیده شد؛ برای این گام کمتر می‌خواند";
    var conf = how === "ask", pa = e.ask && e.ask.id ? e.ask : null; e.state = "arrived"; e.arrivedAt = nowIso(); e.how = how; e.tool = { kind: it.kind, id: it.id, fa: clip(it.fa, 80), go: it.go, text: clip(it.text, 600), sn: conf ? ((e.ask || {}).sn || 0) : (w || []).length, key: conf ? curMsgKey() : "" }; delete e.ask; delete e.backBy; delete e.lastRej;
    (e.checks = e.checks || []).push({ at: nowIso(), ok: true, how: how, item: it.kind + ":" + it.id, reason: (conf ? "«" + clip(it.fa, 60) + "» — خودش تأیید کرد که همان ابزارِ گامِ «" + clip(e.step, 60) + "» است" : "«" + clip(it.fa, 60) + "» با نیازِ گامِ «" + clip(e.step, 60) + "» هم‌خوان است — واژه‌های مشترک: " + w.slice(0, 6).map(function (x) { return "«" + x + "»"; }).join("، ")) + (extra || "") });
    if (pa) evOut(o.sc, e, pa.evk || "ask", "جواب: همان است — «" + clip(it.fa, 50) + "»");
    e.backK = idN("back", nOf(e, function (c) { return c.ok === true; }));
    swEv(o.sc, e, "back", "🛎 ابزارِ لازم آمد: «" + clip(it.fa, 60) + "»", [(e.late ? "تکهٔ منتظر: «" : "گامِ منتظر: «") + clip(e.step, 120) + "»", "برگهٔ " + nn(e) + (how === "sheet" ? " — بسته شد با «پاسخ به برگهٔ دستیار " + nn(e) + "»" : how === "ask" ? " — پرسیدم و خودش گفت همان است" : " — ثبت‌گاهِ سامانه تازه شد"), "سنجش: " + e.checks[e.checks.length - 1].reason], "از سر گرفتنِ همان گام", e.backK);
    waitEv(o.sc, e);
    var sh = shE(e), closed = sheetClose(o, e, it, conf);
    sysMsg(e, "🛎 ابزارِ لازم آمد: «" + clip(it.fa, 60) + "» (برگهٔ " + nn(e) + ") — " + (conf ? (sh ? "گفتید همان است" : "گفتی همان است") : "سنجیدم که نیازِ گامِ «" + clip(e.step, 70) + "» را جواب می‌دهد") + "؛ همان گام را از سر می‌گیریم." + (closed ? " زیرِ برگه نوشتم و برگه را بستم." : ""));
    stepsSync(e);
    o.put();
  }
  /* نه روشن، نه صفر ⇒ پیش از از سر گرفتن از خودِ او (وضع «منتظر» می‌ماند تا جواب دهد) */
  function setAlso(e, r) { e._also = (r.all || []).filter(function (x) { return x !== r.best && (x.n >= 1 || x.a >= 1); }).map(function (x) { return x.it.fa; }); }
  function candOf(x) { return { id: x.it.id, kind: x.it.kind, fa: clip(x.it.fa, 80), go: x.it.go, text: clip(x.it.text, 600), sn: x.sn || 0, w: x.w || [] }; }
  /* دورِ ۲۸ (R7، A28-32 tA1؛ بانکِ مالک ۵۶): دو نامزدِ هم‌امتیاز با نامِ یکسان («ثبتِ اختراع و جست‌وجوی سابقه» و «ثبتِ اختراع و جست‌وجوی سابقه») — او نمی‌توانست یکی را
     با نام برگزیند و دکمه‌ها هم یکی بودند. نامِ نمایشیِ هر نامزد: نامِ خودش؛ اگر نامِ نامزدِ دیگری عینِ آن است، واژه‌هایی از شرحِ خودش که در شرحِ آن دیگری نیست (تا سه
     واژه، بی واژهٔ لاتین) و همیشه شمارهٔ ترتیبش در همین پرسش («اولی/دومی» — همان که tiePick می‌خواند، C81). نام و شرحِ یکسان ⇒ فقط شماره (چیزِ دیگری برای جدا کردن نیست). */
  var ORDFA28 = ["اولی", "دومی", "سومی", "چهارمی"];
  function tieLabels28(C) {
    return C.map(function (c, i) { var f = clip(c.fa, 60), twin = C.filter(function (c2, j) { return j !== i && zk(c2.fa) === zk(c.fa); }); if (!twin.length) return f;
      var mine = rawW(c.text).filter(function (w) { return w.length >= 4 && !/[a-zA-Z]/.test(w) && rawW(c.fa).indexOf(w) < 0; }), oth = twin.map(function (c2) { return rawW(c2.text); });
      var d = mine.filter(function (w, k) { return mine.indexOf(w) === k && oth.every(function (L) { return L.indexOf(w) < 0; }); }).slice(0, 3);
      return f + " (" + (d.length ? "با «" + d.join(" ") + "» — " : "") + (ORDFA28[i] || fa(i + 1)) + ")"; }); }
  PRE.sysTieLabels = function (e) { return tieLabels28(tieCands(e)); };
  /* C129: نام و شرحِ یکسان ⇒ «گویا تکراری‌اند» و پرسیدنِ یکی‌کردن؛ «یکی‌اند/تکراری‌اند» ِ او یعنی همان یکی (نخستین) می‌رسد */
  function dupTie28(C) { return C.length > 1 && C.every(function (c) { return zk(c.fa) === zk(C[0].fa) && zk(c.text) === zk(C[0].text); }); }
  var MERGE28 = /(?:^|[\s‌])(?:یکی(?:‌اند|اند|ن|ه|ست|ند|[\s‌]+هستن(?:د)?)|تکراری(?:‌اند|اند|ن|ه)?|هر[\s‌]*دو[\s‌]*(?:یکی|همون|همان))(?![آ-ی])/;
  /* دورِ ۳۱ (loop، C31-12 — C tC1 روزِ ۶): دو حوزهٔ تازه آمد و هیچ‌کدام «به‌تنهایی روشن» نبود؛ صفحه فقط آنی را پرسید که واژهٔ مشترکِ بیشتری داشت («تخمینِ اندازهٔ
     بازار»، به خاطرِ «قیمت» ِ شرحش) و نامزدِ دیگر («اعتبارسنجیِ ایده با مشتری: رفتارِ گذشته، نه نظر») را هرگز نام نبرد — شمردنِ واژه میانِ دو نامزدِ ناروشن همان
     «عددِ قراردادی» است که C3 رد می‌کند. قاعده: وقتی بهترین روشن نیست، هر نامزدِ دیگری که خودش شرطِ پرسیدن را دارد (دست‌کم یک واژهٔ مشترک با نیازِ گام، حتی فقط با متنِ
     برگه — همان قاعدهٔ B27·D16 ِ پایین؛ `canAsk`) در همان پرسش نام برده می‌شود (Q7: «گرهِ واقعی با نامِ هر دو پرسیده می‌شود»)؛ صفحه میانشان برنمی‌گزیند. برچسبِ چنین پرسشی «هم‌امتیاز» نیست (`ask.unc`). */
  function uncAlts(e, r, canAsk) {
    if (!r || r.clear || !r.best || (r.tie || []).length || typeof canAsk !== "function") return [];
    var RL = ruledFor(e);
    return (r.all || []).filter(function (x) { return x !== r.best && x.it && RL.indexOf(x.it.id) < 0 && (e.asked || []).indexOf(x.it.id) < 0 && canAsk(x); });
  }
  function askFit(o, e, r, how, unc) {
    if (unc && unc.length && !(r.tie || []).length) r = Object.assign({}, r, { tie: unc, unc: true });
    var it = r.best.it, TI = (r.tie || []), L28 = tieLabels28([it].concat(TI.map(function (x) { return x.it; }))), mL = L28[0];
    e.ask = { id: it.id, kind: it.kind, fa: clip(it.fa, 80), faL: mL, go: it.go, text: clip(it.text, 600), how: how, w: r.best.w, sn: r.best.sn || 0, at: nowIso(), key: "", n: 0, alt: L28.slice(1), alts: TI.map(candOf) }; if (r.unc) e.ask.unc = 1; delete e.backBy;
    TI.forEach(function (x) { if ((e.asked = e.asked || []).indexOf(x.it.id) < 0) e.asked.push(x.it.id); });
    var altT = e.ask.alt.length ? (r.unc ? " (همراهِ «" + e.ask.alt.join("» و «") + "» آمد — هر کدام با این گام هم‌واژه است و هیچ‌کدام روشن نیست)" : " (هم‌امتیاز با «" + e.ask.alt.join("» و «") + "» آمد — اگر این نیست و آن است، همان را بگو)") : "";
    /* دورِ ۲۶ (بانکِ R26 #184، D26-19): دلیل واژهٔ خودِ گامِ او را از واژهٔ متنِ برگه جدا می‌گوید؛ و گرهِ واقعی «روشن هم‌خوان نیست» نیست — هر دو می‌خوانند و صفحه برنمی‌گزیند */
    var qw = function (L) { return L.slice(0, 4).map(function (x) { return "«" + x + "»"; }).join("، "); }, stW = r.best.st || [], shW = (r.best.w || []).filter(function (x) { return stW.indexOf(x) < 0; });
    var wT = !stW.length && !shW.length && (r.best.fw || []).length ? " (فقط واژه‌های قابِ خودِ برگه مشترک است: " + qw(r.best.fw) + " — صفحه از آن داوری نمی‌کند)" : stW.length || shW.length ? " (" + [stW.length ? "واژهٔ مشترک با خودِ گام: " + qw(stW) : "", shW.length ? (stW.length ? "با متنِ برگه: " : "واژهٔ مشترک فقط با متنِ برگه: ") + qw(shW) : ""].filter(Boolean).join("؛ ") + ")" : "";
    (e.checks = e.checks || []).push({ at: nowIso(), ok: null, ask: true, how: how, item: it.kind + ":" + it.id, reason: (e.ask.alt.length && (r.best.sn || 0) >= 2 ? "«" + mL + "» و «" + e.ask.alt.join("» و «") + "» هر کدام به‌تنهایی با نیازِ گامِ «" + clip(e.step, 60) + "» می‌خواند" + wT + " — صفحه میانشان برنمی‌گزیند؛ از خودش می‌پرسم کدام"
      : "«" + mL + "» با نیازِ گامِ «" + clip(e.step, 60) + "» روشن هم‌خوان نیست" + wT + (e.ask.alt.length ? (r.unc ? " — «" + e.ask.alt.join("» و «") + "» هم آمد و آن هم روشن نیست؛ صفحه میانشان برنمی‌گزیند" : " — هم‌امتیاز با «" + e.ask.alt.join("» و «") + "»") : "") + " — از خودش می‌پرسم") });
    e.ask.evk = idN("ask", nOf(e, function (c) { return c.ask; }));
    swEv(o.sc, e, "ask", "❓ برگهٔ " + nn(e) + " جواب گرفت: «" + mL + "»" + (e.ask.alt.length ? " یا «" + e.ask.alt.join("» یا «") + "» — کدام همان ابزارِ گام است؟" : " — همان ابزارِ گام است؟"), [(e.late ? "تکهٔ منتظر: «" : "گامِ منتظر: «") + clip(e.step, 120) + "»", "سنجش: " + e.checks[e.checks.length - 1].reason], "پرسیدم؛ تا جوابش گام منتظر می‌ماند", e.ask.evk);
    waitEv(o.sc, e);
    var sh = shE(e);
    var CC28 = [it].concat(TI.map(function (x) { return x.it; })), dup28 = dupTie28(CC28), tw28 = CC28.map(function (c, i) { return CC28.some(function (c2, j) { return j !== i && zk(c2.fa) === zk(c.fa) && zk(c2.text) === zk(c.text); }) ? L28[i] : ""; }).filter(Boolean);
    if (dup28) altT += " — نام و شرحِ هر دو یکی است؛ گویا تکراری‌اند. اگر برای " + (shE(e) ? "شما" : "تو") + " یکی‌اند، بگو «یکی‌اند» تا یکی شمرده شوند؛ وگرنه «اولی» یا «دومی»";
    else if (tw28.length) altT += " — «" + tw28.join("» و «") + "» نام و شرحِ یکسان دارند؛ گویا تکراری‌اند (برای انتخاب، شماره‌شان را بگو)";
    sysMsg(e, "❓ برگهٔ " + nn(e) + " جواب گرفت: «" + mL + "»" + altT + (e.ask.alt.length ? ". میانِ این‌ها برنمی‌گزینم — نامِ همان را که گامِ «" + clip(e.step, 70) + "» لازم داشت " + (sh ? "بگویید" : "بگو") + " (یا «هیچ‌کدام»)؛ تا آن وقت گام منتظر می‌ماند."
      : ". مطمئن نیستم همان چیزی باشد که گامِ «" + clip(e.step, 70) + "» لازم داشت — پیش از ادامه از " + (sh ? "شما" : "تو") + " می‌پرسم؛ تا آن وقت گام منتظر می‌ماند."));
    o.put();
  }
  /* ناهم‌خوانی ⇒ ثبت، خطِ صفحه، یادداشت زیرِ برگه (دوباره باز)، گام منتظر می‌ماند */
  function mismatch(o, e, built, why, byHer, herWhy, cameOv) {
    (e.checks = e.checks || []).push({ at: nowIso(), ok: false, mismatch: true, byHer: !!byHer, built: built.map(function (it) { return it.kind + ":" + it.id; }), reason: why });
    var nM = (e.checks || []).filter(function (c) { return c.mismatch; }).length;
    /* دورِ ۲۶ (بانکِ R26 #193 = A26-39): هر سطرِ وارسی در 📜 می‌گوید **آن بار** چه آمد — نه چند سطرِ یکسانِ «پاسخِ روتین همین گام را جواب نداد» */
    var cameT = cameOv != null ? cameOv : built.length ? "«" + built.slice(0, 2).map(function (it) { return clip(it.fa, 40); }).join("» و «") + "» آمد — " : byHer ? "" : "جوابی بی نامِ ابزار آمد — ";
    swEv(o.sc, e, "mis", "⚠️ وارسیِ برگهٔ " + nn(e) + ": " + cameT + (byHer ? "به گفتهٔ خودش" : "پاسخِ روتین") + " همین گام را جواب نداد", [why], "برگه دوباره باز شد؛ گام منتظر می‌ماند", nM > 1 ? "mis" + nM : "mis");
    waitEv(o.sc, e);
    if (e.sheet && A.HOST && A.HOST.note) Promise.resolve(A.HOST.note(e.sheet, "[دستیار · وارسیِ برگه — حلقهٔ قلمرو]\n" + why + ".\nگامِ منتظر: «" + e.step + "»؛ نیاز: «" + clip(e.need, 600) + "».\nاین یادداشت برگه را دوباره باز کرد (روال: همان «هماهنگی میانِ روتین‌ها»).")).then(null, function () { });
    if (e.sheet && A.HOST && A.HOST.note) { e.openBy = nowIso(); sheetSeen(e, "open"); }   // دورِ ۲۶: این برگه را خودِ صفحه باز کرد ⇒ وقتی نیاز جواب گرفت خودش می‌بندد
    /* دورِ ۲۵ (B25·D18): خطِ ⚠️ هر بار دلیلِ همان بار را برای خودِ او می‌گوید (چه آمد و چرا جوابِ این گام نیست) — نه یک جملهٔ یکسان */
    sysMsg(e, "⚠️ پاسخِ " + (byHer ? "آمده" : "روتین") + " زیرِ برگهٔ " + nn(e) + " به گامِ «" + clip(e.step, 70) + "» جواب نداد" + (byHer ? " (" + (shE(e) ? "گفتید" : "گفتی") + " همان نیست)" : "") + (herWhy ? " — " + herWhy : "") + " — زیرِ برگه نوشتم و دوباره باز شد؛ گام " + (byHer && herWhy ? "دوباره " : "") + "منتظر می‌ماند.");
    o.put();
  }
  function ruledFor(e) { return (e.ruled || []).concat(e.rejected || []).concat(e.passed || []); }
  /* دورِ ۲۶ (D26-19 — oD1r، oD1n): دلیلِ «جواب نداد» می‌گفت «با نیازِ این گام فقط در «پایه» مشترک است» — «پایه» در گامِ او نبود؛ از «آستانه بر پایهٔ نویز» ِ متنِ
     برگه (نوشتهٔ دستیار) می‌آمد. دلیلی که به او گفته می‌شود واژهٔ **خودِ گامِ او** را از واژهٔ متنِ برگه جدا می‌کند و چیزی را به او نسبت نمی‌دهد که نگفته. */
  function herShare(b) {
    var q = function (L) { return L.slice(0, 3).map(function (x) { return "«" + x + "»"; }).join("، "); };
    if (!b || !b.n) return "؛ با نیازِ این گام هیچ واژهٔ مشترکی ندارد";
    var st = b.st || [], rest = b.w.filter(function (x) { return st.indexOf(x) < 0; });
    if (st.length) return "؛ با خودِ این گام فقط در " + q(st) + " مشترک است — برای جواب‌دادنِ کارِ این گام کافی نیست";
    return "؛ با خودِ این گام هیچ واژهٔ مشترکی ندارد (فقط با متنِ برگه در " + q(rest) + ")";
  }
  /* دورِ ۲۶ (Q7، C36؛ بانکِ R26 #190): گامی که منتظرِ برگه بود و مسئله‌اش پیش از رسیدنِ ابزار بسته شد «مسئله بسته شد» می‌گرفت و دیگر هیچ‌وقت دیده نمی‌شد — اگر
     ابزار بعداً می‌آمد او هرگز نمی‌فهمید. حالا همان مدخل دیده می‌شود: ابزاری که **به‌تنهایی روشن** است ⇒ یک خبر (گفت‌وگو، 📜، «امروز»). مسئله خودبه‌خود باز نمی‌شود
     (C36): سطرِ «امروز» پیشنهاد می‌کند و او تصمیم می‌گیرد. چیزِ ناروشن یا گره برای مسئلهٔ بسته پرسشی نمی‌سازد. */
  function mootWatch(o, e) {
    if (e.mootTool || !e.fp) return false;
    var RL = ruledFor(e), C = regDiff(e.fp).filter(function (it) { return RL.indexOf(it.id) < 0; }); if (!C.length) return false;
    var ck = C.map(function (it) { return it.id; }).join("|"); if (e.mootSeen === ck) return false; e.mootSeen = ck;   // همان ثبت‌گاه دوباره سنجیده نمی‌شود
    var r = rank(e, C); if (!r.clear) return false;
    var it = r.best.it, sh = shE(e), ttl = clip(scTitle(o.sc), 50) || "مسئله";
    e.mootTool = { kind: it.kind, id: it.id, fa: clip(it.fa, 80), go: it.go, at: nowIso() };
    (e.checks = e.checks || []).push({ at: nowIso(), ok: true, how: "registry", afterClose: true, item: it.kind + ":" + it.id, reason: "«" + clip(it.fa, 60) + "» با نیازِ گامِ «" + clip(e.step, 60) + "» هم‌خوان است — واژه‌های مشترک: " + r.best.s.slice(0, 6).map(function (x) { return "«" + x + "»"; }).join("، ") + " (پس از بستنِ مسئله آمد)" });
    swEv(o.sc, e, "other", "🛎 ابزارِ «" + clip(it.fa, 60) + "» پس از بستنِ مسئله آمد", ["گامی که منتظرش بود: «" + clip(e.step, 120) + "» (برگهٔ " + nn(e) + ")", "سنجش: " + e.checks[e.checks.length - 1].reason, "مسئله بسته می‌ماند — بازکردنش با خودِ اوست"], "آمد؛ مسئله بسته ماند", "late");
    sysMsg(e, "🛎 ابزارِ «" + clip(it.fa, 60) + "» آمد (برگهٔ " + nn(e) + ") — گامِ «" + clip(e.step, 70) + "» ِ مسئلهٔ «" + ttl + "» منتظرش بود، ولی آن مسئله پیش‌تر بسته شد و بسته می‌ماند. اگر " + (sh ? "خواستید بازش کنید" : "خواستی بازش کن") + " و همان گام را با این ابزار " + (sh ? "بردارید" : "بردار") + ".");
    stepsSync(e); o.put(); return true;
  }
  /* دورِ ۳۱ (loop، A30-23 = U59 — A tA1 p16→پایان): گامی که منتظرِ برگه بود و مسئله‌اش پیش از رسیدنِ ابزار بسته شد «moot» می‌شد بی هیچ یادداشتی زیرِ برگه — برگه
     در صفِ روتین «باز» می‌ماند، انگار هنوز کسی منتظرش است، و پرسشِ بازِ صفحه («کدام همان است؟») هم بی‌خبر رها می‌شد. حالا یک یادداشت زیرِ همان برگه: نیازِ این گام
     دیگر برقرار نیست (مسئله بسته شد) و اگر پرسشی باز بود، بی‌جواب ماند. برگه را صفحه نمی‌بندد: کمبود کمبودِ سامانه است (ابزار هنوز نیست) و اگر ساخته شد صفحه
     همچنان خبر می‌دهد (mootWatch، C36)؛ بستن یا ادامه با روتینِ مالک است. */
  function mootNote31(e, pa) {
    if (e.mootNoted || !e.sheet || !(A.HOST && A.HOST.note)) return;
    /* فقط برگه‌ای که هنوز در صفِ روتین باز است — یادداشت زیرِ برگهٔ جواب‌گرفته آن را دوباره باز می‌کرد (کارِ تازه برای روتین، بی هیچ نیازی) */
    var L31 = (AS._sheets || []).filter(function (x) { return x && String(x.number) === String(e.number); })[0], st31 = String((L31 && L31.status) || e.shSt || "open");
    if (st31 !== "open") return; e.mootNoted = nowIso();
    var nt = "[دستیار · حلقهٔ قلمرو — گام دیگر منتظرِ این برگه نیست]\nمسئلهٔ این گام پیش از رسیدنِ ابزار بسته شد؛ گامِ «" + e.step + "» دیگر منتظرِ این برگه نیست." +
      (pa ? " پرسشِ صفحه («" + clip([pa.faL || pa.fa].concat(pa.alt || []).join("» یا «"), 200) + "» — همان ابزارِ گام است؟») بی‌جواب ماند." : "") +
      "\nکمبودِ سامانه هنوز برقرار است؛ اگر ابزار ساخته شد صفحه به کاربر خبر می‌دهد (مسئله بسته می‌ماند). بستنِ برگه یا ادامهٔ ساختن با روتینِ مالک است.";
    Promise.resolve(A.HOST.note(e.sheet, nt)).then(null, function () { });
  }
  /* بخشِ قطعی و هم‌زمان: ثبت‌گاه در برابرِ عکسِ لحظهٔ برگه (پیش از هر پرامپت و هنگامِ رسمِ صفحه) */
  function sysLocal(o) {
    var ch = false;
    (o.X.sys || []).forEach(function (e) {
      if (e.state === "moot") { try { if (mootWatch(o, e)) ch = true; } catch (er) { } return; }
      if (e.state !== "wait") return;
      if (closedProb(o.sc) && !e.late) { var pa31 = e.ask && e.ask.id ? e.ask : null; e.state = "moot"; e.mootAt = nowIso(); delete e.ask; mootNote31(e, pa31); swEv(o.sc, e, "other", "⏹ گامِ «" + clip(e.step, 60) + "» دیگر منتظرِ برگهٔ " + nn(e) + " نیست", ["مسئله پیش از رسیدنِ ابزار بسته شد — دوباره باز نمی‌شود"], "بسته"); waitEv(o.sc, e); ch = true; return; }
      /* دورِ ۲۵ (P3، B25·D14 / tB1d): پرسشِ بی‌جواب ⇒ هیچ سرانجامِ دیگری در همان لحظه. پیش‌تر نامزدِ پرسیده‌شده از رتبه‌بندی کنار می‌رفت و رقیبِ هم‌امتیازش
         تنها می‌ماند و «رسید» می‌شد — هم «تا آن وقت گام منتظر می‌ماند» هم «همان گام را از سر می‌گیریم». نامزدِ پرسیده‌شده تا جوابِ او رقیب می‌ماند. */
      if (e.ask) return;
      var RL = ruledFor(e), C = regDiff(e.fp).filter(function (it) { return RL.indexOf(it.id) < 0; }); if (!C.length) return;
      var r = rank(e, C);
      if (r.clear) { setAlso(e, r); arrive(o, e, r.best.it, "registry", r.best.s); ch = true; return; }
      /* بی جوابِ روتین فقط وقتی می‌پرسد که واژه‌ای **کامل** از خودِ گام یا عنوانِ برگه مشترک باشد — تغییرِ نامربوطِ ثبت‌گاه (یا هم‌واژگیِ کم‌وزن) هرگز پرسشی برای او نمی‌سازد */
      if (r.best && r.best.sa >= 1 && (e.asked || []).indexOf(r.best.it.id) < 0) { var U31 = uncAlts(e, r, function (x) { return x.n >= 1; }); (e.asked = e.asked || []).push(r.best.it.id); askFit(o, e, r, "registry", U31); ch = true; }
    });
    if (ch) o.put(); return ch;
  }
  PRE.sysLocal = function () { var n = 0; sysStores().forEach(function (o) { if (sysLocal(o)) n++; }); return n; };
  var REPLY23 = function (n) { var d = String(n).replace(/[0-9]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹"[+c]; }), l = String(n).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); return new RegExp("پاسخ[\\s‌]*به[\\s‌]*برگه(?:ٔ|[\\s‌]*ی|ی)?[\\s‌]*(?:ی[\\s‌]*)?دستیار[\\s‌]*#[\\s‌]*(?:" + l + "|" + d + ")(?![0-9۰-۹])"); };
  /* «ساخته نشد» به‌تنهایی رد نیست وقتی «فعلاً/هنوز/بعداً» دارد (بانکِ R24 #18: ناهم‌خوانی، نه بستنِ برگه) */
  var DECLINE = /ساخته[\s‌]*نمی[‌\s]?شود|ساخته[\s‌]*نخواهد[\s‌]*شد|نمی[‌\s]?سازیم|ساخته[\s‌]*نشد|won'?t\s*fix|wontfix/i, NOT_YET = /فعلاً|فعلا|هنوز|بعداً|بعدا/;
  var BUILT_CLAIM = /(?:ساخته|افزوده|اضافه|منتشر|کامل|به[‌\s]?روز)[\s‌]*(?:شد|کردیم|گردید)|ساختیم|افزودیم|\b(?:built|added|shipped)\b/i;
  /* برگه بی جوابِ تازه بسته شد: بستنِ روتین (closed/resolved/done) مثلِ جوابی است که هیچ ابزاری نام نبرد ⇒ ناهم‌خوانی، یادداشت، دوباره باز، گام منتظر. تیکِ تأییدِ
     خودِ مالک یا بایگانی (approved/filed) تصمیمِ خودِ اوست و دوباره باز نمی‌شود ⇒ «بی ساختن بسته شد — از راهِ دیگر» (همان سرانجامِ ردِ روتین، با سطرِ «امروز»). */
  function closedBare(o, e, st) {
    if (st === "approved" || st === "filed") {
      delete e.ask; e.state = "declined"; e.declinedAt = nowIso(); (e.checks = e.checks || []).push({ at: nowIso(), ok: false, declined: true, bare: st, reason: "برگه " + (st === "filed" ? "بایگانی" : "تأیید و بسته") + " شد بی آن‌که ابزاری برای این گام بیاید" });
      swEv(o.sc, e, "no", "⛔ برگهٔ " + nn(e) + " بی ساختن بسته شد", ["گامِ «" + clip(e.step, 120) + "» باز می‌ماند — از راهِ دیگری ادامه بده", "برگه " + (st === "filed" ? "بایگانی" : "تأیید و بسته") + " شد و هیچ ابزارِ تازه‌ای برای این گام نیامد"], "بی ابزارِ تازه");
      waitEv(o.sc, e); stepsSync(e);
      sysMsg(e, "⛔ برگهٔ " + nn(e) + " " + (st === "filed" ? "بایگانی" : "تأیید و بسته") + " شد بی آن‌که ابزاری برای گامِ «" + clip(e.step, 70) + "» بیاید — این گام باز می‌ماند؛ از راهِ دیگری با هم جلو می‌رویم."); o.put(); return;
    }
    mismatch(o, e, [], "برگه بسته شد بی آن‌که جوابِ تازه یا ابزاری برای گامِ «" + clip(e.step, 80) + "» بیاید؛ آن نیاز هنوز جواب نگرفته", false, "برگه بی هیچ ابزار یا جوابِ تازه‌ای برای این گام بسته شد", "برگه بی ابزارِ تازه بسته شد — ");
  }
  /* بخشِ برگه (ناهم‌زمان): فقط جوابِ روتین زیرِ برگه */
  function sysSheet(o, e) {
    if (!(A.HOST && A.HOST.sheet) || !e.sheet || e.state !== "wait") return Promise.resolve();
    return Promise.resolve(A.HOST.sheet(e.sheet)).then(function (rep) {
      if (!rep || e.state !== "wait") return;
      var st = String(rep.status || ""), RN = replyNotes(rep), done = e.readNotes || [];
      if (!/^(?:answered|approved|closed|resolved|done|rejected|wontfix|open|filed)$/.test(st)) return;
      /* دورِ ۳۰ (B30·D3 tB1 c20→c22): جوابی که پیش از یادداشتِ «نه» ِ خودِ او زیرِ برگه بود دوباره داوری نمی‌شود. رسیدن از ثبت‌گاه (sysLocal) جوابِ روتینی را که
         همان ساختن را خبر می‌داد «ناخوانده» می‌گذاشت؛ پس از «نه» ِ او (گام دوباره منتظر) همان یادداشتِ کهنه سنجیده می‌شد و «⚠️ … جواب نداد» با دلیل‌های نادرست
         می‌ساخت. یادداشتِ «نه» ِ او درخواستِ جوابِ تازه از روتین است ⇒ فقط جواب‌های **پس از** آن جواب‌اند (ترتیبِ یادداشت‌ها، نه ساعت). */
      var AN = (rep.notes || []), cut = -1; if (e.backBy) AN.forEach(function (n, i) { var t = txt(n && n.text); if (PAGE_NOTE.test(t) && /وارسیِ برگه/.test(t) && /(?:خودش گفت|به گفتهٔ خودش)[^\n]{0,40}همان/.test(t)) cut = i; });
      if (cut >= 0) RN.forEach(function (n, i) { var k = String(n.id || n.at || ("i" + i)); if (AN.indexOf(n) < cut && done.indexOf(k) < 0) done = done.concat([k]); });
      var NEW = RN.filter(function (n, i) { return done.indexOf(String(n.id || n.at || ("i" + i))) < 0; });
      if (!NEW.length) {
        /* دورِ ۲۶ (بانکِ R26 #192): برگه‌ای که **بی هیچ جوابِ تازه‌ای** بسته یا بایگانی شد (تیکِ دستی، بستنِ روتین) در حالی که گام هنوز منتظرش است — پیش‌تر بی‌صدا:
           گام برای همیشه «منتظر» می‌ماند و او نمی‌فهمید برگه دیگر در صف نیست. وضعی که هنگامِ خواندنِ آخرین جواب دیده شده بود (shSt) دوباره خبر نمی‌سازد. */
        if (e.shSt !== st) { var was0 = e.shSt; e.shSt = st; if (was0 != null && !e.ask && /^(?:approved|closed|resolved|done|filed)$/.test(st)) closedBare(o, e, st); else o.put(); }
        return;
      }
      var tx = NEW.map(function (n) { return String(n.text || ""); }).join("\n");
      var replied = REPLY23(e.number).test(tx) || NEW.some(function (n) { return n && (n.by === "reviewer" || n.by === "routine"); }); if (!replied) return;
      var last = NEW[NEW.length - 1];
      if (!e.ruled) { var fpp = filingParts(((rep.notes || [])[0] || {}).text || rep.text || ""); e.ruled = ruledOf(fpp.whyNot, fpp.other); }
      var markRead = function () { e.readNotes = done.concat(NEW.map(function (n, i) { return String(n.id || n.at || ("i" + i)); })); delete e.openBy; e.shSt = st; sheetSeen(e, st); };   // جوابِ تازهٔ روتین ⇒ وضعِ برگه دیگر از یادداشتِ صفحه نیست
      if (closedProb(o.sc) && !e.late) { markRead(); sysLocal(o); return; }
      var RL = ruledFor(e), named = namedItems(tx), C0 = named.concat(regDiff(e.fp)), seen = {};
      C0 = C0.filter(function (it) { var k = it.kind + ":" + it.id; if (seen[k]) return false; seen[k] = 1; return true; });
      var C = C0.filter(function (it) { return RL.indexOf(it.id) < 0; });
      /* دورِ ۲۵ (P3، B25·D18 / tB1y): صفحه هرگز هم‌زمان نمی‌پرسد و حکم نمی‌دهد. پرسشی که هنوز جواب نگرفته (از ثبت‌گاه یا از همین برگه) ⇒ جوابِ روتینی که
         فقط همان چیزِ پرسیده‌شده را نام می‌برد خوانده‌شده حساب می‌شود و سرانجامش را جوابِ خودِ او می‌دهد؛ جوابی که چیزِ دیگری هم آورده پس از جوابِ او سنجیده می‌شود. */
      if (e.ask) { if (C0.every(function (it) { return it.id === e.ask.id; })) markRead(); return; }
      /* جوابی که فقط چیزی را نام می‌برد که خودِ او رد کرده: سرانجامش را حرفِ او داده و زیرِ برگه نوشته شده — وارسیِ دوم و یادداشتِ دوم نه */
      if (C0.length && C0.every(function (it) { return (e.rejected || []).indexOf(it.id) >= 0; })) { markRead(); o.put(); return; }
      var r = rank(e, C, tx);
      if (r.clear) { markRead(); setAlso(e, r); arrive(o, e, r.best.it, "sheet", r.best.s); return; }
      if ((DECLINE.test(tx) && !NOT_YET.test(tx)) || /^(?:rejected|wontfix)$/.test(st)) {
        markRead(); delete e.ask; e.state = "declined"; e.declinedAt = nowIso(); (e.checks = e.checks || []).push({ at: nowIso(), ok: false, declined: true, reason: clip(last.text || "", 300) });
        var lt37 = A.DS37 && A.DS37.on() ? A.DS37.forHer(last.text || "") : (last.text || "");   /* rebuild37 dossier37 (A34-30): no internal area id («dc_risk_uncertainty») in her view */
        swEv(o.sc, e, "no", "⛔ برگهٔ " + nn(e) + " بی ساختن بسته شد", ["گامِ «" + clip(e.step, 120) + "» باز می‌ماند — از راهِ دیگری ادامه بده", "جوابِ روتین: «" + clip(lt37, 200) + "»"], "بی ابزارِ تازه");
        waitEv(o.sc, e);
        sysMsg(e, "⛔ برگهٔ " + nn(e) + " بی ساختن بسته شد («" + clip(lt37, 120) + "») — گامِ «" + clip(e.step, 70) + "» باز می‌ماند؛ از راهِ دیگری با هم جلو می‌رویم."); o.put(); return;
      }
      /* نه روشن و نه بی‌ربط: دست‌کم یک واژه از خودِ گام یا عنوانِ برگه ⇒ از خودش؛ واژهٔ حاشیه‌ای فقط از متنِ کمبود ⇒ ناهم‌خوانی (پرسیدنِ چیزی که روشن است جواب نمی‌دهد، کار او نیست) */
      /* دورِ ۲۵ (C2): هم‌واژگی‌ای که فقط از قابِ خودِ برگه می‌آید (نامِ نمای موجود در متنِ کمبود) هم پرسیدنی است، نه ناهم‌خوانیِ خاموش */
      if (r.best && r.best.n >= 1 && (r.best.a >= 1 || r.best.fr) && (e.asked || []).indexOf(r.best.it.id) < 0) { var U31s = uncAlts(e, r, function (x) { return x.n >= 1; }); markRead(); (e.asked = e.asked || []).push(r.best.it.id); askFit(o, e, r, "sheet", U31s); return; }
      /* دورِ ۲۷ (C20 بازگفته، C2؛ D27-27 oD1f، B27·D16 tB1): حوزه‌ای که جوابِ روتین **نام برد** و با برگه فقط در واژه‌های قاب هم‌پوشان است («سامانه»، «مسئله»،
         «برگه»، «کمبود» یا نامِ نمایی که خودِ برگه برده) و از لحظهٔ ثبتِ برگه تازه ساخته یا کامل شده (regDiff — حوزهٔ قدیمی‌ای که جواب فقط نامش را برد چیزی «نیامده»؛ دورِ ۲۴ D24-1) پیش‌تر «هیچ واژهٔ مشترکی ندارد» می‌گرفت و رد می‌شد — آن واژه‌ها وزنِ صفر دارند، پس n=0 بود. وزنِ صفر یعنی
         «رسید» نمی‌سازد، نه این‌که چیزی نیامده: نامزدی هست و صفحه نمی‌تواند داوری کند ⇒ از خودش می‌پرسد. جوابی که هیچ نامزدی نام نبرد، یا نامزدی که هیچ واژه‌ای
         (حتی قاب) مشترک ندارد، همان ناهم‌خوانی می‌ماند. تغییرِ نام‌نبردهٔ ثبت‌گاه هرگز این پرسش را نمی‌سازد. */
      var NEWq = {}; regDiff(e.fp).forEach(function (it) { NEWq[it.id] = 1; });
      /* دورِ ۳۱ (loop، B27·D16 — B tB1 c21، چهار دورِ پیاپی): «بررسیِ بازار و رقیبان» (تازه، نام‌برده) با این گام فقط در «محصول» ِ **متنِ برگه** (نوشتهٔ دستیار،
         نه گامِ او) هم‌واژه بود و رد شد («با خودِ این گام هیچ واژهٔ مشترکی ندارد (فقط با متنِ برگه در «محصول»)»). C2: هم‌پوشانی‌ای که فقط از قابِ برگه می‌آید ⇒ از
         خودش بپرس؛ R27 R7: چنین پاسخی پرسیده می‌شود و هرگز رد نمی‌شود. متنِ برگه همان قاب است (C3: پشتیبان، نه لنگر) — پس واژهٔ مشترک فقط با متنِ برگه هم مثلِ واژهٔ
         قاب پرسیدنی است. نامزدی که هیچ واژه‌ای (حتی از متنِ برگه) ندارد، و جوابی که هیچ نامزدِ تازه‌ای نام نبرد، همان ناهم‌خوانی می‌مانند (C20). */
      var FWq = null; namedItems(tx).some(function (it) { if (!NEWq[it.id] || RL.indexOf(it.id) >= 0 || (e.asked || []).indexOf(it.id) >= 0) return false; var f = frameWords(e, it); if (!f.length) { try { var sq31 = score(e, it); if (sq31.n >= 1 && !(sq31.st || []).length) f = sq31.w.slice(); } catch (eF) { } } if (f.length) FWq = { it: it, f: f }; return !!FWq; });
      if (FWq) { markRead(); (e.asked = e.asked || []).push(FWq.it.id); var bq = score(e, FWq.it); bq.fw = FWq.f; askFit(o, e, { best: bq, tie: [], all: [bq] }, "sheet"); return; }
      /* «شاید نسخهٔ تازه هنوز منتشر نشده» فقط وقتی جواب چیزِ ساخته‌ای را **نام برده** که در این نسخهٔ صفحه نیست (شناسه یا نامِ درونِ `…`) و برگه خودش آن را
         کنار نگذاشته بود. دورِ ۲۵ (C25-19، B25·D15 ِ B_s): جوابِ واژه‌های عام («یک ابزارِ تازه برای تغییر در مسئله‌ها…») یا جوابی که قلمروِ کنارگذاشته را نام
         می‌برد همین خط را می‌گرفت — از چشمِ او «ابزاری در راه است»، در حالی که جواب هیچ چیزی برای گامِ او نام نبرده بود. آن‌ها ناهم‌خوانی‌اند، با دلیل. */
      var UN = unseenNames(tx), WN = String(e.whyNot != null ? e.whyNot : filingParts(((rep.notes || [])[0] || {}).text || rep.text || "").whyNot);
      var unR = UN.filter(function (n) { return ruledName(n, WN); }), unL = UN.filter(function (n) { return unR.indexOf(n) < 0; });
      if (!C0.length && unL.length && BUILT_CLAIM.test(negFree(tx, true))) {
        var unF = unL.map(function (n) { return unseenLabel31(n, tx); });   // دورِ ۳۱ (loop، A31-44): نامِ فارسیِ همان جواب، نه شناسهٔ خام
        if (!(e.checks || []).some(function (c) { return c.lag && c.note === String(last.id || ""); })) { (e.checks = e.checks || []).push({ at: nowIso(), ok: false, lag: true, note: String(last.id || ""), reason: "جواب «" + unF.slice(0, 3).join("»، «") + "» را نام برد ولی هنوز در سامانه دیده نمی‌شود" });
          sysMsg(e, "⏳ روتین زیرِ برگهٔ " + nn(e) + " نوشت «" + unF.slice(0, 3).join("»، «") + "» را ساخته، ولی هنوز در این نسخهٔ صفحه دیده نمی‌شود — شاید نسخهٔ تازه هنوز منتشر نشده؛ پس از تازه‌کردنِ صفحه دوباره می‌سنجم. تا آن وقت گامِ «" + clip(e.step, 70) + "» منتظر می‌ماند."); o.put(); }
        return;
      }
      markRead();
      /* دورِ ۳۰ (B30·D3): برچسبِ هر نامزدِ کنارگذاشته از **همان کسی** است که کنارش گذاشت — «نه» ِ او «تشخیصِ افتراقیِ برگه» نیست، و «هیچ واژهٔ مشترکی ندارد»
         فقط دربارهٔ همان نامزدی گفته می‌شود که سنجیده شد (نه دربارهٔ فهرستی که نامزدِ ردشدهٔ خودِ او هم در آن است) */
      var whoR = function (it) { return (e.ruled || []).indexOf(it.id) >= 0 ? "ruled" : (e.rejected || []).indexOf(it.id) >= 0 ? "her" : (e.passed || []).indexOf(it.id) >= 0 ? "passed" : ""; };
      var labR = { ruled: " (تشخیصِ افتراقیِ برگه همین را کنار گذاشته بود)", her: " (به گفتهٔ خودش همان نبود)", passed: " (از میانِ هم‌امتیازها برگزیده نشد)", "": "" };
      var nm = C0.slice(0, 3).map(function (it) { return "«" + clip(it.fa, 50) + "»" + labR[whoR(it)]; }).join("، ");
      var why = (C0.length ? "آنچه آمد (" + nm + ")" : unR.length ? "جوابِ روتین فقط «" + unR.slice(0, 3).join("»، «") + "» را نام برد که تشخیصِ افتراقیِ برگه کنار گذاشته بود و" : "جوابِ روتین («" + clip(last.text || "", 140) + "») چیزی برای این گام نساخت و") + " نیازِ گامِ «" + clip(e.step, 80) + "» را جواب نمی‌دهد" + (C.length ? " — واژهٔ کاملِ مشترکِ کافی با «" + clip(needText(e), 120) + "» ندارد" : "");
      var allR = C0.length && C0.every(function (it) { return RL.indexOf(it.id) >= 0; });
      var q3 = function (L) { return L.slice(0, 3).map(function (it) { return "«" + clip(it.fa, 50) + "»"; }).join("، "); }, Cher = C0.filter(function (it) { return whoR(it) === "her"; });
      var Crul = C0.filter(function (it) { return whoR(it) === "ruled"; }), Cnew = C0.filter(function (it) { return RL.indexOf(it.id) < 0; });
      var herWhy = C0.length ? (!Cher.length ? "آنچه آمد " + q3(C0) + " است" + (allR ? " که خودِ برگه از اول کنار گذاشته بود" : herShare(r.best))
          : [q3(Cher) + " را " + (shE(e) ? "خودتان گفتید" : "خودت گفتی") + " همان نیست", Crul.length ? q3(Crul) + " را خودِ برگه از اول کنار گذاشته بود" : "", Cnew.length ? "آنچه تازه آمد " + q3(Cnew) + " است" + herShare(r.best) : ""].filter(Boolean).join("؛ "))
        : unR.length ? "جواب فقط «" + unR.slice(0, 3).join("»، «") + "» را نام برد که خودِ برگه از اول کنار گذاشته بود"
        : "جواب هیچ نما یا حوزه‌ای را که برای این گام ساخته شده باشد نام نبرد" + replyGist31(last, e);
      mismatch(o, e, C0, why, false, herWhy);
    }, function () { });
  }
  /* دورِ ۳۱ (loop، A26-39 — A tA1، چهار بازو): چهار جوابِ روتینِ متفاوت («چند ابزار … تغییر کرد»، «نمای farm به‌روز شد»، «نمای sterr … به‌روز شد»، «ساخته شد: یک حوزهٔ
     تازه …») چهار سطرِ ⚠️ ِ یکسان می‌گرفتند — دلیل فقط در checks بود و او نمی‌فهمید هر بار چه آمد. خطِ صفحه حالا کوتاهِ همان جواب را می‌آورد (بی پیشوندِ «پاسخ به برگهٔ …»). */
  function replyGist31(n, e) {
    var t = String((n && n.text) || ""); try { t = t.replace(REPLY23(e.number), ""); } catch (er) { } t = txt(t.replace(/^[\s:：—–\-]+/, "")); return t ? " («" + clip(t, 90) + "»)" : "";
  }
  /* نام‌هایی که جوابِ روتین برده و در این نسخهٔ صفحه نیستند: شناسه‌شکل (pr_x) یا درونِ `…` (`epi-claims`، `نامِ حوزه`) — فقط از بندهای بی‌نفی */
  var FRAME_W = null;
  function frameWords(e, it) {
    if (!FRAME_W) { FRAME_W = {}; toksOf("دستیار مسئله مسئله‌ها ابزار ابزاری حوزه حوزه‌ای قلمرو قلمروِ سامانه سامانه‌ها برگه برگهٔ کمبود روتین صفحه کاربر نمودار نقشه").forEach(function (t) { FRAME_W[t] = 1; }); }
    var FR = {}; try { framing(e).forEach(function (f) { f.w.forEach(function (w) { FR[w] = 1; }); }); } catch (er) { }
    var A0 = {}; toksOf([e.title, e.need, e.step].join(" ، ")).forEach(function (w) { A0[w] = 1; });
    var out = {}; toksOf(it.text).forEach(function (w) { if (A0[w] && (FRAME_W[w] || FR[w])) out[w] = 1; }); return Object.keys(out);
  }
  PRE.sysFrameWords = function (e, it) { return frameWords(e, it); };
  function unseenNames(text) {
    var T = negFree(String(text || ""), true), out = [], seen = {};
    (T.match(/`[^`\n]{2,40}`|\b[a-z]{1,4}_[a-z0-9_]+\b/g) || []).forEach(function (m) {
      var id = m.replace(/`/g, "").trim(); if (!id || seen[id]) return; seen[id] = 1;
      if (areaItem(id) || (A.V && typeof A.V[id] === "function")) return;
      try { if ((A.SYST && A.SYST.areas ? A.SYST.areas() : []).some(function (x) { return x.a && namedIn(x.a.fa, id); })) return; } catch (er) { }
      out.push(id);
    });
    return out;
  }
  /* دورِ ۳۱ (loop، A31-44 — A tA1، بازوی lag): سطرِ ⏳ «pr_prior_art»، «pr_market_scan» را نشان می‌داد، با این‌که جوابِ روتین نامِ فارسیِ هر کدام را کنارش آورده بود
     («`pr_prior_art` («جستجوی پیشینهٔ اختراع»)»). نامی که جواب درست پس از شناسه (در «…» یا پرانتز) آورد همان نامِ نمایشی است؛ بی آن، شناسه می‌ماند (چیزِ دیگری
     برای نام‌بردن نیست). */
  function unseenLabel31(n, tx) {
    try { var esc = String(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), m = new RegExp("`?" + esc + "`?[\\s‌]*[(（]?[\\s‌]*«([^»\\n]{2,80})»").exec(String(tx || "")); return m ? txt(m[1]) : n; } catch (e) { return n; }
  }
  function ruledName(n, whyNot) { var W = String(whyNot || ""); if (!W || !n) return false; if (W.indexOf(n) >= 0) return true; var m = /^([a-z]+)[-_]/.exec(n); return !!(m && W.indexOf(m[1] + "-*") >= 0); }
  PRE.sysUnseen = unseenNames;
  PRE.sysCheck = function () {
    var L = sysStores(), chain = Promise.resolve();
    L.forEach(function (o) { try { sysLocal(o); } catch (e) { } (o.X.sys || []).forEach(function (e) { chain = chain.then(function () { return sysSheet(o, e); }); }); });
    /* دورِ ۲۶ (A26-50): برگه‌های بی‌گام — پس از مدخل‌ها، با همان گذر */
    if (A.HOST && A.HOST.sheet) chain = chain.then(function () { return AS.openSheets ? AS.openSheets() : null; }).then(function () { var c2 = Promise.resolve(); try { looseSheets().forEach(function (x) { c2 = c2.then(function () { return sheetNews(x); }); }); } catch (e) { } return c2; }, function () { });
    return chain;
  };
  var lastSys = 0, lastHost29 = false;
  /* دورِ ۲۹ (R7، B27·D16 tB1 c17–c19 — سه دور «جواب نداد» به‌جای پرسش): گذری که پیش از رسیدنِ میزبانِ برگه‌ها (A.HOST.sheet) رفت هیچ برگه‌ای نخواند ولی نوبتِ دو دقیقه‌ای را
     مصرف کرد ⇒ جوابِ تازهٔ روتین (حوزهٔ «بررسیِ بازار و رقیبان» که فقط در واژه‌های قاب با گام مشترک است) تا دو دقیقه خوانده نمی‌شد و سطرِ «⚠️ … جواب نداد» ِ جوابِ پیشین
     تنها حرفِ صفحه می‌ماند. گذرِ بی میزبان نوبت را نگه نمی‌دارد: نخستین رسمِ پس از رسیدنِ میزبان برگه‌ها را می‌خواند. */
  /* و: هر رفتن (A.go — او خودش «امروز»، پرونده یا مسئله را باز کرد، حتی همان نما را دوباره) نگاهِ اوست ⇒ برگه‌ها همان دم خوانده می‌شوند، نه تا دو دقیقه بعد (دونده
     در c17 جوابِ تازه را چند ثانیه پس از رسیدنش با بازکردنِ «امروز» دید و صفحه هنوز همان «⚠️ … جواب نداد» ِ پیشین را نشان می‌داد)؛ نوبتِ دو دقیقه فقط رسم‌های خودکار را
     کم می‌کند. گذرِ هم‌زمانِ دوم راه نمی‌افتد (همان وعدهٔ در جریان). */
  var look29 = false, busy29 = null;
  if (typeof A.go === "function" && !A.go._look29) { var rawGo29 = A.go; A.go = function () { var out = rawGo29.apply(this, arguments); look29 = true; try { if (A.S && A.S.loaded) PRE.sysSweep(); } catch (e) { } return out; }; A.go._look29 = true; }
  PRE.sysSweep = function (force) { var hs = !!(A.HOST && A.HOST.sheet), look = hs && look29; look29 = false;
    if (!force && !look && lastSys && A.nowMs() - lastSys < 120000 && (lastHost29 || !hs)) return Promise.resolve();
    if (!force && busy29) return busy29;
    lastSys = A.nowMs(); lastHost29 = hs; var pr = PRE.sysCheck(); busy29 = Promise.resolve(pr).then(function (r) { busy29 = null; return r; }, function (e) { busy29 = null; throw e; }); return busy29; };

  /* ثبتِ برگهٔ کمبود ⇒ مدخلِ «منتظر» در همان مسئله (اگر مسئله‌ای در کانون است) + علتِ «سامانه» برای گیرِ همان پیام (C23-2).
     دورِ ۲۴ (R1، D24-2، A24-6، C24-13؛ بانکِ R23 #167): برگه‌ای دربارهٔ خودِ سامانه (kind=fix، خودشناسیِ سامانه، کتابِ همراه، سنجشِ مدل‌ها) هرگز گامی از
     مسئلهٔ او را منتظر نمی‌کند — فقط gap.step، یا گامی که با «#k» نام برده شد (در متنِ برگه «گامِ #۳»، یا در «مراحل» ِ دستیار «… برگهٔ #n»).
     دیگر هیچ افتادنی به گامِ «now» نیست؛ برگهٔ بی‌گام فقط «در انتظارِ گام» (sysPend) می‌ماند تا اگر «مراحل» شماره‌اش را نام برد، همان گام منتظر شود. */
  function stepNamedK(s, g) {
    var T = [g.step, g.title, g.missing, g.abstract].map(function (x) { return String(x || ""); }).join(" "), m = /گام(?:ِ|ی|\s)?\s*#\s*([0-9۰-۹]+)/.exec(T); if (!m) return null;
    var k = +String(m[1]).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }), st = ((s && s.steps) || []).filter(Boolean)[k - 1];
    return { k: k, t: st && txt(st.t) ? txt(st.t) : "گامِ " + fa(k) };
  }
  function stepNamingSheet(s, n) {
    if (!n) return ""; var re = new RegExp("#\\s*(?:" + n + "|" + fa(n) + ")(?![0-9۰-۹])"), st = ((s && s.steps) || []).filter(function (x) { return x && re.test(String(x.t || "")); })[0];
    return st ? txt(String(st.t).replace(/[—\-–(]?\s*منتظرِ?\s*برگهٔ?\s*#\s*[0-9۰-۹]+\)?/g, "").replace(/^\(?[0-9۰-۹]+\)\s*/, "")) : "";
  }
  /* دورِ ۳۱ (loop، C31-30 — C pwC1 p5–p7): برگه یک نوبت دیرتر ثبت شد (در نوبتِ «این برگه … کی جواب می‌گیره؟») و مدل gap.step نداد، ولی جای کمبود را خودش
     نوشت: «🔭 مسئلهٔ حل‌نشدهٔ خودم — گامِ ۴» (و عنوان: «… برای گامِ ۴ ِ مسئلهٔ زنده»). «گامِ ۴» شمارهٔ **گام‌های خودِ او** است («گام ۴ — مغزِ سیستم: …» در پیامِ
     آغازش)، نه فهرستِ مرحله‌های سشن (#n ِ stepNamedK). برگه بی‌گام ماند ⇒ جوابِ روتینی که هیچ حوزه‌ای نام نبرد «📬 … فقط خبر دادم» شد، بی ⚠️ و بی بازگشایی (C20
     فقط برای برگه‌ای که گامی را نگه دارد اجرا می‌شود). حالا: جای کمبود یا عنوانش «گامِ N» ِ بی‌# می‌گوید و پیامی از خودِ او همان «گام N — …» را دارد ⇒ گامِ منتظر همان
     سطرِ خودِ اوست (عینِ حرفش، C55). بی چنین سطری ⇒ رفتارِ پیشین (برگهٔ «در انتظارِ گام»). */
  function herStepK31(s, sc, g) {
    var T = [g.where, g.title].map(function (x) { return String(x || ""); }).join(" ، "), m = /گام(?:ِ|‌ِ|ی)?[\s‌]*([0-9۰-۹]+)(?![0-9۰-۹])/.exec(T); if (!m || /#/.test(T.slice(Math.max(0, m.index - 2), m.index + m[0].length + 2))) return "";
    var k = String(m[1]).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }), kf = fa(k);
    var re = new RegExp("(?:^|\\n)\\s*گام(?:ِ|‌ِ|ی)?[\\s‌]*(?:" + k + "|" + kf + ")(?![0-9۰-۹])[\\s‌]*[—\\-–:)][\\s‌]*([^\\n]{2,400})"), out = "";
    ((s && s.msgs) || []).some(function (x) { if (!isUser(x)) return false; var mm = re.exec(String(x.text || "")); if (!mm) return false; var t = txt(mm[1]), d = t.search(/[.!؟?](?:\s|$)/); out = "گام " + kf + " — " + (d > 8 ? t.slice(0, d + 1) : t); return true; });
    return out;
  }
  function sysEntry(s, sc, R, g, r, um, fp, step, stepBy) {
    var X = R.X; X.sys = X.sys || []; X.sn = X.sn || X.sys.length;
    var dup = r.number ? X.sys.filter(function (x) { return String(x.number) === String(r.number); })[0] : null; if (dup) return dup;   // دورِ ۲۵ (B25·D19): یک برگه، یک مدخل
    var late = !!sc.late || closedProb(sc);   // تکه‌ای که پس از بستنِ مسئله آمد (A25-22)
    var e = { id: "sw" + (++X.sn), late: late, whyNot: clip(g.why_not || "", 600), number: r.number || "", sheet: r.id || "", title: clip(g.title || "", 140), area: g.area || "", kind: g.kind || "", step: clip(step, 200), stepBy: stepBy,
      need: clip([g.missing, g.abstract, g.where].filter(Boolean).join(" "), 900), miss: clip(g.missing || "", 600), ruled: ruledOf(g.why_not, g.kind === "priority" ? "" : [g.evidence, g.missing].join(" ، ")), at: nowIso(), state: "wait", fp: fp || regFP(), msg: typeof um === "string" ? um : mid(um), sess: s.id, checks: [] };
    X.sys.push(e); R.put();
    waitEv(sc, e);
    sysMark(s);
    s.msgs.push({ role: "sys", at: nowIso(), k23: e.id, text: late
      ? "⏸ تکهٔ تازهٔ «" + clip(e.step, 70) + "» منتظرِ برگهٔ " + nn(e) + " ماند — مسئلهٔ «" + clip(scTitle(sc), 50) + "» بسته است و بسته می‌ماند؛ وقتی ابزار ساخته شد، صفحه خودش می‌فهمد، می‌سنجد که همین تکه را جواب می‌دهد و در «امروز» خبر می‌دهد."
      : "⏸ گامِ «" + clip(e.step, 70) + "» منتظرِ برگهٔ " + nn(e) + " ماند — بقیهٔ کار ادامه دارد؛ وقتی ساخته شد، صفحه خودش می‌فهمد، می‌سنجد که همین گام را جواب می‌دهد و از همین‌جا ادامه می‌دهیم." });
    S.put(s); R.put(); return e;
  }
  /* دورِ ۲۵ (P3، A25-22 — tA1 p18): تکه‌ای که پس از بستنِ مسئله آورد و برگهٔ کمبود با gap.step گرفت، نه مدخل گرفت نه سطر — PRE.scope برای مسئلهٔ بسته هیچ
     است. همان مسئلهٔ بستهٔ همین گفت‌وگو میزبانِ مدخل می‌شود (late): مسئله بسته می‌ماند، مدخل «مسئله بسته شد» نمی‌گیرد و وقتی ابزار آمد همان حلقه کار می‌کند. */
  /* دورِ ۲۶ (Q7، D26-54 — aD4 p8): «نوه‌ام با همین گوشی کار می‌کنه — کارنامه‌ها قاطی میشه؟» پرسشی دربارهٔ **خودِ صفحه** بود (برگهٔ lla-page: «نیم‌رخِ جدا برای چند
     نفر») و مدل، برخلافِ قاعدهٔ «# پیش‌نیاز»، آن را در gap.step گذاشت («پرسشِ کاربر: …») ⇒ «⏸ منتظرِ برگهٔ #۱۰۱» روی نقشهٔ مسیرِ مسئلهٔ **بسته‌شدهٔ** کتابخانه نشست.
     مدل گزارش می‌دهد، صفحه می‌سنجد: «تکهٔ پس از بستن» فقط کمبودِ **قلمروِ دانشی** است (sys-territory / epi-territory — همان چیزی که این حلقه رسیدنش را در
     ثبت‌گاه می‌بیند)؛ برگه‌ای دربارهٔ خودِ صفحه، ناظر، منبع‌ها یا هنجارها تکهٔ هیچ مسئلهٔ بسته‌ای نیست. آن برگه «بی‌گام» می‌ماند و جوابش را سطرِ 📬 خبر می‌دهد. */
  var TERR_AREA = /-territory$/;
  function lateScope(s, g) {
    try { var b = AS.boundLive ? AS.boundLive(s) : null; if (!b || !b.done || !b.pid) return null; if (g && !txt(g.step)) return null; if (g && !TERR_AREA.test(String(g.area || ""))) return null; return { pid: b.pid, late: true }; } catch (e) { return null; }
  }
  /* دورِ ۲۶ (U63 = B26x·D31): «مراحل» ِ سشن پس از رسیدن/از سر گرفتن/بستن هنوز می‌گفت «(۳) پیشینهٔ اختراع (منتظرِ برگهٔ #۱۰۱) [todo]». نشانِ «منتظرِ برگهٔ #n» در
     فهرستِ مرحله‌های سشن فقط تا وقتی می‌ماند که همان مدخل واقعاً منتظر است. */
  function stepsSync(e) {
    try {
      if (!e || !e.number || e.state === "wait") return false; var se = sessOf(e); if (!se || !(se.steps || []).length) return false;
      var re = new RegExp("\\s*[—\\-–(]?\\s*منتظرِ?\\s*برگهٔ?\\s*#\\s*(?:" + e.number + "|" + fa(e.number) + ")(?![0-9۰-۹])\\)?", "g"), ch = false;
      se.steps.forEach(function (x) { if (!x || typeof x.t !== "string") return; var t2 = x.t.replace(re, "").replace(/\s+$/, ""); if (t2 !== x.t && txt(t2)) { x.t = t2; ch = true; } });
      if (ch) S.put(se); return ch;
    } catch (er) { return false; }
  }
  /* ---------- دورِ ۲۶ (Q7، A26-50 — oA1 p30؛ بانکِ مالک ۹ و ۵۳): برگهٔ بی‌گام هم وقتی جواب گرفت یک خبر می‌دهد ----------
     برگه‌ای که دستیار ثبت کرد و هیچ گامی را منتظر نگذاشت (دربارهٔ خودِ صفحه، ایده، پرسشِ کلی، یا برگهٔ «در انتظارِ گام») در هیچ مدخلی نیست ⇒ جوابِ روتین زیرِ آن
     هیچ‌جا دیده نمی‌شد (نه گفت‌وگو، نه «امروز»). همان گذرِ وارسی (sysCheck) برگه‌های ثبت‌شدهٔ هر سشن را هم می‌بیند: جوابِ تازهٔ روتین ⇒ **یک** سطر در همان گفت‌وگو و
     یک سطرِ «امروز» تا وقتی او آن گفت‌وگو را ادامه دهد یا سطر را باز کند. برگه‌های وجهِ تور (facet) خبرِ خودشان را در a27 دارند و این‌جا نمی‌آیند. فقط برگه‌ای
     دوباره خوانده می‌شود که وضعش در فهرستِ میزبان عوض شده باشد. */
  function looseSheets() {
    var have = {}, L = []; try { PRE.sysAll().forEach(function (x) { if (x.e.number) have[String(x.e.number)] = 1; }); } catch (e) { }
    S.all("achat").forEach(function (se) { (se.reports || []).forEach(function (r) { if (r && r.id && r.number && !r.facet && !r.local && !have[String(r.number)]) L.push({ se: se, r: r }); }); });
    return L;
  }
  function sheetNews(x) {
    var r = x.r, se = x.se, N0 = r.news || {}, lst = (AS._sheets || []).filter(function (y) { return y && String(y.number) === String(r.number); })[0];
    if (lst ? (N0.seen && N0.st === lst.status) : N0.st === "filed") return Promise.resolve();
    return Promise.resolve(A.HOST.sheet(r.id)).then(function (rep) {
      if (!rep) return; var nw = r.news = r.news || {};
      var st = String(rep.status || ""), RN = replyNotes(rep).filter(function (n) { return n && (n.by === "reviewer" || n.by === "routine" || REPLY23(r.number).test(String(n.text || ""))); });
      var done = nw.read || [], NEW = RN.filter(function (n, i) { return done.indexOf(String(n.id || n.at || ("i" + i))) < 0; });
      nw.st = st; nw.seen = 1;
      if (NEW.length) {
        var last = NEW[NEW.length - 1], sh = shoma(se); nw.read = done.concat(NEW.map(function (n, i) { return String(n.id || n.at || ("i" + i)); })); nw.at = nowIso(); nw.ack = ""; nw.say = clip(String(last.text || "").replace(REPLY23(r.number), "").replace(/^[\s:：—–-]+/, ""), 200);
        se.msgs = se.msgs || []; se.msgs.push({ role: "sys", at: nowIso(), k26: "news" + r.number, text: "📬 برگهٔ #" + fa(r.number) + " («" + clip(r.title, 60) + "») جواب گرفت: «" + nw.say + "». این برگه گامی از کارِ " + (sh ? "شما" : "تو") + " را منتظر نگذاشته بود، پس چیزی از سر گرفته نمی‌شود — فقط خبر دادم." });
      }
      S.put(se);
    }, function () { });
  }
  PRE.sysNews = function () { return looseSheets().filter(function (x) { return x.r.news && x.r.news.at && !x.r.news.ack; }).map(function (x) { return { sess: x.se.id, number: x.r.number, title: x.r.title, say: x.r.news.say }; }); };
  /* دورِ ۲۷ (C27-7 — pC2 p13): «دربارهٔ همون بخاری که حلش کردیم و بستیم: یه تیکهٔ تازه دارم …» — گفت‌وگو هنوز «مسئلهٔ گفت‌وگو» ِ همان مسئلهٔ بسته را در کانون داشت
     (s.coach.pk = «l:<pid ِ مسئلهٔ بسته>»)، پس PRE.scope دامنهٔ گفت‌وگو را داد و تکه مدخلِ عادیِ «منتظر» شد: بی سطرِ «امروز» (C36) و با 🧭 ِ جداگانه. دامنهٔ گفت‌وگویی که
     **خودِ** همان مسئلهٔ بستهٔ همین سشن است، برای کمبودِ قلمرو با gap.step همان دامنهٔ «تکهٔ پس از بستن» است. مسئلهٔ تازه (pk دیگر، «c:n») دست نمی‌خورد. */
  var BACK_REF = /(?:بستیم|بستم|بسته[\s‌]*(?:شد|شده|است)|حل(?:ش)?[\s‌]*(?:کردیم|کردم|شد))|(?:تکه|تیکه)(?:ٔ|ی|ه|‌ی)?[\s‌]*(?:تازه|دیگه|دیگر|جدید)/;
  function closedChat(s, sc, g) {
    if (!sc || !sc.sess) return null; var lt = lateScope(s, g); if (!lt) return null;
    if (String(sc.pk || "") === "l:" + lt.pid) return lt;
    /* مسئلهٔ گفت‌وگوی تازه (c:n) فقط وقتی تکهٔ همان مسئلهٔ بسته است که حرفِ خودش هم به آن برگردد: واژه‌ای از عنوانِ آن مسئله **و** نشانِ بازگشت («… که بستیم»،
       «حلش کردیم»، «یه تیکهٔ تازه») — مسئلهٔ تازهٔ پس از بستن («یه مسئلهٔ تازه دارم: پنلِ خورشیدی …») دست نمی‌خورد */
    try { var um = lastUser(s), t = String((um && um.text) || ""), r = A.liveRec && A.liveRec(lt.pid), T0 = {}; if (!r || !BACK_REF.test(t)) return null;
      toksOf(r.p.title).forEach(function (w) { if (!generic(w) && !/^[0-9۰-۹]/.test(w)) T0[w] = 1; });
      return toksOf(t).some(function (w) { return T0[w]; }) ? lt : null; } catch (e) { return null; }
  }
  function sysScope(s) { var sc0 = PRE.scope(s), lc = closedChat(s, sc0); if (lc) { var Rl = store(lc); if (Rl && (Rl.X.sys || []).some(function (e) { return e.late; })) return lc; } var sc = sc0; if (sc) return sc; var lt = lateScope(s), R = lt && store(lt); return R && (R.X.sys || []).some(function (e) { return e.late; }) ? lt : null; }
  PRE.sysScope = sysScope;
  var SELF_K = { fix: 1 };
  function sysOpen(s, sc, g, r, um, fp) {
    var R = store(sc); if (!R) return null; if (SELF_K[g.kind]) return null;
    if ((sc.late || closedProb(sc)) && !TERR_AREA.test(String(g.area || ""))) return null;   // دورِ ۲۶ (D26-54): برگهٔ خودِ صفحه تکهٔ هیچ مسئلهٔ بسته‌ای نیست (هر دو راهِ دامنه)
    var nk0 = stepNamedK(s, g), sn = stepNamingSheet(s, r.number);
    if (txt(g.step)) return sysEntry(s, sc, R, g, r, um, fp, g.step, "model");
    if (nk0) return sysEntry(s, sc, R, g, r, um, fp, nk0.t, "k#");
    if (sn) return sysEntry(s, sc, R, g, r, um, fp, sn, "steps#");
    var hk31 = herStepK31(s, sc, g); if (hk31) return sysEntry(s, sc, R, g, r, um, fp, hk31, "her#");
    var X = R.X; X.sysPend = X.sysPend || []; X.sysPend.push({ number: r.number || "", sheet: r.id || "", g: { title: g.title || "", area: g.area || "", kind: g.kind || "", missing: clip(g.missing || "", 600), abstract: clip(g.abstract || "", 600), where: clip(g.where || "", 300), why_not: clip(g.why_not || "", 600), evidence: clip(g.evidence || "", 600) }, fp: fp || regFP(), msg: mid(um), at: nowIso() }); R.put();
    return null;
  }
  PRE.sysOpen = sysOpen;
  /* گیرِ پیامی که برگهٔ کمبود از آن ثبت شد ⇒ علتِ «سامانه» (C23-2). برگه پیش از اجرای کنش‌ها ثبت می‌شود و رویدادِ گیر پس از آن — پس هم این‌جا و هم پس از coach_state */
  function sysMark(s) {
    if (!s) return; var W = {}; sysStores().forEach(function (o) { (o.X.sys || []).forEach(function (e) { if (e.sess === s.id && e.msg) W[e.msg] = e; }); });
    ((s.coachEv) || []).forEach(function (x) { var e = x && W[x.msg]; if (e && !x.ok && !x.wd && x.cause !== "prereq" && x.cause !== "sys") { x.cause = "sys"; x.causeWhy = "کمبودِ ابزار در سامانه — برگهٔ " + nn(e) + " («" + clip(e.title, 60) + "»)"; x.sheet = e.number; } });
  }
  PRE.sysMark = sysMark;
  if (typeof AS.fileGap === "function" && !AS.fileGap._r23sys) {
    var rawFG23 = AS.fileGap;
    AS.fileGap = function (s, g) {
      var um = lastUser(s), sc = null, fp = null; try { sc = closedChat(s, PRE.scope(s), g) || PRE.scope(s) || lateScope(s, g); } catch (e) { } try { fp = regFP(); } catch (e) { }
      return Promise.resolve(rawFG23.apply(this, arguments)).then(function (r) { try { if (r && !r.dup && sc && (r.number || r.local)) sysOpen(s, sc, g || {}, r, um, fp); } catch (e) { console.warn(e); } return r; });
    };
    Object.keys(rawFG23).forEach(function (k) { AS.fileGap[k] = rawFG23[k]; });
    AS.fileGap._r23sys = true;
  }
  /* «از راهِ دیگری حلش کرد» (بانکِ R23 #165): coach_state.sys_done {sheet, quote} با نقلِ همان پیام ⇒ نشانِ منتظر با تاریخچه بسته می‌شود؛ رسیدنِ بعدیِ ابزار دیگر از سر نمی‌گیرد.
     دورِ ۲۴ (R1، B24·D19): خطِ صفحه در گفت‌وگو (با ضمیرِ خودِ او) و یادداشتی زیرِ برگه برای روتین؛ پرسش («راهِ دیگه‌ای هست؟») یا بی‌حالی («خسته‌ام») گزارشِ انجام نیست. */
  var DONE_V = /(?:کردم|کردیم|درآوردم|درآوردیم|گشتم|گشتیم|برداشتم|یافتم|ساختم|رسیدم|فهمیدم|پیدا|حلش|حل شد|لازم[\s‌]*نیست|نیازی[\s‌]*نیست)/;
  PRE.sysDone = function (s, a) {
    var um = lastUser(s), d = a && a.sys_done; if (!um || !d || typeof d !== "object") return;
    var q = txt(d.quote), n = String(d.sheet || d.number || "").replace(/[^0-9۰-۹]/g, "").replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); if (!q || !quoteIn(q, um.text) || !n) return;
    var span = herSpan(q, um.text); if (/[؟?]\s*$/.test(span) || !DONE_V.test(span)) return;
    /* دورِ ۲۶ (A26-36 — tA1 p13): برگه‌ای که روتین «بی ساختن» بست («⛔ … گام باز می‌ماند؛ از راهِ دیگری») و او واقعاً از راهِ دیگری رفت — sys_done بی‌صدا می‌افتاد
       (فقط wait/arrived دیده می‌شد): نه سطرِ «✓ از راهِ دیگری برداشته شد»، نه رویدادی در 📜. حالا همان سطر و همان رویداد؛ فقط یادداشتِ زیرِ برگه نمی‌رود (برگه را روتین
       بسته و این گام دیگر چیزی از آن نمی‌خواهد — یادداشتِ مالک آن را بی‌جهت دوباره باز می‌کرد). */
    var sc = sysScope(s), R = sc && store(sc); if (!R) return; var e = (R.X.sys || []).filter(function (x) { return String(x.number) === n && (x.state === "wait" || x.state === "arrived" || x.state === "declined"); })[0]; if (!e) return;
    var wasNo = e.state === "declined";
    /* rebuild37 dossier37 (C36-5 C tC1 p19): she had just taken back her «نه» in a two-tool tie («اشتباهی گفتم نه … همون بود») — the step was done with one of
       the arrived tools, not «از راهِ دیگری». Provenance: the sheet's own last check is that take-back. */
    /* dossier37b (ruling 3): sys_done.tool names it; a tool that arrived and that she confirmed is the tool she used, not «از راهِ دیگری» */
    var arr37 = !!(A.DS37 && A.DS37.on() && e.state === "arrived" && e.tool && e.tool.fa), via37 = arr37 || !!(A.DS37 && A.DS37.on() && A.DS37.doneByTool(e)), tool37 = arr37 ? String(e.tool.fa) : via37 ? A.DS37.toolOfAsk(e, d.tool) : "";
    e.state = "other"; e.otherAt = nowIso(); e.otherQuote = span; if (via37) e.otherVia37 = "tool"; delete e.ask; if (wasNo && !e.ack) e.ack = nowIso();
    var sh = shoma(s);
    if (via37) { if (tool37) e.otherTool37 = tool37; swEv(sc, e, "other", "✓ گامِ «" + clip(e.step, 60) + "» " + A.DS37.toolDoneFa(tool37), ["از حرفِ " + (sh ? "خودتان" : "خودت") + ": «" + clip(e.otherQuote, 200) + "»", "برگهٔ " + nn(e) + " دیگر منتظرِ این گام نیست"], A.DS37.toolDoneFa(tool37)); waitEv(sc, e); stepsSync(e);
      s.msgs = s.msgs || []; s.msgs.push({ role: "sys", at: nowIso(), k23: e.id, text: "✓ گامِ «" + clip(e.step, 70) + "» " + A.DS37.toolDoneFa(tool37) + " — دیگر منتظرِ برگهٔ " + nn(e) + " نیست." }); R.put(); S.put(s); return; }
    swEv(sc, e, "other", "✓ گامِ «" + clip(e.step, 60) + "» از راهِ دیگری برداشته شد", ["از حرفِ " + (sh ? "خودتان" : "خودت") + ": «" + clip(e.otherQuote, 200) + "»", wasNo ? "برگهٔ " + nn(e) + " پیش‌تر بی ساختن بسته شده بود — این گام دیگر چیزی از آن نمی‌خواهد" : "برگهٔ " + nn(e) + " دیگر منتظرِ این گام نیست (برگه برای دیگران سرِ جایش می‌ماند)"], "از راهِ دیگری — بی انتظار");
    waitEv(sc, e); stepsSync(e);
    s.msgs = s.msgs || []; s.msgs.push({ role: "sys", at: nowIso(), k23: e.id, text: (sh ? "✓ گامِ «" + clip(e.step, 70) + "» را از راهِ دیگری برداشتید" : "✓ گامِ «" + clip(e.step, 70) + "» از راهِ دیگری برداشته شد") + (wasNo ? " — برگهٔ " + nn(e) + " پیش‌تر بی ساختن بسته شده بود؛ این گام دیگر چیزی منتظر ندارد." : " — دیگر منتظرِ برگهٔ " + nn(e) + " نیست؛ زیرِ برگه برای روتینِ مسئول نوشتم (برگه برای کاربرانِ دیگر سرِ جایش می‌ماند).") });
    if (wasNo) { R.put(); S.put(s); return; }
    sheetSeen(e, "open");
    if (e.sheet && A.HOST && A.HOST.note) Promise.resolve(A.HOST.note(e.sheet, "[دستیار · حلقهٔ قلمرو — گام از راهِ دیگر برداشته شد]\nکاربر گامِ «" + e.step + "» را از راهِ دیگری برداشت («" + clip(e.otherQuote, 200) + "»). این گام دیگر منتظرِ این برگه نیست — هنوز لازم است؟ برای کاربرانِ دیگر برگه سرِ جایش می‌ماند؛ تصمیمِ ساختن با روتینِ مالک است.")).then(null, function () { });
    R.put(); S.put(s);
  };
  /* پاسخِ او به «این ابزارِ تازه همان است…؟»: coach_state.sys_fit {sheet, fit, quote} با نقل، یا «آره/بله/همونه» و «نه/همون نیست» ِ آغازِ پیامِ بعدی */
  var FIT_YES = /^\s*(?:آره|آری|اره|بله|بلی|آها|همینه|همونه|همون[\s‌]*است|همان[\s‌]*است|درسته|دقیقاً|دقیقا|yes)(?=[\s،,.!]|$)/i, FIT_NO = /^\s*(?:نه|نخیر|نیست|نه[\s‌]*همون|همون[\s‌]*نیست|همان[\s‌]*نیست|این[\s‌]*نیست|ربطی[\s‌]*نداره|به[\s‌]*کارم[\s‌]*نمیاد|no)(?=[\s،,.!]|$)/i;
  function fitAnswer(o, e, yes, byQuote, span) {
    var it = { kind: e.ask.kind, id: e.ask.id, fa: e.ask.fa, go: e.ask.go, text: e.ask.text }, sn = e.ask.sn || 0;
    if (yes) { arrive(o, e, it, "ask", e.ask.w || []); return true; }
    herNo(o, e, it, sn, byQuote, span);
    return true;
  }
  /* «نه / همون نیست» ِ خودِ او — به پرسشِ صفحه، یا پس از «ابزارِ لازم آمد» (دورِ ۲۵، S1 B25·D1 = D25-21: ردِ صریحِ او پس از «رسید» مدخل را «از سر گرفته شد ✓»
     می‌کرد، برگه بسته می‌ماند و خطِ «امروز» می‌رفت — گامِ منتظرش گم می‌شد). یک راه برای هر دو: آن چیز ردشدهٔ اوست (دیگر نامزد نیست، و نامزدِ بعدی باید از آن
     قوی‌تر باشد)، گام دوباره «منتظر» است، زیرِ برگه یادداشت می‌رود (دوباره باز)، و «امروز» می‌گوید دوباره منتظر است. */
  /* دورِ ۲۷ (B27·D16 — tB1 p9): پس از «ابزارِ لازم آمد»، «نه» ای که **نامزدِ دیگری** را با نام می‌برد و نامِ ابزارِ رسیده را نمی‌برد، ردِ همان نامزد است — نه ردِ ابزارِ
     رسیده (پیش‌تر ابزارِ درست «پس گرفته شد» و برگه دوباره باز می‌شد). آن نامزد کنار می‌رود (rejected) و یک خط به او می‌گوید؛ ابزارِ رسیده سرِ جایش می‌ماند. */
  function otherNamed(e, m) {
    if (!e.tool || namedIn(e.tool.fa, m) || quotedIs(m, e.tool.fa)) return false;
    var L0 = namedItems(m).filter(function (it) { return it.id !== e.tool.id; }); if (!L0.length) return false;
    L0.forEach(function (it) { if ((e.rejected = e.rejected || []).indexOf(it.id) < 0) e.rejected.push(it.id); });
    (e.checks = e.checks || []).push({ at: nowIso(), ok: null, drop: true, item: L0.map(function (it) { return it.kind + ":" + it.id; }).join(","), reason: "«" + L0.map(function (it) { return clip(it.fa, 50); }).join("» و «") + "» — خودش گفت به کارِ این گام نمی‌آید؛ «" + clip(e.tool.fa, 50) + "» همان ابزارِ رسیده می‌ماند" });
    sysMsg(e, "✓ «" + L0.map(function (it) { return clip(it.fa, 50); }).join("» و «") + "» برای گامِ «" + clip(e.step, 70) + "» کنار رفت — ابزارِ رسیده همان «" + clip(e.tool.fa, 50) + "» است و سرِ جایش می‌ماند.");
    return true;
  }
  function herNo(o, e, it, sn, byQuote, span, others) {
    var OT = others || [], names = [it].concat(OT).map(function (c) { return clip(c.fa, 60); }), pa = e.ask && e.ask.id ? e.ask : null;
    [it].concat(OT).forEach(function (c) { if ((e.rejected = e.rejected || []).indexOf(c.id) < 0) e.rejected.push(c.id); if ((c.sn || 0) > (e.rejS || 0)) e.rejS = c.sn; });
    delete e.ask; if ((sn || 0) > (e.rejS || 0)) e.rejS = sn;
    var was = e.state; e.state = "wait"; delete e.tool; delete e.how; delete e.arrivedAt; delete e.resumeKey; delete e.resumedAt;
    /* دورِ ۲۶ (U58): رویدادِ پیشین سرانجامِ خودش را می‌گیرد و سرِ جایش می‌ماند — «رسید» ِ نادرست از 📜 پاک نمی‌شود */
    /* دورِ ۳۱ (loop، A31-45 — A tA1 p14→p15): «نه، اینم نیست» پس از پرسشِ دونامی «خودش گفت هیچ‌کدام» ثبت می‌شد — واژه‌ای که نگفت. «نه» ِ بی‌نام همچنان ردِ همه است
       (قاعدهٔ دورِ ۲۶)، ولی سطر عینِ حرفِ خودش را می‌آورد و فقط وقتی «هیچ‌کدام» می‌گوید که خودش گفته باشد. */
    var none31 = OT.length && NONE_T.test(String(span || "")), herT31 = OT.length && !none31 && txt(span);
    if (pa) evOut(o.sc, e, pa.evk || "ask", OT.length ? (herT31 ? "جواب: «" + clip(span, 60) + "» — هیچ‌کدام برگزیده نشد" : "جواب: هیچ‌کدام همان نیست") : "جواب: همان نیست");
    if (was !== "wait") { evOut(o.sc, e, e.backK || "back", "پس گرفته شد — به گفتهٔ خودش همان نبود"); if (was === "resumed") evOut(o.sc, e, e.resK || "resume", "پس گرفته شد — به گفتهٔ خودش آن ابزار همان نبود"); }
    e.backBy = { at: nowIso(), id: it.id, fa: OT.length ? clip(names.join("» و «"), 160) : clip(it.fa, 80), q: clip(span || "", 200), was: was, key: curMsgKey() }; e.lastRej = { it: it, sn: sn || 0, alts: OT };
    (e.rejHist = e.rejHist || []).push({ it: { kind: it.kind, id: it.id, fa: clip(it.fa, 80), go: it.go, text: clip(it.text || "", 600) }, sn: sn || 0, alts: OT.length, q: clip(span || "", 200), was: was, at: nowIso() });
    mismatch(o, e, [it].concat(OT), "«" + names.join("» و «") + "» — " + (herT31 ? "جوابِ خودش «" + clip(span, 160) + "» بود و هیچ‌کدام را برنگزید؛ هیچ‌یک به‌جای چیزی که گامِ «" + clip(e.step, 80) + "» لازم داشت پذیرفته نشد" : (byQuote ? "به گفتهٔ خودش" : "خودش گفت") + (OT.length ? " هیچ‌کدام" : "") + " همان چیزی نیست که گامِ «" + clip(e.step, 80) + "» لازم داشت" + (span ? " («" + clip(span, 160) + "»)" : "")) + "؛ آن نیاز هنوز جواب نگرفته" + (was !== "wait" ? " (پیش‌تر «رسید» اعلام شده بود — پس گرفته شد)" : ""), true,
      was !== "wait" ? "«" + clip(it.fa, 50) + "» را «رسید» اعلام کرده بودم و نادرست بود" : "");
    stepsSync(e);
  }
  /* ---------- دورِ ۲۶ (Q7، C20؛ U62 = B26x·D27/D28، D26-20): گرهِ واقعی — جواب با نام‌بردنِ یکی، همان جواب است ----------
     tB1y: «دومی — «بانکِ ثبت‌های اختراعِ جهانی» همونیه …؛ بانکِ ایران به کارم نمیاد» ⇒ قرارداد برای «ایران» fit=false می‌خواست و صفحه دربارهٔ «جهانی» **دوباره** می‌پرسید
     («آره، گفتم که»)، با خطِ «(گفتی همان نیست)» برای کسی که درست را نام برده بود. حالا خودِ صفحه از حرفِ او می‌خواند کدام را برگزید: نامِ کامل، واژه‌ای که فقط در نامِ
     همان نامزد هست («جهانی»/«ایران»)، یا «اولی/دومی/سومی/آن یکی» — در بندی که نفی نیست. دقیقاً یکی ⇒ همان می‌رسد (تأییدِ خودش)، بقیه «برگزیده نشد» (نه «رد»، بی یادداشتِ
     بازکردنِ برگه). «هیچ‌کدام» یا «نه» ِ بی‌نام ⇒ همه رد. «آره» ِ بی‌نام ⇒ صفحه حدس نمی‌زند: می‌پرسد کدام. فقط نفیِ یکی ⇒ همان کنار می‌رود و دربارهٔ مانده می‌پرسد. */
  function tieCands(e) { var a = e.ask || {}; return [{ kind: a.kind, id: a.id, fa: a.fa, go: a.go, text: a.text, sn: a.sn || 0, w: a.w || [] }].concat(a.alts || []); }
  var ORD_T = [/(?:^|[\s‌«(])(?:اولی|اوّلی|نخستی)(?=$|[\s‌»).،,؛!:—–-])/, /(?:^|[\s‌«(])دومی(?=$|[\s‌»).،,؛!:—–-])/, /(?:^|[\s‌«(])سومی(?=$|[\s‌»).،,؛!:—–-])/];
  var OTHER_T = /(?:اون|آن)[\s‌]*(?:یکی|دیگه|دیگر)|دیگری/, NONE_T = /هیچ[\s‌]*(?:کدام|کدوم|یک)/;
  var NEG_T = /(?:^|[\s‌])(?:نه|نیست|نبود|نمیاد|نمی[‌\s]?\S+)(?=$|[\s‌.،,؛!»])/;
  /* دورِ ۳۱ (loop، C31-12 — C tC1t p15 «دو تا ابزار اومده. اون «کارگاهی» همونیه که برای گامِ قیمت می‌خواستم»): ابزاری که خودش با نام برمی‌گزیند شاید همان نباشد که
     صفحه پرسید — نامزدِ دیگری از همین برگه که از لحظهٔ ثبتِ برگه آمده (regDiff)، کنار گذاشته نشده و با نیازِ گام دست‌کم یک واژه دارد. پیش‌تر نامِ او فقط با نامزدهای
     همان پرسش سنجیده می‌شد ⇒ «کارگاهی» به هیچ نامزدی نمی‌خورد و صفحه هیچ نمی‌کرد (یا، پیش از داور، ابزارِ پرسیده را «رسید» می‌زد). حالا آن نامزدها هم در
     سنجشِ نام هستند؛ گزینشِ یکی از آن‌ها همان گزینشِ اوست (C54: نام‌بردنِ یک نامزد با بخشِ متمایزِ نامش). */
  function extCands(e) {
    if (!e || !e.ask || !e.fp) return []; var have = {}; tieCands(e).forEach(function (c) { have[c.id] = 1; }); var RL = ruledFor(e);
    try { return regDiff(e.fp).filter(function (it) { if (have[it.id] || RL.indexOf(it.id) >= 0) return false; have[it.id] = 1; return score(e, it).n >= 1; }).map(function (it) { return { kind: it.kind, id: it.id, fa: clip(it.fa, 80), go: it.go, text: clip(it.text, 600), sn: 0, w: [], ext31: 1 }; }); } catch (er) { return []; }
  }
  /* دورِ ۳۱ (loop، C31-12 — C tC1 «بازش کردم: میگه از رفتارِ گذشته بپرس، نه از نظرشون»): «نه» ای که خودش بخشی از نامِ نامزد است («… رفتارِ گذشته، نه نظر») ردِ آن
     نامزد نیست — بندی که جز «نه» و حرف‌های اضافه فقط واژه‌های همان نام را دارد نقلِ همان نام است و هیچ حکمی نمی‌سازد. */
  var NAMENEG31 = /(?:^|\s)(?:نه|نیست|نبود)(?=\s|$)/;
  function nameNegFrag(cl, c) {
    if (!c || !NAMENEG31.test(zk(c.fa)) || !NAMENEG31.test(zk(cl))) return false; var NW = rawW(c.fa).map(function (w) { return w.replace(/[ِٔ]/g, ""); });
    var W = rawW(cl).filter(function (w) { return !W2_STOP.test(w) && !/^(?:نه|نیست|نبود)$/.test(w); }); if (!W.length) return false;
    return W.every(function (w) { return NW.some(function (n) { return n.length >= 3 && (w.indexOf(n) === 0 || n.indexOf(w) === 0); }); });
  }
  function tiePick(e, m, opt) {
    opt = opt || {};
    var C = tieCands(e).concat(opt.ext === false || (!Q31.L2 && opt.ext !== true) ? [] : extCands(e)), TK = C.map(function (c) { return labelToks(c.fa); }), pos = {}, neg = {};
    var own = TK.map(function (tk, i) { return tk.filter(function (w) { return !TK.some(function (o2, j) { return j !== i && o2.indexOf(w) >= 0; }); }); });
    /* دورِ ۲۷ (C54؛ بانکِ R27 #259، #268، #255): بخشِ متمایزِ نام به ریختِ نوشته‌شدهٔ خودش هم — بی فاصله و نیم‌فاصله («دو مرحله ای» = «دومرحله‌ای»)، و با پسوندِ
       گفتاری («بلوتوثیه»، «بلوتوثی» ⊃ «بلوتوث») — فقط واژهٔ ≥۳ حرفیِ نامی که در نامِ نامزدِ دیگر نیست و واژهٔ عامِ حلقه نیست */
    var RWN = C.map(function (c) { return rawW(c.fa).filter(function (w) { return w.length >= 3 && !W2_STOP.test(w); }); });
    var ownR = RWN.map(function (L, i) { return L.filter(function (w) { var t1 = toksOf(w)[0]; return !(t1 && generic(t1)) && !RWN.some(function (o2, j) { return j !== i && o2.some(function (x) { return x.indexOf(w) >= 0 || w.indexOf(x) >= 0; }); }); }); });
    /* سه ردهٔ اشاره، به ترتیبِ اعتبار: (۱) نام — نامِ کامل، یا واژه‌ای که فقط در نامِ همان نامزد هست، در بندی که خودش «برگزیدن» یا «ردکردن» است (همون/همینه/می‌خوام…،
       نفی، یا بندِ کوتاهِ نام‌بَر) تا واژهٔ اتفاقی («بذار اول مقایسه‌شون کنم») گزینش خوانده نشود؛ (۲) شماره — «اولی/دومی/سومی» به ترتیبِ خودِ پرسشِ صفحه؛ (۳) «آن یکی» —
       نسبت به آنچه در همین پیام نام برده شد، و اگر چیزی نام برده نشد نسبت به «این» ِ پرسش (نامزدِ دوم). نام بر شماره مقدم است؛ «هیچ‌کدام» بر همه. */
    /* دورِ ۲۷ (C80): در «کوتاه» بودنِ بند، نامِ درونِ «…» یک واژه است («‌«تشخیصِ پلهٔ ماندگار …» نه» بندِ کوتاهِ رد است) */
    /* دورِ ۳۱ (answer، C208 (c) — C31-11 tC1 p16 S1): بندِ شرطی/فرضی پاسخ نیست (ST.hypoCut ِ a45، هم‌طول)؛ و بندی که فقط رسیدن/ساختنِ ابزار را گزارش می‌کند
       («دیدم روتین برای همون برگه این بار «خلاقیت» رو ساخته») برگزیدن نیست — «همون» ِ آن «همون برگه» است، نه «همون ابزار». */
    var m0 = String(m || ""); try { if (A.STORY && A.STORY.hypoCut) m0 = A.STORY.hypoCut(m0); } catch (eH) { }
    var CLS = m0.split(/[،,؛;.!؟?\n|]+|\s(?:ولی|اما|بلکه)\s/).filter(function (cl) { return !!txt(cl) && !(REPORT31.test(cl) && !PICK31.test(cl)); }), mark = function (o2, i, ng) { (ng ? o2.neg : o2.pos)[i] = 1; };
    var NM = { pos: {}, neg: {} }, OR = { pos: {}, neg: {} }, OTH = [];
    CLS.forEach(function (cl) {
      /* نفی فقط وقتی «ردِ همان نامزد» است که ریختِ رد دارد («به کارم نمیاد»، «همون نیست»…) یا بند کوتاه و نام‌بَر است («ایران نه») — فعلِ منفیِ اتفاقیِ یک جملهٔ
         بلند («جهان رو که نمی‌شه یه‌شبه گشت») رد نیست */
      if (C.some(function (c) { return nameNegFrag(cl, c); })) return;   // دورِ ۳۱ (C31-12): نقلِ نامی که خودش «نه» دارد
      var short = rawW(String(cl).replace(/«[^»]*»/g, " نام ")).length <= 3, ng = NOFIT.test(cl) || (short && NEG_T.test(cl)), said = ng || PICK_T.test(cl) || short || !!opt.said, any = false;
      var Z = zk(cl), T2 = toksOf(cl);
      C.forEach(function (c, i) {
        var whole = zk(c.fa).trim().length >= 2 && Z.indexOf(zk(c.fa)) >= 0 && !C.some(function (c2, j) { return j !== i && zk(c2.fa) === zk(c.fa); });
        var ZC = rawW(cl).join("");
        if (whole || (said && ((own[i].length && own[i].some(function (w) { return T2.indexOf(w) >= 0; })) || ownR[i].some(function (w) { return ZC.indexOf(w) >= 0; })))) { mark(NM, i, ng); any = true; }
        if (ORD_T[i] && ORD_T[i].test(cl)) { mark(OR, i, ng); any = true; }
      });
      if (!any && OTHER_T.test(cl) && C.length === 2) OTH.push(ng);
    });
    var src = Object.keys(NM.pos).length || Object.keys(NM.neg).length ? NM : OR; pos = src.pos; neg = src.neg;
    var refd = Object.keys(src.pos).length + Object.keys(src.neg).length > 0;   // دورِ ۲۷ (C54/C81): نام یا شماره — پیش از «آن یکی» ِ بی‌مرجع
    if (OTH.length) { var named = Object.keys(pos).concat(Object.keys(neg)).filter(function (x, i2, a) { return a.indexOf(x) === i2; }), tgt = named.length === 1 ? 1 - (+named[0]) : named.length ? -1 : 1; if (tgt >= 0) OTH.forEach(function (ng) { (ng ? neg : pos)[tgt] = 1; }); }
    /* دورِ ۲۷ (C54، tB1z p9): «هیچ‌کدام» فقط در بندی که خودش جواب است (کوتاه، یا ریختِ رد) — «… دو تا محصول مشابه هست ولی هیچ‌کدوم دو تا خوندن ندارن» دربارهٔ
       محصول‌هاست، نه ردِ هر دو ابزار. byName: گزینش از راهِ نام یا شمارهٔ ترتیبِ فهرستِ صفحه بود (C81؛ نه «آره» یا «آن یکی» ِ بی‌مرجع) — شرطِ خواندنِ جواب پیش از آن‌که مربی پرسش را پرسیده باشد. */
    var none = CLS.some(function (cl) { return NONE_T.test(cl) && (rawW(cl).length <= 3 || NOFIT.test(cl)); });
    var P = none ? [] : Object.keys(pos).filter(function (i) { return !neg[i]; }), N = none ? [] : Object.keys(neg).filter(function (i) { return !pos[i]; });
    return { one: P.length === 1 ? C[+P[0]] : null, many: P.length > 1, none: none, neg: N.map(function (i) { return C[+i]; }), byName: refd && (P.length > 0 || N.length > 0) };
  }
  /* دورِ ۳۱ (C208): گزارشِ رسیدن/ساختن (نه گزینش) و واژه‌های گزینشِ صریح که گزارش را گزینش می‌کنند («همون رو ساخته که می‌خواستم») */
  var REPORT31 = /(?:^|[\s‌])(?:دیدم|دیدیم)(?![آ-ی])|ساخته(?:ن|اند|‌اند)?(?![آ-ی])|(?:^|[\s‌])ساخت(?:ن|ند)?(?![آ-ی])|فرستاده|جواب[\s‌]*(?:داده|گرفته)|اومده|آمده/;
  var PICK31 = /می[‌\s]?خوا(?:م|هم|ستم)|به[\s‌]*کارم[\s‌]*میاد|لازم[\s‌]*(?:دارم|داشتم)|انتخاب|برمی[‌\s]?دارم|همینه|همونه|همون[\s‌]*(?:بود|است)(?![آ-ی])|درسته/;
  var PICK_T = /همون|همان|همین|می[‌\s]?خوام|می[‌\s]?خواهم|می[‌\s]?خواستم|درسته|خوبه|بهتره|به[\s‌]*کارم[\s‌]*میاد|لازم(?:ه|[\s‌]*دار|[\s‌]*داشت)|انتخاب|برمی[‌\s]?دارم/;
  PRE.sysTiePick = function (e, m) { var r = tiePick(e, m); return { one: r.one ? r.one.id : "", many: r.many, none: r.none, neg: r.neg.map(function (c) { return c.id; }), byName: !!r.byName }; };
  /* دورِ ۲۷ (C54؛ D27-28 oD1e2 p6، C27-28 tC1t p17، B27·D19 tB1z p9): ❓ ِ صفحه در گفت‌وگو و «امروز» به او **نشان داده شد** (خطِ صفحه)، ولی هنوز «پرسشِ نوبت» ِ
     مربی نشده بود (ask.key خالی) — جوابش در نخستین پیامِ پس از آن خوانده نمی‌شد و ❓ همه‌جا می‌ماند. پرسشِ نشان‌داده‌شده پرسش است: پیامی که **پس از** آن آمد و یکی از
     نامزدها را با نام برگزید یا رد کرد، جواب است. بی نام («آره»، «نه» دربارهٔ چیزِ دیگر، شماره) ⇒ هنوز جواب نیست تا مربی بپرسد (همان قاعدهٔ پیشین). */
  function askShown(e, um) { return !!(e && e.ask && !e.ask.key && e.ask.at && um && String(e.ask.at) < String(um.at || "")); }
  /* ❓ ِ همین مدخل آخرین چیزی است که پیش از پیامِ او در گفت‌وگو آمد (هیچ پاسخِ دستیاری پس از آن نبود) ⇒ «آره/نه» ِ بی‌نام هم جوابِ همان است (C49: تازه‌ترین پرسشِ نشان‌داده) */
  function askLast(e, s, um) {
    if (!askShown(e, um)) return false; var M = (s && s.msgs) || [], i = M.indexOf(um); if (i < 0) return false;
    for (var j = i - 1; j >= 0; j--) { var x = M[j]; if (!x || isUser(x)) return false; if (x.role === "sys" && x.k23 === e.id && /^\s*❓/.test(String(x.text || ""))) return true; if (x.role !== "sys") return false; }
    return false;
  }
  function shownNamed(e, um) { if (!askShown(e, um) || /[؟?]\s*$/.test(String(um.text || "").trim())) return null; var pk = tiePick(e, um.text); return pk.byName && !pk.many && (pk.one || pk.neg.length) ? pk : null; }
  function tieChoose(o, e, c, span) {
    var rest = tieCands(e).filter(function (x) { return x.id !== c.id; });
    rest.forEach(function (x) { if ((e.passed = e.passed || []).indexOf(x.id) < 0) e.passed.push(x.id); });
    e.ask = Object.assign({}, e.ask, { id: c.id, kind: c.kind, fa: c.fa, faL: clip(c.fa, 60), go: c.go, text: c.text, sn: c.sn || 0, w: c.w || [], alt: [], alts: [] });
    arrive(o, e, c, "ask", c.w || [], " — از میانِ " + (e.ask && e.ask.unc ? "نامزدهای ناروشن" : "هم‌امتیازها") + " خودش همین را برگزید" + (span ? " («" + clip(span, 120) + "»)" : "") + "؛ «" + rest.map(function (x) { return clip(x.fa, 50); }).join("» و «") + "» برگزیده نشد");
  }
  function tieNone(o, e, byQuote, span) { var C = tieCands(e); herNo(o, e, C[0], C[0].sn, byQuote, span, C.slice(1)); }
  function tieDrop(o, e, D, span) {
    var C = tieCands(e).filter(function (c) { return !D.some(function (d) { return d.id === c.id; }); }); if (!C.length) { tieNone(o, e, false, span); return; }
    D.forEach(function (d) { if ((e.rejected = e.rejected || []).indexOf(d.id) < 0) e.rejected.push(d.id); });
    (e.checks = e.checks || []).push({ at: nowIso(), ok: null, drop: true, item: D.map(function (d) { return d.kind + ":" + d.id; }).join(","), reason: "«" + D.map(function (d) { return clip(d.fa, 50); }).join("» و «") + "» — خودش گفت این یکی نیست" + (span ? " («" + clip(span, 120) + "»)" : "") + "؛ دربارهٔ «" + C.map(function (c) { return clip(c.fa, 50); }).join("» و «") + "» هنوز جواب نداده" });
    var L28 = tieLabels28(C); e.ask = Object.assign({}, e.ask, { id: C[0].id, kind: C[0].kind, fa: C[0].fa, faL: L28[0], go: C[0].go, text: C[0].text, sn: C[0].sn || 0, w: C[0].w || [], alt: L28.slice(1), alts: C.slice(1), key: "", n: 0, which: 0 });
    waitEv(o.sc, e); o.put();
  }
  /* دورِ ۳۱ (loop، C31-12): گزینشِ نامزدی که صفحه نپرسیده بود (extCands) ⇒ همان می‌رسد (تأییدِ خودش)؛ ردِ چنین نامزدی فقط همان را کنار می‌گذارد و پرسشِ صفحه باز می‌ماند */
  function pickOther31(o, e, pk, span) {
    if (!pk || !e.ask) return false;
    if (pk.one && pk.one.ext31 && !pk.many) { tieChoose(o, e, pk.one, span); return true; }
    var D = (pk.neg || []).filter(function (c) { return c.ext31; }); if (!pk.one && D.length && D.length === (pk.neg || []).length) { D.forEach(function (d) { if ((e.rejected = e.rejected || []).indexOf(d.id) < 0) e.rejected.push(d.id); }); o.put(); return true; }
    return false;
  }
  function tieAnswer(o, e, m, yes, no, byQuote, span, pickName) {
    if (dupTie28(tieCands(e)) && MERGE28.test(String(m || "")) && !NONE_T.test(String(m || ""))) { tieChoose(o, e, tieCands(e)[0], span); return true; }   // C129
    var pk = tiePick(e, m), byN = pickName ? tieCands(e).concat(extCands(e)).filter(function (c) { return c.id === pickName || zk(c.fa) === zk(pickName); })[0] : null;
    if (pk.one) { tieChoose(o, e, pk.one, span); return true; }
    /* دورِ ۳۱ (loop، C31-12): مدل «همان است» را با نقلِ حرفِ او گزارش داد ⇒ کدام نامزد را آن نقل نام می‌برد از خودِ نقل خوانده می‌شود (مدل گزارش می‌دهد، صفحه می‌سنجد) */
    if (byQuote && yes && span && !pk.many && !pk.none) { var pq31 = tiePick(e, span, { said: true, ext: true }); if (pq31.one && !pq31.many) { tieChoose(o, e, pq31.one, span); return true; } }
    if (byN && !pk.many && !pk.none && yes) { tieChoose(o, e, byN, span); return true; }   // مدل گزارش می‌دهد (pick)، صفحه نامزد بودنش را می‌سنجد
    if (pk.none || (no && !pk.neg.length && !pk.many)) { tieNone(o, e, byQuote, span); return true; }
    if (pk.neg.length && !pk.many) { tieDrop(o, e, pk.neg, span); return true; }
    if (yes || pk.many) { e.ask.which = curMsgKey() || 1; e.ask.n = 0; e.ask.key = ""; o.put(); return true; }   // «آره» ِ بی‌نام یا هر دو ⇒ صفحه برنمی‌گزیند؛ می‌پرسد کدام
    return false;
  }
  /* C5 (دورِ ۲۵): «نه» ِ اشتباهی برگشت‌پذیر است، با تاریخچه — ردِ پیشین در 📜 می‌ماند، رویدادِ «پس گرفت» افزوده می‌شود، همان برگه یادداشتِ تازه می‌گیرد (نه برگهٔ دوم) */
  function takeBack(o, e, span) {
    var it = e.lastRej.it, sn = e.lastRej.sn || 0; e.rejected = (e.rejected || []).filter(function (id) { return id !== it.id; }); if ((e.rejS || 0) <= sn) e.rejS = 0;
    (e.checks = e.checks || []).push({ at: nowIso(), ok: null, undo: true, item: it.kind + ":" + it.id, reason: "«نه» ِ پیشین را پس گرفت" + (span ? " («" + clip(span, 120) + "»)" : "") });
    var tieB = (e.lastRej.alts || []).length > 0;
    swEv(o.sc, e, "undo", tieB ? "↩ «نه» پس گرفته شد — کدام‌یک همان است؟" : "↩ «نه» پس گرفته شد: «" + clip(it.fa, 60) + "» همان است", ["گامِ منتظر: «" + clip(e.step, 120) + "»"].concat(span ? ["از حرفِ " + (shE(e) ? "خودتان" : "خودت") + ": «" + clip(span, 200) + "»"] : []), tieB ? "نگفت کدام — دوباره پرسیدم" : "همان ابزار پذیرفته شد", "undo" + (e.checks || []).filter(function (c) { return c.undo; }).length);
    /* دورِ ۲۶ (Q7): پس از ردِ **هر دو** نامزدِ یک گره، «اشتباه گفتم، همون بود» نمی‌گوید کدام ⇒ صفحه حدس نمی‌زند؛ همان پرسشِ گره برمی‌گردد (هر دو با نام) */
    var AL = e.lastRej.alts || [];
    if (AL.length) {
      e.rejected = (e.rejected || []).filter(function (id) { return !AL.some(function (c) { return c.id === id; }); }); e.rejS = 0;
      if (e.sheet && A.HOST && A.HOST.note) Promise.resolve(A.HOST.note(e.sheet, "[دستیار · حلقهٔ قلمرو — «نه» پس گرفته شد]\nکاربر گفت اشتباه کرده بود" + (span ? " («" + clip(span, 200) + "»)" : "") + "، ولی نگفت کدام‌یک از «" + [it].concat(AL).map(function (c) { return clip(c.fa, 60); }).join("» و «") + "» همان است — از خودش پرسیده شد. یادداشتِ پیشینِ «هیچ‌کدام همان نیست» دیگر برقرار نیست.")).then(null, function () { });
      delete e.lastRej;
      askFit(o, e, { best: { it: it, w: it.w || [], sn: sn }, tie: AL.map(function (c) { return { it: c, sn: c.sn || 0, w: c.w || [] }; }) }, "ask");
      return;
    }
    /* دورِ ۲۶ (U59، A26-35، D26-21): یادداشتِ پس‌گرفتن همان یادداشتی است که برگه را می‌بندد (sheetClose در arrive) — پیش‌تر یادداشت می‌رفت و برگه «باز» می‌ماند */
    if (e.sheet) { e.openBy = e.openBy || nowIso(); e.closeNote = "[دستیار · حلقهٔ قلمرو — «نه» پس گرفته شد]\nکاربر گفت اشتباه کرده بود: «" + clip(it.fa, 80) + "» همان چیزی است که گامِ «" + e.step + "» لازم داشت" + (span ? " («" + clip(span, 200) + "»)" : "") + ". یادداشتِ پیشینِ «همان نیست» دیگر برقرار نیست؛ این گام دیگر منتظرِ این برگه نیست."; }
    e.ask = { sn: sn }; arrive(o, e, it, "ask", []);
  }
  /* دورِ ۳۰ (A30-23 tA1 p21): «نه» ای که با نقل پس گرفته شد وقتی مسئله پیش‌تر بسته شده بود (مدخلِ moot) — مسئله بسته می‌ماند (C36)، ولی حرفِ او ثبت می‌شود و
     برگه‌ای که دیگر هیچ گامی منتظرش نیست با یادداشتِ همان پس‌گرفتن و تأییدِ خودِ او بسته می‌شود (R27 R7: پس‌گرفتنِ «نه» برگه را می‌بندد). */
  function mootBack(o, e, H, span) {
    var it = H.it; e.rejected = (e.rejected || []).filter(function (id) { return id !== it.id; });
    (e.checks = e.checks || []).push({ at: nowIso(), ok: null, undo: true, item: it.kind + ":" + it.id, reason: "«نه» ِ پیشین را پس گرفت" + (span ? " («" + clip(span, 120) + "»)" : "") + " — مسئله پیش‌تر بسته شده بود" });
    e.mootTool = { kind: it.kind, id: it.id, fa: clip(it.fa, 80), go: it.go, at: nowIso(), by: "her" }; e.mootAck = nowIso();
    swEv(o.sc, e, "undo", "↩ «نه» پس گرفته شد: «" + clip(it.fa, 60) + "» همان بود", ["گامی که منتظرش بود: «" + clip(e.step, 120) + "»"].concat(span ? ["از حرفِ " + (shE(e) ? "خودتان" : "خودت") + ": «" + clip(span, 200) + "»"] : []).concat(["مسئله پیش‌تر بسته شده بود و بسته می‌ماند"]), "برگه بسته شد", "undo" + (e.checks || []).filter(function (c) { return c.undo; }).length);
    var closed = false;
    if (e.sheet) { e.openBy = e.openBy || nowIso(); e.closeNote = "[دستیار · حلقهٔ قلمرو — «نه» پس گرفته شد]\nکاربر گفت اشتباه کرده بود: «" + clip(it.fa, 80) + "» همان چیزی بود که گامِ «" + e.step + "» لازم داشت" + (span ? " («" + clip(span, 200) + "»)" : "") + ". مسئله پیش‌تر بسته شده بود؛ یادداشتِ پیشینِ «همان نیست» دیگر برقرار نیست و هیچ گامی منتظرِ این برگه نیست."; closed = sheetClose(o, e, it, true); }
    sysMsg(e, "↩ پس‌گرفتنِ «نه» ثبت شد: «" + clip(it.fa, 60) + "» همان ابزارِ گامِ «" + clip(e.step, 70) + "» بود. مسئله پیش‌تر بسته شده بود و بسته می‌ماند" + (closed ? "؛ زیرِ برگهٔ " + nn(e) + " نوشتم و برگه را بستم." : "."));
    stepsSync(e); o.put();
  }
  var REOPEN_T = /(?:^|[\s‌،,])(?:باز(?:ش|ـش)?[\s‌]*(?:کن|کنید|کنیم)|دوباره[\s‌]+باز(?:ش)?[\s‌]*(?:کن|کنید|کنیم))(?=$|[\s‌،,.!])/;
  var TAKE_BACK = /(?:اشتباه(?:ی)?|غلط)[^.؟?\n]{0,30}(?:گفتم|کردم|زدم|بود)[^؟?\n]{0,30}(?:همون|همان|همین)(?:ه|[\s‌]*است|[\s‌]*بود)|نه[،,\s‌]+(?:همون|همان)[\s‌]*بود/;
  /* دورِ ۳۰ (B30·D3 tB1 c21–c23؛ C20 / R27 R7): «نه» ِ او آخرین حکمِ **خودِ او** است تا وقتی چیزی (رسیدن، پرسش، پس‌گرفتن) جایش را بگیرد. وارسیِ صفحه
     (گذرِ برگه پس از «نه»: mismatch بی byHer) حکمِ او نیست و پس‌گرفتنِ «نه» را نمی‌بندد — پیش‌تر یک گذرِ تازه که پس از «نه» آمد آخرین سطرِ checks می‌شد و
     «اشتباهی گفتم نه؛ همون بود» دیگر خوانده نمی‌شد (مسئله بی ابزار بسته شد). */
  function backNow(e) {
    if (!(e && e.state === "wait" && !e.ask && e.backBy)) return false; var C = e.checks || [], since = String(e.backBy.at || "");
    for (var i = C.length - 1; i >= 0; i--) { var c = C[i]; if (c && c.mismatch && !c.byHer && String(c.at || "") >= since) continue; return !!(c && c.mismatch && c.byHer); }
    return false;
  }
  PRE.sysBackNow = backNow;
  /* ردِ جورشدن به معنا (نه فقط «نه» ِ آغازِ پیام): «همون نیست»، «ربطی نداره»، «به کارِ گامِ سوم نمیاد»، «جوابِ … رو نمیده» — در بندی که پرسش نیست */
  var NOFIT = /(?:^|[\s‌«،,])(?:همون|همان|اون|آن|این)[\s‌]*(?:چیزی[\s‌]*)?نیست(?=[\s‌]*(?:$|[.،؛!»]|که[\s‌]*(?:لازم|می[‌\s]?خوا|دنبال|گفتم|باید)))|ربط(?:ی)?[\s‌]*(?:به[^.،؛!؟?\n]{0,50})?[\s‌]*(?:نداره|ندارد)|به[\s‌]*(?:کار|درد)(?:م|ِ)?(?:[\s‌]+[^.،؛!؟?\n]{0,50}?)?[\s‌]*(?:نمیاد|نمی[‌\s]?آید|نمی[‌\s]?خوره|نمی[‌\s]?خورد)|جواب(?:م|ش|ِ)?(?:[\s‌]+[^.،؛!؟?\n]{0,40}?)?[\s‌]*(?:رو|را)?[\s‌]*نمی[‌\s]?(?:ده|دهد)|کمک(?:ی|م)?[\s‌]*(?:به[^.،؛!؟?\n]{0,40})?[\s‌]*نمی[‌\s]?کن(?:ه|د)|(?:^|[\s‌«،,])(?:اون|آن|این)[\s‌]+(?:یه|یک)?[\s‌]*چیزِ?[\s‌]+(?:دیگه|دیگر)(?:[\s‌]*(?:ست|است|ه))?(?=[\s‌]*(?:$|[.،؛!»]))/;   // دورِ ۲۷ (بانکِ R27 #284): «اون یه چیزِ دیگه‌ست»
  function noFitSpan(m) {
    var P0 = String(m || "").split(/(?<=[.!؟?\n؛])/);
    for (var i = 0; i < P0.length; i++) { var cl = P0[i]; if (/[؟?]\s*$/.test(cl)) continue; if (/^\s*(?:اگه|اگر)[\s‌]/.test(cl)) continue; if (NOFIT.test(cl)) return txt(cl.replace(/[.!؛]\s*$/, "")); }
    return "";
  }
  PRE.sysNoFit = noFitSpan;
  function oOf(sc, R) { return { sc: sc, X: R.X, put: function () { R.put(); } }; }
  PRE.sysFit = function (s, a) {
    var um = lastUser(s), d = a && a.sys_fit; if (!um || !d || typeof d !== "object" || typeof d.fit !== "boolean") return;
    var q = txt(d.quote), n = String(d.sheet || d.number || "").replace(/[^0-9۰-۹]/g, "").replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); if (!q || !quoteIn(q, um.text)) return;
    /* دورِ ۳۱ (C208 (c)): نقلی که فقط در بندِ شرطی/فرضی است («اگه این به کارم نمیاد، صبر می‌کنم») پاسخ نیست — صفحه نه «رسید» می‌نشاند نه «همان نیست» */
    /* دورِ ۳۲ (ask32، C32-3 C tC1t p16 «اگه این به کارم نمیاد، صبر می‌کنم تا ابزارِ درستش بیاد» + fit:false ِ مدل): وتوی بندِ شرطی فقط جلوی «رسید» (fit:true) را می‌گیرد — گزارشِ
       «همان نیست» ِ مدل با نقلِ وارسی‌شده وتو نمی‌شود (§10.2: الگو گزارشِ وارسی‌شدهٔ مدل را وتو نمی‌کند)؛ پیامدش برگشت‌پذیر است: گام دوباره منتظر و برگه دوباره باز */
    try { if ((d.fit === true || Q31.ASK32_HYPO) && A.STORY && A.STORY.hypoCut && !quoteIn(q, A.STORY.hypoCut(um.text))) return; } catch (eH) { }
    var sc = sysScope(s), R = sc && store(sc); if (!R) return; var Y = R.X.sys || [], by = function (f) { return Y.filter(function (x) { return (!n || String(x.number) === n) && f(x); }); };
    var span = herSpan(q, um.text), e = by(function (x) { return x.state === "wait" && x.ask && (x.ask.key || shownNamed(x, um)); })[0];   // دورِ ۲۷ (C54): ❓ ِ نشان‌داده‌شده هم، اگر نام برد
    /* دورِ ۳۱ (answer، C208 (b)): گزارشِ مدل هم فقط وقتی پاسخِ ❓ ِ همین ابزار است که داورِ پاسخ بگوید — C tC1t «دو تا ابزار اومده. اون «کارگاهی» همونیه …»
       ابزارِ دیگری را نام می‌برد و ❓ ِ «خلاقیت و تفکرِ واگرا» را جواب نمی‌دهد (پیش‌تر مدل fit=true گزارش کرد و همان ابزارِ پرسیده «رسید») */
    /* گزارشِ مدل با نقل همان «مدل گزارش می‌دهد، صفحه می‌سنجد» است (ردِ به معنا: C tC1 p13 «من نمی‌خوام کسی رو قانع کنم …» نامِ ابزار را نمی‌برد و درست است) — پس
       وتو فقط وقتی پاسخ به پرسشِ دیگری خورد (داور) یا نقل نامِ «…» ِ ابزارِ دیگری را دارد */
    try { if (e && A.ARB) { var d31 = A.ARB.decide(s, um.text), mine31 = d31.to.some(function (x) { return x.kind === "fit" && String(x.id) === String(e.id); });
      var nm31 = [e.ask.fa].concat((e.ask.alts || []).map(function (x) { return x && x.fa; })).filter(Boolean).map(function (x) { return zk(x).trim(); });
      var hs31 = ""; try { hs31 = herSpan(q, um.text) || ""; } catch (eS) { } var qn31 = (String(q + " " + hs31).match(/«[^»]{2,80}»/g) || []).map(function (x) { return zk(x.slice(1, -1)).trim(); }).filter(Boolean);
      var other31 = qn31.length > 0 && qn31.every(function (z) { return !nm31.some(function (n) { return n.indexOf(z) >= 0 || z.indexOf(n) >= 0; }); });
      /* دورِ ۳۱ (loop، C31-12 — C tC1 «امروز تو «امروز» دیدم ابزارِ لازم اومده. بازش کردم: میگه از رفتارِ گذشته بپرس …»): نقلِ مدل خودش یکی از نامزدهای همین ❓ را
         نام می‌برد ⇒ پاسخِ همین پرسش است، حتی اگر جای دیگری از پیام واژهٔ روز («امروز») باشد که داور را به پرسشِ تاریخ می‌برد */
      var qp31 = null; try { qp31 = tiePick(e, hs31 || q, { said: true, ext: true }); } catch (eQ) { }
      if (qp31 && qp31.byName && !qp31.many && (qp31.one || qp31.neg.length)) mine31 = true;
      if (!mine31 && (d31.to.length > 0 || other31)) return; } } catch (eA) { }
    if (e) {
      /* دورِ ۲۶ (گره): کدام را برگزید از حرفِ خودِ او خوانده می‌شود (یا `pick` ِ مدل که صفحه نامزد بودنش را می‌سنجد) — نه «fit=false برای این، پرسشِ دوباره برای آن» */
      if ((e.ask.alts || []).length) { if (!/[؟?]\s*$/.test(span)) tieAnswer(oOf(sc, R), e, um.text, d.fit === true, d.fit === false, true, span, txt(d.pick || (A.DS37 && A.DS37.on() ? d.tool : ""))); return; }   /* rebuild37 dossier37b (ruling 3): sys_fit.tool names the tool, like pick */
      if (d.fit === true) { var pq = null; try { pq = tiePick(e, span || q, { said: true, ext: true }); } catch (eP) { } if (pq && pq.one && pq.one.ext31 && !pq.many) { tieChoose(oOf(sc, R), e, pq.one, span); return; } }
      fitAnswer(oOf(sc, R), e, d.fit, true, span); return;
    }
    if (/[؟?]\s*$/.test(span)) return;   // پرسش جواب نیست
    var kNow = mid(um);
    if (d.fit === false) {
      /* پس از «ابزارِ لازم آمد» (هنوز از سر گرفته نشده، یا از سر گرفته شده و حالا می‌گوید به کارش نیامد) — ولی نه ابزاری که در **همین** پیام خودش برگزید یا تأیید کرد
         (دورِ ۲۶: «دومی همونه؛ اولی به کارم نمیاد» ⇒ ردِ «اولی» ردِ ابزارِ برگزیده نیست) */
      e = by(function (x) { return x.state === "arrived" && x.tool && !(kNow && x.tool.key === kNow); })[0] || by(function (x) { return x.state === "resumed" && x.tool && !(kNow && x.tool.key === kNow); }).slice(-1)[0];
      if (e && otherNamed(e, um.text)) { R.put(); return; }   // دورِ ۲۷ (B27·D16): نامِ نامزدِ دیگر ⇒ ردِ همان، نه ردِ ابزارِ رسیده
      if (e) herNo(oOf(sc, R), e, { kind: e.tool.kind, id: e.tool.id, fa: e.tool.fa, go: e.tool.go, text: e.tool.text || "" }, e.tool.sn || 0, true, span);
      return;
    }
    /* «نه» ِ اشتباهی را پس می‌گیرد («اشتباه کردم، همون بود») ⇒ همان چیز با تأییدِ خودش می‌رسد */
    e = by(function (x) { return backNow(x) && x.lastRej && x.lastRej.it; })[0];
    /* rebuild37 dossier37b (ruling 3, C36-5 C tC1 p18 «اشتباهی گفتم نه؛ … همون بود» in a two-tool tie): the model's sys_fit.tool names one of the tools the prompt
       showed ⇒ the take-back binds that tool; missing / not one of them ⇒ today's «کدام؟» ask */
    if (e && A.DS37 && A.DS37.on() && (e.lastRej.alts || []).length) { var c37 = A.DS37.toolPick([e.lastRej.it].concat(e.lastRej.alts), d.tool || d.pick); if (c37) e.lastRej = Object.assign({}, e.lastRej, { it: c37, alts: [] }); }
    if (e) takeBack(oOf(sc, R), e, span);
  };
  if (AS.DO && AS.DO.coach_state && !AS.DO.coach_state._r23sys) {
    var rawCS23 = AS.DO.coach_state;
    AS.DO.coach_state = function (a) { var r = rawCS23.apply(this, arguments); try { if (a && a.sys_done) PRE.sysDone(AS._turnSession, a); } catch (e) { } try { if (a && a.sys_fit) PRE.sysFit(AS._turnSession, a); } catch (e) { } try { sysMark(AS._turnSession); } catch (e) { } return r; };
    Object.keys(rawCS23).forEach(function (k) { AS.DO.coach_state[k] = rawCS23[k]; });
    AS.DO.coach_state._r23sys = true;
  }
  /* پرامپت: گام‌های منتظرِ همین مسئله (زمینه)، و نوبتِ از سر گرفتن پس از رسیدنِ ابزار (پرسشِ این نوبت) */
  function sysLines(s, sc, X, m, busy, only) {
    var L = [], um = lastUser(s), k = mid(um), Y = (X.sys || []).filter(function (e) { return !only || only(e); }), dirty = false;
    try { var o0 = { sc: sc, X: X, put: function () { var R0 = store(sc); if (R0) R0.put(); } }; if (sysLocal(o0)) dirty = true; } catch (e) { }
    /* دورِ ۲۴ (R1): جوابِ او به پرسشِ «همان است؟» در آغازِ همین پیام */
    var oS = { sc: sc, X: X, put: function () { var R0 = store(sc); if (R0) R0.put(); } }, nf = noFitSpan(m);
    /* دورِ ۳۰ (A30-23 tA1 p21؛ R27 R7): پس‌گرفتنِ «نه» ای که **با نقلِ خودش** نشانش داد («اون «نه، همون نیست» که … گفتم اشتباه بود؛ همون بود») — حتی وقتی
       پس از آن «نه» صفحه پرسشِ تازه‌ای (❓ ِ گره) پرسیده است. پیش‌تر فقط آخرین «نه» و فقط بی پرسشِ باز پس گرفته می‌شد؛ نقلِ او پرسشِ باز را جوابِ «نه» می‌کرد (یا
       هیچ) و برگه باز می‌ماند. نقل باید در متنِ همان «نه» ِ ثبت‌شده باشد و آن «نه» یک ابزارِ تنها را رد کرده باشد (نه «هیچ‌کدام» ِ گره) ⇒ همان ابزار با تأییدِ خودش
       می‌رسد، پرسشِ باز سرانجامِ «لازم نشد» می‌گیرد و برگه با همان یادداشت بسته می‌شود. بی نقل یا نقلی که با هیچ «نه» ای نمی‌خواند ⇒ رفتارِ پیشین. */
    var QB = [];
    try { if (TAKE_BACK.test(m) && !/[؟?]\s*$/.test(m)) { var QS = (String(m).match(/«[^»]{3,80}»/g) || []).map(function (x) { return zk(x.slice(1, -1)); }).filter(function (x) { return x.trim().length >= 3; });
      /* همهٔ دفترهای حلقه (نه فقط دفترِ کانونِ این نوبت): پیامِ پس‌گرفتن شاید خودش مسئلهٔ گفت‌وگوی تازه‌ای بسازد (A30-23: همان پیام حساب هم داشت) */
      if (QS.length) sysStores().forEach(function (o2) { var oQ = o2.X === X ? oS : o2; (o2.X.sys || []).forEach(function (e) { if ((e.state !== "wait" && e.state !== "moot") || backNow(e) || (e.sess && s && e.sess !== s.id)) return;
        var H = (e.rejHist || []).filter(function (h) { return !h.alts && !h.done && h.it && h.it.id && QS.some(function (q) { return zk(h.q).indexOf(q) >= 0; }); }).slice(-1)[0]; if (!H) return; H.done = nowIso();
        if (e.state === "moot") { mootBack(oQ, e, H, clip(m, 160)); QB.push(e); dirty = true; return; }
        if (e.ask) { evOut(oQ.sc, e, e.ask.evk || "ask", "لازم نشد — «نه» ِ پیشینش را با نقل پس گرفت"); delete e.ask; }
        e.lastRej = { it: H.it, sn: H.sn || 0, alts: [] }; e.backBy = e.backBy || { at: H.at, id: H.it.id, fa: H.it.fa, q: H.q, was: H.was, key: "" };
        takeBack(oQ, e, clip(m, 160)); QB.push(e); dirty = true; }); }); } } catch (e) { }
    /* دورِ ۳۱ (answer، C208 — C31-11 tC1 p16 S1): پاسخ به ❓ ِ ابزار فقط وقتی خوانده می‌شود که داورِ پاسخ (a47) بگوید مالِ همین پرسش است — بندِ شرطی
       («اگه این به کارم نمیاد، صبر می‌کنم») هیچ پاسخی نیست؛ پاسخی که موضوعِ دیگری را نام می‌برد (گام، روز، …) به این پرسش نمی‌خورد؛ «آره/نه» ِ خالی فقط وقتی همین
       تنها پرسشِ نوبتِ پیشینِ صفحه است. بی داور (یا گونه‌ای که داور نمی‌شناسد) ⇒ رفتارِ پیشین. */
    var arbOk31 = function (e) { try { return !A.ARB || !A.ARB.known(s, m, "fit") || A.ARB.answers(s, m, "fit", e.id); } catch (er) { return true; } };
    try { Y.forEach(function (e) { if (QB.indexOf(e) >= 0) return;
      if (e.state === "wait" && e.ask && !arbOk31(e)) return;
      /* دورِ ۲۷ (C54): ❓ ِ نشان‌داده‌شده که مربی هنوز نپرسیده — فقط جوابِ «با نام» (shownNamed) */
      if (e.state === "wait" && e.ask && !e.ask.key) { var sn0 = shownNamed(e, um);
        if (!sn0 && askLast(e, s, um) && !/[؟?]\s*$/.test(String(m || "").trim())) { var y0 = FIT_YES.test(m), n0 = !y0 && (!!nf || (FIT_NO.test(m) && rawW(m).length <= 3));   // «نه، فردا نمی‌تونم …» دربارهٔ چیزِ دیگر است، نه جوابِ ❓
          if ((e.ask.alts || []).length) { if (tieAnswer(oS, e, m, y0, n0, false, clip(nf || m, 160))) dirty = true; return; }
          if (y0 || n0) { fitAnswer(oS, e, y0, false, n0 ? (nf || clip(m, 160)) : ""); dirty = true; } return; }
        if (!sn0) return;
        if ((e.ask.alts || []).length) { if (tieAnswer(oS, e, m, false, false, false, clip(nf || m, 160))) dirty = true; return; }
        if (Q31.L3 && pickOther31(oS, e, sn0, clip(nf || m, 160))) { dirty = true; return; }
        fitAnswer(oS, e, !!sn0.one, false, sn0.one ? "" : (nf || clip(m, 160))); dirty = true; return; }
      if (e.state !== "wait" || !e.ask || !e.ask.key || e.ask.key === k) return;
      if (Q31.L3 && !/[؟?]\s*$/.test(String(m || "").trim())) { var pkO = tiePick(e, m); if (pkO.byName && pickOther31(oS, e, pkO, clip(nf || m, 160))) { dirty = true; return; } }   // دورِ ۳۱ (C31-12)
      var yes = FIT_YES.test(m), no = !yes && (FIT_NO.test(m) || !!nf);
      /* دورِ ۲۶ (گره): نام‌بردنِ یکی همان جواب است — پیش از «آره/نه» خوانده می‌شود (پرسش جواب نیست) */
      if ((e.ask.alts || []).length) { if (!/[؟?]\s*$/.test(String(m || "").trim()) && tieAnswer(oS, e, m, yes, no, false, clip(nf || m, 160))) dirty = true; return; }
      if (yes || no) { fitAnswer(oS, e, yes, false, no ? nf : ""); dirty = true; } }); } catch (e) { }
    /* دورِ ۲۵ (S1): ردِ او پس از «ابزارِ لازم آمد» — خودِ صفحه هم می‌خواند (مدل شاید گزارش ندهد): پیامِ پس از اعلام که می‌گوید آن ابزار همان نیست / به کارِ گام
       نمی‌آید. برای مدخلِ از سر گرفته‌شده فقط وقتی نامِ همان ابزار در پیام هست. «نه» ِ تنها (بی «همان نیست») جوابِ پرسشِ از سرگیری است، نه ردِ ابزار. */
    try { if (nf) Y.forEach(function (e) {
      if (!e.tool || (k && e.tool.key === k)) return;   // دورِ ۲۶: ابزاری که در همین پیام خودش برگزید، با ردِ «آن یکی» در همان پیام رد نمی‌شود
      /* دورِ ۳۵ (bind35، A34-31 A tA1 p12): «نه» ِ بی‌نامِ او هر ابزارِ «رسیده»ای را رد می‌کرد — «بررسیِ بازار و رقیبان» (ابزاری که ندیده بود) هم «به گفتهٔ خودش همان چیزی نیست» شد، پیش از
         آن‌که مدل بگوید پاسخش مالِ کدام برگه است. حالا خواننده فقط ابزاری را رد می‌کند که او نامش را برد؛ «نه» ِ بی‌نام را مدل با sys_fit {sheet} به برگهٔ درست می‌بندد (§10.2). قرنطینه: Q31.BD35_ARR. */
      var hit = (e.state === "arrived" && e.resumeKey !== k && (Q31.BD35_ARR || namedIn(e.tool.fa, m))) || (e.state === "resumed" && e.resumeKey !== k && namedIn(e.tool.fa, m));
      if (hit && otherNamed(e, m)) { dirty = true; return; }   // دورِ ۲۷ (B27·D16 p9): «نه، «بررسیِ بازار و رقیبان» به کار نمیاد» ردِ ابزارِ رسیده نیست
      if (hit) { herNo(oS, e, { kind: e.tool.kind, id: e.tool.id, fa: e.tool.fa, go: e.tool.go, text: e.tool.text || "" }, e.tool.sn || 0, false, nf); dirty = true; }
    }); } catch (e) { }
    /* دورِ ۲۷ (C36؛ بانکِ R27 #267): تکهٔ پس از بستن در «امروز» پیشنهاد است و بازکردنِ مسئله با خودِ او — «بازش کن» ِ او (نه پرسش) همان تصمیم است: مسئلهٔ بسته با
       سطرِ تاریخچه (stateHist، reopened — همان الگوی a38) دوباره باز می‌شود و تکهٔ منتظر گامِ منتظرِ همان مسئلهٔ باز می‌شود. پیش از حرفِ او هیچ‌چیز بازش نمی‌کند. */
    try { if (sc.pid && closedProb(sc) && REOPEN_T.test(m) && !/[؟?]\s*$/.test(String(m || "").trim()) && Y.some(function (e) { return (e.late && e.state === "wait") || (e.state === "moot" && e.mootTool); })) {
      var pgR = S.get("eprog_" + sc.pid), LR = pgR && pgR.solve && pgR.solve.live;
      if (LR && (LR.state === "solved" || LR.state === "abandoned")) { var atR = nowIso(), whyR = "به گفتهٔ خودش: «" + clip(m, 120) + "» (پس از تکهٔ تازه)";
        (LR.stateHist = LR.stateHist || []).push({ state: LR.state, at: atR, was: LR.stateAt || "", why: whyR }); LR.state = "open"; LR.reopened = { at: atR, why: whyR }; S.put(pgR);
        Y.forEach(function (e) { if (e.late && e.state === "wait") { e.late = false; e.reopenedAt = atR; swEv(sc, e, "other", "↩ مسئله به گفتهٔ خودش دوباره باز شد", ["تکهٔ «" + clip(e.step, 120) + "» حالا گامِ منتظرِ همین مسئله است (برگهٔ " + nn(e) + ")"], "باز شد", "reopen"); waitEv(sc, e); sysMsg(e, "↩ مسئلهٔ «" + clip(scTitle(sc), 50) + "» به گفتهٔ " + (shE(e) ? "خودتان" : "خودت") + " دوباره باز شد؛ تکهٔ «" + clip(e.step, 70) + "» گامِ منتظرِ همین مسئله است."); } });
        dirty = true; } } } catch (e) { }
    try { if (TAKE_BACK.test(m) && !/[؟?]\s*$/.test(m)) Y.forEach(function (e) { if (backNow(e) && e.lastRej && e.lastRej.it && e.backBy.key !== k) { takeBack(oS, e, clip(m, 160)); dirty = true; } }); } catch (e) { }
    Y.forEach(function (e) {
      if (!backNow(e) || e.backBy.key !== k) return;
      L.push(CTX + "همین حالا گفت ابزارِ «" + noq(clip(e.backBy.fa, 60)) + "» همان نیست که گامِ «" + noq(clip(e.step, 70)) + "» لازم داشت" + (e.backBy.q ? " («" + noq(clip(e.backBy.q, 120)) + "»)" : "") + " ⇒ صفحه حرفش را پذیرفت: گام دوباره منتظرِ برگهٔ " + nn(e) + " است، زیرِ برگه نوشته شد و برگه دوباره باز شد" + (e.backBy.was !== "wait" ? "؛ اعلامِ «ابزارِ لازم آمد» نادرست بود — همین را ساده بپذیر" : "") + ". آن ابزار را برای این گام پیشنهاد نکن و گام را «از سر گرفته» نخوان؛ بگو منتظر می‌ماند و بقیهٔ کار ادامه دارد. اگر بعداً گفت اشتباه کرده و همان بود ⇒ {\"do\":\"coach_state\",\"sys_fit\":{\"sheet\":" + (e.number || 0) + ",\"fit\":true,\"quote\":\"عینِ حرفش\"}}.");
    });
    var W = Y.filter(function (e) { return e.state === "wait"; }), V = Y.filter(function (e) { return e.state === "arrived"; }), Q = W.filter(function (e) { return e.ask; });
    if (W.length) L.push(CTX + "گام‌های منتظرِ برگه (کمبودِ سامانه): " + W.map(function (e) { return "«" + noq(clip(e.step, 70)) + "» منتظرِ برگهٔ " + nn(e) + " (از " + A.fdate(String(e.at).slice(0, 10)) + ")"; }).join("؛ ") +
      " — بقیهٔ کار ادامه دارد و در جمع‌بندی گامِ منتظر را صریح بگو. اگر پرسید «آمد؟/کی ادامه؟»: «هنوز نه — برگهٔ " + nn(W[0]) + " باز است؛ وقتی ساخته شد صفحه خودش خبر می‌دهد و همین گام را از سر می‌گیریم». انتظار ضعفِ او نیست.");
    var refs = (String(m || "").match(/#\s*[0-9۰-۹]+/g) || []).map(function (x) { return x.replace(/[^0-9۰-۹]/g, "").replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); });
    var known = {}; Y.forEach(function (e) { known[String(e.number)] = 1; }); ((s && s.reports) || []).forEach(function (r) { known[String(r.number)] = 1; });
    refs.filter(function (n) { return !known[n]; }).forEach(function (n) { L.push(CTX + "برگهٔ #" + fa(n) + " در گام‌های منتظرِ این مسئله نیست — چیزی از سر گرفته نمی‌شود؛ ساده بگو چنین گامِ منتظری این‌جا نیست."); });
    if (V.length) {
      var e = V[0], t = e.tool || {};
      var q = "ابزارِ «" + noq(clip(t.fa, 60)) + "» برای گامِ «" + noq(clip(e.step, 70)) + "» آمد (برگهٔ " + nn(e) + ")" + (t.go && t.go[0] ? " — جایش: {\"do\":\"go\",\"view\":\"" + t.go[0] + "\"" + (t.go[1] ? ",\"arg\":\"" + t.go[1] + "\"" : "") + "}" : "") + ". برگردیم به مسئلهٔ «" + noq(clip(scTitle(sc), 60)) + "»، گامِ «" + noq(clip(e.step, 70)) + "»" + (gotSoFar(sc) ? " (تا این‌جا: " + noq(gotSoFar(sc)) + ")" : "") + " — همان گام را با آن چطور برمی‌داری؟";
      /* دورِ ۲۵ (S1): راهِ «نه» پس از رسیدن — در همین بلوکِ کاربر، نه در پرامپتِ سامانه */
      var qNo = " (اگر گفت این ابزار همان نیست یا به کارِ این گام نمی‌آید: تحمیلش نکن ⇒ {\"do\":\"coach_state\",\"sys_fit\":{\"sheet\":" + (e.number || 0) + ",\"fit\":false,\"quote\":\"عینِ حرفش\"}} — گام دوباره منتظر می‌شود و برگه باز.)";
      q += qNo;
      if (!busy) { L.push("- **پرسشِ این نوبت همین است:** (از سر گرفتنِ گامِ منتظرِ ابزار) " + q); if (k && e.resumeKey !== k) { e.resumeKey = k; dirty = true; } }
      else L.push(CTX + "پس از پیش‌نیاز: " + q);
    }
    if (Q.length) {
      var eq = Q[0], aq = eq.ask, qq = "«این ابزارِ تازه همان است که برای گامِ «" + noq(clip(eq.step, 70)) + "» لازم بود؟» — ابزار: «" + noq(aq.faL || clip(aq.fa, 60)) + "»" + ((aq.alt || []).length ? " (" + (aq.unc ? "همراهِ" : "هم‌امتیاز با") + " «" + noq(aq.alt.join("» و «")) + "» آمد — هر دو را با نام بگو و بپرس کدام. نام‌بردن یا نشان‌دادنِ یکی («اولی/دومی/آن یکی») **همان جوابِ اوست**: صفحه خودش از حرفش می‌خواند و همان را می‌پذیرد؛ دوباره نپرس و برای آن دیگری «رد» نفرست ⇒ fit:true با \"pick\":\"نامِ همان که برگزید\". «هیچ‌کدام» ⇒ fit:false. «آره» ِ بی‌نام جواب نیست ⇒ فقط بپرس کدام‌یک" + (aq.which && aq.which === k ? "؛ همین حالا بی نام‌بردن «آره» گفت یا هر دو را خواست — صفحه برنگزید، بپرس کدام‌یک" : "") + ")" : "") + " (برگهٔ " + nn(eq) + ")" + (aq.go && aq.go[0] ? "، جایش: {\"do\":\"go\",\"view\":\"" + aq.go[0] + "\"" + (aq.go[1] ? ",\"arg\":\"" + aq.go[1] + "\"" : "") + "}" : "") + ". صفحه مطمئن نیست همان باشد؛ تا جوابِ او گام منتظر می‌ماند و از سر گرفته نمی‌شود. جوابش ⇒ {\"do\":\"coach_state\",\"sys_fit\":{\"sheet\":" + (eq.number || 0) + ",\"fit\":true|false,\"quote\":\"عینِ حرفش\"}}";
      if (!busy && !V.length && (!aq.n || aq.key === k)) { L.push("- **پرسشِ این نوبت همین است:** (پیش از از سر گرفتنِ گامِ منتظرِ ابزار) " + qq); if (k && aq.key !== k) { aq.key = k; aq.n = (aq.n || 0) + 1; dirty = true; } }
      else L.push(CTX + "پرسیده شده و هنوز بی‌جواب: " + qq);
    }
    if (dirty) { var R1 = store(sc); if (R1) R1.put(); }
    return L;
  }
  PRE.sysLines = sysLines;
  AS.afterTurnHooks.push(function (s, o) {
    /* دورِ ۲۶: (۱) نشانِ کهنهٔ «منتظرِ برگهٔ #n» در «مراحل» ِ همین سشن — برای هر مدخلِ این سشن، در هر دامنه‌ای (مسئلهٔ بسته هم)؛ (۲) خبرِ 📬 ِ برگهٔ بی‌گام را دید (گفت‌وگو را ادامه داد) */
    try { sysStores().forEach(function (o9) { var d9 = false; (o9.X.sys || []).forEach(function (e) { if (e.sess !== s.id) return; stepsSync(e); if (e.state === "moot" && e.mootTool && !e.mootAck && String(e.mootTool.at) < String((lastUser(s) || {}).at || "")) { e.mootAck = nowIso(); d9 = true; } }); if (d9) o9.put(); }); } catch (e) { }
    try { var ak = false; (s.reports || []).forEach(function (r) { if (r && r.news && r.news.at && !r.news.ack && String(r.news.at) < String((lastUser(s) || {}).at || "")) { r.news.ack = nowIso(); ak = true; } }); if (ak) S.put(s); } catch (e) { }
    try {
      var sc = sysScope(s), R = sc && store(sc); if (!R) return; var k = mid(lastUser(s)), d = false;
      (R.X.sys || []).forEach(function (e) {
        if (e.state === "arrived" && e.resumeKey && e.resumeKey === k) { e.state = "resumed"; e.resumedAt = nowIso(); e.resN = (e.resN || 0) + 1; e.resK = idN("resume", e.resN); swEv(sc, e, "resume", "↩ گامِ «" + clip(e.step, 60) + "» از سر گرفته شد", ["با ابزارِ «" + clip((e.tool || {}).fa || "", 60) + "» (برگهٔ " + nn(e) + ")"], "", e.resK); d = true; }
        if (e.state === "declined" && !e.ack) { e.ack = nowIso(); d = true; }
        /* نامِ گام از «مراحل» ِ دستیار که شمارهٔ همین برگه را دارد («(۳) پیشینه — منتظرِ برگهٔ #۱۰۱») — وقتی مدل خودش step نداده بود */
        if (e.stepBy !== "model" && e.stepBy !== "k#" && e.number) { var t2 = stepNamingSheet(s, e.number);
          if (t2.length >= 3 && t2 !== e.step) { e.step = clip(t2, 200); e.stepBy = "steps#"; waitEv(sc, e); d = true; } }   // دورِ ۲۴ (A24-15): 📜 همان نامِ گام را دارد
      });
      /* برگهٔ بی‌گام (sysPend): وقتی «مراحل» ِ دستیار شماره‌اش را نام برد، همان گام منتظر می‌شود (R1) */
      R.X.sysPend = (R.X.sysPend || []).filter(function (p) { var t3 = stepNamingSheet(s, p.number); if (!t3) return true; sysEntry(s, sc, R, p.g, { number: p.number, id: p.sheet }, p.msg, p.fp, t3, "steps#"); d = true; return false; });
      if (d) R.put();
    } catch (e) { }
  });
  /* «امروز»: ابزارِ لازم آمد (تا از سر گرفته شود)؛ برگه‌ای که بی ساختن بسته شد (یک بار) */
  if (typeof A.dueList === "function" && !A.dueList._r23sys) {
    var rawDue23 = A.dueList;
    A.dueList = function () {
      var items = rawDue23.apply(this, arguments) || [];
      try {
        try { PRE.sysLocal(); } catch (e) { }
        PRE.sysAll().forEach(function (x) {
          var e = x.e, sc = x.sc, ttl = clip(scTitle(sc), 40) || "مسئله";
          var go = function () { if (sc.pid) A.go("lprob", sc.pid); else { try { localStorage.setItem("lla.assist.cur", sc.sess); } catch (er) { } if (AS.toggle) AS.toggle(true); } };
          if (e.state === "arrived") items.unshift({ k: "warn", txt: "🛎 ابزارِ لازم آمد: «" + clip((e.tool || {}).fa || "", 50) + "» — گامِ «" + clip(e.step, 50) + "»", sub: "مسئلهٔ «" + ttl + "» · برگهٔ " + nn(e) + " — همان گام را از سر بگیر", go: go, sys23: e.id });
          /* دورِ ۲۶ (U62 = B26x·D28): گره در «امروز» هم هر دو نام را دارد؛ (U61 = B26·D28) سطر به جایی می‌برد که می‌شود همان‌جا جواب داد (دکمه‌های کارتِ 🔭، یا گفت‌وگو) */
          else if (e.state === "wait" && e.ask) items.push({ k: "p", txt: "❓ برگهٔ " + nn(e) + " جواب گرفت: «" + clip(e.ask.faL || e.ask.fa, 60) + "»" + ((e.ask.alt || []).length ? " یا «" + e.ask.alt.map(function (a) { return clip(a, 60); }).join("» یا «") + "» — کدام همان ابزارِ گامِ «" + clip(e.step, 50) + "» است؟" : " — همان ابزارِ گامِ «" + clip(e.step, 50) + "» است؟"), sub: "مسئلهٔ «" + ttl + "» — تا جوابت گام منتظر می‌ماند" + (sc.pid ? "؛ همان‌جا با دکمه جواب بده" : "؛ در همان گفت‌وگو جواب بده"), go: go, sys23: e.id });
          /* دورِ ۲۵ (S1): ابزاری که آمد و خودش گفت همان نیست ⇒ «امروز» می‌گوید گام دوباره منتظر است (تا سرانجامِ بعدی) */
          else if (backNow(e)) items.push({ k: "p", txt: "⏸ گامِ «" + clip(e.step, 50) + "» دوباره منتظرِ برگهٔ " + nn(e) + " است — «" + clip(e.backBy.fa, 50) + "» همان نبود", sub: "مسئلهٔ «" + ttl + "» — به گفتهٔ " + (shE(e) ? "خودتان" : "خودت") + "؛ زیرِ برگه نوشتم و دوباره باز شد", go: go, sys23: e.id });
          else if (e.state === "declined" && !e.ack) items.push({ k: "p", txt: "⛔ برگهٔ " + nn(e) + " بی ساختن بسته شد — گامِ «" + clip(e.step, 50) + "» را از راهِ دیگری ادامه بده", sub: "مسئلهٔ «" + ttl + "»", go: go, sys23: e.id });
          /* دورِ ۲۶ (U63 = B26x·D30؛ بانکِ مالک ۴۱): تکه‌ای که پس از بستنِ مسئله منتظرِ برگه ماند — مسئلهٔ بسته نوارِ 🧭 ندارد، پس «امروز» تنها جای روزانه‌ای است که می‌بیندش */
          /* دورِ ۲۶ (C36؛ بانکِ R26 #190): ابزاری که پس از بستنِ مسئله آمد — پیشنهاد است، نه بازکردنِ خودکار؛ تا وقتی سطر را باز کند یا آن گفت‌وگو را ادامه دهد */
          else if (e.state === "moot" && e.mootTool && !e.mootAck) items.push({ k: "p", txt: "🛎 ابزارِ «" + clip(e.mootTool.fa, 50) + "» آمد — گامِ «" + clip(e.step, 50) + "» منتظرش بود", sub: "مسئلهٔ «" + ttl + "» پیش‌تر بسته شد و بسته می‌ماند · برگهٔ " + nn(e) + " — اگر " + (shE(e) ? "خواستید بازش کنید" : "خواستی بازش کن"),
            go: function () { try { e.mootAck = nowIso(); var R9 = store(sc); if (R9) R9.put(); } catch (er) { } go(); }, sys23: e.id });
          else if (e.state === "wait" && e.late) items.push({ k: "p", txt: "⏸ تکهٔ «" + clip(e.step, 50) + "» منتظرِ برگهٔ " + nn(e) + " است", sub: "پس از بستنِ مسئلهٔ «" + ttl + "» — مسئله بسته می‌ماند؛ وقتی ابزار ساخته شد همین‌جا خبر می‌دهم", go: go, sys23: e.id });
        });
        /* دورِ ۲۶ (A26-50): برگهٔ بی‌گامی که جواب گرفت — تا وقتی آن گفت‌وگو را ادامه دهد یا همین سطر را باز کند */
        looseSheets().forEach(function (x) {
          var nw = x.r.news; if (!nw || !nw.at || nw.ack) return;
          items.push({ k: "p", txt: "📬 برگهٔ #" + fa(x.r.number) + " جواب گرفت — «" + clip(x.r.title, 50) + "»", sub: "«" + clip(nw.say || "", 90) + "» — این برگه گامی را منتظر نگذاشته بود", news26: x.r.number,
            go: function () { try { nw.ack = nowIso(); S.put(x.se); localStorage.setItem("lla.assist.cur", x.se.id); } catch (er) { } if (AS.toggle) AS.toggle(true); } });
        });
      } catch (e) { }
      return items;
    };
    A.dueList._r23sys = true;
  }
  /* صفحهٔ 🔭: گام‌های منتظرِ برگه با شمارهٔ برگه و وضع (A23-36، D23-24) */
  var SW_FA = { wait: "منتظرِ برگه", arrived: "ابزار آمد — همان گام را از سر بگیر", resumed: "از سر گرفته شد ✓", declined: "برگه بی ساختن بسته شد — راهِ دیگر", other: "از راهِ دیگری برداشته شد ✓", moot: "مسئله بسته شد" };
  function cardAnswer(sc, id, pick) {
    var R = store(sc), e = R && (R.X.sys || []).filter(function (x) { return x.id === id; })[0]; if (!e || e.state !== "wait" || !e.ask) return false;
    var o = oOf(sc, R), by = "";   // جواب با دکمهٔ کارتِ مسئله — نقلِ حرفی در کار نیست
    if ((e.ask.alt || []).length) { var c = tieCands(e).filter(function (x) { return x.id === pick; })[0]; if (c) tieChoose(o, e, c, by); else if (pick === "none") tieNone(o, e, false, by); else return false; }
    else if (pick === "yes" || pick === "no") fitAnswer(o, e, pick === "yes", false, by);
    else return false;
    R.put(); try { if (A.render) A.render(); } catch (er) { } return true;
  }
  PRE.sysCardAnswer = cardAnswer;
  function sysCard(sc) {
    var R = store(sc), Y = R && R.X.sys; if (!Y || !Y.length) return null;
    var anyW = Y.some(function (e) { return e.state === "wait"; });
    return h("section", { class: "card soft lp-syscard", dir: "rtl" }, h("h4", {}, anyW ? "⏸ گام‌های منتظرِ ابزار (کمبودِ سامانه)" : "گام‌هایی که منتظرِ ابزار بودند (کمبودِ سامانه)"),
      h("ul", { class: "small" }, Y.map(function (e) {
        var tie = e.ask && (e.ask.alt || []).length;
        var li = h("li", { "data-state": e.state, "data-sheet": String(e.number || "") }, "«" + e.step + "» — " + (e.state === "wait" ? "منتظرِ برگهٔ " + nn(e) + " (از " + A.fdate(String(e.at).slice(0, 10)) + ")" + (e.ask ? (tie ? (e.ask.unc ? " · چند ابزار آمد و هیچ‌کدام روشن نیست: «" : " · دو ابزارِ هم‌امتیاز آمد: «") + [e.ask.faL || e.ask.fa].concat(e.ask.alt).join("» و «") + "» — پرسیدم کدام همان است" : " · ابزاری آمد: «" + e.ask.fa + "» — پرسیدم همان است یا نه") : backNow(e) ? " · «" + e.backBy.fa + "» آمد و به گفتهٔ " + (shE(e) ? "خودتان" : "خودت") + " همان نبود — برگه دوباره باز شد" : "") : SW_FA[e.state] + " · برگهٔ " + nn(e)) + (e.tool && e.tool.fa ? " · ابزار: «" + e.tool.fa + "»" : ""));
        /* دورِ ۲۶ (U61 = B26·D28): سطرِ «❓» ِ «امروز» به همین کارت می‌آورد و این‌جا راهی برای جواب نبود. جوابِ خودِ او با دکمه همان راهِ جوابِ گفت‌وگو را می‌رود (fitAnswer / گره). */
        if (e.state === "wait" && e.ask) {
          var ans = function (pick) { return function () { cardAnswer(sc, e.id, pick); }; }, box = h("div", { class: "row", style: "gap:6px;margin-top:4px;flex-wrap:wrap", "data-sysask": String(e.number || "") });
          if (tie) { var TL28 = tieLabels28(tieCands(e)); tieCands(e).forEach(function (c, i) { box.appendChild(h("button", { class: "btn sm", type: "button", "data-fit": c.id, onclick: ans(c.id) }, "✓ «" + (TL28[i] !== clip(c.fa, 60) ? TL28[i] : clip(c.fa, 40)) + "» همان است")); }); box.appendChild(h("button", { class: "btn sm", type: "button", "data-fit": "none", onclick: ans("none") }, "✗ هیچ‌کدام")); }
          else { box.appendChild(h("button", { class: "btn sm", type: "button", "data-fit": "yes", onclick: ans("yes") }, "✓ همان است")); box.appendChild(h("button", { class: "btn sm", type: "button", "data-fit": "no", onclick: ans("no") }, "✗ همان نیست")); }
          li.appendChild(box);
        }
        return li;
      })),
      /* دورِ ۲۴ (D24-8): متنِ ثابتِ انتظار فقط وقتی گامی هنوز منتظر است */
      anyW ? h("p", { class: "small muted" }, "بقیهٔ کار ادامه دارد؛ وقتی روتینِ مسئول ابزار را ساخت، صفحه خودش می‌فهمد، می‌سنجد که همین گام را جواب می‌دهد، در «امروز» خبر می‌دهد و همین گام از سر گرفته می‌شود.") : null);
  }
  PRE.sysCard = sysCard;
  /* دورِ ۳۱ (loop، B31·D30 — B tB1z p11 و c21–c23): «حل شد، ببندش» ⇒ پرسشِ خودِ صفحه به مربی «(بعد در صفحه «✅ حل شد» و بازنگری)» را داد و مربی او را به
     «✅ حل شد» فرستاد؛ صفحهٔ مسئله در «فهمِ مسئله» بود و آن دکمه فقط در بخشِ «۳) اجرا»، پس از ثبتِ طرح، هست — او پنج تأیید زد و باز راهِ بستن را نیافت. هر متنی
     که صفحه دربارهٔ بستن می‌سازد راهِ واقعیِ همان لحظه را می‌گوید: دکمه اگر همین حالا هست، همان؛ وگرنه کجاست، چه چیزی پیش از آن مانده (به ترتیب) و صفحه
     همین حالا در کدام بخش است — هرگز دکمه‌ای را که در صفحه‌اش نیست. */
  A.liveCloseHint31 = function (pid, here) {
    try { var pg = pid && S.get("eprog_" + pid), L = pg && pg.solve && pg.solve.live; if (!L) return "";
      var ph = A.livePhase ? A.livePhase(pid) : "", plan = !!(L.plan && L.plan.at);
      if (ph === "c" && plan) return "«✅ حل شد — بازنگری» در بخشِ «۳) اجرا» ِ صفحهٔ مسئله";
      if (ph === "b" || ph === "done") return "بازنگریِ صفحهٔ مسئله (بخشِ «۴) بازنگری»)";
      var left = [ph === "u" || !ph ? "ثبتِ «۱) فهمِ مسئله» (تأییدِ «از گفت‌وگو: … درست است؟»ها و پر کردنِ بخش‌های به‌قلمِ‌خود)" : "", !plan ? "ثبتِ «۲) طرح»" : ""].filter(Boolean);
      return "«✅ حل شد — بازنگری» که در بخشِ «۳) اجرا» است و " + (here ? "هنوز این‌جا نیست" : "هنوز در صفحه‌اش نیست") + " (فرم‌های صفحه هنوز در «" + (PH_FA[ph || "u"] || "فهمِ مسئله") + "» است) — پیش از آن: " + left.join("، سپس ");
    } catch (e) { return ""; }
  };
})(APP);
