/* ===== «📜 پروندهٔ کامل» و «✏️ اصلاح» (دورِ ۱۹b ِ تورِ پولیا، DECISIONS_R19b: INF16 و سویِ صفحهٔ INF15) — a40_dossier.js =====
   مالک (۲۰۲۶-۱۰-۱۷): «یک جا که همهٔ مسیرِ یک مسئله را ببینم» و «اصلاحِ پیامِ قبلی باید همه‌چیز را دنبالش ببرد».
   • پرونده فقط‌خواندنی و **ساخته از خودِ رکوردهاست** (نسخهٔ دوم نمی‌سازد): صورت، فرمِ فهم همان‌طور که پر شد با تاریخچه‌اش (و اصلاح‌ها «اصلاح شد ⇐»)،
     حدس/طرح/گام‌ها با نتیجه، حکمِ وارسی، بازنگری، اصلاح‌ها، پیامِ گفت‌وگویی که هر رکورد از آن آمد (پیوند به سشن) و اثرِ هر کنش بر کارنامهٔ ذهن.
     فرمول‌ها با APP.MATH (a39)؛ برون‌بُرد Markdown/HTML با همان بخش‌ها و همان ترتیب. فهرستِ «همهٔ کارها» (مسئله، ایده، پروندهٔ کارخانه، سشن)
     به ترتیبِ آخرین فعالیت. ورودی‌ها: سرِ صفحهٔ مسئله (a38)، سشنِ دستیار (AS.sessTools)، خطِ زمانیِ کارنامهٔ ذهن (پوششِ همین فایل بر A.V.mind).
   • «✏️ اصلاح» روی حبابِ خودِ کاربر (AS.msgTools ِ a26): ویرایشگرِ کوچکِ برچسب‌دار؛ ذخیره ⇒ A.retractMsg (a38) همان دم برمی‌گرداند (کاربر داور است،
     بی مدل) و نوبتِ «[اصلاحِ پیامِ قبلی] …» فرستاده می‌شود. متنِ یکسان/خالی/انصراف ⇒ هیچ. */
(function (A) {
  if (!A.S || !A.V) return;
  var h = A.h, fa = A.fa, S = A.S;
  function txt(t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim(); }
  function clip(t, n) { var s = txt(t); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function sysTurn(t) { return /^\s*\[(?:سامانه|اصلاحِ پیامِ قبلی)/.test(String(t || "")); }
  function isTest(x) { return !!(x && (x.sample || x.test || x.seed || x.tourTest || x.runner)); }
  /* دورِ ۲۴ (R3، B24·D16، بانکِ R24 #65/#78/#79): سطرِ تغییر یک سو — «تازه» (اصلاح شد ⇐ «پیشین»)؛ پرسش/پاسخِ «این‌جا هم عوض شود؟» بی پیکان؛ یک سطر برای هر تغییر */
  function chFa24(o, n) { return A.liveChFa ? A.liveChFa(o, n) : "«" + n + "» (اصلاح شد ⇐ «" + o + "»)"; }
  function askFa24(o, n) { return A.liveAskFa ? A.liveAskFa(o, n) : "«" + n + "» (به‌جای «" + o + "»)"; }
  function uniq24(X) { return (X || []).filter(function (x, i) { return X.indexOf(x) === i; }); }
  function day(at) { return String(at || "").slice(0, 10); }
  function hm(at) { var d = new Date(at); if (!at || isNaN(d)) return ""; return fa(String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0")); }
  /* فرمول: TeX ِ بی‌$ («\frac{n(n+1)}{2}») هم فرمول است — هرگز TeX ِ خام */
  function texWrap(t) { var s = String(t == null ? "" : t); if (!/\\[A-Za-z]{2,}/.test(s) || s.indexOf("$") >= 0) return s;
    return s.replace(/[^\u0600-\u06FF«»،؛؟\n]*\\[A-Za-z]{2,}[^\u0600-\u06FF«»،؛؟\n]*/g, function (m) { var a = m.match(/^\s*/)[0], z = m.match(/\s*$/)[0], c = m.trim(); return c ? a + "$" + c + "$" + z : m; }); }
  function mx(t) { var s = texWrap(t); try { if (s && A.MATH && A.MATH.has && A.MATH.has(s)) return A.MATH.nodes(s); } catch (e) { } return String(t == null ? "" : t); }
  function plain(t) { var s = texWrap(t); try { return A.MATH && A.MATH.toPlain ? A.MATH.toPlain(s) : s; } catch (e) { return s; } }
  function htm(t) { var s = texWrap(t); try { if (A.MATH && A.MATH.html && A.MATH.has(s)) return A.MATH.html(s); } catch (e) { } return esc(s); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function prog(pid) { var pg = S.get("eprog_" + pid); return (pg && pg.solve) || {}; }
  function liveOf(so) { var L = so.live || {}; ["steps", "claims", "aux"].forEach(function (k) { L[k] = L[k] || []; }); return L; }
  var DONE_FA = { yes: "انجام شد", part: "نیمه‌کاره", no: "انجام نشد" }, MATCH_FA = { yes: "با پیش‌بینی خواند", part: "تاحدی خواند", no: "با پیش‌بینی نخواند" };
  var VERD_FA = { verified: "وارسی شد — با پیام‌های خودت", maybe: "شاید — به گزارشِ گفت‌وگو، از پیام‌هایت سنجیده نشد", unverified: "وارسی نشد", proved: "اثبات شد", impossible: "ناممکن (اثبات شد)", range: "درست در دامنه", disproved: "رد شد" };
  /* دورِ ۲۱ (R4، D·11 «حکم: intuitive»): هر حکم با واژهٔ فارسی — کلیدِ ناشناخته هرگز خام */
  function verdFa(v) { return VERD_FA[v] || (A.LIVE_VERDICT_FA && A.LIVE_VERDICT_FA[v]) || "حکمِ ثبت‌شده"; }
  var WANT_FA = { more: "بیشتر می‌خواهم", same: "همان‌قدر", less: "کمتر", changed: "عوض شد — حالا چیزِ دیگری می‌خواهم" };
  var PH_FA = { u: "۱) فهمِ مسئله", p: "۲) طرحِ نقشه", c: "۳) اجرای طرح", b: "۴) بازنگری" };
  function sessionsOf(pid, r) { return S.all("achat", function (x) { return x && !isTest(x) && (x.lprob === pid || (r && r.sess === x.id) || (x.lprobLog || []).some(function (e) { return e && e.p === pid; })); }); }
  function srcOf(pid, obj) { try { return A.liveSrcMsg ? A.liveSrcMsg(pid, "", obj) : null; } catch (e) { return null; } }
  function histOf(owner, field) { return ((owner && owner.fixHist) || []).filter(function (x) { return !field || x.field === field; }).map(function (x) { return { at: x.at, old: x.old, new: x.new, why: x.why || "", by: x.by || "", src: x.src || "", sess: x.sess || "", field: x.field || "" }; }); }

  /* ---------- دورِ ۲۰ (RO6، DECISIONS_R20): یک دفترِ رویداد که پرونده از آن می‌خواند ----------
     هر کنش با زمانِ **رخ‌دادنش** (نه زمانِ ذخیره): زمانِ پیامی که از آن آمد (src.at)، وگرنه زمانِ ساختِ خودِ رکورد. منبع‌ها: رکوردهای مسئله (a38)، برنامه‌ها و
     اصلاح‌های گفت‌وگو (a27: s.plans، se.retracts، s.coach.retracts)، پاسخ به «این‌جا هم عوض شود؟»، مکث و بازگشت، میانهٔ راه، بیدار شدنِ مسئلهٔ خفته، جلسه‌های تمرین
     (a41 روی همین A.dossier از APP.PR.events(subject) — یک بار، همان‌جا؛ این فایل دوباره نمی‌خواندش) و هر چه بخش‌های دیگر با A.EVLOG.add می‌نویسند. وضع و مرحله‌ها از **یک** منبع (A.livePhase)؛ هر مقدار با رندرِ نوع‌دار (هرگز
     «[object Object]»)؛ نشانهٔ هر کنش همان نشانهٔ کارنامهٔ ذهن (A.MIND.phases().acts). */
  var EVL = A.EVLOG = A.EVLOG || {};
  function evOwner(scope) {
    if (scope && scope.pid) { var pg = S.get("eprog_" + scope.pid); if (!pg) return null; var so = pg.solve = pg.solve || {}, L = so.live = so.live || {}; return { arr: function () { return (L.evlog = L.evlog || []); }, put: function () { S.put(pg); } }; }
    if (scope && scope.sess) { var se = S.get(scope.sess); if (!se) return null; return { arr: function () { return (se.evlog = se.evlog || []); }, put: function () { S.put(se); } }; }
    return null;
  }
  /* A.EVLOG.add({pid|sess, k, at, title, lines, out, src, sign:[{row, sign}], by, id}) — at = زمانِ کنش (ISO)؛ id ⇒ دوباره‌نویسی همان رویداد را عوض می‌کند (نه رویدادِ دوم) */
  EVL.add = function (ev) {
    if (!ev || !ev.title || !ev.at) return null; var o = evOwner(ev); if (!o) return null; var L = o.arr(), id = ev.id || ("ev" + L.length + "_" + String(ev.at).replace(/\D/g, "").slice(-9));
    var e = { id: id, k: String(ev.k || "act"), at: String(ev.at), title: String(ev.title), lines: (ev.lines || []).map(function (x) { x = String(x); return A.noLabels29 ? A.noLabels29(x) : x; }),   /* دورِ ۲۹ (F14، C151): بی برچسبِ قاعده و شناسهٔ خام */
      out: ev.out ? String(ev.out) : "", src: ev.src || null, mind: ev.sign || ev.mind || [], by: ev.by || "", pid: ev.pid || "", sess: ev.sess || "" };
    if (ev.prob37) e.prob37 = ev.prob37;   /* rebuild37 dossier37b (ruling 2): the item's own verified prob */
    var i = L.map(function (x) { return x.id; }).indexOf(id); if (i >= 0) { if (JSON.stringify(L[i]) === JSON.stringify(e)) return L[i]; L[i] = e; } else L.push(e);
    if (L.length > 500) L.splice(0, L.length - 500); o.put(); return e;
  };
  EVL.of = function (scope) { var o = evOwner(scope); return o ? o.arr().slice() : []; };
  /* رندرِ نوع‌دار: رشته، عدد، تاریخ، آرایه، شیء ({t|text|what|note|...}) — هرگز «[object Object]» */
  function val(x) {
    if (x == null || x === "") return "";
    if (typeof x === "number") return fa(x);
    if (typeof x === "boolean") return x ? "بله" : "نه";
    if (typeof x === "string") return /^\d{4}-\d{2}-\d{2}(?:T[\d:.]+Z?)?$/.test(x) ? A.fdate(day(x)) + (x.length > 10 && hm(x) ? " " + hm(x) : "") : x;
    if (Array.isArray(x)) return x.map(val).filter(Boolean).join("، ");
    if (typeof x === "object") { var t = x.text || x.t || x.what || x.note || x.answer || x.solution || x.label || ""; var d = x.d || (x.at ? day(x.at) : "");
      return [d ? A.fdate(d) : "", typeof t === "string" ? (t ? "«" + t + "»" : "") : val(t)].filter(Boolean).join(" — ") || ""; }
    return String(x);
  }
  A.dossierVal = val;
  /* دورِ ۲۳ (Q7، C23-15): مقدارِ خامِ رکورد («refuted»، «confirmed»، «done»…) هرگز به او نشان داده نمی‌شود — یک نگاشت برای هر سه نمای پرونده (صفحه، Markdown، HTML) */
  var RAWFA = { refuted: "رد شد", confirmed: "تأیید شد", done: "انجام شد", notdone: "انجام نشد", open: "باز", review: "برای بازنگری بسته شد", expired: "بی‌پاسخ ماند", verified: "وارسی‌شده", unverified: "وارسی‌نشده", solved: "حل شد", proved: "ثابت شد", partial: "تاحدی", yes: "بله", no: "نه" };
  function hv(x, isNew) { if (x == null) return isNew ? "باز" : ""; if (typeof x !== "string") return null; var t = x.trim(); if (RAWFA[t]) return RAWFA[t]; return t === "" ? "—" : x; }
  A.dossierRawFa = function (x) { var t = String(x == null ? "" : x).trim(); return RAWFA[t] || x; };
  /* rebuild37 dossier37 (A34-8, C35-1): a plan recorded without a day is not «موعد: جلسهٔ بعد» (she named Thursday; the record has no day) — say what the record holds */
  function whenFa(w) { return !w ? "" : w === "next-session" ? (A.DS37 && A.DS37.on() ? A.DS37.NODAY_FA : "جلسهٔ بعد") : /^\d{4}-\d{2}-\d{2}/.test(w) ? A.fdate(day(w)) : String(w); }
  function srcAt(s) { return s && s.at ? String(s.at) : ""; }
  function evAt(obj, src) { var a = srcAt(src) || srcAt(obj && obj.src && obj.src.mid ? obj.src : null); return a || (obj && (obj.at0 || obj.at)) || ""; }
  var RANK = { stmt: 0, u: 1, udraft: 1, uold: 1, restate: 1, guess: 2, gold: 2, plan: 3, planold: 3, cplan: 3, step: 4, out: 5, stepold: 5, ans: 6, verdict: 7, state: 8, back: 9 };
  /* نشانهٔ کارنامهٔ ذهن برای یک کنش (همان act.ok ِ A.MIND.phases) */
  function mindActs(pid) { var o = {}; try { var R = A.MIND && A.MIND.phases ? A.MIND.phases({ pid: pid }) : null; ((R && R.rows) || []).forEach(function (row) { (row.acts || []).forEach(function (a) { o[a.id] = { row: row.fa, sign: a.ok ? "+" : "−", at: a.at, fa: a.fa }; }); }); } catch (e) { } return o; }
  /* دورِ ۲۶ (story Q6، C26-2): «وضع: حل شد» فقط از بستنِ خودِ صفحه (A.liveClosure) — «در بازنگری — هنوز بسته نشده» حل‌شده نیست */
  function rev26(pid) { try { var c = A.liveClosure ? A.liveClosure(pid) : null; return !!(c && c.state === "review"); } catch (e) { return false; } }
  function chatPlans(se) { return ((se && se.plans) || []).filter(function (q) { return q && q.text; }); }
  /* دورِ ۲۷ (story R5، C53؛ A27-12 s05، D27-14 pwD2): رویدادِ 📜 ِ یک پیش‌بینیِ گفت‌وگو — در پروندهٔ گفت‌وگو و (تازه) در پروندهٔ مسئله‌ای که پیش‌بینی زیرِ آن ثبت شد (x.prob)؛
     🎯 ِ بی‌موعدِ دورِ ۲۷ (x.fc0) همان 🎯 است. own27 = مسئلهٔ همان پیش‌بینی، تا پروندهٔ هر مسئلهٔ گفت‌وگو آن را زیرِ مسئلهٔ خودش بیاورد نه زیرِ پنجرهٔ زمانی. */
  function predFc27(x) { return x ? ((x.fc && S.get(x.fc)) || (x.fc0 && S.get(x.fc0)) || null) : null; }
  function predEv27(se, x) { var sid = se.id, f = predFc27(x);
        var o = x.out && x.out.res ? x.out.res : f && f.outcome ? f.outcome : "", due = (f && f.due) || x.due || "", p = f && f.p != null ? f.p : x.p, sm = x.at ? (se.msgs || []).filter(function (m) { return m && m.role === "user" && String(m.at || "") === String(x.at); })[0] : null;
        return { k: "fcast", at: x.at || "", title: "🎯 پیش‌بینی (از گفت‌وگو)", lines: [x.text].concat(p != null ? ["اطمینان: " + fa(p) + "٪"] : []).concat(due && !o ? ["موعدِ داوری: " + val(due)] : []),
          /* دورِ ۲۶ (Q8، B26·D32): داوری‌ای که برگشت یا عوض شد تاریخچه‌اش را در 📜 دارد (a41 PR.reverdict26: f.verdictHist) */
          hist: f && (f.verdictHist || []).length ? f.verdictHist.map(function (h0) { return { was: h0.was || "هنوز باز", at: h0.at || "", why: h0.why || "" }; }) : undefined,
          out: o ? o + (x.out && x.out.quote ? " — به گفتهٔ خودت: «" + clip(x.out.quote, 120) + "»" : "") + (f && (f.verdictHist || []).length ? " (پیش‌تر: «" + f.verdictHist.map(function (h0) { return h0.was || "هنوز باز"; }).join("» ⇐ «") + "»)" : "") : f && (f.verdictHist || []).length ? "داوری برگشت — دوباره باز (پیش‌تر: «" + f.verdictHist.map(function (h0) { return h0.was || "هنوز باز"; }).join("» ⇐ «") + "»)" : due ? "هنوز داوری نشده" : "هنوز داوری نشده — موعدی نگفتی", src: sm && sm.text ? msgRef(sid, A.liveMsgId ? A.liveMsgId(sm) : "") : null, own27: x.prob || null };
  }
  function attached27(se, q) { try { return S.all("deadline", function (r) { return r && r.plan && r.plan.id === q.id && (!r.plan.sess || r.plan.sess === se.id); }); } catch (e) { return []; } }
  function addSessEvents(add, se, opt) {
    opt = opt || {}; var pid = opt.pid || "";
    var own23 = function (at, ev) { try { return A.STORY && A.STORY.owns ? A.STORY.owns(se, pid, at, ev) : chatScope(se, pid); } catch (e) { return chatScope(se, pid); } };
    chatPlans(se).forEach(function (q) {
      var lk = q.step || q.will; if (pid && lk && lk.pid && lk.pid !== pid) return;   // پیوندِ برنامه ⇄ گامِ زنده (a41: q.step / q.will)
      /* دورِ ۲۷b (history، D27-17 s30، بانکِ R27 #224): برنامه‌ای که به پروندهٔ تمرین پیوست (a41 PR.planLink ⇒ q.prc) مالِ همان پرونده است — در 📜 ِ هیچ مسئله‌ای نمی‌آید (پروندهٔ تمرین c.plans نشانش می‌دهد) */
      if (pid && q.prc) return;
      /* دورِ ۲۷b (#223): برنامه‌ای که پیش از ثبتِ این مسئله دربارهٔ مسئلهٔ دیگرِ گفت‌وگو گفته شد (a45 importChat ⇒ chatImp.other27) مالِ این مسئله نیست */
      if (pid && !(lk && lk.pid)) { var im27 = ((prog(pid).live || {}).chatImp) || null, qa27 = (q.src ? (msgRef(se.id, typeof q.src === "object" ? q.src.mid || q.src.msg : q.src) || {}).at : "") || q.at || "";
        if (im27 && im27.other27 && im27.sess === se.id && qa27 && String(qa27) < String(im27.from || "")) return; }
      /* دورِ ۲۱ (ADDENDUM R4+، A21-14 s03): برنامهٔ یک مسئله هرگز در پروندهٔ مسئلهٔ دیگر — مسئلهٔ برنامه = پیوندش، وگرنه مسئله‌ای که سشن در زمانِ برنامه به آن بسته بود */
      /* دورِ ۲۶ (story Q3، U13/D26-6): یک مالک برای هر برنامه (a45 ST.planOwner — مرزِ پیامِ زایش، بسته بودنِ سشن، پنجرهٔ مسئلهٔ گفت‌وگویی که بعدتر ثبت شد)؛ برنامهٔ بی‌مالک
         فقط در پروندهٔ تنها مسئلهٔ همان سشن می‌آید، نه در هر مسئله (پیش‌تر: planPid ِ خالی ⇒ همهٔ مسئله‌ها) */
      if (pid && !(lk && lk.pid)) { var po26 = A.STORY && A.STORY.planOwner ? A.STORY.planOwner(se, q, q.src ? msgRef(se.id, typeof q.src === "object" ? q.src.mid || q.src.msg : q.src) : null) : planPid(se, q); if (po26 ? po26 !== pid : !!(A.STORY && A.STORY.planOwner) && !chatScope(se, pid)) return; }
      var sm = q.src ? msgRef(se.id, q.src) : null;
      /* دورِ ۲۷b (history، C52/C73؛ گزارشِ dates «📜 still lists it separately»): ⏰ ِ پیوسته به همین 📌 (r.plan) یک تعهد است — سطرِ همین برنامه، نه رویدادِ جدا */
      var al27 = attached27(se, q).map(function (r) { return "⏰ یادآور (همین برنامه): " + val(r.date) + (r.time ? "، ساعت " + fa(r.time) : "") + (r.done ? " — " + (r.doneBy && r.doneBy.kind === "replaced" ? "جایش را تاریخِ تازه گرفت" : "بسته شد") : ""); });
      add({ k: "cplan", at: (sm && sm.at) || q.at || "", title: "برنامهٔ خودت (از گفت‌وگو)", lines: [q.text].concat(q.when ? ["موعد: " + (A.DS37 && A.DS37.on() ? A.DS37.planDue(q, whenFa) : whenFa(q.when))] : []).concat(al27), from: "از گفت‌وگو", src: sm && sm.text ? sm : null,
        hist: (q.corr || []).map(function (c) { return { at: c.at, old: val(c.old) + (c.oldWhen && c.oldWhen !== q.when ? " (" + whenFa(c.oldWhen) + ")" : ""), new: val(c["new"]) + (c.oldWhen && c.oldWhen !== q.when ? " (" + whenFa(q.when) + ")" : ""), why: c.note || "" }; }) });
      if (q.done || q.state === "done" || q.state === "notdone") add({ k: "cplandone", at: q.doneAt || "", title: "برنامهٔ خودت — سرانجام", lines: [q.text], out: q.state === "notdone" || q.done === false ? "انجام نشد" : "انجام شد" });
    });
    var seen = {};
    (se.retracts || []).forEach(function (x) { if (x && x.copy) return;   // دورِ ۲۲: پاسخِ «بله/نه» رویدادِ «copyans» ِ خودش را دارد
      var key = x.at + "|" + x.mid; seen[key] = 1; var sm = msgRef(se.id, x.mid);
      if (pid && (x.changed || []).length && !(x.changed || []).some(function (c) { return !c.pid || c.pid === pid; })) return;
      /* دورِ ۲۸ (story، A28-13 s03 📜: اصلاحِ برنامهٔ مسئلهٔ اصلی زیرِ مسئلهٔ فرعیِ «اگر ۴ نقطه باشد…» هم): تغییری که مسئله‌ای ندارد (برنامه/موعدِ سشن) مالِ مسئله‌ای است که
         پیامِ اصلاح‌شده در زمانِ خودش به آن تعلق داشت (A.STORY.owns) — نه مالِ هر مسئلهٔ همان گفت‌وگو */
      if (pid && !(x.changed || []).some(function (c) { return c.pid === pid; }) && A.STORY && A.STORY.owns) { var sm28 = msgRef(se.id, x.mid); if (!own23((sm28 && sm28.at) || x.at || "")) return; }
      var hd37 = chFa24(x.frag, x.fix); if (A.DS37 && A.DS37.on() && (x.refused || !(x.changed || []).length)) hd37 = A.DS37.retHead(x.refused ? "refused" : "none", hd37, A.DS37.askPair(String(x.err || ""), String(x.frag || ""), String(x.fix || "")));   /* rebuild37 dossier37 (A35-1) */
      if (A.DS37 && A.DS37.on() && A.DS37.fixHead) hd37 = A.DS37.fixHead(hd37, x.full37 || null);   /* rebuild37 dossier37e: no bare-unit head pair */
      add({ k: "retract", at: x.at, title: "اصلاحِ پیامِ پیشین", lines: [hd37].concat(x.refused ? ["صفحه نپذیرفت: " + (x.err || "")] : x.dup && !(x.changed || []).length ? ["پیش‌تر از همین پیام اصلاح شده بود؛ چیزِ تازه‌ای عوض نشد"] : (x.changed || []).length ? uniq24(x.changed.map(function (c) { return c.label + (typeof c.old === "string" && (c.old || c.new) ? ": " + chFa24(clip(c.old, 80), clip(typeof c.new === "string" ? c.new : val(c.new), 80)) : ""); })) : ["از آن تکه رکوردی ساخته نشده بود"]),
        src: sm && sm.text ? sm : null, out: x.by === "user" ? "با ✏️ ِ خودت" : "از گفت‌وگو", rk: x.mid + "|" + x.frag + "|" + x.fix }); });
    /* دورِ ۲۱ (R4، C21-14، bank #96): اصلاح‌های گفت‌وگو همه — هم آن‌ها که چیزی را عوض کردند، هم بی‌اثر و ردشده (با همان سطرِ ساده)؛ یک بار برای هر اصلاح */
    var segot = {}; (se.retracts || []).forEach(function (x) { segot[nzk(x.mid) + "|" + nzk(x.fix)] = 1; segot["r|" + nzk(x.frag) + "|" + nzk(x.fix)] = 1; });
    (((se.coach || {}).retracts) || []).forEach(function (x) { if (!x || !x.at || seen[x.at + "|" + (x.from || x.srcId || "")]) return;
      /* دورِ ۲۲ (P3، D s30): اصلاحِ مسئلهٔ دیگرِ همان سشن در پروندهٔ این مسئله نمی‌آید — مالکِ اصلاح مسئله‌ای است که رکوردش از همان پیام عوض شد */
      if (pid) { var rp = x.src ? retPids22(x.src) : [], ow37 = "";
        /* rebuild37 dossier37 (A34-28 oA1: the meeting's «۲۵ ⇒ ۱۵» ask under the handshake 📜): a correction belongs to the problem of the message it corrects — that message's
           verified prob, else the chat key it was filed under (pkLog) as the prompt list resolves it; the time window only when neither is recorded */
        if (!rp.length && A.DS37 && A.DS37.on() && A.STORY && A.STORY.fragAt) { try { ow37 = A.DS37.ownerAt(se, A.STORY.fragAt(se, x.frag || (x.x && x.x.msg) || x.msg || "", x.at)); } catch (e37) { ow37 = ""; } }
        if (ow37) { if (ow37 !== pid) return; } else {
        if (x.src && (rp.length ? rp.indexOf(pid) < 0 : !chatScope(se, pid))) return; if (!rp.length && A.STORY && A.STORY.fragAt && !own23(A.STORY.fragAt(se, x.frag || (x.x && x.x.msg) || x.msg || "", x.at))) return; } }
      var fr = x.frag || (x.x && x.x.msg) || x.msg || "", fx = x.fix || (x.x && x.x.fix) || "", ch = x.changes || x.ch || [];
      if (segot[nzk(x.src) + "|" + nzk(fx)] && !ch.length) return; if (segot["r|" + nzk(fr) + "|" + nzk(fx)] && !ch.length) return;
      /* دورِ ۲۷b (history، B27·D11 s19 p15): سرِ رویداد همان تغییری است که صفحه اعمال کرد — «تکه/درست» ِ گزارشِ مدل («عروسی ۱۵ اسفنده» ⇐ «۱۶ هفته تا …») وقتی هیچ تغییرِ
         اعمال‌شده‌ای آن «درست» را ندارد، سر نمی‌شود؛ سرِ رویداد جفتِ نخستین تغییرِ اعمال‌شده است («۱۸ هفته» ⇐ «۱۶ هفته») */
      var hd27 = fr || fx ? chFa24(val(fr), val(fx)) : "اصلاح", CH27 = ch.map(val), pr27 = CH27.map(function (l) { return /«([^»]*)»\s*\(اصلاح شد ⇐ «([^»]*)»\)/.exec(String(l || "")); }).filter(Boolean);
      if (fx && pr27.length && !pr27.some(function (m0) { var a = nzk(m0[1]).replace(/…/g, "").trim(), b = nzk(fx).replace(/…/g, "").trim(); return a && b && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0); })) hd27 = chFa24(pr27[0][2], pr27[0][1]);
      /* دورِ ۳۲ (ask32، R32-D-12): ردِ نتیجهٔ خودش («پس جوابم غلط بود») اصلاح نیست — سرِ رویداد «اصلاح شد ⇐» نمی‌گوید */
      if (x.ask31 === "confirm" && (x.hints || []).indexOf("rej") >= 0) hd27 = "«" + val(fr) + "» — ردِ نتیجهٔ خودش";
      /* rebuild37 dossier37 (A35-1): «اصلاح شد» only for a correction that changed something; asked / refused / no-op rows say so */
      else if (A.DS37 && A.DS37.on() && !(ch.length && !x.err)) hd27 = A.DS37.retHead(x.err && x.ask31 === "confirm" ? "asked" : x.err ? "refused" : "none", hd27, A.DS37.askPair(String(x.err || ""), val(fr), val(fx)));
      /* rebuild37 dossier37e: no bare-unit head pair — the whole texts come from the session's own retract of the same message and pair (full37) */
      if (A.DS37 && A.DS37.on() && A.DS37.fixHead) { var fu37 = null; (se.retracts || []).forEach(function (y) { if (!fu37 && y && y.full37 && (y.mid === x.src || y.mid === x.mid) && nzk(y.frag) === nzk(x.frag) && nzk(y.fix) === nzk(x.fix)) fu37 = y.full37; }); hd27 = A.DS37.fixHead(hd27, fu37); }
      /* dossier37d (FILTER37 W1, D_pwD1 t6): the head already says «— چیزی عوض نشد» ⇒ the body says it no second time */
      add({ k: "retract", at: x.at, title: "اصلاحِ پیامِ پیشین", lines: [hd27].concat(x.err && x.ask31 === "confirm" && x.ans32 && x.ans32.model32 ? [val(x.ans32.line)] : x.err && x.ask31 === "confirm" ? ["پرسشِ صفحه (چیزی عوض نشد تا جوابِ تو): " + val(String(x.err).replace(/^صفحه پیش از (?:عوض کردن|ثبت) از خودش پرسید:\s*/, ""))].concat(x.ans32 ? ["پاسخِ تو: " + val(x.ans32.line)] : []) : x.err ? ["صفحه نپذیرفت: " + val(x.err)] : ch.length ? ch.map(val) : [(A.DS37 && A.DS37.on() && / — چیزی عوض نشد$/.test(String(hd27)) ? "" : "چیزی عوض نشد — ") + "از آن تکه رکوردی ساخته نشده بود"]), out: x.edit ? "با ✏️ ِ خودت" : "از گفت‌وگو", src: x.src ? msgRef(se.id, x.src) : null }); });
    /* دورِ ۲۱ (R4، C21-13/C21-14، bank #93): حدس‌های گفت‌وگو و سرانجامشان (تأیید/رد/کنار رفت) */
    /* دورِ ۲۳ (Q3، A23-32): هر رویدادِ گفت‌وگو مالِ مسئلهٔ خودش — مسئله‌ای که سشن در آن لحظه به آن بسته بود یا مسئلهٔ گفت‌وگویی که بعدتر همین مسئلهٔ زنده شد (A.STORY.owns)؛
       «تنها مسئلهٔ زندهٔ سشن» (chatScope) دیگر کافی نیست: حدسِ ۱۰۰ ِ مهمانی مالِ «پیشنهادِ کار» نبود */
    if (!pid || chatScope(se, pid)) (((se.coach || {}).guesses) || []).forEach(function (g) { if (!g || !g.text) return; if (pid && !own23(g.at || "")) return;
      var res = g.res === "confirmed" ? "تأیید شد" : g.res === "refuted" ? "رد شد" : g.resRecheck ? "سرانجامِ پیشین («" + (g.resRecheck.was === "confirmed" ? "تأیید شد" : "رد شد") + "») کنار رفت — با مقدارِ درست دوباره آزموده شود" : "هنوز آزموده نشده";
      /* دورِ ۲۵ (P7، C22-11 s24): حدسی که فقط دلیلِ همان پیامِ خودش را دارد «آزموده» نیست، ولی دلیلش کنارش می‌آید (a41 g.ground) */
      if (!g.res && !g.resRecheck && g.ground && g.ground.from) res += " — دلیلِ خودت در همان پیام: «" + clip(String(g.ground.from), 140) + "»";
      add({ k: "guess", at: g.at || "", title: "حدس (از گفت‌وگو)", lines: [g.text], out: res, hist: (g.corr || []).map(function (c) { var isRes = c.field === "res" || RAWFA[String(c.old || "").trim()] || RAWFA[String(c["new"] || "").trim()];
          return isRes ? { at: c.at, old: hv(String(c.old == null ? "" : c.old)) || "—", new: String(c["new"] || "").trim() ? hv(String(c["new"])) : "سرانجام کنار رفت — دوباره آزموده شود", why: c.note || "" } : { at: c.at, old: val(c.old), new: val(c["new"]), why: c.note || "" }; }),
        mind: g.res ? [{ row: "حدس/کالیبراسیون", sign: g.res === "confirmed" ? "+" : "−" }] : [] }); });
    /* دورِ ۲۷ (story R5، C53؛ A27-12 s05 «دو 🎯 ِ تازه در پروندهٔ مسئله نیست»): پیش‌بینی‌های گفت‌وگو در پروندهٔ مسئلهٔ خودشان — مسئلهٔ ثبت‌شده با پیش‌بینی (x.prob)، وگرنه مالکِ لحظهٔ پیام */
    /* دورِ ۳۱ (forecast، B29·D2 aB3/oB1/nB2/dB2): پیش‌بینی‌ای که پیش از ثبتِ مسئله زیرِ مسئلهٔ گفت‌وگو (x.prob.pk) نشست، پس از ثبت در 📜 ِ همان مسئلهٔ زنده است — همان پیوندِ
       «مسئلهٔ گفت‌وگو ⇐ زنده» ِ a45 (STORY.lived26)؛ پیش‌تر فقط در پروندهٔ گفت‌وگو می‌ماند */
    var lv31 = function (pk) { try { return A.STORY && A.STORY.lived26 ? A.STORY.lived26(se, pk) : ""; } catch (e) { return ""; } };
    if (pid) (((se.coach || {}).preds) || []).forEach(function (x) { if (!x || !x.text) return; var f = predFc27(x); if (f && f.prc) return; if (!(x.prob ? (x.prob.pid === pid || (x.prob.pk && lv31(x.prob.pk) === pid)) : own23(x.at || ""))) return; add(predEv27(se, x)); });
    (se.copyAsk || []).forEach(function (q) { if (pid && q.pid !== pid) return; if (q.state === "open") add({ k: "copyask", at: q.at, title: "پرسشِ صفحه: «این‌جا هم عوض شود؟»", lines: [q.label + ": " + askFa24(q.old, q.new)], out: "هنوز جواب نداده‌ای — همان «" + q.old + "» مانده" }); });
    (se.evlog || []).forEach(function (e) { if (pid && e.pid && e.pid !== pid) return; if (pid && !e.pid && A.STORY && A.STORY.owns && !own23(e.at || "", e)) return;   /* دورِ ۲۵ (P5، A25-16): خودِ رویداد هم — تکهٔ پیامِ مرزی که مالِ مسئلهٔ پیشین است (e.not25) */ add(Object.assign({}, e, { k: e.k || "act" })); });
  }

  function nzk(t) { return String(t == null ? "" : t).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/[\s\u200c]+/g, " ").trim(); }
  /* مسئله‌ای که سشن در زمانِ at به آن بسته بود (lprobLog)؛ نبودِ دفتر ⇒ lprob ِ سشن */
  function pidAt(se, at) { var L = (se && se.lprobLog) || [], o = ""; L.forEach(function (e) { if (e && e.p && String(e.at || "") <= String(at || "~")) o = e.p; }); return o || (L.length ? "" : (se && se.lprob) || ""); }
  function planPid(se, q) { if (q.pid) return q.pid; var sm = q.src ? msgRef(se.id, typeof q.src === "object" ? q.src.mid || q.src.msg : q.src) : null; return pidAt(se, (sm && sm.at) || q.at || ""); }
  /* حدس‌های گفت‌وگو در پروندهٔ یک مسئله فقط اگر سشن تنها همان مسئله را داشت (وگرنه پروندهٔ گفت‌وگو) */
  /* دورِ ۲۲ (P3، A22-20 s03، D s30/s34/s38): یک رویداد برای هر اصلاح — همان اصلاح که صفحه (L.retracts/se.retracts) و مربی (coach.retracts) هر دو نوشتند،
     یا ✏️ که دو بار ثبت شد، یک رویداد است (سطرهایش یکی می‌شوند؛ سطرِ «چیزی عوض نشد» کنارِ تغییرها نمی‌ماند) */
  function dedupRet22(ev) {
    var out = [], by = {};
    ev.forEach(function (e) { if (!e || e.k !== "retract") { out.push(e); return; }
      var k = nzk(String((e.lines || [])[0] || "")).replace(/[«»"]/g, ""), t = Date.parse(e.at || "") || 0, hit = (by[k] || []).filter(function (x) { return Math.abs((Date.parse(x.at || "") || 0) - t) <= 5 * 60e3; })[0];
      if (!hit) { (by[k] = by[k] || []).push(e); out.push(e); return; }
      /* دورِ ۲۳ (Q7، A23-24 s02): دو نویسنده همان تغییر را با دو قالب نوشته‌اند («برچسب: «پیشین» ⇐ «تازه»» و «برچسب: «تازه» (اصلاح شد ⇐ «پیشین»)») — هر برچسب یک بار */
      var labOf = function (x) { var m0 = /^(.{2,80}?):\s*«/.exec(String(x || "")); return m0 ? nzk(m0[1]) : ""; }, seenL = {};
      (hit.lines || []).slice(1).forEach(function (x) { var lb = labOf(x); if (lb) seenL[lb] = 1; });
      var nothing = /چیزی عوض نشد|رکوردی ساخته نشده|ثبت نشده بود/, L0 = (hit.lines || []).concat((e.lines || []).slice(1).filter(function (x) { var lb = labOf(x); if (!lb) return true; if (seenL[lb]) return false; seenL[lb] = 1; return true; })).filter(function (x, i, X) { return X.indexOf(x) === i; });
      if (L0.slice(1).some(function (x) { return !nothing.test(x); })) L0 = [L0[0]].concat(L0.slice(1).filter(function (x) { return !nothing.test(x); }));
      hit.lines = L0; if (!hit.src && e.src) hit.src = e.src; if (e.at && (!hit.at || e.at < hit.at)) hit.at = e.at; });
    return out;
  }
  A.dossierDedupRet = dedupRet22;
  /* دورِ ۲۷b (history، R6 «یک صدا»؛ D26-2 بانکِ R27 #232، D27-15 بانکِ R27 #168): یک جمله یک سطر در 📜.
     (۱) جمله‌ای که دفترِ «کارِ پیشین» (cprior) گامِ خودش کرد نوعِ همان گام را دارد — همان جمله دیگر «برنامهٔ خودت»، «طرح» یا «حدس · آزموده نشده» نمی‌شود (رکوردها دست نمی‌خورند؛ فقط نمایشِ دوباره نمی‌آید).
     (۲) «برنامهٔ خودت» (a41، با موعد و سرانجام) و «طرح» (داستانِ a45) ِ همان جمله یک سطرند: «طرح» می‌ماند (🧭 گام‌هایش را می‌خواند) و موعد/⏰/تاریخچهٔ «برنامهٔ خودت» زیرش می‌آید.
     (۳) حدسِ فرم و حدسِ گفت‌وگو با همان متن یک سطرند (آن‌که سرانجام یا منبع دارد). همسانی = متنِ نرمال‌شدهٔ یکی دیگری را (از ۱۲ نویسه به بالا) در بر دارد — هرگز واژهٔ مشترک. */
  function dedup27(ev) {
    var nq = function (t) { return nzk(String(t || "").replace(/…\s*$/, "")).replace(/[«»"]/g, "").replace(/[.،؛:!؟?]+\s*$/, "").trim(); };
    var same = function (a, b) { a = nq(a); b = nq(b); if (a.length < 12 || b.length < 12) return a === b && !!a; return a === b || a.indexOf(b) >= 0 || b.indexOf(a) >= 0; };
    var Q = []; ev.forEach(function (e) { if (e && e.k === "cprior") (e.lines || []).forEach(function (l) { var m = /^(?:گامِ\s*\S+|گیر \(گامِ\s*\S+\))\s*·[^«]*«(.+?)»/.exec(String(l)); if (m) Q.push(m[1]); }); });
    var drop = {};
    ev.forEach(function (e, i) { if (!e || !/^(?:cplan|cplan23|guess)$/.test(e.k) || e.withdrawn) return; var t = (e.lines || [])[0]; if (Q.some(function (q) { return same(q, t); })) drop[i] = 1; });
    /* «طرح» (با گام‌هایش — همان که 🧭 گام‌به‌گام می‌خواند) می‌ماند؛ موعد/⏰/تاریخچهٔ «برنامهٔ خودت» ِ همان جمله زیرش می‌آید */
    ev.forEach(function (e, i) { if (!e || drop[i] || e.k !== "cplan") return; var t = (e.lines || [])[0];
      var host = ev.filter(function (x, j) { return x && !drop[j] && x.k === "cplan23" && same((x.lines || [])[0], t); })[0];
      if (host) { (e.lines || []).slice(1).forEach(function (l) { if ((host.lines || []).indexOf(l) < 0) host.lines.push(l); }); if (!host.src && e.src) host.src = e.src; if ((e.hist || []).length) host.hist = (host.hist || []).concat(e.hist); drop[i] = 1; } });
    var gs = []; ev.forEach(function (e, i) { if (!e || drop[i] || e.k !== "guess") return; var t = (e.lines || [])[0], o = gs.filter(function (j) { return same((ev[j].lines || [])[0], t); })[0];
      if (o == null) { gs.push(i); return; } var a = ev[o], keepE = (e.out && !/هنوز آزموده نشده/.test(e.out)) && !(a.out && !/هنوز آزموده نشده/.test(a.out)); if (keepE) { drop[o] = 1; gs[gs.indexOf(o)] = i; if (!e.src && a.src) e.src = a.src; } else { drop[i] = 1; if (!a.src && e.src) a.src = e.src; } });
    /* (۴) A27-14 (s07، بانکِ R27 #231): یک ✏️ یک رویداد — ✏️ ِ «۹ ⇐ ۸، ۱۶ ⇐ ۱۵» را صفحه یک بار برای کلِ تکه و یک بار برای هر جفت نوشت (سه «اصلاحِ پیامِ پیشین»).
       رویدادهای اصلاحِ همان پیام (src.mid)، با همان راه (out) و در همان پنج دقیقه یکی می‌شوند: سطرِ نخست سطرِ پهن‌ترین تکه است، سطرِ نخستِ تکه‌ای که در آن هست تکرار نمی‌شود،
       و هر برچسب یک بار. پیکان‌های پیشنهادِ «کهنه» («(۵ ⇒ ۴، …)») به قراردادِ همین پرونده («تازه ⇐ پیشین») برگردانده می‌شوند — یک قرارداد در هر سطر. */
    var R = ev.map(function (e, i) { return drop[i] ? null : e; }), labOf = function (x) { var m0 = /^(.{2,80}?):\s*«/.exec(String(x || "")); return m0 ? nzk(m0[1]) : ""; };
    var core = function (l) { var m0 = /^«([^»]*)»\s*\(اصلاح شد ⇐ «([^»]*)»\)\s*$/.exec(String(l || "")); return m0 ? [nzk(m0[1]), nzk(m0[2])] : null; };
    R.forEach(function (e, i) { if (!e || e.k !== "retract" || !(e.src && e.src.mid)) return;
      for (var j = 0; j < i; j++) { var o = R[j]; if (!o || o.k !== "retract" || !(o.src && o.src.mid === e.src.mid) || (o.out || "") !== (e.out || "") || Math.abs((Date.parse(o.at || "") || 0) - (Date.parse(e.at || "") || 0)) > 5 * 60e3) continue;
        var a = core((o.lines || [])[0]), c = core((e.lines || [])[0]), wide = function (x, y) { return x && y && x[0].indexOf(y[0]) >= 0 && x[1].indexOf(y[1]) >= 0; };
        var head = wide(c, a) && !wide(a, c) ? e.lines[0] : o.lines[0], other = head === o.lines[0] ? (e.lines || [])[0] : (o.lines || [])[0], seen = {};
        var L = [head].concat(wide(core(head), core(other)) ? [] : [other]).concat((o.lines || []).slice(1)).concat((e.lines || []).slice(1)).filter(function (x, k, X) { if (X.indexOf(x) !== k) return false; var lb = labOf(x); if (!lb || k === 0) return true; var key = lb + "|" + (core(String(x).replace(/^[^:]*:\s*/, "")) || [""])[0]; if (seen[key]) return false; seen[key] = 1; return true; });
        o.lines = L; if (e.at && (!o.at || e.at < o.at)) o.at = e.at; R[i] = null; drop[i] = 1; break; } });
    /* دورِ ۳۱ (bind، C205؛ A31-24 s02: «(۵ میلیون و ۷۰۰ ⇒ ۶ میلیون)» ⇒ «(۵ میلیون و ۶ ⇐ ۷۰۰ میلیون)»): پیشنهادِ کمیتِ مرکب («N میلیون و M»، «a و b cم ≈ x») یک کمیت است —
       درونِ پرانتزِ پیشنهادها هر بندِ «پیشین ⇒ تازه» (جدا با «، ») کامل جابه‌جا می‌شود؛ بیرونِ پرانتز همان خوانشِ پیشینِ عدد ⇒ عدد */
    var arrow27 = function (l) { var X = String(l).replace(/\(([^()]*⇒[^()]*)\)/g, function (m0, inner) { return "(" + inner.split("، ").map(function (it) { var q = it.split(" ⇒ "); return q.length === 2 && /[0-9۰-۹]/.test(q[0]) && /[0-9۰-۹]/.test(q[1]) ? q[1] + " ⇐ " + q[0] : it; }).join("، ") + ")"; });
      return X.replace(/([0-9۰-۹][0-9۰-۹.٫\/]*)\s*⇒\s*([0-9۰-۹][0-9۰-۹.٫\/]*)/g, "$2 ⇐ $1"); };
    ev.forEach(function (e, i) { if (e && !drop[i] && e.k === "retract") e.lines = (e.lines || []).map(arrow27); });
    return ev.filter(function (e, i) { return !drop[i]; });
  }
  A.dossierDedup27 = dedup27;
  /* ---------- دورِ ۲۷b (history، C78؛ مالک بانکِ ۴۲؛ بانکِ R27 #234/#235/#250): «این سطر مالِ مسئلهٔ دیگری است» ----------
     A.dossierMove27(pid, evId, toPid): سطرِ گفت‌وگوییِ 📜 ِ مسئلهٔ pid (دفترِ رویدادِ L.evlog) با رکوردِ داستانی‌اش (a45 ST.moveItem27) به مسئلهٔ toPid می‌رود.
     هیچ چیز پاک نمی‌شود: سطرِ اصلی در pid می‌ماند با «جابه‌جا شد ⇒ «…»» (تاریخچه)، رونوشت در toPid با «از «…» جابه‌جا شد» و دکمهٔ برگرداندن.
     A.dossierUnmove27(toPid, copyId): برمی‌گرداند — هر دو جابه‌جایی در تاریخچهٔ هر دو سطر می‌مانند. فقط سطرهای گفت‌وگو (داده/نتیجه/گام/طرح/… ِ a45) — 🎯 و دفترِ «کارِ پیشین» نه (هنوز). */
  var MV27 = { cwhole: 1, cunk: 1, ccond: 1, cdata: 1, cplan23: 1, cstep: 1, cres: 1, cother: 1, clb: 1, ctried: 1, ccalc: 1 };
  function titleOf27(pid) { var r = A.liveRec ? A.liveRec(pid) : null; return r && r.p ? r.p.title : pid; }
  function evArr27(pid) { var pg = S.get("eprog_" + pid); if (!pg) return null; var so = pg.solve = pg.solve || {}, L = so.live = so.live || {}; return { L: (L.evlog = L.evlog || []), put: function () { S.put(pg); } }; }
  A.dossierMove27 = function (pid, evId, toPid) {
    if (!pid || !toPid || pid === toPid || !evArr27(toPid)) return null; var a0 = evArr27(pid); if (!a0) return null;
    var e0 = a0.L.filter(function (x) { return x && x.id === evId; })[0]; if (!e0 || e0.moved || !MV27[e0.k]) return null;
    var at = A.nowISO(), mi = A.STORY && A.STORY.moveItem27 ? A.STORY.moveItem27(evId, toPid) : null;
    var a = evArr27(pid), b = evArr27(toPid), e = a.L.filter(function (x) { return x && x.id === evId; })[0], cid = (mi && mi.id) || (evId + "_mv" + ((e.mvHist || []).length + 1));
    var cp = Object.assign({}, e, { id: cid, pid: toPid, mvFrom: { pid: pid, at: at, id: evId }, mvHist: (e.mvHist || []).slice() }); delete cp.undone; delete cp.moved;
    var j = b.L.map(function (x) { return x && x.id; }).indexOf(cid); if (j >= 0) b.L[j] = cp; else b.L.push(cp); b.put();
    e.moved = { to: toPid, at: at, copy: cid }; (e.mvHist = e.mvHist || []).push({ to: toPid, at: at }); a.put();
    return { id: cid };
  };
  A.dossierUnmove27 = function (toPid, copyId) {
    var b = evArr27(toPid); if (!b) return null; var cp = b.L.filter(function (x) { return x && x.id === copyId; })[0]; if (!cp || !cp.mvFrom || cp.undone) return null;
    var a = evArr27(cp.mvFrom.pid); if (!a) return null; var e = a.L.filter(function (x) { return x && x.id === cp.mvFrom.id; })[0]; var at = A.nowISO();   // دورِ ۲۸ (C95، C28-23): ساعتِ صفحه، نه ساعتِ واقعی
    try { if (A.STORY && A.STORY.moveItem27) A.STORY.moveItem27(copyId, toPid, true); } catch (x0) { }
    cp.undone = { at: at }; (cp.mvHist = cp.mvHist || []).push({ to: toPid, at: cp.mvFrom.at }, { back: cp.mvFrom.pid, at: at }); b.put();
    if (e) { (e.mvHist = e.mvHist || []).push({ back: cp.mvFrom.pid, at: at }); delete e.moved; a.put(); }
    return { id: e ? e.id : "" };
  };
  /* دورِ ۲۸ (C95، D28-18 tD1 / C28-23 s24 «اصلاح شد ⇐ «—» → «جابه‌جا شد ⇒ …»»): جابه‌جایی اصلاح نیست — سطرِ تاریخچه برچسبِ خودش را دارد (x.lab) */
  /* دورِ ۳۰ (C30-6، #294 — یک قراردادِ پیکان): جابه‌جایی «از «…» به «…»» / «جابه‌جا شد به «…»» بی پیکان نوشته می‌شود؛ تنها پیکانِ تاریخچه همان «تازه» (اصلاح شد ⇐ «پیشین») است. */
  function mvHistFa27(H) { return (H || []).map(function (x) { return { at: x.at, lab: x.back ? "برگشت به «" + titleOf27(x.back) + "»" : "جابه‌جا شد به «" + titleOf27(x.to) + "»", old: "", new: "", why: "" }; }); }
  function mvView27(pid, e, r) {
    var H = mvHist27(e);
    if (e.moved) return Object.assign(e, { withdrawn: true, wdLab: "جابه‌جا شد", out: "جابه‌جا شد به «" + titleOf27(e.moved.to) + "» (به گفتهٔ خودت؛ سطر این‌جا در تاریخچه می‌ماند)", hist: H, btns: [] });
    if (e.undone) return Object.assign(e, { withdrawn: true, wdLab: "برگشت", out: "برگشت به «" + titleOf27(e.mvFrom.pid) + "» (جابه‌جایی پس گرفته شد)", hist: H, btns: [] });
    if (e.mvFrom) return Object.assign(e, { out: (e.out ? e.out + " · " : "") + "از «" + titleOf27(e.mvFrom.pid) + "» جابه‌جا شد (به گفتهٔ خودت)", hist: H,
      btns: [{ label: "↩ برگرداندنِ این سطر به «" + clip(titleOf27(e.mvFrom.pid), 40) + "»", cls: "lp-dunmv", go: function () { A.dossierUnmove27(pid, e.id); A.go("dossier", pid); } }] });
    if (!MV27[e.k]) return e;
    var others = []; try { sessionsOf(pid, r).forEach(function (se) { [se.lprob].concat((se.lprobLog || []).map(function (x) { return x && x.p; })).forEach(function (p0) { if (p0 && p0 !== pid && others.indexOf(p0) < 0 && A.liveRec && A.liveRec(p0)) others.push(p0); }); }); } catch (x0) { }
    if (H.length) e.hist = (e.hist || []).concat(H);
    /* دورِ ۲۸ (C95): دکمه‌های «↪» را یک لایه برای هر سطرِ 📜 می‌سازد (mvApply28)؛ سطرِ L.evlog همان مسیرِ رکورددارِ A.dossierMove27 را می‌گیرد (e.mvEv27) */
    e.mvEv27 = 1;
    return e;
  }
  function mvHist27(e) { return mvHistFa27(e.mvHist); }
  /* کدام مسئله‌ها اصلاحی از این پیام را در دفترِ خودشان (L.retracts) دارند */
  function retPids22(mid) { var o = []; S.all("eprog", function (pg) { var L = pg && pg.solve && pg.solve.live; return !!(L && (L.retracts || []).some(function (x) { return x && x.mid === mid; })); }).forEach(function (pg) { o.push(String(pg.id).replace(/^eprog_/, "")); }); return o; }
  function chatScope(se, pid) { var ps = {}; if (se.lprob) ps[se.lprob] = 1; (se.lprobLog || []).forEach(function (e) { if (e && e.p) ps[e.p] = 1; }); var k = Object.keys(ps); return k.length === 1 && k[0] === pid; }
  /* ---------- مدلِ پرونده (یک منبع برای صفحه و برون‌بُرد) ---------- */
  A.dossier = function (pid) {
    var pk0 = /^(achat_[^|]+)\|(.+)$/.exec(String(pid || ""));   /* دورِ ۲۳ (Q7): «sid|pk» = پروندهٔ یک مسئلهٔ گفت‌وگو */
    if (pk0) return A.dossierSess(pk0[1], pk0[2]);
    var se0 = pid && S.get(pid); if (se0 && se0.type === "achat") return A.dossierSess(pid);
    var r = A.liveRec ? A.liveRec(pid) : null; if (!r) { var r0 = S.get("eprob_" + pid); r = r0 && r0.p ? r0 : null; } if (!r) return null;
    var so = prog(pid), L = liveOf(so), u1 = so.u && so.u[1], g = so.g && so.g[1], b = so.b && so.b[1], ev = [], MA = mindActs(pid);
    /* دورِ ۲۳ (Q3، A23-35): مرحله از همان یک منبع، با گامی که در گفت‌وگو سنجیده جلو رفت (A.liveStoryPhase ِ a45 — فرم عقب‌تر بماند هم) */
    var ph = ""; try { ph = A.liveStoryPhase ? A.liveStoryPhase(pid) : A.livePhase ? A.livePhase(pid) : ""; } catch (e) { }
    var add = function (o) { if (!o.at) o.at = ""; o.i = ev.length; ev.push(o); return o; };
    var born = r.created || (so.u && so.u[1] && so.u[1].at) || "";
    var sS = srcOf(pid, r.p); add({ k: "stmt", at: (sS && sS.at) || born, title: "صورتِ مسئله", lines: [r.p.statement], hist: histOf(r, "statement"), src: sS });
    var uPrev = "";
    (L.uHist || []).forEach(function (x) { var sig = JSON.stringify(uLines(x)); if (sig === uPrev) return; uPrev = sig; add({ k: "uold", at: x.at, title: "فرمِ فهم — نسخهٔ پیشین", lines: uLines(x), old: true }); });
    if (u1 && u1.done) { var sU = srcOf(pid, u1); add({ k: "u", at: u1.at, title: "فرمِ فهم (همان‌طور که پر شد)", lines: uLines(u1), hist: histOf(u1), src: sU, from: u1.from === "chat" ? "از گفت‌وگو" : "" }); }
    else if (L.uDraft) add({ k: "udraft", at: "", title: "فرمِ فهم — پیش‌نویسِ ثبت‌نشده", lines: uLines(L.uDraft), hist: histOf(L.uDraft), src: srcOf(pid, L.uDraft) });
    (L.restates || []).forEach(function (x) { add({ k: "restate", at: x.at, title: "بیانِ تازهٔ مسئله", lines: [val(x.why)] }); });
    (L.guessHist || []).forEach(function (x) { add({ k: "gold", at: x.at, title: "حدسِ پیشین", lines: [x.guess], out: x.refutedAt ? "رد شد" : "", mind: x.refutedAt ? [{ row: "حدس/کالیبراسیون", sign: "−" }] : [], old: true }); });
    if (g && (g.guess || g.withdrawn || (g.fixHist || []).length)) {
      /* دورِ ۲۰ (C20-10): «رد شد» فقط اگر نتیجهٔ گامی **همین** حدس را رد کرد (out.guess.g)، نه حدسِ پیشینِ همان خانه */
      var gt = String(g.guess || "").trim(), mineG = function (st) { var og = st.out && st.out.guess; return og && (!og.g || String(og.g).trim() === gt) && (!g.at || !st.out.at || String(st.out.at) >= String(g.at)); };
      var refuted = g.hit === "نادرست بود" || L.steps.some(function (st) { return mineG(st) && st.out.guess.rel === "refute"; }), conf = L.steps.some(function (st) { return mineG(st) && st.out.guess.rel === "confirm"; });
      var gout = g.withdrawn ? "پس گرفته شد" : g.outSup && !g.hit && !refuted && !conf ? "سرانجامِ پیشین کنار رفت (" + (g.outSup.why || "داده‌ای عوض شد") + ") — با مقدارِ درست دوباره آزموده شود" : g.hit ? "داوریِ خودت: " + g.hit : refuted ? "رد شد" : conf ? "پیامدی تأیید شد" : "هنوز آزموده نشده";
      var sG = srcOf(pid, g);
      add({ k: "guess", at: (sG && sG.at) || g.at, title: "حدس", lines: [g.guess || (g.withdrawn ? g.withdrawn.old : "")].concat(g.conf ? ["اطمینان: " + fa(g.conf) + "٪"] : []).concat(g.test ? ["آزمون: " + g.test] : []), out: gout, hist: histOf(g), src: sG,
        from: /^chat/.test(String(g.from || "")) || g.chatFrom ? "از گفت‌وگو" : "", withdrawn: !!g.withdrawn,
        mind: g.withdrawn ? [{ row: "حدس/کالیبراسیون", sign: "", withdrawn: true }] : g.hit || refuted ? [{ row: "حدس/کالیبراسیون", sign: g.hit === "درست بود" ? "+" : refuted || g.hit === "نادرست بود" ? "−" : "±" }] : [] });
    }
    (L.planHist || []).forEach(function (x) { add({ k: "planold", at: x.at, title: "طرح — نسخهٔ پیشین", lines: [x.t, x.t2].filter(Boolean), old: true }); });
    if (L.plan && L.plan.at) { var sP = srcOf(pid, L.plan); add({ k: "plan", at: (sP && sP.at) || L.plan.at0 || L.plan.at, title: "طرح", lines: [L.plan.t, L.plan.t2].filter(Boolean).concat(L.plan.due ? ["موعد: " + A.fdate(L.plan.due)] : []), hist: histOf(L.plan), src: sP }); }
    L.steps.forEach(function (st, i) {
      add({ k: "step", at: st.at, title: "گامِ " + fa(i + 1) + " (طرح‌ریزی)", lines: [st.text].concat(st.pred ? ["پیش‌بینی: " + st.pred + (st.conf ? " (" + fa(st.conf) + "٪)" : "")] : []).concat(st.due ? ["موعد: " + A.fdate(st.due)] : []).concat(st.proof ? ["برهان: " + st.proof] : []),
        hist: histOf(st, "due").concat(histOf(st, "text")), src: null, sid: st.id });
      var o = st.out, H = histOf(st, "out").concat(histOf(st, "what")), wSign = function (w) { return w.done === "yes" && w.prog !== "نه" ? "+" : "−"; };
      (st.fixHist || []).filter(function (x) { return x.field === "out" && x.old; }).forEach(function (x) {
        var w = x.old; add({ k: "stepold", at: w.at || x.at, title: "گامِ " + fa(i + 1) + " — نتیجهٔ پس‌گرفته", lines: [(DONE_FA[w.done] || w.done || "") + (w.what ? " — " + w.what : "")], out: "پس گرفته شد (" + (x.why || "اصلاح شد") + ")", old: true, withdrawn: true,
          mind: [{ row: "اجرا", sign: wSign(w), withdrawn: true }], sid: st.id }); });
      /* دورِ ۲۰ (D·15): نشانه همان کارنامه است (act ِ lstep) — نه قاعدهٔ جدای «با پیش‌بینی خواند» */
      var ma = MA["lstep:" + pid + ":" + st.id];
      if (o) add({ k: "out", at: o.at, title: "گامِ " + fa(i + 1) + " — نتیجه", lines: [(o.unk ? "نامعلوم" : DONE_FA[o.done] || o.done || "") + (o.match ? " · " + (MATCH_FA[o.match] || o.match) : "") + (o.what ? " — " + o.what : "")].concat(o.chatPrev ? ["گزارشِ گفت‌وگو پیش از اصلاحِ خودت در فرم: " + (DONE_FA[o.chatPrev.done] || o.chatPrev.done) + (o.chatPrev.what ? " — " + o.chatPrev.what : "")] : []),
        out: st.closed ? "بسته" : o.pending ? "هنوز در فرم تأیید نشده" : "", from: o.from === "chat" ? "از گفت‌وگو" : "", hist: H, src: srcOf(pid, st), sid: st.id,
        mind: ma ? [{ row: ma.row, sign: ma.sign }] : [] });
    });
    L.claims.forEach(function (c) { add({ k: "claim", at: c.at, title: "ادعای درونِ مسئله", lines: [val(c.t)], out: c.caseId ? "پرونده در کارخانه" : "" }); });
    L.aux.forEach(function (x) { add({ k: "aux", at: x.at, title: "مسئلهٔ کمکی", lines: [val(x.t), x.bridge ? "پل: " + val(x.bridge) : ""].filter(Boolean) }); });
    if (L.chat && L.chat.solution) { var sA = srcOf(pid, L.chat); add({ k: "ans", at: (sA && sA.at) || L.chat.at, title: "جوابی که در گفت‌وگو گفتی", lines: [L.chat.solution], hist: histOf(L.chat), src: sA, from: "از گفت‌وگو" }); }
    if (b && (b.verdict || (b.verdictHist || []).length || b.chkSup)) {
      /* دورِ ۲۰ (RO6، D·6/B·D7): «وارسی نشد» هرگز بی‌توضیح کنارِ «نتیجه سالم ماند» — گزارشِ گفت‌وگو جدا و پیوندِ «اصلاح شد ⇐» */
      var sup = b.superseded || b.chkSup, vl = [verdFa(b.verdict)];
      /* دورِ ۳۰ (story، C186 — D26-28 s33 «✅ رد شد — … ردِ تو وارسی شد» کنارِ «… — از پیام‌های خودت سنجیده نشد»): حکمی که خودِ صفحه از کارِ او داد (رد شد، ناممکن، درست در دامنه)
         وارسیِ پیام‌های اوست؛ «سنجیده نشد» فقط برای «شاید»/«وارسی نشد». */
      if (b.chkRes) vl.push(/^(?:verified|proved|disproved|refuted|impossible|range)$/.test(String(b.verdict || "")) ? "نتیجهٔ وارسی: " + b.chkRes : "گزارشِ گفت‌وگو: «" + b.chkRes + "» — " + (sup ? "حکمِ «وارسی شد» کنار رفت چون " + (sup.why || sup.note || "پیامی که بر آن بود اصلاح شد") : "از پیام‌های خودت سنجیده نشد"));
      add({ k: "verdict", at: (sup && sup.at) || b.at, title: "حکمِ وارسی", lines: vl.concat((b.chkMsgs || []).map(function (t) { return "پیامِ وارسی: «" + t + "»"; })),
        hist: (b.verdictHist || []).map(function (x) { return { at: x.at, old: verdFa(x.verdict), new: verdFa(b.verdict), why: "اصلاح شد ⇐ " + (x.why || "") }; }).concat(b.chkSup && !b.superseded ? [{ at: b.chkSup.at, old: verdFa(b.chkSup.verdictPrev), new: verdFa(b.verdict), why: b.chkSup.note || "" }] : []), out: sup ? "حکمِ پیشین کنار رفت" : "" });
    }
    /* دورِ ۳۱ (stage، C209 — B26·D31 oB1 p27: «حل شد» ِ بیداری پس از اصلاحِ «۵ روز از ۷» ⇐ ۴ بی‌نشان ماند، با آنکه حکمِ وارسی درست کنار رفت): «حل شد» فقط پس از نتیجهٔ
       وارسی‌شده — حکمی که اصلاحِ خودش کنار زد و هنوز وارسیِ تازه نگرفته، کنارِ همان «حل شد» گفته می‌شود (بی بازکردنِ خودکار؛ بستن کارِ خودِ اوست) */
    var sup31 = L.state === "solved" && b && b.chkSup && b.verdict !== "verified" && b.verdict !== "proved" ? b.chkSup : null;
    if (L.state === "solved" || L.state === "abandoned") add({ k: "state", at: L.stateAt, title: L.state === "solved" ? "حل شد" : "آگاهانه کنار گذاشته شد", lines: sup31 ? ["حکمِ وارسی پس از اصلاحِ خودت کنار رفت — نتیجه با مقدارِ درست دوباره وارسی شود"] : [], out: sup31 ? "وارسی‌نشده پس از اصلاح" : "" });
    /* دورِ ۲۱ (R3d): «حل شد»ی که داده‌اش عوض شد کنار رفت و اجرا دوباره باز شد — همان رکورد، با دلیل */
    (L.stateHist || []).forEach(function (x) { if (x.state !== "solved") return; add({ k: "state", at: x.was || x.at, title: "حل شد", lines: [], out: "کنار رفت: " + (x.why || "") + " — اجرا دوباره باز شد", withdrawn: true }); });
    /* دورِ ۲۱ (R4، B·D5 s12/s18، bank #95): مسئله‌ای که در گفت‌وگو بسته شد کارِ گفت‌وگویش را نگه می‌دارد — پیام‌های کارِ خودش تا بستن (هر کدام با منبعِ خودش) */
    if (L.chat && L.chat.sess) { var seC = S.get(L.chat.sess), usedM = {}; ev.forEach(function (e) { if (e.src && e.src.mid) usedM[e.src.mid] = 1; });
      /* دورِ ۳۰ (story F11، B27·D7 aB2: مسئلهٔ ۲ «1+3+5+…+99» همهٔ پیام‌های مسئلهٔ ۱ ِ ۳ آبان را «کارِ تو در گفت‌وگو» داشت): هر پیامِ او تا بستن برداشته می‌شد، از هر مسئلهٔ همان
         گفت‌وگو. حالا فقط پیامی که مالِ همین مسئله است (A.STORY.owns: پنجرهٔ chatImp یا بستگیِ سشن در آن لحظه). هم‌شکلِ منفی: مسئلهٔ تکِ گفت‌وگو همهٔ پیام‌هایش را دارد. */
      /* پنجرهٔ واردشده از گفت‌وگو (chatImp) از «cut» آغاز می‌شود — پیامِ آغازی که همین مسئله از آن زاده شد (tB1) مالِ همین مسئله است، هرچند owns آن را بیرونِ [from, to] می‌بیند. */
      var I30 = (L.chatImp && L.chatImp.sess === seC.id) ? L.chatImp : null;
      /* دورِ ۳۶ (bind36، A34-28 oA1: «جلسه» سطرهای تصمیمِ شغلی را «کارِ تو در گفت‌وگو» داشت): پیامی که گزارشِ وارسی‌شدهٔ prob دارد فقط زیرِ همان مسئله — پنجرهٔ «cut» برایش نیست */
      var own30 = function (m) { try { var a = String(m.at || ""); if (!(A.STORY && A.STORY.owns) || A.STORY.owns(seC, pid, a)) return true; if (A.STORY.probAt36 && A.STORY.probAt36(seC, a)) return false; return !!(I30 && I30.cut && a >= String(I30.cut) && a <= String(I30.to || "~")); } catch (e) { return true; } };
      if (seC) (seC.msgs || []).filter(function (m) { return m && m.role === "user" && !sysTurn(m.text) && String(m.at || "") <= String(L.chat.at || L.stateAt || "~") && own30(m); }).forEach(function (m) { var mid0 = A.liveMsgId ? A.liveMsgId(m) : ""; if (usedM[mid0]) return;
        /* دورِ ۳۱ (file، B28·D16 — B s14 post 📜): سطرِ «کارِ تو در گفت‌وگو» که حساب دارد نشانِ صفحه را کنارِ خودش ندارد، هرچند مربی همان نوبت ✓/✗ را دیده بود — همان یک
           داور (ST.markOf27 / a46، C139) روی متنِ همان پیام؛ پیامِ بی‌حساب نشانی نمی‌گیرد. */
        var mk31 = ""; try { mk31 = A.STORY && A.STORY.markOf27 ? A.STORY.markOf27({ k: "calc", t: String(m.text || "") }, m) : ""; } catch (e31) { mk31 = ""; }
        if (!/[✓✗]/.test(mk31)) mk31 = "";   // فقط حکمِ صفحه (✓/✗)؛ «— نسنجیده» ِ تنها روی پیامِ پیش‌بینی یا گزارش («۷۰ درصد مطمئنم …») سطرِ تازه نمی‌سازد
        add({ k: "chatwork", at: m.at || "", title: "کارِ تو در گفت‌وگو", lines: [clip(m.text, 400)].concat(mk31 ? [mk31] : []), src: { sess: seC.id, mid: mid0, text: m.text, at: m.at || "", title: seC.title || "" } }); }); }
    if (b && b.done) add({ k: "back", at: b.at, title: "بازنگری", lines: [b.glance ? "در یک نگاه: " + val(b.glance) : "", b.use ? "درس: " + val(b.use) : "", b.chkHow ? "وارسی: " + val(b.chkHow) : "", b.bestQ ? "پرسشی که بیشتر کمک کرد: " + val(b.bestQ) : "", b.taste ? "این نوع مسئله برایت: " + val(b.taste) : ""].filter(Boolean), from: b.from === "chat" ? "از گفت‌وگو" : "", hist: histOf(b, "use"), src: b.src && b.src.use ? srcOf(pid, { src: b.src.use }) : null });
    /* دورِ ۲۱ (R9، D·s31، bank #184/#187): مسئله‌های تازه‌ای که در بازنگری ساختی — هر کدام با «باز کن» (فقط به انتخابِ خودت) */
    if (b && (b.newProbs || []).length) add({ k: "newprobs", at: b.newProbs[0].at || b.at || "", title: "مسئله‌های تازه‌ای که در بازنگری ساختی", lines: b.newProbs.map(function (x) { return "«" + x.t + "»" + (x.pid ? " — مسئلهٔ زنده شد" : ""); }), from: "از گفت‌وگو",
      btns: b.newProbs.filter(function (x) { return !x.pid; }).map(function (x) { return { label: "🔭 باز کن: «" + clip(x.title || x.t, 40) + "»", go: function () { var np = A.livePromoteNew ? A.livePromoteNew(pid, x.id) : ""; if (np) A.go("lprob", np); } }; }) });
    (L.retracts || []).forEach(function (x) { add({ k: "retract", at: x.at, title: "اصلاحِ پیامِ پیشین", lines: [chFa24(x.frag, x.fix)].concat(x.corr ? ["با پیامِ: «" + x.corr + "»"] : []).concat((x.changed || []).length ? uniq24(x.changed.map(function (c) { return c.label + (c.old || c.new ? ": " + chFa24(clip(typeof c.old === "string" ? c.old : val(c.old), 80), clip(typeof c.new === "string" ? c.new : val(c.new), 80)) : ""); })) : ["چیزی از آن پیام ثبت نشده بود"]),
      src: x.sess ? msgRef(x.sess, x.mid) : null, out: x.by === "user" ? "با ✏️ ِ خودت" : "از گفت‌وگو", rk: x.mid + "|" + x.frag + "|" + x.fix }); });
    /* دورِ ۳۱ (F17، C31-34 C pwC1 p33–p34 «آره، همون ۱۵۰ درسته» / «آره، همون ۶۰ میلیون درسته»): پذیرفتنِ پیشنهادِ صفحه در «🕰 کهنه پس از اصلاح» (L.stale24 و تاریخچه‌اش،
       نشانِ acc ِ a38 accept28) در 📜 سطری نداشت، با این‌که سطرِ گفت‌وگو «پذیرفته ثبت شد» می‌گفت. حالا هر پذیرش یک رویداد است — همان پیام، همان پایه، نوشتهٔ خودش دست‌نخورده.
       فقط خواندن: هیچ نشانی عوض نمی‌شود. */
    (function () { var fq31 = function (v, it) { try { return it && it.mag && A.liveFmtQ30 ? A.liveFmtQ30(v, it.mag, it.dec30) : fa(v); } catch (e) { return fa(v); } }, G31 = {};
      (L.stale24 || []).concat(L.stale24h || []).forEach(function (e) { (e && e.items || []).forEach(function (it) { if (!it || !it.acc || it.re == null) return; var k = String(it.acc.at || "") + "|" + String(it.acc.mid || "");
        var g = G31[k] = G31[k] || { at: it.acc.at, mid: it.acc.mid, base: it.acc.base || (e.from && e.from.n) || "", old: (e.from && e.from.o) || "", L: [] };
        var l = "«" + fq31(it.v, it) + " ⇒ " + fq31(it.re, it) + "»" + (it.lab ? " (" + it.lab + ")" : ""); if (g.L.indexOf(l) < 0) g.L.push(l); }); });
      Object.keys(G31).forEach(function (k) { var g = G31[k]; add({ k: "accept", at: g.at, title: "پیشنهادِ صفحه را پذیرفتی", lines: g.L.concat([g.base ? "با «" + g.base + "»" + (g.old ? " به‌جای «" + g.old + "»" : "") + " — نوشتهٔ خودت همان ماند" : "نوشتهٔ خودت همان ماند"]), out: "از گفت‌وگو" }); }); })();
    (L.copyLog || []).forEach(function (x) { add({ k: "copyans", at: x.at, title: "«این‌جا هم عوض شود؟» — پاسخِ تو", lines: [x.label + ": " + askFa24(x.old, x.new)], out: x.yes ? "عوض شد (به تأییدِ خودت)" : "در صفحه نگه داشته شد («" + x.old + "»)" }); });
    var incs = (L.incubLog || []).slice(); if (L.incub && L.incub.at && !incs.some(function (x) { return x.at === L.incub.at; })) incs.push(L.incub);
    incs.forEach(function (x) { add({ k: "incub", at: x.at, title: "کنار گذاشته تا فردا (مکث)", lines: [x.back ? "بازگشت: " + val(x.back) : "هنوز برنگشته‌ای"] }); if (x.back && x.back.at) add({ k: "incubback", at: x.back.at, title: "بازگشت پس از مکث", lines: [val(x.back.t) || "—"] }); });
    (L.checkins || []).forEach(function (x) { add({ k: "checkin", at: x.at, title: "میانهٔ راه: چه آموختی؟", lines: [x.prob ? "دربارهٔ مسئله: " + val(x.prob) : "", x.self ? "دربارهٔ خودت: " + val(x.self) : "", x.want ? "هنوز همان را می‌خواهی؟ " + (WANT_FA[x.want] || val(x.want)) : ""].filter(Boolean) }); });
    if (r.woke) add({ k: "woke", at: r.woke, title: "برگشتی سراغِ مسئلهٔ خفته", lines: [r.dormant ? "موعدِ برگشت: " + A.fdate(r.dormant) : ""].filter(Boolean) });
    (L.evlog || []).forEach(function (e) { add(mvView27(pid, Object.assign({}, e, { k: e.k || "act" }), r)); });
    /* گفت‌وگوهای همین مسئله: برنامه‌ها، اصلاح‌ها (یک بار — همان که در L.retracts هست تکرار نمی‌شود)، پرسش‌های باز و دفترِ رویدادِ سشن */
    var have = {}; ev.forEach(function (e) { if (e.rk) have[e.rk] = 1; });
    sessionsOf(pid, r).forEach(function (se) { addSessEvents(function (o) { if (o.rk && have[o.rk]) return; if (o.rk) have[o.rk] = 1; add(o); }, se, { pid: pid }); });
    /* رویدادهای کارنامهٔ ذهن (a29) که به همین مسئله مربوط‌اند — پس‌گرفته‌ها فعال شمرده نمی‌شوند */
    try { var M0 = A.MIND && A.MIND.model ? A.MIND.model() : null, tt = r.p.title;
      ((M0 && M0.events) || []).forEach(function (e) { var mine = e.pid === pid || (e.src && e.src.id === pid) || (tt && String(e.fa || "").indexOf("«" + tt + "»") >= 0); if (!mine) return;
        add({ k: "mind", at: e.at, title: "رویدادِ کارنامهٔ ذهن", lines: [e.fa], withdrawn: !!e.withdrawn, out: e.withdrawn ? "پس گرفته شد" : "" }); }); } catch (e) { }
    ev = dedup27(dedupRet22(ev));
    /* دورِ ۲۷b (#224): «طرح (از گفت‌وگو)» ِ همان جمله‌ای که برنامهٔ پروندهٔ تمرین شد هم در 📜 ِ این مسئله نمی‌آید */
    try { var PP27 = []; sessionsOf(pid, r).forEach(function (se) { chatPlans(se).forEach(function (q) { if (q.prc) PP27.push(nzk(q.text)); }); });
      if (PP27.length) ev = ev.filter(function (e) { if (!e || !/^(?:cplan|cplan23)$/.test(e.k)) return true; var t = nzk((e.lines || [])[0]); return !PP27.some(function (x) { return x && t && (x === t || x.indexOf(t) >= 0 || t.indexOf(x) >= 0); }); }); } catch (x27) { }
    ev.forEach(cleanEv); sortEv(ev);
    var last = ev.reduce(function (m, e) { return e.at && e.at > m ? e.at : m; }, String(r.updated || ""));
    /* دورِ ۲۰ (RO6، B·D7): یک منبعِ وضع — مرحله‌ها از همان A.livePhase که خطِ «وضع» می‌خواند (مرحلهٔ جاری «در جریان» است، نه «هنوز نرسیده») */
    var ORD = ["u", "p", "c", "b"], pi = ph === "done" ? 4 : Math.max(0, ORD.indexOf(ph));
    var state = L.state === "solved" ? (rev26(pid) ? "در بازنگری — هنوز بسته نشده («✅ حل شد» زده شد؛ بازنگری ثبت نشده)" : sup31 ? "حل شد — ولی حکمِ وارسی پس از اصلاحِ خودت کنار رفت؛ با مقدارِ درست دوباره وارسی شود" : "حل شد") : L.state === "abandoned" ? "آگاهانه کنار گذاشته" : L.incub && L.incub.at && !L.incub.back ? "مکث — کنار گذاشته تا فردا" : r.dormant && r.dormant > A.today() && !r.woke ? "خفته تا " + A.fdate(r.dormant) : ph === "done" ? "تمام شد" : "در جریان — " + (PH_FA[ph] || "");
    return { pid: pid, title: r.p.title, statement: r.p.statement, phase: ph, state: state, last: last, stages: ORD.map(function (k, j) { return { k: k, fa: PH_FA[k], reached: j <= pi || (L.state === "solved"), now: j === pi && ph !== "done" && L.state !== "solved" }; }),
      sessions: sessionsOf(pid, r).map(function (x) { return { id: x.id, title: x.title || clip(((x.msgs || [])[0] || {}).text, 50) || "گفت‌وگو", last: x.updated || "" }; }), events: ev };
  };
  /* دورِ ۲۰ (RO6): بی شناسهٔ خام (pl1، g2، lpNewS) و بی تاریخِ لاتینِ ISO در آنچه او می‌بیند */
  function clean(t) { if (typeof t !== "string") return val(t); if (A.noLabels29) t = A.noLabels29(t); return t.replace(/\b(\d{4}-\d{2}-\d{2})(?:T[\d:.]+Z?)?\b/g, function (m0, d0) { try { return A.fdate(d0); } catch (e) { return m0; } }).replace(/\b(?:برنامهٔ|حدسِ|درخواستِ)?\s*\b(?:pl|g|pr)\d+\b:?/g, function (m0) { return /^(برنامهٔ|حدسِ|درخواستِ)/.test(m0) ? m0.replace(/\s*\b(?:pl|g|pr)\d+\b/, "") : ""; }).replace(/«?\blpNew\w*\b»?/g, "فرمِ «ساختنِ مسئله»").replace(/\s{2,}/g, " ").trim(); }
  function cleanEv(e) { if (e.from && String(e.title || "").indexOf(e.from) >= 0) e.from = "";   // دورِ ۲۱ (A21-14): «از گفت‌وگو — از گفت‌وگو» نه
    e.lines = (e.lines || []).map(clean); if (e.out) e.out = clean(e.out); e.hist = (e.hist || []).map(function (x) { return Object.assign({}, x, { old: typeof x.old === "string" ? clean(x.old) : x.old, new: typeof x.new === "string" ? clean(x.new) : x.new }); });
    if (!(A.Q31 || {}).DS34_NOOP) noop34(e); }
  /* دورِ ۳۴ (disp34، B33·D6 s19/nB1، B32·D19 oB1، B28·D15 s18): سطرِ تاریخچهٔ 📜 همیشه «تازه» (اصلاح شد ⇐ «پیشین») است. (۱) ردیفِ داوریِ 🎯 (predEv27: {was, why}) old/new
     ندارد و «باز» (اصلاح شد ⇐ «») نشان می‌داد — همان داوریِ پیشین با برچسبِ خودش («داوریِ پیشین: …»)؛ (۲) ردیفی که یک سویش تهی است یا دو سویش یکی است (حکمِ «وارسی شد» ⇐ همان)
     نشان داده نمی‌شود؛ (۳) سطرهای رویداد از همان گذرگاهِ سطرِ سامانه (AS.ds34) می‌گذرند. فقط نمایش؛ رکورد دست نمی‌خورد. راهِ پیشین: Q31.DS34_NOOP */
  function nz0(t) { return String(t == null ? "" : t).replace(/[«»…"'.,،؛:!?؟()\-—–\s\u200c]+/g, ""); }
  function shown34(x, side) { var v = side === "new" ? x["new"] : x.old; if (side === "new") return typeof v === "string" || v == null ? hv(v, true) : v && v.done ? (DONE_FA[v.done] || v.done) : A.dossierVal(v);
    return typeof v === "string" ? hv(v) : v && v.done ? (DONE_FA[v.done] || v.done) : A.dossierVal(v); }
  function noop34(e) { var AS0 = A.ASSIST || {}, nq = AS0.noop34; if (!nq) return;
    e.hist = (e.hist || []).map(function (x) { if (x && !x.lab && x.was !== undefined && x.old === undefined && x["new"] === undefined) return { at: x.at, lab: "داوریِ پیشین: «" + clean(String(x.was || "هنوز باز")) + "»" + (x.why ? " — " + clean(String(x.why)) : "") }; return x; })
      .map(function (x) { if (!x || x.lab || typeof x.old !== "string" || typeof x["new"] !== "string" || nq(x.old, x["new"]) || !nq(String(shown34(x, "old") || ""), String(shown34(x, "new") || ""))) return x;
        try { var w = AS0.winDiff23(x.old.replace(/\s+/g, " ").trim(), x["new"].replace(/\s+/g, " ").trim()); return Object.assign({}, x, { old: w.o, "new": w.n }); } catch (er) { return x; } })   // دو مقدارِ ناهم که بریده یکسان دیده می‌شدند ⇒ پنجرهٔ تفاوت
      /* برداشتنِ واقعی (پیامِ هماهنگ‌کننده ۲۰۲۶-۱۲-۲۳): ردیفِ تاریخچهٔ خودِ رکورد (رویدادِ اعمال‌شده) که فیلدش مقدار داشت و حالا ندارد ⇒ سطرِ برچسب‌دار، نه پنهان؛ از رکورد
         (old پُر، new تهی/null در دفترِ همان رکورد)، نه از متنِ نشان‌داده */
      .map(function (x) { if (!x || x.lab || x["new"] === undefined) return x; var nv = x["new"], ov = x.old, emptyN = nv === null || (typeof nv === "string" && !nz0(nv)), fullO = ov != null && (typeof ov !== "string" || nz0(ov));
        if (!emptyN || !fullO || nz0(String(shown34(x, "new") || ""))) return x; var o2 = String(shown34(x, "old") || "").trim(); if (!nz0(o2)) return x;
        return { at: x.at, lab: (/^(?:deadline|due|date|when|day)$/.test(String(x.field || "")) ? "روزِ برنامه برداشته شد" : "«" + o2 + "» برداشته شد") + (/^(?:deadline|due|date|when|day)$/.test(String(x.field || "")) ? " (پیش‌تر: " + o2 + ")" : "") + (x.why ? " — " + clean(String(x.why)) : "") }; })
      .filter(function (x) { if (!x || x.lab) return !!x; try { return !nq(String(shown34(x, "old") || ""), String(shown34(x, "new") || "")); } catch (er) { return true; } });
    if (AS0.ds34) { e.lines = (e.lines || []).map(function (l) { return typeof l === "string" ? AS0.ds34(l) : l; }).filter(function (l, k) { return k === 0 || typeof l !== "string" || l.trim(); }); if (typeof e.out === "string") e.out = AS0.ds34(e.out); } }
  A.dossierClean = clean;
  function sortEv(ev) {
    ev.forEach(function (e) { e.at = String(e.at || ""); });
    ev.sort(function (a, b2) { var x = a.at || "9999", y = b2.at || "9999"; if (x !== y) return x < y ? -1 : 1; var ra = RANK[a.k] == null ? 5 : RANK[a.k], rb = RANK[b2.k] == null ? 5 : RANK[b2.k]; return ra !== rb ? ra - rb : a.i - b2.i; });
    ev.forEach(function (e, j) { e.i = j; });
  }
  /* پروندهٔ سشنی که مسئلهٔ زنده ندارد (تصمیم در گفت‌وگو، برنامه‌ها، میانهٔ راه) — همان مدل، از دفترِ رویدادهای همان سشن */
  A.dossierSess = function (sid) {
    var se = S.get(sid); if (!se || se.type !== "achat") return null; var ev = [], add = function (o) { if (!o.at) o.at = ""; o.i = ev.length; ev.push(o); return o; };
    var first = (se.msgs || []).filter(function (m) { return m && m.role === "user"; })[0];
    if (first) add({ k: "stmt", at: first.at || "", title: "آغازِ گفت‌وگو", lines: [clip(first.text, 400)] });
    addSessEvents(add, se, {});
    S.all("deadline", function (x) { return x && x.src && x.src.sess === sid && !(x.plan && x.plan.id && (!x.plan.sess || x.plan.sess === sid) && chatPlans(se).some(function (q) { return q.id === x.plan.id; })); }).forEach(function (x) { var sm = msgRef(sid, x.src.mid); add({ k: "deadline", at: (sm && sm.at) || x.src.at || "", title: "موعد/یادآور", lines: [x.what, "موعد: " + val(x.date) + (x.time ? "، ساعت " + fa(x.time) : "")], out: x.done ? "انجام شد" : "", src: sm && sm.text ? sm : null,
      hist: (x.fixHist || []).map(function (y) { return { at: y.at, old: y.old, new: y.new, why: y.why, field: y.field || "" }; }) }); });
    /* دورِ ۲۱ (R4، D·11/C21-13، bank #93/#107/#108): رویدادِ کارنامه با برچسبِ فارسی و پیامِ منبعش — هرگز کلیدِ خام («chat|»، «chatok|»، «rebook:»، «more») */
    var ROW = { u: "فهم", p: "طرح‌ریزی", c: "اجرا", b: "بازنگری" }, HOW = { selfcorr: "خود-اصلاح", plan: "برنامه", own: "به حرفِ خودت", guess: "حدس", check: "وارسی", result: "نتیجه", stuck: "گیر", restate: "بیانِ تازه" };
    /* دورِ ۲۷b (history، D27-9 arD1 «کارنامه درست، 📜 نه» — دو صدا): رویدادِ گفت‌وگویی که کارنامهٔ ذهن (A.MIND.phases — یک منبع) نشمرد، در 📜 «+» نمی‌گیرد؛
       همان را می‌گوید: «در کارنامه شمرده نشد» و چرا (نتیجه‌ای که حسابِ صفحه در همان پیام نمی‌خواند، رویدادِ تکراریِ همان کار، …) */
    var MA27 = null; try { MA27 = {}; ((A.MIND && A.MIND.phases ? A.MIND.phases({}) : { rows: [] }).rows || []).forEach(function (r0) { (r0.acts || []).forEach(function (a) { MA27[a.id] = a; }); }); } catch (e27) { MA27 = null; }
    var why27 = function (e) { try { if (e.ok && e.how === "res" && e.msg && A.STORY && A.STORY.arithChk && A.STORY.arithNote) { var m = (se.msgs || []).filter(function (m0) { return m0 && m0.role === "user" && (String(m0.id || "") === String(e.msg) || (m0.seq != null && "u" + m0.seq === String(e.msg))); })[0];
      if (m && A.STORY.arithNote(A.STORY.arithChk(String(m.text || ""))).bad) return "حسابِ صفحه در همین پیام نمی‌خواند (✗)"; } } catch (x) { } return ""; };
    ((se.coachEv || [])).forEach(function (e) { if (!e || !e.at) return; var sm = e.msg ? msgRef(sid, e.msg) : null, row = ROW[e.ph] || "";
      var id27 = "ev:" + sid + ":" + (e.msg || "") + ":" + e.key, gone27 = !!(MA27 && !e.wd && !e.pend && e.ok && !e.act && (e.src === "chat" || e.src === "chatok" || e.src === "prior") && !MA27[id27]);
      if (gone27) { var w27 = why27(e); add({ k: "mind", at: e.at, title: "رویدادِ کارنامهٔ ذهن", lines: [(row ? row + " — " : "") + "در کارنامه شمرده نشد" + (HOW[e.how] ? " (" + HOW[e.how] + ")" : "")], src: sm && sm.text ? sm : null, out: w27 ? "چرا: " + w27 : "", mind: [] }); return; }
      var line = e.fa && !/^(?:chat|chatok|rebook)\b|\|/.test(String(e.fa)) ? val(e.fa) : (row ? row + " " + (e.ok ? "+" : (e.cause === "prereq" || e.cause === "sys") ? "— گیر (ضعفِ مرحله شمرده نشد)" : "−") : "") + (HOW[e.how] ? " — " + HOW[e.how] : "") + (e.rebook ? " — با مقدارِ درست دوباره ثبت شد" : "");
      add({ k: "mind", at: e.at, title: "رویدادِ کارنامهٔ ذهن", lines: [line].concat(sm && sm.text ? [] : []).filter(Boolean), src: sm && sm.text ? sm : null, withdrawn: !!e.wd, out: e.wd ? "پس گرفته شد" : !e.ok && e.cause === "prereq" ? "علت: نبودِ پیش‌نیازِ «" + (e.preC || "") + "» — ضعفِ مرحله شمرده نشد" : !e.ok && e.cause === "sys" ? "علت: " + (e.causeWhy || "کمبودِ ابزار در سامانه") + " — ضعفِ تو شمرده نشد" : "", mind: !e.ok && (e.cause === "prereq" || e.cause === "sys") ? [] : [{ row: row, sign: e.ok ? "+" : "−", withdrawn: !!e.wd }] }); });   // دورِ ۲۲ (P1)
    /* دورِ ۲۱ (R4، B·D5/C21-13، bank #97/#98/#105): تمرین‌هایی که در این گفت‌وگو گزارش شد (practice_log) و پیش‌بینی‌های 🎯 ِ همان پرونده‌ها — هر کدام یک بار */
    try { var PR = A.PR; if (PR && PR.events && PR.cases) { var cs = {};
        PR.events(null).forEach(function (e) { if (e && e.src && e.src.sess === sid) { cs[e.prc] = 1; } });
        PR.cases({}).forEach(function (c) { if (c && (c.sess === sid || (c.from && c.from.sess === sid))) cs[c.id] = 1; }); (se.prcs || []).forEach(function (id) { cs[id] = 1; });
        PR.events(null).forEach(function (e) { if (e && cs[e.prc]) add(Object.assign({}, e)); });
        S.all("fcast", function (f) { return f && f.prc && cs[f.prc]; }).forEach(function (f) { add({ k: "fcast", at: f.outcomeAt || f.created || "", title: "🎯 پیش‌بینی", lines: [f.q].concat(f.p != null ? ["اطمینان: " + fa(f.p) + "٪"] : []).concat(f.due ? ["موعدِ داوری: " + val(f.due)] : []),
          out: f.outcome === "yes" || f.outcome === "درست" ? "شد" : f.outcome === "no" || f.outcome === "نادرست" ? "نشد" : f.outcome ? val(f.outcome) : "هنوز داوری نشده" }); }); } } catch (e) { console.warn(e); }
    /* دورِ ۲۵ (P7، A25-14): پیش‌بینی‌های خودش در همین گفت‌وگو (a41 coach.preds) و سرانجامشان — همان یک رکورد؛ آن‌که 🎯 اش به پروندهٔ تمرینِ همین سشن بسته شد بالا آمده است */
    try { var csP = (typeof cs === "object" && cs) || {}; (((se.coach || {}).preds) || []).forEach(function (x) { if (!x || !x.text) return; var f = predFc27(x); if (f && f.prc && csP[f.prc]) return; add(predEv27(se, x)); }); } catch (e) { console.warn(e); }
    ev = dedup27(dedupRet22(ev)); ev.forEach(cleanEv); sortEv(ev);
    var title = se.title || (first ? clip(first.text, 60) : "گفت‌وگو");
    /* دورِ ۲۱ (R4، C21-13، bank #94): سشنی که مسئلهٔ زنده دارد ⇒ عنوانِ درست و پیوند به پروندهٔ همان مسئله */
    var lv = []; [se.lprob].concat((se.lprobLog || []).map(function (e) { return e && e.p; })).forEach(function (p) { var r = p && A.liveRec && A.liveRec(p); if (r && !lv.some(function (x) { return x.pid === p; })) lv.push({ pid: p, title: r.p.title }); });
    return { pid: sid, sess: true, title: title, statement: lv.length ? "پروندهٔ این گفت‌وگو — مسئلهٔ زنده: " + lv.map(function (x) { return "«" + x.title + "»"; }).join("، ") : "پروندهٔ این گفت‌وگو (بی مسئلهٔ زنده)", lives: lv, phase: "", state: "گفت‌وگو", last: ev.reduce(function (m, e) { return e.at > m ? e.at : m; }, ""), stages: [], sessions: [{ id: sid, title: title, last: se.updated || "" }], events: ev };
  };
  /* قرنطینه (دورِ ۲۰، RO6 — docs/overhaul/REMOVAL_CANDIDATES.md): پروندهٔ دورِ ۱۹b — ساخته از بخشی از رکوردها، به ترتیبِ زمانِ ذخیره، با دو منبعِ وضع؛ صدا زده نمی‌شود */
  function dossierR19b(pid) {
    var r = A.liveRec ? A.liveRec(pid) : null; if (!r) { var r0 = S.get("eprob_" + pid); r = r0 && r0.p ? r0 : null; } if (!r) return null;
    var so = prog(pid), L = liveOf(so), u1 = so.u && so.u[1], g = so.g && so.g[1], b = so.b && so.b[1], ev = [];
    var ph = ""; try { ph = A.livePhase ? A.livePhase(pid) : ""; } catch (e) { }
    var add = function (o) { if (!o.at) o.at = ""; o.i = ev.length; ev.push(o); return o; };
    var born = r.created || (so.u && so.u[1] && so.u[1].at) || "";
    add({ k: "stmt", at: born, title: "صورتِ مسئله", lines: [r.p.statement], hist: histOf(r, "statement"), src: srcOf(pid, r.p) });
    (L.uHist || []).forEach(function (x, i) { add({ k: "uold", at: x.at, title: "فرمِ فهم — نسخهٔ پیشین " + fa(i + 1), lines: uLines(x), old: true }); });
    if (u1 && u1.done) add({ k: "u", at: u1.at, title: "فرمِ فهم (همان‌طور که پر شد)", lines: uLines(u1), hist: histOf(u1), src: srcOf(pid, u1), from: u1.from === "chat" ? "از گفت‌وگو" : "" });
    else if (L.uDraft) add({ k: "udraft", at: "", title: "فرمِ فهم — پیش‌نویسِ ثبت‌نشده", lines: uLines(L.uDraft), hist: histOf(L.uDraft), src: srcOf(pid, L.uDraft) });
    (L.restates || []).forEach(function (x) { add({ k: "restate", at: x.at, title: "بیانِ تازهٔ مسئله", lines: [x.why] }); });
    (L.guessHist || []).forEach(function (x) { add({ k: "gold", at: x.at, title: "حدسِ پیشین", lines: [x.guess], out: x.refutedAt ? "رد شد" : "", mind: [{ row: "حدس/کالیبراسیون", sign: x.refutedAt ? "−" : "" }], old: true }); });
    if (g && (g.guess || g.withdrawn || (g.fixHist || []).length)) {
      var refuted = g.hit === "نادرست بود" || L.steps.some(function (st) { return st.out && st.out.guess && st.out.guess.rel === "refute"; }), conf = L.steps.some(function (st) { return st.out && st.out.guess && st.out.guess.rel === "confirm"; });
      var gout = g.withdrawn ? "پس گرفته شد" : g.hit ? "داوریِ خودت: " + g.hit : refuted ? "رد شد" : conf ? "پیامدی تأیید شد" : "هنوز آزموده نشده";
      add({ k: "guess", at: g.at, title: "حدس", lines: [g.guess || (g.withdrawn ? g.withdrawn.old : "")].concat(g.conf ? ["اطمینان: " + fa(g.conf) + "٪"] : []).concat(g.test ? ["آزمون: " + g.test] : []), out: gout, hist: histOf(g), src: srcOf(pid, g),
        from: /^chat/.test(String(g.from || "")) || g.chatFrom ? "از گفت‌وگو" : "", withdrawn: !!g.withdrawn,
        mind: g.withdrawn ? [{ row: "حدس/کالیبراسیون", sign: "", withdrawn: true }] : g.hit || refuted ? [{ row: "حدس/کالیبراسیون", sign: g.hit === "درست بود" ? "+" : refuted || g.hit === "نادرست بود" ? "−" : "±" }] : [] });
    }
    if (L.plan && L.plan.at) add({ k: "plan", at: L.plan.at, title: "طرح", lines: [L.plan.t, L.plan.t2].filter(Boolean).concat(L.plan.due ? ["موعد: " + A.fdate(L.plan.due)] : []), hist: histOf(L.plan), src: srcOf(pid, L.plan) });
    L.steps.forEach(function (st, i) {
      add({ k: "step", at: st.at, title: "گامِ " + fa(i + 1) + " (طرح‌ریزی)", lines: [st.text].concat(st.pred ? ["پیش‌بینی: " + st.pred + (st.conf ? " (" + fa(st.conf) + "٪)" : "")] : []).concat(st.due ? ["موعد: " + A.fdate(st.due)] : []).concat(st.proof ? ["برهان: " + st.proof] : []),
        hist: histOf(st, "due").concat(histOf(st, "text")), src: null, sid: st.id });
      var o = st.out, H = histOf(st, "out").concat(histOf(st, "what"));
      (st.fixHist || []).filter(function (x) { return x.field === "out" && x.old; }).forEach(function (x) {
        var w = x.old; add({ k: "stepold", at: w.at || x.at, title: "گامِ " + fa(i + 1) + " — نتیجهٔ پس‌گرفته", lines: [(DONE_FA[w.done] || w.done || "") + (w.what ? " — " + w.what : "")], out: "پس گرفته شد (" + (x.why || "اصلاح شد") + ")", old: true, withdrawn: true,
          mind: [{ row: "اجرا", sign: w.done === "yes" && w.match !== "no" ? "+" : w.done === "no" || w.match === "no" ? "−" : "±", withdrawn: true }], sid: st.id }); });
      if (o) add({ k: "out", at: o.at, title: "گامِ " + fa(i + 1) + " — نتیجه", lines: [(o.unk ? "نامعلوم" : DONE_FA[o.done] || o.done || "") + (o.match ? " · " + (MATCH_FA[o.match] || o.match) : "") + (o.what ? " — " + o.what : "")].concat(o.chatPrev ? ["گزارشِ گفت‌وگو پیش از اصلاحِ خودت در فرم: " + (DONE_FA[o.chatPrev.done] || o.chatPrev.done) + (o.chatPrev.what ? " — " + o.chatPrev.what : "")] : []),
        out: st.closed ? "بسته" : o.pending ? "هنوز در فرم تأیید نشده" : "", from: o.from === "chat" ? "از گفت‌وگو" : "", hist: H, src: srcOf(pid, st), sid: st.id,
        mind: o.unk ? [] : [{ row: "اجرا", sign: o.done === "yes" && o.match !== "no" ? "+" : o.done === "no" || o.match === "no" ? "−" : "±" }] });
      else if (!st.closed && !(st.fixHist || []).length) { /* گامِ باز: همان سطرِ طرح‌ریزی بس است */ }
    });
    L.claims.forEach(function (c) { add({ k: "claim", at: c.at, title: "ادعای درونِ مسئله", lines: [c.t], out: c.caseId ? "پرونده در کارخانه" : "" }); });
    L.aux.forEach(function (x) { add({ k: "aux", at: x.at, title: "مسئلهٔ کمکی", lines: [x.t, x.bridge ? "پل: " + x.bridge : ""].filter(Boolean) }); });
    if (L.chat && L.chat.solution) add({ k: "ans", at: L.chat.at, title: "جوابی که در گفت‌وگو گفتی", lines: [L.chat.solution], hist: histOf(L.chat), src: srcOf(pid, L.chat), from: "از گفت‌وگو" });
    if (b && (b.verdict || (b.verdictHist || []).length)) add({ k: "verdict", at: (b.superseded && b.superseded.at) || b.at, title: "حکمِ وارسی", lines: [VERD_FA[b.verdict] || ("حکم: " + b.verdict)].concat(b.chkRes ? ["نتیجهٔ وارسی: " + b.chkRes] : []).concat((b.chkMsgs || []).map(function (t) { return "پیامِ وارسی: «" + t + "»"; })),
      hist: (b.verdictHist || []).map(function (x) { return { at: x.at, old: VERD_FA[x.verdict] || x.verdict, new: VERD_FA[b.verdict] || b.verdict, why: "کنار رفت ⇐ " + (x.why || "") }; }), out: b.superseded ? "حکمِ پیشین کنار رفت" : "" });
    if (b && b.done) add({ k: "back", at: b.at, title: "بازنگری", lines: [b.glance ? "در یک نگاه: " + b.glance : "", b.use ? "درس: " + b.use : "", b.chkHow ? "وارسی: " + b.chkHow : ""].filter(Boolean), from: b.from === "chat" ? "از گفت‌وگو" : "" });
    (L.retracts || []).forEach(function (x) { add({ k: "retract", at: x.at, title: "اصلاحِ پیامِ پیشین", lines: [chFa24(x.frag, x.fix)].concat(x.corr ? ["با پیامِ: «" + x.corr + "»"] : []).concat((x.changed || []).length ? uniq24(x.changed.map(function (c) { return c.label + (c.old || c.new ? ": " + chFa24(clip(typeof c.old === "string" ? c.old : "", 80), clip(typeof c.new === "string" ? c.new : "", 80)) : ""); })) : ["چیزی از آن پیام ثبت نشده بود"]),
      src: x.sess ? msgRef(x.sess, x.mid) : null, out: x.by === "user" ? "با ✏️ ِ خودت" : "از گفت‌وگو" }); });
    /* دورِ ۳۱ (stage، C209 — B26·D31 oB1 p27: «حل شد» ِ بیداری پس از اصلاحِ «۵ روز از ۷» ⇐ ۴ بی‌نشان ماند، با آنکه حکمِ وارسی درست کنار رفت): «حل شد» فقط پس از نتیجهٔ
       وارسی‌شده — حکمی که اصلاحِ خودش کنار زد و هنوز وارسیِ تازه نگرفته، کنارِ همان «حل شد» گفته می‌شود (بی بازکردنِ خودکار؛ بستن کارِ خودِ اوست) */
    var sup31 = L.state === "solved" && b && b.chkSup && b.verdict !== "verified" && b.verdict !== "proved" ? b.chkSup : null;
    if (L.state === "solved" || L.state === "abandoned") add({ k: "state", at: L.stateAt, title: L.state === "solved" ? "حل شد" : "آگاهانه کنار گذاشته شد", lines: sup31 ? ["حکمِ وارسی پس از اصلاحِ خودت کنار رفت — نتیجه با مقدارِ درست دوباره وارسی شود"] : [], out: sup31 ? "وارسی‌نشده پس از اصلاح" : "" });
    if (L.incub && L.incub.at) add({ k: "incub", at: L.incub.at, title: "کنار گذاشته تا فردا (مکث)", lines: [L.incub.back ? "بازگشت: " + L.incub.back : "هنوز برنگشته‌ای"] });
    /* رویدادهای کارنامهٔ ذهن (a29) که به همین مسئله مربوط‌اند — پس‌گرفته‌ها فعال شمرده نمی‌شوند */
    try { var M0 = A.MIND && A.MIND.model ? A.MIND.model() : null, tt = r.p.title;
      ((M0 && M0.events) || []).forEach(function (e) { var mine = e.pid === pid || (e.src && e.src.id === pid) || (tt && String(e.fa || "").indexOf("«" + tt + "»") >= 0); if (!mine) return;
        add({ k: "mind", at: e.at, title: "رویدادِ کارنامهٔ ذهن", lines: [e.fa], withdrawn: !!e.withdrawn, out: e.withdrawn ? "پس گرفته شد" : "" }); }); } catch (e) { }
    ev.sort(function (a, b2) { var x = String(a.at || "9999"), y = String(b2.at || "9999"); return x < y ? -1 : x > y ? 1 : a.i - b2.i; });
    var last = ev.reduce(function (m, e) { return e.at && e.at > m ? e.at : m; }, String(r.updated || ""));
    var stDone = ph === "done", reach = { u: !!(u1 && u1.done), p: !!(L.plan && L.plan.at), c: L.steps.some(function (x) { return x.out || x.closed; }) || L.steps.length > 0, b: !!(b && b.done) };
    var state = L.state === "solved" ? (rev26(pid) ? "در بازنگری — هنوز بسته نشده («✅ حل شد» زده شد؛ بازنگری ثبت نشده)" : sup31 ? "حل شد — ولی حکمِ وارسی پس از اصلاحِ خودت کنار رفت؛ با مقدارِ درست دوباره وارسی شود" : "حل شد") : L.state === "abandoned" ? "آگاهانه کنار گذاشته" : L.incub && L.incub.at && !L.incub.back ? "مکث — کنار گذاشته تا فردا" : r.dormant && r.dormant > A.today() && !r.woke ? "خفته تا " + A.fdate(r.dormant) : stDone ? "تمام شد" : "در جریان — " + (PH_FA[ph] || "");
    return { pid: pid, title: r.p.title, statement: r.p.statement, phase: ph, state: state, last: last, stages: ["u", "p", "c", "b"].map(function (k) { return { k: k, fa: PH_FA[k], reached: reach[k] }; }),
      sessions: sessionsOf(pid, r).map(function (x) { return { id: x.id, title: x.title || clip(((x.msgs || [])[0] || {}).text, 50) || "گفت‌وگو", last: x.updated || "" }; }), events: ev };
  }
  A.LIVE_R20_QUARANTINE = Object.assign(A.LIVE_R20_QUARANTINE || {}, { dossier: dossierR19b });
  function uLines(u) { if (!u) return []; return [u.one ? "کل: " + u.one : "", u.u ? "مجهول/حکم: " + u.u : ""].concat((u.dl || []).filter(function (x) { return txt(x.t) && !x.mv28; }).map(function (x) { return "داده: " + x.t; })).concat([u.c ? "شرط: " + u.c : ""]).filter(Boolean); }
  function msgRef(sid, mid) { var se = S.get(sid); if (!se) return null; var m = (se.msgs || []).filter(function (x) { return x && A.liveMsgId && A.liveMsgId(x) === mid; })[0]; return m ? { sess: sid, mid: mid, text: m.text, at: m.at || "", title: se.title || "" } : { sess: sid, mid: mid, text: "", at: "" }; }
  function openSess(sid) { var AS = A.ASSIST; if (!AS) return; try { AS.store("cur", sid); AS.toggle(true); AS.paint(); } catch (e) { } }
  A.dossierLink = function (pid, label) { return h("button", { class: "linkish small lp-dlink", type: "button", "aria-label": "پروندهٔ کامل", onclick: function () { A.go("dossier", pid); } }, label || "📜 پروندهٔ کامل"); };

  /* ---------- همهٔ کارها، به ترتیبِ آخرین فعالیت ---------- */
  A.workIndex = function () {
    var o = [], mx0 = function () { var m = ""; for (var i = 0; i < arguments.length; i++) { var x = String(arguments[i] || ""); if (x > m) m = x; } return m; };
    S.all("eprob", function (r) { return r && r.p && !isTest(r) && r.status !== "rejected"; }).forEach(function (r) { var pg = S.get("eprog_" + r.p.id) || {}, live = !!(A.liveRec && A.liveRec(r.p.id));
      o.push({ type: "problem", fa: "🔭 مسئله", id: r.p.id, title: r.p.title || "مسئله", last: mx0(r.updated, pg.updated, r.created), go: live ? ["dossier", r.p.id] : ["e_prob", r.p.id], dossier: live }); });
    S.all("idea", function (x) { return !isTest(x); }).forEach(function (x) { o.push({ type: "idea", fa: "💡 ایده", id: x.id, title: x.title || "ایده", last: mx0(x.updated, x.created), go: ["idea", x.id] }); });
    S.all("case", function (x) { return !isTest(x); }).forEach(function (x) { o.push({ type: "case", fa: "⚖️ پروندهٔ کارخانه", id: x.id, title: x.title || "پرونده", last: mx0(x.updated, x.created), go: ["e_case", x.id] }); });
    S.all("achat", function (x) { return !isTest(x) && (x.msgs || []).length; }).forEach(function (x) { o.push({ type: "session", fa: "💬 سشنِ دستیار", id: x.id, title: x.title || clip(((x.msgs || [])[0] || {}).text, 50) || "گفت‌وگو", last: mx0(x.updated), sess: x.id, dossier: true }); });
    return o.sort(function (a, b) { return String(b.last).localeCompare(String(a.last)); });
  };

  /* ---------- برون‌بُرد ---------- */
  function evLines(e) { return (e.lines || []).filter(function (x) { return txt(x); }); }
  function stageFa(s) { return s.fa + (s.now ? " (در جریان)" : s.reached ? " ✓" : " (هنوز نرسیده)"); }
  A.dossierMd = function (pid) {
    var D = A.dossier(pid); if (!D) return ""; var o = ["# 📜 پروندهٔ کامل — " + plain(D.title), "", "صورت: " + plain(D.statement), "", "وضع: " + D.state + (D.stages.length ? " · مرحله‌ها: " + D.stages.map(stageFa).join("، ") : ""), ""];
    if (D.sessions.length) o.push("گفت‌وگوها: " + D.sessions.map(function (s) { return "«" + s.title + "» (" + s.id + ")"; }).join("، "), "");
    var cd = null;
    D.events.forEach(function (e) { var d0 = day(e.at); if (d0 !== cd) { cd = d0; o.push("## " + (d0 ? A.fdate(d0) : "بی تاریخ"), ""); }
      o.push("### " + (hm(e.at) ? hm(e.at) + " — " : "") + e.title + (e.from ? " (" + e.from + ")" : "") + (e.withdrawn ? " — " + (e.wdLab || "پس گرفته شد") : ""));
      evLines(e).forEach(function (l) { o.push("- " + plain(l)); });
      if (e.out) o.push("- سرانجام: " + plain(e.out));
      /* دورِ ۳۰ (B24·D16 / A30-12 / C30-6 — یک قراردادِ پیکان، R24/R27 R6): سطرِ تاریخچه دو پیکانِ ناهم‌سو داشت («اصلاح شد ⇐ «پیشین» → «تازه»») در حالی که همهٔ صفحه
           «تازه» (اصلاح شد ⇐ «پیشین») می‌نویسد (a27 chLine20، corrPush، حباب). همهٔ نماهای تاریخچه (Markdown، HTML، DOM، نشانِ حباب) همان یک ریخت را دارند. */
      (e.hist || []).forEach(function (x) { if (x.lab) { o.push("- " + plain(x.lab) + (x.at ? " (" + A.fdate(day(x.at)) + ")" : "")); return; } o.push("- «" + plain(typeof x.new === "string" || x.new == null ? hv(x.new, true) : A.dossierVal(x.new)) + "» (اصلاح شد ⇐ «" + plain(typeof x.old === "string" ? hv(x.old) : A.dossierVal(x.old)) + "»)" + (x.at ? " (" + A.fdate(day(x.at)) + ")" : "")); });
      if (e.src && e.src.unknown) o.push("- منبع: نامعلوم");
      if (e.src && e.src.text) o.push("- از پیامِ گفت‌وگو: «" + plain(clip(e.src.text, 200)) + "» (سشن " + e.src.sess + ")");
      (e.mind || []).forEach(function (m) { o.push("- کارنامهٔ ذهن: " + m.row + " " + (m.sign || "") + (m.withdrawn ? " (پس گرفته شد)" : "")); });
      o.push(""); });
    return o.join("\n");
  };
  A.dossierHtml = function (pid) {
    var D = A.dossier(pid); if (!D) return ""; var o = [], cd = null;
    o.push("<!doctype html><html lang=\"fa\" dir=\"rtl\"><head><meta charset=\"utf-8\"><title>" + esc("پروندهٔ کامل — " + D.title) + "</title><style>body{font-family:Vazirmatn,Tahoma,sans-serif;max-width:860px;margin:24px auto;padding:0 16px;line-height:1.8}h3{margin:.8em 0 .2em}.w{color:#888;text-decoration:line-through}.h{color:#666;font-size:.9em}</style></head><body dir=\"rtl\">");
    o.push("<h1>📜 پروندهٔ کامل — " + htm(D.title) + "</h1><p>صورت: " + htm(D.statement) + "</p><p>وضع: " + esc(D.state) + " · " + D.stages.map(function (s) { return esc(stageFa(s)); }).join("، ") + "</p>");
    D.events.forEach(function (e) { var d0 = day(e.at); if (d0 !== cd) { cd = d0; o.push("<h2>" + esc(d0 ? A.fdate(d0) : "بی تاریخ") + "</h2>"); }
      o.push("<section data-ev=\"" + e.k + "\"><h3" + (e.withdrawn ? " class=\"w\"" : "") + ">" + esc((hm(e.at) ? hm(e.at) + " — " : "") + e.title + (e.from ? " (" + e.from + ")" : "") + (e.withdrawn ? " — " + (e.wdLab || "پس گرفته شد") : "")) + "</h3><ul>");
      evLines(e).forEach(function (l) { o.push("<li>" + htm(l) + "</li>"); });
      if (e.out) o.push("<li>سرانجام: " + htm(e.out) + "</li>");
      (e.hist || []).forEach(function (x) { if (x.lab) { o.push("<li class=\"h\">" + esc(x.lab) + "</li>"); return; } o.push("<li class=\"h\">«" + htm(typeof x.new === "string" || x.new == null ? hv(x.new, true) : A.dossierVal(x.new)) + "» (اصلاح شد ⇐ «" + htm(typeof x.old === "string" ? hv(x.old) : A.dossierVal(x.old)) + "»)</li>"); });
      if (e.src && e.src.text) o.push("<li class=\"h\">از پیامِ گفت‌وگو: «" + htm(clip(e.src.text, 200)) + "»</li>");
      (e.mind || []).forEach(function (m) { o.push("<li class=\"h\">کارنامهٔ ذهن: " + esc(m.row + " " + (m.sign || "") + (m.withdrawn ? " (پس گرفته شد)" : "")) + "</li>"); });
      o.push("</ul></section>"); });
    o.push("</body></html>"); return o.join("\n");
  };
  function download(name, mime, text) { try { var bl = new Blob([text], { type: mime + ";charset=utf-8" }), u = URL.createObjectURL(bl), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 500); } catch (e) { A.toast("برون‌بُرد نشد: " + e.message, "bad"); } }

  /* ---------- نما ---------- */
  function indexView() {
    var L0 = A.workIndex();
    return h("div", { class: "page lp-dossier lp-windex", dir: "rtl" }, A.head("📚 همهٔ کارها", "به ترتیبِ آخرین فعالیت", "مسئله‌ها، ایده‌ها، پرونده‌های کارخانه و سشن‌های دستیار — هر کدام را باز کن؛ مسئلهٔ حل‌نشدهٔ خودت «📜 پروندهٔ کامل» دارد."),
      L0.length ? h("ol", { class: "card lp-wlist" }, L0.map(function (x) {
        return h("li", { "data-type": x.type, "data-id": x.id }, h("span", { class: "small muted" }, x.fa + " · " + (x.last ? A.fdate(day(x.last)) + " " + hm(x.last) : "") + " · "),
          h("button", { class: "linkish", type: "button", onclick: function () { if (x.sess) openSess(x.sess); else A.go(x.go[0], x.go[1]); } }, x.title), x.dossier ? [" ", A.dossierLink(x.id, "📜")] : null);
      })) : A.empty("هنوز کاری ثبت نشده."));
  }
  A.V.dossier = function (pid) {
    if (!pid) return indexView();
    var D = A.dossier(pid); if (!D) return A.empty("مسئله پیدا نشد.", h("button", { class: "btn", type: "button", onclick: function () { A.go("dossier"); } }, "📚 همهٔ کارها"));
    var safe = String(D.title || "dossier").replace(/[\\\/:*?"<>|]+/g, " ").slice(0, 60);
    var root = h("div", { class: "page lp-dossier", dir: "rtl", "data-pid": pid });
    root.appendChild(A.head("📜 پروندهٔ کامل · فقط‌خواندنی", mx(D.title), mx(D.statement), h("div", { class: "col gap" },
      h("p", { class: "small lp-dstate" }, "وضع: " + D.state),
      h("div", { class: "row gap wrap lp-dstages" }, D.stages.map(function (s) { return h("span", { class: "chip" + (s.reached ? " on" : ""), "data-ph": s.k, "data-now": s.now ? "1" : null }, s.fa + (s.now ? " — در جریان" : s.reached ? "" : " — هنوز نرسیده")); })),
      h("div", { class: "row gap wrap" },
        D.sess && (D.lives || []).length ? D.lives.map(function (x) { return h("button", { class: "btn ghost sm lp-dlive", type: "button", onclick: function () { A.go("dossier", x.pid); } }, "📜 پروندهٔ کاملِ «" + clip(x.title, 40) + "»"); }) : null,
        D.sess ? h("button", { class: "btn ghost sm", type: "button", onclick: function () { openSess(D.sid || pid); } }, "💬 باز کردنِ گفت‌وگو") : h("button", { class: "btn ghost sm", type: "button", onclick: function () { A.go("lprob", pid); } }, "← صفحهٔ مسئله"),
        h("button", { class: "btn ghost sm", type: "button", onclick: function () { A.go("dossier"); } }, "📚 همهٔ کارها"),
        h("button", { class: "btn ghost sm lp-dmd", type: "button", onclick: function () { download(safe + ".md", "text/markdown", A.dossierMd(pid)); } }, "⬇️ Markdown"),
        h("button", { class: "btn ghost sm lp-dhtml", type: "button", onclick: function () { download(safe + ".html", "text/html", A.dossierHtml(pid)); } }, "⬇️ HTML"),
        h("button", { class: "btn ghost sm", type: "button", onclick: function () { try { window.print(); } catch (e) { } } }, "🖨 چاپ")))));
    /* دورِ ۲۳ (Q7): گفت‌وگویی که چند مسئله داشت ⇒ هر مسئله پروندهٔ خودش؛ «کلِ گفت‌وگو» هم هست */
    if ((D.pks || []).length > 1) root.appendChild(h("div", { class: "row gap wrap lp-dpks", dir: "rtl", role: "group", "aria-label": "مسئله‌های این گفت‌وگو" }, h("span", { class: "small muted" }, "مسئله‌های این گفت‌وگو: "),
      D.pks.map(function (x, i) { return h("button", { class: "btn ghost sm lp-dpk" + (x.pk === D.pk ? " on" : ""), type: "button", "data-pk": x.pk, onclick: function () { A.go("dossier", D.sid + "|" + x.pk); } }, fa(i + 1) + ") «" + clip(x.title, 40) + "»"); }),
      h("button", { class: "btn ghost sm lp-dpk" + (D.pk === "all" ? " on" : ""), type: "button", "data-pk": "all", onclick: function () { A.go("dossier", D.sid + "|all"); } }, "کلِ گفت‌وگو")));
    if ((D.prcs || []).length) root.appendChild(h("div", { class: "row gap wrap lp-dprcs", dir: "rtl", role: "group", "aria-label": "پرونده‌های تمرینِ این گفت‌وگو" }, h("span", { class: "small muted" }, "پرونده‌های تمرینِ این گفت‌وگو: "),
      D.prcs.map(function (x) { return h("button", { class: "btn ghost sm lp-dprc", type: "button", "data-prc": x.id, onclick: function () { A.go("practice", x.id); } }, "🧪 «" + clip(x.title, 40) + "»"); })));
    if (D.sessions.length) root.appendChild(h("div", { class: "card soft small lp-dsess" }, h("strong", {}, "گفت‌وگوهای این مسئله: "), D.sessions.map(function (s, i) { return [i ? " · " : "", h("button", { class: "linkish", type: "button", onclick: function () { openSess(s.id); } }, "💬 " + s.title)]; })));
    var list = h("div", { class: "lp-devents" }), cd = null, box = null;
    D.events.forEach(function (e) {
      var d0 = day(e.at); if (d0 !== cd || !box) { cd = d0; list.appendChild(h("h3", { class: "lp-dday" }, d0 ? A.fdate(d0) : "بی تاریخ")); box = h("ol", { class: "lp-dlist" }); list.appendChild(box); }
      box.appendChild(h("li", { class: "card lp-dev" + (e.withdrawn ? " lp-dwd" : "") + (e.old ? " lp-dold" : ""), "data-ev": e.k, "data-title": e.title },
        h("p", {}, h("span", { class: "small muted" }, hm(e.at) ? hm(e.at) + " · " : ""), h("strong", {}, e.title), e.from ? h("span", { class: "small muted" }, " — " + e.from) : null, e.withdrawn ? h("span", { class: "small bad" }, " — " + (e.wdLab || "پس گرفته شد")) : null),
        evLines(e).length ? h("ul", { class: "small" }, evLines(e).map(function (l) { return h("li", {}, mx(l)); })) : null,
        e.out ? h("p", { class: "small lp-dout" }, "سرانجام: ", mx(e.out)) : null,
        e.ask28 ? h("p", { class: "small lp-dmvask", role: "status" }, e.ask28) : null,
        (e.hist || []).length ? h("ul", { class: "small muted lp-dhist" }, e.hist.map(function (x) { if (x.lab) return h("li", { class: "lp-dmvh" }, x.lab + (x.at ? " · " + A.fdate(day(x.at)) + " " + hm(x.at) : "")); return h("li", {}, "«", mx(typeof x.new === "string" || x.new == null ? hv(x.new, true) : x.new.done ? (DONE_FA[x.new.done] || x.new.done) : A.dossierVal(x.new)), "» (اصلاح شد ⇐ «", mx(typeof x.old === "string" ? hv(x.old) : x.old && x.old.done ? (DONE_FA[x.old.done] || x.old.done) + (x.old.what ? " — " + x.old.what : "") : A.dossierVal(x.old)), "»)" + (x.at ? " · " + A.fdate(day(x.at)) + " " + hm(x.at) : "")); })) : null,
        e.src && e.src.unknown ? h("p", { class: "small muted lp-dsrc" }, "منبع: نامعلوم (پیامی که این از آن آمد پیدا نشد)") : e.src && e.src.text ? h("p", { class: "small muted lp-dsrc" }, "از پیامِ گفت‌وگو: «", mx(clip(e.src.text, 200)), "» ", h("button", { class: "linkish small", type: "button", onclick: function () { openSess(e.src.sess); } }, "💬 باز کردنِ سشن")) : null,
        (e.btns || []).length ? h("p", { class: "row gap wrap small" }, e.btns.map(function (b0) { return h("button", { class: "btn ghost sm " + (b0.cls || "lp-dnewp"), type: "button", onclick: b0.go }, b0.label); })) : null,
        (e.btnsMore || []).length ? h("details", { class: "small lp-dmvmore" }, h("summary", {}, A.DS37 && A.DS37.on() ? A.DS37.MV_SUMMARY : "↪ این سطر مالِ مسئلهٔ دیگری است…"), h("p", { class: "row gap wrap small" }, e.btnsMore.map(function (b0) { return h("button", { class: "btn ghost sm " + (b0.cls || "lp-dmv"), type: "button", onclick: b0.go }, b0.label); }))) : null,
        (e.mind || []).length ? h("p", { class: "small lp-dmind" }, "کارنامهٔ ذهن: ", e.mind.map(function (m) { return h("span", { class: "chip" + (m.withdrawn ? " lp-dwd" : ""), "data-row": m.row, "data-sign": m.sign || "" }, m.row + " " + (m.sign || "") + (m.withdrawn ? " (پس گرفته شد)" : "")); })) : null));
    });
    if (!D.events.length) list.appendChild(A.empty("هنوز رکوردی نیست."));
    root.appendChild(list);
    return root;
  };
  A.VIEW_META = A.VIEW_META || {};
  A.VIEW_META.dossier = { j: "untie", what: "پروندهٔ کامل: کلِ مسیرِ یک مسئله به ترتیبِ زمان و فقط‌خواندنی — صورت، فرمِ فهم همان‌طور که پر شد و اصلاح‌هایش، حدس/طرح/گام‌ها با نتیجه، حکمِ وارسی، بازنگری، پیامِ گفت‌وگویی که هر رکورد از آن آمد و اثرِ هر کنش بر کارنامهٔ ذهن؛ بی شناسه: «همهٔ کارها» به ترتیبِ آخرین فعالیت. برون‌بُرد Markdown/HTML.",
    why: "تا سفرِ کاملِ یک مسئله را در یک جا ببینی و بدانی هر چیز از کجا آمد و چه شد — بی نسخهٔ دوم؛ همه از خودِ رکوردها.", next: [["e_prob", "مسئله‌های من"]] };
  A.SUB_VIEWS = A.SUB_VIEWS || {}; if (!A.SUB_VIEWS.dossier) A.SUB_VIEWS.dossier = "e_prob";

  /* ---------- ورودی از خطِ زمانیِ کارنامهٔ ذهن ---------- */
  var rawMind = A.V.mind;
  if (rawMind && !rawMind._dossier) {
    A.V.mind = function () {
      var root = rawMind.apply(this, arguments);
      try {
        var lv = (A.liveAll ? A.liveAll() : []).filter(function (r) { return r && r.p && r.p.title && !isTest(r); });
        Array.prototype.slice.call(root.querySelectorAll("details")).forEach(function (d) {
          var sm = d.querySelector("summary"); if (!sm || !/خطِ زمانی/.test(sm.textContent)) return;
          Array.prototype.slice.call(d.querySelectorAll("li")).forEach(function (li) { var r = lv.filter(function (x) { return li.textContent.indexOf("«" + x.p.title + "»") >= 0; })[0]; if (r) { li.appendChild(document.createTextNode(" ")); li.appendChild(A.dossierLink(r.p.id, "📜")); } });
          d.appendChild(h("p", { class: "small lp-mindidx" }, A.dossierLinkAll ? A.dossierLinkAll() : h("button", { class: "linkish small", type: "button", onclick: function () { A.go("dossier"); } }, "📚 همهٔ کارها و پرونده‌های کامل")));
        });
      } catch (e) { console.warn(e); }
      return root;
    };
    A.V.mind._dossier = true;
  }

  /* ---------- دستیار: «📜» ِ مسئلهٔ سشن و «✏️ اصلاح» روی حبابِ خودِ کاربر ---------- */
  var AS = A.ASSIST;
  if (AS) {
    AS.sessTools = function (s) {
      var ids = []; var push = function (p) { if (p && A.liveRec && A.liveRec(p) && ids.indexOf(p) < 0) ids.push(p); };
      push(s.lprob); (s.lprobLog || []).slice().reverse().forEach(function (e) { push(e && e.p); });
      var asks = A.liveCopyAsks ? A.liveCopyAsks(s.id) : [], umN = (s.msgs || []).filter(function (m) { return m && m.role === "user"; }).length;
      if (!ids.length && !asks.length && umN < 2) return null;
      /* دورِ ۲۰ (RO2): «این‌جا هم عوض شود؟» برای نسخه‌ای که خودش در صفحه نوشت — هر دو مقدار، یک بار؛ هرگز بازنویسیِ بی‌صدا */
      var askBox = asks.length ? h("div", { class: "card soft as-copyask", dir: "rtl", role: "group", "aria-label": "این‌جا هم عوض شود؟" }, asks.map(function (q) {
        return h("p", { class: "small", "data-ask": q.id }, "این‌جا هم عوض شود؟ ", h("strong", {}, q.label), ": «", mx(q.new), "» (به‌جای «", mx(q.old), "») ",
          h("button", { class: "btn sm as-askyes", type: "button", onclick: function () { var r = A.liveCopyAnswer(s.id, q.id, true); A.toast(r.ok ? "عوض شد؛ «" + clip(q.old, 40) + "» در تاریخچه ماند." : r.err || "نشد", r.ok ? "" : "bad"); AS.paint(); try { A.render(); } catch (e) { } } }, "بله، این‌جا هم"),
          " ", h("button", { class: "btn ghost sm as-askno", type: "button", onclick: function () { A.liveCopyAnswer(s.id, q.id, false); A.toast("همان «" + clip(q.old, 40) + "» ماند؛ دوباره نمی‌پرسم."); AS.paint(); } }, "نه، همان بماند")); })) : null;
      return h("div", { class: "as-dos small", dir: "rtl" }, askBox, ids.slice(0, 3).map(function (p) { return h("button", { class: "linkish small as-doslink", type: "button", onclick: function () { A.go("dossier", p); } }, "📜 پروندهٔ کامل: «" + clip(A.liveRec(p).p.title, 40) + "»"); }),
        !ids.length && umN >= 2 ? h("button", { class: "linkish small as-doslink as-dossess", type: "button", onclick: function () { A.go("dossier", s.id); } }, "📜 پروندهٔ این گفت‌وگو") : null);
    };
    var ED = null;   // { sid, mid, text }
    function nzq(t) { return String(t == null ? "" : t).replace(/[‌]/g, " ").replace(/\s+/g, " ").trim(); }
    /* ✏️: (۱) صفحه همان دم برمی‌گرداند (متنِ حباب هنوز پیشین) ⇐ (۲) نوبتِ «[اصلاحِ پیامِ قبلی] …» با مقدارِ درست ⇐ (۳) مربی انبارهای خودش را با
       AS.retractApply برمی‌گرداند (تکه هنوز در پیامِ پیشین است، نشانهٔ اصلاح و مقدارِ درست در نوبتِ تازه) ⇐ (۴) متنِ تازهٔ حباب (پیشین در textHist). */
    AS.retractEdit = function (s, m, newText) {
      if (!s || !m) return { ok: false, err: "پیام نیست" };
      var t = String(newText == null ? "" : newText);
      if (!t.trim()) return { ok: false, err: "متنِ خالی اصلاح نیست — پیام پاک نمی‌شود" };
      if (nzq(t) === nzq(m.text)) return { ok: false, same: true, err: "تغییری نکرد" };
      var res = A.retractMsg(s.id, m, t, { by: "user", keepText: true }); if (!res.ok) return res;
      var mid = A.liveMsgId(m);
      if (res.dup) { A.liveEditCommit(s.id, mid, t, { silent: true }); return res; }
      var c = (m.corr || [])[m.corr.length - 1] || {};
      /* دورِ ۲۰ (RO5، یک موتور): نوبتِ «[اصلاحِ پیامِ قبلی] …» پیامِ اصلاح‌کننده است؛ مربی (AS.retractApply) درست پیش از ساختنِ پرامپتِ **همان** نوبت می‌دود
         (پوششِ AS.prompt پایین) تا نتیجهٔ صفحه در همان نوبت به مدل برسد — نه در همان تیک کنارِ AS.send و وابسته به زمان‌بندی */
      /* دورِ ۲۱ (R3f، B·D4 s17، bank #68/#69): ✏️ ِ چندعددی ⇒ یک تکه برای هر span ِ عوض‌شده — هم در نوبتِ اصلاح و هم برای مربی (هر تکه یک اصلاح) */
      var PT = (res.parts || []).length ? res.parts : [{ frag: c.frag || "", fix: c.fix || "" }];
      var text = "[اصلاحِ پیامِ قبلی] " + PT.map(function (pt) { return "«" + clip(pt.frag, 120) + "» ⇐ «" + clip(pt.fix, 120) + "»"; }).join("، ") + " — متنِ درستِ پیامم: «" + clip(t, 400) + "»";
      var run = function (se) {
        /* دورِ ۲۴ (R3، C24-12 s23 «خلاصه فقط یک جفت را نام برد»، A23-24 s07 «سه بار»): همهٔ جفت‌های یک ✏️ در **یک** اجرای مربی — یک نتیجه (retNote) با همهٔ جفت‌ها،
           هر تغییرِ صفحه یک بار؛ پیش‌تر هر جفت یک اجرا بود و نتیجهٔ جفتِ آخر جای قبلی را می‌گرفت و تغییرهای صفحه به شمارِ جفت‌ها تکرار می‌شد */
        var ch = []; if (typeof AS.retractApply === "function") { try { var r2 = AS.retractApply(se, PT.map(function (pt) { return { msg: pt.frag, what: res.what || "said", fix: pt.fix, mid: mid }; }), { edit: true }); /* دورِ ۲۳ (Q4، C23-4): همان پیامِ ✏️، نه تازه‌ترین پیامی که تکهٔ کوتاه («۱») را دارد */ if (r2 && Array.isArray(r2.ch)) ch = ch.concat(r2.ch); } catch (e) { console.warn(e); } }
        A.liveEditCommit(s.id, mid, t, { ch: ch }); setTimeout(function () { try { AS.paint(); } catch (e) { } }, 0);
        /* دورِ ۲۰ (RO3/RO5): یک سطرِ راست پس از هر دو سو (صفحه و مربی) — نه پیش از آن */
        var parts = (res.changed || []).map(function (x) { return x.label; }).concat(ch.map(function (x) { return String(x).replace(/\s*\(اصلاح شد.*$/, ""); }));
        A.toast(parts.length ? "اصلاح شد: " + parts.slice(0, 4).join("؛ ") + ((res.ask || []).length ? " — و در گفت‌وگو پرسیدم «این‌جا هم عوض شود؟»" : "") : (res.ask || []).length ? "از آن تکه چیزی خودکار عوض نشد؛ در گفت‌وگو پرسیدم «این‌جا هم عوض شود؟»" : "متنِ پیام اصلاح شد؛ از آن تکه رکوردی ساخته نشده بود.");
      };
      var go = function () {
        EDIT_PEND[s.id] = { text: text, run: run };
        AS.send(text);
        /* اگر نوبت ساخته نشد (ارسال رد شد)، برگرداندنِ مربی و متنِ تازهٔ حباب باز هم انجام می‌شود */
        setTimeout(function () { var P = EDIT_PEND[s.id]; if (P && P.text === text) { delete EDIT_PEND[s.id]; P.run(S.get(s.id) || s); } }, 4000);
      };
      (function wait(n) { if (!AS.busy()) go(); else if (n < 120) setTimeout(function () { wait(n + 1); }, 500); })(0);
      return res;
    };
    var EDIT_PEND = {};
    var rawPrompt = AS.prompt;
    if (typeof rawPrompt === "function" && !rawPrompt._edit20) {
      AS.prompt = function (s, msg) { try { var P = s && EDIT_PEND[s.id]; if (P && String(msg) === P.text) { delete EDIT_PEND[s.id]; P.run(s); } } catch (e) { console.warn(e); } return rawPrompt.apply(this, arguments); };
      AS.prompt._edit20 = true;
    }
    AS.msgTools = function (s, m) {
      if (!s || !m || m.role !== "user" || sysTurn(m.text)) return null;
      var mid = A.liveMsgId ? A.liveMsgId(m) : "", wrap = h("div", { class: "as-mtools small", dir: "rtl", "data-mid": mid });
      /* دورِ ۲۱ (R3h، B·D13 s19): حبابی که در گفت‌وگو یا با ✏️ اصلاح شد نشان دارد — «پیشین ⇐ درست» */
      /* دورِ ۲۲ (P3، B·D16 s19): نشانِ حباب با نتیجهٔ صفحه یکی است — اصلاحِ گفت‌وگو که هیچ رکوردی را عوض نکرد «اصلاح شد» نمی‌خورد، فقط «گفتی … — رکوردی از آن ثبت نشده بود» */
      if ((m.corr || []).length) wrap.appendChild(h("span", { class: "muted as-corr" }, (m.corr || []).map(function (x, i) { var none = x.chat && !x.n && !(x.pids || []).length;
        return none ? [i ? " · " : "", "گفتی «", mx(x.frag), "» → «", mx(x.fix), "» — رکوردی از آن ثبت نشده بود"] : [i ? " · " : "", "«", mx(x.fix), "» (اصلاح شد ⇐ «", mx(x.frag), "»)", x.chat ? " (از گفت‌وگو)" : ""]; })));
      if (ED && ED.sid === s.id && ED.mid === mid) {
        var id = "asEd_" + String(mid).replace(/[^A-Za-z0-9]/g, "");
        var ta = h("textarea", { id: id, class: "as-edtx", rows: 2, dir: "auto", "aria-label": "متنِ درستِ این پیام" }); ta.value = ED.text; ta.addEventListener("input", function () { ED.text = ta.value; });
        wrap.appendChild(h("div", { class: "as-edit col gap" }, h("label", { for: id, class: "small" }, "متنِ درستِ این پیام (همهٔ رکوردهای ساخته از آن دنبالش می‌آیند؛ پیشین در تاریخچه می‌ماند)"), ta,
          h("div", { class: "row gap" },
            h("button", { class: "btn sm as-edsave", type: "button", onclick: function () { var r = AS.retractEdit(s, m, ta.value); if (!r.ok) { if (r.same) { ED = null; AS.paint(); } A.toast(r.err, r.same ? "" : "bad"); return; } ED = null; if (r.dup) A.toast("پیش‌تر همین اصلاح انجام شده بود؛ چیزِ تازه‌ای برنگشت."); AS.paint(); } }, "ذخیرهٔ اصلاح"),
            h("button", { class: "btn ghost sm as-edcancel", type: "button", onclick: function () { ED = null; AS.paint(); } }, "انصراف"))));
        setTimeout(function () { try { ta.focus(); } catch (e) { } }, 0);
      } else wrap.appendChild(h("button", { class: "linkish small as-editb", type: "button", "aria-label": "اصلاحِ این پیام", title: "این پیام را اصلاح کن — هر چه از آن ثبت شده دنبالش می‌آید", onclick: function () { ED = { sid: s.id, mid: mid, text: m.text }; AS.paint(); } }, "✏️ اصلاح"));
      return wrap;
    };
  }

  /* ===== دورِ ۲۳ (Q7، سهمِ «today»؛ قراردادِ story: A.STORY.pkAt/pkWindow) — پروندهٔ گفت‌وگو برای هر مسئلهٔ گفت‌وگو جدا =====
     سشنی که چند مسئلهٔ گفت‌وگو داشت (C.pkLog) پیش‌تر همه را در یک پرونده می‌آورد. حالا A.dossierSess(sid, pk): فقط رویدادهای پنجرهٔ همان مسئله
     (A.STORY.pkAt(se, e.at) === pk)؛ بی pk ⇒ آخرین مسئله؛ pk = "all" ⇒ کلِ گفت‌وگو (همان پروندهٔ پیشین). رویدادِ بی زمان فقط در آخرین مسئله. */
  function prcsOf27(se) { var o = [], PR = A.PR; if (!se || !PR || !PR.cases) return o; try { var ids = {}; (se.prcs || []).forEach(function (id) { ids[id] = 1; });
      if (PR.events) PR.events(null).forEach(function (e) { if (e && e.src && e.src.sess === se.id && e.prc) ids[e.prc] = 1; });
      PR.cases({}).forEach(function (c) { if (c && (ids[c.id] || c.sess === se.id || (c.from && c.from.sess === se.id)) && !o.some(function (x) { return x.id === c.id; })) o.push({ id: c.id, title: (PR.subjLabel ? PR.subjLabel(c.subj) : "") || c.title || c.id }); }); } catch (e) { } return o; }
  A.dossierPrcs27 = prcsOf27;
  var rawSess23 = A.dossierSess;
  A.dossierSess = function (sid, pk) {
    var D = rawSess23.call(this, sid); if (!D) return D; var se = S.get(sid), ST = A.STORY;
    D.sid = sid; D.prcs = prcsOf27(se);   /* دورِ ۲۷b (بانکِ R27 #239): پرونده‌های تمرینِ همین گفت‌وگو کنارِ مسئله‌ها — جدا از شمارِ مسئله‌ها (تمرین مسئله نیست) */
    var L = (((se && se.coach) || {}).pkLog || []).map(function (e) { return e.pk; }).filter(function (x, i, X) { return x && X.indexOf(x) === i; });
    /* دورِ ۲۶ (story Q3، C26-1 «مسئلهٔ ۲ از ۲» برای یک مسئله): شمارش و پنجره‌ها از مسئله‌ها (a45 ST.probGroups)، نه از هر تغییرِ pk */
    var G26 = ST && ST.probGroups ? ST.probGroups(se) : null, at26 = function (a) { return G26 ? ST.probAt(se, a) : ST.pkAt(se, a); };
    if (G26) { if (pk && pk !== "all") pk = ST.probOf(se, pk); L = G26.map(function (g) { return g.pk; }); }
    if (!ST || !ST.pkAt || L.length < 2) return D;
    var U = ((se && se.msgs) || []).filter(function (m) { return m && m.role === "user" && !/^\[/.test(String(m.text || "")); });
    D.pks = L.map(function (k) { var w = ST.pkWindow(se, k), f = G26 ? U.filter(function (m) { return at26(m.at || "") === k; })[0] : U.filter(function (m) { return String(m.at || "") >= String(w.from || "") && String(m.at || "") < String(w.to || "~"); })[0]; /* دورِ ۲۷b (history، بانکِ R27 #239): نامِ هر مسئله نامِ خودِ مسئله است (رکوردِ زنده)، نه نخستین پیامِ پنجره‌اش */
      var g27 = G26 ? G26.filter(function (g) { return g.pk === k; })[0] : null, lid27 = (/^L:(.+)$/.exec((g27 && g27.id) || "") || /^l:(.+)$/.exec(k) || [])[1], lr27 = lid27 && A.liveRec ? A.liveRec(lid27) : null;
      return { pk: k, from: w.from, title: lr27 && lr27.p && lr27.p.title ? clip(lr27.p.title, 60) : f ? clip(f.text, 60) : k }; });
    /* دورِ ۲۷b (#239): پرونده‌های تمرینِ همین گفت‌وگو کنارِ مسئله‌ها — هر پرونده یک بار، جدا از شمارِ مسئله‌ها (تمرین مسئله نیست) */
    var cur = pk === "all" ? "all" : pk && L.indexOf(pk) >= 0 ? pk : L[L.length - 1]; D.pk = cur;
    if (cur === "all") { D.pid = sid + "|all"; return D; }
    var last = L[L.length - 1], me = D.pks.filter(function (x) { return x.pk === cur; })[0];
    /* دورِ ۲۷ (story R5، C53؛ D27-14 pwD2): پیش‌بینی‌ای که مسئلهٔ خودش را دارد (own27) زیرِ همان مسئله — نه زیرِ پنجرهٔ زمانیِ پیامش */
    var own27 = function (o) { if (!G26) return o.pk || ""; var id = o.pid ? "L:" + o.pid : ""; var g = G26.filter(function (x) { return (id && x.id === id) || (o.pk && x.pks.indexOf(o.pk) >= 0); })[0]; return g ? g.pk : ""; };
    D.events = D.events.filter(function (e) { if (e.k === "stmt") return false; if (e.own27) { var g27 = own27(e.own27); if (g27) return g27 === cur; } if (!e.at) return cur === last; /* دورِ ۲۸ (A28-13 s03): اصلاحِ یک پیام مالِ مسئلهٔ همان پیام است، نه مسئله‌ای که لحظهٔ اصلاح در جریان بود */ if (e.k === "retract" && e.src && e.src.at) return at26(e.src.at) === cur; return at26(e.at) === cur; });
    var f0 = U.filter(function (m) { return at26(m.at || "") === cur; })[0];
    if (f0) D.events.unshift({ k: "stmt", at: f0.at || "", title: "آغازِ این مسئلهٔ گفت‌وگو", lines: [clip(f0.text, 400)], i: -1 });
    D.events.forEach(function (e, j) { e.i = j; });
    D.pid = sid + "|" + cur; D.title = (me && me.title) || D.title;
    D.statement = "مسئلهٔ " + fa(L.indexOf(cur) + 1) + " از " + fa(L.length) + " در این گفت‌وگو — " + D.statement;
    D.last = D.events.reduce(function (m, e) { return e.at > m ? e.at : m; }, "");
    return D;
  };

  /* ---------- دورِ ۲۸ (story R5، C95؛ F10 — A28-33 oA1 «۰ دکمهٔ .lp-dmv روی سطرهای بدجا»، B28·D11 nB1، C28-23 s24، D28-18 tD1) ----------
     ریشه: دکمهٔ «↪» ِ دورِ ۲۷b فقط روی رویدادهای L.evlog ِ یک مسئلهٔ زنده بود و فقط به مسئله‌های زندهٔ همان گفت‌وگو؛ سطرهای «کارِ تو در گفت‌وگو» (chatwork)، رویدادهای
     دفترِ سشن (addSessEvents — همان «نتیجه/کل/داده (از گفت‌وگو)» ِ مسئله‌ای که بعدتر زنده شد)، 🎯 و گام‌های دفترِ «کارِ پیشین» هیچ‌وقت دکمه نمی‌گرفتند — در oA1 همهٔ سطرهای
     بدجا از همین نوع بودند. حالا یک لایه روی پروندهٔ ساخته‌شده (A.dossier — همان که نما، Markdown، HTML و 🧭 می‌خوانند): هر سطرِ پرونده (جز صورت، فرم‌ها و رویدادهای
     ساختهٔ خودِ صفحه)، هر 🎯 و هر گامِ دفتر «↪» می‌گیرد؛ مقصد = مسئله‌های همان گفت‌وگو (زنده و گفت‌وگویی) و، جدا زیرِ «مسئلهٔ دیگری…»، بقیهٔ مسئله‌های زنده‌اش.
     هیچ چیز پاک نمی‌شود: سطر در مبدأ با «جابه‌جا شد ⇒ «…»» می‌ماند (پس‌گرفته، با تاریخچه)، رونوشتش در مقصد با «از «…» جابه‌جا شد» و «↩ برگرداندن» می‌آید؛ هر دو جابه‌جایی
     در تاریخچهٔ هر دو با برچسبِ خودشان («جابه‌جا شد» / «برگشت»، نه «اصلاح شد») و با ساعتِ صفحه. رکوردِ داستانیِ سطر (a45 ST.moveItem27) هم وقتی مقصد زنده است جابه‌جا می‌شود؛
     سطرِ L.evlog همان مسیرِ رکورددارِ A.dossierMove27 را می‌گیرد. جابه‌جایی‌ها در مبدأ ذخیره می‌شوند (L.mv28 ِ مسئلهٔ زنده یا se.mv28 ِ گفت‌وگو). */
  /* C123: صورت و سطرهای خودش «↪» می‌گیرند؛ سطرهای ساختهٔ صفحه (فرم، حکم، کارنامه، وضع، اصلاح) پیروِ رکوردِ خودشان‌اند */
  var NOMV28 = { u: 1, uold: 1, udraft: 1, state: 1, mind: 1, retract: 1, accept: 1, copyask: 1, copyans: 1, newprobs: 1, verdict: 1, restate: 1, woke: 1, incub: 1, incubback: 1, checkin: 1, pre: 1, prediag: 1, preok: 1, back: 1, practice: 1 };
  var MVG28 = false;
  function mvOwn28(key) { var m = /^(achat_[^|]+)(?:\|(.+))?$/.exec(String(key || ""));
    if (m) { var se = S.get(m[1]); return se ? { arr: (se.mv28 = se.mv28 || []), put: function () { S.put(se); } } : null; }
    var pg = S.get("eprog_" + key); if (!pg) return null; var so = pg.solve = pg.solve || {}, L = so.live = so.live || {}; return { arr: (L.mv28 = L.mv28 || []), put: function () { S.put(pg); } }; }
  function allMv28() { var o = []; S.all("eprog", function (pg) { return !!(pg && pg.solve && pg.solve.live && (pg.solve.live.mv28 || []).length); }).forEach(function (pg) { o = o.concat(pg.solve.live.mv28); });
    S.all("achat", function (se) { return !!(se && (se.mv28 || []).length); }).forEach(function (se) { o = o.concat(se.mv28); }); return o; }
  function titleOf28(key) { var m = /^(achat_[^|]+)(?:\|(.+))?$/.exec(String(key || "")); if (!m) return titleOf27(key);
    var se = S.get(m[1]), t = ""; if (m[2] && A.DS37 && A.DS37.on()) t = A.DS37.chatTitle(se, m[2]);   /* rebuild37 dossier37 (B34·D18): the name the prompt list gives that chat problem */
    if (m[2] && !t) { var g0 = MVG28; MVG28 = true; try { var D0 = A.dossierSess(m[1], m[2]); t = D0 && D0.title; } catch (e) { } MVG28 = g0; }
    return t || (se && se.title) || "این گفت‌وگو"; }
  function key28(e) { if (e.id) return "id:" + e.id; var sr = e.src || {}; return [e.k, sr.sess || "", sr.mid || "", nzk((e.lines || [])[0] || "").slice(0, 60), String(e.at || "").slice(0, 16)].join("|"); }
  function dests28(D) {
    var out = [], seen = {}; seen[D.pid] = 1; var push = function (k, more) { if (!k || seen[k]) return; seen[k] = 1; out.push({ key: k, more: !!more }); };
    var sids = (D.sessions || []).map(function (x) { return x.id; }); if (D.sid) sids.push(D.sid);
    sids.forEach(function (sid) { var se = S.get(sid); if (!se) return;
      [se.lprob].concat((se.lprobLog || []).map(function (x) { return x && x.p; })).forEach(function (p0) { if (p0 && A.liveRec && A.liveRec(p0)) push(p0); });
      try { var G = A.STORY && A.STORY.probGroups ? A.STORY.probGroups(se) : null; if (G && G.length >= 2) G.forEach(function (g) { var lid = (/^L:(.+)$/.exec(g.id || "") || [])[1]; if (lid) { if (A.liveRec && A.liveRec(lid)) push(lid); } else if (!(A.DS37 && A.DS37.on()) || A.DS37.chatListed(se, g.pk)) push(sid + "|" + g.pk); }); } catch (e) { } });   /* rebuild37 dossier37 (B34·D18): a chat destination only while the prompt list still shows it */
    try { (A.liveAll ? A.liveAll() : S.all("eprob", function (r) { return r && r.live && r.p; })).forEach(function (r) { if (r && r.p && !isTest(r)) push(r.p.id, true); }); } catch (e) { }
    return out;
  }
  function mvH28(m) { var o = [{ at: m.at, lab: "جابه‌جا شد: از «" + titleOf28(m.from) + "» به «" + titleOf28(m.to) + "»" + (m.step ? " (گامِ " + fa(m.step) + ")" : "") }]; if (m.undone) o.push({ at: m.undone.at, lab: "برگشت به «" + titleOf28(m.from) + "»" }); return o; }
  var MVB29 = "";
  A.dossierMove28 = function (from, e, to, step) {
    if (!from || !to || from === to || !e) return null; var own = mvOwn28(from); if (!own) return null;
    var key = step ? "step|" + step : key28(e), at = A.nowISO();
    if (own.arr.some(function (m) { return m.key === key && !m.undone; })) return null;
    var snap = { k: e.k, title: step ? "گامی از «کارِ پیشینِ تو»" : e.title, lines: step ? [(e.lines || []).filter(function (l) { return stepN28(l) === step; })[0] || ""] : (e.lines || []).slice(), at: e.at || "", src: e.src || null, from: e.from || "" };
    var m = { id: A.uid("mv"), key: key, from: from, to: to, at: at, snap: snap, step: step || 0 }; if (MVB29) m.batch = MVB29;   // دورِ ۲۹ (C172): یک دستهٔ «همه با هم»
    /* رکوردِ داستانیِ همان سطر (a45) با سطر می‌رود — مرحلهٔ هر دو مسئله از قلم‌های ماندهٔ خودش خوانده می‌شود */
    try { if (!step && e.id && /^st23_/.test(e.id) && A.liveRec && A.liveRec(to) && A.STORY && A.STORY.moveItem27) { var mi = A.STORY.moveItem27(e.id, to); if (mi && mi.id) m.item = mi.id; } } catch (x) { }
    own.arr.push(m); own.put(); return m;
  };
  A.dossierUnmove28 = function (id) { var M = allMv28().filter(function (m) { return m && m.id === id; })[0]; if (!M || M.undone) return null; var own = mvOwn28(M.from); if (!own) return null;
    var m = own.arr.filter(function (x) { return x.id === id; })[0]; if (!m) return null; m.undone = { at: A.nowISO() };
    /* دورِ ۲۹ (C172، بانکِ R29 #241): «همه با هم» یک جابه‌جایی است — برگرداندنِ یکی همه را برمی‌گرداند */
    if (m.batch) own.arr.forEach(function (x) { if (x !== m && x.batch === m.batch && !x.undone) x.undone = { at: m.undone.at }; });
    try { if (m.item && A.STORY && A.STORY.moveItem27) A.STORY.moveItem27(m.item, m.to, true); } catch (x) { }
    own.put(); return m; };
  /* C124: گامی که وابسته دارد («وابسته به گامِ n» در سطرِ گامِ دیگر) بی پرسش جابه‌جا نمی‌شود — صفحه وابسته‌ها را نام می‌برد و می‌پرسد */
  var ASK28 = {};
  function deps28(e, n, me) { var o = []; evLines(e).forEach(function (l) { var m0 = stepN28(l), x = /وابسته به گامِ\s*([۰-۹0-9،,\s]+)/.exec(String(l)); if (m0 && m0 !== n && x && nzk(x[1]).split(/[،,\s]+/).map(Number).indexOf(n) >= 0 && o.indexOf(m0) < 0) o.push(m0); });
    /* دورِ ۲۹ (C124 در سطحِ صفحه؛ A29-28، B29·D16، C29-16): وابستگی از خودِ دفتر (a45 ST.stepDeps29)، نه فقط از متنِ «وابسته به گامِ n» که تنها پس از اصلاح نوشته می‌شود؛
       وابسته‌ای که سطرش در رویدادِ دیگرِ همین دفتر است هم پرسیده می‌شود (جابه‌جاییِ گام کلیدِ «step|n» ِ همهٔ دفتر است) */
    try { var here = evLines(e).map(stepN28), ln = evLines(e).filter(function (l) { return stepN28(l) === n; })[0] || "";
      if (me && A.STORY && A.STORY.stepDeps29) A.STORY.stepDeps29(me, n, ln).forEach(function (d) { if (d !== n && o.indexOf(d) < 0) o.push(d); }); } catch (x0) { }
    return o.sort(function (a, b) { return a - b; }); }
  /* دورِ ۲۹: رویدادی از همین پرونده که سطرِ گامِ n را دارد (همین رویداد اگر دارد، وگرنه تازه‌ترین) — تا رونوشتِ گامِ وابسته در مقصد سطرِ خودش را داشته باشد */
  function evOfStep29(D, e, n) { if (evLines(e).some(function (l) { return stepN28(l) === n; })) return e; var o = e; ((D && D.events) || []).forEach(function (x) { if (x && x.k === e.k && evLines(x).some(function (l) { return stepN28(l) === n; })) o = x; }); return o; }
  function stepN28(l) { var x = /^(?:گامِ|گیر \(گامِ)\s*([۰-۹0-9]+)/.exec(String(l || "")); return x ? +nzk(x[1]) : 0; }
  function mvApply28(D) {
    if (!D || !D.events || MVG28 || !D.pid) return D; var me = D.pid, M = allMv28(), out = M.filter(function (m) { return m.from === me; }), inn = M.filter(function (m) { return m.to === me; }), DS = null;
    var dests = function () { if (!DS) { var g0 = MVG28; MVG28 = true; try { DS = dests28(D); } catch (e) { DS = []; } MVG28 = g0; } return DS; };
    var btn = function (e, d, step) { var t = clip(titleOf28(d.key), 40); return { label: "↪ " + (step ? "گامِ " + fa(step) + " مالِ" : "این سطر مالِ") + " مسئلهٔ «" + t + "» است", cls: "lp-dmv", pid: d.key,
      go: function () { var dp = step ? deps28(e, step, me) : []; if (dp.length) { ASK28[me] = { step: step, to: d.key, deps: dp, ev: key28(e) }; A.go("dossier", me); return; }
        if (!step && e.mvEv27 && e.id && A.liveRec && A.liveRec(d.key) && !/\|/.test(me)) A.dossierMove27(me, e.id, d.key); else A.dossierMove28(me, e, d.key, step); A.go("dossier", me); } }; };
    D.events.forEach(function (e) {
      var k = key28(e), mine = out.filter(function (m) { return m.key === k; });
      if (mine.length) { e.hist = (e.hist || []).concat([].concat.apply([], mine.map(mvH28))); var act = mine.filter(function (m) { return !m.undone; }).pop();
        if (act) { e.withdrawn = true; e.wdLab = "جابه‌جا شد"; e.out = "جابه‌جا شد به «" + titleOf28(act.to) + "» (به گفتهٔ خودت؛ سطر این‌جا در تاریخچه می‌ماند)"; e.btns = []; return; } }
      if (NOMV28[e.k] || e.withdrawn || e.mvFrom || e.mv28 || !(evLines(e).length || e.title)) return;
      var ds = dests(); if (!ds.length) return;
      var sn = e.k === "cprior" ? evLines(e).map(stepN28).filter(function (n, i, X) { return n && X.indexOf(n) === i; }) : [];
      if (sn.length) { var gone = {}; out.forEach(function (m) { if (m.step && !m.undone) gone[m.step] = m; });
        /* دورِ ۲۹ (C172): گامی که ماند ولی پایه‌اش رفت («فقط همین») — کنارش «پایه‌اش به ⟨مسئله⟩ رفت»؛ برگرداندن (undone) این را هم برمی‌دارد */
        var left29 = {}; Object.keys(gone).forEach(function (x) { var g = gone[x]; deps28(e, +x, me).forEach(function (d) { if (!gone[d] && !left29[d]) left29[d] = g; }); });
        e.lines = (e.lines || []).map(function (l) { var n = stepN28(l), g = n && gone[n], b = n && left29[n]; return g ? l + " — جابه‌جا شد به «" + titleOf28(g.to) + "»" : b ? l + " — پایه‌اش (گامِ " + fa(b.step) + ") به «" + titleOf28(b.to) + "» رفت" : l; });
        sn = sn.filter(function (n) { return !gone[n]; }); }
      var q = ASK28[me]; if (q && q.ev === k && sn.length) { var tq = clip(titleOf28(q.to), 40);
        e.ask28 = "گامِ " + fa(q.step) + " وابسته دارد: " + q.deps.map(function (n) { return "گامِ " + fa(n); }).join("، ") + " — آن‌ها هم به «" + tq + "» بروند؟";
        e.btns = (e.btns || []).filter(function (b) { return b.cls !== "lp-dmv"; }).concat([
          { label: "همه با هم به «" + tq + "»", cls: "lp-dmvall", go: function () { delete ASK28[me]; MVB29 = A.uid("mvb"); try { [q.step].concat(q.deps).forEach(function (n) { A.dossierMove28(me, evOfStep29(D, e, n), q.to, n); }); } finally { MVB29 = ""; } A.go("dossier", me); } },
          { label: "فقط گامِ " + fa(q.step), cls: "lp-dmvone", go: function () { delete ASK28[me]; A.dossierMove28(me, e, q.to, q.step); A.go("dossier", me); } },
          { label: "هیچ‌کدام", cls: "lp-dmvno", go: function () { delete ASK28[me]; A.go("dossier", me); } }]); return; }
      var mk = function (more) { var B = []; ds.filter(function (d) { return d.more === more; }).forEach(function (d) { if (sn.length) sn.forEach(function (n) { B.push(btn(e, d, n)); }); else B.push(btn(e, d, 0)); }); return B; };
      /* rebuild37 dossier37 (B32·D13): the move offer is folded under one question per row — not a column of «این سطر مالِ مسئلهٔ … است» under her own rows */
      if (A.DS37 && A.DS37.on()) { var all37 = mk(false).concat(mk(true)); e.btns = (e.btns || []).filter(function (b) { return b.cls !== "lp-dmv"; }); if (all37.length) e.btnsMore = all37; return; }
      e.btns = (e.btns || []).filter(function (b) { return b.cls !== "lp-dmv"; }).concat(mk(false)); var bm = mk(true); if (bm.length) e.btnsMore = bm; });
    inn.forEach(function (m) { var sn = m.snap || {};
      D.events.push(Object.assign({}, sn, { i: D.events.length, mv28: m.id, withdrawn: !!m.undone, wdLab: m.undone ? "برگشت" : "",
        out: m.undone ? "برگشت به «" + titleOf28(m.from) + "» (جابه‌جایی پس گرفته شد)" : "از «" + titleOf28(m.from) + "» جابه‌جا شد (به گفتهٔ خودت)", hist: mvH28(m),
        btns: m.undone ? [] : [{ label: "↩ برگرداندنِ این سطر به «" + clip(titleOf28(m.from), 40) + "»", cls: "lp-dunmv", go: function () { A.dossierUnmove28(m.id); A.go("dossier", me); } }] })); });
    if (inn.length) sortEv(D.events);
    return D;
  }
  A.dossierMvApply28 = mvApply28;
  var rawDos28 = A.dossier; A.dossier = function () { return mvApply28(rawDos28.apply(this, arguments)); };
  /* دورِ ۳۱ (bind، C205 (2)): سطرِ «⟳ کهنه» ِ سطرِ خودش (a38 e.stale31) در لحظهٔ نمایش — اگر خودش با مقدارِ تازه دوباره حساب کرد «✓ … دوباره حساب کردی» (a38 A.liveStale31View) */
  var rawDos31 = A.dossier; A.dossier = function () { var D = rawDos31.apply(this, arguments); return A.liveStale31View ? A.liveStale31View(D) : D; };
})(APP);
