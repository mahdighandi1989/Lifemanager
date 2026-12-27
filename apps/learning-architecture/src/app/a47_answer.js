/* ===== «داورِ پاسخ» — یک خواننده برای همهٔ پرسش‌های بازِ صفحه — دورِ ۳۱ ِ تورِ پولیا (DECISIONS_R31 C208، F23؛ C221، C222) — a47_answer.js =====
   ریشه (F23): هر زیرسامانه پاسخِ کوتاهِ او را به پرسشِ بازِ خودش می‌بست، بی‌خبر از پرسش‌های دیگر و از آنچه پاسخ نام می‌برد:
     • B31·D24 (S1، pwB1 p2): «نه، گامِ ۲ درسته…» به پرسشِ گرد کردنِ «۲۹۴۳۰۰ / ۱۲۰۰ = ۲۴۵» بسته شد ⇒ به مربی «✗ به گفتهٔ خودش گرد نکرده بود»؛
     • C31-11 (S1، tC1 p16): «اگه این به کارم نمیاد، صبر می‌کنم» ⇒ «🛎 ابزارِ لازم آمد … گفتی همان است»؛
     • A31-2: «آره» ِ تنها به پرسشِ تاریخ ⇒ «تأییدِ تو ✓» روی گام‌های کارِ پیشین؛ C31-9: گزارشِ گیر جوابِ پرسشِ تشخیصی شمرده شد.
   قاعده (C208): هر پرسشِ صفحه با موضوعش ثبت است (ارائه‌دهنده‌ها، پایین)؛ یک خواننده تصمیم می‌گیرد پاسخ به کدام می‌خورد:
     (a) پاسخ فقط به پرسشی می‌خورد که موضوعش را نام ببرد، یا «خالی» است («آره/نه/باشه/شد/نشد» و هم‌خانواده، بی چیزِ دیگر) و دقیقاً یک
         پرسش (یک گونه) از نوبتِ پیشینِ صفحه باز است؛
     (b) پاسخی که موضوعِ دیگری را نام می‌برد به هیچ‌کدام از پرسش‌های بی‌ربط نمی‌خورد — باز می‌مانند؛
     (c) بندِ شرطی/فرضی («اگه … صبر می‌کنم») هیچ پاسخی نیست (ST.hypoCut ِ a45 هم‌طول کنارش می‌گذارد)؛
     (d) دو گونه یا بیشتر ⇒ «کدام؟» (سطرِ صفحه + یک پرسشِ مربی)؛
     (e) پاسخ فقط همان را ثبت می‌کند که پرسشش می‌پرسد (مصرف‌کننده‌ها: هر گونه فقط وقتی پاسخ را می‌خواند که داور بگوید پاسخ مالِ اوست)؛
     (f) هیچ پاسخی به‌تنهایی سطرِ سنجیدنیِ صفحه را ✗ نمی‌کند — پاسخی که به پرسشِ گرد کردن نخورد، به حسابِ آن سطر دست نمی‌زند (C16).
   C221: گزارشِ گیر («نمی‌دونم»، «گیر کردم»، «نمی‌فهمم چی می‌خواد») جوابِ پرسشِ تشخیصی نیست؛ «فکر کنم ۱۲ باشه» جواب است.
   API (برای همهٔ زیرسامانه‌ها؛ dates و forecast پس از ادغام همین را صدا می‌زنند — دستورِ کوچ در یادداشتِ تحویلِ answer):
     A.ARB.provide(kind, fn)            — ثبت: fn(s, ctx) ⇒ [{kind, id, last, text, named(t)}]  (ctx = {um, prev, t})
     A.ARB.pending(s, msg)              — همهٔ پرسش‌های بازِ این لحظه (پیش از خواندنِ همین پیام)
     A.ARB.answers(s, msg, kind, id?)   — این پیام جوابِ پرسشِ این گونه (و این شناسه) است؟
     A.ARB.which(s, msg)                — نامزدهای «کدام؟» (دو گونه یا بیشتر، پاسخِ خالی)
     A.ARB.decide(s, msg)               — {to:[q], which:[q], hypo, stuck, bare, P}
     A.ARB.cut / bare / stuck           — خواننده‌های پایه (بندِ شرطی، پاسخِ خالی، گزارشِ گیر)
   تصمیمِ هر پیام یک بار گرفته و نگه داشته می‌شود (پیش از آن‌که مصرف‌کننده‌ای پرسشِ خودش را ببندد) — قلابِ نخستِ پرامپت. */
(function (A) {
  var ST = A.STORY, AS = A.ASSIST; if (!AS) return;
  var ARB = A.ARB = A.ARB || {}, PROV = ARB._prov = ARB._prov || {};
  var nowIso = function () { return A.nowISO ? A.nowISO() : new Date().toISOString(); };
  var fa = A.fa || function (x) { return String(x); };
  function clip(t, n) { t = String(t == null ? "" : t).replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; }
  function isUser(m) { return !!m && m.role === "user" && !/^\s*\[سامانه/.test(String(m.text || "")); }
  /* پیامِ کنونی و پیامِ پیشینِ او (نوبتِ پیشینِ صفحه = هر چه پس از پیامِ پیشین و پیش از این پیام آمد) */
  function ctxOf(s, msg) {
    var M = (s && s.msgs) || [], t = String(msg == null ? "" : msg).trim(), um = null, ui = -1;
    for (var i = M.length - 1; i >= 0; i--) if (isUser(M[i])) { if (!um && (!t || String(M[i].text || "").trim() === t)) { um = M[i]; ui = i; break; } if (!t) break; }
    if (!um) for (var j = M.length - 1; j >= 0; j--) if (isUser(M[j])) { um = M[j]; ui = j; break; }
    var prev = null; for (var k = ui - 1; k >= 0; k--) if (isUser(M[k])) { prev = M[k]; break; }
    return { um: um, prev: prev, ui: ui, t: t };
  }
  ARB.ctx = ctxOf;
  ARB.provide = function (kind, fn) { PROV[kind] = fn; };

  /* ---------- خواننده‌های پایه ---------- */
  /* (c) بندِ شرطی/فرضی کنار می‌رود (هم‌طول، همان خواننده‌ای که «کارِ پیشین» دارد) */
  ARB.cut = function (t) { t = String(t || ""); try { return ST && ST.hypoCut ? ST.hypoCut(t) : t; } catch (e) { return t; } };
  /* پاسخِ «خالی»: فقط واژه‌های پذیرش/رد/انجام، بی موضوع — «آره»، «نه ممنون»، «باشه»، «شد»، «نشد»، «آره، درسته» */
  var POL = { "آره": "yes", "اره": "yes", "آری": "yes", "بله": "yes", "بلی": "yes", "آها": "yes", "آهان": "yes", "اوهوم": "yes", "yes": "yes", "درسته": "yes", "همینه": "yes", "همینطوره": "yes", "همین‌طوره": "yes", "دقیقاً": "yes", "دقیقا": "yes", "قبوله": "yes", "قبول": "yes", "موافقم": "yes",
    "نه": "no", "نخیر": "no", "خیر": "no", "no": "no", "نبود": "no", "نیست": "no",
    "باشه": "ok", "باشد": "ok", "ثبتش": "ok", "بنویسش": "ok", "اوکی": "ok", "اوکیه": "ok", "ok": "ok", "چشم": "ok", "حتماً": "ok", "حتما": "ok",
    "شد": "done", "نشد": "notdone" };
  var FILL = /^(?:درست|است|هست|دیگه|دیگر|ممنون|مرسی|ممنونم|خب|خوب|آره‌آره|لطفاً|لطفا|بود|حتماً|حتما|کاملاً|کاملا|که|و|همین|همون|کن|ثبتش|بنویسش|بنویس)$/;
  ARB.bare = function (t) {
    var w = String(t || "").replace(/[.!،,؛:…—\-–()«»"'؟?]+/g, " ").trim().split(/\s+/).filter(Boolean); if (!w.length || w.length > 6) return "";
    var pol = ""; for (var i = 0; i < w.length; i++) { var x = w[i].toLowerCase(); if (POL[x]) { if (!pol) pol = POL[x]; continue; } if (FILL.test(x)) continue; return ""; }
    return pol;
  };
  /* پاسخِ «آغازِ خالی»: واژهٔ پذیرش/رد در آغاز و پس از آن هیچ موضوعِ دیگری (گام، حکم، نقل، عدد، روز) — «آره همینه، با همین می‌رم جلو» */
  var OBJ = /گام(?:ِ|‌ِ)?[\s‌]*\S|حکم|«[^»]+»|[0-9۰-۹]|شنبه|جمعه|فردا|امروز|دیروز|امشب|هفته|(?:^|\s)ماه(?![آ-ی])/;   // «تاریخ» نه: «نه، این که تاریخِ ابزارهاست» (B tB1y) ردِ همان ابزار است، نه روز
  ARB.lead = function (t) {
    /* فقط جملهٔ نخست: «آره درسته. اگه ۶ ردیف …» ⇒ جملهٔ نخست خالی است و جواب است (A s03 p19، F6-119؛ A s05 «آره. نمرهٔ آزمون …») — بقیهٔ پیام موضوعِ تازه است */
    var s1 = String(t || "").replace(/^[\s.!،,؛:…—\-–]+/, "").split(/[.!؟?\n؛]/)[0] || "", b1 = ARB.bare(s1);
    /* «ثبتش کن» با جمله‌های بعدی مفعولش را همان‌جا می‌گوید (C113؛ A31-38 oA1 p5 «ثبتش کن. در یک جمله: …») — فقط وقتی کلِ پیام است پاسخِ خالی است (R27 #102) */
    if (b1 && /(?:^|\s)(?:ثبتش|ثبت|بنویسش|بنویس)(?:\s|$)/.test(s1)) return ARB.bare(t);
    if (b1) return b1;
    var w = s1.split(/[\s،,:…—\-–]+/), x = (w[0] || "").toLowerCase(); if (!POL[x]) return "";
    var rest = s1.replace(/^\s*\S+/, ""); return OBJ.test(rest) ? "" : POL[x];
  };
  /* C221: گزارشِ گیر — بندی (نه پرسش) که گیر کردن/ندانستن را می‌گوید، و هیچ بندِ دیگری (نه پرسش) که تلاشی برای جواب است */
  var STUCK = /گیر[\s‌]*(?:کردم|کرده‌?ام|افتادم)|نمی[‌\s]?(?:دونم|دانم|فهمم)|سر[\s‌]*در[\s‌]*نمی[‌\s]?(?:آرم|ارم|یارم|آورم)|بلد[\s‌]*نیستم|هیچ[\s‌]*(?:ایده|نظری|فکری)[\s‌]*ندارم|نمی[‌\s]?دونم[\s‌]*چی[\s‌]*می[‌\s]?خواد/;
  var TRY = /فکر[\s‌]*(?:کنم|می[‌\s]?کنم)|شاید|به[\s‌]*نظرم|احتمالاً|احتمالا|حدس(?:م)?|(?:^|[\s،,])یعنی(?![آ-ی])|(?:^|[\s،,])پس(?![آ-ی])/;
  ARB.stuck = function (t) {
    var C = String(t || "").split(/(?<=[.!؟?\n؛])/).map(function (x) { return x.trim(); }).filter(Boolean), st = false, tr = false;
    C.forEach(function (c) { if (TRY.test(c)) tr = true; if (/[؟?]\s*$/.test(c)) return; if (STUCK.test(c)) st = true; });   // «یعنی … ؟» ِ پرسشی هم تلاش است (C186 tC1 p5)
    return st && !tr;
  };

  /* ---------- ارائه‌دهنده‌ها (فقط خواندن؛ هر گونه وضعِ خودش را نگه می‌دارد) ---------- */
  var NUMS = function (t) { return (String(t || "").replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/٫/g, ".").match(/\d+(?:\.\d+)?/g) || []); };
  /* گرد کردن / خوانش (C16/C24/C25، a46): موضوع = واژهٔ گرد/تقریب/خوانش، یا عددِ همان سطر */
  var RND_N = /گرد|تقریب|سرراست|اعشار|حساب[\s‌]*(?:کرد|نکرد)|این[‌\s]?طور|همین[‌\s]?طور|ضرب[\s‌]*(?:کرد|نکرد)|جمع[\s‌]*کرد|همین(?:و|ه)?[\s‌]*(?:رو[\s‌]*)?می[‌\s]?خواستم/;
  ARB.provide("round", function (s, c) {
    var C = (s && s.coach) || {}, sq = s.seq || 0;
    return (C.arithAsk || []).filter(function (a) { return a && !a.re && !a.other && !a.fr1 && a.seq < sq; }).map(function (a) {
      return { kind: "round", id: String(a.seq) + ":" + a.expr, last: a.seq === sq - 1, text: "«" + fa(a.expr) + " = " + fa(a.saidT || a.said) + "» — " + (a.kind === "m2" ? "کدام خوانش؟" : a.kind === "reading" || a.kind === "andmul" ? "این‌طور حساب کردی؟" : "گرد کرده؟"),
        named: function (t) { if (RND_N.test(t)) return true; if (a.kind === "m2") { try { if (ST && ST.arithM2Pick && ST.arithM2Pick(t, a)) return true; } catch (eM) { } } var n = NUMS(t); return n.length > 0 && (n.indexOf(String(a.said)) >= 0 || (a.m2M || []).some(function (M) { return n.indexOf(String(M)) >= 0; })); } };
    });
  });
  /* حکم‌های کارِ پیشین (a45): موضوع = «گامِ n»، «حکم»، «قبول (دارم)» */
  var PRIOR_N = /گام(?:ِ|‌ِ)?[\s‌]*(?:[0-9۰-۹]+|اول|دوم|سوم|چهارم|پنجم|ششم|هفتم|آخر)|حکم|قبول[\s‌]*(?:دارم|ندارم)|اصلاحش[\s‌]*کن/;
  ARB.provide("prior", function (s, c) {
    if (!ST || !ST.priorFor) return []; var pid = ""; try { var bl = AS.boundLive ? AS.boundLive(s) : null; pid = bl && !bl.done ? bl.pid : ""; } catch (e) { }
    var pr = null; try { pr = ST.priorFor(s, pid); } catch (e) { } if (!pr || pr.st !== "ask") return [];
    var base = String(pr.upAt2 || pr.upAt || pr.at || ""), pv = c.prev ? String(c.prev.at || "") : "";
    /* پرسشِ «درست است؟» ِ دفتر فقط وقتی باز است که چیزی برای تصمیمِ او مانده: گامِ نه‌درست بی اصلاح، پیشنهادِ اصلاح، یا نشانِ کهنه — دفترِ همه‌درست
       پرسشی ندارد (B nB1 p11 / D dp2: «آره/باشه» ِ پرسشِ تاریخ با دفترِ همه‌درست «کدام؟» نمی‌شود). */
    if (!(pr.steps || []).some(function (x) { return x && ((x.verdict !== "ok" && !x.fixed) || x.fix || x.stale); })) return [];
    /* دورِ ۳۶ (date36، B35·D2 B nB1 p11 «آره.» به «نصبِ سرامیک … شنبه ۳۰ آبان — درست است؟» ⇒ «کدام؟» و هیچ ثبتی): «از نوبتِ پیشین» از سرگذشتِ خودِ دفتر خوانده می‌شود، نه از واژه —
       دفتر در نوبتِ پیشین ساخته/به‌روز شد (base ≥ پیامِ پیشینِ او) یا هنوز هیچ نوبتِ پاسخی نگذرانده (turns < 1). دفترِ پیامِ ۹ که پیامِ ۱۰ نوبتِ پاسخش بود، در پیامِ ۱۱ پرسشِ
       نوبتِ پیشین نیست (priorTurnQ هم پس از یک نوبت دیگر آن را نمی‌پرسد). قرنطینه: Q31.DT36_PRL (همان «turns ≤ 1» ِ پیشین). */
    var trn36 = (A.Q31 || {}).DT36_PRL ? (pr.turns || 0) <= 1 : (pr.turns || 0) < 1;
    /* rebuild37 (date37): one rule for «the previous turn's question» — put after her previous message (A.D37.askedLast); Q31.RB37_DATE37_OLD ⇒ the counter above */
    var last37 = A.D37 && A.D37.on() && !(A.Q31 || {}).DT36_PRL ? A.D37.askedLast(base, pv) : (!!pv && base >= pv || trn36);
    return [{ kind: "prior", id: "prior", last: last37, text: "حکم‌های کارِ پیشین — درست است؟", named: function (t) { return PRIOR_N.test(t); } }];
  });
  /* ابزارِ رسیده (حلقهٔ قلمرو، a44): موضوع = نامِ نامزد */
  ARB.provide("fit", function (s, c) {
    var P = A.PRE; if (!P || !P.sysAll) return []; var pv = c.prev ? String(c.prev.at || "") : "", L = [];
    try { P.sysAll().forEach(function (x) { var e = x.e; if (!e || e.state !== "wait" || !e.ask || (e.sess && s && e.sess !== s.id)) return;
      var asked = String(e.ask.at || ""); L.push({ kind: "fit", id: e.id, last: !!pv && asked >= pv || (!!e.ask.key && c.prev && AS.msgId && e.ask.key === AS.msgId(c.prev)), text: "«" + clip(e.ask.fa, 60) + "» همان ابزارِ گامِ «" + clip(e.step, 60) + "» است؟",
        named: function (t) { try { var r = P.sysTiePick(e, t); return !!(r && (r.byName || r.none)); } catch (er) { return false; } } }); }); } catch (e) { }
    return L;
  });
  /* پرسشِ تاریخ (a41): موضوع = روز/تاریخ یا واژهٔ «تاریخ/روز» */
  var DATE_N = /شنبه|جمعه|فردا|پس[‌\s]?فردا|امروز|امشب|هفته|(?:^|[\s‌])ماه(?![آ-ی])|(?:^|[\s‌])سال(?![آ-ی])|فروردین|اردیبهشت|خرداد|(?:^|[\s‌])تیر(?![آ-ی])|مرداد|شهریور|(?:^|[\s‌])مهر(?![آ-ی])|آبان|آذر|(?:^|[\s‌])دی(?![آ-ی])|بهمن|اسفند|تاریخ|(?:^|[\s‌])روز(?![آ-ی])|ساعت[\s‌]*[0-9۰-۹]|عید|نوروز/;
  var DSTOP = /^(?:باید|بدم|می[‌]?خوام|می[‌]?کنم|می[‌]?رم|دارم|هستم|برای|اینو|اون|این|همین|کنم|بکنم|بشه|میشه|نمی[‌]?شه)$/;
  ARB.provide("date", function (s, c) {
    var L = [], pv = c.prev ? String(c.prev.at || "") : "";
    var P0 = []; try { P0 = (A.PR && A.PR.datePends ? A.PR.datePends(s) : []) || []; } catch (e) { }
    P0.forEach(function (P, i) { L.push({ kind: "date", id: "d" + i + ":" + String(P.msg || ""), last: !!pv && String(P.msg || "") === pv, text: (P.items || []).map(function (z) { return "«" + clip(z.what, 50) + "»"; }).join("، ") + " — روزش درست است؟",
      named: function (t) { if (DATE_N.test(t)) return true; return (P.items || []).some(function (z) { var W = String(z.what || "").split(/[\s،,.]+/).filter(function (w) { return w.length >= 4 && !DSTOP.test(w); }); return W.some(function (w) { return t.indexOf(w) >= 0; }); }); } }); });
    return L;
  });
  /* 🎯 سرانجام (a41): موضوع = واژه‌ای از متنِ پیش‌بینی، یا «پیش‌بینی/🎯» */
  ARB.provide("settle", function (s, c) {
    var q = s && s.predAsk, pv = c.prev ? String(c.prev.at || "") : ""; if (!q || q.state !== "open") return [];
    return [{ kind: "settle", id: "predAsk", last: !!pv && String(q.msg || "") === pv, text: "🎯 «" + clip(q.sent, 60) + "» — شد یا نشد؟",
      named: function (t) { if (/پیش[‌\s]?بینی|🎯/.test(t) || /(?:^|[\s،,؛.])پس[\s‌]+(?:شد|نشد)(?![آ-ی])/.test(t)) return true; var W = String(q.sent || "").split(/\s+/).filter(function (w) { return w.length >= 4; }); if (W.some(function (w) { return t.indexOf(w) >= 0; })) return true;
        /* دورِ ۳۱ (forecast، A s05 p26 «نه، ۷ دیگه حدودِ ۶.۵ نیست» به «این ۷ «حدودِ ۶٫۵» حساب می‌شود؟»): شیءِ همین پرسش متنِ خودِ 🎯 و عددهای آن و عددِ گزارش‌شده است —
           عددی از آن‌ها یا واژهٔ چهارحرفیِ متنِ 🎯 در پاسخ ⇒ نامِ همین پرسش (نه «شیءِ دیگر») */
        var y = ((s.coach || {}).preds || []).filter(function (z) { return z && String(z.at) === String(q.pred || "") && (q.pkey == null || String(z.key || "") === q.pkey); })[0], yt = y ? String(y.text || "") : "";
        var dgt = function (x) { return String(x || "").replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/[٫]/g, "."); }, NB = (dgt(yt + " " + q.sent).match(/\d+(?:\.\d+)?/g) || []), NT = (dgt(t).match(/\d+(?:\.\d+)?/g) || []);
        if (NT.some(function (k) { return NB.indexOf(k) >= 0; })) return true;
        return yt.split(/\s+/).filter(function (w) { return w.length >= 4; }).some(function (w) { return t.indexOf(w) >= 0; }); } }];
  });
  /* پرسشِ تشخیصی (a44، C186): موضوع = نامِ پیش‌نیاز */
  ARB.provide("diag", function (s, c) {
    var P = A.PRE; if (!P || !P.scope) return []; var L = [], pv = c.prev ? String(c.prev.at || "") : "";
    /* فقط خواندن: PRE.all/PRE.store دفترِ خالی می‌سازند (D s30 p55: «l:PID1» ِ تازه در coach.pre22) — این‌جا هیچ چیز ساخته نمی‌شود */
    var stOf = function (sc) { if (!sc || !A.S) return []; var X = null;
      if (sc.pid) { var pg = A.S.get("eprog_" + sc.pid); X = pg && pg.solve && pg.solve.live && pg.solve.live.pre22; }
      else { var se = sc.s || A.S.get(sc.sess); X = se && se.coach && se.coach.pre22 && se.coach.pre22[sc.pk]; }
      return (X && X.st) || []; };
    try { var sc = P.scope(s); stOf(sc).forEach(function (e) { if (!e || e.state !== "diag" || !e.asked || e.ansNJ) return;
      L.push({ kind: "diag", id: e.id, last: !!pv && String(e.asked) >= pv, text: "پرسشِ تشخیصیِ «" + clip(e.concept, 60) + "»",
        named: function (t) { var W = String(e.concept || "").split(/\s+/).filter(function (w) { return w.length >= 3; }); return W.length > 0 && W.some(function (w) { return t.indexOf(w) >= 0; }); } }); }); } catch (e) { }
    return L;
  });
  /* بازوارسی پس از اصلاح (C202/C222، a27): موضوع = «دوباره/بازوارسی/همون جواب» یا مقدارِ اصلاح‌شده */
  ARB.provide("recheck", function (s, c) {
    var P26 = s && s.coach && s.coach.rechk26; if (!P26) return []; var pk = c.prev && AS.msgId ? AS.msgId(c.prev) : "";
    return [{ kind: "recheck", id: "rechk26", last: !!pk && P26.k === pk || (!!c.prev && String(P26.at || "") >= String(c.prev.at || "")), text: "با مقدارِ اصلاح‌شده («" + clip(P26.fix, 40) + "») دوباره وارسی",
      named: function (t) { if (/دوباره|بازوارسی|وارسی|همون[\s‌]*جواب|همان[\s‌]*جواب|نتیجه/.test(t)) return true; var n = NUMS(P26.fix); return n.length > 0 && NUMS(t).some(function (x) { return n.indexOf(x) >= 0; }); } }];
  });

  /* پرسشِ بستهٔ اصلاح (پایلوتِ F8 ِ دورِ ۳۱، a27 retractRun20 ⇒ coach.corrAsk31): موضوع = واژهٔ «اصلاح» یا یکی از دو مقدارِ همان پرسش (پیشین/درست) */
  ARB.provide("corr", function (s, c) {
    var P = s && s.coach && s.coach.corrAsk31; if (!P || P.state !== "open") return []; var pk = c.prev && AS.msgId ? AS.msgId(c.prev) : "";
    if (c.um && AS.msgId && AS.msgId(c.um) === P.cur) return [];   // خودِ پیامی که پرسش از آن آمد جوابِ آن نیست
    var N = []; (P.items || []).forEach(function (y) { N = N.concat(NUMS(y.q && y.q.old), NUMS(y.q && y.q.fix)); });
    /* دورِ ۳۲ (ask32، A32-10 A pA2 p11 «۹۸۰ + ۴۰ + ۲۰۰ = یک میلیون و ۲۲۰ هزار» به «اصلاحِ «۲۰۰ جفت» به «۱۸۰ جفت»؟»): عددی که درونِ حساب آمده نامِ این پرسش نیست — هم‌عددیِ
       تصادفی پاسخِ «نه» شد و اصلاح گم شد. نامِ پرسش = واژهٔ «اصلاح»، یا یکی از دو مقدار با یکایِ خودش («۱۸۰ جفت»)، یا عددِ تنها در پاسخِ کوتاهِ بی‌حساب («۱۸۰.»، «نه، ۲۰۰»). */
    var U = []; (P.items || []).forEach(function (y) { [y.q && y.q.old, y.q && y.q.fix].forEach(function (v) { var m = /([0-9۰-۹]+(?:[.٫][0-9۰-۹]+)?)[\s‌]*([آ-ی]{2,})/.exec(String(v || "")); if (m) U.push({ n: NUMS(m[1])[0], u: m[2] }); }); });
    var OPS = /[+\-−×÷*\/=]|ضرب|تقسیم|منها|به[\s‌]*علاوه|جمع/;
    return [{ kind: "corr", id: "corrAsk31", last: !!pk && P.cur === pk && !P.parked, text: "❓ " + clip(P.q, 80),
      named: function (t) { if (/اصلاح/.test(t)) return true; var n = NUMS(t); if (!(N.length > 0 && n.some(function (x) { return N.indexOf(x) >= 0; }))) return false;
        var tn = String(t).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); });
        if (U.some(function (z) { return new RegExp("(?:^|[^0-9.])" + z.n.replace(".", "\\.") + "[\\s‌]*" + z.u).test(tn); })) return true;
        /* … یا عددِ همان پرسش با واژهٔ همان چیز، بیرون از حساب (A s01 p62 «ببخشید، درآمد همون ۶۰ بود …» به «اصلاحِ «درآمدمون ۶۰ میلیونه» به …؟») */
        var W = []; (P.items || []).forEach(function (y) { String((y.q && y.q.old) || "") .concat(" ", (y.q && y.q.fix) || "").split(/[\s،,.:؛]+/).forEach(function (w) { if (w.length >= 4 && !/[0-9۰-۹]/.test(w)) W.push(w.slice(0, 4)); }); });
        if (!OPS.test(t) && String(t).split(/[\s،,.:؛!؟?]+/).some(function (w) { return w.length >= 4 && W.indexOf(w.slice(0, 4)) >= 0; })) return true;
        return !OPS.test(t) && String(t).trim().split(/\s+/).length <= 6; } }];
  });

  /* دورِ ۳۲ (ask32، R32-D-13): پرسشِ بستهٔ «داوریِ ⟨…⟩ را به ⟨شد/نشد⟩ عوض کنم؟» (a41 rjAsk32 ⇒ coach.rj32): موضوع = «داوری»، «پیش‌بینی»، یا واژهٔ چهارحرفیِ نامِ همان 🎯 */
  ARB.provide("rejudge", function (s, c) {
    var Q = s && s.coach && s.coach.rj32, pv = c.prev ? String(c.prev.at || "") : ""; if (!Q || Q.state !== "open") return [];
    if (c.um && String(c.um.at || "") === String(Q.msg || "")) return [];
    return [{ kind: "rejudge", id: "rj32", last: !!pv && String(Q.msg || "") === pv && !Q.parked, text: "🎯 " + clip(Q.lab, 60) + " — «" + Q.was + "» را به «" + Q.want + "» عوض کنم؟",
      named: function (t) { if (/داوری|پیش[‌\s]?بینی|🎯/.test(t)) return true; var W = String(Q.lab || "").replace(/[«»()٪0-9۰-۹]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 4; }); return W.some(function (w) { return t.indexOf(w) >= 0; }); } }];
  });

  /* دورِ ۳۳ (take33، B32·D18): پرسشِ بستهٔ «خواستهٔ اصلیِ این سشن «…» شود؟» (a27 goalUpd33 ⇒ coach.goalAsk33): موضوع = «خواسته/هدف/سنجاق» یا واژهٔ چهارحرفی/عددِ همان متن */
  ARB.provide("goal", function (s, c) {
    var Q = s && s.coach && s.coach.goalAsk33, pv = c.prev ? String(c.prev.at || "") : ""; if (!Q || Q.state !== "open") return [];
    if (c.um && AS.msgId && AS.msgId(c.um) === Q.cur) return [];
    return [{ kind: "goal", id: "goal33", last: !!pv && String(Q.msg || "") === pv && !Q.parked, text: "📌 خواستهٔ اصلی «" + clip(Q.text, 60) + "» شود؟",
      named: function (t) { if (/خواسته|هدف|سنجاق/.test(t)) return true; var n = NUMS(Q.text); if (n.length && NUMS(t).some(function (x) { return n.indexOf(x) >= 0; })) return true; return String(Q.text || "").split(/\s+/).filter(function (w) { return w.length >= 4; }).some(function (w) { return t.indexOf(w) >= 0; }); } }];
  });
  /* دورِ ۳۳ (take33، B31·D45 / C33-17): پرسشِ بستهٔ «⟨حرفِ خودش⟩ — همان ⟨کارِ ثبت‌شده⟩ بود؟ انجام شد؟» (a41 doneFromHer28 ⇒ s._done33): موضوع = نامِ همان کار یا «انجام» */
  ARB.provide("done", function (s, c) {
    var Q = s && s._done33, pv = c.prev ? String(c.prev.at || "") : ""; if (!Q || Q.state !== "open") return [];
    if (c.um && String(c.um.at || "") === String(Q.at || "")) return [];
    return [{ kind: "done", id: "done33", last: !!pv && String(Q.at || "") === pv && !Q.parked, text: "📅 «" + clip((Q.list || []).map(function (z) { return z.what; }).join("، "), 60) + "» انجام شد؟",
      named: function (t) { if (/انجام/.test(t)) return true; return (Q.list || []).some(function (z) { return String(z.what || "").split(/[\s،,.]+/).filter(function (w) { return w.length >= 4; }).some(function (w) { return t.indexOf(w) >= 0; }); }); } }];
  });

  /* ---------- تصمیم ---------- */
  ARB.pending = function (s, msg) {
    var c = ctxOf(s, msg), L = [];
    Object.keys(PROV).forEach(function (k) { try { (PROV[k](s, c) || []).forEach(function (q) { if (q) L.push(q); }); } catch (e) { } });
    return L;
  };
  function keyOf(s, c) { return String((s && s.id) || "") + "|" + String((c.um && c.um.at) || "") + "|" + clip(c.um ? c.um.text : c.t, 80); }
  ARB.decide = function (s, msg) {
    if (!s) return { to: [], which: [], P: [] };
    var c = ctxOf(s, msg), key = keyOf(s, c), K = ARB._cache = ARB._cache || {};
    if (K[s.id] && K[s.id].key === key) return K[s.id].d;
    var raw = String(c.um ? c.um.text : msg || ""), t = ARB.cut(raw), P = ARB.pending(s, raw);
    var d = { key: key, raw: raw, P: P, to: [], which: [], hypo: !!raw.trim() && !t.trim(), stuck: ARB.stuck(t), bare: ARB.bare(t), at: nowIso() };
    if (/^\s*\[/.test(raw)) { K[s.id] = { key: key, d: d }; return d; }
    var named = P.filter(function (q) { try { return q.named && q.named(t); } catch (e) { return false; } });
    d.lead = d.bare || ARB.lead(t);
    if (named.length) d.to = named;
    else if (d.lead) { var last = P.filter(function (q) { return q.last; }), kinds = last.map(function (q) { return q.kind; }).filter(function (k, i, X) { return X.indexOf(k) === i; });
      if (kinds.length === 1) d.to = last; else if (kinds.length > 1) d.which = last; }
    K[s.id] = { key: key, d: d };
    return d;
  };
  ARB.answers = function (s, msg, kind, id) {
    var d = ARB.decide(s, msg); return d.to.some(function (q) { return q.kind === kind && (id == null || String(q.id) === String(id)); });
  };
  /* گونه‌ای که داور از آن خبر ندارد (ارائه‌دهنده‌اش نیست) ⇒ داور وتو نمی‌کند */
  ARB.known = function (s, msg, kind) { var d = ARB.decide(s, msg); return d.P.some(function (q) { return q.kind === kind; }); };
  ARB.which = function (s, msg) { return ARB.decide(s, msg).which; };

  /* ---------- مصرف‌کننده‌ها (C208 (e)): هر گونه پاسخ را فقط وقتی می‌خواند که داور بگوید مالِ اوست ----------
     گرد کردن / خوانش (a46، مالکِ arith): ST.arithAnswer با همان قرارداد پیچیده می‌شود — پاسخی که به پرسشِ گرد کردن نخورد چیزی ثبت نمی‌کند (B31·D24). */
  function wrapArith() {
    if (!ST || !ST.arithAnswer || ST.arithAnswer._arb31) return; var raw = ST.arithAnswer;
    ST.arithAnswer = function (s, msg) {
      var mine = false;
      try { var mt = String(msg || ""); if (s && mt.trim() && !/^\s*\[/.test(mt) && ARB.known(s, mt, "round")) { if (!ARB.answers(s, mt, "round")) return null; mine = true; } } catch (e) { }
      /* C208 (f): پاسخی که داور به پرسشِ گرد کردن داد به‌تنهایی سطرِ سنجیدنیِ صفحه را ✗ نمی‌کند — «گرد نکردم» ادعای اوست؛ سطر «؟» با مقدارِ دقیق می‌ماند
         (قلابِ arith: ST.arithAskApply(…, {noX: true})؛ یادداشتِ تحویلِ arith ِ دورِ ۳۱) */
      var ap = ST.arithAskApply; if (!mine || typeof ap !== "function") return raw.apply(this, arguments);
      ST.arithAskApply = function (s1, a1, ans1, m1, o1) { return ap.call(this, s1, a1, ans1, m1, Object.assign({}, o1 || {}, { noX: true })); };
      try { return raw.apply(this, arguments); } finally { ST.arithAskApply = ap; } };
    ST.arithAnswer._arb31 = true; ST.arithAnswerRaw31 = raw;
  }
  wrapArith();
  /* پرسشِ تاریخ (a41، مالکِ dates — کوچِ کامل با dates): داور فقط «آره/ثبتش کن» ِ پاسخ را خنثی می‌کند (یک خطِ نام‌دار در PR.dateAnswer، a41) — بقیهٔ
     خواننده (روزِ نام‌برده، نفی، «تاریخ درسته»، پرسشِ بی‌جواب) همان است: A.ARB.dateYesOk(s0, t). */
  ARB.dateYesOk = function (s0, t) { try { return !(s0 && String(t || "").trim() && !/^\s*\[/.test(String(t)) && ARB.known(s0, t, "date") && !ARB.answers(s0, t, "date")); } catch (e) { return true; } };
  /* ---------- قلابِ نخست: تصمیمِ همین پیام پیش از همهٔ مصرف‌کننده‌ها؛ «کدام؟» (d) ---------- */
  if (AS.promptHooks) AS.promptHooks.unshift(function (s, msg) {
    try { if (!s || /^\s*\[/.test(String(msg || ""))) return ""; var d = ARB.decide(s, msg); if (!d.which.length) return "";
      var C = s.coach = s.coach || {}, k = d.key, L = d.which.map(function (q) { return q.text; });
      if (C.arbWhich !== k) { C.arbWhich = k; try { s.msgs.push({ role: "sys", at: nowIso(), k31: "arb", text: "❓ «" + clip(d.raw, 40) + "» ِ تو جوابِ کدام پرسش بود؟ " + L.map(function (x, i) { return fa(i + 1) + ") " + x; }).join(" · ") + " — هیچ‌کدام را ثبت نکردم." }); if (A.S) A.S.put(s); } catch (e) { } }
      return "# پاسخِ کوتاهِ او به بیش از یک پرسشِ بازِ صفحه می‌خورد (C208 d)\n- زمینه (نه پرسشِ دوم): صفحه هیچ‌کدام را ثبت نکرد: " + L.join(" · ") + " — در همان یک پرسشِ این پاسخ بپرس «کدام؟» و هیچ‌کدام را از طرفِ او جواب‌داده نگیر.";
    } catch (e) { return ""; }
  });
})(APP);
