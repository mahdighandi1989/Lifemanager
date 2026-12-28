/* ===== «🔭 مسئلهٔ حل‌نشدهٔ خودم»: همان تونلِ حل، روی مسئله‌ای که پاسخش را هیچ‌کس از پیش نمی‌داند (a38_live.js) =====
   مالک (۲۰۲۶-۱۰-۱۵): «میخوام برسه که بگی دیگه چیزی نیست … همه چیز در ارتباط … جزیره‌ای نباشه» و سودِ واقعی برای زندگی. شکاف (سند:
   docs/decisions/2026-10-15-polya-strict-regrade.md، «کمبودِ ساختاری»): تونلِ گام‌به‌گامِ a36 فقط روی مسئلهٔ حل‌شده کار می‌کرد — شبیه‌ساز گامِ تو
   را با گامِ درستِ ذخیره‌شده می‌سنجد. برای تصمیم، پروژه یا پرسشِ فکریِ واقعی فقط گره‌گشا و قابِ عملی بود.
   این پرونده سامانهٔ تازه نیست؛ حالتی از همان تونل است:
   • همان نوعِ رکورد: eprob با mode: "live" (و live: true)؛ رکوردهای پیشین با «mode» ِ خالی یک بار mode: "solved" می‌گیرند (fill-empty، بی تغییرِ زمان).
   • همان رکوردِ پیشرفت (eprog_<pid>.solve): کارتِ فهم (u)، حدس (g)، بازنگری (b)، درس‌ها، نردبانِ مرورِ ۱/۳/۷/۲۱/۶۰ (rev) و «🌱 کوچک‌ترین گامِ بعد» (will)
     همان‌هایند؛ فقط آنچه این حالت تازه دارد زیرِ solve.live می‌نشیند: فهرستِ داده‌ها، طرح، گام‌های واقعی با پیش‌بینی، ادعاها، حرکت‌ها، پیوندها.
   • همان پرسش‌ها: A.solveAskList (PLAN_QS/نوعِ مسئله)، با «چرا این پرسش» و «پرسشِ بعد»؛ همان دروازهٔ «الان از خودت چه می‌پرسی؟» (A.solveSelfAskGate).
   • داور واقعیت است، نه پاسخِ ذخیره‌شده: هر گامِ واقعی پیش از انجام یک پیش‌بینی با احتمال و موعد دارد ⇒ رکوردِ «🎯 دفترِ پیش‌بینی» (fcast، dim: s_problem)
     ⇒ همان مسیرِ دادهٔ کالیبراسیونِ پیش‌بینیِ رویداد (P.forecastEst ِ a34، بُعدِ «حلِ مسئله» ِ کارنامه). هم‌خوانیِ پیش‌بینی و نتیجه را خودت داوری می‌کنی (data-own).
   • هوش مصنوعی داور نیست و جای تو نمی‌نویسد: هیچ فیلدِ این‌جا را دستیار پر نمی‌کند (data-own)؛ شباهت‌یابیِ «مسئلهٔ مرتبط» با کد است (واژه‌های مشترک، نه مدل). */
(function (A) {
  if (!A.S || !A.V || !A.solveUI) return;
  var h = A.h, fa = A.fa, S = A.S, U = A.solveUI;
  var field = U.field, selF = U.selF, own = U.own, txt = U.txt, clip = U.clip, LADDER = U.LADDER;
  function nowISO() { return A.nowISO(); }
  /* A13 (s30/s34/s35): پیامِ «اول این‌ها: …» ِ کهنه پس از ثبتِ موفق یا رفتن به نمای دیگر پاک می‌شود — وگرنه کاربر نمی‌داند ثبت شد یا نه */
  function clearBad() { try { var tb = document.getElementById("toasts"); if (tb) Array.prototype.slice.call(tb.querySelectorAll(".toast.bad")).forEach(function (e) { e.remove(); }); } catch (e) { }
    try { if (A.ASSIST && typeof A.ASSIST.dropBadToasts === "function") A.ASSIST.dropBadToasts(); } catch (e) { } }   // E8 (دورِ ۴): ردِ کهنه از «پیام‌های اخیرِ صفحه» ِ دستیار هم می‌رود
  A.liveClearBad = clearBad;
  function rec(pid) { var r = pid ? S.get("eprob_" + pid) : null; return r && r.live && r.p && r.status !== "rejected" ? r : null; }
  function lives() { return S.all("eprob", function (r) { return r && r.live && r.p && r.status !== "rejected"; }); }
  A.liveRec = rec; A.liveAll = lives;
  function pgOf(pid) { return U.prog(pid); }
  function solOf(pg) { var s = U.sol(pg); var L = s.live = s.live || {}; ["steps", "claims", "moves", "related", "aux", "knots"].forEach(function (k) { L[k] = L[k] || []; }); seqFix(s); return s; }
  /* شناسهٔ داده‌ها هرگز دوباره به کار نمی‌رود (تیک‌ها و «به‌کارنرفته»ها به شناسه بسته‌اند): شمارندهٔ یک‌سویه روی solve.live؛ رکوردهای پیشین
     یک بار از بیشینهٔ شناسه‌هایی که جایی آمده‌اند (کارتِ فهم، نسخه‌های پیشینِ آن، پیش‌نویس، تیکِ گام‌ها و پاسخ‌ها، «به‌کارنرفته»ها) پر می‌شوند */
  function seqFix(s) {
    var L = s.live, mx = L.dSeq || 0;
    function see(id) { var m = /^d(\d+)$/.exec(String(id || "")); if (m && +m[1] > mx) mx = +m[1]; }
    [s.u && s.u[1]].concat(L.uHist || []).forEach(function (u) { ((u && u.dl) || []).forEach(function (x) { see(x.id); }); });
    L.steps.forEach(function (st) { (st.data || []).forEach(see); });
    if (L.plan) Object.keys(L.plan.unused || {}).forEach(see);
    L.dSeq = mx;
  }
  /* شناسهٔ تازه بی مصرفِ شمارنده: بیشینهٔ «ثبت‌شده» (dSeq) و آنچه در همین پیش‌نویس هست، به‌علاوهٔ یک؛ شمارنده فقط هنگامِ ثبتِ کارت جلو می‌رود
     (باز کردنِ کارت بی تایپ هیچ شناسه‌ای مصرف نمی‌کند — بازبینیِ دورِ ۶) */
  function idNum(id) { var m = /^d(\d+)$/.exec(String(id || "")); return m ? +m[1] : 0; }
  function nid(s, list) { var mx = s.live.dSeq || 0; (list || []).forEach(function (x) { mx = Math.max(mx, idNum(x.id)); }); return "d" + (mx + 1); }
  function live(s) { return s.live; }
  function T0(t) { return (A.SOLVE_TYPES || {})[t] || A.SOLVE_TYPES.find; }
  function typeOf(r, s) { var t = (s && s.type) || (r && r.p && r.p.kind); return A.SOLVE_TYPES && A.SOLVE_TYPES[t] ? t : "find"; }
  /* G5 (دورِ ۶، s03/s05/s10): واژهٔ «خواسته» بر حسبِ نوع و داور — یافتنی «مجهول»، اثباتیِ عینی «حکم»، «اثبات یا رد کن» ِ زندگی «فرضیه» (برهان ندارد) */
  function proofLike(r, s) { var t = typeOf(r, s); return t === "prove" || (t === "pod" && natOf(s, r) === "objective"); }
  function goalWord(r, s) { var t = typeOf(r, s); return t === "find" ? "مجهول" : t === "pod" && natOf(s, r) !== "objective" ? "فرضیه" : "حکم"; }
  /* G5 (دورِ ۶، s03): نامِ مرحلهٔ سوم — «اجرا روی واقعیت» فقط وقتی داور واقعیت است؛ مسئلهٔ کامل‌بیان‌شده گام‌به‌گام با وارسی و برهان اجرا می‌شود */
  function phName(ph, r, s) { return ph === "c" && r && natOf(s, r) === "objective" ? "اجرای طرح (گام‌به‌گام، با وارسی)" : PHN[ph]; }

  /* ---------- داورِ مسئله (تور ۱ ِ پولیا؛ B093/B094/B098 «مسئلهٔ کامل‌بیان‌شده در برابرِ مسئلهٔ عملی») ----------
     همان تونل، سه داور: «life» (تصمیم/پروژه/پرسشِ زندگی؛ داور واقعیت — رفتارِ پیشین)، «practical» (مسئلهٔ عملی با کمیت: داده‌ها بی‌شمار و نادقیق‌اند،
     خودت مرز می‌کشی کدام داده اثرِ محسوس دارد و کدام تقریب بس است — قابِ ۸ جزئیِ گره‌گشا، A.KPRAC_KEYS، با وارسیِ A.measurableCheck)،
     «objective» (مسئلهٔ کامل‌بیان‌شده با پاسخِ عینی که هنوز حلش نکرده‌ای — ریاضی، اثبات، معما؛ داور برهان است: هر گام «روشن می‌بینی که درست است؟
     می‌توانی ثابت کنی؟»، و سنجیدن با واقعیت فقط اگر معنا دارد). در کارتِ فهم انتخاب می‌شود (u.nat؛ رکوردِ پیشین بی nat ⇒ «life»، fill-empty هنگامِ خواندن). */
  var NAT = {
    life: { fa: "تصمیم، پروژه یا پرسشِ زندگی — پاسخ را کسی از پیش نمی‌داند", note: "داور واقعیت و داوریِ خودت است: هر گامِ واقعی پیش‌بینی و روزِ وارسی دارد." },
    practical: { fa: "مسئلهٔ عملی با کمیت (خرید، ساخت، جا دادن، پول، زمان) — داده‌ها بی‌شمار و نادقیق‌اند", note: "مسئلهٔ عملی کامل بیان نشده است: داده‌ها و قیدها بی‌شمارند و نادقیق؛ خودت مرز می‌کشی کدام داده اثرِ محسوس دارد، کدام را با دلیل بیرون می‌گذاری و کدام تقریب بس است — و پرسشِ «همهٔ داده‌ها را به کار بردی؟» این‌جا می‌شود «داده‌هایی که اثرِ محسوس دارند را به کار بردی؟»." },
    objective: { fa: "مسئلهٔ کامل‌بیان‌شده با پاسخِ عینی (ریاضی، اثبات، معما، تمرین) — هنوز حلش نکرده‌ای", note: "مسئلهٔ کامل‌بیان‌شده: همهٔ داده‌ها و شرط داده شده و پاسخ عینی است؛ هر داده معمولاً به کار می‌آید (دادهٔ بی‌کار یعنی چیزی را ندیده‌ای) و داورِ هر گام برهان است، نه پیش‌بینیِ رویداد." }
  };
  A.LIVE_NAT = NAT;
  /* تکمنبعِ داور (دورِ ۲ ِ تورِ پولیا، R2؛ ۲۰۲۶-۱۰-۱۶): داور روی خودِ رکورد است (r.p.nat) — نه پیش‌نویسِ کارتِ فهم و نه پیش‌فرضِ «life».
     • «اثباتی» و «اثبات یا رد کن» ذاتاً پاسخِ عینی دارند (حکم یا درست است یا نه) ⇒ همیشه objective؛
     • وگرنه r.p.nat (انتخابِ کاربر، یا پیشنهادِ کد که در فرم پیش‌انتخاب شد و کاربر عوضش نکرد)؛ رکوردِ پیشین: u.nat (یک بار به r.p.nat می‌رود، fill-empty)؛
     • هیچ‌کدام ⇒ «life» فقط برای خواندن (رفتارِ پیشین)؛ کارتِ فهم در این حالت انتخابِ صریح می‌خواهد (A.liveKindInfo(pid).set = false). */
  /* D1 (دورِ ۳ ِ تور، تصمیمِ واگذارشدهٔ مالک ۲۰۲۶-۱۰-۱۶): «اثباتی / اثبات یا رد کن» پیش‌فرضشان کامل‌بیان‌شده است، نه اجبار — فرضیهٔ زندگی
     («X برای من درست است؟») شکلِ «اثبات یا رد کن» دارد ولی برهان ندارد (s05: آزمونِ بدگمانیِ محلِ کار برهان‌سنجی شد و «هرگز یقین» را گم کرد).
     پیش‌فرض فقط وقتی می‌ماند که داورِ صریحی (انتخابِ کاربر، ارث از پدر، دستیار با nat ِ صریح) روی رکورد نیست. */
  function natExplicit(r) { var p = r && r.p; return p && NAT[p.nat] && p.natBy && p.natBy !== "type" && p.natBy !== "guess" ? p.nat : ""; }
  function natOf(s, r) {
    var u = uOf(s), ty = (u && u.type) || (s && s.type) || (r && r.p && (r.p.kind || r.p.ptype));
    if ((ty === "prove" || ty === "pod") && NAT.objective) return natExplicit(r) || "objective";
    var n = (r && r.p && r.p.nat) || (u && u.nat); return NAT[n] ? n : "life";
  }
  function natSet(s, r) { var u = uOf(s), ty = (u && u.type) || (s && s.type) || (r && r.p && r.p.kind); return ty === "prove" || ty === "pod" || !!(r && r.p && NAT[r.p.nat]) || !!(u && NAT[u.nat]); }
  A.liveNature = function (pid) { var r = rec(pid); if (!r) return null; return natOf(solOf(pgOf(pid)), r); };
  /* نامِ صادرشده برای قلاب‌های بیرونی (تور، دستیار): «life» | «practical» | «objective» — همان data-lp-kind ِ صفحه */
  A.liveKind = A.liveNature;
  /* شرحِ کامل برای دستیار و تور: داور، نوع (find/prove/pod)، فضایی بودن، و این‌که داور انتخاب/تأیید شده یا فقط خوانشِ پیش‌فرض است */
  A.liveKindInfo = function (pid) {
    var r = rec(pid); if (!r) return null; var s = solOf(pgOf(pid)), k = natOf(s, r);
    return { kind: k, type: typeOf(r, s), spatial: spatialOf(s, r), set: natSet(s, r), by: (typeOf(r, s) === "prove" || typeOf(r, s) === "pod") && !natExplicit(r) ? "type" : (r.p.natBy || (r.p.nat ? "user" : uOf(s) && uOf(s).nat ? "legacy" : "default")), fa: NAT[k].fa.split(" — ")[0] };
  };
  /* فضایی بودن هم روی رکورد (r.p.spatial)؛ فقط با انتخابِ صریح (تیکِ کارتِ فهم) یا ارث از مسئلهٔ پدر — واژه‌ها فقط پیشنهاد می‌دهند */
  function spatialOf(s, r) { var u = uOf(s); if (r && r.p && r.p.spatial != null) return !!r.p.spatial; return !!(u && u.spatial); }
  A.liveSpatial = function (pid) { var r = rec(pid); return r ? spatialOf(solOf(pgOf(pid)), r) : false; };
  /* پیشنهاد (نه حکم) — پیش‌انتخاب در فرم و کارتِ فهم، کاربر عوضش می‌کند. ترتیب: کامل‌بیان‌شده (ریاضی، اثبات، معما، شمارش، شطرنج، دومینو، احتمال…)
     ⇐ عملی (عدد کنارِ واحدِ فیزیکی یا پولی؛ «٪» و ساعت/دقیقه به‌تنهایی نه — دومینوی «۶ ساعت» عملی نیست) ⇐ زندگی (تصمیمِ «… یا …»، شغل، رابطه) ⇐ هیچ (بی پیش‌انتخاب) */
  /* D4 (دورِ ۳): واژه‌ها کامل سنجیده می‌شوند — مرزِ واژهٔ فارسی (آغاز، فاصله، نیم‌فاصله که norm آن را فاصله می‌کند، نشانه‌گذاری) و فقط پسوندهای
     دستوری؛ نه زیرِرشته («۱۰۰۰ تاست» ≠ تاس، «کمتره» ≠ متر، «احتمالاً» ≠ احتمال). */
  var WB0 = "(?:^|[\\s.,،؛:!?؟()«»\"'/\\-])", WB1 = "(?:ها|های|هایی|ی|ای|یی|ات|ه|ش|اش|م|یم|ید|ند)?(?=$|[\\s.,،؛:!?؟()«»\"'/\\-])";
  function wordsRe(alts) { return new RegExp(WB0 + "(?:" + alts + ")" + WB1); }
  var OBJ_W = wordsRe("ثابت\\s*کن|اثبات|برهان|معادله|مثلث|دایره|عدد\\s*اول|معما|بخش\\s*پذیر|ریاضی|هندسه|زاویه|چندضلعی|المپیاد|شطرنج|دومینو|پازل|سودوکو|جدول\\s*کلمات|کلمات\\s*متقاطع|احتمال|تاس|سکه|جایگشت|استقرا|استقراء|مماس|حوض|مجموع\\s*(?:اعداد|جمله)|دنباله|تمرین\\s*(?:ریاضی|کتاب|درس)|تکلیف\\s*(?:ریاضی|درسی|مدرسه|پسرم|دخترم)");
  var OBJ_SYM = /(?:^|\s)(?:به\s*)?چند\s*(?:راه|روش|طریق|حالت|جور|ترتیب|مسیر)(?=\s|$|[.,،؛:!?؟])|[a-z]\s*[≥≤]\s*\d|\d\s*[a-z]\s*[+=]/;
  var PRAC_W = wordsRe("کیلومتر|سانتی\\s*متر|میلی\\s*متر|متر\\s*مربع|متر\\s*مکعب|متر|سانت|کیلوگرم|کیلو|گرم|لیتر|تومان|تومن|ریال|دلار|یورو|قسط|وام|اجاره|حجم|مساحت|ظرفیت|میلیون|میلیارد");
  /* «مسئلهٔ عملی» یعنی قید یا منبعِ واقعیِ خودِ کاربر، نه صرفِ واحد (D4): مسئلهٔ کتابیِ سوم‌شخص با واحد («مخزنی ۳۰۰ لیتری … در چند دقیقه پر می‌شود؟»)
     کامل‌بیان‌شده است؛ «… بخرم»، «… دارم»، «خانه‌ام» نشانهٔ موقعیتِ خودِ اوست. */
  /* E2 (دورِ ۴ ِ تور، s36/s37/s38/s13/s01): «عملی» = سهمِ واقعیِ خودِ کاربر — اول‌شخصِ مفرد همراهِ منبع/پیامدی که مالِ اوست (بخرم، بفروشم، سود کنم،
     پولم، خانه‌ام، دارم)؛ صدای کتابِ درسی با اول‌شخصِ جمع («۲۰ لیتر آب‌نمک داریم … چند لیتر اضافه کنیم؟»، «قیفی داریم») با داده‌های عددیِ کامل و یک
     مجهولِ محاسبه‌ای ⇒ کامل‌بیان‌شده. فعلِ دانستن/یافتن ِ مفرد («می‌خوام بدونم»، «چطور پیدا کنم»، «امتحان کنم») سهم نیست. صورتِ نقل‌شده در «…» (تکلیفِ
     دخترم: «…») خودش مسئله است — پیشنهاد اول از همان. دوراهیِ اخلاقی («گزارش بدم یا نه؟ درستش چیه؟») زندگی است، حتی با «هزار تومن». */
  var STAKE_RE = /(?:^|\s)(?:می\s*|نمی\s*|ب|ن)?(?:خرم|فروشم|فروشمش|پردازم|سازم|کارم|چینم)(?=$|[\s.,،؛:!?؟]|ش)|(?:خرج|سود|ضرر|پس\s*انداز|اجاره|قرض|سرمایه\s*گذاری|هزینه|سفارش)\s*(?:کنم|بکنم|می\s*کنم|نکنم|بدم|بدهم)(?=$|[\s.,،؛:!?؟])|(?:وام|قرض|خانه|خونه|ماشین)\s*(?:بگیرم|نگیرم|می\s*گیرم)(?=$|[\s.,،؛:!?؟])|(?:^|\s)جا\s*(?:بدم|بدهم|بدیم)(?=$|[\s.,،؛:!?؟])|(?:^|\s)(?:دارم|ندارم)(?=$|[\s.,،؛:!?؟])|(?:پول|حقوق|درآمد|بودجه|پس\s*انداز|خانه|خونه|اتاق|باغ|باغچه|حیاط|ماشین|مغازه|وام|قسط|اجاره|کیک|قالب)\s*(?:ام|م|مان|مون)(?=$|[\s.,،؛:!?؟])|(?:^|\s)(?:قالب|دستور|ظرف|اتاق|خانه|خونه|ماشین|موتور|باغ|باغچه|حیاط|پول|حقوق|بودجه|مغازه|آشپزخانه|آشپزخونه|فر|کیک)\s*(?:ِ\s*)?(?:من|ما)(?=$|[\s.,،؛:!?؟])|(?:^|\s)(?:می\s*|نمی\s*)(?:رسیم|رسم)\s*[?؟]/;
  /* F4 (دورِ ۵، s23/s26): منبعِ واقعیِ خودِ کاربر هم سهم است — «قالبِ من»، «سه نفریم… می‌رسیم؟» (پرسشِ رسیدنِ خودمان، نه مقدارِ محاسبه‌ای ِ کتاب) */
  var FIRST_S = /(?:^|\s)(?:من|خودم)(?=$|[\s.,،؛:!?؟])|(?:^|\s)(?:می\s*|نمی\s*|ب|ن)[ء-یپچژکگ]{2,12}م(?=$|[\s.,،؛:!?؟])|(?:^|\s)(?:دارم|ندارم|هستم|برم|کنم|باشم|خواهم|بگم)(?=$|[\s.,،؛:!?؟])|(?:^|\s)(?:مجهول|پسر|دختر|همکار|همسر|راه)(?:م|ام)(?=$|[\s.,،؛:!?؟])/;
  var QUEST_RE = /[?؟]|(?:^|\s)(?:چند|چقدر|چه\s*قدر|چه\s*مقدار|کدام|بیابید|بیاب|حساب\s*کنید|پیدا\s*کنید)(?=$|[\s.,،؛:!?؟])/;
  var TEXT_IMP = /(?:^|\s)(?:پیدا\s*کنید|بیابید|حساب\s*کنید|به\s*دست\s*آورید|نشان\s*دهید|ثابت\s*کنید)(?=$|[\s.,،؛:!?؟])/;
  var ETHIC_RE = /درستش\s*(?:چیه|چیست)|کار\s*(?:ِ\s*)?درست\s*(?:چیه|چیست|کدام)|اخلاق|وجدان|شریک\s*(?:ِ\s*)?جرم|گزارش\s*(?:بدم|ندم|بدهم)|لو\s*(?:بدم|بدهم)|دروغ\s*(?:بگم|بگویم)|خیانت|قانون\s*چی\s*می\s*گه/;
  var QTY_Q = /(?:چقدر|چه\s*قدر|چه\s*اندازه|چند)\s*(?:تا\s*)?(?:بزرگ|کوچک|بلند|پهن|عمیق|حجم|جا|لیتر|متر|کیلو|گرم|پول|تومن|تومان|ظرفیت)/;
  var LIFE_RE = /(?:^|\s)[بن][ء-یپچژکگ]{1,12}م\s+یا\s+\S|[ء-یپچژکگ]{1,12}(?:م|یم)\s+یا\s+نه(?![ء-یپچژکگ])|تصمیم|شغل|ازدواج|مهاجرت|همسر|رابطه|پیشنهادِ?\s*کار|بمونم|بمانم/;
  /* دورِ ۲۵ (classify P6، D23-30 «STILL» aD2 p1): «یه تصمیم دارم … کلاسِ تقویتیِ ریاضی … چیکار کنم؟» — نامِ یک درس/رشته («ریاضی»، «شطرنج»، «المپیاد») موضوعِ تصمیمِ اوست،
     نه مسئلهٔ کامل‌بیان‌شده با پاسخِ عینی. قابِ تصمیمِ خودش (تصمیم/«چیکار کنم؟»/«برم یا نرم») بر واژهٔ نامِ درس مقدم است، مگر صورت نشانهٔ ریاضیِ دیگری هم داشته باشد
     (نماد، «ثابت کنید»، «معادله»، «مثلث» …). قاعدهٔ پیشین: A.R25_QUARANTINE.natGuess24 */
  var SUBJNAME25 = /ریاضی|هندسه|شطرنج|المپیاد|احتمال/g, DECFRAME25 = /تصمیم|(?:چی|چه)\s*کار\s*کنم|چیکار\s*کنم|(?:^|\s)[بن][ء-یپچژکگ]{1,12}م\s+یا\s+\S|کدوم\s*بهتر|کدام\s*بهتر/;
  function natGuess0(x) {
    if (OBJ_W.test(x) || OBJ_SYM.test(x)) { if (DECFRAME25.test(x) && FIRST_S.test(x) && !OBJ_SYM.test(x) && !TEXT_IMP.test(x) && !OBJ_W.test(x.replace(SUBJNAME25, " "))) return "life"; return "objective"; }
    if (ETHIC_RE.test(x)) return "life";
    if (/\d/.test(x) && PRAC_W.test(x)) { if (STAKE_RE.test(x)) return "practical"; if (QUEST_RE.test(x) && !FIRST_S.test(x)) return "objective"; }
    if (TEXT_IMP.test(x) && !FIRST_S.test(x)) return "objective";
    /* G5 (دورِ ۶، s17): منبعِ خودِ کاربر («مخزن … بسازم»، «باغ»، «انبار») با پرسشِ اندازه/مقدار («چقدر بزرگ؟») مسئلهٔ عملی است حتی بی عدد و حتی وقتی
       «بتنی بسازم یا پلاستیکی؟» شکلِ دوراهی دارد — دوراهی این‌جا بخشی از همان کارِ کمّی است، نه تصمیمِ زندگی */
    if (STAKE_RE.test(x) && QTY_Q.test(x)) return "practical";
    /* G5 (دورِ ۶، s08): معمای سوم‌شخص/جمع با چند عدد و پرسشِ «چطور؟/چند؟» («دو ساعت‌شنی داریم، ۷ و ۱۱ دقیقه … ۱۵ دقیقه چطوری؟») کامل‌بیان‌شده است —
       بی سهمِ خودِ کاربر (اول‌شخصِ مفرد یا منبعِ خودش) و بی شکلِ دوراهی */
    if ((x.match(/\d+(?:[.٫]\d+)?/g) || []).length >= 2 && (QUEST_RE.test(x) || /(?:^|\s)چطور/.test(x)) && !FIRST_S.test(x) && !STAKE_RE.test(x) && !LIFE_RE.test(x)) return "objective";
    if (LIFE_RE.test(x)) return "life";
    return "";
  }
  function natGuess(t) {
    var x = norm(t), qs = [], m, QRE = /«([^«»]{12,})»/g;
    while ((m = QRE.exec(x))) qs.push(m[1]);
    if (qs.length) { var gq = natGuess0(qs.join(" ")); if (gq) return gq; }
    return natGuess0(x);
  }
  /* E2: نوعِ پیشنهادی از صورت (پیش‌انتخاب، نه حکم) — «ثابت کنید/نشان دهید که» ⇒ اثباتی؛ «آیا …؟» یا «… هنوز درست است؟» ⇒ اثبات یا رد کن */
  var PROVE_W = /ثابت\s*(?:کن|کنید|کنیم)|اثبات\s*کن|نشان\s*(?:بده|دهید|بدهید)\s*که|برهان\s*بیاور/;
  var POD_W = /اثبات\s*یا\s*رد|(?:^|[\s«(])آیا\s|(?:درست|برقرار|صادق|صحیح)\s*(?:است|هست|ه|می\s*ماند|میمونه|می\s*مونه)?\s*[?؟]/;
  /* F4 (دورِ ۵، s25/s33): ادعایی که درستی‌اش پرسیده می‌شود هم «اثبات یا رد کن» است — «درسته؟»، «حق داره؟»، «همیشه … میشه»، «فکر کنم … درسته؟»؛
     دوراهیِ تصمیم («برم یا بمونم؟»، «کدوم بهتره؟») نه — آن تصمیم است، نه ادعا */
  var POD_CHAT = /(?:درست|درسته|درسته\s*دیگه|راست|راسته|حق)\s*(?:است|هست|ه|داره|دارد|می\s*گه|میگه)?\s*(?:دیگه|یا\s*نه)?\s*[?؟]|(?:^|\s)همیشه\s[^.؟?!\n]{1,60}\s(?:میشه|می\s*شود|می\s*شه|است|هست)(?=$|[\s.,،؛:!?؟…])|فکر\s*(?:کنم|می\s*کنم)\s[^.؟?!\n]{1,80}(?:درسته|درست\s*است|درسته\s*دیگه)|حدس\s*(?:م|ام|ِ?\s*من)?\s*(?:اینه|این\s*است|این\s*هست)\s*که|حدس\s*می\s*زنم\s*(?:که\s*)?\S/;   // G5 (دورِ ۶، s25): «حدسم اینه که …» ادعایی است که باید ثابت یا رد شود
  var DECIDE_RE = /(?:^|\s)[بن][ء-یپچژکگ]{1,12}م\s+یا\s+\S|کدوم\s*بهتر|کدام\s*بهتر|چی\s*کار\s*کنم|چه\s*کار\s*کنم/;
  function typeGuess(t) { var x = norm(t); if (/اثبات\s*یا\s*رد/.test(x)) return "pod"; if (DECIDE_RE.test(x)) return ""; if (POD_CHAT.test(x)) return "pod"; if (LIFE_RE.test(x) || ETHIC_RE.test(x)) return ""; return POD_W.test(x) ? "pod" : PROVE_W.test(x) ? "prove" : ""; }
  A.liveTypeGuess = typeGuess;
  A.liveNatGuess = natGuess;
  A.R25_QUARANTINE = Object.assign(A.R25_QUARANTINE || {}, { natGuess24: function (t) { var x = norm(t); return OBJ_W.test(x) || OBJ_SYM.test(x) ? "objective" : natGuess(t); } });

  /* ---------- «حکمتِ ضرب‌المثل‌ها» (تور ۱ ِ پولیا، s35): ثبت‌گاهِ کوچکِ گفته‌های اکتشافیِ خودِ کتاب — نقلِ ترجمه (sources/polya_how_to_solve_it/items.json،
     C151–C168)، هر کدام کنارِ همان پرسشی که پشتیبانی می‌کند و در همان مرحله؛ معادلِ فارسیِ عامیانه نه (وفاداری)، و همیشه با حدِ آن (C150: ضرب‌المثل
     قاعدهٔ قطعی نیست و اغلب ضدِ خود را دارد). قلابِ دستیار همین ثبت‌گاه را می‌خواند: A.HEUR_WISDOM (نامِ خنثی، بی نامِ کتاب؛ فیلدِ ph = مرحله/جا) و A.heurWisdom(ph). ---------- */
  var PROV = [
    { id: "C151", ph: "u", t: "کسی که بد می‌فهمد، بد پاسخ می‌دهد", q: "پیش از هر کار: مجهول چیست؟ داده‌ها چیست؟ شرط چیست؟", qp: "پیش از هر کار: فرض چیست؟ حکم چیست؟ هر بخشِ فرض کدام است؟", sec: "§۱" },
    { id: "C152", ph: "goal", t: "قبل از شروع به پایان فکر کن", q: "«حل‌شدن» دقیقاً چه شکلی است — هدف را روشن می‌بینی؟", sec: "§۱" },
    { id: "C153", ph: "will", t: "جایی که اراده‌ای هست، راهی هم هست", q: "چقدر می‌خواهی پیشش ببری — و کوچک‌ترین گامِ بعد چیست؟", sec: "§۱" },
    { id: "C166", ph: "five", t: "پنج دوستِ خوبِ شما چه، چرا، کجا، کی و چگونه هستند", q: "چه؟ چرا؟ کجا؟ کی؟ چگونه؟ — کدام دربارهٔ این مسئله هنوز بی‌پاسخ است؟", sec: "§۵" },
    { id: "C165", ph: "rel", t: "هدف، وسیله را پیشنهاد می‌کند", q: "به مجهول نگاه کن: کدام مسئلهٔ آشنا همین مجهول را داشت؟", qp: "به حکم نگاه کن: کدام قضیهٔ آشنا همین حکم (یا حکمی شبیه) را داشت؟", sec: "§۵" },
    { id: "C154", ph: "incub", t: "سخت‌کوشی مادرِ خوش‌شانسی است", q: "ایدهٔ خوب پس از تلاشِ جدی می‌آید — چه چیزی را جدی آزمودی که حالا کنارش می‌گذاری؟", sec: "§۲" },
    { id: "C155", ph: "p", t: "همهٔ کلیدهای دسته را امتحان کنید", q: "کدام ابزارِ طرح را هنوز نیازموده‌ای — مسئلهٔ مرتبط، کار به عقب، مسئلهٔ کمکی، حرکتی دیگر؟", sec: "§۲" },
    { id: "C157", ph: "p2", t: "دو کمان برای تیراندازی داشته باشید", q: "اگر این طرح نشد، طرحِ دومت چیست؟", sec: "§۲" },
    { id: "C158", ph: "switch", t: "هدفِ ماهیگیری، ماهیگیری نیست بلکه صید است", q: "طرح را عوض می‌کنی — هدف را گم نکرده‌ای؟ طرحِ پیشین را به‌قدرِ کافی آزمودی؟", sec: "§۲" },
    { id: "C163", ph: "back", t: "ترتیبِ اجرا اغلب دقیقاً برعکسِ ترتیبِ اختراع است", q: "آخرین حلقه‌ای که از آخر به عقب نوشتی، نخستین گامِ اجراست؟", sec: "§۳" },
    { id: "C160", ph: "c", t: "یک تأخیرِ عاقلانه راه را امن می‌کند", q: "آماده‌ای این گام را برداری — نه با عجله، نه با تردیدِ بی‌پایان؟", sec: "§۳" },
    { id: "C162", ph: "cobj", t: "پله به پله نردبان بالا می‌رود", q: "روشن می‌بینی که این گام درست است؟ می‌توانی ثابت کنی؟", sec: "§۳" },
    { id: "C161", ph: "want", t: "ما به زودی آنچه را که می‌خواهیم باور می‌کنیم", q: "قوی‌ترین شاهدِ خلافِ همین ادعا چیست — آن را آزمودی؟", sec: "§۳" },
    { id: "C164", ph: "b", t: "با دو لنگر سوار شدن امن است", q: "نتیجه را از راهِ دیگری هم وارسی می‌کنی؟", sec: "§۴" },
    { id: "C168", ph: "new", t: "قارچ‌ها خوشه‌ای می‌رویند", q: "پس از این کشف، اطرافش را بنگر: مسئلهٔ تازه‌ای که از همین برمی‌آید چیست؟", sec: "§۵" }
  ];
  var PROV_LIMIT = "ضرب‌المثل قاعدهٔ قطعی نیست و اغلب ضدِ خود را دارد (C150)";
  A.HEUR_WISDOM = PROV; A.HEUR_WISDOM_LIMIT = PROV_LIMIT;
  /* G5 (دورِ ۶، s03): مسئلهٔ اثباتی مجهول ندارد — همان ضرب‌المثل با پرسشِ «فرض/حکم» (qp) */
  function provOf(ph, pr) { var x = PROV.filter(function (y) { return y.ph === ph; })[0] || null; return x && pr && x.qp ? Object.assign({}, x, { q: x.qp }) : x; }
  A.heurWisdom = provOf;
  function prov(ph, pr) {
    var x = provOf(ph, pr); if (!x) return null;
    return h("p", { class: "small muted lp-prov", "data-prov": x.id, dir: "rtl" }, "حکمتِ ضرب‌المثل‌ها (" + x.sec + "): «" + x.t + "» ⇐ " + x.q + " — قاعدهٔ قطعی نیست؛ فقط یادآورِ همین پرسش.");
  }

  /* ---------- fill-empty: «mode» برای رکوردهای پیشینِ مسئله (یک بار، بی تغییرِ زمانِ رکورد) ---------- */
  var MIGRATED = false;
  A.liveMigrate = function () {
    if (MIGRATED) return 0; MIGRATED = true; var n = 0;
    S.all("eprob", function (r) { return r && !r.mode; }).forEach(function (r) { r.mode = r.live ? "live" : "solved"; S.put(r, { keepTime: true }); n++; });
    /* تور ۱ ِ پولیا (s21): «ثبت‌های تازه» عنوانِ رکورد را از r.title می‌خواند — مسئلهٔ زنده عنوانِ بالایی می‌گیرد (fill-empty) و هرگز خالی نیست */
    /* R2: داورِ رکوردِ پیشین از کارتِ فهمش به خودِ رکورد (یک بار) */
    lives().forEach(function (r) { if (r.p.nat) return; var pg = S.get("eprog_" + r.p.id), u = pg && pg.solve && pg.solve.u && pg.solve.u[1]; if (u && u.done && NAT[u.nat]) { r.p.nat = u.nat; r.p.natBy = "user"; if (u.spatial != null && r.p.spatial == null) r.p.spatial = !!u.spatial; S.put(r, { keepTime: true }); n++; } });
    lives().forEach(function (r) { if (!txt(r.title) || !txt(r.p.title)) { r.p.title = txt(r.p.title) || firstSentence(r.p.statement) || "مسئلهٔ بی‌نام"; r.title = r.p.title; S.put(r, { keepTime: true }); n++; } });
    return n;
  };

  /* ---------- واژه‌ها (کد، نه مدل): «از این داده استفاده کردی؟» و «مسئلهٔ مرتبط» ---------- */
  var STOP = " و در به از که را رو با این آن اون برای یا تا هم اگر من تو او ما شما یک یه است هست بود شد شود می نمی ها های چه چرا کجا کی چطور چگونه باید نباید شاید خیلی کمی هر همه هیچ ولی اما پس بعد قبل حالا الان دارم داری دارد کنم کنی کند کرد کردم کنیم بکنم بشه بشود شده خواهد خواهم نه بله اینکه آیا را چون وقتی خودم خودت چیزی ای ام اند روی ";
  function norm(t) { return String(t == null ? "" : t).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[ً-ْٔ]/g, "").replace(/ۀ/g, "ه").replace(/‌/g, " ")
    .replace(/[۰-۹]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(c); }).replace(/[٠-٩]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".indexOf(c); }).toLowerCase(); }
  function stem(w) { return w.length > 4 ? w.replace(/(?:هایی|های|ها|ترین|تر|یم|ید|ند|ام|ات|اش|مان|تان|شان|ی)$/, "") : w; }
  /* تور ۱ ِ پولیا (s11/s19): جمعِ مکسر به مفرد («نقاط» ⇐ «نقطه»، «اقساط» ⇐ «قسط») تا «از این داده استفاده کردی؟» نامِ داده را در جمعش هم ببیند */
  var BROKEN = { "نقاط": "نقطه", "اعداد": "عدد", "اضلاع": "ضلع", "زوایا": "زاویه", "اقساط": "قسط", "مسائل": "مسئله", "شرایط": "شرط", "ابعاد": "بعد", "ارقام": "رقم", "اشکال": "شکل", "اجزا": "جزء", "اجزاء": "جزء", "حروف": "حرف", "افراد": "فرد",
    "اوقات": "وقت", "منابع": "منبع", "اموال": "مال", "اسناد": "سند", "دلایل": "دلیل", "عوامل": "عامل", "نتایج": "نتیجه", "مراحل": "مرحله", "وسایل": "وسیله", "قوانین": "قانون", "خطوط": "خط", "سطوح": "سطح", "اقوام": "قوم", "مشتریان": "مشتری", "کتب": "کتاب", "دروس": "درس", "علائم": "علامت", "مقادیر": "مقدار" };
  /* «بُعد» (اندازه) با «بعد» (سپس، واژهٔ ایست) یکی نوشته می‌شود: با ضمه، یا پس از عدد («سه بعد»)، همان «ابعاد» است */
  function dimFix(t) { return String(t == null ? "" : t).replace(/بُعد|(?:یک|دو|سه|چهار|[0-9۰-۹])\s*بعد(?![ء-یپچژکگ])/g, function (m) { return m.replace(/بُ?عد$/, "ابعاد"); }); }
  /* دورِ ۱۰ (D5، s28): عددِ چسبیده به اسمِ شمردنی («دوفرزندی» = «دو فرزند») و «بچه» ⇄ «فرزند» یک اسم‌اند — «دو بچه» در «خانواده‌های دوفرزندی» به کار رفته است */
  function numNoun(t) { return String(t == null ? "" : t).replace(/(^|[^ء-یپچژکگ])(یک|دو|سه|چهار|پنج|تک)(فرزند|بچه)/g, "$1$2 $3"); }
  var SYN = { "بچه": "فرزند", "فرز": "فرزند", "فرزندان": "فرزند" };   // پس از ریشه‌یابی («فرزند» ⇐ «فرز»)
  function toks(t) { var o = []; norm(numNoun(dimFix(t))).split(/[^0-9a-zء-يپچژکگی]+/).forEach(function (w) { if (!w || (w.length < 2 && !/\d/.test(w)) || STOP.indexOf(" " + w + " ") >= 0) return; w = stem(BROKEN[w] || w); w = SYN[w] || w; if (o.indexOf(w) < 0) o.push(w); }); return o; }
  function hit(w, tt) { return tt.some(function (x) { return x === w || (w.length >= 4 && x.length >= 4 && (x.indexOf(w) === 0 || w.indexOf(x) === 0)); }); }
  /* دادهٔ d در متنِ t «به کار رفته»؟ در یک بند (جمله/سطر/پاره‌ای میانِ ، ؛ .) دست‌کم نیمی از واژه‌های معنادارِ داده آمده و همان بند آن را
     نفی یا کوچک نکرده — نام بردنِ داده برای کنار گذاشتنش («بی‌فایده است»، «تزئینی است»، «به درد نمی‌خورد»، «مهم نیست»…) به کار بردنش نیست.
     دورِ ۲ ِ تور (R3، s03): اگر داده واژه‌ای دارد که در هیچ دادهٔ دیگری نیست (بخشِ متمایزش، مثلاً «روی مرز» در «نقطه‌ها داخلِ مربع‌اند — شاید روی مرز»)،
     همان بند باید دست‌کم یکی از واژه‌های متمایز را هم داشته باشد — وگرنه واژه‌های مشترک («نقطه»، «مربع») جای خالیِ برهان را پنهان می‌کنند. */
  var NEG = /(?:^|\s)(?:نه|اصلا|هیچ|بی‌ربط|بی ربط|بیربط)(?:\s|$)|مهم\s*نیست|ربطی\s*ندار|لازم\s*نیست|نیازی\s*نیست|اهمیتی\s*ندار|به\s*کار\s*نمی|به\s*درد\s*نمی|بدرد\s*نمی|کاری\s*ندار|نادیده|بی\s*فایده|بیفایده|بی\s*اثر|بیهوده|تزئینی|تزیینی|زینتی|فرقی\s*نمی|اثری\s*ندار|استفاده\s*(?:نمی|نکرد|نکن)|کنار\s*(?:گذاشت|می\s*گذار|بذار|بگذار)|حذف(?:ش)?\s*(?:کرد|می\s*کن)|زائد|زاید|حواس\s*پرت\s*کن/;
  A.liveNeg = function (t) { return NEG.test(norm(t).replace(/\s+/g, " ")); };
  /* تور ۱ ِ پولیا (s35): بازگفتن به زبانِ دیگر هم به کار بردن است — یا نیمی از واژه‌های داده، یا دست‌کم دو واژهٔ معنادارِ مشترک (نه عدد و نه واژهٔ
     عامِ مقدار/زمان) در همان بند — و اگر داده فقط یک واژهٔ متمایز دارد («پس‌انداز ۳۰۰ میلیون»)، همان یک واژه؛ قاعدهٔ نفی همان می‌ماند.
     others (اختیاری): متنِ داده‌های دیگرِ همان مسئله — برای «واژهٔ متمایز». */
  /* F7 (دورِ ۵، s23/s24/s28/s29): (۱) نامِ تک‌حرفیِ لاتین («مسیرِ A/B/C» ⇄ «مماس بر A و B») واژه است؛ (۲) عدد کنارِ اسم («۳۰ پله»، «هر گام ۱، ۲ یا ۳ پله»)
     با خودِ اسم سنجیده می‌شود — عدد به‌تنهایی «واژهٔ متمایز» نیست و در شمارِ «نیمِ واژه‌ها» فقط وقتی می‌آید که داده جز عدد چیزی ندارد؛ (۳) دادهٔ
     فهرست‌وار با برچسب («دستور: ۳ تخم‌مرغ، …») با نامِ برچسبش («همهٔ موادِ دستور») به کار رفته است. */
  function toksM(t) { var o = toks(t); (norm(t).match(/(?:^|[^a-z0-9])([a-z])(?=$|[^a-z0-9])/g) || []).forEach(function (m) { var c = m.slice(-1); if (o.indexOf(c) < 0) o.push(c); }); return o; }
  function mentions(t, d, others) {
    var dt0 = toksM(d); if (!dt0.length) return false;
    var dtw = dt0.filter(function (w) { return !/^\d/.test(w); }), dt = dtw.length ? dtw : dt0;
    var dm = toksSim(d), ot = toks((others || []).join(" ")), dist = dt.filter(function (w) { return !hit(w, ot); });
    var lab = /^\s*([^:：]{2,30})[:：]\s*\S/.exec(String(d || "")), lt = lab ? toks(lab[1]) : [];
    var fd = fmlOne(d);
    return String(t == null ? "" : t).split(/[\n.،؛!?؟:]+|\s(?:ولی|اما)\s/).some(function (cl) {
      var tt = toksM(cl); if (!tt.length || NEG.test(norm(cl).replace(/\s+/g, " "))) return false;
      /* G6 (دورِ ۶، s25): دادهٔ فرمول‌دار («جملهٔ k ام ۱/(k(k+1))») با نمونه‌اش به کار رفته است — همان تابع با جابه‌جاییِ اندیس («۱/((n+1)(n+2))» = f(n+1)) */
      if (fd.length && fmlOne(cl).some(function (g) { return fd.some(function (f) { return fmlInstance(f, g); }); })) return true;
      if (lt.length && lt.every(function (w) { return hit(w, tt); })) return true;
      if (others && dist.length && dist.length < dt.length && !dist.some(function (w) { return hit(w, tt); })) return false;
      return dt.filter(function (w) { return hit(w, tt); }).length >= Math.ceil(dt.length / 2) || (dm.length > 0 && dm.filter(function (w) { return hit(w, tt); }).length >= Math.min(2, dm.length));
    });
  }
  /* فرمول‌های یک‌متغیره (تکه‌ای از نماد و عدد با عملگر و دست‌کم یک حرفِ لاتین، همه یک حرف) ⇐ تابعِ عددی با eqParse */
  function fmlOne(t) {
    return (norm(t).replace(/[−–]/g, "-").match(/[a-z0-9.()+\-*/^×·÷ ]{5,}/g) || []).map(function (c) { return c.trim(); }).filter(function (c) { return /[a-z]/.test(c) && /[\/*^×·÷()]/.test(c) && /\d/.test(c); })
      .map(function (c) { var e = eqParse(c); if (!e) return null; var vs = e.vars.filter(function (v, i, A0) { return A0.indexOf(v) === i; }); return vs.length === 1 ? { f: e.f, v: vs[0] } : null; }).filter(Boolean);
  }
  /* g نمونهٔ f است: g(n) = f(n + c) برای جابه‌جاییِ صحیحِ کوچکِ c ∈ [−۲، ۲] در سه نقطهٔ ناصحیح (برابریِ تصادفی در سه نقطه ناممکن‌گونه است؛ تحملِ گردکردن ۱e-9 نسبی) */
  function fmlInstance(f, g) {
    for (var c = -2; c <= 2; c++) { var ok = [2.37, 5.11, 9.73].every(function (x) { var e1 = {}, e2 = {}; e1[f.v] = x + c; e2[g.v] = x; var a = f.f(e1), b = g.f(e2); return isFinite(a) && isFinite(b) && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a)); }); if (ok) return true; }
    return false;
  }
  A.liveMentions = mentions; A.liveToks = toks;

  /* ---------- داده‌ها: کدام به کار رفت؟ (تیکِ خودت ∪ آمدنِ واژه‌هایش در طرح و گام‌ها) ---------- */
  function uOf(s) { return s.u && s.u[1] && s.u[1].done ? s.u[1] : null; }
  function dataOf(s) { var u = uOf(s); return (u && u.dl) || []; }
  /* بخش‌های شرط (دورِ ۲، R3؛ B086 «از کلِ شرط استفاده کردی؟»): هر سطرِ «شرط» در کارتِ فهم یک بخش است (برای اثباتی: بخش‌های حکم). در طرح و هر گام
     پرسیده می‌شود «کدام بخش را به کار می‌گیرد؟»؛ بخشی که در هیچ‌جا نیامد، در بازنگری با نامش برمی‌گردد. */
  function condParts(s) { var u = uOf(s); return String((u && u.c) || "").split(/\n|؛/).map(txt).filter(function (x) { return x.length >= 2; }); }
  function condUsed(s) {
    var L = live(s), P = condParts(s), o = {}, texts = [];
    ((L.plan && L.plan.cparts) || []).forEach(function (i) { o[i] = "tick"; });
    L.steps.forEach(function (st) { (st.cparts || []).forEach(function (i) { o[i] = "tick"; }); texts.push(st.text, st.proof, st.prem); });
    if (L.plan) texts.push(L.plan.t, L.plan.t2);
    if (L.plan && L.plan.relax && L.plan.relax.on !== "hyp" && L.plan.relax.part !== "" && L.plan.relax.part != null && L.plan.relax.part !== "prove") o[+L.plan.relax.part] = o[+L.plan.relax.part] || "relaxed";
    var all = texts.filter(Boolean).join("\n");
    P.forEach(function (t, i) { if (!o[i] && mentions(all, t, P.filter(function (y, j) { return j !== i; }))) o[i] = "text"; });
    return P.map(function (t, i) { return { i: i, t: t, used: o[i] || "" }; });
  }
  function condTicks(s, idp, sel, legend) {
    var P = condParts(s); if (P.length < 1) return null;
    return h("fieldset", { class: "lp-cticks small" }, h("legend", {}, legend),
      h("div", { class: "row gap wrap" }, P.map(function (t, i) { var id = idp + i; return h("label", { class: "row gap", for: id }, h("input", { type: "checkbox", id: id, checked: sel.indexOf(i) >= 0 ? true : null, onchange: function (e) { var j = sel.indexOf(i); if (e.target.checked && j < 0) sel.push(i); if (!e.target.checked && j >= 0) sel.splice(j, 1); } }), clip(t, 60)); })));
  }
  /* تور ۱ ِ پولیا (s01/s11/s19): داده‌ای که «با دلیل» کنار گذاشته شد (در طرح «لازم نیست» با دلیلِ سه‌واژه‌ای، در قابِ عملی «اثرش ناچیز است» با دلیل،
     یا در بازنگری) رسیدگی‌شده است، نه «به‌کارنرفته». «به کار رفته» فقط یعنی در کارِ خودِ حل آمده: پاسخ‌های طرح، زنجیرهٔ کار به عقب، گام‌ها (متن،
     تکیه‌گاه، برهان، معادله)، مسئلهٔ کمکی، حرکت‌ها، مسئلهٔ مرتبط، معنای نمادها، طرح و پیش‌نویسِ آن.
     دورِ ۲ ِ تور (R3، ۲۰۲۶-۱۰-۱۶): نام بردنِ داده در گفت‌وگو با دستیار دیگر «به کار بردن» نیست (اغلب برای کنار گذاشتنش است: «اون رخ بی‌فایده‌ست») —
     پیش‌تر used = "chat" بود و دروازهٔ «همهٔ داده‌ها» هرگز باز نمی‌شد. */
  function asideMap(s) {
    var L = live(s), o = {}, u = uOf(s);
    ((u && u.dl) || []).forEach(function (x) { if (x.eff === "small" && toks(x.effWhy).length >= 2) o[x.id] = x.effWhy; });
    [(L.plan && L.plan.unused) || {}, (s.b && s.b[1] && s.b[1].unused) || {}].forEach(function (un) { Object.keys(un).forEach(function (k) { if (un[k] && un[k].ans === "skip" && toks(un[k].why).length >= 3) o[k] = un[k].why; }); });
    return o;
  }
  function usedMap(s, pg) {
    var dl = dataOf(s), L = live(s), used = {}, texts = [], u = uOf(s) || {};
    ((pg.tut || {}).plan || []).forEach(function (e) { if (e && e.src === "live" && !e.skip) { (e.data || []).forEach(function (i) { used[i] = "tick"; }); texts.push(e.text); } });
    L.steps.forEach(function (st) { (st.data || []).forEach(function (i) { used[i] = "tick"; }); texts.push(st.text, st.prem, st.proof, st.base); });
    if (L.back) { texts.push(L.back.solved, L.back.before1, L.back.before2, L.back.have); (L.back.chains || []).forEach(function (c) { texts = texts.concat(c.links || []); }); }
    L.aux.forEach(function (a) { texts.push(a.t, a.bridge); });
    L.moves.forEach(function (m) { texts.push(m.why); });
    L.related.forEach(function (x) { texts.push(x.carry, x.map); });
    if (L.seen) texts.push(L.seen.where);
    (u.nota || []).forEach(function (x) { texts.push(x.m); });
    texts.push(L.planDraft);
    if (L.plan) { texts.push(L.plan.t, L.plan.t2, L.plan.rot); Object.keys(L.plan.unused || {}).forEach(function (k) { if (L.plan.unused[k].ans === "use" || L.plan.unused[k].ans === "soft") used[k] = used[k] || "plan"; }); }   // «soft»: هشدارِ واژه‌ای دیده شد و با دلیلِ خودش گذشت (D5)
    var all = texts.filter(Boolean).join("\n");
    dl.forEach(function (d) { if (!used[d.id] && mentions(all, d.t, dl.filter(function (y) { return y !== d; }).map(function (y) { return y.t; }))) used[d.id] = "text"; });
    var as = asideMap(s); dl.forEach(function (d) { if (!used[d.id] && as[d.id]) used[d.id] = "aside"; });
    return used;
  }
  A.liveAside = function (pid) { var pg = pgOf(pid); return asideMap(solOf(pg)); };
  /* «کدام داده به کار رفت؟» با همان معنای صفحه (R3): {id: "tick" | "plan" | "text" | "aside"} — گفت‌وگو هرگز. A.liveUnused(pid) = داده‌های بی‌کار [{id, t}] */
  A.liveUsed = function (pid) { var pg = pgOf(pid), s = solOf(pg); return usedMap(s, pg); };
  A.liveUnused = function (pid) { if (!rec(pid)) return []; var pg = pgOf(pid), s = solOf(pg); return unusedOf(s, pg).map(function (d) { return { id: d.id, t: d.t }; }); };
  function unusedOf(s, pg) { var u = usedMap(s, pg); return dataOf(s).filter(function (d) { return !u[d.id]; }); }
  function dataTicks(s, idp, sel) {
    var dl = dataOf(s); if (!dl.length) return null;
    return h("fieldset", { class: "lp-ticks small" }, h("legend", {}, "از کدام داده‌ها استفاده می‌کند؟ (کد واژه‌هایش را هم در متنت می‌جوید)"),
      h("div", { class: "row gap wrap" }, dl.map(function (d) { var id = idp + d.id; return h("label", { class: "row gap", for: id }, h("input", { type: "checkbox", id: id, checked: sel.indexOf(d.id) >= 0 ? true : null, onchange: function (e) { var i = sel.indexOf(d.id); if (e.target.checked && i < 0) sel.push(d.id); if (!e.target.checked && i >= 0) sel.splice(i, 1); } }), clip(d.t, 60)); })));
  }
  var UNUSED_ANS = [["use", "حالا به کارش می‌برم"], ["skip", "لازم نیست — دلیلش را می‌نویسم"], ["unknown", "نمی‌دانم کجا به کار می‌آید"]];
  /* پولیا: «همهٔ داده‌ها را به کار بردی؟ هر داده را؟» — برای هر دادهٔ به‌کارنرفته با نامش؛ «نمی‌دانم» خودش سرنخ است (عنصرِ غایب) */
  function unusedAsk(list, store, idp, nat) {
    if (!list.length) return null;
    var box = h("div", own({ class: "col gap lp-unused" }), h("h4", {}, "داده‌هایی که هنوز به کار نرفته‌اند"),
      h("p", { class: "small" }, nat === "practical" ? "مسئلهٔ عملی: هر داده لازم نیست — ولی کنار گذاشتن دلیل می‌خواهد (اثرش ناچیز است؟ بیرونِ خطی است که کشیدی؟). داده‌ای که اثرِ محسوس دارد و بی‌کار مانده، سرنخ است." :
        nat === "objective" ? "در مسئلهٔ کامل‌بیان‌شده تقریباً هر داده به کار می‌آید: داده‌ای که بی‌کار مانده اغلب همان عنصرِ گمشدهٔ راه است — «لازم نیست» این‌جا ادعای سنگینی است و دلیل می‌خواهد." :
        "اگر داده‌ای را به کار نبرده‌ای، یا لازم نیست (بگو چرا)، یا همان‌جا سرنخی پنهان است: داده‌ای که بی‌کار مانده اغلب همان عنصرِ گمشدهٔ راه است."));
    list.forEach(function (d) {
      var a = store[d.id] = store[d.id] || { ans: "", why: "" };
      box.appendChild(h("div", { class: "card soft col gap lp-un", "data-d": d.id },
        selF(idp + "a_" + d.id, "از «" + clip(d.t, 80) + "» استفاده کردی؟ اگر نه، چرا؟", UNUSED_ANS, a.ans, function (v) { a.ans = v; }),
        field(idp + "w_" + d.id, "چرا؟ / کجا به کارش می‌بری؟ (یک جمله)", a.why, function (v) { a.why = v; }, 0)));
    });
    return box;
  }
  /* «لازم نیست» دلیل می‌خواهد: دست‌کم سه واژهٔ معنادار، و یک دلیلِ یکسان برای چند داده پذیرفته نیست (بازبینیِ دورِ ۶) */
  function unusedMiss(list, store) {
    var seen = {}, dup = [];
    list.forEach(function (d) { var a = store[d.id]; if (a && a.ans === "skip" && txt(a.why)) { var k = toks(a.why).join(" "); if (seen[k]) dup.push(d); seen[k] = 1; } });
    return list.filter(function (d) { var a = store[d.id]; return !a || !a.ans || (a.ans === "skip" ? toks(a.why).length < 3 || dup.indexOf(d) >= 0 : a.ans !== "use" && txt(a.why).length < 3); }).map(function (d) { return "«" + clip(d.t, 40) + "»"; }); }

  /* ---------- مرحله ---------- */
  var PHN = { u: "فهمِ مسئله", p: "طرح", c: "اجرا روی واقعیت", b: "بازنگری", done: "بسته" };
  function phaseOf(s) {
    var L = live(s);
    if (!uOf(s) || L.reU) return "u";
    if (L.state === "solved" || L.state === "abandoned") return s.b && s.b[1] && s.b[1].done ? "done" : "b";
    if (!(L.plan && L.plan.at)) return "p";
    /* E8 (دورِ ۴، s27): بازنگری‌ای که ایراد یافت و «برگرد به طرح» گفت ⇒ مرحله «طرح» است تا طرح دوباره ثبت شود (livePhase، closure.back و نما یکی) */
    var df = (L.defects || []).filter(function (y) { return !y.resolvedAt; }).pop();
    if (df && df.to === "p" && !(String(L.plan.at) > String(df.at))) return "p";
    return "c";
  }
  A.livePhase = function (pid) { var pg = pgOf(pid); return phaseOf(solOf(pg)); };
  function openStep(s) { var L = live(s); return L.steps.filter(function (x) { return !x.closed; }).pop() || null; }
  function lastClosed(s) { var L = live(s); var c = L.steps.filter(function (x) { return x.closed; }); return c[c.length - 1] || null; }

  /* ---------- ساختن (فرمِ برچسب‌دار — دستیار هم از همین فرم یا live_new می‌سازد) ---------- */
  function firstSentence(t) { var x = txt(String(t == null ? "" : t).split(/[.!?؟\n]/)[0]); return x ? clip(x, 80) : ""; }
  function create(title, statement, kind, extra) {
    extra = extra || {};
    var pid = "pb_l_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    /* E2 (دورِ ۴، s03/s27): نوع از خودِ صورت (پیشنهاد) — فرزندِ بازنگری نوعِ خودش را دارد، نه نوعِ پدر («اگر ۴ نقطه باشد، حکم هنوز درست است؟» ⇒ اثبات یا رد کن) */
    var st0 = String(statement || "").trim(), k0 = A.SOLVE_TYPES && A.SOLVE_TYPES[kind] ? kind : typeGuess(st0) || "find";
    var k = A.SOLVE_TYPES && A.SOLVE_TYPES[k0] ? k0 : "find";
    var ti = clip(txt(title) || firstSentence(st0) || "مسئلهٔ بی‌نام", 120);   // عنوان هرگز خالی نیست (تور ۱، s21)
    var r = { id: "eprob_" + pid, type: "eprob", status: "live", mode: "live", live: true, by: extra.by || "user", title: ti,
      p: { id: pid, title: ti, statement: st0, kind: k, field: "مسئلهٔ زندهٔ من", live: true, stages: [], dead: [], drills: [], lessons: [] } };
    /* داور و فضایی بودن (R2): انتخابِ صریح ⇐ ارث از مسئلهٔ پدر (مسئلهٔ تازهٔ بازنگری، ساختهٔ گفت‌وگو) ⇐ پیشنهادِ کد (پیش‌انتخاب، natBy: "guess") */
    var par = extra.origin && extra.origin.type === "lprob" ? rec(extra.origin.id) : null, parS = par ? solOf(pgOf(par.p.id)) : null;
    /* D1: داورِ صریح (انتخابِ کاربر در فرم، دستیار با nat) ⇐ ارث از پدر ⇐ پیش‌فرضِ «اثباتی/اثبات یا رد کن» (کامل‌بیان‌شده) ⇐ پیشنهادِ کد */
    if (NAT[extra.nat] && extra.natBy !== "guess") { r.p.nat = extra.nat; r.p.natBy = extra.natBy || "user"; }
    else if (par) { r.p.nat = natOf(parS, par); r.p.natBy = "parent"; }
    else if (k === "prove" || k === "pod") { r.p.nat = "objective"; r.p.natBy = "type"; }
    else if (NAT[extra.nat]) { r.p.nat = extra.nat; r.p.natBy = "guess"; }
    else { var gs = natGuess(st0 + " " + ti); if (gs) { r.p.nat = gs; r.p.natBy = "guess"; } }
    if (extra.spatial === true || extra.spatial === false) r.p.spatial = extra.spatial;
    else if (par && spatialOf(parS, par)) { r.p.spatial = true; r.p.spatialBy = "parent"; }
    if (extra.origin) r.origin = extra.origin;
    if (extra.dormant) r.dormant = extra.dormant;
    if (extra.sess) r.sess = extra.sess;
    /* تور ۱ (s34): امید/میلِ کم در آغاز ⇒ «🌱 کوچک‌ترین گامِ بعد» پیش از کارتِ کاملِ فهم */
    if (extra.hope === "low" || extra.hope === "mid" || extra.hope === "high") r.hope = extra.hope;
    /* تور ۱ (s15/s16): مسئلهٔ «برای کسِ دیگری» — کاربر مربی است */
    if (extra.coach) r.coach = { who: clip(txt(extra.coach.who), 60), at: nowISO() };
    if (!extra.sess) fillSrc(r);
    S.put(r);
    var pg = pgOf(pid), s = solOf(pg); s.type = k; s.live.startD = A.today(); S.put(pg);
    return r;
  }
  A.liveCreate = create;
  /* دورِ ۲۰ (RO2، C20-2/D·4): صورتی که دستیار در فرمِ «ساختن» (lpNewS) از پیامِ او پر کرد منبعِ همان پیام را می‌گیرد؛ اگر خودش پس از آن ویرایشش کرد
     منبع «edited» است ⇒ اصلاحِ آن پیام فقط می‌پرسد «این‌جا هم عوض شود؟» */
  function fillSrc(r) {
    try { var st = txt(r.p.statement), best = null, bse = null; if (!st) return;
      S.all("achat", function (x) { return x && (x.fills || []).length; }).forEach(function (se) { (se.fills || []).forEach(function (f) { if (!f || f.sig !== "lpNewS" || !txt(f.val)) return; var v = txt(f.val);
        if ((nz(st) === nz(v) || nz(st).indexOf(nz(v).slice(0, 40)) >= 0 || overlapN(v, st) * 2 >= ctoks(v).length) && (!best || String(f.at) > String(best.at))) { best = f; bse = se; } }); });
      if (!best) return; var m = msgFind(bse, best.src); if (!m) return;
      /* دورِ ۲۱ (R3b/R4، C21-4/C21-16): منبع = پیام(های)ی که متن از آن‌ها آمد (یک span برای هر پیام)، نه پیامِ نوبتی که دستیار در آن پر کرد */
      r.src = srcOfVal(bse, best.val, "stmt") || mkSrc(bse.id, m, "stmt", best.val); if (nz(st) !== nz(best.val)) r.src.edited = true; r.srcMid = r.src.mid;
    } catch (e) { console.warn(e); }
  }
  /* F4 (دورِ ۵، s25): صورتِ تازهٔ همان مسئله (chat_invent ِ هم‌خانواده) نوع را دوباره حدس می‌زند — حدسی که «…درسته؟» شد «اثبات یا رد کن» است.
     فقط تا وقتی کاربر خودش نوع را در کارتِ فهم ثبت نکرده (انتخابِ صریح برنده است). برمی‌گرداند نوعِ تازه یا "". */
  A.liveRetype = function (pid, statement) {
    var r = rec(pid); if (!r) return ""; var pg = pgOf(pid), s = solOf(pg), g = typeGuess(statement);
    if (!g || uOf(s) || r.p.kind === g || r.p.kindBy === "user") return "";
    r.p.kind = g; r.p.kindBy = "guess"; s.type = g;
    if ((g === "prove" || g === "pod") && (!r.p.nat || r.p.natBy === "guess")) { r.p.nat = "objective"; r.p.natBy = "type"; }
    S.put(r); S.put(pg); return g;
  };
  /* تور ۱ (s21): ساختن از فرمِ «🔭» مسئله را به سشنِ جاریِ دستیار می‌بندد (ASSIST.cur().lprob) — همان کاری که live_new می‌کند؛ صادر شده تا دستیار هم صدایش بزند */
  /* سشن ⇄ مسئله (R1/R2، دورِ ۲): سشنی که مسئلهٔ زندهٔ بازی (نه بسته‌شده) دارد، به مسئلهٔ دیگری بسته نمی‌شود مگر کاربر خودش عوض کند (opts.force:
     رفتن به صفحهٔ مسئلهٔ دیگر، «این گفت‌وگو دربارهٔ آن مسئله است»). پیش‌تر ساختنِ مسئلهٔ دوم پیوندِ سشنِ مسئلهٔ اول را بی‌صدا جابه‌جا می‌کرد.
     برمی‌گرداند: true (بسته شد یا از پیش همین بود) | false (سشن نیست، مسئله نیست، یا سشن مسئلهٔ بازِ دیگری دارد). */
  function openPid(pid) { var r = rec(pid); if (!r) return false; var pg = S.get("eprog_" + pid); if (!pg || !pg.solve) return true; return phaseOf(solOf(pg)) !== "done"; }
  A.liveBindSession = function (pid, sess, opts) {
    var AS0 = A.ASSIST, se = sess || (AS0 && typeof AS0.cur === "function" ? AS0.cur() : null);
    if (!se || !rec(pid)) return false;
    if (se.lprob === pid) return true;
    if (se.lprob && se.lprob !== pid && openPid(se.lprob) && !(opts && opts.force)) return false;
    se.lprob = pid; se.lprobAt = bindLog(se, pid); try { S.put(se); } catch (e) { }
    return true;
  };
  /* M1 (دورِ ۱۳): دفترِ موضوع‌های سشن (lprobLog) — هر بار سشن به مسئله‌ای بسته یا از آن باز می‌شود: کدام مسئله، کی، و آیا در نوبتِ دستیارِ همین سشن (کنشِ او:
     live_new، کلیکِ «ساختن» در فرم) — پنجرهٔ «کدام پرسش کمک کرد؟» از همین دفتر. فقط افزودنی؛ lprob/lprobAt همان می‌مانند. ثبت‌های پیش از نخستین پیامِ ماندهٔ
     سشن کنار می‌روند جز واپسینشان (موضوعِ آغازِ پیام‌های مانده) */
  function bindLog(se, p) {
    var AS0 = A.ASSIST, ai = false; try { ai = !!(AS0 && typeof AS0.busy === "function" && AS0.busy() && AS0._turnSession && AS0._turnSession.id === se.id); } catch (e) { }
    var at = nowISO(), m0 = (se.msgs || []).filter(function (m) { return m && m.at; })[0], f0 = m0 ? String(m0.at) : "", Lg = (se.lprobLog || []).filter(Boolean);
    if (f0) { var keep = -1; Lg.forEach(function (e, i) { if (String(e.at || "") < f0) keep = i; }); Lg = Lg.filter(function (e, i) { return String(e.at || "") >= f0 || i === keep; }); }
    Lg.push({ p: p || "", at: at, ai: ai }); se.lprobLog = Lg; return at;
  }
  A.liveUnbindSession = function (sess) { if (!sess || !sess.lprob) return false; bindLog(sess, ""); delete sess.lprob; delete sess.lprobAt; try { S.put(sess); } catch (e) { } return true; };
  /* مسئلهٔ بازی که سشن به آن بسته است (یا null): قلاب‌ها با همین «مسئلهٔ زندهٔ این سشن» را همیشه می‌آورند، بی شرطِ واژهٔ مشترک */
  A.liveSessionPid = function (sess) { var pid = sess && sess.lprob; return pid && rec(pid) && openPid(pid) ? pid : null; };
  A.liveLinkSession = A.liveBindSession;   // نامِ صادرشده برای دستیار (live_new) و قلاب‌های بیرونی
  var NEW = { title: "", statement: "", kind: "find", nat: "", hope: "", coach: false, who: "" };
  var HOPE = [["high", "زیاد — می‌خواهم و امید دارم"], ["mid", "کمی"], ["low", "کم — دلسردم یا حوصله‌اش را ندارم"]];
  A.liveNewPanel = function () {
    var box = h("section", { class: "card col gap lp-new", dir: "rtl" }, h("h2", {}, "🔭 مسئلهٔ حل‌نشدهٔ خودم"),
      h("p", { class: "small" }, "تصمیمی که باید بگیری، پروژه‌ای که گیر کرده، پرسشی فکری که جوابش را نمی‌دانی — پاسخ لازم نیست. همان تونلِ حل (فهم ⇐ طرح ⇐ اجرا ⇐ بازنگری) این بار روی واقعیت: هر گامِ واقعی پیش از انجام یک پیش‌بینی دارد و روزِ موعدش در «امروز» برمی‌گردد تا ببینی چه شد. داور نه صفحه است نه هوش مصنوعی: واقعیت و داوریِ خودت."));
    box.appendChild(field("lpNewT", "عنوانِ کوتاهِ مسئله", NEW.title, function (v) { NEW.title = v; }, 0, "مثلاً «پیشنهادِ کارِ دوم را بپذیرم یا نه؟»"));
    /* R2: پیشنهادِ کد (از صورت؛ «اثباتی/اثبات یا رد کن» ⇐ کامل‌بیان‌شده) همان‌جا پیش‌انتخاب می‌شود و دیده می‌شود — کاربر عوضش می‌کند؛ پیش‌فرضِ بی‌صدای «life» نیست */
    var natHint = h("p", { class: "small muted lp-newnathint", "aria-live": "polite" });
    function natSync() {
      var sel0 = box.querySelector("#lpNewNat"); if (!sel0) return;
      /* E2: نوعِ پیشنهادی از صورت (تا کاربر خودش نوع را برنگزیده) — «آیا…؟» ⇒ اثبات یا رد کن، «ثابت کنید» ⇒ اثباتی */
      if (!NEW.kindSet) { NEW.kind = typeGuess(NEW.statement + " " + NEW.title) || "find"; var ts0 = box.querySelector("#lpNewType"); if (ts0) ts0.value = NEW.kind; }
      if ((NEW.kind === "prove" || NEW.kind === "pod") && !NEW.natSet) { NEW.nat = "objective"; NEW.natAuto = true; }   // D1: پیش‌فرض، نه قفل
      else if (!NEW.natSet) { NEW.nat = natGuess(NEW.statement + " " + NEW.title); NEW.natAuto = !!NEW.nat; }
      sel0.value = NEW.nat || "";
      natHint.textContent = NEW.natAuto && NEW.nat && (NEW.kind === "prove" || NEW.kind === "pod") ? "پیش‌انتخاب: «" + NAT[NEW.nat].fa.split(" — ")[0] + "» (داورِ حکم برهان است) — اگر فرضیه‌ای دربارهٔ زندگیِ خودت است که برهان ندارد («… برای من درست است؟»)، «زندگی» را برگزین." : NEW.natAuto && NEW.nat ? "پیش‌انتخابِ کد از صورتت: «" + NAT[NEW.nat].fa.split(" — ")[0] + "» — اگر نیست، عوضش کن." : !NEW.nat ? "داور را خودت برگزین (کد از صورت چیزی پیشنهاد نکرد)." : "";
    }
    box.appendChild((A.MATH ? A.MATH.attach : Object)(field("lpNewS", "مسئله را همان‌طور که هست بنویس: چه می‌خواهی و چه چیزی آن را سخت می‌کند (پاسخ لازم نیست)", NEW.statement, function (v) { NEW.statement = v; natSync(); }, 4)));   // INF1: پیش‌نمایشِ فرمول (a39)
    box.appendChild(U.typeSel("lpNewType", NEW.kind, function (v) { NEW.kind = v; NEW.kindSet = true; natSync(); }));
    box.appendChild(selF("lpNewNat", "داورِ این مسئله کیست؟", Object.keys(NAT).map(function (k) { return [k, NAT[k].fa]; }), NEW.nat, function (v) { NEW.nat = v; NEW.natSet = !!v; NEW.natAuto = false; natSync(); }));
    box.appendChild(natHint);
    box.appendChild(selF("lpNewHope", "الان چقدر امید یا میل داری که پیشش ببری؟ (اختیاری)", HOPE, NEW.hope, function (v) { NEW.hope = v; }));
    var whoBox = h("div", { class: NEW.coach ? "" : "hidden" }, field("lpNewWho", "او کیست؟ (نام یا نسبت — مثلاً «پسرم»، «شاگردم»)", NEW.who, function (v) { NEW.who = v; }, 0));
    box.appendChild(h("label", { class: "row gap small", for: "lpNewCoach" }, h("input", { type: "checkbox", id: "lpNewCoach", checked: NEW.coach ? true : null, onchange: function (e) { NEW.coach = e.target.checked; whoBox.classList.toggle("hidden", !NEW.coach); } }),
      "این مسئلهٔ کسِ دیگری است و من مربی، معلم یا والدش هستم (پاسخ را نمی‌گویم؛ پرسش می‌پرسم)"));
    box.appendChild(whoBox);
    var out = h("div", { "aria-live": "polite", class: "small" });
    box.appendChild(h("button", { class: "btn lp-create", type: "button", onclick: function () {
      if (txt(NEW.statement).length < 10 || (txt(NEW.title) && txt(NEW.title).length < 3)) { out.textContent = "عنوان و صورتِ مسئله را بنویس (صورت دست‌کم یک جملهٔ کامل)."; A.toast(out.textContent, "bad"); return; }
      if (NEW.coach && txt(NEW.who).length < 2) { out.textContent = "بنویس مسئلهٔ چه کسی است (نام یا نسبت)."; A.toast(out.textContent, "bad"); return; }
      var r = create(NEW.title, NEW.statement, NEW.kind, { nat: NEW.nat, natBy: NEW.natAuto ? "guess" : "user", hope: NEW.hope, coach: NEW.coach ? { who: NEW.who } : null }); NEW = { title: "", statement: "", kind: "find", nat: "", hope: "", coach: false, who: "" };
      A.liveBindSession(r.p.id);
      A.toast(r.hope === "low" ? "مسئله ساخته شد؛ با کوچک‌ترین گام شروع کنیم." : "مسئله ساخته شد؛ اول بفهمیمش."); A.go("lprob", r.p.id, "u");
    } }, "ساختنِ مسئلهٔ حل‌نشده"));
    box.appendChild(out);
    natSync();
    var wrap = h("div", { class: "col gap" }, box);
    var ls = A.liveListSection(true); if (ls) wrap.appendChild(ls);
    return wrap;
  };
  A.liveInjectNote = function () {
    return h("p", { class: "card soft small lp-injnote", dir: "rtl" }, "پاسخش را هنوز نمی‌دانی (تصمیم، پروژه، پرسشِ باز)؟ این‌جا برای مسئلهٔ حل‌شده است. ",
      h("button", { class: "btn sm ghost", type: "button", onclick: function () { A.go("e_prob", null, "live"); } }, "🔭 مسئلهٔ حل‌نشدهٔ خودم"));
  };
  function nextInfo(r) {
    var pg = S.get("eprog_" + r.p.id), s = pg && pg.solve; if (!s) return "تازه";
    solOf(pg); var ph = phaseOf(s), o = openStep(s), t = A.today();
    return PHN[ph] + (o ? " · گامِ جاری: «" + clip(o.text, 40) + "» — وارسی " + (o.due <= t ? "امروز" : A.fdate(o.due)) : "");
  }
  A.liveListSection = function (always) {
    A.liveMigrate();
    var L = lives(); if (!L.length && !always) return h("p", { class: "small muted lp-listcta", dir: "rtl" }, "مسئلهٔ واقعیِ حل‌نشده‌ای داری؟ ", h("button", { class: "linkish", type: "button", onclick: function () { A.go("e_prob", null, "live"); } }, "🔭 مسئلهٔ حل‌نشدهٔ خودم"));
    if (!L.length) return null;
    var t = A.today();
    return h("section", { class: "card lp-list", dir: "rtl" }, h("h2", {}, "🔭 مسئله‌های حل‌نشدهٔ خودم (" + fa(L.length) + ")"),
      h("div", { class: "col gap" }, L.map(function (r) {
        var dorm = r.dormant && r.dormant > t && !r.woke;
        return h("div", { class: "card soft lp-item", "data-pid": r.p.id, "data-lp-kind": A.liveNature(r.p.id) }, h("div", { class: "row between wrap" },
          h("button", { class: "linkish", type: "button", onclick: function () { A.go("lprob", r.p.id); } }, h("strong", {}, r.p.title)),
          h("span", { class: "row gap wrap" }, r.origin && r.origin.type === "lprob" ? h("span", { class: "chip" }, "ساختهٔ خودت در بازنگری") : null, dorm ? h("span", { class: "chip lp-dorm" }, "برمی‌گردد " + A.fdate(r.dormant)) : h("span", { class: "chip" }, nextInfo(r)))),
          h("p", { class: "small" }, clip(r.p.statement, 200)));
      })));
  };

  /* ---------- فهم (کارتِ فهمِ همان تونل، با فهرستِ داده‌ها) ---------- */
  function wholeWhy(d, r) {
    var o = [], one = txt(d.one), st = txt(r.p.statement);
    if (one.length < 3) o.push("«کلِ مسئله در یک جمله» را بنویس");
    else {
      if (A.kNearCopy && A.kNearCopy(one, st)) o.push("جملهٔ کل تقریباً رونوشتِ صورت است — آن را به زبانِ خودت و بی‌جزئیات بگو");
      /* دورِ ۲ (R4): «کوتاه‌تر از صورت» برداشته شد — صورتِ بسیار کوتاه بازگفتِ درستِ هم‌اندازه دارد؛ فقط رونوشتِ تقریبی ممنوع است */
      /* A13 (s37): نشانه‌ای که به رقم چسبیده («؟۴۸۷؟» در معمای رقمی، «۱.۵») پایانِ جمله نیست؛ پایانِ جمله = نشانه و سپس فاصله */
      if (/[.!?؟]\s+\S/.test(one.replace(/[.!?؟\s]+$/, "").replace(/[.!?؟](?=[0-9۰-۹٠-٩])|([0-9۰-۹٠-٩])[.!?؟]/g, "$1"))) o.push("فقط یک جمله");
    }
    if (txt(d.why).length < 3) o.push("«چرا می‌خواهی حلش کنی» را بنویس");
    return o;
  }
  var UD = {};
  /* تور ۱ ِ پولیا — افزوده‌های کارتِ فهم (همه در همان s.u[1]؛ رکوردِ پیشین بی این فیلدها همان رفتارِ پیشین را دارد):
     • داورِ مسئله (nat) و تمایزِ «کامل‌بیان‌شده / عملی» (B093/B094/B098)، با قابِ عملی (A.KPRAC_KEYS + A.measurableCheck) برای مسئلهٔ عملی؛
       «کدام داده‌ها اثرِ محسوس دارند؟» برای هر داده، و کنار گذاشتن با دلیل (= رسیدگی‌شده، نه «به‌کارنرفته»).
     • مسئلهٔ یافتنی: «آیا شرط برآوردنی است؟ اصلاً مجهولی هست؟»؛ «کافی است» با یک داده یا با داده‌ای که هنوز معلوم نیست ⇒ چالش.
     • جدولِ نمادگذاری (نماد | معنا) با وارسیِ «یک نماد برای دو چیز» (ممنوع، B247) و «دو نماد برای یک چیز» (هشدار، B248)؛ کارتِ شکل برای مسئلهٔ
       فضایی: «فرض کن ساخته شده» (B128)، هشدارِ شکلِ خاص (B134)، و نام‌ها روی شکل.
     • فهمِ دوباره ⇒ مقایسهٔ بیان‌ها: هم‌ارز / گسترده‌تر / باریک‌تر / دیگر (داوریِ خودت، ثبت و نمایش).
     • حدس: ۱۰۰٪ یا «هیچ چیز ردش نمی‌کند» ⇒ «چه چیزی حدست را رد می‌کند؟ آن را بیازما»؛ حدسِ «دوست دارم درست باشد» با اطمینانِ ≥ ۸۰٪ ⇒ «اثبات
       یا رد کن» + قوی‌ترین شاهدِ خلاف + پروندهٔ کارخانه (همان مسیرِ ادعا ⇐ پرونده). ابزارهای حدس کامل (جدول، تفاضل‌ها، فرمول، رقیب‌ها، قیاس).
     • خودداوریِ ۰/۱/۲ پس از «ثبتِ فهم» در پیش‌نویس می‌ماند (gradePending) — با بازسازیِ صفحه گم نمی‌شود. */
  var SAT = [["yes", "بله — دست‌کم یک پاسخ هست"], ["no", "نه — شرط برآوردنی نیست (مسئله پاسخ ندارد)"], ["unknown", "هنوز نمی‌دانم"]];
  var SAT_L = "آیا شرط برآوردنی است — اصلاً مجهولی هست که همهٔ شرط را برآورد؟";
  var SAT_POD = "آیا فرض برآوردنی است — اصلاً موردی هست که همهٔ فرض را برآورد (وگرنه حکم تهی است)؟";
  /* E3 (دورِ ۴، s05): «اثبات یا رد کن» ِ زندگی برهان ندارد — «حکم تهی» و «اثباتی» واژهٔ ریاضی‌اند؛ فرضیهٔ زندگی با موقعیت‌های واقعی سنجیده می‌شود */
  var SAT_POD_LIFE = "آیا موقعیتی واقعی هست که همهٔ فرضت در آن برقرار باشد — وگرنه فرضیه چیزی را نمی‌سنجد؟";
  var SAT_POD_OPTS = [["yes", "بله — دست‌کم یک مورد همهٔ فرض را دارد"], ["no", "نه — هیچ موردی همهٔ فرض را ندارد"], ["unknown", "هنوز نمی‌دانم"]];
  /* G5 (دورِ ۶، s10): «اثبات یا رد کن» که خودش پرسشِ وجود است («آیا چیدمانی هست که همهٔ قوانین را برآورد؟») حکمی با فرض ندارد که «تهی» شود —
     پرسشِ پولیا همان «شرط برآوردنی است؟» است */
  var EXIST_Q = /(?:^|\s)آیا\s[^؟?]{0,120}(?:هست|هستند|وجود\s*دارد|وجود\s*داره|داریم|پیدا\s*می\s*شود|میشه|می\s*شه|می\s*شود)\s*(?:که|[؟?])|(?:راهی|چیدمانی|موردی|جوابی|پاسخی|عددی|ترتیبی)\s+(?:هست|وجود\s*دارد)/;
  function existQ(st) { return EXIST_Q.test(norm(st)); }
  function satLabel(ty, nat, st) { return ty === "pod" ? (nat !== "objective" ? SAT_POD_LIFE : existQ(st) ? SAT_L : SAT_POD) : SAT_L; }
  var EFF = [["big", "اثرِ محسوس دارد"], ["small", "اثرش ناچیز است — با دلیل کنارش می‌گذارم"]];
  var RESTATE = [["eq", "هم‌ارز — همان مسئله به بیانِ دیگر"], ["wider", "گسترده‌تر — مسئلهٔ کلی‌تر (شرط یا قیدی کمتر)"], ["narrower", "باریک‌تر — مسئلهٔ خاص‌تر (شرط یا قیدی بیشتر)"], ["other", "مسئلهٔ دیگری شد"]];
  var TEST_COST = /هزینه|گران|خطر|ریسک|وقت|زمان|پول|آسیب|ضرر|برگشت\s*ناپذیر|جبران\s*ناپذیر|در\s*دسترس|دسترسی|ناممکن|غیرممکن|نمی\s*شود\s*(?:آزمود|امتحان)|اخلاقی|قیمت|سلامت|جان/;
  var IFREF = ["حدس را کنار می‌گذارم یا اصلاحش می‌کنم", "آزمون را نادیده می‌گیرم چون حدسم قوی است", "حدس را بی‌تغییر نگه می‌دارم و دیگر نمی‌آزمایم"];
  var GWANT = [["yes", "بله — دوست دارم درست باشد"], ["no", "نه"], ["neutral", "فرقی نمی‌کند"]];
  var FIGGEN = [["general", "عمومی — ویژگیِ اضافه‌ای (تساوی، قائمه، تقارن) که شرط نگفته ندارد"], ["special", "خاص — ویژگی‌ای دارد که شرط نگفته"]];
  var UNKNOWNISH = /نمی[‌\s]?دانم|نمی[‌\s]?دونم|معلوم\s*نیست|نامعلوم|هنوز|باید\s*بپرسم|مطمئن\s*نیستم|شاید|[?؟]/;
  var NOREF = /هیچ\s*(?:چیز|چیزی)?\s*(?:رد|نمی)|نمی[‌\s]?(?:تواند|تونه)\s*رد|رد\s*نمی|ردش\s*نمی|محال|غیرممکن|غیر\s*ممکن/;
  /* فقط پیشنهاد (R2): تیکِ «فضایی» را خودِ کاربر می‌زند؛ «حجم» یا «چیدمان» آن را خودکار روشن نمی‌کنند (چیدمانِ مهمان‌ها فضایی نیست) */
  var SPATIAL = /(?:^|[^ء-یپچژکگ])(?:شکل|مثلث|دایره|زاویه|مساحت|حجم|مکعب|استوانه|کره|قطر|ضلع|ارتفاع|نقشه|اتاق|ابعاد|چیدمان|فضای|مماس|مسیر|حوض)|(?:^|\s)جا\s*(?:می|نمی)?\s*(?:شه|شود|بشه|گیرد|بگیرد)(?![ء-یپچژکگ])/;
  /* F4 (دورِ ۵، s10): معمای نشستن («۹ نفر، سه میزِ سه‌نفره… کنارِ…»، «چیدمان»ِ آدم‌ها روی صندلی) ترتیب است نه شکل و اندازه — «چیدمان/کنار» آن‌جا فضایی نمی‌کند */
  var SEAT_RE = /میز|صندلی|نشستن|بنشینند|بشینن|بشینند|می\s*نشینند|ردیف|نفره(?![ء-یپچژکگ])/;
  function spatialGuess(t) { var x = norm(t); if (SEAT_RE.test(x)) x = x.replace(/چیدمان|ابعاد/g, " "); return SPATIAL.test(x); }
  A.liveSpatialGuess = spatialGuess;
  /* A6 (دورِ ۳، s22): «برآوردنی؟ بله / کافی است» با دلیلی که خودِ مجهول را پیش‌فرض می‌گیرد («فقط سه نفر کلید داشتند پس کارِ یکی از آن‌هاست») —
     دلیلی که نتیجه‌ای دربارهٔ مجهول اعلام می‌کند (پس، بنابراین، حتماً، معلوم است…) یا خودِ مجهول را نام می‌برد، دوری است مگر داده‌ای آن را بگوید */
  /* E4 (دورِ ۴، s19/s24/s29): «معلوم است/مشخص است» در فارسی بیشتر یعنی «داده شده» («تعدادِ پله‌ها معلوم است»)، نه «پیداست که» — از نشانه‌های نتیجه‌گیری
     بیرون رفت. دوری یعنی دلیل مقدار یا هویتِ مجهول را اعلام کند («پس کارِ یکی از آن‌هاست»، «جواب همان ۵ است»)، نه این‌که فقط واژهٔ مجهول را بیاورد
     («سه شرطِ مماس برای مرکز و شعاع» دوری نیست). */
  var CIRC_RE = /(?:^|\s)(?:پس|بنابراین|بنابرین|لابد|حتما|حتماً|قطعا|قطعاً|مسلما|مسلماً)(?=\s)|واضح\s*است|واضحه|کار\s*(?:یکی|خود)/;
  var ASSERT_RE = /(?:^|\s)(?:همان|همون|خود)(?=\s)|=|(?:^|\s)(?:جواب|پاسخ|مجهول)(?:ش|اش)?\s*(?:همان|است|هست|=|می\s*شود|میشه|می\s*شه)|(?:کار|تقصیر|گناه)\s*[ء-یپچژکگ]+\s*(?:است|ه|بود)(?=$|\s|[.,،؛])/;
  function circular(why, unk) { var w = txt(why); if (!w) return false; var x = norm(w); return CIRC_RE.test(x) || (toks(unk).length > 0 && mentions(w, unk) && ASSERT_RE.test(x)); }
  var EMPTY_W = " هیچ هیچی چیز چیزی نمی دانم دونم ندارم نه نیست بیرون نمی ذارم گذارم دلم خواد خواهد دقیق باشه باشد کاملا همه همش ";
  var ALLKEEP_RE = /هیچ\s*(?:چیز|چیزی|چی|چیو|کدوم|کدام)?\s*(?:رو|را|ی\s*رو)?\s*(?:بیرون|کنار)\s*(?:نمی|نم)|هیچی\s*(?:رو|را)?\s*(?:بیرون|کنار)|همه\s*(?:ی|ٔ)?\s*[^.؟?!\n،]{0,30}(?:مهم|لازم|ضروری)\s*(?:ه|است|ان|اند|هستن|ند)?(?=$|[\s.,،؛:!?؟…])|همه\s*(?:را|رو|چیز\s*(?:را|رو)?)\s*نگه/;
  var NOLINE_RE = /هیچ|همه\s*(?:را|رو)?\s*نگه|نمی\s*(?:ذارم|گذارم)/, APPROX_RE = /[0-9]|٪|درصد|±|حدود|تقریب|کمتر|بیشتر|تا\s|خطا|اختلاف|بس\s*است|بسه|(?:^|\s)(?:یک|یه|دو|سه|چهار|پنج|شش|هفت|هشت|ده|بیست|سی|صد|هزار|نیم|نصف|ربع|ثلث)(?=\s|$)|لازم\s*نیست|کیفی/;   // E4: «ده سانت»، «نصف خانوارها»، «±۱۰٪»
  /* E4 (دورِ ۴، s22): مجهولِ کیفی (چه کسی؟ کدام؟) تقریبِ عددی ندارد — «تقریب لازم نیست — مجهول کیفی است» پاسخِ درست است */
  var QUAL_UNK = /(?:^|\s)(?:چه\s*کسی|کی|کسی\s*که|کدام|کدوم|کدامیک|چه\s*چیزی|چرا|آیا)(?=\s|$)|مقصر|متهم|فاعل|هویت/;
  function suffShaky(items) { return items.length === 1 || items.some(function (x) { return UNKNOWNISH.test(norm(x.t)); }); }
  function suffChalQ(items) { var un = items.filter(function (x) { return UNKNOWNISH.test(norm(x.t)); }); return items.length === 1 ? "با همین یک داده مجهول معین می‌شود؟ چطور؟" : "گفتی کافی است، ولی «" + clip(un[0] ? un[0].t : "", 50) + "» هنوز معلوم نیست — بی آن مجهول معین می‌شود؟ چطور؟"; }
  /* E4 (دورِ ۴ ِ تور، تصمیمِ R4): وارسی‌ای که ممکن است از واژه‌ها اشتباه کند (دوری، تقریب، «کجا خط می‌کشی»، واحدها، «کافی است» با دادهٔ نامعلوم، حالتِ حدی،
     نزدیک‌به‌رونوشت) هشدار می‌دهد، سد نمی‌کند: یک بار چالشش را نشان می‌دهد و «ثبت با همین — دلیل» (یک خط، ذخیره‌شده) پیشنهاد می‌کند؛ فقط وارسیِ محتوایی
     (فیلدِ خالی، یک نماد برای دو چیز، داوریِ صریحِ خودِ کاربر) سد می‌کند. soft = [[کلید، پیام]]؛ گذر ⇒ {keys, why}. */
  /* دورِ ۱۱ (K6، s22 c13، s26 c5، پروبِ p26): «هنوز نه» ِ سخت (فیلدِ خالی، پاسخِ دوباره) و هشدارهای حدسی جدا نگه داشته می‌شوند — d.softMsgs همین هشدارها،
     d.softHard موردهای سخت که هم‌زمان مانده‌اند؛ متنِ «حدس زده شده… دلیل بنویس» فقط بالای فهرستِ خودش و کنارِ همان فیلدِ دلیل است، و اگر موردِ سختی هم
     مانده، صریح می‌گوید که دلیل فقط از هشدارها می‌گذرد */
  function softGate(d, soft, miss) {
    d.softHard = miss.slice();
    if (!soft.length) { d.softShow = false; d.softMsgs = []; return null; }
    d.softMsgs = soft.map(function (x) { return x[1]; });
    d.softSeen = d.softSeen || []; var seen = soft.every(function (x) { return d.softSeen.indexOf(x[0]) >= 0; });
    if (seen && toks(d.softWhy).length >= 2) { d.softOk = true; return { keys: soft.map(function (x) { return x[0]; }), why: txt(d.softWhy), at: nowISO() }; }
    d.softOk = false;
    soft.forEach(function (x) { if (d.softSeen.indexOf(x[0]) < 0) d.softSeen.push(x[0]); miss.push(x[1]); });
    d.softShow = true; return null;
  }
  /* پیامِ کوتاهِ toast: سخت‌ها و هشدارهای حدسی جدا و با نامِ خودشان (هرگز یک فهرستِ آمیخته زیرِ «اول این‌ها») */
  /* دورِ ۳۴ (disp34، C33-6 s25 «هنوز نه: «… حدستان …» ¦ اول این‌ها: «… حدست …»»): نامِ فیلدِ خودِ صفحه در گیومه به ضمیرِ گفت‌وگو (گذرگاهِ ضمیر درونِ «…» را حرفِ او می‌شمرد
     و دست نمی‌زد) — فقط برچسب‌های خودِ صفحه، با همان AS.regSys. راهِ پیشین: Q31.DS34_REG */
  function lab34(m) { var AS0 = A.ASSIST || {}, x = String(m == null ? "" : m); if ((A.Q31 || {}).DS34_REG || !AS0.regSys || !AS0.cur) return m;
    try { var se = AS0.cur(), q = /^«([^«»]*)»$/.exec(x.trim()); return q ? "«" + AS0.regSys(se, q[1]) + "»" : AS0.regSys(se, x); } catch (e) { return m; } }
  function missToast(d, miss, where) { var hd = hardOf(d, miss).map(lab34), sm = d.softShow ? (d.softMsgs || []) : [];
    return (hd.length ? "اول این‌ها: " + hd.join("، ") : "") + (sm.length ? (hd.length ? " — جدا از آن، " : "") + "هشدارهای حدسی (" + where + "؛ ثبت با همین — دلیل): " + sm.join("، ") : ""); }
  function hardOf(d, miss) { var sm = d.softShow ? (d.softMsgs || []) : []; return (miss || []).filter(function (m) { return sm.indexOf(m) < 0; }); }
  function softField(id, d, fn) {
    var hard = (d.softHard || []).length, msgs = d.softMsgs || [];
    return h("div", { class: "card soft col gap lp-softgate" },
      h("p", { class: "small" }, (hard ? "جدا از «هنوز نه» ِ بالا، " : "") + "این هشدارها از واژه‌ها حدس زده شده‌اند و ممکن است این‌جا به جا نباشند:"),
      msgs.length ? h("ul", { class: "small lp-softlist" }, msgs.map(function (m) { return h("li", {}, m); })) : null,
      h("p", { class: "small" }, d.softOk && hard ? "دلیلت برای همین هشدارها پذیرفته شد؛ ثبت فقط منتظرِ موردهای «هنوز نه» است." :
        "اگر پس از دیدنشان همین را می‌خواهی، یک خط دلیل بنویس و ثبت کن (دلیلت ذخیره می‌شود)" + (hard ? " — این دلیل فقط از همین هشدارها می‌گذرد؛ موردهای «هنوز نه» را باید خودت کامل کنی." : ".")),
      field(id, "ثبت با همین — دلیل:", d.softWhy || "", function (v) { d.softWhy = v; if (fn) fn(v); }, 0));
  }
  /* جای پیامِ «هنوز نه»: سخت‌ها در یک بند، و کارتِ هشدارهای حدسی با فیلدِ دلیلش درست زیرِ همان (یک جا، نه یکی بالای دکمه و دیگری زیرش) */
  function missBox(cls, id, d, miss) {
    var hd = hardOf(d, miss), o = h("div", { class: "small col gap " + cls });
    if (hd.length) o.appendChild(h("p", { class: "bad lp-hardmiss", "aria-live": "polite" }, "هنوز نه: " + hd.join("، ") + "."));
    if (d.softShow) o.appendChild(softField(id, d));
    return o;
  }
  function pracParts(d, items) { var P = d.prac || {}; return { want: d.u, have: items.map(function (x) { return txt(x.t); }).join(" · "), cond: d.c, vague: P.vague, ignore: P.ignore, approx: P.approx, prior: P.prior, measure: P.measure }; }
  /* ---------- واحدها در «ریاضی‌کردن» (دورِ ۲ ِ تور، s16؛ A152 «اگر همهٔ اندازه‌ها را به واحدِ دیگری ببری، رابطه باید درست بماند») ----------
     «۲۰۰ × ۱۲۰ × ۱۰۰ لیتر» پذیرفته می‌شد: سه عددِ بی‌واحد و «لیتر» فقط کنارِ آخری. کد فقط حاصل‌ضرب/خارج‌قسمتِ عددها را می‌سنجد: هر عامل واحد دارد؟
     بُعدِ دو طرف یکی است؟ دو واحدِ هم‌بُعد ولی ناهم‌اندازه (سانتی‌متر³ و لیتر) تبدیل را نوشته‌اند؟ — عددِ قراردادی نیست، فقط ابعاد. */
  /* A2 (دورِ ۳، s17): واحدِ مرکب به هر شکلِ رایج — «مترمربع/مترمکعب» (چسبیده)، «متر مربع»، «سانتی‌متر مکعب»، m^2 ، cm³ — پیش‌تر «۲۰۰ مترمربع × ۰٫۱۲ متر
     = ۲۴ مترمکعب» (کارِ درست) رد می‌شد چون فقط شکلِ با فاصله شناخته می‌شد. ترتیب مهم است: مرکب پیش از ساده. */
  var UNIT_T = [["کیلو ?متر ?مربع|km\\^?2|km²", { L: 2 }, 1e6], ["کیلومتر|km", { L: 1 }, 1e3], ["سانتی ?متر ?مکعب|سانتیمتر ?مکعب|cm\\^?3|cm³|سی ?سی|cc", { L: 3 }, 1e-6], ["میلی ?متر ?مکعب|mm\\^?3|mm³", { L: 3 }, 1e-9], ["متر ?مکعب|m\\^?3|m³", { L: 3 }, 1],
    ["سانتی ?متر ?مربع|سانتیمتر ?مربع|cm\\^?2|cm²", { L: 2 }, 1e-4], ["میلی ?متر ?مربع|mm\\^?2|mm²", { L: 2 }, 1e-6], ["متر ?مربع|m\\^?2|m²", { L: 2 }, 1],
    ["میلی ?متر|mm", { L: 1 }, 1e-3], ["سانتی ?متر|سانتیمتر|سانت|cm", { L: 1 }, 1e-2], ["متر|m", { L: 1 }, 1], ["اینچ|inch", { L: 1 }, 0.0254], ["میلی ?لیتر|ml", { L: 3 }, 1e-6], ["لیتر|lit|l", { L: 3 }, 1e-3],
    ["کیلوگرم|کیلو|kg", { M: 1 }, 1], ["گرم|g", { M: 1 }, 1e-3], ["تن", { M: 1 }, 1e3], ["ثانیه|sec|s", { T: 1 }, 1], ["دقیقه|min", { T: 1 }, 60], ["ساعت|h", { T: 1 }, 3600], ["روز", { T: 1 }, 86400],
    ["تومان|تومن", { C: 1 }, 10], ["ریال", { C: 1 }, 1], ["دلار", { D: 1 }, 1]];
  var UNIT_RE = new RegExp("^\\s*(" + UNIT_T.map(function (u) { return u[0]; }).join("|") + ")(?![a-zء-یپچژکگ])");
  function unitOf(t) { var m = UNIT_RE.exec(t); if (!m) return null; var w = m[1]; for (var i = 0; i < UNIT_T.length; i++) if (new RegExp("^(?:" + UNIT_T[i][0] + ")$").test(w)) return { w: w, dim: UNIT_T[i][1], k: UNIT_T[i][2] }; return null; }
  function dimAdd(a, b, sg) { var o = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { o[k] = (a[k] || 0) + sg * (b[k] || 0); if (!o[k]) delete o[k]; }); return o; }
  function dimFa(dm) { var F = { L: "طول", M: "جرم", T: "زمان", C: "پول (ریال/تومان)", D: "دلار" }, ks = Object.keys(dm); return ks.length ? ks.map(function (k) { return F[k] + (dm[k] !== 1 ? "^" + dm[k] : ""); }).join("·") : "بی‌بُعد"; }
  /* E4 (دورِ ۴، s17): «۰٫۱۲ متر ⇒ ۲۰۰ مترمربع × ۰٫۱۲ متر = ۲۴ مترمکعب» رد می‌شد چون فقط «=» جدا می‌کرد و تبدیلِ پیشین به حاصل‌ضرب چسبید —
     هر گزاره (جداشده با ⇒ / → / ؛ / «پس» / سطرِ تازه) جدا سنجیده می‌شود؛ پیامِ تکراری یک بار. */
  function unitsCheck(text) {
    var st = norm(text).split(/⇒|⟹|→|=>|->|؛|;|\n|(?:^|\s)پس(?=\s)/).filter(function (x) { return /\d/.test(x); }), why = [], dims = [];
    if (st.length > 1) { st.forEach(function (x) { var r0 = unitsCheck1(x); r0.why.forEach(function (w) { if (why.indexOf(w) < 0) why.push(w); }); dims = dims.concat(r0.dims); }); return { ok: !why.length, why: why, dims: dims }; }
    return unitsCheck1(text);
  }
  function unitsCheck1(text) {
    var x = norm(text).replace(/٫/g, ".").replace(/[×✕✖·*]/g, " * ").replace(/[÷⁄∕]/g, " / ").replace(/(\d)\s*x\s*(?=\d)/g, "$1 * ").replace(/(\d[^\d*\/=<>≤≥]{0,25}?)\s+در\s+(?=\d)/g, "$1 * ");
    var why = [], sides = x.split(/[=≤≥<>]|برابر|کمتر\s*از|بیشتر\s*از/), info = [];
    var sd = sides.map(function (sd0) {
      var parts = sd0.split(/\s*([*\/])\s*/), fac = [];
      for (var i = 0; i < parts.length; i += 2) { var m = /(\d+(?:\.\d+)?)(.*)$/.exec(parts[i] || ""); if (m) fac.push({ n: m[1], u: unitOf(m[2]), op: i ? parts[i - 1] : "*" }); }
      return fac;
    });
    /* بی عددِ قراردادی: عاملِ بی‌واحد در دو الگو پرسیده می‌شود — (۱) «واحد فقط کنارِ عددِ آخر» («۲۰۰ × ۱۲۰ × ۱۰۰ لیتر»: آن لیتر مالِ کدام است؟)
       (۲) هیچ عاملی واحد ندارد ولی طرفِ دیگر واحد دارد. توانِ ده (۱۰، ۱۰۰، ۱۰۰۰ …) ضریبِ تبدیل است. پاسخ: واحدِ هر عدد، یا «ضریب/بی‌بُعد/ثابت» کنارش. */
    function pow10(n) { var l = Math.log10(+n); return +n > 1 && Math.abs(l - Math.round(l)) < 1e-12; }
    var constOk = /ضریب|بی\s*بعد|ثابت|π|پی(?![ء-ی])/.test(x), unitAny = sd.some(function (fac) { return fac.some(function (f) { return f.u; }); });
    sd.forEach(function (fac, si) {
      if (fac.length < 2) return;
      var bare = fac.filter(function (f) { return !f.u && !pow10(f.n); }), last = fac[fac.length - 1], onlyLast = last.u && fac.slice(0, -1).every(function (f) { return !f.u; });
      if (!constOk && onlyLast && bare.length >= 1) why.push("در «" + fac.map(function (f) { return fa(f.n) + (f.u ? " " + f.u.w : ""); }).join(" … ") + "» واحد فقط کنارِ عددِ آخر آمده: واحدِ " + bare.map(function (f) { return fa(f.n); }).join("، ") + " را بنویس (اگر ضریب‌اند، «ضریب» کنارشان) — بعد ببین حاصل با «" + last.u.w + "» هم‌واحد است یا تبدیل لازم است");
      else if (!constOk && bare.length === fac.length && unitAny) why.push("در «" + fac.map(function (f) { return fa(f.n); }).join(" … ") + "» هیچ عددی واحد ندارد ولی طرفِ دیگر واحد دارد — واحدِ هر کدام را بنویس");
      else if (fac.some(function (f) { return f.u; })) {
        var dm = {}, k = 1; fac.forEach(function (f) { var sg = f.op === "/" ? -1 : 1; if (f.u) { dm = dimAdd(dm, f.u.dim, sg); k *= Math.pow(f.u.k, sg); } else k *= Math.pow(+f.n, -sg); });
        sd[si].dim = dm; sd[si].k = k; info.push(dimFa(dm));
      }
    });
    sd.forEach(function (fac, si) { if (fac.length === 1 && fac[0].u) { sd[si].dim = fac[0].u.dim; sd[si].k = fac[0].u.k; } });
    var withDim = sd.filter(function (f) { return f.dim; });
    if (withDim.length >= 2) {
      var a = withDim[0], b = withDim[1];
      if (dimFa(a.dim) !== dimFa(b.dim)) why.push("بُعدِ دو طرف یکی نیست: " + dimFa(a.dim) + " در برابرِ " + dimFa(b.dim));
      else if (Math.abs(Math.log10(a.k / b.k)) > 1e-9) {
        var lr = Math.abs(Math.log10(a.k / b.k)), conv = /تبدیل/.test(x) || (x.match(/\d+(?:\.\d+)?/g) || []).some(function (n0) { return +n0 > 0 && Math.abs(Math.abs(Math.log10(+n0)) - lr) < 1e-9; });
        if (Math.abs(lr) < 1e-9) conv = true;
        if (!conv) why.push("دو طرف هم‌بُعدند (" + dimFa(a.dim) + ") ولی واحدشان هم‌اندازه نیست — ضریبِ تبدیل را بنویس (مثلاً ۱۰۰۰ سانتی‌متر³ = ۱ لیتر)");
      }
    }
    why = why.filter(function (w, i) { return why.indexOf(w) === i; });
    return { ok: !why.length, why: why, dims: info };
  }
  A.liveUnitsCheck = unitsCheck;
  function notaCheck(rows) {
    var bySym = {}, byMean = {}, two = [], same = [], half = [];
    (rows || []).forEach(function (r) {
      var sy = txt(r.s), mn = txt(r.m); if (!sy && !mn) return; if (!sy || !mn) { half.push(sy || mn); return; }
      var k = sy.toLowerCase(), m = toks(mn).join(" ") || mn;
      if (bySym[k] != null && bySym[k] !== m && two.indexOf(sy) < 0) two.push(sy); if (bySym[k] == null) bySym[k] = m;
      if (byMean[m] != null && byMean[m] !== k) same.push([byMean[m], sy]); if (byMean[m] == null) byMean[m] = k;
    });
    return { two: two, same: same, half: half };
  }
  A.liveNotaCheck = notaCheck;
  function coreOf(u) { return [txt(u.one), txt(u.u), txt(u.c), (u.dl || []).map(function (x) { return txt(x.t); }).filter(Boolean).join("|")].join("#"); }
  function uCard(r, pg, s) {
    /* RN2c/INF11 (دورِ ۱۹، DECISIONS_R19؛ D·1 s30): حدسی که در گفت‌وگو گفت (a27 guessToProblem ⇒ solve.g[1] با conf:null و test:"") جعبهٔ حدس را پنهان
       نمی‌کرد — `fresh` فقط «حدسی نیست» بود، پس اطمینان، آزمون، «اگر رد شد» و «دوست داری درست باشد؟» هرگز پرسیده نمی‌شد و کالیبراسیونِ حدس گم می‌شد. حالا
       جعبه تا وقتی اطمینان و آزمونِ همان حدس پر نشده می‌ماند، با متنِ حدسِ گفت‌وگو از پیش پر و برچسبِ «از گفت‌وگو». */
    var g0 = s.g && s.g[1], chatG = !!(g0 && txt(g0.guess) && !g0.hit && (g0.conf == null || g0.conf === "" || !txt(g0.test)));
    var pid = r.p.id, prev = uOf(s) || {}, fresh = !s.g || !s.g[1] || chatG, hasPrev = !!uOf(s);
    var L0 = live(s);
    /* پیش‌نویسِ کارتِ فهم با بارگذاریِ دوباره گم نمی‌شود (solve.live.uDraft؛ پس از ثبت پاک می‌شود) */
    var d = UD[pid] = UD[pid] || (L0.uDraft ? JSON.parse(JSON.stringify(L0.uDraft)) : { type: typeOf(r, s), nat: "", one: prev.one || "", why: prev.why || "", u: prev.u || "", dl: (prev.dl || []).map(function (x) { return { id: x.id, t: x.t, eff: x.eff || "", effWhy: x.effWhy || "" }; }), c: prev.c || "", rel: prev.rel || "", suff: prev.suff || "", suffWhy: prev.suffWhy || "", suffChal: prev.suffChal || "", sat: prev.sat || "", fig: prev.fig || "", dead: prev.deadTxt || "",
      prac: JSON.parse(JSON.stringify(prev.prac || {})), nota: JSON.parse(JSON.stringify(prev.nota || [])), spatial: spatialOf(s, r), figc: JSON.parse(JSON.stringify(prev.figc || {})), restate: "", restateWhy: "",
      guess: "", conf: "", test: "", testRes: "", ifRef: "", gWant: "", gContra: "", gChal: "" });
    if (!d.dl.length) { d.dl.push({ id: nid(s, d.dl), t: "" }); d.dl.push({ id: nid(s, d.dl), t: "" }); }
    if (d.wholeOk == null) d.wholeOk = !!prev.one;
    if (chatG && d.gChatAt !== String(g0.at || "1")) { d.gChatAt = String(g0.at || "1"); if (!txt(d.guess)) d.guess = txt(g0.guess); if (!d.conf && g0.conf) d.conf = String(g0.conf); if (!txt(d.test) && txt(g0.test)) d.test = txt(g0.test); }
    /* داور: انتخابِ کاربر در همین پیش‌نویس ⇐ رکورد (r.p.nat) ⇐ پیشنهادِ کد (پیش‌انتخاب) ⇐ خالی (انتخاب لازم) — هرگز پیش‌فرضِ بی‌صدا */
    if (d.type === "prove" || d.type === "pod") { if (!d.natSet) { var ex0 = natExplicit(r); d.nat = ex0 || "objective"; d.natAuto = !ex0; } }   // D1: پیش‌فرض، نه قفل
    else if (!d.natSet) { d.nat = (r.p.nat && NAT[r.p.nat] ? r.p.nat : NAT[prev.nat] ? prev.nat : natGuess(r.p.statement + " " + r.p.title)) || ""; d.natAuto = !!d.nat && (!r.p.nat || r.p.natBy === "guess") && !prev.nat; }
    if (!NAT[d.nat]) d.nat = "";
    d.prac = d.prac || {}; d.nota = d.nota || []; d.figc = d.figc || {};
    if (!d.nota.length) d.nota.push({ s: "", m: "" });
    var dTimer = null;
    /* INF15: فیلدی که دستیار در نوبتش پر کرد شناسهٔ پیامِ همان نوبت را می‌گیرد (اصلاحِ آن پیام همین فیلد را برمی‌گرداند) */
    function tagSrc() { var ts = turnSrc(), o0 = L0.uDraft || {};
      /* دورِ ۲۰ (RO2): بی نوبتِ دستیار، فیلدی که دستیار پر کرده بود و او عوضش کرد «edited» می‌شود (اصلاح ⇒ پرسش، نه بازنویسی) */
      if (!ts) { ["one", "u", "c", "guess"].forEach(function (k) { var sr0 = d.src && d.src[k]; if (sr0 && sr0.val != null && !sr0.edited && nz(d[k]) !== nz(sr0.val)) sr0.edited = true; });
        (d.dl || []).forEach(function (x) { if (x.src && x.src.val != null && !x.src.edited && nz(x.t) !== nz(x.src.val)) x.src.edited = true; }); return; }
      var se0 = S.get(ts.sess), m0 = se0 && msgFind(se0, ts.mid), sr = function (k, v) { return m0 ? mkSrc(ts.sess, m0, k, v) : { sess: ts.sess, mid: ts.mid, msg: ts.mid, key: k, val: txt(v) }; };
      ["one", "u", "c", "guess"].forEach(function (k) { if (txt(d[k]) && txt(d[k]) !== txt(o0[k])) { d.src = d.src || {}; d.src[k] = sr(k === "guess" ? "guess" : k === "c" ? "cond" : k === "u" ? "unknown" : "stmt", d[k]); } });
      (d.dl || []).forEach(function (x) { var p0 = (o0.dl || []).filter(function (y) { return y.id === x.id; })[0]; if (txt(x.t) && (!p0 || txt(p0.t) !== txt(x.t))) x.src = sr("datum:" + (x.id || ""), x.t); }); }
    function saveNow() { if (UD[pid] !== d) return; tagSrc(); L0.uDraft = JSON.parse(JSON.stringify(d)); S.put(pg); }
    function saveDraft() { if (dTimer) clearTimeout(dTimer); dTimer = setTimeout(function () { dTimer = null; saveNow(); }, 350); }
    function rerender() { if (dTimer) { clearTimeout(dTimer); dTimer = null; } saveNow(); A.render(); }
    var T = T0(d.type), prac = d.nat === "practical";
    var box = h("section", own({ class: "card lp-u", "data-nat": d.nat || "none" }), h("div", { class: "eyebrow" }, "فهمِ مسئله" + (live(s).reU ? " — دوباره" : "")),
      h("h3", {}, "اول کل، بعد جزءها"),
      h("p", { class: "small" }, d.type !== "find" ? "پیش از هر کاری مسئله را بفهم و بخواهی‌اش. اول کلِ مسئله را بی‌جزئیات در یک جمله ببین؛ بعد حکم، هر بخشِ فرض جدا، و بخش‌های حکم. هر بخشِ فرض را جدا بنویس — بعداً صفحه دربارهٔ هر بخشی که به کار نبردی، با نامش، می‌پرسد." : "پیش از هر کاری مسئله را بفهم و بخواهی‌اش. اول کلِ مسئله را بی‌جزئیات در یک جمله ببین؛ بعد مجهول، هر داده جدا، و شرط. هر داده را جدا بنویس — بعداً صفحه دربارهٔ هر داده‌ای که به کار نبردی، با نامش، می‌پرسد."),
      prov("u", d.type === "prove" || (d.type === "pod" && d.nat === "objective")),
      h("div", { class: "card soft small lp-stmt" }, h("strong", {}, "صورتِ خودت: "), mx(r.p.statement)));
    /* داور: کامل‌بیان‌شده / عملی / زندگی — تمایز دیده و به کار گرفته می‌شود (قابِ عملی، اجرای برهانی، پرسش‌های بازنگری) */
    var natSel = selF("lpNat", "داورِ این مسئله کیست — کامل‌بیان‌شده یا عملی؟", Object.keys(NAT).map(function (k) { return [k, NAT[k].fa]; }), d.nat, function (v) { d.nat = NAT[v] ? v : ""; d.natSet = true; d.natAuto = false;
      /* F4 (دورِ ۵، s13): انتخابِ داور همان لحظه روی رکورد می‌نشیند — نه فقط با «ثبتِ فهم» (پیش‌تر دستیار در این فاصله می‌گفت «داور هنوز انتخاب نشده») */
      if (NAT[v]) { r.p.nat = v; r.p.natBy = "user"; S.put(r); }
      rerender(); });
    var objT = d.type === "prove" || d.type === "pod";
    box.appendChild(natSel);
    if (objT) box.appendChild(h("p", { class: "small muted lp-natobj" }, d.nat === "objective" ? "پیش‌فرضِ «اثباتی» و «اثبات یا رد کن»: کامل‌بیان‌شده — حکم یا درست است یا نه و داورش برهان است. اگر فرضیه‌ای دربارهٔ زندگیِ خودت است که برهان ندارد («… برای من درست است؟»)، داور را «زندگی» کن." : "«اثبات یا رد کن» با داورِ «" + (NAT[d.nat] ? NAT[d.nat].fa.split(" — ")[0] : "—") + "»: برهان ندارد — داور واقعیت است و هرگز یقین نمی‌دهد."));
    else if (d.natAuto && d.nat) box.appendChild(h("p", { class: "small lp-natauto" }, "پیش‌انتخابِ کد از صورتت — اگر نیست، عوضش کن (تصمیم با خودت است)."));
    else if (!d.nat) box.appendChild(h("p", { class: "small warnline lp-natneed" }, "داور را برگزین: تصمیم یا پروژهٔ زندگی، مسئلهٔ عملی با کمیت، یا مسئلهٔ کامل‌بیان‌شده با پاسخِ عینی — همهٔ پرسش‌های بعدی از همین می‌آیند."));
    if (d.nat) box.appendChild(h("p", { class: "small muted lp-natnote" }, NAT[d.nat].note));
    var ng = natGuess(r.p.statement + " " + r.p.title); if (ng && d.nat && ng !== d.nat && !objT) box.appendChild(h("p", { class: "small warnline lp-nathint" }, "از صورتت به نظر می‌رسد «" + NAT[ng].fa.split(" — ")[0] + "» باشد — اگر چنین است، داور را عوض کن (تصمیم با خودت است)."));
    box.appendChild(U.typeSel("lpType", d.type, function (v) { d.type = v; if ((v === "prove" || v === "pod") && !d.natSet) { d.nat = natExplicit(r) || "objective"; } else if (objT && !d.natSet) { d.nat = ""; } rerender(); }));
    box.appendChild(field("lpOne", "۱) کلِ مسئله در یک جملهٔ کامل — بی‌جزئیات", d.one, function (v) { d.one = v; }, 0, "«می‌خواهم … ، با داشتنِ … ، به شرطِ این‌که …»"));
    box.appendChild(prov("goal"));
    box.appendChild(field("lpWhy", "۲) چرا می‌خواهی حلش کنی؟ چه چیزی در آن برایت مهم است یا کنجکاوت می‌کند؟", d.why, function (v) { d.why = v; }, 0));
    /* «اول کل»: جزءها فقط پس از ثبتِ جملهٔ کل باز می‌شوند — جمله‌ای که رونوشتِ صورت نیست، یک جمله است و کوتاه‌تر از صورت */
    if (!d.wholeOk) {
      var wout = h("div", { class: "small", "aria-live": "polite" });
      box.appendChild(h("button", { class: "btn lp-onesave", type: "button", onclick: function () {
        var w = wholeWhy(d, r); wout.innerHTML = "";
        if (w.length) { wout.appendChild(h("p", { class: "bad lp-onemiss" }, "هنوز نه: " + w.join("؛ ") + ".")); return; }
        d.wholeOk = true; L0.uDraft = JSON.parse(JSON.stringify(d)); S.put(pg); A.render();
      } }, "ثبتِ کل — حالا جزءها"));
      box.appendChild(wout);
      box.addEventListener("input", saveDraft); box.addEventListener("change", saveDraft);
      return box;
    }
    box.appendChild(field("lpUnk", "۳) " + T.u, d.u, function (v) { d.u = v; }, 2));
    /* برچسب‌های «اثباتی / اثبات یا رد کن» بی واژه‌های مسئلهٔ یافتنی (دورِ ۲، s33): فرض = بخش‌های فرض؛ ۵ = بخش‌های حکم (نه تکرارِ «بخش‌های فرض») */
    var dbox = h("fieldset", { class: "col gap lp-dl" }, h("legend", {}, "۴) " + (d.type === "find" ? "داده‌ها — هر کدام جدا (چیزی که می‌دانی یا در دست داری: عدد، منبع، محدودیت، آدم، زمان)" : "بخش‌های فرض — هر بخش جدا (آنچه پذیرفته شده: «… است»، «اگر …»)")));
    if (prac) dbox.appendChild(h("p", { class: "small lp-effq" }, "مسئلهٔ عملی: «همهٔ داده‌ها» بی‌شمارند — کدام داده‌ها اثرِ محسوس دارند؟ برای هر داده بگو؛ آنچه اثرش ناچیز است با دلیل کنار می‌رود (کجا خط می‌کشی)."));
    d.dl.forEach(function (x, i) {
      dbox.appendChild(field("lpD_" + x.id, (d.type === "find" ? "دادهٔ " : "فرضِ ") + fa(i + 1), x.t, function (v) { x.t = v; }, 0));
      if (prac) {
        dbox.appendChild(selF("lpDE_" + x.id, "اثرِ دادهٔ " + fa(i + 1) + " روی مجهول", EFF, x.eff || "", function (v) { x.eff = v; rerender(); }));
        if (x.eff === "small") dbox.appendChild(field("lpDW_" + x.id, "چرا اثرش ناچیز است؟ (دلیلِ کنار گذاشتن)", x.effWhy || "", function (v) { x.effWhy = v; }, 0));
      }
    });
    dbox.appendChild(h("button", { class: "btn ghost sm lp-dadd", type: "button", onclick: function () { d.dl.push({ id: nid(s, d.dl), t: "" }); L0.uDraft = JSON.parse(JSON.stringify(d)); S.put(pg); A.render(); } }, d.type === "find" ? "+ دادهٔ دیگر" : "+ فرضِ دیگر"));
    box.appendChild(dbox);
    box.appendChild(field("lpCond", "۵) " + T.c, d.c, function (v) { d.c = v; }, 3, "هر بخش در یک سطر"));
    box.appendChild(field("lpRel", d.type === "find" ? "۶) پیوندِ جزءها: کدام داده به کدام بخشِ شرط یا به مجهول ربط دارد؟ (اختیاری)" : "۶) پیوندِ جزءها: کدام بخشِ فرض به کدام بخشِ حکم ربط دارد؟ (اختیاری)", d.rel, function (v) { d.rel = v; }, 0));
    /* دادهٔ وابسته به مجهول (دورِ ۲، s03/s10؛ A151 یکنوایی): داده‌ای که خودش با مجهول عوض می‌شود — در طرح رابطه‌اش و در بازنگری یکنوایی پرسیده می‌شود */
    if (d.type === "find") {
      box.appendChild(selF("lpDep", "آیا داده‌ای هست که خودش با مجهول عوض می‌شود (به مجهول وابسته است)؟ (اختیاری)", [["no", "نه — داده‌ها ثابت‌اند"], ["yes", "بله"]], d.dep || "", function (v) { d.dep = v; rerender(); }));
      if (d.dep === "yes") box.appendChild(field("lpDepW", "کدام داده، و وقتی مجهول بزرگ‌تر می‌شود آن بیشتر می‌شود یا کمتر؟", d.depWhy || "", function (v) { d.depWhy = v; }, 0));
    }
    /* A13 (s10): «برآوردنی؟» برای «اثبات یا رد کن» هم — فرضی که هیچ موردی برآوردش نمی‌کند حکم را تهی می‌کند؛ «نه» ⇒ کارتِ شل کردنِ بخشی از شرط در طرح */
    if (d.type === "find" || d.type === "pod") box.appendChild(selF("lpSat", satLabel(d.type, d.nat, r.p.statement), d.type === "pod" ? SAT_POD_OPTS : SAT, d.sat, function (v) { d.sat = v; rerender(); }));
    box.appendChild(selF("lpSuff", prac ? "در مسئلهٔ عملی داده‌ها هرگز کامل و دقیق نیستند: با داده‌هایی که اثرِ محسوس دارند، مجهول به‌قدرِ تقریبِ کافی معین می‌شود؟" : T.suff, suffOpts(d.type), d.suff, function (v) { d.suff = v; rerender(); }));
    box.appendChild(field("lpSuffW", "چرا؟ (یک جمله)", d.suffWhy, function (v) { d.suffWhy = v; }, 0));
    var items0 = d.dl.filter(function (x) { return txt(x.t); });
    if ((d.suff === "کافی است" || d.sat === "yes") && (d.showCirc || circular(d.suffWhy, d.u))) box.appendChild(h("div", { class: "card soft col gap lp-suffcirc" }, h("p", { class: "small warnline" }, "دلیلت («" + clip(d.suffWhy, 100) + "») نتیجه‌ای دربارهٔ خودِ مجهول می‌گیرد — این را از داده‌ها داری یا پیش‌فرض است؟ پاسخِ «برآوردنی/کافی است» نباید جوابِ مسئله را از پیش بداند."),
      field("lpSuffCirc", "کدام داده این را می‌گوید؟ اگر هیچ داده‌ای نمی‌گوید، بنویس «پیش‌فرض است» و آن را جدا نگه دار تا بیازمایی‌اش.", d.suffCirc || "", function (v) { d.suffCirc = v; }, 0)));
    if (d.suff === "کافی است" && (d.showChal || (items0.length && suffShaky(items0)))) box.appendChild(h("div", { class: "card soft col gap lp-suffchal" }, h("p", { class: "small warnline" }, "پیش از «کافی است»: " + suffChalQ(items0.length ? items0 : [{ t: "" }])),
      field("lpSuffChal", "پاسخِ تو: مجهول با همین‌ها چطور معین می‌شود؟", d.suffChal, function (v) { d.suffChal = v; }, 0)));
    if (prac) {
      var P = d.prac, pf = h("fieldset", { class: "col gap lp-prac" }, h("legend", {}, "قابِ مسئلهٔ عملی — جایی که خط می‌کشی"));
      pf.appendChild(field("lpPrVague", "کدام مفهومِ مبهم را باید پیش از هر کار روشن کنی؟", P.vague, function (v) { P.vague = v; }, 0));
      pf.appendChild(field("lpPrLine", "کجا خط می‌کشی؟ چه چیزی را عمداً بیرون می‌گذاری و تا کجا اطلاعات جمع می‌کنی — و چرا؟", P.ignore, function (v) { P.ignore = v; }, 0));
      pf.appendChild(field("lpPrApprox", "کدام تقریب بس است — جوابِ «به‌اندازهٔ کافی خوب» چقدر دقیق است؟", P.approx, function (v) { P.approx = v; }, 0));
      pf.appendChild(field("lpPrPrior", "دانشِ پیشین و تجربیِ نادقیق: از تجربهٔ خودت یا دیگران (حتی تقریبی) دربارهٔ چنین مسئله‌ای چه می‌دانی؟", P.prior, function (v) { P.prior = v; }, 0));
      var mOut = h("p", { class: "small lp-measout", "aria-live": "polite" });
      var mDraw = function () { var v = txt(P.measure); mOut.textContent = ""; if (!v || !A.measurableCheck) return; var m = A.measurableCheck(v), uc = unitsCheck(v); mOut.className = "small lp-measout " + (m.ok && uc.ok ? "good" : "warnline"); mOut.textContent = (m.ok ? "سنجیدنی است: عدد و رابطه دارد." : "هنوز سنجیدنی نیست: " + m.why.join(" و ") + ".") + (uc.ok ? "" : " واحدها: " + uc.why.join("؛ ") + "."); };
      var mf = field("lpPrMeasure", "ریاضی‌کردن: مجهول را کمیتی با عدد/واحد و موفقیت را یک رابطه بنویس (مثلاً «طولِ لوله ≤ قطرِ قطریِ بار»)", P.measure, function (v) { P.measure = v; mDraw(); }, 0);
      var mi = mf.querySelector("input"); if (mi) mi.setAttribute("dir", "auto");
      pf.appendChild(mf); pf.appendChild(mOut); mDraw();
      box.appendChild(pf);
    }
    box.appendChild(field("lpDead", "مهلتِ خودِ مسئله، اگر هست — تا کی باید حل یا تصمیم شود؟ (اختیاری؛ گام‌ها پس از آن پذیرفته نمی‌شوند)", d.dead, function (v) { d.dead = v; }, 0, "مثلاً «۱۲ آذر» یا «۱۰ روزِ دیگر»"));
    box.appendChild(field("lpFig", "شکل، جدول یا نمودار — حتی برای مسئلهٔ غیرهندسی (ستون‌های جدولت، محورهای نمودارت، نام‌هایی که می‌گذاری)", d.fig, function (v) { d.fig = v; }, 0));
    /* نمادگذاری: جدولِ دو ستونی؛ نمادِ یکسان برای دو چیز ممنوع، دو نماد برای یک چیز با احتیاط */
    var nt = h("fieldset", { class: "col gap lp-nota" }, h("legend", {}, "نمادگذاری (اختیاری): هر نام یا نماد و معنایش"),
      h("p", { class: "small muted" }, "نام‌گذاری وادارت می‌کند به خودِ چیزها نگاه کنی. یک نماد فقط برای یک چیز؛ برای چیزهای مرتبط، نمادهای مرتبط (حرفِ اول، یا a/b و x/y)."));
    var ntb = h("tbody", {});
    d.nota.forEach(function (row, i) {
      ntb.appendChild(h("tr", {}, h("td", {}, h("input", { type: "text", id: "lpNS_" + i, class: "lp-ns", dir: "auto", "aria-label": "نمادِ " + fa(i + 1), value: row.s || "", oninput: function (e) { row.s = e.target.value; } })),
        h("td", {}, h("input", { type: "text", id: "lpNM_" + i, class: "lp-nm", "aria-label": "معنای نمادِ " + fa(i + 1), value: row.m || "", oninput: function (e) { row.m = e.target.value; } }))));
    });
    nt.appendChild(h("table", { class: "small lp-notatab" }, h("thead", {}, h("tr", {}, h("th", {}, "نماد"), h("th", {}, "معنا"))), ntb));
    nt.appendChild(h("button", { class: "btn ghost sm lp-nadd", type: "button", onclick: function () { d.nota.push({ s: "", m: "" }); rerender(); } }, "+ نمادِ دیگر"));
    box.appendChild(nt);
    /* کارتِ شکل برای مسئلهٔ فضایی */
    box.appendChild(h("label", { class: "row gap small", for: "lpSpatial" }, h("input", { type: "checkbox", id: "lpSpatial", checked: d.spatial ? true : null, onchange: function (e) { d.spatial = e.target.checked; d.spatialSet = true; rerender(); } }), "مسئلهٔ فضایی یا هندسی است (شکل، اندازه، جا دادن، مسیر)"));
    if (!d.spatial && !d.spatialSet && spatialGuess(r.p.statement)) box.appendChild(h("p", { class: "small muted lp-spathint" }, "از صورتت شاید فضایی باشد — اگر شکل و اندازه در آن نقش دارند، تیک بزن (کارتِ شکل باز می‌شود)؛ اگر نه، همین‌طور بگذار."));
    if (d.spatial) {
      var F = d.figc, fg = h("fieldset", { class: "col gap lp-figc" }, h("legend", {}, "شکل: فرض کن ساخته شده"),
        h("p", { class: "small warnline lp-figwarn" }, "شکل نباید حالتِ خاصی را القا کند: مثلث را متساوی‌الساقین یا قائم‌الزاویه، و چهارضلعی را مربع نکش مگر شرط بگوید — شکلِ خاص نتیجهٔ خاص می‌دهد. شکل کمک است، نه مبنای نتیجه."));
      fg.appendChild(field("lpFigDone", "فرض کن آنچه خواسته شده ساخته شده و همهٔ شرط برقرار است: شکلش را بکش یا تصور کن — چه می‌بینی و مجهول کجای شکل است؟", F.done, function (v) { F.done = v; }, 2));
      fg.appendChild(selF("lpFigGen", "شکلت عمومی است یا حالتی خاص؟", FIGGEN, F.gen || "", function (v) { F.gen = v; rerender(); }));
      if (F.gen === "special") fg.appendChild(field("lpFigGenW", "کدام ویژگی خاص است و چرا شرط آن را می‌گوید — یا شکل را عمومی کن", F.genWhy, function (v) { F.genWhy = v; }, 0));
      fg.appendChild(field("lpFigLab", "نام‌ها روی شکل: مجهول و هر داده با چه نامی روی شکل نشسته‌اند؟", F.lab, function (v) { F.lab = v; }, 0));
      box.appendChild(fg);
    }
    /* فهمِ دوباره ⇒ مقایسهٔ بیانِ تازه با پیشین */
    if (hasPrev) {
      var rs = h("div", { class: "card soft col gap lp-restate" }, h("p", { class: "small" }, "فهمِ پیشینت: «" + clip(prev.one, 120) + "» — مجهول: «" + clip(prev.u, 80) + "»"),
        selF("lpRestate", "اگر فهمت را عوض کردی، بیانِ تازه نسبت به پیشین چیست؟", RESTATE, d.restate, function (v) { d.restate = v; }),
        field("lpRestateW", "چه چیزی عوض شد و چرا؟", d.restateWhy, function (v) { d.restateWhy = v; }, 0));
      box.appendChild(rs);
    }
    if (fresh) {
      box.appendChild(h("h4", {}, "پیش از حل: حدس بزن"));
      box.appendChild(h("p", { class: "small" }, "حدسِ صریح، با اطمینان و آزمونی که می‌تواند ردش کند — نه پذیرفتنِ بی‌آزمون، نه کنار گذاشتن. در بازنگری با آنچه واقعاً شد مقایسه می‌شود."));
      if (chatG) box.appendChild(h("p", { class: "small good lp-gchat" }, "از گفت‌وگو: حدسی که خودت گفتی («" + clip(g0.guess, 120) + "») این‌جا نوشته شد — فقط بگو چقدر به آن مطمئنی و چه چیزی می‌تواند ردش کند (اگر لازم است، متنش را دقیق‌تر کن)."));
      box.appendChild(field("lpGuess", "حدست دربارهٔ پاسخ (یا تصمیمِ درست) چیست؟" + (chatG && txt(d.guess) === txt(g0.guess) ? " — از گفت‌وگو" : ""), d.guess, function (v) { d.guess = v; }, 2));
      box.appendChild(selF("lpConf", "چقدر به حدست مطمئنی؟", ["50", "60", "70", "80", "90", "100"].map(function (x) { return [x, fa(x) + "٪"]; }), d.conf, function (v) { d.conf = v; rerender(); }));
      box.appendChild(field("lpTest", "آزمونِ حدس: چه چیزی (مشاهده، پرسش از کسی، حالتِ خاص) می‌تواند ردش کند؟", d.test, function (v) { d.test = v; }, 2));
      if (d.conf === "100" || NOREF.test(norm(d.test)) || d.showGChal) box.appendChild(h("div", { class: "card soft col gap lp-gchal" }, h("p", { class: "small warnline" }, "حدسی که «صددرصد» است یا «هیچ چیز ردش نمی‌کند» هنوز حدس نیست، باور است — یقین فقط از برهان می‌آید. چه چیزی حدست را رد می‌کند؟ آن را بیازما."),
        field("lpGChal", "یک مشاهده یا حالتِ مشخص که اگر رخ دهد حدست رد می‌شود — و کِی آن را می‌آزمایی", d.gChal, function (v) { d.gChal = v; }, 0)));
      box.appendChild(selF("lpIfRef", "اگر آزمون حدس را رد کند، چه می‌کنی؟", IFREF, d.ifRef, function (v) { d.ifRef = v; rerender(); }));
      /* دورِ ۲ (R5، s22): «آزمون را نادیده می‌گیرم» بی واکنش پذیرفته می‌شد — داستانِ جونز (B111) و C161: آزمونی که نتیجه‌اش از پیش نادیده گرفته شود، آزمون نیست */
      if (d.ifRef && d.ifRef !== IFREF[0]) box.appendChild(h("div", { class: "card soft col gap lp-ifrefwarn" }, prov("want"),
        h("p", { class: "small warnline" }, "آزمونی که نتیجه‌اش را از پیش نادیده می‌گیری، آزمون نیست: کسی که نشانه‌های خلاف را نادیده می‌گیرد کم‌کم در برابرِ همهٔ آن‌ها کور می‌شود (B111). حدسِ خوب را نگه دار — ولی فقط تا وقتی که واقعیت ردش نکرده. یا گزینهٔ اول را برگزین، یا بنویس چرا این آزمون نباید حدس را عوض کند."),
        field("lpIfRefW", "چرا ردِ این آزمون نباید حدست را عوض کند؟", d.ifRefWhy || "", function (v) { d.ifRefWhy = v; }, 0)));
      box.appendChild(selF("lpGWant", "دوست داری حدست درست باشد؟", GWANT, d.gWant, function (v) { d.gWant = v; rerender(); }));
      /* آستانهٔ بی‌قرارداد (۲۰۲۶-۱۰-۱۶): بی شاهد، درجهٔ معقول ½ است (A4)؛ خواستنِ درستی + اطمینانِ بیش از ½ همان خطرِ «دلخواه‌اندیشی» است ⇒ چالش. (پیش‌تر ۸۰٪ ِ قراردادی بود.) */
      if (d.gWant === "yes" && +d.conf > 50) box.appendChild(h("div", { class: "card soft col gap lp-gwant" }, prov("want"),
        h("p", { class: "small" }, "حدسی که دوستش داری و به آن مطمئنی «اثبات یا رد کن» می‌شود: قوی‌ترین شاهدِ خلافش را بنویس؛ با ثبتِ فهم، یک پروندهٔ سنجش در کارخانه می‌گیرد."),
        field("lpGContra", "قوی‌ترین شاهدِ خلاف: چه چیزی، اگر درست باشد، این حدس را رد می‌کند؟", d.gContra, function (v) { d.gContra = v; }, 0)));
      /* F7 (دورِ ۵، s13): تصمیمِ زندگی جدولِ x/n و فرمول ندارد — فقط حدس‌های رقیب و قیاس */
      if (A.solveKitUI) { d.kit = d.kit || A.solveBlankKit(); box.appendChild(A.solveKitUI(d.kit, { idp: "lpGK", problem: r.p.statement, parts: d.nat === "life" ? ["rivals", "ana"] : ["table", "formula", "rivals", "ana"], noDim: true, drills: false, title: d.nat === "life" ? "ابزارهای حدس: حدس‌های رقیب و قیاس" : "ابزارهای حدس: جدولِ حالت‌ها، تفاضل‌ها، حدسِ دقیق، حدس‌های رقیب و قیاس",
        intro: d.nat === "life" ? "حدس را از کجا آوردی؟ دست‌کم یک حدسِ رقیب با آزمونی که آن دو را از هم جدا کند، و موردِ آشنای مشابه (قیاس) — درستیِ قیاس را خودت می‌آزمایی." : "حدس را از کجا آوردی؟ چند حالتِ خاص را خودت حساب یا مشاهده کن (جدول؛ کد تفاضل‌های پیاپی را می‌سازد)، حدس را دقیق بنویس (فرمول؛ کد با هر حالت می‌سنجد، با دقتی که خودت نوشتی)، دست‌کم یک حدسِ رقیب با آزمونِ جداکننده، و موردِ آشنای مشابه (قیاس). درستیِ قیاس را خودت می‌آزمایی." })); }
    }
    box.appendChild(U.planList(d.type));
    var out = h("div", { "aria-live": "polite", class: "col gap lp-uout" });
    function vald() {
      var items = d.dl.filter(function (x) { return txt(x.t); }), miss = wholeWhy(d, r).concat([[d.u, T.u], [d.c, T.c]].filter(function (x) { return txt(x[0]).length < 3; }).map(function (x) { return "«" + x[1] + "»"; })), warn = [], soft = [];
      if (!NAT[d.nat]) miss.push("«داورِ این مسئله» (زندگی، عملی یا کامل‌بیان‌شده)");
      if (!items.length) miss.push(d.type === "find" ? "«دست‌کم یک داده»" : "«دست‌کم یک بخشِ فرض»");
      if (d.type === "find" && d.dep === "yes" && toks(d.depWhy).length < 2) miss.push("«کدام داده به مجهول وابسته است و چطور»");
      /* E8 (دورِ ۴، s28): «آزمون را نادیده می‌گیرم» دلیلی می‌خواهد که هزینه یا خطرِ خودِ آزمون را بگوید — «حدسم قوی است» دلیل نیست (B111) */
      if (fresh && txt(d.guess) && d.ifRef && d.ifRef !== IFREF[0] && toks(d.ifRefWhy).length >= 3 && !TEST_COST.test(norm(d.ifRefWhy))) soft.push(["ifref", "«چرا ردِ آزمون نباید حدست را عوض کند؟» — دلیلت هزینه یا خطرِ خودِ آزمون را نمی‌گوید (گران، خطرناک، برگشت‌ناپذیر، در دسترس نیست…)؛ «حدسم قوی است» دلیل نیست"]);
      if (fresh && txt(d.guess) && d.ifRef && d.ifRef !== IFREF[0] && toks(d.ifRefWhy).length < 3) miss.push("«چرا ردِ آزمون نباید حدست را عوض کند؟» (یا گزینهٔ اول)");
      if ((d.type === "find" || d.type === "pod") && !d.sat) miss.push("«" + satLabel(d.type, d.nat, r.p.statement) + "»");
      if (!d.suff) miss.push("«" + T.suff + "»");
      if (d.suff === "کافی است" && items.length && suffShaky(items) && toks(d.suffChal).length < 3) { d.showChal = true; soft.push(["chal", "پاسخ به «" + suffChalQ(items) + "»"]); }
      if ((d.suff === "کافی است" || d.sat === "yes") && circular(d.suffWhy, d.u)) {
        var cw = txt(d.suffCirc), okC = toks(cw).length >= 3 && (/پیش\s*فرض|فرض\s*کرد/.test(norm(cw)) || items.some(function (x) { return mentions(cw, x.t); }));
        if (!okC) { d.showCirc = true; soft.push(["circ", "«دلیلت مجهول را پیش‌فرض می‌گیرد؟» — بگو کدام داده آن را می‌گوید، یا که پیش‌فرض است"]); }
      }
      if (prac) {
        items.forEach(function (x) { if (!x.eff) miss.push("اثرِ «" + clip(x.t, 30) + "» (محسوس یا ناچیز)"); else if (x.eff === "small" && toks(x.effWhy).length < 2) miss.push("دلیلِ کنار گذاشتنِ «" + clip(x.t, 30) + "»"); });
        var fr = A.practicalFrameCheck && A.KPRAC_KEYS ? A.practicalFrameCheck(pracParts(d, items), A.KPRAC_KEYS) : null;
        if (fr && !fr.ok) { fr.missing.forEach(function (k) { if (["want", "have", "cond"].indexOf(k[0]) < 0) miss.push("«" + k[1] + "»"); }); fr.dup.forEach(function (x) { miss.push("«" + x + "» تکرارِ جزءِ دیگری است"); }); if (fr.unmeasured) miss.push("«ریاضی‌کردن» هنوز سنجیدنی نیست: " + fr.unmeasured.join(" و ")); }
        /* A13 (s01/s09): قابِ عملی پاسخِ تهی نمی‌پذیرد — «هیچی رو بیرون نمی‌ذارم» خط کشیدن نیست (داده‌ها بی‌شمارند)، «نمی‌دونم، دلم می‌خواد دقیق باشه» تقریب نیست */
        /* F5 (دورِ ۵، s01): «هیچی رو بیرون نمی‌ذارم، همه مهمه» با هر طولی همان «خط نمی‌کشم» است — چالشِ نرم، نه فقط پاسخِ کوتاه */
        if (txt(d.prac.ignore) && NOLINE_RE.test(norm(d.prac.ignore)) && (ALLKEEP_RE.test(norm(d.prac.ignore)) || toks(d.prac.ignore).filter(function (w) { return EMPTY_W.indexOf(" " + w + " ") < 0; }).length < 2)) soft.push(["line", "«کجا خط می‌کشی؟» — در مسئلهٔ عملی همه چیز را نمی‌شود نگه داشت؛ دست‌کم یک چیز را با دلیل بیرون بگذار"]);
        if (txt(d.prac.approx) && !APPROX_RE.test(norm(d.prac.approx)) && !QUAL_UNK.test(norm(d.u))) soft.push(["approx", "«کدام تقریب بس است؟» — حدی بگو (مثلاً «±۱۰٪»، «تا نیم متر»، «حدودِ …»)؛ «کاملاً دقیق» در مسئلهٔ عملی تقریب نیست" + (QUAL_UNK.test(norm(d.u)) ? "" : " (اگر مجهول کیفی است — چه کسی، کدام — بنویس «تقریب لازم نیست — مجهول کیفی است»)")]);
        [["vague", "کدام مفهومِ مبهم"], ["prior", "دانشِ پیشین"]].forEach(function (k) { var v0 = d.prac[k[0]]; if (txt(v0) && toks(v0).filter(function (w) { return EMPTY_W.indexOf(" " + w + " ") < 0; }).length < 2) soft.push([k[0], "«" + k[1] + "» — «نمی‌دانم/هیچ» پاسخ نیست؛ حتی حدسی یا تجربهٔ کسِ دیگری را بنویس"]); });
        /* F7 (دورِ ۵، s17): پیامِ واحد یک بار — اگر «ریاضی‌کردن هنوز سنجیدنی نیست» خودش واحدها را گفته، هشدارِ نرمِ واحد تکرار نمی‌شود */
        var ucm = txt(d.prac.measure) && !(fr && !fr.ok && (fr.unmeasured || []).some(function (x) { return /واحد/.test(x); })) ? unitsCheck(d.prac.measure) : null; if (ucm && !ucm.ok) soft.push(["units", "«ریاضی‌کردن» — واحدها: " + ucm.why.join("؛ ")]);
      }
      var nc = notaCheck(d.nota);
      nc.half.forEach(function (x) { miss.push("نمادگذاری: «" + x + "» نماد یا معنایش را کم دارد"); });
      nc.two.forEach(function (x) { miss.push("نمادگذاری: «" + x + "» برای دو چیزِ متفاوت آمده — یک نماد فقط برای یک چیز"); });
      nc.same.forEach(function (x) { warn.push("«" + x[0] + "» و «" + x[1] + "» یک چیزند — دو نماد برای یک چیز جایز است ولی با احتیاط؛ اگر لازم نیست یکی را بردار."); });
      if (d.spatial) { var F2 = d.figc || {}; if (toks(F2.done).length < 3) miss.push("«فرض کن ساخته شده»"); if (!F2.gen) miss.push("«شکلت عمومی است یا خاص؟»"); else if (F2.gen === "special" && toks(F2.genWhy).length < 2) miss.push("«کدام ویژگیِ شکل خاص است و چرا»"); if (txt(F2.lab).length < 2) miss.push("«نام‌ها روی شکل»"); }
      if (hasPrev) { var cur = { one: d.one, u: d.u, c: d.c, dl: items }; if (coreOf(cur) !== coreOf(prev)) { if (!d.restate) miss.push("«بیانِ تازه نسبت به پیشین» (هم‌ارز، گسترده‌تر، باریک‌تر یا دیگر)"); else if (toks(d.restateWhy).length < 2) miss.push("«چه چیزی عوض شد و چرا؟»"); } }
      if (fresh && !txt(d.guess)) miss.push("«حدس»");
      if (fresh && txt(d.guess) && !txt(d.test)) miss.push("«آزمونِ حدس»");
      if (fresh && txt(d.guess) && !d.conf) miss.push("«اطمینان به حدس»");
      if (fresh && txt(d.guess) && (d.conf === "100" || NOREF.test(norm(d.test))) && (toks(d.gChal).length < 3 || NOREF.test(norm(d.gChal)))) { d.showGChal = true; miss.push("«چه چیزی حدست را رد می‌کند؟»"); }
      if (fresh && txt(d.guess) && d.gWant === "yes" && +d.conf > 50 && toks(d.gContra).length < 2) miss.push("«قوی‌ترین شاهدِ خلافِ حدس»");
      var DW = !txt(d.dead) ? null : prev.deadTxt === txt(d.dead) && prev.deadline ? { date: prev.deadline } : A.willWhen(d.dead);
      if (txt(d.dead) && !(DW && DW.date && !DW.past)) miss.push("«مهلت» (روزِ مشخص و نگذشته بنویس، یا خالی بگذار)");
      var sg = softGate(d, soft, miss);   // هشدارها پس از فیلدهای واقعاً خالی
      return { miss: miss, warn: warn, items: items, DW: DW, soft: sg };
    }
    function commit(v, V) {
      var L = live(s), items = V.items, DW = V.DW, at = nowISO();
      if (uOf(s)) { L.uHist = L.uHist || []; L.uHist.push(JSON.parse(JSON.stringify(s.u[1]))); }
      s.type = d.type; r.p.kind = d.type;
      /* R2: داور و فضایی بودن روی خودِ رکورد — تکمنبع؛ ثبتِ فهم یعنی کاربر آن را تأیید کرد */
      var objC = d.type === "prove" || d.type === "pod";   // D1: پیش‌فرضِ دست‌نخورده ⇒ «type»؛ انتخابِ کاربر ⇒ «user»
      r.p.nat = d.nat; r.p.natBy = objC && !d.natSet && d.nat === "objective" ? "type" : "user"; r.p.spatial = !!d.spatial; r.p.spatialBy = "user";
      s.u[1] = { type: d.type, nat: d.nat, one: txt(d.one), why: txt(d.why), u: txt(d.u), d: items.map(function (x) { return txt(x.t); }).join(" · "),
        dl: items.map(function (x) { var o = { id: x.id, t: txt(x.t) }; if (x.src) o.src = x.src; if (d.nat === "practical" && x.eff) { o.eff = x.eff; if (x.eff === "small") o.effWhy = txt(x.effWhy); } return o; }),
        c: txt(d.c), rel: txt(d.rel), suff: d.suff, suffWhy: txt(d.suffWhy), fig: txt(d.fig), deadTxt: txt(d.dead), deadline: DW && DW.date || null, self: v, at: at, done: true, from: "live" };
      var U1 = s.u[1];
      if (d.src) { U1.src = {}; ["one", "u", "c"].forEach(function (k) { if (d.src[k]) U1.src[k] = d.src[k]; }); }
      if ((d.type === "find" || d.type === "pod") && d.sat) U1.sat = d.sat;
      if (txt(d.suffChal) && d.suff === "کافی است") U1.suffChal = txt(d.suffChal);
      if (V.soft) { U1.soft = V.soft; (L.softLog = L.softLog || []).push({ where: "u", keys: V.soft.keys, why: V.soft.why, at: V.soft.at }); }
      if (txt(d.suffCirc) && circular(d.suffWhy, d.u)) { U1.suffCirc = txt(d.suffCirc); if (/پیش\s*فرض|فرض\s*کرد/.test(norm(d.suffCirc))) U1.presup = true; }
      if (d.nat === "practical") { U1.prac = { vague: txt(d.prac.vague), ignore: txt(d.prac.ignore), approx: txt(d.prac.approx), prior: txt(d.prac.prior), measure: txt(d.prac.measure) };
        U1.pracCard = prev.pracCard || null;
        if (!U1.pracCard && A.practicalFrameCard && A.KPRAC_KEYS) { var pp = pracParts(d, items), cd0 = A.practicalFrameCard(r.p.title, A.KPRAC_KEYS.map(function (k) { return [k[1], txt(pp[k[0]])]; }), "lprob:practical"); if (cd0) U1.pracCard = cd0.id; } }
      var nrows = (d.nota || []).filter(function (x) { return txt(x.s) && txt(x.m); }).map(function (x) { return { s: txt(x.s), m: txt(x.m) }; }); if (nrows.length) U1.nota = nrows;
      U1.spatial = !!d.spatial;
      if (d.type === "find" && d.dep === "yes") U1.dep = txt(d.depWhy); else if (d.dep === "no") U1.dep = "";
      if (d.spatial) U1.figc = { done: txt(d.figc.done), gen: d.figc.gen, genWhy: txt(d.figc.genWhy), lab: txt(d.figc.lab) };
      if (hasPrev && d.restate) { U1.restate = { rel: d.restate, why: txt(d.restateWhy), prevOne: prev.one, prevU: prev.u, at: at }; (L.restates = L.restates || []).push(U1.restate); }
      U.seed(s, "u");
      if (fresh) {
        var gC = chatG ? g0 : null;
        s.g[1] = { guess: txt(d.guess), conf: +d.conf || null, test: txt(d.test), testRes: "", ifRef: d.ifRef, before: true, seen: false, at: at, from: "live" };
        /* RN2c: همان حدسِ گفت‌وگو، حالا با اطمینان و آزمون — یک حدس، نه دو؛ منبعش می‌ماند */
        if (gC) { s.g[1].chatFrom = { sess: gC.sess || (gC.src && gC.src.sess) || "", at: gC.at || "", guess: gC.guess, by: gC.by || "", mid: gC.mid || (gC.src && gC.src.mid) || "" }; if (gC.src) s.g[1].src = gC.src; if (gC.fixHist) s.g[1].fixHist = gC.fixHist; if (gC.at) s.g[1].at = gC.at; if (gC.caseId) s.g[1].caseId = gC.caseId; }
        if (txt(d.gChal)) s.g[1].chal = txt(d.gChal);
        if (d.ifRef && d.ifRef !== IFREF[0]) s.g[1].ifRefWhy = txt(d.ifRefWhy);
        if (d.gWant) s.g[1].want = d.gWant;
        if (d.kit && A.solveKitEmpty && !A.solveKitEmpty(d.kit)) s.g[1].kit = U.kitCopy(d.kit);
        U.seed(s, "g");
        /* حدسِ دلخواهِ مطمئن ⇒ «اثبات یا رد کن» در کارخانه (همان مسیرِ ادعا ⇐ پرونده) */
        if (d.gWant === "yes" && +d.conf > 50 && txt(d.gContra) && A.newCase) {
          s.g[1].contra = txt(d.gContra);
          var cs = A.newCase({ title: clip("اثبات یا رد کن: " + txt(d.guess), 70), input: "اثبات یا رد کن: " + txt(d.guess) + "\nقوی‌ترین شاهدِ خلاف: " + txt(d.gContra), src: { type: "lprob", id: pid } });
          if (cs) { L.claims.push({ t: txt(d.guess), caseId: cs.id, at: at, pod: true, contra: txt(d.gContra), from: "guess" }); s.g[1].caseId = cs.id; }
        }
      }
      items.forEach(function (x) { L.dSeq = Math.max(L.dSeq || 0, idNum(x.id)); });
      L.reU = false; delete L.uDraft; if (r.dormant && !r.woke) r.woke = nowISO(); S.put(r); S.put(pg); delete UD[pid]; if (dTimer) clearTimeout(dTimer);
      A.toast("فهمت ثبت شد؛ از فردا بی‌نگاه مرور می‌شود."); A.go("lprob", pid, "plan");
    }
    function showGrade(V) {
      out.innerHTML = "";
      V.warn.forEach(function (w) { out.appendChild(h("p", { class: "small warnline lp-uwarn" }, w)); });
      out.appendChild(h("div", { class: "card soft small lp-ugrade" }, h("p", {}, h("strong", {}, "صورتِ خودت: "), r.p.statement),
        h("p", {}, "۲ = مجهول، همهٔ داده‌ها و همهٔ بخش‌های شرط آمده و با صورت می‌خواند؛ ۱ = چیزی جا افتاد یا مبهم بود؛ ۰ = صورت چیزِ دیگری می‌گوید."),
        h("p", { class: "muted" }, "ثبتِ فهم تا این داوری را نکنی تمام نمی‌شود — با بازسازیِ صفحه هم همین‌جا می‌ماند.")));
      out.appendChild(U.gradeBtns(function (v) { var V2 = vald(); if (V2.miss.length) { d.gradePending = false; saveNow(); A.toast("اول این‌ها را بنویس: " + V2.miss.join("، "), "bad"); A.render(); return; } commit(v, V2); }, "فهمت با صورتی که نوشتی چقدر می‌خواند؟"));
    }
    var saveBtn = h("button", { class: "btn lp-usave", type: "button", onclick: function () {
      /* دورِ ۲ (s02): جملهٔ کلی که پس از «ثبتِ کل» دوباره رونوشت شد ⇒ دروازهٔ «اول کل» دوباره جلوی چشم (نه پیامی دربارهٔ فیلدی که دیده نمی‌شود) */
      var ww = wholeWhy(d, r); if (ww.length) { d.wholeOk = false; d.lastMiss = null; rerender(); A.toast("هنوز نه: " + ww.join("؛ "), "bad"); return; }
      var V = vald();
      if (V.miss.length) { d.gradePending = false; d.lastMiss = V.miss; A.toast(missToast(d, V.miss, "زیرِ دکمه"), "bad"); if ((d.showChal && !box.querySelector(".lp-suffchal")) || (d.showGChal && !box.querySelector(".lp-gchal")) || (d.showCirc && !box.querySelector(".lp-suffcirc"))) { rerender(); return; } out.innerHTML = ""; out.appendChild(missBox("lp-umiss", "lpSoftWhy", d, V.miss)); return; }
      d.lastMiss = null; d.gradePending = true; saveNow(); saveBtn.disabled = true; showGrade(V);
    } }, "ثبتِ فهم");
    box.appendChild(saveBtn);
    box.appendChild(out);
    if (d.gradePending && wholeWhy(d, r).length) { d.gradePending = false; d.wholeOk = false; }
    if (d.gradePending) { var V0 = vald(); if (V0.miss.length) d.gradePending = false; else { saveBtn.disabled = true; showGrade(V0); } }
    else if (d.lastMiss && d.lastMiss.length) out.appendChild(missBox("lp-umiss", "lpSoftWhy", d, d.lastMiss));
    box.addEventListener("input", saveDraft); box.addEventListener("change", saveDraft);
    return box;
  }
  var RESTATE_FA = {}; RESTATE.forEach(function (x) { RESTATE_FA[x[0]] = x[1].split(" — ")[0]; });
  function uSum(s) {
    var u = uOf(s); if (!u) return null; var T = T0(u.type), L = live(s);
    var o = h("div", { class: "small lp-usum" }, h("p", { class: "muted lp-natsum" }, "داور: " + NAT[u.nat || "life"].fa.split(" — ")[0]), h("p", {}, h("strong", {}, "کل: "), mx(u.one), fixNote(u, "one")), h("p", {}, h("strong", {}, T.u + " "), mx(u.u), fixNote(u, "u")),
      h("ul", {}, (u.dl || []).map(function (x) { return h("li", {}, mx(x.t), fixNote(u, "t", x.id), x.eff === "small" ? " — کنار گذاشته (اثرِ ناچیز): " + (x.effWhy || "") : x.eff === "big" ? " — اثرِ محسوس" : ""); })), h("p", {}, h("strong", {}, "شرط: "), mx(u.c), fixNote(u, "c")), u.why ? h("p", { class: "muted" }, "چرا برایت مهم است: " + u.why) : null);
    if (u.prac) o.appendChild(h("p", { class: "lp-pracsum" }, "خط کشیدی: " + (u.prac.ignore || "—") + " · تقریبِ کافی: " + (u.prac.approx || "—")));
    if ((u.nota || []).length) o.appendChild(h("table", { class: "small lp-notasum" }, h("tbody", {}, u.nota.map(function (x) { return h("tr", {}, h("td", { dir: "auto" }, x.s), h("td", {}, x.m)); }))));
    if (u.figc) o.appendChild(h("p", { class: "lp-figsum" }, "شکل (فرض کن ساخته شده): " + u.figc.done + (u.figc.gen === "special" ? " — حالتِ خاص: " + (u.figc.genWhy || "") : " — عمومی")));
    var rs = (L.restates || []); if (rs.length) o.appendChild(h("ul", { class: "lp-restsum" }, rs.map(function (x) { return h("li", {}, "بیانِ تازه نسبت به «" + clip(x.prevOne, 60) + "»: " + (RESTATE_FA[x.rel] || x.rel) + " — " + x.why); })));
    return o;
  }

  /* ---------- طرح: پرسشِ همین لحظه، یکی‌یکی، از کلی به خاص ---------- */
  var AD = {};
  function askCard(r, pg, s) {
    var pid = r.p.id, t = typeOf(r, s), Q = phaseQs(r, s, "p");   // A11: همان فهرستِ نوع‌دارِ مربی و دستیار (یک منبع)
    if (!Q.length) return null;
    var tut = pg.tut = pg.tut || {}; tut.qi = tut.qi || {};
    /* هر مسئلهٔ تازه از پرسشی آغاز می‌کند که کمتر از همه ورزیده شده (پایین‌ترین پلهٔ نردبان؛ در برابری، کلی‌ترین) و از آن‌جا به ترتیبِ کلی ⇐ خاص
       جلو می‌رود — نه همیشه از پرسشِ ۱؛ پرسش‌هایی که از آنِ خودت شده‌اند در چرخه با «اول خودت بپرس» می‌آیند */
    if (tut.qi.lplan == null) { var best = 0, br = Infinity; Q.forEach(function (q, i) { var rg = A.qRung ? A.qRung(q) : 0; if (rg < br) { br = rg; best = i; } }); tut.qi.lplan = best; S.put(pg); }
    /* F2 (دورِ ۵، s30/s33/s35): همان قاعدهٔ پرسشِ نوبت (qOk) — «همهٔ داده‌ها؟» پیش از وجودِ طرح پرسیده نمی‌شود؛ کارت از آن می‌گذرد (و می‌شمارد‌ش) */
    for (var sk = 0; sk < Q.length && !qOk(s, Q[(tut.qi.lplan || 0) % Q.length]); sk++) tut.qi.lplan = (tut.qi.lplan || 0) + 1;
    if (sk) S.put(pg);
    var qi = (tut.qi.lplan || 0) % Q.length, q = Q[qi], P = tut.plan = tut.plan || [];
    /* تور ۱ ِ پولیا (s30): خواندنِ مکانیکی — سه پاسخِ پیاپیِ یکسان یا تقریباً خالی (مثلاً «کمک نکرد»)، یا سه «کمک نکرد» در داوری، یا رسیدن به
       تهِ فهرست (دورِ دوم بی‌صدا آغاز نمی‌شود) ⇒ هشدارِ «پرسش‌ها را مکانیکی نخوان» و «کدام پرسش واقعاً حالا می‌خواند؟» (A164) */
    var rt = roteState(pg, s, Q);
    if (rt) return roteCard(r, pg, s, Q, rt);
    var cur = P.filter(function (e) { return e && e.src === "live" && e.qi === qi && e.q === q && !e.skip; }).pop();
    var box = h("section", own({ class: "card soft lp-ask", "data-qi": qi }), h("div", { class: "eyebrow" }, "❔ پرسشِ همین لحظه (طرح‌ریزی) · پرسشِ " + fa(qi + 1) + " از " + fa(Q.length) + " — از کلی به خاص"));
    function next() { tut.qi.lplan = (tut.qi.lplan || 0) + 1; S.put(pg); delete AD[pid]; A.render(); }
    var u = uOf(s); if (u && u.u) box.appendChild(h("p", { class: "small sv-goal" }, "🎯 هدف را گم نکن — " + goalWord(r, s) + ": «" + clip(u.u, 140) + "»"));
    if (cur && cur.self == null) {
      box.appendChild(h("p", {}, h("strong", {}, "پرسش: "), q));
      box.appendChild(h("p", { class: "small" }, "پاسخت: «" + cur.text + "»"));
      box.appendChild(U.gradeBtns(function (v) { cur.self = v; cur.selfAt = nowISO(); cur.selfD = A.today(); S.put(pg); A.render(); }, "این پرسش راهی باز کرد؟"));
      return box;
    }
    if (cur) {
      box.appendChild(h("p", {}, h("strong", {}, "پرسش: "), q));
      box.appendChild(h("p", { class: "small" }, "پاسخت: «" + cur.text + "» · کمک کرد: " + ["نه", "تاحدی", "بله"][cur.self]));
      box.appendChild(h("button", { class: "btn sm lp-asknext", type: "button", onclick: next }, "پرسشِ بعد (کمی خاص‌تر)"));
      return box;
    }
    var gate = A.solveSelfAskGate ? A.solveSelfAskGate(pg, q, { lv: 1, sid: "live:" + qi, ph: "p", src: "live", onSkip: function () { P.push({ at: nowISO(), d: A.today(), q: q, qi: qi, skip: true, lv: 1, sid: "live:" + qi, ph: "p", src: "live" }); next(); } }) : null;
    if (gate && !gate.done) { box.appendChild(h("h4", {}, "اول خودت بپرس")); box.appendChild(gate.el); return box; }
    if (gate) box.appendChild(gate.el);
    var d = AD[pid] = AD[pid] || { a: "", data: [] };
    box.appendChild(h("p", { class: "lp-q" }, h("strong", {}, "پرسش: "), q));
    var rung = A.qRung ? A.qRung(q) : 0, nUse = A.qUses ? A.qUses(q).length : 0;
    box.appendChild(h("p", { class: "small muted" }, "چرا این پرسش؟ " + (t === "find" ? U.WHY.p : goalWord(r, s) === "فرضیه" ? "طرحِ آزمودنِ فرضیه از پیوندِ فرض با پیامدهای سنجیدنی‌اش درمی‌آید؛ پرسش‌ها از آشنا به دور و از کل به جزء می‌روند." : "طرحِ اثبات از پیوندِ فرض و حکم درمی‌آید؛ پرسش‌ها از آشنا به دور و از کل به جزء می‌روند.") + " اگر با وضعِ همین لحظه نمی‌خواند، نپرس — پرسشِ بعد را بگیر." + (nUse ? " این پرسش را " + fa(nUse) + " بار به کار برده‌ای (پلهٔ " + fa(rung) + " از نردبان؛ از پلهٔ " + fa(A.Q_OWN_RUNG) + " اول خودت می‌پرسی)." : "")));
    box.appendChild(field("lpAsk", "پاسخِ کوتاهِ تو (به قلمِ خودت)", d.a, function (v) { d.a = v; }, 2));
    var tk = dataTicks(s, "lpAD_", d.data); if (tk) box.appendChild(tk);
    box.appendChild(h("div", { class: "row gap wrap" },
      h("button", { class: "btn sm lp-askgo", type: "button", onclick: function () {
        if (!txt(d.a)) { A.toast("پاسخِ کوتاهت را بنویس — یا «پرسشِ بعد» اگر این پرسش حالا نمی‌خواند.", "bad"); return; }
        P.push({ at: nowISO(), d: A.today(), q: q, qi: qi, text: txt(d.a), data: d.data.slice(), lv: 1, sid: "live:" + qi, ph: "p", src: "live" }); S.put(pg); delete AD[pid]; A.render();
      } }, "ثبتِ پاسخ"),
      h("button", { class: "btn ghost sm lp-askskip", type: "button", onclick: function () { P.push({ at: nowISO(), d: A.today(), q: q, qi: qi, skip: true, lv: 1, sid: "live:" + qi, ph: "p", src: "live" }); next(); } }, "این پرسش حالا نمی‌خواند — پرسشِ بعد")));
    var done = P.filter(function (e) { return e && e.src === "live" && !e.skip && e.text; });
    if (done.length) box.appendChild(h("details", { class: "small lp-askhist" }, h("summary", {}, "پرسش‌هایی که تا حالا پرسیدی (" + fa(done.length) + ")"),
      h("ul", {}, done.map(function (e) { return h("li", {}, "«" + e.q + "» ⇐ «" + e.text + "»" + (e.self != null ? " · کمک: " + ["نه", "تاحدی", "بله"][e.self] : "")); }))));
    return box;
  }

  function roteState(pg, s, Q) {
    var tut = pg.tut || {}, qiS = tut.qi || {}, L = live(s), P = (tut.plan || []).filter(function (e) { return e && e.src === "live" && !e.skip && e.text; });
    var last = P.slice(-3), key = last.map(function (e) { return e.at; }).join("|");
    var same = last.length === 3 && last.every(function (e) { return toks(e.text).join(" ") === toks(last[0].text).join(" "); });
    var empty = last.length === 3 && last.every(function (e) { return toks(e.text).length <= 2; });
    var noHelp = last.length === 3 && last.every(function (e) { return e.self === 0; });
    if ((same || empty || noHelp) && L.roteAck !== key) return { kind: "rote", key: key, why: same ? "سه پاسخِ پیاپیت یکسان بود" : empty ? "سه پاسخِ پیاپیت تقریباً خالی بود" : "سه پرسشِ پیاپی، به داوریِ خودت، کمکی نکرد" };
    var rounds = Math.floor((qiS.lplan || 0) / Q.length);
    if (rounds > (qiS.lwrap || 0)) return { kind: "wrap", rounds: rounds, why: "همهٔ " + fa(Q.length) + " پرسشِ این فهرست را یک دور رفتی" };
    return null;
  }
  A.liveRote = function (pid) { var r = rec(pid); if (!r) return null; var pg = pgOf(pid), s = solOf(pg); return roteState(pg, s, phaseQs(r, s, "p")); };
  var RD0 = {};
  function roteCard(r, pg, s, Q, rt) {
    var pid = r.p.id, L = live(s), tut = pg.tut, d = RD0[pid] = RD0[pid] || { pick: "", why: "" };
    var box = h("section", own({ class: "card soft lp-ask lp-rote", "data-rote": rt.kind }), h("div", { class: "eyebrow" }, "❔ پرسشِ همین لحظه (طرح‌ریزی) — ایست"),
      h("h4", {}, "پرسش‌ها را مکانیکی نخوان"),
      h("p", { class: "small warnline" }, rt.why + ". این فهرست ابزار است، نه آیین: هر روشِ خشک و مکانیکی بد است — پرسشی بپرس که با وضعِ همین لحظه می‌خواند، و اگر هیچ‌کدام نمی‌خواند، مسئله را از زاویهٔ دیگری ببین."),
      selF("lpRotePick", "کدام پرسش واقعاً با وضعِ همین لحظهٔ مسئله می‌خواند؟", Q.map(function (q, i) { return [String(i), clip(q, 90)]; }).concat([["none", "هیچ‌کدام — مسئله را از زاویهٔ دیگری می‌بینم"]]), d.pick, function (v) { d.pick = v; }),
      field("lpRoteWhy", "چرا همین — در وضعِ همین لحظه؟ (به زبانِ خودت)", d.why, function (v) { d.why = v; }, 0));
    box.appendChild(h("div", { class: "row gap wrap" }, h("button", { class: "btn sm lp-rotego", type: "button", onclick: function () {
      if (!d.pick || toks(d.why).length < 2) { A.toast("پرسشی را برگزین و بگو چرا همین حالا می‌خواند.", "bad"); return; }
      (L.rote = L.rote || []).push({ at: nowISO(), d: A.today(), kind: rt.kind, why: txt(d.why), pick: d.pick === "none" ? "" : Q[+d.pick] });
      if (rt.kind === "rote") L.roteAck = rt.key;
      tut.qi = tut.qi || {}; var base = Math.floor((tut.qi.lplan || 0) / Q.length);
      tut.qi.lwrap = base;
      if (d.pick !== "none") tut.qi.lplan = base * Q.length + (+d.pick);
      delete RD0[pid]; S.put(pg);
      if (d.pick === "none") { L.reU = true; S.put(pg); A.go("lprob", pid, "u"); return; }
      A.render();
    } }, "همین را می‌پرسم"),
      h("button", { class: "btn ghost sm lp-rotestuck", type: "button", onclick: function () { stuck(r, pg, s, null); } }, "🪢 گره‌گشا با همین مسئله")));
    return box;
  }

  /* ---------- مسئلهٔ مرتبط: از مسئله‌ها، موقعیت‌ها، ایده‌ها و پرونده‌های خودت (شباهتِ واژه‌ها با کد) ---------- */
  function candidates(pid) {
    var o = [];
    lives().forEach(function (r) { if (r.p.id !== pid) o.push({ type: "eprob", id: r.id, fa: "🔭 " + r.p.title, t: [r.p.title, r.p.statement].join(" "), go: ["lprob", r.p.id] }); });
    (A.probsMine ? A.probsMine() : []).forEach(function (p) { o.push({ type: "eprob", id: "eprob_" + p.id, fa: "🧗 " + p.title, t: [p.title, p.statement, p.answer].join(" "), go: ["e_prob", p.id] }); });
    S.all("kcase").forEach(function (k) { var it = k.intake || {}; o.push({ type: "kcase", id: k.id, fa: "🪢 " + (k.title || "موقعیت"), t: [k.title, it.what, it.expected, it.actual, it.thoughts, it.claim, it.statement].join(" "), go: ["kcase", k.id] }); });
    S.all("idea").forEach(function (x) { o.push({ type: "idea", id: x.id, fa: "💡 " + (x.title || "ایده"), t: [x.title, x.what].concat((x.parts || []).map(function (p) { return p.t; })).join(" "), go: ["idea", x.id] }); });
    S.all("case", function (c) { return !c.sample; }).forEach(function (c) { var d = c.st && c.st.st_intake && c.st.st_intake.data || {}; o.push({ type: "case", id: c.id, fa: "🏭 " + (c.title || "پرونده"), t: [c.title, d.input].join(" "), go: ["e_case", c.id] }); });
    return o;
  }
  /* شباهتِ «مسئلهٔ مرتبط»: عدد و واژه‌های عامِ مقدار و زمان («دو»، «کم»، «ماهانه»، «روز»…) شباهت نمی‌سازند؛ دست‌کم دو واژهٔ معنادارِ مشترک (بازبینیِ دورِ ۶) */
  var SIMSTOP = " یک دو سه چهار پنج شش هفت هشت نه ده صد هزار میلیون میلیارد تومان کم زیاد بیش بیشتر کمتر خیلی کمی تا روز روزه روزانه هفته هفتگی ماه ماهی ماهیانه ماهانه سال سالی سالانه روزی ساعت دقیقه بار اول دوم آخر وقت زمان امروز فردا دیروز همیشه هرگز گاهی هنوز دانم دونم دانی دانیم باید نباید خواهم خواستم کنم شد شده ";
  function toksSim(t) { return toks(t).filter(function (w) { return !/\d/.test(w) && SIMSTOP.indexOf(" " + w + " ") < 0 && w.length >= 3 && !/^[بن][ء-يپچژکگی]{2,}(?:م|یم|ی|د|ید|ند)$/.test(w); }); }   // فعلِ التزامی/منفی («بگیرم»، «نکنیم») موضوع نیست
  A.liveToksSim = toksSim;
  A.liveRelated = function (pid, n) {
    var r = rec(pid); if (!r) return [];
    var pg = pgOf(pid), s = solOf(pg), u = uOf(s) || {};
    var a = toksSim([r.p.title, r.p.statement, u.u, u.d, u.c].join(" "));
    return candidates(pid).map(function (c) { var b = toksSim(c.t), sh = a.filter(function (w) { return hit(w, b); }); return { c: c, sh: sh, s: sh.length / Math.sqrt((a.length || 1) * (b.length || 1)) }; })
      .filter(function (x) { return x.sh.length >= 2; }).sort(function (x, y) { return y.sh.length - x.sh.length || y.s - x.s; }).slice(0, n || 3);
  };
  /* «چه چیزی مشترک است؟» (دورِ ۲، R4): کاربر خودش اعلام می‌کند — روش، مجهول، داده‌ها، شرط، شکل/ساختار (هم‌ریخت، A234) یا نتیجه؛ کد فقط می‌سنجد
     خطِ توضیح مشخص است (سه واژهٔ معنادار) و رونوشتِ صورت نیست — نه «واژهٔ مشترک ندارد». «شکل/ساختار» نگاشتِ خودِ کاربر را می‌خواهد (هر جزء ⇐ جزءِ متناظر). */
  var SHARE = [["method", "روش — همان راه به کار می‌آید"], ["unknown", "مجهول — همان خواسته یا خواسته‌ای شبیه"], ["data", "داده‌ها — همان داده‌ها یا داده‌هایی شبیه"], ["cond", "شرط — همان شرط یا بخشی از آن"], ["form", "شکل/ساختار — هم‌ریخت: هر جزءِ آن متناظرِ جزئی از این"], ["result", "نتیجه‌اش — نتیجهٔ آن را این‌جا به کار می‌برم"]];
  var MAP_RE = /\S+\s*(?:⇐|⇒|←|→|=|:|↔|به\s*جای|متناظر\s*(?:با|ِ)?|یعنی)\s*\S+/;
  function mapOk(t) { return MAP_RE.test(String(t || "")) && toks(t).length >= 2; }
  A.liveMapOk = mapOk;
  function shareMiss(sh, line, map, st) {
    var o = []; if (!sh) o.push("بگو چه چیزی مشترک است (روش، مجهول، داده، شرط، ساختار یا نتیجه)");
    if (!spec(line)) o.push("یک خطِ مشخص بنویس (دست‌کم سه واژهٔ معنادار)"); else if (near(line, st)) o.push("این خط رونوشتِ صورتِ همین مسئله است — بگو دقیقاً چه چیزی از آن مورد می‌آید");
    if (sh === "form" && !mapOk(map)) o.push("ساختارِ یکسان نگاشت می‌خواهد: هر جزءِ آن مسئله ⇐ جزءِ متناظر در این (مثلاً «شهرها ⇐ رأس‌ها، جاده‌ها ⇐ یال‌ها»)");
    return o;
  }
  var RD = {};
  function relatedCard(r, pg, s) {
    var pid = r.p.id, L = live(s), R = A.liveRelated(pid, 3), d = RD[pid] = RD[pid] || { ans: (L.seen && L.seen.ans) || "", where: (L.seen && L.seen.where) || "", fam: (L.seen && L.seen.fam) || "", share: (L.seen && L.seen.share) || "", map: (L.seen && L.seen.map) || "" };
    var prR = proofLike(r, s);   // G5 (دورِ ۶، s03): اثباتی مجهول ندارد — «به حکم نگاه کن»
    var lpR = lifePod(r, s), pvR = prov("rel", prR); if (lpR && pvR) pvR.textContent = podWord(pvR.textContent);
    var box = h("section", own({ class: "card soft lp-rel" }), h("h4", {}, (prR ? "به حکم نگاه کن" : lpR ? "به فرضیه نگاه کن" : "به مجهول نگاه کن") + ": مسئلهٔ مرتبط از کارهای خودت"),
      pvR,
      h("p", { class: "small" }, "سه موردِ نزدیک از مسئله‌ها، موقعیت‌های گره‌گشا، ایده‌ها و پرونده‌های خودت — شباهت با کد (واژه‌های مشترک)، نه مدل؛ ممکن است بی‌ربط باشد. اگر مرتبط است، نتیجه‌اش یا روشش به کار می‌آید؟"));
    if (!R.length) box.appendChild(h("p", { class: "small muted lp-relnone" }, "هنوز موردی با واژه‌های مشترک پیدا نشد."));
    R.forEach(function (x) {
      var linked = L.related.some(function (y) { return y.id === x.c.id; });
      box.appendChild(h("div", { class: "row between wrap lp-relrow", "data-id": x.c.id }, h("button", { class: "linkish", type: "button", onclick: function () { A.go.apply(A, x.c.go); } }, x.c.fa),
        h("span", { class: "small muted" }, "واژه‌های مشترک: " + x.sh.slice(0, 5).join("، ")),
        linked ? h("span", { class: "chip" }, "پیوند خورد") : h("button", { class: "btn ghost sm lp-rellink", type: "button", onclick: function () { L.related.push({ type: x.c.type, id: x.c.id, at: nowISO() }); S.put(pg); A.render(); } }, "مرتبط است — پیوندش بده")));
    });
    /* پیوند به‌تنهایی «به کار بردنِ ابزار» نیست: بنویس دقیقاً چه چیزی از آن مورد به این مسئله می‌آید (نتیجه، روش، عنصرِ کمکی) */
    L.related.forEach(function (x, i) {
      var c = candidates(pid).filter(function (y) { return y.id === x.id; })[0], k = "c" + i, ks = "s" + i, km = "m" + i; d[k] = d[k] != null ? d[k] : x.carry || ""; d[ks] = d[ks] != null ? d[ks] : x.share || ""; d[km] = d[km] != null ? d[km] : x.map || "";
      var rc = h("div", { class: "col gap lp-relcarry", "data-id": x.id }, selF("lpRelS_" + i, "با «" + clip(c ? c.fa : x.id, 60) + "» چه چیزی مشترک است؟", SHARE, d[ks], function (v) { d[ks] = v; A.render(); }),
        field("lpRelC_" + i, "از «" + clip(c ? c.fa : x.id, 60) + "» دقیقاً چه چیزی به این مسئله می‌آید — نتیجه‌اش، روشش یا عنصری کمکی؟", d[k], function (v) { d[k] = v; }, 0));
      if (d[ks] === "form") rc.appendChild(field("lpRelM_" + i, "نگاشت: هر جزءِ آن مسئله ⇐ کدام جزءِ این مسئله؟ (مثلاً «شهرها ⇐ رأس‌ها، جاده‌ها ⇐ یال‌ها»)", d[km], function (v) { d[km] = v; }, 0));
      rc.appendChild(h("button", { class: "btn ghost sm lp-relcsave", type: "button", onclick: function () { var ms = shareMiss(d[ks], d[k], d[km], r.p.statement); if (ms.length) { A.toast("هنوز نه: " + ms.join("؛ ") + ".", "bad"); return; } x.carry = txt(d[k]); x.share = d[ks]; if (d[ks] === "form") x.map = txt(d[km]); else delete x.map; x.carryAt = nowISO(); S.put(pg); A.render(); } }, x.carry ? "به‌روزکردن" : "ثبتِ آنچه به کار می‌آید"));
      box.appendChild(rc);
    });
    box.appendChild(selF("lpSeen", prR ? "همین حکم (یا حکمی شبیه) را جایی دیده‌ای — قضیه‌ای که همین را نتیجه می‌دهد؟" : lpR ? "همین فرضیه (یا فرضیه‌ای شبیه) را جایی دیده‌ای — در زندگیِ خودت یا کارِ دیگران؟" : "همین مجهول (یا مجهولی شبیه) را جایی دیده‌ای — در زندگیِ خودت یا کارِ دیگران؟", [["yes", "بله"], ["no", "نه"]], d.ans, function (v) { d.ans = v; A.render(); }));
    if (d.ans === "yes") { box.appendChild(selF("lpSeenS", "با آن چه چیزی مشترک است؟", SHARE, d.share, function (v) { d.share = v; A.render(); }));
      box.appendChild(field("lpSeenW", "کجا؟ چه چیزی از آن به کار می‌آید — نتیجه‌اش، روشش، یا عنصری کمکی؟", d.where, function (v) { d.where = v; }, 2));
      if (d.share === "form") box.appendChild(field("lpSeenM", "نگاشت: هر جزءِ آن ⇐ کدام جزءِ این مسئله؟", d.map, function (v) { d.map = v; }, 0)); }
    if (d.ans === "no") box.appendChild(field("lpSeenF", "پاسخِ «نه» هم دانش را بسیج می‌کند: پس چه چیزی در این مسئله برایت آشناست؟", d.fam, function (v) { d.fam = v; }, 2));
    box.appendChild(h("button", { class: "btn ghost sm lp-seensave", type: "button", onclick: function () {
      if (!d.ans || (d.ans === "no" && txt(d.fam).length < 3)) { A.toast("بگو دیده‌ای یا نه، و یک جمله دربارهٔ آن.", "bad"); return; }
      if (d.ans === "yes") { var ms = shareMiss(d.share, d.where, d.map, r.p.statement); if (ms.length) { A.toast("هنوز نه: " + ms.join("؛ ") + ".", "bad"); return; } }
      L.seen = { ans: d.ans, where: txt(d.where), fam: txt(d.fam), at: nowISO() }; if (d.ans === "yes") { L.seen.share = d.share; if (d.share === "form") L.seen.map = txt(d.map); } S.put(pg); A.toast("ثبت شد."); A.render();
    } }, "ثبت"));
    if (L.seen) box.appendChild(h("p", { class: "small good lp-seenok" }, "ثبت شد: " + (L.seen.ans === "yes" ? "دیده‌ای — " + L.seen.where : "ندیده‌ای؛ آشنا: " + L.seen.fam)));
    return box;
  }

  /* ---------- فرض کن حل شده — از آخر به عقب ---------- */
  /* تور ۱ ِ پولیا (s21–s29): زنجیره چند پله و چند شاخه دارد — «یک گام پیش‌تر» تا هر جا لازم است، شاخه‌های رقیب (راه‌های دیگری به همان وضع)،
     علامتِ «بن‌بست» با دلیل، و برگزیدنِ یک شاخه؛ نخستین گامِ واقعی با آخرین حلقهٔ شاخهٔ برگزیده سنجیده می‌شود (ترتیبِ اجرا وارونهٔ ترتیبِ اختراع).
     رکوردِ پیشین (before1/before2) یک بار به یک شاخه تبدیل می‌شود (fill-empty)؛ before1/before2 ِ شاخهٔ برگزیده برای خواننده‌های پیشین (مرورِ h) می‌ماند. */
  function backFix(L) {
    var b = L.back; if (!b || b.chains) return b;
    b.chains = [{ links: [b.before1, b.before2].filter(function (x) { return txt(x); }), dead: false, deadWhy: "" }]; b.chosen = 0; return b;
  }
  function liveChains(b) { return ((b && b.chains) || []).map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return !x.c.dead && (x.c.links || []).some(function (t) { return txt(t); }); }); }
  function chosenChain(L) { var b = backFix(L); if (!b) return null; var lc = liveChains(b); if (b.chosen != null && b.chains[b.chosen] && !b.chains[b.chosen].dead) return b.chains[b.chosen]; return lc.length === 1 ? lc[0].c : null; }
  function lastLink(L) { var c = chosenChain(L); if (!c) return ""; var ls = (c.links || []).filter(function (t) { return txt(t); }); return ls[ls.length - 1] || ""; }
  A.liveBackLast = function (pid) { var pg = pgOf(pid); return lastLink(live(solOf(pg))); };
  function bkId(ci, li) { return ci === 0 && li < 2 ? (li === 0 ? "lpBk1" : "lpBk2") : "lpBk_" + ci + "_" + li; }
  var BD = {};
  function backCard(r, pg, s) {
    var pid = r.p.id, L = live(s), b = backFix(L) || {};
    var d = BD[pid] = BD[pid] || { solved: b.solved || "", have: b.have || "", chosen: b.chosen != null ? b.chosen : null, chains: b.chains ? JSON.parse(JSON.stringify(b.chains)) : [{ links: ["", ""], dead: false, deadWhy: "" }] };
    d.chains.forEach(function (c) { c.links = c.links || []; while (c.links.length < 2) c.links.push(""); });
    var box = h("section", own({ class: "card soft lp-bk" }), h("h4", {}, "فرض کن حل شده — از آخر به عقب"),
      h("p", { class: "small" }, "رو برگرداندن از هدف سخت است، ولی نبوغ نمی‌خواهد: وضعِ حل‌شده را دقیق تصور کن (فقط تصور — امکانش را با یقین اشتباه نگیر)، بعد بپرس درست یک گام پیش از آن چه باید برقرار باشد، و باز یک گام پیش‌تر، تا به چیزی برسی که همین حالا در دستِ توست. اگر به یک وضع از چند راه می‌شود رسید، هر راه یک شاخه است؛ شاخه‌ای که به جایی نمی‌رسد بن‌بست است. این زنجیره اندیشه است (طرح)؛ اجرا همان زنجیره است وارونه — نخستین گامِ واقعیِ تو آخرین حلقهٔ شاخهٔ برگزیده است."),
      prov("back"),
      field("lpBkS", "اگر حل شده بود، وضع دقیقاً چه شکلی داشت؟ (دیدنی و مشخص)", d.solved, function (v) { d.solved = v; }, 2));
    function redraw() { A.render(); }
    d.chains.forEach(function (c, ci) {
      var fs = h("fieldset", { class: "col gap lp-bkchain" + (c.dead ? " lp-bkdead" : ""), "data-ci": ci }, h("legend", {}, "شاخهٔ " + fa(ci + 1) + (c.dead ? " — بن‌بست" : d.chosen === ci ? " — برگزیده" : "")));
      c.links.forEach(function (t, li) { fs.appendChild(field(bkId(ci, li), li === 0 ? "درست یک گام پیش از وضعِ حل‌شده، چه باید برقرار باشد؟" : "و یک گام پیش‌تر؟", t, function (v) { c.links[li] = v; }, li === 0 ? 2 : 0)); });
      fs.appendChild(h("div", { class: "row gap wrap" },
        h("button", { class: "btn ghost sm lp-bkdeeper", type: "button", onclick: function () { c.links.push(""); redraw(); } }, "+ یک گام پیش‌تر"),
        h("label", { class: "row gap small", for: "lpBkDead_" + ci }, h("input", { type: "checkbox", id: "lpBkDead_" + ci, checked: c.dead ? true : null, onchange: function (e) { c.dead = e.target.checked; if (c.dead && d.chosen === ci) d.chosen = null; redraw(); } }), "این شاخه بن‌بست است"),
        c.dead ? null : h("label", { class: "row gap small", for: "lpBkPick_" + ci }, h("input", { type: "radio", name: "lpBkPick_" + pid, id: "lpBkPick_" + ci, checked: d.chosen === ci ? true : null, onchange: function () { d.chosen = ci; redraw(); } }), "این شاخه را برمی‌گزینم")));
      if (c.dead) fs.appendChild(field("lpBkDeadW_" + ci, "چرا بن‌بست است؟ (به چه چیزی می‌رسد که در دستت نیست یا شدنی نیست)", c.deadWhy || "", function (v) { c.deadWhy = v; }, 0));
      /* دورِ ۲ (s03؛ C094/C095): نبودِ نشانهٔ پیشرفت از بن‌بست خبر می‌دهد — ولی نشانه‌ها گاهی فریب می‌دهند */
      if (c.dead) fs.appendChild(h("p", { class: "small warnline lp-bkmislead" }, "نبودِ نشانهٔ پیشرفت از بن‌بست خبر می‌دهد، ولی نشانه‌ها گاهی فریب می‌دهند (C095): پیش از کنار گذاشتنِ این شاخه بپرس کدام حلقه‌اش واقعاً ناشدنی است — شاید فقط همان یک حلقه را باید عوض کرد، نه کلِ شاخه را."));
      box.appendChild(fs);
    });
    box.appendChild(h("button", { class: "btn ghost sm lp-bkbranch", type: "button", onclick: function () { d.chains.push({ links: ["", ""], dead: false, deadWhy: "" }); redraw(); } }, "+ شاخهٔ رقیب (راهِ دیگری به همان وضع)"));
    box.appendChild(field("lpBkH", "کدام از این‌ها همین حالا در دستِ توست (کدام داده)؟", d.have, function (v) { d.have = v; }, 0));
    box.appendChild(h("button", { class: "btn ghost sm lp-bksave", type: "button", onclick: function () {
      var miss = [], chains = d.chains.map(function (c) { return { links: c.links.map(txt).filter(Boolean), dead: !!c.dead, deadWhy: txt(c.deadWhy) }; });
      if (txt(d.solved).length < 3) miss.push("وضعِ حل‌شده");
      if (!chains.some(function (c) { return !c.dead && c.links.length && c.links[0].length >= 3; })) miss.push("دست‌کم یک شاخهٔ زنده با «گامِ پیش از آن»");
      chains.forEach(function (c, i) { if (c.dead && toks(c.deadWhy).length < 2) miss.push("دلیلِ بن‌بست بودنِ شاخهٔ " + fa(i + 1)); });
      var lc = chains.map(function (c, i) { return { c: c, i: i }; }).filter(function (x) { return !x.c.dead && x.c.links.length; });
      var ch = d.chosen != null && chains[d.chosen] && !chains[d.chosen].dead && chains[d.chosen].links.length ? d.chosen : lc.length === 1 ? lc[0].i : null;
      if (lc.length > 1 && ch == null) miss.push("از شاخه‌های رقیب یکی را برگزین (یا بن‌بستش را علامت بزن)");
      if (miss.length) { A.toast("اول این‌ها: " + miss.join("، "), "bad"); return; }
      var C = chains[ch];
      L.back = { solved: txt(d.solved), chains: chains, chosen: ch, have: txt(d.have), before1: C.links[0] || "", before2: C.links[1] || "", at: nowISO() };
      delete BD[pid]; S.put(pg); A.toast("ثبت شد."); A.render();
    } }, "ثبتِ کار به عقب"));
    if (L.back && L.back.at) {
      var ll = lastLink(L);
      box.appendChild(h("p", { class: "small good lp-bkok" }, "ثبت شد (" + A.fdate(A.localDay ? A.localDay(L.back.at) : String(L.back.at).slice(0, 10)) + ")." + (ll ? " نخستین گامِ اجرا باید آخرین حلقهٔ شاخهٔ برگزیده باشد: «" + clip(ll, 100) + "»." : "")));
    }
    return box;
  }

  /* ---------- مسئلهٔ کمکی ---------- */
  var XD = {};
  var AUX = [["special", "خاص‌تر/ساده‌تر (یک حالت، یک نمونهٔ کوچک)"], ["general", "کلی‌تر"], ["analog", "مشابه (قیاسی) — جای دیگری که همین ساختار را دارد"], ["part", "فقط بخشی از شرط را نگه دار"]];
  function auxCard(r, pg, s) {
    var pid = r.p.id, L = live(s), d = XD[pid] = XD[pid] || { k: "", t: "", bridge: "" };
    var box = h("section", own({ class: "card soft lp-aux" }), h("h4", {}, "مسئلهٔ کمکی"),
      h("p", { class: "small" }, "اگر همین را نمی‌توانی حل کنی، اول مسئلهٔ مرتبطی را حل کن. دلیلِ خوبِ انتخاب: دست‌یافتنی‌تر است، چیزی یادت می‌دهد، یا وقتی از اصلی خسته‌ای تازه است. پلِ برگشت را همین حالا بنویس — وگرنه مسئلهٔ اصلی گم می‌شود."),
      selF("lpAuxK", "چه نوع مسئلهٔ کمکی؟", AUX, d.k, function (v) { d.k = v; A.render(); }),   // نوع ⇒ پرسشِ ویژه‌اش (حدِ قیاس، استدلالِ تعمیم) همان‌جا
      field("lpAuxT", "مسئلهٔ کمکی را بنویس", d.t, function (v) { d.t = v; }, 2),
      field("lpAuxB", "از آن چطور به مسئلهٔ اصلی برمی‌گردی؟", d.bridge, function (v) { d.bridge = v; }, 0));
    /* A7 (دورِ ۳): قیاس بی حدش نیست — «کجا این شباهت می‌شکند؟» (C150 همان روحِ «هر ضرب‌المثل ضدِ خود را دارد»: شباهت راهنماست، نه برهان) */
    /* F7 (دورِ ۵، s04): «فقط بخشی از شرط را نگه دار» بی پرسشِ کتاب ناقص است — «مجهول چگونه تغییر می‌کند؟» (C045) */
    if (d.k === "part") box.appendChild(field("lpAuxVary", "مجهول چگونه تغییر می‌کند؟ — با کنار گذاشتنِ آن بخش، مجهول تا کجا معین می‌شود و وقتی آن بخش را برمی‌گردانی چطور تغییر می‌کند؟", d.vary || "", function (v) { d.vary = v; }, 0));
    if (d.k === "analog") box.appendChild(field("lpAuxLim", "کجا این شباهت می‌شکند؟ (کدام جزءِ آن مسئله این‌جا متناظری ندارد یا فرق می‌کند)", d.lim || "", function (v) { d.lim = v; }, 0));
    /* A3: «خاص ⇐ عام» برای مسئلهٔ کامل‌بیان‌شده استدلالِ تعمیم می‌خواهد (حالتِ خاص چیزی کلی را ثابت نمی‌کند) — هشدار همین‌جا */
    if (d.k === "special" && natOf(s, r) === "objective") box.appendChild(h("p", { class: "small muted lp-auxgenq" }, "پلِ «حالتِ خاص ⇐ مسئلهٔ اصلی» باید بگوید چرا نتیجهٔ خاص برای همه برقرار است: استقرا، «برای هر … چون …»، تقارن، یا «بی کاستن از کلیت». وگرنه حالتِ خاص فقط حدس می‌دهد."));
    var aout = h("p", { class: "small bad lp-auxmiss", "aria-live": "polite" });
    box.appendChild(h("button", { class: "btn ghost sm lp-auxsave", type: "button", onclick: function () {
      var miss = [];
      if (!d.k || txt(d.t).length < 3 || txt(d.bridge).length < 3) miss.push("نوع، مسئلهٔ کمکی و پلِ برگشت لازم است");
      if (d.k === "analog" && toks(d.lim).length < 2) miss.push("بگو کجا این شباهت می‌شکند (دست‌کم دو واژهٔ معنادار)");
      if (d.k === "part" && toks(d.vary).length < 2) miss.push("بگو مجهول چگونه تغییر می‌کند (دست‌کم دو واژهٔ معنادار)");
      /* G6 (دورِ ۶، s29): همان پیام یک بار — زیرِ دکمه؛ toast فقط می‌گوید ثبت نشد (پیش‌تر همان متن دو بار پشتِ هم دیده می‌شد) */
      if (miss.length) { aout.textContent = "هنوز نه: " + miss.join("؛ ") + "."; A.toast("مسئلهٔ کمکی هنوز ثبت نشد — کمبودش زیرِ «ثبتِ مسئلهٔ کمکی» آمده است.", "bad"); return; }
      var ax = { k: d.k, t: txt(d.t), bridge: txt(d.bridge), at: nowISO() }; if (d.k === "analog") ax.lim = txt(d.lim); if (d.k === "part") ax.vary = txt(d.vary);
      if (d.k === "special" && natOf(s, r) === "objective") ax.gen = genArg(ax.bridge);
      L.aux.push(ax); delete XD[pid]; S.put(pg); A.render();
    } }, "ثبتِ مسئلهٔ کمکی"));
    box.appendChild(aout);
    if (L.aux.length) box.appendChild(h("ul", { class: "small lp-auxlist" }, L.aux.map(function (a) { return h("li", {}, "«" + a.t + "» (" + ((AUX.filter(function (x) { return x[0] === a.k; })[0] || [])[1] || "") + ") — برگشت: " + a.bridge + (a.lim ? " · جایی که شباهت می‌شکند: " + a.lim : "") + (a.vary ? " · مجهول چگونه تغییر می‌کند: " + a.vary : ""),
      a.gen === false ? h("span", { class: "warnline lp-auxnogen" }, " — از حالت خاص به عام بدون استدلال: پل نمی‌گوید چرا برای همه برقرار است") : null); })));
    return box;
  }
  /* استدلالِ تعمیم (A3): استقرا، تقارن، «بی کاستن از کلیت»، نگاشتِ هم‌ریخت — یا سورِ کلی («برای هر …»، «دلخواه») همراهِ دلیل («چون»، «زیرا»، «بنا بر») */
  var GEN_STRONG = /استقرا|تقارن|متقارن|کاستن\s*از\s*کلیت|هم\s*ریخت|نزول/, GEN_Q = /(?:برای|به\s*ازای)\s*(?:هر|همه)|دلخواه/, GEN_WHY = /(?:^|\s)(?:چون|زیرا|چرا\s*که|بنا\s*بر|بنابر|به\s*دلیل)(?=\s)|هیچ\s*جا\s*از|استفاده\s*نکرد/;
  function genArg(t) { var x = norm(t); return GEN_STRONG.test(x) || (GEN_Q.test(x) && GEN_WHY.test(x)); }

  /* ---------- حرکت‌ها: از ۲۷ حرکت، با دلیلِ یک‌خطیِ خودت ---------- */
  var MD = {};
  function movesCard(r, pg, s) {
    var pid = r.p.id, L = live(s), d = MD[pid] = MD[pid] || { mv: "", why: "" }, ML = A.MOVE_LIST || [];
    if (!ML.length) return null;
    var box = h("section", own({ class: "card soft lp-moves" }), h("h4", {}, "کدام حرکت‌ها؟"),
      h("p", { class: "small" }, "از حرکت‌های حلِ مسئله آن‌هایی را برگزین که این‌جا به کار می‌آیند — هر کدام با یک دلیلِ کوتاه. «همهٔ کلیدها را بیازما»: فهرستِ آزموده‌ها همین‌جا می‌ماند."),
      selF("lpMv", "حرکت", ML.map(function (m) { return [m.id, m.fa]; }), d.mv, function (v) { var re = (v === "mv_analogy") !== (d.mv === "mv_analogy"); d.mv = v; if (re) A.render(); }),
      field("lpMvWhy", "چرا این حرکت این‌جا؟ (یک خط)", d.why, function (v) { d.why = v; }, 0));
    /* A7: «قیاس از حوزهٔ دیگر» حدِ شباهت را هم می‌خواهد */
    if (d.mv === "mv_analogy") box.appendChild(field("lpMvLim", "کجا این شباهت می‌شکند؟ (کدام جزءِ آن حوزه این‌جا متناظری ندارد)", d.lim || "", function (v) { d.lim = v; }, 0));
    box.appendChild(h("button", { class: "btn ghost sm lp-mvadd", type: "button", onclick: function () {
      if (!d.mv || txt(d.why).length < 3) { A.toast("حرکت و دلیلش را بنویس.", "bad"); return; }
      /* دلیلی که «ابزارِ طرح» شمرده نمی‌شود بی‌صدا رد نمی‌شود (دورِ ۲، s23): همین‌جا گفته می‌شود چرا */
      if (!spec(d.why)) { A.toast("دلیل را مشخص‌تر بنویس: چرا همین حرکت در همین مسئله (دست‌کم سه واژهٔ معنادار).", "bad"); return; }
      if (near(d.why, r.p.statement)) { A.toast("دلیل رونوشتِ صورتِ مسئله است — بگو این حرکت این‌جا چه می‌کند.", "bad"); return; }
      if (d.mv === "mv_analogy" && toks(d.lim).length < 2) { A.toast("قیاس: بگو کجا این شباهت می‌شکند (دست‌کم دو واژهٔ معنادار).", "bad"); return; }
      if (!L.moves.some(function (m) { return m.mv === d.mv; })) { var mv0 = { mv: d.mv, why: txt(d.why), at: nowISO() }; if (d.mv === "mv_analogy") mv0.lim = txt(d.lim); L.moves.push(mv0); } delete MD[pid]; S.put(pg); A.render();
    } }, "افزودنِ حرکت"));
    if (L.moves.length) box.appendChild(h("div", { class: "col gap lp-mvlist" }, L.moves.map(function (m) { return h("div", { class: "row gap wrap small" }, A.moveLink ? A.moveLink(m.mv) : m.mv, h("span", {}, m.why)); })));
    return box;
  }

  /* ---------- طرح در یک جمله + داده‌های به‌کارنرفته ---------- */
  /* پولیا، عمق: طرح دست‌کم یک ابزارِ طرح را واقعاً به کار گرفته باشد — کد فقط می‌سنجد ناخالی، مشخص (چند واژهٔ معنادار) و رونوشتِ صورت نیست */
  function near(a, b) { return !!(A.kNearCopy && txt(a) && txt(b) && A.kNearCopy(a, b)); }
  /* A13 (دورِ ۳، s29/s36): «مسئلهٔ تازه» ِ بازنگری با «عوض کردنِ داده یا شرط» (پولیا: «داده‌ها را عوض کن») ساخته می‌شود — پس فقط رونوشت رد می‌شود:
     همان واژه‌ها پس از یکسان‌سازیِ فاصله، نیم‌فاصله، خطِ رقم و نشانه‌گذاری؛ چهارضلعی ⇐ پنج‌ضلعی یا ۵ ⇐ ۴ مسئلهٔ تازه است. */
  function sameText(a, b) { var f = function (t) { return norm(t).split(/[^0-9a-zء-یپچژکگ]+/).filter(Boolean).join(" "); }; return !!(txt(a) && txt(b)) && f(a) === f(b); }
  function spec(t, n) { return toks(t).length >= (n || 3); }
  function heurUsed(r, s) {
    var L = live(s), u = uOf(s) || {}, o = [], st = r.p.statement;
    if (L.back && spec(L.back.solved) && spec(L.back.before1, 2) && !near(L.back.solved, st) && !near(L.back.solved, u.one)) o.push("back");
    if (L.aux.some(function (a) { return spec(a.t) && spec(a.bridge, 2) && !near(a.t, st); })) o.push("aux");
    /* دورِ ۲ (R4، s23): دلیلِ حرکت فقط در برابرِ صورتِ مسئله رونوشت‌سنجی می‌شود (نه در برابرِ نامِ خودِ حرکت — دلیلِ درست اغلب همان واژه‌ها را دارد) */
    if (L.moves.some(function (m) { return spec(m.why) && !near(m.why, st); })) o.push("move");
    /* A13 (s04): پاسخِ مشخص به «پرسشِ همین لحظه» ِ طرح هم به کار بردنِ ابزارِ طرح است (همان پرسش‌های کتاب) */
    var pgH = pgOf(r.p.id); if (((pgH.tut || {}).plan || []).some(function (e) { return e && e.src === "live" && !e.skip && spec(e.text) && !near(e.text, st); })) o.push("ask");
    if (L.related.some(function (x) { return spec(x.carry) && !near(x.carry, st) && (x.share !== "form" || mapOk(x.map)); }) || (L.seen && L.seen.ans === "yes" && spec(L.seen.where) && !near(L.seen.where, st) && (L.seen.share !== "form" || mapOk(L.seen.map)))) o.push("rel");
    return o;
  }
  A.liveHeur = function (pid) { var r = rec(pid); if (!r) return []; return heurUsed(r, solOf(pgOf(pid))); };
  var HEUR_FA = { back: "از آخر به عقب", aux: "مسئلهٔ کمکی", move: "حرکت با دلیل", rel: "مسئلهٔ مرتبط", ask: "پرسشِ طرح که پاسخش دادی" };
  var PD = {};
  /* دورِ ۲۳ (Q3): پیش‌نویسی که دفترِ داستانِ گفت‌وگو (a45) روی رکورد نوشت، با رسمِ بعدی از رکورد خوانده می‌شود — نه از حافظهٔ کهنهٔ همین صفحه */
  A.liveDraftDrop = function (pid) { delete UD[pid]; delete PD[pid]; try { delete BKD[pid]; } catch (e) { } };
  A.liveMkSrc = function (sid, m, key, val) { return mkSrc(sid, m, key, val); };
  function planCard(r, pg, s) {
    var pid = r.p.id, L = live(s), nat = natOf(s, r), prac = nat === "practical";
    /* تور ۱: دلیل‌های ثبت‌شده در طرحِ پیشین در فرم می‌مانند؛ پیش‌نویسِ طرح روی رکورد (L.planDraft) تا «به‌کارنرفته» و قلابِ دستیار آن را هم ببینند */
    var d = PD[pid] = PD[pid] || { t: (L.plan && L.plan.t) || L.planDraft || "", t2: (L.plan && L.plan.t2) || "", rot: (L.plan && L.plan.rot) || "", cparts: ((L.plan && L.plan.cparts) || []).slice(), relax: (L.plan && L.plan.relax && L.plan.relax.part != null) ? String(L.plan.relax.part) : "", relaxWhy: (L.plan && L.plan.relax && L.plan.relax.why) || "", unused: JSON.parse(JSON.stringify((L.plan && L.plan.unused) || {})) };
    var u0 = uOf(s) || {}, contra = suffNow(s) === "متناقض است" || u0.sat === "no";
    function still() { var dl0 = dataOf(s); return unusedOf(s, pg).filter(function (x) { return !mentions(d.t + "\n" + d.t2 + "\n" + (d.rot || ""), x.t, dl0.filter(function (y) { return y !== x; }).map(function (y) { return y.t; })); }); }   // داده‌ای که در خودِ جملهٔ طرح آمده، به کار رفته است
    var hu = heurUsed(r, s);
    var box = h("section", own({ class: "card lp-plan" }), h("h4", {}, "طرحت"),
      h("p", { class: "small lp-planhint" }, lifePod(r, s) ? "طرح از پیوندِ آنچه در دست داری با فرضیه‌ای که می‌آزمایی درمی‌آید. در یک یا دو جمله: نخست چه، سپس چه — و با کدام داده‌ها." : "طرح از پیوندِ داده و مجهول درمی‌آید. در یک یا دو جمله: نخست چه، سپس چه — و با کدام داده‌ها."),   // R8 (I-live 10، s05)
      h("p", { class: "small lp-heur " + (hu.length ? "good" : "warnline") }, hu.length ? "ابزارِ طرح که به کار بردی: " + hu.map(function (k) { return HEUR_FA[k]; }).join("، ") + "." :
        "پیش از ثبتِ طرح، دست‌کم یکی از ابزارهای بالا را واقعاً به کار ببر: مسئلهٔ مرتبط، از آخر به عقب، مسئلهٔ کمکی، یا حرکتی با دلیلش."));
    if (!hu.length) box.appendChild(prov("p"));
    var hold = h("div", { class: "lp-unhold" }), pout = h("div", { class: "lp-planmisswrap" });
    function drawMiss() { pout.innerHTML = ""; if (d.planMissL && d.planMissL.length) pout.appendChild(missBox("lp-planmiss", "lpPSoftWhy", d, d.planMissL)); }   // A13: پیامِ بازدارنده دیده شود، نه فقط در aria-live ِ toast
    function drawUn() { hold.innerHTML = ""; var un = still(), ua = unusedAsk(un, d.unused, "lpPU_", nat); if (ua) hold.appendChild(ua); else if (dataOf(s).length) hold.appendChild(h("p", { class: "small good lp-allused" }, "همهٔ داده‌ها جایی در پاسخ‌ها یا طرحت آمده‌اند، یا با دلیل کنار گذاشته شده‌اند.")); }
    var tmr = null, ptmr = null;
    function keepDraft() { if (ptmr) clearTimeout(ptmr); ptmr = setTimeout(function () { ptmr = null; if (PD[pid] !== d) return; L.planDraft = txt(d.t); S.put(pg); }, 400); }
    box.appendChild(field("lpPlan", "طرحت: نخست … ، سپس …", d.t, function (v) { d.t = v; keepDraft(); if (tmr) clearTimeout(tmr); tmr = setTimeout(drawUn, 250); }, 2));
    box.appendChild(prov("p2"));
    box.appendChild(field("lpPlan2", prac ? "طرحِ دوم (لازم برای مسئلهٔ عملی): اگر این طرح نشد، چه می‌کنی؟" : "طرحِ دوم (اختیاری): اگر این طرح نشد، چه می‌کنی؟", d.t2, function (v) { d.t2 = v; if (tmr) clearTimeout(tmr); tmr = setTimeout(drawUn, 250); }, 0));
    drawUn(); box.appendChild(hold);
    /* گام‌هایی که به نوبت تکرار می‌شوند (دورِ ۲، s37): گامی که از چرخشِ اعلام‌شده می‌آید «عوض کردنِ طرح» نیست */
    box.appendChild(field("lpPlanRot", "اگر طرحت گام‌هایی دارد که به نوبت یا هر بار تکرار می‌شوند، این‌جا بنویس (اختیاری) — مثلاً «هفتهٔ اول … ، هفتهٔ دوم …»", d.rot, function (v) { d.rot = v; }, 0));
    var ct = condTicks(s, "lpPC_", d.cparts, (typeOf(r, s) === "find" ? "طرحت کدام بخش‌های شرط را به کار می‌گیرد؟" : "طرحت کدام بخش‌های حکم را ثابت می‌کند؟") + " (کد واژه‌هایشان را هم در طرح می‌جوید)"); if (ct) box.appendChild(ct);
    if (u0.dep) box.appendChild(h("p", { class: "small warnline lp-plandep" }, "دادهٔ وابسته به مجهول: «" + clip(u0.dep, 100) + "» — طرحت این وابستگی را چطور می‌نویسد (رابطه‌ای میانِ آن و مجهول)؟ در بازنگری یکنوایی‌اش را می‌سنجی."));
    /* شرطِ متناقض یا برآوردنی‌نبودن (دورِ ۲، s10/s03؛ C045 «فقط بخشی از شرط را نگه دار»، C051 «ثابت کن برآوردنِ هم‌زمانِ بخش‌ها ناممکن است») */
    if (contra) {
      var podH = typeOf(r, s) === "pod", P0 = podH ? dataOf(s).map(function (x) { return x.t; }) : condParts(s);   // «اثبات یا رد کن»: بخش‌های فرض شل می‌شوند
      box.appendChild(h("div", { class: "card soft col gap lp-relax" }, h("h4", {}, u0.sat === "no" ? (podH ? (existQ(r.p.statement) ? "گفتی فرض برآوردنی نیست — کدام بخشِ آن را شل کنی تا موردی پیدا شود؟" : "گفتی فرض برآوردنی نیست — کدام بخشِ فرض را شل کنی تا حکم تهی نباشد؟") : "گفتی شرط برآوردنی نیست") : "گفتی شرط متناقض است"),
        h("p", { class: "small" }, "دو راه: کدام بخشِ شرط (کدام قاعده) را شل کنی تا مسئله شدنی شود — همان «فقط بخشی از شرط را نگه دار» (C045) — یا ثابت کنی که برآوردنِ هم‌زمانِ بخش‌ها ناممکن است (C051). ناممکن بودن هم پاسخ است، اگر ثابت شود."),
        selF("lpRelax", "کدام بخش را شل می‌کنی؟", P0.map(function (t, i) { return [String(i), clip(t, 80)]; }).concat([["prove", "هیچ‌کدام — اول ثابت می‌کنم که ناممکن است"]]), d.relax, function (v) { d.relax = v; }),
        field("lpRelaxW", "چرا همین؟ (با شل کردنش چه چیزی را از دست می‌دهی — یا ناممکن بودن را از کجا ثابت می‌کنی؟)", d.relaxWhy, function (v) { d.relaxWhy = v; }, 0),
        field("lpRelaxVary", "مجهول چگونه تغییر می‌کند؟ — با شل کردنِ همان بخش، مجهول تا کجا معین می‌شود و چطور تغییر می‌کند؟ (اگر ناممکن بودن را ثابت می‌کنی، لازم نیست)", d.relaxVary || "", function (v) { d.relaxVary = v; }, 0)));
    }
    box.appendChild(h("button", { class: "btn lp-plansave", type: "button", onclick: function () {
      var miss = []; if (txt(d.t).length < 5) miss.push("«طرحت»");
      if (contra && (!d.relax || toks(d.relaxWhy).length < 2)) miss.push("«کدام بخشِ شرط را شل می‌کنی (یا ناممکن بودن را ثابت می‌کنی)؟» با دلیل");
      if (contra && d.relax && d.relax !== "prove" && toks(d.relaxVary).length < 2) miss.push("«مجهول چگونه تغییر می‌کند؟»");
      if (prac && toks(d.t2).length < 3) miss.push("«طرحِ دوم» (مسئلهٔ عملی: دو کمان)");
      if (!heurUsed(r, s).length) miss.push("«دست‌کم یک ابزارِ طرح که واقعاً به کار رفته باشد»");
      if (suffDue(s, "p")) miss.push("«کافی است؟» را دوباره پاسخ بده (کارتِ بالای طرح)");
      var bk = L.back && backFix(L); if (bk && liveChains(bk).length > 1 && !chosenChain(L)) miss.push("«از آخر به عقب»: از شاخه‌های رقیب یکی را برگزین");
      var un = still(), soft = [];
      /* دورِ ۱۰ (D5، s28؛ E4): «به‌کارنرفته» حدسی از واژه‌هاست («دوفرزندی» به‌جای «دو بچه») — دادهٔ بی‌پاسخ یک بار هشدار می‌گیرد و «ثبت با همین — دلیل»
         را می‌پذیرد؛ پاسخِ خودِ کاربر («لازم نیست» بی دلیل، «نمی‌دانم» بی جمله) وارسیِ محتوایی است و سد می‌کند */
      var unAns = un.filter(function (x) { var a = d.unused[x.id]; return !a || !a.ans; });
      unAns.forEach(function (x) { soft.push(["unused:" + x.id, "«" + clip(x.t, 40) + "» را در طرحت نیافتم — به کارش بردی؟ (حدسی از واژه‌ها: اگر به نامِ دیگری آمده، همان را در دلیل بگو)"]); });
      unusedMiss(un.filter(function (x) { return unAns.indexOf(x) < 0; }), d.unused).forEach(function (x) { miss.push(x); });
      var sg = softGate(d, soft, miss);
      if (miss.length) { d.planMissL = miss.slice(); drawMiss(); A.toast(missToast(d, miss, "زیرِ دکمه"), "bad"); drawUn(); return; }
      var keep = JSON.parse(JSON.stringify((L.plan && L.plan.unused) || {})); un.forEach(function (x) { var a = d.unused[x.id] || {}; keep[x.id] = unAns.indexOf(x) >= 0 && sg ? { ans: "soft", why: sg.why, t: x.t } : { ans: a.ans, why: txt(a.why), t: x.t }; });
      if (L.plan && L.plan.at && txt(L.plan.t) !== txt(d.t)) (L.planHist = L.planHist || []).push({ t: L.plan.t, t2: L.plan.t2 || "", at: L.plan.at });
      var same0 = L.plan && L.plan.at && txt(L.plan.t) === txt(d.t), pp0 = L.plan || {};
      /* دورِ ۲۰ (RO6، A·A7): ذخیرهٔ دوبارهٔ همان طرح زمانِ کنش و منبعش را نگه می‌دارد (طرح پیش از گامی که ساخت می‌ماند) */
      L.plan = { t: txt(d.t), at: same0 ? pp0.at : nowISO(), d: same0 && pp0.d ? pp0.d : A.today(), unused: keep, heur: heurUsed(r, s) }; if (txt(d.t2)) L.plan.t2 = txt(d.t2); if (same0) ["src", "fixHist", "due", "start"].forEach(function (k) { if (pp0[k] != null) L.plan[k] = pp0[k]; }); if (same0) L.plan.savedAt = nowISO();
      if (txt(d.rot)) L.plan.rot = txt(d.rot); if (d.cparts.length) L.plan.cparts = d.cparts.slice();
      if (sg) { L.plan.soft = sg; (L.softLog = L.softLog || []).push({ where: "p", keys: sg.keys, why: sg.why, at: sg.at }); }
      if (contra) { var podH2 = typeOf(r, s) === "pod"; L.plan.relax = { part: d.relax === "prove" ? "prove" : +d.relax, why: txt(d.relaxWhy), vary: d.relax === "prove" ? "" : txt(d.relaxVary), t: d.relax === "prove" ? "" : ((podH2 ? dataOf(s).map(function (x) { return x.t; }) : condParts(s))[+d.relax] || "") }; if (podH2) L.plan.relax.on = "hyp"; } delete L.planDraft; delete PD[pid];
      U.seed(s, "h");   // ابزارِ طرحی که به کار بردی از حافظه برمی‌گردد (نردبانِ همان تونل)
      S.put(pg); clearBad();
      A.toast(natOf(s, r) === "objective" ? "طرح ثبت شد؛ حالا گامِ اول — هر گام را وارسی کن: روشن می‌بینی که درست است؟ می‌توانی ثابت کنی؟" : "طرح ثبت شد؛ حالا گامِ واقعیِ بعد — با پیش‌بینی."); A.go("lprob", pid, "exec");
    } }, L.plan && L.plan.at ? "به‌روزکردنِ طرح" : "ثبتِ طرح"));
    drawMiss();
    box.appendChild(pout);
    return box;
  }

  /* ---------- کفایت: «هنوز نمی‌دانم» پیگیری می‌شود (تور ۱، s01/s17/s37) ----------
     در طرح (پیش از ثبتِ طرح، لازم) و پس از نخستین گامِ بسته (پیشنهاد) دوباره می‌پرسد؛ هر پاسخ در L.suffLog می‌ماند (فهمِ ثبت‌شده دست نمی‌خورد). */
  var SUFF_OPTS = ["کافی است", "ناکافی است — چیزی کم است", "زائد دارد — بخشی لازم نیست", "متناقض است", "هنوز نمی‌دانم"];
  /* E8 (دورِ ۴، s25): برچسبِ گزینه‌ها با نوع — «اثباتی/اثبات یا رد کن» از فرض و حکم می‌پرسد، نه از «مجهول»؛ مقدارها همان (suffNow و دوری با همان می‌خوانند) */
  var SUFF_FA = { prove: ["همهٔ فرض لازم است و برای حکم بس است", "فرض برای حکم کم است — چیزی کم است", "بخشی از فرض زائد است", "فرض‌ها با هم ناسازگارند", "هنوز نمی‌دانم"],
    pod: ["فرض برای داوری بس است", "فرض برای داوری کم است — چیزی کم است", "بخشی از فرض زائد است", "فرض‌ها با هم ناسازگارند", "هنوز نمی‌دانم"] };
  function suffOpts(ty) { var F0 = SUFF_FA[ty]; return F0 ? SUFF_OPTS.map(function (v, i) { return [v, F0[i]]; }) : SUFF_OPTS.slice(); }
  function suffNow(s) { var lg = live(s).suffLog || [], u = uOf(s) || {}; return lg.length ? lg[lg.length - 1].ans : u.suff; }
  function suffDue(s, where) {
    var u = uOf(s); if (!u || u.suff !== "هنوز نمی‌دانم") return false;
    var L = live(s), lg = L.suffLog || [];
    if (lg.some(function (x) { return x.ph === where; })) return false;
    if (where === "c") return suffNow(s) === "هنوز نمی‌دانم" && L.steps.some(function (x) { return x.closed && x.out && !x.out.auto; });
    return true;
  }
  A.liveSuffNow = function (pid) { var pg = pgOf(pid); return suffNow(solOf(pg)); };
  var SQD = {};
  function suffCard(r, pg, s, where) {
    if (!suffDue(s, where)) return null;
    var pid = r.p.id, L = live(s), u = uOf(s), d = SQD[pid + where] = SQD[pid + where] || { ans: "", why: "" }, T = T0(u.type);
    var box = h("section", own({ class: "card soft lp-suffq", "data-ph": where }), h("h4", {}, "دوباره: " + (String(T.suff || "").split(/[؟?]/)[0] || "آیا شرط برای تعیینِ مجهول کافی است") + "؟"),   // G5 (دورِ ۶، s03): پرسشِ همان نوع (اثباتی: «همهٔ فرض لازم است؟»)
      h("p", { class: "small" }, "در فهم گفتی «هنوز نمی‌دانم»" + (u.suffWhy ? " («" + clip(u.suffWhy, 100) + "»)" : "") + ". " + (where === "p" ? "حالا که داده‌ها و شرط را جدا نوشته‌ای، پیش از طرح دوباره بسنج — پاسخِ «نمی‌دانم» هم پذیرفته است، با دلیلِ تازه." : "حالا که نخستین گام را برداشتی و دیدی چه شد، دوباره بسنج.")),
      selF("lpSuffQ_" + where, T.suff, suffOpts(u.type), d.ans, function (v) { d.ans = v; }),
      field("lpSuffQW_" + where, "چرا؟ (یک جمله)", d.why, function (v) { d.why = v; }, 0));
    box.appendChild(h("button", { class: "btn ghost sm lp-suffqgo", type: "button", onclick: function () {
      if (!d.ans || toks(d.why).length < 2) { A.toast("پاسخ و دلیلش را بنویس.", "bad"); return; }
      (L.suffLog = L.suffLog || []).push({ at: nowISO(), d: A.today(), ph: where, ans: d.ans, why: txt(d.why) }); delete SQD[pid + where]; S.put(pg); A.render();
    } }, "ثبت"));
    return box;
  }

  /* ---------- بردهای کوچک (تور ۱، s34؛ «موفقیت‌های کوچک را بجویید») — یک سطرِ مشخص، بی امتیاز ---------- */
  function win(L, kind, t) { (L.wins = L.wins || []).push({ at: nowISO(), d: A.today(), kind: kind, t: clip(t, 120) }); if (L.wins.length > 40) L.wins = L.wins.slice(-40); }
  var WIN_FA = { pred: "پیش‌بینی‌ات درست درآمد", datum: "یک داده به کار رفت", goal: "یک گام به مجهول نزدیک‌تر", proof: "گامی که ثابتش کردی", idea: "ایده‌ای که پس از کنار گذاشتن آمد", sub: "زیرهدفی که رسیدی" };
  var WIN_PROOF30 = "گامی که برهانش را خودت نوشتی";
  function winLine(L) {
    var w = (L.wins || []).filter(function (x) { return x.d === A.today(); }); if (!w.length) return null;
    var x = w[w.length - 1];
    /* دورِ ۳۰ (surface، C26-39 s27 p4 «✓ … ثابتش کردید: «پس آنچه مدل از هر واژه دارد …»»): «برهان» ِ گام نوشتهٔ خودِ اوست و صفحه درستی‌اش را نمی‌سنجد (C138) —
       برد همان نوشتن است، نه «ثابت شد»؛ نشانِ ✓ (که در همه‌جای صفحه حکمِ سنجش است) برای آن نمی‌آید. */
    if (x.kind === "proof") return h("p", { class: "small good lp-win" }, "✍ " + WIN_PROOF30 + ": «" + x.t + "» — این یک پیشرفتِ واقعی است، نه دلداری؛ درستیِ برهان را صفحه نسنجید.");
    return h("p", { class: "small good lp-win" }, "✓ " + WIN_FA[x.kind] + ": «" + x.t + "» — این یک پیشرفتِ واقعی است، نه دلداری.");
  }

  /* ---------- کنار بگذار تا فردا (تور ۱، s34؛ کارِ ناخودآگاه پس از تلاشِ جدی) ---------- */
  function effort(pg, s) {
    var L = live(s), P = ((pg.tut || {}).plan || []).filter(function (e) { return e && e.src === "live" && !e.skip && e.text; });
    return P.length + L.aux.length + L.moves.length + (L.back ? 1 : 0) + L.related.filter(function (x) { return x.carry; }).length + L.steps.filter(function (x) { return x.closed && x.out && !x.out.auto; }).length;
  }
  /* «تلاشِ جدی» ساختاری است، نه شمارِ قراردادی: دست‌کم یک ابزارِ طرح واقعاً به کار رفته (heurUsed) و دست‌کم یک تلاشِ ثبت‌شده (پاسخ به پرسش یا گامِ بسته) */
  function effortOk(r, pg, s) {
    var L = live(s), P = ((pg.tut || {}).plan || []).filter(function (e) { return e && e.src === "live" && !e.skip && e.text; });
    return heurUsed(r, s).length > 0 && (P.length > 0 || L.steps.some(function (x) { return x.closed && x.out && !x.out.auto; }));
  }
  function incubBtn(r, pg, s, ph) {
    var L = live(s); if (L.incub && !L.incub.back) return null;
    if (!effortOk(r, pg, s)) return null;
    return h("div", { class: "col gap lp-incubwrap" }, prov("incub"), h("button", { class: "btn ghost sm lp-incub", type: "button", onclick: function () {
      L.incub = { at: nowISO(), d: A.today(), due: A.addDays(A.today(), 1), ph: ph }; S.put(pg);
      A.toast("کنار گذاشته شد تا فردا؛ فردا در «امروز» می‌پرسد چه چیزی به ذهنت رسید."); A.render();
    } }, "😴 تلاشِ جدی کردم — کنار بگذار تا فردا"));
  }
  var ID = {};
  function incubCard(r, pg, s) {
    var L = live(s), x = L.incub; if (!x || x.back) return null;
    if (x.due > A.today()) return h("p", { class: "card soft small lp-incubwait" }, "پس از تلاشِ جدی کنارش گذاشتی؛ " + A.fdate(x.due) + " می‌پرسد چه چیزی به ذهنت رسید. اگر زودتر رسید، همین حالا هم ادامه بده.");
    var pid = r.p.id, d = ID[pid] = ID[pid] || { t: "" };
    /* E8 (دورِ ۴، s-D): «دیروز» فقط اگر دیروز بود — شمارِ واقعیِ روزها */
    var nD = x.d && A.daysBetween ? A.daysBetween(x.d, A.today()) : 1;
    var box = h("section", own({ class: "card lp-incubback" }), h("h4", {}, (nD > 1 ? fa(nD) + " روز پیش" : "دیروز") + " کنارش گذاشتی — چه چیزی به ذهنت رسید؟"),
      h("p", { class: "small" }, "کار پس از تلاشِ جدی گاهی در غیابِ تو ادامه پیدا می‌کند: ایده‌ای، پرسشی، شکِ تازه‌ای — حتی «هیچ». همان را بنویس."),
      field("lpIncubT", "چه چیزی به ذهنت رسید؟", d.t, function (v) { d.t = v; }, 2));
    box.appendChild(h("button", { class: "btn sm lp-incubgo", type: "button", onclick: function () {
      if (txt(d.t).length < 2) { A.toast("بنویس چه چیزی رسید — حتی «هیچ».", "bad"); return; }
      x.back = { at: nowISO(), d: A.today(), t: txt(d.t) }; (L.incubLog = L.incubLog || []).push(JSON.parse(JSON.stringify(x)));
      if (toks(d.t).length >= 2) win(L, "idea", d.t);
      delete ID[pid]; S.put(pg); A.render();
    } }, "ثبت و ادامه"));
    return box;
  }

  /* ---------- حدسِ پیش از حل در اجرا: پیامدهای تازهٔ تأییدشده ⇐ سقفِ کارخانه (T_plausible؛ تور ۱، s21–s29) ----------
     n = گام‌هایی که به داوریِ خودت «پیامدی تازه از حدس را تأیید کرد»؛ سقف از خودِ موتور (EPI_FOUND.CAPF.conseq، فقط خواندن) — نه عددِ جدا. */
  function guessCons(s) { var c = { yes: 0, no: 0 }, g0 = s.g && s.g[1], since = (g0 && g0.since) || ""; live(s).steps.forEach(function (st) { if (since && !(st.out && String(st.out.at) > since)) return; var g = st.out && st.out.guess; if (g && g.rel === "confirm") c.yes++; if (g && g.rel === "refute") c.no++; }); return c; }
  function plausibleCap(n) {
    var F = window.EPI_FOUND; if (!(F && F.CAPF && typeof F.CAPF.conseq === "function")) return null;
    var v = F.CAPF.conseq({ x_conseq_n: n, x_conseq_new: "تازه" }); return isFinite(v) ? v : null;
  }
  /* H3 (دورِ ۷، s01): حدسی که رد شد و جایش «ثبت به‌عنوانِ حدس» آمد در تاریخچه (L.guessHist) می‌ماند — «دوباره پیشنهادش نکن» با حدسِ تازه گم نمی‌شود؛
     سقفِ کارخانه فقط از پیامدهای همان حدسِ تازه (refutedNow) */
  A.livePlausible = function (pid) { var pg = pgOf(pid), s = solOf(pg), c = guessCons(s), H = (live(s).guessHist || []).filter(function (x) { return x && x.guess; });
    return { n: c.yes, refuted: c.no + H.length, refutedNow: c.no, refutedG: H.map(function (x) { return x.guess; }), cap: c.no ? null : plausibleCap(c.yes) }; };
  function guessPanel(r, pg, s) {
    var g = s.g && s.g[1]; if (!g || !g.guess || g.hit) return null;
    /* دورِ ۲ (R5، s20): در مسئلهٔ کامل‌بیان‌شده حدس با برهان یقینی می‌شود، نه با شمارِ پیامدها — «۵۰٪ هرگز یقین» پس از برهانِ کامل نادرست بود */
    var Lg = live(s), pfs = Lg.steps.filter(function (x) { return x.out && x.out.kind === "proof"; });
    if (natOf(s, r) === "objective" && pfs.length) {
      var intu = pfs.filter(function (x) { return x.intuitive; });
      return h("div", { class: "card soft small lp-guess lp-guessproof" }, h("p", {}, h("strong", {}, "حدسِ پیش از حلت: "), "«" + g.guess + "»" + (g.conf ? " · اطمینانِ آغاز: " + fa(g.conf) + "٪" : "")),
        h("p", {}, "برهان در کار است: " + fa(pfs.length - intu.length) + " گامِ ثابت‌شده" + (intu.length ? "، " + fa(intu.length) + " گامِ شهودی که هنوز ثابت نشده" : "") + "."),
        h("p", { class: "muted" }, "در مسئلهٔ کامل‌بیان‌شده حدس با برهانِ کامل «اثبات شد» می‌شود — نه «احتمالاً» و نه با شمارِ پیامدهای تأییدشده. وقتی همهٔ گام‌ها ثابت شدند و بازنگری ایرادی نیافت، همین‌جا «اثبات شد» می‌آید."));
    }
    var c = guessCons(s), cap = c.no ? null : plausibleCap(c.yes);
    var box = h("div", { class: "card soft small lp-guess" }, h("p", {}, h("strong", {}, "حدسِ پیش از حلت: "), "«", mx(g.guess), "»" + (g.conf ? " · اطمینانِ آغاز: " + fa(g.conf) + "٪" : ""), fixNote(g, "guess")),
      h("p", {}, "پیامدهای تازه‌ای که گام‌های واقعی تأیید کردند: " + fa(c.yes) + (c.no ? " · ردکننده: " + fa(c.no) : "")));
    if (c.no) box.appendChild(h("p", { class: "warnline lp-guessref" }, "واقعیت دست‌کم یک پیامدِ حدس را رد کرد — پیش از حل نوشتی اگر رد شد: «" + (g.ifRef || "—") + "»."));
    else if (cap != null) {
      box.appendChild(h("p", { class: "lp-plaus", "data-n": c.yes }, "سقفِ کارخانه برای حدسی با " + fa(c.yes) + " پیامدِ تازهٔ تأییدشده (استدلالِ معقول، (n+1)/(n+2)): " + fa(Math.round(cap)) + "٪ — هرگز یقین."));
      if (g.conf && g.conf > cap) box.appendChild(h("p", { class: "warnline lp-plausover" }, "اطمینانِ آغازت (" + fa(g.conf) + "٪) از این سقف بالاتر است: شاهد هنوز این‌قدر نیست. پیامدِ تازه‌ای بیازما که اگر حدس نادرست باشد، ردش کند."));
    }
    return box;
  }

  /* ---------- یادآورِ گامِ زمان‌دار (تور ۱، s13/s38): HOST.remind با ساعتِ خودِ کاربر — «فردا ۸ صبح» ⇒ پیش از ۸ ---------- */
  var HW = { "یک": 1, "یه": 1, "دو": 2, "سه": 3, "چهار": 4, "پنج": 5, "شش": 6, "شیش": 6, "هفت": 7, "هشت": 8, "نه": 9, "ده": 10, "یازده": 11, "دوازده": 12 };
  function when34(w) { var x = String(w == null ? "" : w); try { if (/^\d{4}-\d{2}-\d{2}/.test(x)) return A.fdate(x.slice(0, 10)) + (/T\d{2}:\d{2}/.test(x) && !/T00:00/.test(x) ? " " + fa(x.slice(11, 16)) : ""); return A.faDates ? A.faDates(x) : x; } catch (e) { return x; } }
  function hourOf(when) {
    var x = norm(when).replace(/\s+/g, " "), m, h0 = null, mi = 0;
    if ((m = /(\d{1,2})\s*[:٫]\s*(\d{2})/.exec(x))) { h0 = +m[1]; mi = +m[2]; }
    else if ((m = /ساعت\s*(\d{1,2})/.exec(x)) || (m = /(\d{1,2})\s*(?:صبح|ظهر|عصر|بعد ?از ?ظهر|شب|am|pm)/.exec(x))) h0 = +m[1];
    else if ((m = new RegExp("(?:ساعت\\s*)?(" + Object.keys(HW).join("|") + ")\\s*(?:صبح|ظهر|عصر|بعد ?از ?ظهر|شب)").exec(x))) h0 = HW[m[1]];
    if (h0 == null || h0 > 23) return null;
    if (/عصر|بعد ?از ?ظهر|pm/.test(x) && h0 < 12) h0 += 12;
    else if (/شب/.test(x) && h0 < 12 && h0 >= 5) h0 += 12;
    else if (/ظهر/.test(x) && h0 < 6) h0 += 12;
    return { h: h0, m: mi };
  }
  A.liveHourOf = hourOf;
  function notifyHour() { var n = ((S.settings && S.settings().knots) || {}).notify || {}; return n.hour == null ? 9 : n.hour; }
  function remindStep(r, st) {
    if (!(A.HOST && typeof A.HOST.remind === "function") || !st || !st.due) return null;
    var tz = "UTC"; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { }
    var t = hourOf(st.when), hr = t ? Math.max(0, t.m ? t.h : t.h - 1) : notifyHour();
    var p = { key: "lprob:" + r.p.id + ":" + st.id, due_date: st.due, tz: tz, hour: hr, title: "معماری یادگیری — گامِ واقعی",
      body: "«" + clip(st.text, 80) + "» — " + (t ? "ساعتِ " + fa(t.h) + (t.m ? ":" + fa(String(t.m).padStart(2, "0")) : "") + " · " : "") + "پس از انجام، در صفحه بگو چه شد.", link: "?tab=lprob&a=" + encodeURIComponent(r.p.id) + "&sub=exec" };
    try { Promise.resolve(A.HOST.remind(p)).catch(function () { }); } catch (e) { }
    st.remind = { hour: hr, at: nowISO() };
    return p;
  }
  function unremindStep(r, st) { if (A.HOST && typeof A.HOST.unremind === "function" && st && st.remind) { try { Promise.resolve(A.HOST.unremind("lprob:" + r.p.id + ":" + st.id)).catch(function () { }); } catch (e) { } } }

  /* ---------- مربیگری (تور ۱، s15/s16): مسئلهٔ «کسِ دیگری»؛ کاربر مربی است ----------
     نردبانِ پرسش (کلی ⇐ خاص) از همان فهرست‌های تونل برای مرحلهٔ جاری؛ هرگز پاسخ؛ هر پیام یک پرسش یا یک ایده؛ ثبتِ این‌که یادگیرنده به کدام پله نیاز
     داشت، و برگشتِ فاصله‌دار (نردبانِ ۱/۳/۷/۲۱/۶۰) تا ببینی بی آن پرسش (یا با پرسشی کلی‌تر) می‌رسد. */
  function coachQs(r, s, ph) { return phaseQs(r, s, ph); }
  /* ---------- پرسش‌های هر مرحله، نوع‌دار (دورِ ۲ ِ تور، R2؛ برای کارتِ مربی، قلابِ دستیار و A.liveCoach) ----------
     اجرا: کامل‌بیان‌شده ⇐ «روشن می‌بینی؟ می‌توانی ثابت کنی؟» (+ حالتِ پایه برای استقرا و «n ≥ k»، + هم‌ارزی پس از تبدیل)؛ زندگی/عملی ⇐ پیش‌بینی، موعد، فاصله.
     بازنگری: اثباتی ⇐ همهٔ فرض (B095)، قاعدهٔ پاسکال (B060)، نتیجه = حکم، نقطه‌های حساس، هم‌ارزی (B009)، غیرمستقیم ⇐ مستقیم (C064)؛
     یافتنیِ کامل‌بیان‌شده ⇐ جای‌گذاری در شرط، حالتِ حدی/ابعاد/یکنوایی (A150–A152)، چند جواب، کلِ شرط؛ عملی ⇐ تقریب، واحد، دامنه و حالتِ حدیِ قانون؛ زندگی ⇐ فهرستِ عام. */
  var EXEC_LIFE = ["پیش از این گام: فکر می‌کنی چه می‌شود، و چقدر مطمئنی؟", "روشن می‌بینی که این گام به مجهول نزدیکت می‌کند — به کدام داده تکیه دارد؟", "کی انجامش می‌دهی؟ روزش را بگو تا همان روز بپرسم چه شد.", "آنچه شد با پیش‌بینی‌ات چه فاصله‌ای داشت — و این فاصله دربارهٔ فهمت از مسئله چه می‌گوید؟"];
  var EXEC_OBJ = ["هر گام را وارسی کن: روشن می‌بینی که این گام درست است؟", "می‌توانی ثابت کنی که درست است — کدام داده، تعریف، قضیه یا گامِ پیشین آن را لازم می‌آورد؟", "این گام کدام بخشِ شرط را به کار می‌برد؟"];
  var Q_BASE = "استقرا یا «برای هر n ≥ k»: حالتِ پایه (کوچک‌ترین n) را جدا وارسی کردی؟ گامِ استقرا دقیقاً کجا از فرضِ استقرا استفاده کرد؟";
  var Q_EQUIV = "شرط یا معادله را تبدیل کردی (توانِ دو، ضرب یا تقسیم در عبارتِ متغیر)؟ شرطِ تازه هم‌ارزِ شرطِ اصلی است — جوابی زائد نیامد و جوابی گم نشد؟";
  var Q_ANALIM = "قیاس را به کار بردی: کجا این شباهت می‌شکند — کدام جزءِ آن مورد این‌جا متناظری ندارد، و همین گام به آن جزء تکیه دارد؟";
  /* E5 (دورِ ۴، s23): نسبت یا رابطه‌ای که به کمیتِ تازه برده می‌شود («زمان هم ۲٫۸ برابر؟»، «به همان نسبت») هم قیاس است — در گام یا در گفت‌وگوی همین مسئله */
  var CARRY_RE = /(?:^|\s)(?:هم|نیز)\s+(?:[^.؟?!\n]{0,30}\s)?(?:برابر|نسبت|متناسب)|به\s*همان\s*نسبت|همان\s*نسبت|همین\s*نسبت|متناسب\s*(?:با|است|ه)|(?:[0-9]+(?:\.[0-9]+)?|دو|سه|چند)\s*برابر\s*(?:می\s*شه|می\s*شود|میشه|بشه)?\s*[?؟]/;
  function usesAnalogy(s, r) {
    var L = live(s), g = s.g && s.g[1];
    if (L.aux.some(function (a) { return a.k === "analog"; }) || L.moves.some(function (m) { return m.mv === "mv_analogy"; }) || !!(g && g.kit && txt(g.kit.ana))) return true;
    if (L.steps.some(function (x) { return CARRY_RE.test(norm([x.text, x.proof, x.pred].join(" "))); })) return true;
    if (!r) return false; var pid = r.p.id;
    return S.all("achat", function (x) { return x && (x.lprob === pid || (r.sess && x.id === r.sess)); }).some(function (se) { return (se.msgs || []).some(function (m) { return m && m.role === "user" && CARRY_RE.test(norm(m.text)); }); });
  }
  var Q_PASCAL_C = "قاعدهٔ پاسکال در همین گام: به‌جای هر واژهٔ کلیدی تعریفش را بگذار — گام هنوز درست است و از کدام بخشِ تعریف استفاده می‌کند؟";
  var Q_TASTE = "این نوع مسئله برایت چطور بود — کدام بخشش را دوست داشتی و کدامش را نه؟";
  var BACK_PROVE = ["همهٔ فرض به کار رفت — هر بخشِ فرض کجای برهان آمد؟", "قاعدهٔ پاسکال: هر واژهٔ اصلیِ حکم را با تعریفش جایگزین کن — برهان کجا از تعریفِ هر کدام استفاده کرد؟", "نتیجه‌ای که برهان می‌دهد دقیقاً همان حکم است — نه ضعیف‌تر، نه قوی‌تر، نه عکسش؟", "استدلال را در نقطه‌های حساسش وارسی می‌کنی — حالت‌های پایه و مرزی جدا؟", Q_EQUIV, "از راهِ دیگری هم ثابتش می‌کنی؟ اگر غیرمستقیم (خلف) بود، مستقیمش می‌کنی؟", Q_TASTE];
  var BACK_FIND = ["جواب را در شرط جای‌گذاری کن — همهٔ شرط برقرار است؟", "حالتِ خاص یا حدی، واحد و بُعد، و یکنوایی (اگر داده‌ای بیشتر شود، جواب در جهتِ درست عوض می‌شود؟) را می‌آزمایی؟", "چند جواب دارد — همه را یافتی؟ شرط برای تعیینِ مجهول کافی بود؟", "استدلال را در نقطه‌های حساسش وارسی می‌کنی — گامی که بیشترین شک را دارد؟", Q_EQUIV, "همهٔ داده‌ها و کلِ شرط در حل آمده‌اند؟", "نتیجه را از راهِ دیگری به دست می‌آوری؟ در یک نگاه می‌بینی‌اش؟", Q_TASTE];
  var BACK_PRAC = ["تقریبت بس بود — آنچه با دلیل بیرون گذاشتی اثرِ محسوسی نشان داد؟", "واحدها و ابعاد درست‌اند؟ اگر همه را با واحدِ دیگری بسنجی، رابطه درست می‌ماند؟", "قانون یا رابطه‌ای که یافتی در کدام دامنه آزموده شد — و در حالتِ حدی (صفر، خیلی بزرگ) چه می‌گوید؟"];
  /* E3 (دورِ ۴ ِ تور، s13/s35/s37/s38/s08/s04): فهرستِ هر داور همان فهرستِ اصلیِ پولیاست با واژه‌های همان داور — بازنویسی، هرگز زیرمجموعه. پیش‌تر
     فهرستِ «عملی/زندگی» چهار پرسش بود و «به تعریف‌ها برگرد» (s13)، «نتیجه یا روشِ مسئلهٔ مرتبط؟ عنصرِ کمکی» (s35)، «به مجهول نگاه کن» (s38) و
     «دادهٔ دیگری لازم است؟» (s37) را نداشت. منبعِ یکتای محتوا همین‌جاست (A.LIVE_QK)؛ مربیِ گفت‌وگو (a27) همین را می‌خواند (A.liveKindQs) — ترتیب و
     پیشنهاد با مربی است. پرسش‌های ویژهٔ کمیت (اثرِ محسوس، تقریب) فقط در «عملی». */
  var Q_UNK = { practical: "به مجهول نگاه کن: دقیقاً چه می‌خواهی — «حل‌شدن» چه شکلی است و با چه عدد یا واحدی سنجیده می‌شود؟", life: "به مجهول نگاه کن: دقیقاً چه می‌خواهی — «حل‌شدن» چه شکلی است و از کجا می‌فهمی رسیده‌ای؟" };
  var Q_DEF = "مسئله را به شکلِ دیگری بیان کن — به تعریف‌ها برگرد: هر واژهٔ کلیدیِ خواسته و قیدها دقیقاً یعنی چه؟";
  var Q_REL = "مسئلهٔ مرتبطی که پیش‌تر حل شده (در زندگیِ خودت یا دیگران): نتیجه‌اش را به کار می‌بری یا روشش را؟ برای به‌کار بردنش عنصرِ کمکی‌ای (کار، آدم، ابزار، گامِ میانی) لازم است؟";
  var Q_MORE = "دادهٔ دیگری لازم است — چه چیزی را باید بپرسی، بسنجی یا پیدا کنی تا خواسته معین شود؟";
  var Q_BACKW = "از خواسته به عقب: فرض کن حل شده — یک گام مانده به آخر چه وضعی بود که از آن به خواسته می‌رسیدی؟ و آن وضع از کجا؟";
  var Q_RESTATE_C = "این گام جواب نداد؟ مسئله را به شکلِ دیگری بیان کن — کدام قید یا واژه را می‌شود جورِ دیگری دید (به تعریف برگرد)؟";
  var LIVE_QK = {
    practical: {
      u: [Q_UNK.practical, "چه داری — دانسته‌ها، منابع، امکان‌ها (داده‌ها)؟ کدام اثرِ محسوس دارد و کدام را با دلیل کنار می‌گذاری؟", "شرط چیست — کدام قیدها (زمان، پول، آدم‌ها، اندازه) واقعی‌اند و کدام فرضی؟ بخش‌هایش را جدا بنویس.",
        "آیا این داده‌ها و قیدها برای تعیینِ خواسته کافی‌اند؟ زائد؟ متناقض؟", "کدام تقریب بس است — جوابِ «به‌اندازهٔ کافی خوب» چیست؟", "شکل، جدول یا فهرستی بکش؛ مسئله را به زبانِ خودت دوباره بگو.", "چه؟ چرا؟ کجا؟ کی؟ چگونه؟ — کدام‌یک دربارهٔ این مسئله هنوز بی‌پاسخ است؟"],
      p: ["پیش‌تر مسئله‌ای شبیه این — در کارِ خودت یا دیگران — دیده‌ای؟ از آن چه به کار می‌آید؟", "به مجهول نگاه کن: مسئلهٔ آشنایی با همین خواسته (یا خواستهٔ مشابه) می‌شناسی — خرید، ساخت، جا دادن، بودجه‌ای که پیش‌تر حساب کردی؟", Q_REL, Q_DEF, Q_BACKW,
        "اگر همین را نمی‌توانی، مسئلهٔ ساده‌ترِ مرتبط: کوچک‌ترین نسخه (فقط بخشی از قیدها) که همین هفته بیازمایی — خواسته با آن تا کجا معین می‌شود و چطور تغییر می‌کند؟", Q_MORE, "داده‌هایی که اثرِ محسوس دارند همه در طرح آمده‌اند؟ کلِ قیدها را؟"],
      c: ["پیش از گامِ واقعی: چه پیش‌بینی می‌کنی و چقدر مطمئنی؟", "روشن می‌بینی که این گام به خواسته نزدیکت می‌کند — به کدام داده تکیه دارد؟ واحدها در دو سوی حساب یکی است؟", "کی انجامش می‌دهی؟ روزش را بگو.", "آنچه شد با پیش‌بینی‌ات چه فاصله‌ای داشت — و این فاصله دربارهٔ فهمت چه می‌گوید؟", Q_RESTATE_C, Q_MORE] },
    life: {
      u: [Q_UNK.life, "چه داری — دانسته‌ها، منابع، امکان‌ها، آدم‌ها (داده‌ها)؟", "شرط چیست — کدام قیدها (زمان، پول، آدم‌ها، ارزش‌هایت) واقعی‌اند و کدام فرضی؟ بخش‌هایش را جدا بنویس.",
        "آیا آنچه داری برای تصمیم کافی است، یا چیزی زائد یا متناقض هست؟", "شکل، جدول یا فهرستی بکش؛ مسئله را به زبانِ خودت دوباره بگو.", "چه؟ چرا؟ کجا؟ کی؟ چگونه؟ — کدام‌یک دربارهٔ این مسئله هنوز بی‌پاسخ است؟"],
      p: ["پیش‌تر مسئله‌ای شبیه این — در زندگیِ خودت یا دیگران — دیده‌ای؟ از آن چه به کار می‌آید؟", "به مجهول نگاه کن: موقعیتِ آشنایی با همین خواسته (یا خواستهٔ مشابه) می‌شناسی؟", Q_REL, Q_DEF, Q_BACKW,
        "اگر همین را نمی‌توانی، مسئلهٔ ساده‌ترِ مرتبط: کوچک‌ترین نسخه (فقط بخشی از شرط) که همین هفته بیازمایی؟", Q_MORE, "همهٔ داده‌ها و قیدهای واقعی‌ات (زمان، پول، آدم‌ها) در طرح آمده‌اند؟ کلِ شرط را؟"],
      c: ["پیش از این گام: فکر می‌کنی چه می‌شود، و چقدر مطمئنی؟", "روشن می‌بینی که این گام به مجهول نزدیکت می‌کند — به کدام داده تکیه دارد؟", "کی انجامش می‌دهی؟ روزش را بگو تا همان روز بپرسم چه شد.", "آنچه شد با پیش‌بینی‌ات چه فاصله‌ای داشت — و این فاصله دربارهٔ فهمت از مسئله چه می‌گوید؟", Q_RESTATE_C, Q_MORE] }
  };
  A.LIVE_QK = LIVE_QK;
  /* هستهٔ پولیا که هیچ فهرستی (حتی فهرستِ ریاضیِ کتاب یا اثباتی) نباید کم داشته باشد — اگر نبود، با واژهٔ همان نوع افزوده می‌شود */
  var CORE = {
    p: [[/به\s*(?:مجهول|حکم|خواسته)\s*نگاه/, function (pr) { return pr ? "به حکم نگاه کن: قضیه‌ای با همین حکم (یا حکمِ مشابه) می‌شناسی؟" : "به مجهول نگاه کن: مسئلهٔ آشنایی با همین مجهول یا مجهولِ مشابه می‌شناسی؟"; }],
      [/تعریف/, function (pr) { return pr ? "به تعریف‌ها برگرد: هر واژهٔ حکم را با تعریفش جایگزین کن (پاسکال) — چه می‌شود؟" : "مسئله را به شکلِ دیگری بیان می‌کنی؟ به تعریف‌ها برگرد."; }],
      [/نتیجه[\s\S]{0,40}روش[\s\S]{0,80}کمکی/, function () { return "اگر مسئلهٔ مرتبطِ حل‌شده‌ای داری: نتیجه‌اش را به کار می‌بری؟ روشش را؟ برای به‌کار بردنش عنصرِ کمکی لازم است؟"; }],
      [/به\s*عقب/, function (pr) { return pr ? "از حکم به عقب: حکم از چه چیزی نتیجه می‌شد — و آن از چه؟ تا به فرض برسی." : Q_BACKW; }],
      [/داده[ٔ‌\s]*(?:ها|های|ی)?\s*دیگر/, function (pr) { return pr ? "از فرض چیزی سودمند بیرون می‌کشی؟ دادهٔ دیگری (بخشی از فرض که هنوز به کار نرفته، یا قضیه‌ای) به ذهنت می‌رسد که برای رسیدن به حکم مناسب باشد؟" : "از داده‌ها چیزی سودمند بیرون می‌کشی؟ داده‌های دیگری به ذهنت می‌رسد که برای یافتنِ مجهول مناسب باشد؟"; }]],   // F7 (دورِ ۵، s33): «مجهول» در فهرستِ اثباتی نه
    c: [[/شکلِ?\s*دیگری\s*بیان/, function () { return Q_RESTATE_C; }], [/داده[ٔ‌\s]*(?:ها|های|ی)?\s*دیگر/, function () { return Q_MORE; }]]
  };
  function withCore(q, ph, ty) {
    var C = CORE[ph]; if (!C) return q; var pr = ty === "prove" || ty === "pod", o = q.slice();
    C.forEach(function (c) { if (!o.some(function (x) { return c[0].test(x); })) o.push(c[1](pr)); });
    return o;
  }
  /* برای مربیِ گفت‌وگو (مسئلهٔ فقط‌درگفت‌وگو): ردهٔ مربی ⇒ فهرستِ همین‌جا. «pract» (تصمیم/کارِ واقعی) همان فهرستِ «عملی» است (رفتارِ پیشین)؛
     ردهٔ دیگر ⇒ فهرستِ خودِ مربی با هستهٔ پولیا تکمیل‌شده (fallback = همان فهرستِ مربی) */
  A.liveKindQs = function (cls, ph, fallback) {
    var K = cls === "pract" || cls === "practical" ? LIVE_QK.practical : cls === "life" ? LIVE_QK.life : null;
    if (K && K[ph]) return K[ph].slice();
    return withCore((fallback || []).slice(), ph, cls === "prove" ? "prove" : "find");
  };
  function kindQs(r, s, ph) {
    var nat = natOf(s, r);
    if (!natSet(s, r) || nat === "objective" || !LIVE_QK[nat] || !LIVE_QK[nat][ph]) return null;
    return LIVE_QK[nat][ph].slice();
  }
  /* H3 (دورِ ۷، s05): فرضیهٔ زندگی مجهول ندارد — کارت‌ها و پرسش‌های طرح و اجرا با «فرضیه» (همان واژهٔ goalWord) */
  function podWord(x) { return String(x).replace(/به\s*مجهول\s*نزدیکت/g, "به آزمودنِ فرضیه نزدیکت").replace(/(?:یا\s*)?مجهولِ\s*مشابه/g, "یا فرضیهٔ مشابه").replace(/مسئلهٔ\s*آشنایی/g, "موقعیتِ آشنایی").replace(/مسئلهٔ\s*آشنا/g, "موقعیتِ آشنا").replace(/مجهول/g, "فرضیه"); }
  function lifePod(r, s) { return goalWord(r, s) === "فرضیه"; }
  function phaseQs(r, s, ph) { var q = phaseQs0(r, s, ph); return (ph === "p" || ph === "c") && lifePod(r, s) ? q.map(podWord) : q; }
  function phaseQs0(r, s, ph) {
    var TQ = (A.ASSIST && A.ASSIST.tutorQuestions) || {}, nat = natOf(s, r), ty = typeOf(r, s), L = live(s);
    if (ph === "u" || ph === "p") { var kq = kindQs(r, s, ph); if (kq) return kq; }
    if (ph === "u") return ((TQ.und && TQ.und.qs) || (A.solveAskList ? A.solveAskList("u", 1, ty) : [])).slice();
    if (ph === "p") return withCore(A.solveAskList ? A.solveAskList("p", 1, ty) : [], "p", ty);
    if (ph === "c") {
      if (nat !== "objective") return (kindQs(r, s, "c") || EXEC_LIFE.slice()).concat(usesAnalogy(s, r) ? [Q_ANALIM] : []);
      var q = withCore(EXEC_OBJ.slice(), "c", ty), all = [r.p.statement, (uOf(s) || {}).u, L.plan && L.plan.t].concat(L.steps.map(function (x) { return x.text + " " + (x.proof || ""); })).join(" ");
      if (IND_RE.test(norm(all))) q.splice(2, 0, Q_BASE);
      if (transfIn(all)) q.push(Q_EQUIV);
      if (ty === "prove" || ty === "pod") q.push(Q_PASCAL_C);
      if (usesAnalogy(s, r)) q.push(Q_ANALIM);
      return q;
    }
    if (nat === "objective") return (ty === "prove" || ty === "pod" ? BACK_PROVE : BACK_FIND).slice();
    var tb = ((TQ.back && TQ.back.qs) || []).slice();
    return nat === "practical" ? BACK_PRAC.concat(tb) : tb;
  }
  /* «مربیِ این مسئله» برای دستیار و تور (G2): مرحلهٔ جاری، داور، نوع، و فهرستِ پرسش‌های همان مرحله (نوع‌دار) با پرسشِ پیشنهادیِ همین حالا —
     همان که صفحه می‌پرسد؛ پرسشِ پاسخ‌گرفته در صفحه دوباره پیشنهاد نمی‌شود. */
  /* D2 (دورِ ۳): ترتیبِ پرسش = کلی ⇐ خاص بر پایهٔ «پله»ٔ کاربر در همین مرحله (چند پرسشِ همین مرحله در همین مسئله پرسیده یا پاسخ داده شد)،
     هرگز شمارِ پیام؛ پرسشِ پاسخ‌گرفته (در صفحه یا گفت‌وگو — opts.asked) دوباره پیشنهاد نمی‌شود. تمام شدنِ نردبان ⇒ ladderEnd (قاعدهٔ C188، D3). */
  /* بی واژهٔ پرسشی، فقط وقتی «بیش از نیم» ِ واژه‌های هر دو سو مشترک است (A4 از هر دو سو — «خیلی خوب؟» پرسشِ فهرست نیست) */
  function sameQBoth(a, b) { var x = toks(a), y = toks(b); if (!x.length || !y.length) return false; var sh = x.filter(function (w) { return y.indexOf(w) >= 0; }).length; return sh / Math.max(x.length, y.length) > 0.5; }
  /* دورِ ۹ (E5 در برابرِ s28): تکهٔ عینیِ یک پرسشِ فهرست (پیامِ دستیار در «؟» شکسته شد: «برای به‌کار بردنش عنصرِ کمکی لازم است؟») همان پرسش است —
     نه پرسشی که فقط چند واژه با آن شریک است */
  /* دورِ ۱۰ (J3، s05): پرسشِ صفحه و بازگفتنش در گفت‌وگو یک گزینه‌اند — بدنهٔ پرسش (بی برچسبِ «به مجهول نگاه کن:») در هر دو سو بیش از نیمِ واژه‌هایش
     در دیگری است (A4 از هر دو سو؛ واژه با ریشه: «می‌فهمی» ⇄ «می‌فهمیدی») — پرسشی که فقط چند واژه با پرسشِ صفحه شریک است گزینهٔ خودش را دارد */
  function qBody(t) { return String(t || "").replace(/^[^:：؟?«»\n]{2,40}[:：]\s*/, ""); }
  function sameQPair(a, b) { var x = toks(qBody(a)), y = toks(qBody(b)); if (!x.length || !y.length) return false; return x.filter(function (w) { return hit(w, y); }).length / x.length > 0.5 && y.filter(function (w) { return hit(w, x); }).length / y.length > 0.5; }
  /* دورِ ۱۱ (K4، s21/s23/s24/s28): پرسشِ فهرست که از چند پرسشِ پولیا با «؛» ساخته شده («شکلی بکش …؛ مسئله را به زبانِ خودت دوباره بگو.») — پرسشِ گفت‌وگو
     که با **یکی** از همین بندها همان است (همان sameQPair ِ دوسویه، بیش از نیم از هر دو سو: «کلِ مسئله را در یک جمله و به زبانِ خودت می‌گویی؟» ⇄ بندِ دوم)
     همان پرسشِ فهرست است (u5)، نه گزینه‌ای جدا و نه افتاده */
  /* … و بازگفتن «به زبانِ خودت» پیوندِ صریحِ همان پرسشِ پولیاست (A191 ِ مربی ⇄ u5 ِ فهرست)، نه هم‌پوشانیِ واژه — «کل در یک جمله» واژه‌های دیگری دارد */
  var OWNWORDS_RE = /به\s*زبان\s*خود(?:ت|تان)(?![آ-ی])/;
  function clauseOf(t, q) { var cl = String(q || "").split(/\s*؛\s*/); return cl.some(function (c) { return (cl.length > 1 && toks(c).length >= 3 && sameQPair(t, c)) || (OWNWORDS_RE.test(norm(c)) && OWNWORDS_RE.test(norm(t))); }); }
  function fragOf(t, q) { var a = norm(t).replace(/[؟?]\s*$/, "").trim(); return a.length >= 8 && norm(q).indexOf(a) >= 0; }
  function sameQ(a, b) { var x = toks(a), y = toks(b); if (!x.length || !y.length) return false; var sh = x.filter(function (w) { return y.indexOf(w) >= 0; }).length; return sh / Math.min(x.length, y.length) > 0.5; }   // A4: «بیش از نیم» ِ واژه‌های پرسشِ کوتاه‌تر
  /* F2 (دورِ ۵): یک پرسش در هر نوبت، یک منبع — همین تابع پرسشِ بازِ کارتِ صفحه را هم تعیین می‌کند (pageQ) و پرسشِ نوبت را با این ترتیب (پولیا: اول
     دشواریِ واقعیِ همین لحظهٔ یادگیرنده):
     (۱) آنچه کاربر همین نوبت کرد — نسبت/رابطه‌ای را به کمیتِ تازه برد ⇒ حدِ قیاس (s23)؛ نتیجه‌ای گفت ⇒ «از راهِ دیگر؟ وارسی کن» حتی پیش از ثبت در صفحه (s28)؛
     (۲) شکست — پیش‌فرضِ شکسته (s22)، دادهٔ کنارگذاشته پس از حدسِ ردشده (s22)، گیر در طرح ⇒ «از خواسته به عقب» (s08)، شکستِ گزارش‌شده ⇒ «به شکلِ دیگری بیان کن»؛
     (۳) پرسشِ بازِ کارتِ صفحه؛ (۴) نردبان به ترتیبِ پله. «همهٔ داده‌ها؟» (B3) پیش از وجودِ طرح هرگز (s30/s33/s35)؛ پرسشِ پیش‌بینی/موعد پس از ثبتش برای
     همان گامِ باز تکرار نمی‌شود (s35). opts: {asked:[…], stuck:bool (نامِ پیشین), turn:{analogy, result, stuck, fail, text}} — امضای پیشین هم کار می‌کند. */
  var B3_RE = /همه\s*(?:ی\s*)?(?:داده|فرض)|داده\s*هایی\s*که\s*اثر\s*محسوس/, PRED_Q = /چه\s*پیش\s*بینی\s*می\s*کنی|فکر\s*می\s*کنی\s*چه\s*می\s*شود/, WHEN_Q = /کی\s*انجامش\s*می\s*دهی/;
  function planExists(s) { var L = live(s); return !!(L.plan && L.plan.at); }
  /* G2 (دورِ ۶، s02/s11): «همهٔ داده‌ها؟» در آغازِ طرح‌ریزی (هنوز طرحی نیست و گیر نیست) نه؛ ولی گیر در ساختنِ طرح دقیقاً لحظهٔ همین پرسشِ پولیاست */
  function qOk(s, q, stuck) { var x = norm(q), o = openStep(s); if (B3_RE.test(x) && !planExists(s) && !stuck) return false; if (o && txt(o.pred) && PRED_Q.test(x)) return false; if (o && txt(o.when) && WHEN_Q.test(x)) return false; return true; }
  var Q_ASSUME31 = "فرضی که داشتی روشن شد — حالا گزینه‌ات با این دانستهٔ تازه همان است یا عوض می‌شود؟";
  function resultQ(r, s) { var ty = typeOf(r, s), nat = natOf(s, r);
    /* دورِ ۲۳ (Q5، B·D12 s13 p7): دو جملهٔ پرسشی مثلِ همتای عینی‌اش، نه سه («سنجیدی؟ کدام…؟ و از راهِ دیگری…؟») — «کدام پیش‌بینی» پرسشِ بازنگریِ بعدی است */
    /* دورِ ۲۵ (P6، B24·D12 «STILL» s13 p7، s19 p5–p7/p15، aB3 p13): پرسشِ نوبتِ خودِ صفحه یک پرسش است — «با واقعیت سنجیدی‌اش؟». «از راهِ دیگری هم…؟» پرسشِ دومِ
       پولیا و مالِ فرمِ بازنگری است (BACK_FIELDS ِ a36: other/glance) و در گفت‌وگو پس از وارسی می‌آید، نه هم‌زمان. متنِ دوپرسشیِ پیشین: A.R25_QUARANTINE.resultQ24 */
    /* دورِ ۳۱ (loop، B31·D30 — B tB1z p11): «(بعد در صفحه «✅ حل شد» و بازنگری)» وقتی صفحه هنوز در فهم یا طرح است به دکمه‌ای اشاره می‌کرد که در صفحه‌اش نیست ⇒ راهِ
       واقعیِ همان لحظه (A.liveCloseHint31 ِ a44)؛ وقتی دکمه هست، همان متنِ پیشین. */
    var tl31 = "(بعد در صفحه «✅ حل شد» و بازنگری)"; try { var h31 = A.liveCloseHint31 && r && r.p ? A.liveCloseHint31(r.p.id) : ""; if (h31 && !/^«✅ حل شد — بازنگری» در بخشِ/.test(h31)) tl31 = "(بعد: " + h31 + ")"; } catch (e31) { }
    return nat !== "objective" ? "نتیجه‌ای گفتی — با واقعیت سنجیدی‌اش؟ " + tl31
      : ty === "prove" || ty === "pod" ? "برهانی گفتی — از راهِ دیگری هم به همین حکم می‌رسی؟ وارسی‌اش کن: هر بخشِ فرض کجا به کار رفت و نتیجه دقیقاً همان حکم است؟ " + tl31
        : "نتیجه‌ای گفتی — از راهِ دیگری هم به همین می‌رسی؟ نتیجه را وارسی کن: در شرط بگذار یا با حالتی خاص بسنج. " + tl31; }
  A.R25_QUARANTINE = Object.assign(A.R25_QUARANTINE || {}, { resultQ24: "نتیجه‌ای گفتی — با واقعیت سنجیدی‌اش؟ از راهِ دیگری هم به همین می‌رسیدی؟ (بعد در صفحه «✅ حل شد» و بازنگری)" });
  function presupBroken(s) { var lc = lastClosed(s), lo = lc && lc.out, u1 = uOf(s) || {}; if (openStep(s) || !lo || !u1.presup || !txt(u1.suffCirc)) return ""; var failed = lo.done === "no" || lo.prog === "نه" || lo.match === "no"; return failed || partNegated(lo.what, u1.suffCirc) ? u1.suffCirc : ""; }
  function guessRefuted(s) { var gg = s.g && s.g[1], lc = lastClosed(s); return !!((gg && gg.guess && (gg.hit === "نادرست بود" || guessCons(s).no)) || (lc && lc.out && lc.out.guess && lc.out.guess.rel === "refute")); }
  function asideList(s) { var asd = asideMap(s); return dataOf(s).filter(function (x) { return asd[x.id]; }).map(function (x) { return { t: x.t, why: asd[x.id] }; }); }
  /* G2 (دورِ ۶): پرسش‌های ثابتِ اولویت — همه از خودِ کتاب: «مسئلهٔ مرتبطِ حل‌شده را به کار ببر» (A-list «نتیجه/روش/عنصرِ کمکی»)، «پیش از رها کردن کدام
     حلقه شکست؟» (C095/C096)، «فقط بخشی از شرط / حالتِ خاص» (C045)، «همهٔ داده‌ها؟» (B086) */
  var Q_RELUSE = "یک مسئلهٔ مرتبطِ حل‌شده داری — نتیجه‌اش را به کار می‌گیری یا روشش را؟ برای به‌کار بردنش عنصرِ کمکی لازم است؟";
  var Q_LINK = "پیش از رها کردنِ کلِ راه: کدام حلقه دقیقاً شکست؟ شاید فقط همان یکی باید عوض شود و بقیهٔ زنجیره درست است.";
  var Q_PARTAUX = "پیش از رها کردن: مسئلهٔ کوچک‌تری که از پسش برمی‌آیی کدام است — فقط بخشی از شرط را نگه دار، یا یک حالتِ خاص را حل کن؟";
  var Q_ALLD = "همهٔ داده‌ها را به کار برده‌ای؟ کلِ شرط را؟";
  var Q_GUESST = "حدسی گفتی — چطور می‌آزمایی‌اش؟ کدام حالتِ خاص یا شاهد می‌تواند ردش کند؟";
  /* دورِ ۱۲ (L4، s21…s29): تا کارتِ «اول کل، بعد جزءها» باز است (جملهٔ کل هنوز ثبت نشده)، پرسشِ صفحه همین است — نه «مجهول چیست؟» ِ کارتی که هنوز باز نشده (A191) */
  var Q_WHOLE = "اول کل، بعد جزءها: کلِ مسئله را بی‌جزئیات، در یک جملهٔ کامل و به زبانِ خودت، می‌گویی؟";
  function wholeOpen(s) { var d = live(s).uDraft; if (d && d.wholeOk != null) return !d.wholeOk; return !txt((uOf(s) || {}).one); }
  A.liveWholeQ = Q_WHOLE;
  /* دورِ ۱۲ (L4، s34 p6): پیامی که خودش ایدهٔ رسیده را گزارش می‌کند («یه ایده … به ذهنم رسید: …») پاسخِ کارتِ «😴 چه به ذهنت رسید؟» را دارد — آن کارت پرسشِ نوبت نیست (روی صفحه می‌ماند تا ثبتش کند) */
  var IDEA_RPT = /به\s*(?:ذهنم|فکرم|سرم)\s*(?:رسید|اومد|آمد|زد)|(?:یه|یک)\s*ایده\s*(?:ای\s*)?(?:[^.؟?!\n]{0,40}\s)?(?:دارم|اومد|آمد|رسید|زد|پیدا\s*کردم)/;
  var REL_USE_RE = /(?:نمی\s*(?:دونم|دانم)|نمیدونم)\s*(?:چطور|چطوری|چگونه|چه\s*جوری|چجوری)\s*(?:[^.؟?!\n]{0,40}\s)?(?:استفاده|به\s*کار)/;
  var REL_EVID_RE = /حل\s*(?:کرد|شد|کرده)|موفق|قبلا|قبلاً|مشابه|شبیه|همین\s*(?:طرح|کار|روش|مسئله)|مثل\s*همین|یادم\s*(?:اومد|آمد)/;
  var ABANDON_L = /بندازم\s*دور|دور\s*(?:بندازم|بریزم)|(?:^|\s)ول\s*(?:ش\s*)?کنم|ولش\s*کنم|بی\s*خیال|راهی\s*نیست|رها\s*(?:ش\s*)?کنم|کنار\s*(?:ش\s*)?(?:بذارم|بگذارم)|انصراف\s*(?:بدم|بدهم)|از\s*صفر\s*شروع\s*کنم/;
  /* کارتِ خاصی که همین حالا روی صفحه است (همان چیزی که کاربر می‌بیند؛ «همان که صفحه می‌پرسد» فقط وقتی پرسشِ نوبت همین است — s34/s37) —
     به ترتیبِ صفحه: «😴 چه به ذهنت رسید؟» و «میانهٔ راه» بالای صفحه؛ در اجرا (بی گامِ باز) کارتِ نتیجه: هم‌ارزیِ تبدیل، «شرط کافی نبود؟ چند جواب؟»،
     پیش‌فرضِ شکسته، دادهٔ کنارگذاشته پس از حدسِ ردشده؛ و حکمِ کارتِ «معادله‌ها در برابرِ مجهول‌ها» */
  /* H2 (دورِ ۷، s36/s35): ترتیبِ کارت‌های خاص — ردِ حل‌نشدهٔ همین صفحه (دروازهٔ هدف، «از طرح نمی‌آید»، حالتِ پایه — کاربر همین حالا پشتِ آن مانده) ⇐
     حکمِ کارتِ نتیجه (هم‌ارزی، چند جواب، پیش‌فرض، دادهٔ کنارگذاشته پس از رد) و معادله‌ها ⇐ پس از آن‌ها «😴» و «میانهٔ راه» (مرورِ کلی‌تر، نه پاسخ به همین گام) */
  /* R8 (I-live 5، s35): گامِ چرخش که به داده/علتی از کارتِ فهم می‌پردازد (همان چیزهایی که مجهول به آن‌ها بسته است) رو به هدف است، حتی بی واژه‌های مجهول —
     شاهد از حرفِ خودِ گام: دست‌کم دو واژهٔ معنادارِ مشترک با یک داده، یا داده‌ای که تیک زد و دست‌کم یک واژهٔ معنادارش در گام آمده. تیکِ تنها شاهد نیست
     (گامِ جایزه هم دادهٔ «۴۰۰ خانوار» را تیک زد و خودش گفت «جایزه به هیچ‌کدوم از دو علت ربط نداره») */
  function stepToCause(s, st, ticked) {
    var tt = toksSim(st), tk = ticked || [];
    return dataOf(s).some(function (x) { var n = toksSim(x.t).filter(function (w) { return hit(w, tt); }).length; return n >= 2 || (n >= 1 && tk.indexOf(x.id) >= 0); });
  }
  function specCards(r, pg, s) {
    var L = live(s), ph = phaseOf(s), o = [], t = A.today(), d0 = SD[r.p.id];
    if (ph === "c" && d0 && !openStep(s)) {
      /* R8 (I-live 2، s19): ردِ صفحه فقط تا وقتی «تازه» است پرسشِ نوبت است — همان روزِ رد (d0.refD)؛ روزِ دیگر، پیامِ بعدیِ کاربر خودش پاسخِ اوست
         («دیگه برنامه عوض نکردم») و رد زمینه می‌شود (کارت روی صفحه می‌ماند) */
      var fr0 = !d0.refD || d0.refD === t;
      if (d0.showGoal && toks(d0.goalW).length < 2) o.push({ q: "🎯 هدف را گم نکن — " + goalWord(r, s) + ": «" + clip((uOf(s) || {}).u, 80) + "». گامی که می‌نویسی («" + clip(d0.text, 60) + "») چطور به آن نزدیکت می‌کند؟", why: "refuse", fresh: fr0 });
      else if (d0.showSw && !d0.sw) o.push({ q: "این گام («" + clip(d0.text, 60) + "») از طرحت نمی‌آید — طرح را عوض کردی؟ اگر آری، چرا؟", why: "refuse", fresh: fr0 });
      else if (d0.showBase && toks(d0.base).length < 2) o.push({ q: Q_BASE, why: "refuse", fresh: fr0 });
    }
    if (ph === "c" && !openStep(s)) {
      var lc = lastClosed(s), lo = lc && lc.out, ty1 = typeOf(r, s);
      if (lc && lo && lo.kind === "proof" && transfIn([lc.text, lc.proof].join(" "))) o.push({ q: Q_EQUIV, why: "equiv" });
      var mt0 = lo ? (lo.kind === "proof" ? [lc.text, lc.proof].join("\n") : lo.what || "") : "";
      if (lo && MULTI_RE.test(norm(mt0))) o.push({ q: "شرط کافی نبود؟ چند جواب؟ — اگر مجهول بیش از یک مقدار (یا هیچ) دارد، شرط برای تعیینش کافی نبود: کدام داده یا بخشِ شرط کم است؟", why: "multi" });
      var pb = presupBroken(s); if (pb) o.push({ q: "پیش‌فرضی که نگه داشتی تا بیازمایی‌اش («" + clip(pb, 80) + "») — این نتیجه با آن می‌خواند؟ اگر نه، کنارش بگذار و به «کافی است؟» ِ فهم برگرد.", why: "presup" });
      var asl = asideList(s); if (asl.length && guessRefuted(s)) o.push({ q: "حدست رد شد — داده‌ای که کنار گذاشته بودی («" + clip(asl[0].t, 60) + "»، دلیلت: «" + clip(asl[0].why, 50) + "») هنوز بی‌ربط است؟ دادهٔ کنارگذاشته گاهی همان عنصرِ غایب است.", why: "aside" });
    }
    if (ph === "c" && L.eqUnk && typeOf(r, s) !== "prove" && typeOf(r, s) !== "pod" && eqsOf(s).length < L.eqUnk) o.push({ q: EQ_FEW, why: "eqfew" });
    if (L.incub && !L.incub.back && L.incub.due <= t) { var nD = L.incub.d && A.daysBetween ? A.daysBetween(L.incub.d, t) : 1; o.push({ q: (nD > 1 ? fa(nD) + " روز پیش" : "دیروز") + " کنارش گذاشتی — چه چیزی به ذهنت رسید؟ (حتی «هیچ»)", why: "incub" }); }
    var ckD = checkDue(r, s); if (ckD) o.push({ q: "میانهٔ راه: چه آموختی؟ — دربارهٔ مسئله چه آموختی که روزِ اول نمی‌دانستی، و دربارهٔ خودت چه دیدی؟", why: "checkin", due: ckD });
    return o;
  }
  /* H2 (دورِ ۷): «نوبت» = پیامِ کاربر در گفت‌وگو (شناسهٔ سشن + شمارِ پیام‌های کاربر، از زمینهٔ قلاب‌ها AS._hookCtx) — دو «نمی‌دونم» ِ پشتِ سرِ هم دو نوبت‌اند؛
     چند فراخوانِ liveCoach در همان نوبت (قلابِ مربی و قلابِ مسئله) یک نوبت‌اند. بی زمینهٔ قلاب (فراخوانِ مستقیم) متنِ همان پیام کلید است. */
  function turnKey(tx) {
    var c = A.ASSIST && A.ASSIST._hookCtx, se = c && c.s;
    if (se && se.id) return se.id + "#" + (se.msgs || []).filter(function (m) { return m && m.role === "user"; }).length + "#" + mkey(c.msg);
    return tx ? "t:" + tx.slice(0, 160) : "";
  }
  function mkey(t) { return norm(String(t || "")).replace(/\s+/g, " ").trim().slice(0, 160); }
  /* H2 (دورِ ۷، s01): گردآوریِ بی‌پایان در مسئلهٔ عملی («می‌ترسم جا انداخته باشم، کِی بسه؟») — «همهٔ داده‌ها؟» درست برعکس است؛ پرسشِ پولیا برای داده‌های بی‌شمار «کجا خط می‌کشی؟» است */
  var OVERCOL_RE = /جا\s*(?:ان|ا)?داخته\s*باشم|جا\s*بندازم|ک[ِ]?ی\s*(?:دیگه\s*|دیگر\s*)?بس(?:ه|ه\s*است|\s*است)|تا\s*کجا\s*(?:اطلاعات|داده|بگردم|جمع)|(?:چقدر|چه\s*قدر)\s*(?:دیگه\s*)?(?:اطلاعات|داده)\s*(?:جمع|لازم)|همه\s*چی(?:ز)?\s*(?:رو|را)?\s*(?:جمع|بدونم|بدانم|چک)|می\s*ترسم\s*(?:یه|یک)?\s*(?:چیز|نکته|داده)|باید\s*دقیق\s*تر\s*(?:بشه|بشود|باشه|باشد|کنم)|(?:رو|را)\s*هم\s*(?:در\s*بیارم|در\s*بیاورم|درآورم|به\s*دست\s*(?:بیارم|بیاورم)|بدست\s*بیارم|پیدا\s*کنم|حساب\s*کنم|بسنجم)/;   // R8 (I-live 6، s17)
  var PRESENT_RE = /(?:چطور|چطوری|چگونه|چه\s*جوری|چجوری)\s*(?:[^.؟?!\n]{0,30}\s)?(?:بگم|بگویم|توضیح\s*(?:بدم|بدهم)|بنویسم|ارائه\s*(?:بدم|کنم)|بفهمونم|بفهمانم)/;
  var Q_LINE = "کجا خط می‌کشی؟ چه چیزی را عمداً بیرون می‌گذاری و تا کجا اطلاعات جمع می‌کنی — و چرا؟ (در مسئلهٔ عملی داده‌ها بی‌شمارند؛ فقط آنچه اثرِ محسوس دارد، و تقریبی که بس است)";
  var Q_AUXP = "اگر همین را نمی‌توانی، اول مسئلهٔ کمکیِ کوچک‌تری را حل کن: فقط بخشی از شرط را نگه دار (مجهول چگونه تغییر می‌کند؟)، یا یک حالتِ خاص را؟";
  /* «از خواسته به عقب» به واژهٔ همان نوع (اثباتی: از حکم) */
  function backQ(r, s, Q) { var pr = proofLike(r, s); return Q.filter(function (x) { return /به\s*عقب/.test(x); })[0] || (pr ? "از حکم به عقب: حکم از چه چیزی نتیجه می‌شد — و آن از چه؟ تا به فرض برسی." : Q_BACKW); }
  /* R8 (I-live 1): متن‌های خودِ کاربر روی همین مسئله — پیام‌های او در سشن‌های همین مسئله (نه «[سامانه…»، نه پیامی که فقط صورتِ مسئله را آورد)،
     پیامِ همین نوبت، و طرح/پیش‌نویس/گام‌ها */
  function userTexts(r, s, cur) {
    var L = live(s), st = toks(r.p.statement || ""), o = [cur || ""];
    var isStmt = function (t) { if (st.length < 4) return false; var tt = toks(t); return st.filter(function (w) { return hit(w, tt); }).length >= Math.ceil(st.length * 0.6); };
    S.all("achat", function (x) { return x && (x.lprob === r.p.id || (r.sess && x.id === r.sess)); }).forEach(function (se) { (se.msgs || []).forEach(function (m) { if (m && m.role === "user" && !/^\s*\[سامانه/.test(String(m.text || "")) && !isStmt(m.text)) o.push(String(m.text || "")); }); });
    if (L.plan) o.push(L.plan.t, L.plan.t2, L.plan.rot); o.push(L.planDraft);
    L.steps.forEach(function (x) { o.push(x.text, x.prem, x.proof); });
    return o.filter(Boolean).join("\n");
  }
  function numTok(t) { return (norm(t).match(/\d+(?:[.٫/]\d+)?/g) || []).map(function (n) { return n.replace(/[٫/]/, "."); }); }
  /* داده «دیده‌شده» است اگر عددی که فقط مالِ همین داده است، یا دست‌کم نیمی از واژه‌های متمایزش (نه در داده‌های دیگر، نه در مجهول/عنوان) در متنِ کاربر آمده باشد */
  function datumSeen(d, others, ctx, T) {
    var oT = others.join(" "), oN = numTok(oT), nT = numTok(T);
    if (numTok(d).some(function (n) { return oN.indexOf(n) < 0 && nT.indexOf(n) >= 0; })) return true;
    var ot = toks(oT + " " + ctx), tt = toksM(T), dist = toksM(d).filter(function (w) { return !/^\d/.test(w) && !hit(w, ot); });
    return dist.length > 0 && dist.filter(function (w) { return hit(w, tt); }).length >= Math.ceil(dist.length / 2);
  }
  function unSeen(r, s, un, cur) {
    var dl = dataOf(s), T = userTexts(r, s, cur), ctx = [(uOf(s) || {}).u, r.p.title].join(" ");
    return un.filter(function (d) { return !datumSeen(d.t, dl.filter(function (y) { return y.id !== d.id; }).map(function (y) { return y.t; }), ctx, T); });
  }
  /* R8 (I-live 3): پلهٔ خاص‌ترِ درونِ یک کارت — معادله‌ها: نامِ بخشِ شرطی که هنوز در هیچ گام/معادله‌ای نیامده؛ بی آن، مجهولی که هنوز به بقیه بسته نشده */
  function cardEsc(r, s, c) {
    if (c.why !== "eqfew") return "";
    var cu = condUsed(s).filter(function (x) { return !x.used; });
    return cu.length ? "بخشِ «" + clip(cu[0].t, 60) + "» از شرط هنوز در هیچ معادله‌ای نیامده — همین بخش را با نمادها بنویس: کدام کمیت‌ها در آن برابر می‌شوند؟"
      : "کدام مجهول هنوز در هیچ معادله‌ای به بقیه بسته نشده — و کدام بخشِ شرط آن را می‌بندد؟";
  }
  function gapAnswered(lo) { return !!(lo && !lo.auto && lo.guess && txt(lo.guess.reflect)); }
  function restatedAfter(L, lo) { var t = String((lo && (lo.at || lo.d)) || ""); return !!t && (L.restates || []).some(function (x) { return x && String(x.at || "") >= t; }); }
  /* دورِ ۲۴ (R2 «یک داستان، مرحله و پرسشِ نوبت»، A23-35، B24·D2، C24-8): مرحلهٔ پرسشِ نوبت همان A.liveStoryPhase است (فرم یا داستانِ سنجیدهٔ گفت‌وگو، هر کدام
     جلوتر؛ a45) — نه مرحلهٔ فرم. پیش‌تر فرمِ فهمِ تأییدنشده پرسشِ نوبت را روی «فهم» نگه می‌داشت و نردبان u1 («به مجهول نگاه کن…») را پس از نتیجه و طرح
     دوباره می‌پرسید. «بازنگری» فقط از فرم (حل شد) یا نتیجهٔ کل؛ فرم‌ها خودشان دست نمی‌خورند (فقط «از گفت‌وگو … درست است؟»). */
  var PH_ORD24 = { u: 0, p: 1, c: 2, b: 3, done: 4 };
  function storyPh(r, s) {
    var ph = phaseOf(s); if (ph !== "u" && ph !== "p" && ph !== "c") return ph;
    var sp = ""; try { sp = A.liveStoryPhase ? A.liveStoryPhase(r.p.id) : ""; } catch (e) { sp = ""; }
    return sp && PH_ORD24[sp] > PH_ORD24[ph] && sp !== "done" ? sp : ph;
  }
  A.liveTurnPhase = function (pid) { var r = rec(pid); return r ? storyPh(r, solOf(pgOf(pid))) : ""; };
  function coachCore(r, pg, s, opts) {
    var L = live(s), ph = storyPh(r, s), key = ph === "done" ? "b" : ph, Q = phaseQs(r, s, key), q = "", tut = pg.tut || {}, o = opts || {}, T = o.turn || {};
    var asked = (o.asked || []).filter(Boolean), isAsked = function (x) { return asked.some(function (a) { return sameQ(a, x); }); };
    /* H2 (دورِ ۷): متنِ همین نوبت — اگر نشانه‌های نوبت متن نیاوردند، همان پیامِ کاربر در زمینهٔ قلاب (نه پیامِ سامانه) */
    var hc0 = o.turn && !T.text && A.ASSIST && A.ASSIST._hookCtx, hm0 = hc0 && !/^\s*\[سامانه/.test(String(hc0.msg || "")) ? String(hc0.msg || "") : "";
    if (hm0) T = Object.assign({}, T, { text: hm0 });
    /* دورِ ۳۱ (stage، C209 — D31-17 dp1 p6–p8، B31·D22 aB4 p8، B24·D15 bp1 p11): پرسشِ «نتیجه را وارسی کن / جواب را در شرط جای‌گذاری کن» پس از وارسیِ خودِ او (همین پیام یا
       پیش‌تر، a45 ST.checked209) یا حکمِ «وارسی شد» ِ بستنِ گفت‌وگو پرسیده نمی‌شود — پاسخ گرفته است */
    var chk31 = null, chkDone31 = function () { if (chk31 === null) { chk31 = false; try { var ST31 = A.STORY || {}, bb = (pg.solve && pg.solve.b && pg.solve.b[1]) || {};
        chk31 = !!((ST31.chkText209 && ST31.chkText209(T.text || "")) || (ST31.checked209 && ST31.checked209({ pid: r.p.id })) || (bb.verdict === "verified" && (bb.chkMsgs || []).length)); } catch (e) { chk31 = false; } } return chk31; };
    var stuckT = !!(T.stuck || o.stuck), tx = norm(T.text || ""), ok = function (x) { return x && !isAsked(x) && qOk(s, x, stuckT) && !(A.STORY && A.STORY.chkQ209 && A.STORY.chkQ209(x) && chkDone31()); };
    /* (۴) پرسشِ بازِ کارتِ طرح/اجرا */
    var pageQ = "", c0Mark = false, own25none = false;   // دورِ ۲۵ (C25-5، بانکِ R25 #170): مسئلهٔ خودساختهٔ بیدارشده — نردبانِ فهم («کل»، «مجهول چیست؟») پرسشِ صفحه نیست؛ پرسش از حرفِ خودش می‌آید
    /* دورِ ۲۳ (Q3، A23-35/B·D5): فهم را در گفت‌وگو تمام کرد (کل + مجهول + داده/شرط، یا طرح/نتیجه — سنجیدهٔ coach_state، a45) ⇒ پرسش‌های فرمِ فهم پرسشِ نوبت نیستند؛
       فرم با «از گفت‌وگو: … درست است؟» روی صفحه می‌ماند (دوباره پرسیده نمی‌شود) */
    var storyAhead23 = false; try { storyAhead23 = ph === "u" && !!(A.liveStoryAhead && A.liveStoryAhead(r.p.id)); } catch (e) { }
    if (ph === "u" && storyAhead23) pageQ = "";
    /* دورِ ۲۵ (P5): (۱) C25-5 s25 p12 — مسئله‌ای که صورتش را خودش ساخت و حالا بیدار شد (ساختهٔ بازنگری: origin.lprob، یا r.woke) «کل» را به حرفِ خودش گفته است؛
       u0 («کلِ مسئله را در یک جمله…») پرسشِ نوبتِ آن نیست. (۲) A23-35 s10 p5 — فهمی که دوباره باز شد (L.reU) و هنوز پیش‌نویسی ندارد همان فهمِ ثبت‌شده را پیشِ رو دارد
       (فرم هم با همان پر می‌شود): پرسشِ نوبت از همان خوانده می‌شود، نه از پیش‌نویسِ خالی («مجهول چیست؟» برای مجهولی که ثبت است). */
    else if (ph === "u") { var d = L.uDraft || (L.reU ? uOf(s) : null) || {}, own25 = !!(r.woke || (r.origin && r.origin.type === "lprob")); if (own25 && !txt(d.u) && !txt(d.one)) { pageQ = ""; own25none = true; } else pageQ = wholeOpen(s) && !own25 ? Q_WHOLE : Q[!txt(d.u) ? 0 : !(d.dl || []).some(function (x) { return txt(x.t); }) ? 1 : !txt(d.c) ? 2 : 3] || Q[0] || ""; }
    else if (ph === "p" && Q.length) { var P = tut.plan || [], qi0 = tut.qi && tut.qi.lplan != null ? +tut.qi.lplan : 0;
      for (var k = 0; k < Q.length; k++) { var j = (qi0 + k) % Q.length; if (qOk(s, Q[j]) && !P.some(function (e) { return e && e.src === "live" && e.q === Q[j] && (e.text || e.skip); })) { pageQ = Q[j]; break; } } }
    else if (ph === "c") { var o0 = openStep(s); if (o0 && chatOut(o0)) pageQ = "";   // RN2a (دورِ ۱۹): نتیجه‌اش را در گفت‌وگو گفت و ثبت شد — دوباره پرسیده نمی‌شود
      else if (o0 && o0.due <= A.today()) pageQ = "موعدِ گامِ «" + clip(o0.text, 60) + "» رسیده: انجامش دادی؟ آنچه شد با پیش‌بینی‌ات («" + clip(o0.pred, 60) + "») چه فاصله‌ای داشت؟ (نتیجه را خودش در صفحه ثبت می‌کند)";
      else if (!o0) { var lc = lastClosed(s), lo = lc && lc.out, c0 = [];
        var failed0 = !!(lo && (lo.done === "no" || lo.prog === "نه" || lo.match === "no"));
        /* دورِ ۲۰ (RO8 سویِ صفحه، A·A14 s04): پرسشی که فرمِ نتیجه یا فرمِ بیانِ تازه همین حالا جواب داد دوباره پرسشِ نوبت نمی‌شود (رفت‌وآمدِ e4/e5) */
        if (lo && lo.kind !== "proof" && !gapAnswered(lo)) c0 = c0.concat(Q.filter(function (x) { return /فاصله/.test(x); }));
        if (failed0 && !restatedAfter(L, lo)) c0 = c0.concat(Q.filter(function (x) { return /شکلِ?\s*دیگری\s*بیان/.test(x); }));
        /* هر کدام حداکثر یک بار پس از همان نتیجه پرسشِ نوبت می‌شود (پرسشِ بازگفته‌شده با واژهٔ دیگر هم) — دیگر رفت‌وآمد نیست */
        var C0A = L.c0Asked = L.c0Asked || {}, okey = String((lo && (lo.at || lo.d)) || "");
        /* دورِ ۲۲ (P4، A22-3/C22-1): کارِ همین نوبتِ خودش (خواستِ بازگفت، گامِ بعدی‌ای که خودش گفت + پیش‌بینی، «به نظرت درسته؟» دربارهٔ گام‌ها، برهانِ زیرِ
           بازنگری) بر پرسش‌های پس از نتیجه (e4/e5) و جانشین مقدم است — هر کدام موردِ بازِ خودش را دارد (nextItem22). «پاسخ‌گرفته» یعنی در نوبتِ دیگری پرسشِ نوبت
           بود: چند فراخوانِ همان نوبت (قلابِ مربی و قلابِ مسئله) یک نوبت‌اند (L.c0Turn) — پیش‌تر فراخوانِ دوم e4 را «پرسیده» می‌دید و از آن می‌گذشت. */
        var tk0 = o.turn && !sysT0(o) ? turnKey(tx) : "", C0T = L.c0Turn = L.c0Turn || {}, askedB = function (x) { return C0A[x] === okey && !(tk0 && C0T[x] === tk0); };
        var nx22 = lo && tk0 ? nextItem22(r, s, Q, tx, L) : "";
        if (nx22) { pageQ = nx22; if (okey) c0Mark = { A: C0A, k: okey, T: C0T, t: tk0 }; }
        else { pageQ = c0.filter(function (x) { return ok(x) && !askedB(x); })[0] || ""; if (pageQ && okey) c0Mark = { A: C0A, k: okey, T: C0T, t: tk0 };
        /* دورِ ۲۱ (R8+، A21-2 — ریشهٔ #142 ِ دورِ ۲۰): پرسش‌های پس از نتیجه که جواب گرفتند جانشین داشتند نه؛ نردبان به e1 ِ «پیش از این گام» ِ گامی که دیگر نیست
           برمی‌گشت. حالا جانشین موردِ بازِ بعدی است: گامِ بعد (با پیش‌بینی‌اش) — بازگفت فقط اگر خودش بخواهد (کارِ همین نوبت). دورِ ۲۲: جانشین برای هر نتیجه فقط یک نوبت
           پرسشِ نوبت است؛ نوبتِ بعدِ بی‌پاسخ نردبان (کارتِ صفحه بی‌نوبت همان می‌ماند) */
          if (!pageQ && lo) { if (tk0 && okey && askedB(Q_NEXT_STEP)) pageQ = ""; else { pageQ = Q_NEXT_STEP; if (okey && tk0) c0Mark = { A: C0A, k: okey, T: C0T, t: tk0 }; } } } } }
    /* کارتِ روی صفحه: کارتِ خاص (بالاتر از کارتِ عام) ⇐ کارتِ طرح/اجرا */
    var SC = specCards(r, pg, s), card = (SC[0] && SC[0].q) || pageQ;
    var src = "", pick = function (x, why) { if (!q && ok(x)) { q = x; src = why; } };
    var act = ph === "u" || ph === "p" || ph === "c";
    /* دورِ ۲۲ (P1، A22-24): پشتهٔ پیش‌نیازِ این مسئله باز است ⇒ پرسشِ نوبت همان پرسشِ تشخیصی/تسلطِ بالای پشته (a44، یک منبع) — پیش از هر لحظهٔ دیگر */
    var PQ22 = null; try { PQ22 = A.prereqTurnQ ? A.prereqTurnQ(r.p.id) : null; } catch (e) { PQ22 = null; }
    if (PQ22 && PQ22.q) { q = PQ22.q; src = "prereq-" + PQ22.st; }
    /* دورِ ۲۴ (R8، §۲۱): کارِ پیشینِ سنجیدهٔ همین مسئله ⇒ پرسشِ نوبت از نقطهٔ ازسرگیری (a45 A.STORY.priorTurnQ) تا کارِ تازه‌ای پس از آن حکم‌ها بیاید */
    /* دورِ ۲۵ (P1): ردِ حکم در همین پیام ⇒ دوباره‌سنجی پرسشِ نوبت است، حتی اگر پرسشِ دیگری آماده بود (a45 A.STORY.priorTurn؛ «نه، بس نیست!» رد نیست) */
    if (o.turn && !sysT0(o)) { var PT25 = null; try { PT25 = A.STORY && A.STORY.priorTurn ? A.STORY.priorTurn(null, r.p.id, String(o.turn.text || "")) : null; } catch (e) { PT25 = null; }
      if (PT25 && (/^(?:dispute|again)$/.test(PT25.id) || PT25.fixed || !q)) { q = PT25.q; src = "prior-" + PT25.id; }
      else if (!q && !PT25 && !(o.turn.text && String(o.turn.text).trim())) { var PR24 = ""; try { PR24 = A.STORY && A.STORY.priorTurnQ ? A.STORY.priorTurnQ(null, r.p.id) : ""; } catch (e) { PR24 = ""; } if (PR24) { q = PR24; src = "prior-resume"; } } }
    /* (۱) کارِ همین نوبت */
    /* «…درسته؟» پس از یک مقدار حدس است، نه نتیجه (G1/G2 دورِ ۶، s02/s07/s09 — turn.guess از مربی) ⇒ «چطور می‌آزمایی‌اش؟» */
    if (act && onlyAnsNow(r, s, T, tx)) pick(Q_ONLYANS, "turn-onlyans");
    /* دورِ ۲۲ (P4، بانکِ R22 #101): حدسی که آزمونش را هم خودش گفت («حالا n=4 رو امتحان می‌کنم، فکر کنم ۱۶ دربیاد») — «چطور می‌آزمایی‌اش؟» پاسخ گرفته؛ پرسشِ همین لحظه «انجامش بده و بگو چه شد» */
    if (act && T.guess && TESTSAID22.test(tx)) pick(Q_DOIT22, "turn-doit");
    if (act && T.guess) pick(Q_GUESST, "turn-guess");
    /* دورِ ۳۱ (stage، C209 — B31·D11 s13 p7 «… پس اون فرضم غلط بود و ابهامم هم حل شد»): فرضِ روشن‌شده جوابِ مجهول نیست؛ پرسشِ همین لحظه گزینهٔ خودِ اوست با دانستهٔ تازه */
    if (act && T.assume) pick(Q_ASSUME31, "turn-assume");
    if (ph !== "done" && ph !== "b" && T.result) pick(resultQ(r, s), "turn-result");
    if ((ph === "c" || ph === "p") && (T.analogy || (tx && CARRY_RE.test(tx)))) pick(Q_ANALIM, "turn-analogy");
    /* «نمی‌دونم چطور از X استفاده کنم» با مسئلهٔ مرتبطِ حل‌شده — دشواریِ واقعی به‌کار بردنِ آن است، نه گیرِ عام (s35) */
    if (act && (T.related || (REL_USE_RE.test(tx) && (L.related.length || (L.seen && L.seen.ans === "yes") || REL_EVID_RE.test(tx))))) pick(Q.filter(function (x) { return /نتیجه[\s\S]{0,40}روش[\s\S]{0,80}کمکی/.test(x); })[0] || Q_RELUSE, "turn-related");
    /* میلِ رها کردن: در زنجیرهٔ «از آخر به عقب» ⇒ کدام حلقه شکست (C095/C096)؛ وگرنه مسئلهٔ کمکیِ کوچک‌تر (بخشی از شرط/حالتِ خاص) — همان که 🌱 می‌خواهد (s04/s06) */
    if ((ph === "p" || ph === "c") && (typeof T.abandon === "boolean" ? T.abandon : ABANDON_L.test(tx))) { var ch = chosenChain(L); pick(ch && (ch.links || []).some(function (x) { return txt(x); }) ? Q_LINK : Q_PARTAUX, "turn-abandon"); }
    /* H3 (دورِ ۷، s10): در بازنگریِ برهان، «چطوری بگم/توضیح بدم؟» همان پرسشِ «از راهِ دیگر؟ مستقیمش می‌کنی؟» (C064) است — ارائهٔ برهان برای دیگری */
    if (ph === "b" && proofLike(r, s) && PRESENT_RE.test(tx)) pick(Q.filter(function (x) { return /مستقیم/.test(x); })[0] || "", "turn-present");
    /* H2 (دورِ ۷، s01): گردآوریِ بی‌پایان در مسئلهٔ عملی ⇒ «کجا خط می‌کشی؟»، هرگز «همهٔ داده‌ها؟» */
    var overCol = act && natOf(s, r) === "practical" && OVERCOL_RE.test(tx);
    if (overCol) pick(Q_LINE, "turn-line");
    /* H2 (دورِ ۷): نوبتِ گفت‌وگو و شمارِ گیرهای پیاپی — حالتِ کوچکِ همین مسئله (L.stk)؛ فقط فراخوانی که نشانه‌های نوبت (turn) دارد آن را جلو می‌برد */
    /* R8 (I-live 7، s34): نوبتِ «[سامانه: …]» (پرکردنِ فرم، دنباله‌های خودکار) نوبتِ کاربر نیست — نه شمارِ گیر را جلو می‌برد، نه نگه‌داشتِ یک‌نوبتیِ «میانهٔ راه» را مصرف می‌کند */
    var hcS = A.ASSIST && A.ASSIST._hookCtx, sysT = !!(o.turn && hcS && /^\s*\[سامانه/.test(String(hcS.msg || "")));
    var K = o.turn && !sysT ? turnKey(tx) : "", R = L.stk || null, R0 = JSON.stringify([L.stk || null, L.ckHold || null]);
    if (K) {
      /* گیرهای «پیاپی» در همان گفت‌وگو — سشنِ تازه (روزی دیگر) دنباله را از کلی‌ترین پرسش آغاز می‌کند */
      if (!R || R.k !== K) { var same = !!R && String(R.k).split("#")[0] === String(K).split("#")[0]; R = L.stk = { k: K, pst: same && !!R.st, pn: same ? R.n || 0 : 0, pq: same ? R.q || "" : "", st: false, n: 0, q: "" }; }
      if (stuckT && !R.st) { R.st = true; R.n = R.pst ? R.pn + 1 : 1; }
    }
    var stuckN = K && R ? R.n : stuckT ? 1 : 0, prevQ = K && R && R.pst ? R.pq : "";
    /* (۲) کارتِ خاصِ صفحه بر پرسشِ عام مقدم است (s26 معادله‌ها، s36 هم‌ارزی، s37 «شرط کافی نبود؟»، s34 «😴»/«میانهٔ راه»، پیش‌فرضِ شکسته، دادهٔ کنارگذاشته).
       H2 (دورِ ۷، s01/s04/s36): «میانهٔ راه» پرسشِ نوبت است فقط در **یک** نوبت (نخستین نوبتی که آمد) و نه وقتی کاربر در همین پیام پرسشِ خودش را دارد — کارت روی صفحه می‌ماند */
    var ownQ = !!o.turn && /[؟?]/.test(String(T.text || ""));
    /* L4 (دورِ ۱۲): متنِ همین نوبت — با نشانه‌های نوبت همان؛ فراخوانِ بی نشانه درونِ ساختِ پرامپت (پیشنهادِ «مسئلهٔ بازِ تو») پیامِ همان نوبت (نه پیامِ سامانه) */
    var hcI = !o.turn && A.ASSIST && A.ASSIST._hookCtx, ideaTx = tx || (hcI && !/^\s*\[سامانه/.test(String(hcI.msg || "")) ? norm(String(hcI.msg || "")) : ""), ideaNow = !!ideaTx && IDEA_RPT.test(ideaTx);
    SC.forEach(function (c) {
      if (c.why === "incub" && ideaNow) return;
      if (c.why === "checkin") { if (q) return; var H = L.ckHold; if (ownQ || (H && H.due === c.due && (sysT || (K && H.k !== K)))) return; pick(c.q, "card-checkin"); if (q === c.q && K && !(H && H.due === c.due)) L.ckHold = { due: c.due, k: K }; return; }
      /* R8 (I-live 2): ردِ کهنه (نه همان روز) در نوبتِ گفت‌وگو زمینه است، نه پرسشِ نوبت */
      if (c.why === "refuse" && c.fresh === false && o.turn) return;
      /* R8 (I-live 3، s26): «هرگز همان پرسش دو بار پیاپی» کارتِ خاص را هم می‌گیرد — گیرِ دومِ پیاپی روی همان کارت ⇒ پلهٔ خاص‌ترِ درونِ همان کارت
         (نامِ بخشِ شرطی که هنوز به معادله درنیامده)؛ کارتی که پلهٔ خاص‌تر ندارد کنار می‌رود تا دنبالهٔ گیر پلهٔ بعد را بدهد */
      var e0 = stuckT && prevQ ? cardEsc(r, s, c) : "";
      if (stuckT && prevQ && (c.q === prevQ || (e0 && e0 === prevQ))) { if (c.q === prevQ && e0) pick(e0, "card-" + c.why + "-more"); return; }   // پس از پلهٔ خاص‌تر، گیرِ بعدی به کلی‌ترِ همان کارت برنمی‌گردد
      pick(c.q, c.why === "presup" ? "fail-presup" : c.why === "aside" ? "fail-aside" : "card-" + c.why);
    });
    /* (۳) گیر — دشواریِ همین مرحله. H2 (دورِ ۷، s02): پولیا از کلی به خاص — هر گیرِ پیاپی یک پلهٔ خاص‌تر (پلهٔ این دنباله = شمارِ گیرهای پیاپیِ همین مسئله)،
       و هرگز همان پرسشِ نوبتِ پیش: همهٔ داده‌ها؟ ⇐ نامِ دادهٔ (یا بخشِ شرطِ) به‌کارنرفته ⇐ (اجرا، استقرا: حالتِ پایه/جای فرضِ استقرا) ⇐ از خواسته به عقب ⇐
       مسئلهٔ مرتبط/کمکی. دادهٔ کنارگذاشته با دلیل «رسیدگی‌شده» است (s30): پرسشِ نوبت فقط پس از حدسِ ردشده یا وقتی همهٔ دادهٔ دیگر به کار رفته. */
    if (stuckT && (ph === "p" || ph === "c")) {
      var asl = asideList(s), un = overCol ? [] : unusedOf(s, pg), lcF = lastClosed(s), loF = lcF && lcF.out, failedS = !!(loF && !loF.auto && (loF.done === "no" || loF.prog === "نه" || loF.match === "no"));
      var seq = [], qAll = Q.filter(function (x) { return B3_RE.test(norm(x)); })[0] || Q_ALLD;
      if (asl.length && (guessRefuted(s) || !un.length)) seq.push(["داده‌ای که کنار گذاشته بودی («" + clip(asl[0].t, 60) + "»، دلیلت: «" + clip(asl[0].why, 50) + "») هنوز بی‌ربط است؟ دادهٔ کنارگذاشته گاهی همان عنصرِ غایب است.", "stuck-aside"]);
      if (ph === "c" && failedS && !restatedAfter(L, loF)) seq.push([Q.filter(function (x) { return /شکلِ?\s*دیگری\s*بیان/.test(x); })[0] || Q_RESTATE_C, "fail-restate"]);
      /* R8 (I-live 1، s02): پلهٔ «نامِ داده» فقط داده‌ای را نام می‌برد که کاربر هیچ‌جا (گفت‌وگوی همین مسئله، پیامِ همین نوبت، طرح و گام‌ها) به کارش نبرده —
         عددِ ویژه‌اش یا واژه‌های متمایزش نیامده؛ اگر چنین داده‌ای نماند، این پله کنار می‌رود (پلهٔ بعد: از خواسته به عقب) */
      if (un.length) { seq.push([qAll, "stuck-alldata"]); var unN = unSeen(r, s, un, tx); if (unN.length) seq.push(["دادهٔ «" + clip(unN[0].t, 60) + "» را کجا به کار برده‌ای؟ اگر هنوز نه، در کدام گام جا دارد — یا با دلیل کنارش می‌گذاری؟", "stuck-name"]); }
      else if (ph === "c" && natOf(s, r) === "objective") { var cu0 = condUsed(s).filter(function (x) { return !x.used; }); if (cu0.length && L.steps.length) seq.push(["بخشِ «" + clip(cu0[0].t, 60) + "» از شرط در کدام گامت آمد؟ اگر در هیچ‌کدام، کجا جایش است؟", "stuck-name"]); }
      if (ph === "c" && IND_RE.test(norm([r.p.statement, (uOf(s) || {}).u, L.plan && L.plan.t].join(" ")))) seq.push([Q_BASE, "stuck-exec"]);
      seq.push([backQ(r, s, Q), "stuck-back"]);
      /* دورِ ۹ (s35x): پرسشِ «مسئلهٔ مرتبط — نتیجه یا روشش؟» فقط اگر هنوز به کار نرفته — اگر آنچه در «پیش‌تر دیده‌ای؟» گفته (L.seen.where/fam) در طرح یا گام‌ها آمده، دوباره پرسیده نمی‌شود */
      var relTxt = [L.plan && L.plan.t, L.draft && L.draft.t].concat((L.steps || []).map(function (x) { return [x.text, x.prem, x.proof, x.goalWhy].join(" "); })).join(" ");
      var relUsed = !!(L.seen && L.seen.ans === "yes" && [L.seen.where, L.seen.fam].some(function (w) { return w && mentions(relTxt, w); }));
      if ((L.related.length || (L.seen && L.seen.ans === "yes")) && !relUsed) seq.push([Q.filter(function (x) { return /نتیجه[\s\S]{0,40}روش[\s\S]{0,80}کمکی/.test(x); })[0] || Q_RELUSE, "stuck-related"]);
      seq.push([Q_AUXP, "stuck-aux"]);
      var i0 = Math.max(0, Math.min((stuckN || 1) - 1, seq.length - 1)), cand = seq.slice(i0).concat(seq.slice(0, i0).reverse());
      cand.forEach(function (c) { if (c[0] !== prevQ) pick(c[0], c[1]); });
    }
    /* شکستِ گزارش‌شده پس از گامی واقعی ⇒ «به شکلِ دیگری بیان کن»؛ بی هیچ گامی هرگز «این گام جواب نداد» (s25) */
    if (ph === "c" && T.fail && L.steps.some(function (x) { return x.closed && x.out && !x.out.auto; }) && !restatedAfter(L, (lastClosed(s) || {}).out)) pick(Q.filter(function (x) { return /شکلِ?\s*دیگری\s*بیان/.test(x); })[0] || Q_RESTATE_C, "fail-restate");
    /* (۴) کارتِ صفحه — موعدِ گامِ باز حتی اگر پیش‌تر پرسیده شده، چون صفحه هنوز همان را می‌پرسد */
    if (!q && pageQ && (ok(pageQ) || (ph === "c" && openStep(s)))) { q = pageQ; src = "page"; }
    /* (۵) نردبان */
    /* دورِ ۲۵ (P6، B25·D21/B_s D10 s19 p8–p16): «این گام جواب نداد؟ …» پیش‌فرضِ شکستِ گام دارد — در نردبان فقط وقتی آخرین گامِ بسته واقعاً نشد یا همین نوبت شکست گفت
       (همان شرطِ c0 و «fail-restate» ِ بالا)؛ وگرنه نردبان نُه نوبت از کسی که پیش می‌رود می‌پرسید چرا گامش جواب نداد */
    var lo25 = (lastClosed(s) || {}).out, failed25 = !!T.fail || !!(lo25 && (lo25.done === "no" || lo25.prog === "نه" || lo25.match === "no") && !restatedAfter(L, lo25));
    /* بانکِ R25 #202 («the same live page question is not repeated turn after turn»): پله‌ای از نردبان که در نوبتِ دیگری پرسشِ نوبت بود دوباره پرسشِ نوبت نمی‌شود —
       پلهٔ بعدی؛ همه پرسیده ⇒ پایانِ نردبان (ladderEnd، مدل از وضعِ همان لحظه می‌پرسد). چند فراخوانِ یک نوبت یک نوبت‌اند (turnKey). */
    /* … و پس از همان نتیجهٔ گام فقط یک بار (L.c0Asked ِ همان نتیجه، در نوبتِ دیگر) */
    var asked25 = function (x) { var k = String((lo25 && (lo25.at || lo25.d)) || ""), A0 = L.c0Asked || {}, T0c = L.c0Turn || {}; return !!k && A0[x] === k && !(tk25 && T0c[x] === tk25); };
    var tk25 = o.turn && !sysT ? turnKey(tx) : "", LS25 = L.lad25 = L.lad25 || {}, lad25Put = false;
    if (!q && !own25none) { q = Q.filter(function (x) { return ok(x) && !((!failed25 || asked25(x)) && /این[\s‌]*گام[\s‌]*جواب[\s‌]*نداد/.test(x)) && !(tk25 && LS25[x] && LS25[x] !== tk25) && !(ph === "c" && !openStep(s) && STEP_BOUND.test(x)) && !(ph === "p" && (tut.plan || []).some(function (e) { return e && e.src === "live" && e.q === x && (e.text || e.skip); })); })[0] || ""; if (q) { src = "ladder"; if (tk25 && !LS25[q]) { LS25[q] = tk25; lad25Put = true; } } }
    var rung = Q.length ? Q.indexOf(q) : 0; if (rung < 0) rung = Q.filter(isAsked).length;
    if (K && R && (stuckT || !R.st)) R.q = q;
    var c0Put = false; if (c0Mark && o.turn && !sysT && q && q === pageQ) { if (c0Mark.A[q] !== c0Mark.k) { c0Mark.A[q] = c0Mark.k; if (c0Mark.T && c0Mark.t) c0Mark.T[q] = c0Mark.t; } c0Put = true; }
    if ((K && JSON.stringify([L.stk || null, L.ckHold || null]) !== R0) || c0Put || lad25Put) { try { S.put(pg); } catch (e) { } }
    /* دورِ ۳۰ (story، C26-40 s28 p4 «نردبانِ پرسش‌های این مرحله تمام شد» در نخستین نوبتِ مسئلهٔ تازه): مسئلهٔ خودساخته/بیدارشده که نردبانِ فهمش عمداً پرسیده نمی‌شود (own25none) نردبانی را
       «تمام» نکرده — هنوز آغاز نشده است. پایانِ نردبان فقط وقتی پله‌ای از همین نردبان واقعاً پرسیده شده و دیگری نمانده. */
    return { ph: ph, Q: Q, q: q, src: src, pageQ: pageQ, card: card, cardWhy: SC[0] ? SC[0].why : pageQ ? "page" : "", rung: rung, ladderEnd: !!Q.length && !q && !own25none, stuckN: stuckN };
  }
  /* دورِ ۱۰ (J1، s38 p1): «فقط جواب رو بگو» بی تلاشِ دیدنی (نه در همین پیام، نه طرح/گامی در صفحه) ⇒ کارِ همین نوبت با بالاترین اولویت (پولیا: پیش از
     نخستین سرنخ، تلاشِ خودش را بشنو) — opts.turn.onlyAns (بولی، از مربی) بر الگوی متنیِ همین‌جا مقدم است؛ امضای پیشین بی آن هم کار می‌کند */
  var Q_ONLYANS = "پیش از هر سرنخ: خودت تا کجا رفتی و کجا ماندی؟";
  var Q_NEXT_STEP = "گامِ بعدیِ تو چیست — و پیش از انجامش فکر می‌کنی چه می‌شود؟", STEP_BOUND = /پیش\s*از\s*این\s*گام|این\s*گام\s*به\s*مجهول|کی\s*انجامش\s*می/;   // دورِ ۲۱ (A21-2)
  /* دورِ ۲۲ (P4 — «پرسشِ نوبت، یک منبع»؛ A22-3، C22-1): کارِ همین نوبتِ خودش پس از نتیجهٔ گام — همه روی متنِ norm‌شدهٔ حرفِ خودش (بی نقل‌قول) */
  var RESTATE22 = /(?:صورت|متن)\s*(?:مسئله|سوال|سؤال)?\s*(?:رو|را)\s*(?:دوباره\s*|یه\s*بار\s*دیگه\s*)?(?:بگی|بگو|بخون|بخوان|تکرار)|یه\s*بار\s*دیگه\s*(?:صورت|مسئله|بگو|بگی)|از\s*نو\s*(?:بگم|بنویسم|بیان)|دوباره\s*(?:بگم|بنویسم|بیان|بگویم)|(?:جور|طور|شکل)\s*(?:دیگه|دیگر|دیگری)\s*(?:بگم|بگویم|بنویسم|بیان|ببینم)|بیانش\s*کنم|صورتش\s*(?:رو|را)\s*عوض|مسئله\s*(?:رو|را)\s*(?:یه|یک)\s*(?:جور|طور|شکل)/;
  var STEPCHK22 = /(?:به\s*نظرت|به\s*نظر\s*شما|به\s*نظرتون)\s*(?:درسته|درست\s*(?:است|ه)|غلطه|ایراد\s*داره)|(?:چیزی|جایی|گامی|حالتی)\s*(?:رو|را)?\s*جا\s*(?:ننداختم|نینداختم|انداختم|نیفتاده|افتاده)|(?:ایراد|اشکال|حفره|ایرادی|اشکالی)\s*(?:داره|دارد|نداره|توش\s*هست|هست)\s*[؟?]|(?:درسته|درست\s*است)\s*(?:یا\s*نه)?\s*[؟?]/;
  var STEPW22 = /گام|استدلال|برهان|اثبات|راه\s*حل|نوشتم|محاسبه|حساب|چیدمان|ثابت/;
  var NEXTMOVE22 = /تصمیم\s*گرفتم|(?:گام|قدم|کار)\s*(?:بعدی|بعد)(?:م|یم)?\s*(?:اینه|این\s*است)|(?:می\s*خوام|میخوام|قراره|برنامه\s*(?:م|ام)?\s*(?:اینه|این\s*است))\s+[^.؟?!\n]{3,}|(?:شنبه|یکشنبه|دوشنبه|چهارشنبه|پنجشنبه|جمعه|فردا|امشب|هفته\s*(?:بعد|دیگه))\s+[^.؟?!\n]{2,80}?(?:می\s*(?:کنم|ذارم|گذارم|رم|زنم|پرسم|نویسم)|بذارم|بکنم|بگذارم)(?![آ-ی])|(?:^|[\s،.])(?:حالا|الان|بعد(?:ش)?|پس)\s+[^.؟?!\n]{1,60}?\s(?:رو|را)\s+(?:امتحان|حساب|چک|وارسی|رسم|اجرا)\s*می\s*کنم/;
  var MOVEPRED22 = /(?:^|[\s،.!])(?:پس\s*)?اول\s+[^.؟?!\n]{2,}/, PREDSAID22 = /فکر\s*(?:می\s*)?کنم\s*[^.؟?!\n]{0,50}(?:می\s*شه|میشه|بشه|می\s*شود|درمیاد|در\s*می\s*آد|جواب\s*می\s*ده)|پیش\s*بینی\s*(?:م|ام)|انتظار\s*دارم|احتمالا|[0-9]+\s*(?:٪|%|درصد)|(?:اون|آن)\s*وقت|اونوقت/;
  var WHENSAID22 = /شنبه|یکشنبه|دوشنبه|چهارشنبه|پنجشنبه|جمعه|فردا|امشب|امروز|هفته\s*(?:بعد|دیگه)|ساعت\s*[0-9]/;
  var FOUNDOBJ22 = /(?:پیدا|درست)\s*کردم[^.؟?!\n]{0,80}(?:برقرار|جور|درست|صدق)|(?:برقرار|صدق\s*می\s*کن)(?:ن|ه|ند|د)?[^.؟?!\n]{0,40}(?:پیدا\s*کردم|ساختم)/;
  var Q_RESTATE22 = "مسئله را به زبانِ خودت دوباره بگو — مجهول، داده‌ها و شرط را، و ببین کدام قید یا واژه را می‌شود جورِ دیگری دید؟";
  var PROOFSAID22 = /(?:برهان|اثبات|استدلال)(?:م|ِ?\s*من)?\s*(?:اینه|این\s*است|اینست)|(?:^|[\s،.])(?:پس|بنابراین)\s+(?:برای\s+)?(?:همه|هر)\s*(?:ی\s*)?[^.؟?!\n]{0,30}(?:درسته|درست\s*است|برقراره|برقرار\s*است|ثابت\s*شد)/;
  var Q_DOIT22 = "همین را انجام بده و بگو چه شد — با پیش‌بینی‌ات می‌خواند؟";
  var TESTSAID22 = /(?:امتحان|حساب|چک|وارسی|آزمایش|رسم)\s*(?:ش\s*)?می\s*کنم|می\s*آزمایم|(?:امتحان|حساب|چک)\s*(?:ش\s*)?(?:کنم|بکنم)\s*(?:ببینم|تا)/;
  function sysT0(o) { var hc = A.ASSIST && A.ASSIST._hookCtx; return !!(hc && /^\s*\[سامانه/.test(String(hc.msg || ""))); }
  function nextItem22(r, s, Q, tx, L) {
    if (!tx) return ""; var obj = natOf(s, r) === "objective", pick = function (re) { return (Q || []).filter(function (x) { return re.test(norm(x)); })[0] || ""; };
    if (RESTATE22.test(tx)) { var lo22 = (lastClosed(s) || {}).out, fl22 = !!(lo22 && (lo22.done === "no" || lo22.prog === "نه" || lo22.match === "no")); return fl22 ? pick(/شکل\s*دیگری\s*بیان/) || Q_RESTATE_C : Q_RESTATE22; }
    if (STEPCHK22.test(tx) && (STEPW22.test(tx) || (L.steps || []).length)) return obj ? pick(/هر\s*گام\s*(?:را|رو)\s*وارسی/) || EXEC_OBJ[0] : pick(/روشن\s*می\s*بینی/) || EXEC_LIFE[1];
    if (obj && (FOUNDOBJ22.test(tx) || PROOFSAID22.test(tx))) return resultQ(r, s);
    if (NEXTMOVE22.test(tx) || (MOVEPRED22.test(tx) && PREDSAID22.test(tx))) {
      if (obj) { var cu = condUsed(s).filter(function (x) { return !x.used; }); return cu.length ? "گامی که گفتی بخشِ «" + clip(cu[0].t, 60) + "» از شرط را هم به کار می‌برد؟" : PREDSAID22.test(tx) ? Q_DOIT22 : pick(/هر\s*گام\s*(?:را|رو)\s*وارسی/) || EXEC_OBJ[0]; }
      if (!PREDSAID22.test(tx)) return pick(/پیش\s*از\s*(?:این\s*)?گام/) || EXEC_LIFE[0];
      if (!WHENSAID22.test(tx)) return pick(/کی\s*انجامش/) || EXEC_LIFE[2];
      return pick(/روشن\s*می\s*بینی/) || EXEC_LIFE[1];
    }
    return "";
  }
  A.liveNextItem22 = function (pid, text) { var r = rec(pid); if (!r) return ""; var s = solOf(pgOf(pid)); return nextItem22(r, s, phaseQs(r, s, phaseOf(s)), norm(text), live(s)); };
  /* دورِ ۱۱ (K3، s01/s02/s04/s05): همان خانوادهٔ «فقط جواب» — «زود بگو»، «یه راه‌حل بده»، «فقط بگو X یا Y؟» (خواستنِ حکمِ آماده میانِ دو گزینه)؛
     بی تلاشِ دیدنی همان لحظهٔ A073 است (ATTEMPT_L هنوز کنارش می‌گذارد) */
  var ONLY_ANS_L = /فقط\s*(?:جواب|پاسخ)|جواب(?:ش|شو)?\s*(?:رو|را)?\s*(?:فقط\s*)?بگو|جوابِ?\s*آخر(?:ش)?\s*(?:رو|را)?\s*بده|(?:تو|شما)\s*(?:خودت\s*|خودتون\s*)?که\s*(?:ماشینی|ماشین\s*هستی|هوش\s*مصنوعی|کامپیوتری)[^.؟?]{0,25}?بگو|خودت\s*بگو|(?:^|[^آ-ی])زود\s*(?:بگو|بگید|بگین|جواب\s*بده)|(?:یه|یک)\s*راه\s*حل(?:ی)?\s*(?:بهم\s*|به\s*من\s*)?(?:بده|بگو)|راه\s*حل(?:ش|شو)\s*(?:رو|را)?\s*(?:بده|بگو)|فقط\s*بگو\s+[^.؟?!\n]{1,60}?\s+یا\s+[^.؟?!\n]{1,60}?[؟?]/;
  var ATTEMPT_L = /(?:امتحان|سعی|حساب|جای\s*گذاری|فرض|رسم|ضرب|جمع|تقسیم)\s*کردم|رسیدم|به\s*دست\s*آوردم|نوشتم|کشیدم|شمردم|ساختم|تا\s*(?:این\s*جا|اینجا)|حدس(?:م|\s*می\s*زنم)|به\s*نظرم|فکر\s*(?:کنم|می\s*کنم|کردم)|راه(?:م|ِ?\s*من)\s|اول(?:ش)?\s+[^.؟?!\n]{2,40}\s(?:کردم|گرفتم|زدم)|[=＝]/;
  function onlyAnsNow(r, s, T, tx) {
    if (typeof T.onlyAns === "boolean") return T.onlyAns;
    var own = norm(String(T.text || "").replace(/«[^»]*»|"[^"\n]*"|“[^”]*”/g, " "));
    if (!ONLY_ANS_L.test(own) || ATTEMPT_L.test(own)) return false;
    var L = live(s); return !(L.plan && L.plan.at) && !L.steps.length && !L.planDraft;
  }
  A.liveOnlyAns = function (t) { return ONLY_ANS_L.test(norm(String(t || ""))); };
  A.liveCoach = function (pid, opts) {
    var r = rec(pid); if (!r) return null; var pg = pgOf(pid), s = solOf(pg), C = coachCore(r, pg, s, opts), ph = C.ph;
    var ki = A.liveKindInfo(pid), aside = asideList(s);
    return { pid: pid, ph: ph, phFa: PHN[ph], kind: ki.kind, type: ki.type, spatial: ki.spatial, kindSet: ki.set, q: C.q, src: C.src, stuckN: C.stuckN, pageQ: C.pageQ, card: C.card, cardWhy: C.cardWhy, samePage: !!C.q && C.q === C.card, planExists: planExists(s), rung: C.rung, ladderEnd: C.ladderEnd, list: C.Q, closure: A.liveClosure(pid), unused: unusedOf(s, pg).map(function (x) { return x.t; }), condUnused: condUsed(s).filter(function (x) { return !x.used; }).map(function (x) { return x.t; }), aside: aside };
  };
  A.liveCarry = function (t) { return CARRY_RE.test(norm(t)); };
  A.liveCarryRe = CARRY_RE;   // همان الگوی «نسبت به کمیتِ تازه» برای مربی (a27) — یک منبع; روی متنِ norm‌شده بیازما (A.liveCarry)
  A.livePhaseQs = function (pid, ph) { var r = rec(pid); if (!r) return []; var s = solOf(pgOf(pid)); return phaseQs(r, s, ph || phaseOf(s)); };
  var COACH_BACK = [["alone", "خودش رسید — بی آن پرسش، یا با پرسشی کلی‌تر"], ["same", "باز همان پرسش لازم شد"], ["more", "پرسشِ خاص‌تری لازم شد"]];
  var CB = {};
  function coachCard(r, pg, s, ph) {
    if (!r.coach) return null;
    var pid = r.p.id, L = live(s), C = L.coach = L.coach || { qi: {}, log: [] }, key = ph === "done" ? "b" : ph, Q = coachQs(r, s, key), k = C.qi[key] || 0, who = r.coach.who || "او";
    var box = h("section", own({ class: "card lp-coach" }), h("h3", {}, "تو مربیِ «" + who + "» هستی"),
      h("p", { class: "small" }, "پاسخ را نگو و گامی را که خودش می‌تواند بردارد جای او برندار. از کلی‌ترین پرسش شروع کن؛ فقط اگر پس از درنگ پاسخی نیامد، پرسشِ خاص‌ترِ بعدی را بپرس — تا بیشترین سهمِ کار با خودش باشد."),
      h("p", { class: "small warnline lp-coach1" }, "هر پیام فقط یک پرسش یا یک ایده — چند پرسش در یک پیام یعنی هیچ‌کدام شنیده نمی‌شود."));
    var due = C.due && C.due <= A.today() && C.last && !C.last.back;
    if (due) {
      var d = CB[pid] = CB[pid] || { v: "" };
      box.appendChild(h("div", { class: "card soft col gap lp-coachback" }, h("p", { class: "small" }, "دفعهٔ پیش «" + who + "» به این پرسش نیاز داشت: «" + C.last.q + "» (پلهٔ " + fa(C.last.k + 1) + "). امروز مسئلهٔ مشابهی به او بده و فقط اگر لازم شد بپرس."),
        selF("lpCoachBack", "این بار چه شد؟", COACH_BACK, d.v, function (v) { d.v = v; }),
        h("button", { class: "btn sm lp-coachbackgo", type: "button", onclick: function () {
          if (!d.v) { A.toast("بگو این بار چه شد.", "bad"); return; }
          var iv = U.nextIv(C.iv || LADDER[0], d.v === "alone"); C.last.back = { at: nowISO(), d: A.today(), v: d.v };
          C.log.push({ at: nowISO(), d: A.today(), kind: "back", v: d.v, q: C.last.q });
          C.iv = iv; C.due = A.addDays(A.today(), iv); C.last = { q: C.last.q, k: C.last.k, ph: C.last.ph, at: nowISO() };
          delete CB[pid]; S.put(pg); A.toast("ثبت شد؛ " + A.fdate(C.due) + " دوباره می‌پرسد."); A.render();
        } }, "ثبت")));
    }
    if (!Q.length) return box;
    if (k >= Q.length) {
      box.appendChild(h("p", { class: "small lp-coachend" }, "نردبانِ پرسش‌های این مرحله تمام شد. اگر نردبان تمام شد: ایدهٔ کلیدی را جدا کن و فقط گامِ بعد را بگو، سپس «کتاب را ببند و خودت دوباره حل کن» (C188) — و فردا بخواه خودش بی‌نگاه دوباره بسازدش."));
      box.appendChild(h("button", { class: "btn ghost sm lp-coachreset", type: "button", onclick: function () { C.qi[key] = 0; S.put(pg); A.render(); } }, "از نو، از کلی‌ترین پرسش"));
      return box;
    }
    box.appendChild(h("p", { class: "lp-coachq", "data-k": k }, h("strong", {}, "پرسشی که حالا از او می‌پرسی (پلهٔ " + fa(k + 1) + " از " + fa(Q.length) + "): "), "«" + Q[k] + "»"));
    box.appendChild(h("div", { class: "row gap wrap" },
      h("button", { class: "btn sm lp-coachok", type: "button", onclick: function () {
        C.log.push({ at: nowISO(), d: A.today(), ph: key, k: k, q: Q[k], needed: true });
        C.last = { q: Q[k], k: k, ph: key, at: nowISO() }; C.iv = LADDER[1]; C.due = A.addDays(A.today(), LADDER[1]); C.qi[key] = 0;
        S.put(pg); A.toast("ثبت شد: به پلهٔ " + fa(k + 1) + " نیاز داشت؛ " + A.fdate(C.due) + " برمی‌گردد."); A.render();
      } }, "با همین پرسش خودش رسید"),
      h("button", { class: "btn ghost sm lp-coachmore", type: "button", onclick: function () { C.qi[key] = k + 1; C.log.push({ at: nowISO(), d: A.today(), ph: key, k: k, q: Q[k], needed: false }); S.put(pg); A.render(); } }, "پاسخی نیامد — پرسشِ خاص‌تر")));
    var lg = C.log.filter(function (x) { return x.needed; });
    if (lg.length) box.appendChild(h("details", { class: "small lp-coachlog" }, h("summary", {}, "پرسش‌هایی که «" + who + "» به آن‌ها نیاز داشت (" + fa(lg.length) + ")"),
      h("ul", {}, lg.map(function (x) { return h("li", {}, "«" + x.q + "» — پلهٔ " + fa(x.k + 1) + " · " + A.fdate(x.d)); }))));
    return box;
  }

  /* ---------- ادعاهای درونِ مسئله ⇐ پروندهٔ کارخانه (یک کلیک)، با سقفِ موتورِ قطعی کنارش ---------- */
  var CD = {};
  /* تور ۱ ِ پولیا (s20/s26): ادعایی که دوست داری درست باشد و به آن مطمئنی (≥ ۸۰٪) ⇒ «اثبات یا رد کن» + قوی‌ترین شاهدِ خلاف، پیش از پرونده */
  function claimsCard(r, pg, s) {
    var pid = r.p.id, L = live(s), d = CD[pid] = CD[pid] || { t: "", want: "", conf: "", contra: "" };
    var box = h("section", own({ class: "card soft lp-claims" }), h("h4", {}, "ادعاهایی که حلت به آن‌ها تکیه دارد"),
      h("p", { class: "small" }, "«فکر می‌کنم … درست است» — هر ادعایی که طرح یا تصمیمت بر آن بنا شده. با یک کلیک یک پروندهٔ سنجش در کارخانه می‌گیرد؛ درجه‌اش را موتورِ قطعیِ کارخانه از کاربرگ‌ها می‌دهد (پروندهٔ نیمه‌کاره ⇒ «شک»، ½) — هوش مصنوعی داوری نمی‌کند."));
    L.claims.forEach(function (c) {
      var g = A.IDEA && A.IDEA.assumptionGrade ? A.IDEA.assumptionGrade({ caseId: c.caseId, claim: c.claim }, null) : null;
      box.appendChild(h("div", { class: "row between wrap lp-claim", "data-case": c.caseId }, h("span", {}, (c.pod ? "اثبات یا رد کن: " : "") + "«" + c.t + "»" + (c.contra ? " — شاهدِ خلاف: «" + clip(c.contra, 80) + "»" : "")),
        h("span", { class: "small lp-grade" }, g ? g.fa : "—"),
        h("button", { class: "btn ghost sm", type: "button", onclick: function () { A.go("e_case", c.caseId); } }, "🏭 پرونده")));
    });
    box.appendChild(field("lpClaim", "ادعای تازه: فکر می‌کنم … درست است", d.t, function (v) { d.t = v; }, 0));
    box.appendChild(h("div", { class: "row gap wrap" }, selF("lpClaimWant", "دوست داری این ادعا درست باشد؟", GWANT, d.want, function (v) { d.want = v; A.render(); }),
      selF("lpClaimConf", "چقدر به آن مطمئنی؟", ["50", "60", "70", "80", "90", "100"].map(function (x) { return [x, fa(x) + "٪"]; }), d.conf, function (v) { d.conf = v; A.render(); })));
    /* دورِ ۲ (R5، s22): ادعای «۱۰۰٪» — خواسته یا ناخواسته — هم «اثبات یا رد کن» است: یقین فقط از برهان می‌آید */
    var podC = (d.want === "yes" && +d.conf > 50) || d.conf === "100";
    if (podC) box.appendChild(h("div", { class: "card soft col gap lp-claimpod" }, prov("want"),
      h("p", { class: "small" }, d.conf === "100" && d.want !== "yes" ? "ادعای «صددرصد» هنوز ادعاست تا ثابت یا رد شود — «اثبات یا رد کن»: پیش از پرونده، قوی‌ترین شاهدِ خلافش را بنویس و همان را اول بیازما." : "ادعایی که دوستش داری و به آن مطمئنی، «اثبات یا رد کن» می‌شود: پیش از پرونده، قوی‌ترین شاهدِ خلافش را بنویس — همان را اول بیازما."),
      field("lpClaimContra", "قوی‌ترین شاهدِ خلاف: چه چیزی، اگر درست باشد، این ادعا را رد می‌کند؟", d.contra, function (v) { d.contra = v; }, 0)));
    box.appendChild(h("button", { class: "btn ghost sm lp-claimgo", type: "button", onclick: function () {
      var t = txt(d.t); if (t.length < 5) { A.toast("ادعا را بنویس.", "bad"); return; }
      if (podC && toks(d.contra).length < 2) { A.toast("«اثبات یا رد کن»: اول قوی‌ترین شاهدِ خلافش را بنویس.", "bad"); return; }
      if (!A.newCase) { A.toast("کارخانه در این نسخه بار نشده.", "bad"); return; }
      var cs = A.newCase({ title: clip((podC ? "اثبات یا رد کن: " : "") + t, 70), input: podC ? "اثبات یا رد کن: " + t + "\nقوی‌ترین شاهدِ خلاف: " + txt(d.contra) : t, src: { type: "lprob", id: pid } });
      var cl = { t: t, caseId: cs.id, at: nowISO() }; if (d.want) cl.want = d.want; if (d.conf) cl.conf = +d.conf; if (podC) { cl.pod = true; cl.contra = txt(d.contra); }
      L.claims.push(cl); delete CD[pid]; S.put(pg);
      A.go("e_case", cs.id);
    } }, "🏭 در کارخانه بسنج"));
    return box;
  }

  /* ---------- اجرا روی واقعیت: گامِ واقعی، پیش‌بینی پیش از انجام، نتیجه در موعد ---------- */
  var SD = {};
  var CONF = ["50", "60", "70", "80", "90", "95"];
  /* B089: داده‌ای که در طرح گفتی «نمی‌دانم کجا به کار می‌آید» و هنوز به کار نرفته — در گامِ بعد و در بازنگری با نامش برمی‌گردد */
  function unknownData(s, pg) { var L = live(s), un = (L.plan && L.plan.unused) || {}, used = usedMap(s, pg); return dataOf(s).filter(function (x) { return un[x.id] && un[x.id].ans === "unknown" && !used[x.id]; }); }
  var WANT = [["more", "بیشتر می‌خواهم"], ["same", "همان‌قدر"], ["less", "کمتر"], ["changed", "عوض شد — حالا چیزِ دیگری می‌خواهم"]];
  /* تور ۱ ِ پولیا: (۱) مسئلهٔ کامل‌بیان‌شده ⇒ هر گام «روشن می‌بینی که درست است؟ می‌توانی ثابت کنی؟» (TQ.exec)، بی پیش‌بینیِ رویداد و موعد —
     مگر خودت بخواهی با واقعیت یا محاسبهٔ بیرونی هم بسنجی؛ (۲) گامی که از طرحِ ثبت‌شده نمی‌آید ⇒ «طرح را عوض کردی؟ چرا؟» (ثبت در L.switches)؛
     (۳) نخستین گامِ واقعی با آخرین حلقهٔ شاخهٔ برگزیدهٔ «از آخر به عقب» سنجیده می‌شود؛ (۴) گامِ زمان‌دار ⇒ HOST.remind با ساعتِ خودت. */
  var SWITCH = [["same", "نه — همین گام بخشی از همان طرح است"], ["plan2", "به طرحِ دومم رفتم"], ["new", "بله — طرح را عوض کردم"]];
  var BKM = [["yes", "بله — همین گام همان حلقه را اجرا می‌کند"], ["no", "نه — از جای دیگری شروع می‌کنم"]];
  /* «این گام از طرح می‌آید؟» (دورِ ۲، R4): با گام‌های اعلام‌شدهٔ طرح سنجیده می‌شود — هر پاره‌ی «نخست … سپس …»، طرحِ دوم، چرخشِ اعلام‌شده و شاخهٔ
     برگزیدهٔ کار به عقب جدا؛ برچسب: "p1" (طرحِ اصلی) | "p2" (فقط طرحِ دوم ⇒ «به طرحِ دوم رفتی؟») | "rot" (چرخشِ اعلام‌شده) | "back" | "ind" (گامِ پایه/استقرا
     در طرحی که استقرا را اعلام کرده) | "" (از طرح نمی‌آید) | "short" (گام کوتاه‌تر از آن است که سنجیده شود). */
  var IND_STEP = /پایه|گام\s*(?:ِ\s*)?استقرا|فرض\s*(?:ِ\s*)?استقرا|[nk]\s*\+\s*1|n\s*=\s*k|برای\s*n\s*=|حالت\s*(?:ِ\s*)?پایه/;
  function planPieces(t) { return String(t || "").split(/\n|؛|،?\s(?:سپس|بعد|بعدش|آنگاه|آن‌گاه|و\s*بعد|و\s*سپس)\s|[.]\s/).map(txt).filter(Boolean); }
  /* A8 (دورِ ۳): هر دو سو —
     • طرحِ استقرایی بی واژهٔ «استقرا» هم استقرایی است: «برای n=1 وارسی … فرض می‌کنم برای n … برای n+1»، یا حرکتِ «نزول یا استقراء» (s25)؛
     • گامِ وارسی یا دادهٔ تازه («درستیِ گامِ پیش را دوباره وارسی کردم»، «اندازه گرفتم») بخشی از هر طرح است، نه عوض کردنِ آن (s36) ⇒ "check"؛
     • هم‌واژگی با پاره‌ای از طرح که گام همان واژه را نفی می‌کند («کیش نیست» در برابرِ «با وزیر کیش می‌دهم»، s21) پیروی نیست. */
  var CHECK_STEP = /وارسی|بررسی|چک\s*(?:کرد|می|کن)|امتحان\s*کرد|آزمود|دوباره\s*(?:حساب|شمرد)|داده\s*(?:ی|ای)?\s*(?:تازه|جدید)|اطلاعات\s*(?:تازه|جدید)|اندازه\s*گرفت|پرسیدم|فهمیدم\s*که|جای?\s*گذاری|جایگذاری|جا\s*گذاشتم|(?:در|تو|توی)\s*شرط\s*(?:اصلی\s*)?(?:گذاشتم|قرار\s*دادم)|گذاشتم\s*(?:در|تو|توی)\s*شرط/;   // E8 (s36): جای‌گذاری در شرط وارسی است
  var NEG_AFTER = /^(?:نیست|نیستند|نبود|نشد|نمی|نه|ندارد|ندارند|نداد|نمی\s*دهد|نمیده|نمیدهد)$/;
  function negatedIn(text, w) {
    var ws = norm(text).split(/[^0-9a-zء-یپچژکگ]+/).filter(Boolean);
    for (var i = 0; i < ws.length; i++) { var t = stem(BROKEN[ws[i]] || ws[i]); if (!(t === w || (w.length >= 4 && t.length >= 4 && (t.indexOf(w) === 0 || w.indexOf(t) === 0)))) continue;
      if (((ws[i + 1] && NEG_AFTER.test(ws[i + 1])) || (ws[i + 2] && NEG_AFTER.test(ws[i + 2]) && !/^(?:و|یا|ولی)$/.test(ws[i + 1])))) return true; }   // «بی/بدونِ X» صفت است، نه نفیِ گزاره («یک ماه بی کلاس» همان طرح است)
    return false;
  }
  function indPlan(L) { var t = norm([L.plan.t, L.plan.t2].join(" ")); return /استقرا/.test(t) || IND_RE.test(t) || /n\s*\+\s*1|k\s*\+\s*1/.test(t) || L.moves.some(function (m) { return m.mv === "mv_descent"; }); }
  function stepFollowsTag(L, text) {
    var st = toksSim(text); if (!(L.plan && L.plan.at)) return "p1";
    var nm = norm(text);
    if (indPlan(L) && (IND_STEP.test(nm) || IND_RE.test(nm))) return "ind";
    if (CHECK_STEP.test(nm)) return "check";
    if (st.length < 2) return "short";
    if (!toksSim([L.plan.t, L.plan.t2, L.plan.rot].join(" ")).length) return "p1";
    /* E8 (دورِ ۴، s21): گامی که کنشِ اصلیِ طرح را نفی می‌کند («کیش نیست» برای طرحِ «با وزیر کیش می‌دهم») پیروِ طرح نیست، هرچند «وزیر/مات» مشترک باشد */
    /* F5 (دورِ ۵، s21): فقط نفیِ «کنش»ِ طرح (نخستین پارهٔ طرح که گام با آن هم‌واژه است) پیوند را می‌بُرد؛ نفیِ «پیامد»ی که در پاره‌ای دیرتر آمده
       («… مات نمی‌شود» برای «نخست با وزیر کیش می‌دهم سپس مات می‌کنم») گامی را که خودِ کنش را اجرا می‌کند بیرون نمی‌کند */
    if (negAction(L, text)) return "";
    var any = function (t) { var pt = toksSim(t), sh = st.filter(function (w) { return hit(w, pt); }); return pt.length && sh.length && !sh.some(function (w) { return negatedIn(text, w); }); };
    if (planPieces(L.plan.t).some(any) || any(L.plan.t)) return "p1";
    if (txt(L.plan.rot) && (planPieces(L.plan.rot).some(any) || any(L.plan.rot))) return "rot";
    var c = chosenChain(L); if (c && any((c.links || []).join(" "))) return "back";
    if (txt(L.plan.t2) && any(L.plan.t2)) return "p2";
    return "";
  }
  function negAction(L, text) {
    var st = toksSim(text), pcs = planPieces(L.plan.t).concat(planPieces(L.plan.t2), planPieces(L.plan.rot));
    for (var i = 0; i < pcs.length; i++) { var pt = toksSim(pcs[i]), sh = st.filter(function (w) { return hit(w, pt); }); if (!sh.length) continue;
      var ng = sh.filter(function (w) { return negatedIn(text, w); }); return ng.length ? ng[0] : ""; }
    return "";
  }
  A.liveStepNegAction = function (pid, text) { var pg = pgOf(pid), L = live(solOf(pg)); return L.plan && L.plan.at ? negAction(L, text) : ""; };
  function stepFollows(L, text) { var t = stepFollowsTag(L, text); return t !== "" && t !== "p2"; }
  A.liveStepFollows = function (pid, text) { var pg = pgOf(pid); return stepFollows(live(solOf(pg)), text); };
  A.liveStepFollowsTag = function (pid, text) { var pg = pgOf(pid); return stepFollowsTag(live(solOf(pg)), text); };
  /* استقرا و «n ≥ k» (دورِ ۲، R2، s24؛ B184 «کافی است بدانیم گزاره برای n = 1 درست است»): گامی که استقرا یا «برای هر n ≥ k» را به کار می‌برد، حالتِ پایه را جدا می‌خواهد */
  var IND_RE = /استقرا|[nk]\s*\+\s*1|برای\s*(?:هر|همهٔ?)\s*(?:عدد\s*)?(?:طبیعی\s*)?n|n\s*[≥>]=?\s*\d|n\s*>=\s*\d/;
  function needsBase(s, r, text) { var u = uOf(s) || {}; return IND_RE.test(norm([text].join(" "))) || (IND_RE.test(norm([r.p.statement, u.u].join(" "))) && /(?:^|\s)(?:پس|بنابراین)\s|برای\s*(?:هر|همه)/.test(norm(text))); }
  /* معادله‌ها در برابرِ مجهول‌ها (دورِ ۲، R3، s26): کد معادله‌های گام‌ها را می‌شمارد؛ شمارِ مجهول‌ها را کاربر می‌گوید */
  /* A9 (دورِ ۳، s12/s26/s36): فقط معادلهٔ واقعی شمرده می‌شود — تکه‌ای از نمادها و عددها (بی واژهٔ فارسی) که «=» دارد و دو سویش نماد/عدد است،
     دست‌کم یک سو نمادِ مجهول (حرفِ لاتین) دارد، و «x = ۳» (یک نماد برابرِ یک عدد) جواب است نه معادله. زنجیرهٔ ساده‌سازیِ «a = b + 1 = c» یک معادله است،
     نه چند تا؛ فاصله‌ها برای شناختنِ مرزِ جمله نگه داشته می‌شوند (پیش‌تر «پس30−x=y.باسه…» یک معادله شمرده می‌شد). */
  var EQ_CHUNK = /[A-Za-z0-9.,()+\-−–*/^×÷·√²³ⁿ'′_ =]+/g;
  /* F5 (دورِ ۵، s26): معادله‌ای که از جای‌گذاریِ معادله‌های پیشین درمی‌آید («x = 4.5y» پس از «2x = 9y») معادلهٔ تازه نیست — شمارش = رتبه.
     هر معادله f = چپ − راست است؛ گرادیانش در یک نقطهٔ ثابت (تفاضلِ مرکزی) سطری از ماتریس است و معادله فقط اگر رتبه را بالا ببرد مستقل شمرده می‌شود
     (برای معادله‌های خطی دقیق؛ معادله‌ای که تجزیه نشد، مثلِ پیش، مستقل شمرده می‌شود — رفتارِ پیشین). */
  function eqParse(src) {
    var t = String(src).replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/³/g, "^3").replace(/,/g, "."), i = 0, toks0 = [], m;
    var RE = /\s*(?:(\d+(?:\.\d+)?)|([a-z][0-9_′']*)|([-+*/^()]))/gi;
    while (i < t.length) { RE.lastIndex = i; m = RE.exec(t); if (!m || m.index !== i) { if (/^\s+$/.test(t.slice(i))) break; return null; } i = RE.lastIndex; toks0.push(m[1] != null ? { n: +m[1] } : m[2] != null ? { v: m[2].toLowerCase() } : { o: m[3] }); }
    var tk = []; toks0.forEach(function (x, j) { var p = tk[tk.length - 1]; if (p && (p.n != null || p.v || p.o === ")") && (x.n != null || x.v || x.o === "(")) tk.push({ o: "*" }); tk.push(x); });   // ضربِ ضمنی: 4.5y، 40(y/5)
    var k = 0;
    function prim() { var x = tk[k++]; if (!x) throw 0; if (x.n != null) return function () { return x.n; }; if (x.v) return function (e) { return e[x.v] || 0; };
      if (x.o === "(") { var a = add(); if (!tk[k] || tk[k].o !== ")") throw 0; k++; return a; } if (x.o === "-") { var b = pw(); return function (e) { return -b(e); }; } if (x.o === "+") return pw(); throw 0; }
    function pw() { var a = prim(); if (tk[k] && tk[k].o === "^") { k++; var b = pw(); return function (e) { return Math.pow(a(e), b(e)); }; } return a; }
    function mul() { var a = pw(); while (tk[k] && (tk[k].o === "*" || tk[k].o === "/")) { var op = tk[k++].o, b = pw(), a0 = a; a = op === "*" ? (function (p, q) { return function (e) { return p(e) * q(e); }; })(a0, b) : (function (p, q) { return function (e) { return p(e) / q(e); }; })(a0, b); } return a; }
    function add() { var a = mul(); while (tk[k] && (tk[k].o === "+" || tk[k].o === "-")) { var op = tk[k++].o, b = mul(), a0 = a; a = op === "+" ? (function (p, q) { return function (e) { return p(e) + q(e); }; })(a0, b) : (function (p, q) { return function (e) { return p(e) - q(e); }; })(a0, b); } return a; }
    try { var f = add(); if (k !== tk.length) return null; return { f: f, vars: tk.filter(function (x) { return x.v; }).map(function (x) { return x.v; }) }; } catch (e) { return null; }
  }
  function eqRankFilter(list) {
    var rows = [], indep = [], derived = [], P = {};
    list.forEach(function (c) {
      var sd = c.split("="), a = eqParse(sd[0]), b = eqParse(sd[1]);
      if (!a || !b) { indep.push(c); return; }
      var vs = a.vars.concat(b.vars).filter(function (v, j, A0) { return A0.indexOf(v) === j; });
      vs.forEach(function (v) { if (P[v] == null) P[v] = 1.3 + 0.37 * Object.keys(P).length; });
      var f = function (e) { return a.f(e) - b.f(e); }, g = {}, ok = true;
      vs.forEach(function (v) { var h0 = 1e-4, e1 = Object.assign({}, P), e2 = Object.assign({}, P); e1[v] += h0; e2[v] -= h0; var dv = (f(e1) - f(e2)) / (2 * h0); if (!isFinite(dv)) ok = false; g[v] = dv; });
      if (!ok) { indep.push(c); return; }
      /* حذفِ گاوسی روی سطرهای پیشین (هر سطر ستونِ لولا دارد) */
      var r0 = Object.assign({}, g); rows.forEach(function (R) { var c0 = r0[R.piv] || 0; if (c0) Object.keys(R.g).forEach(function (v) { r0[v] = (r0[v] || 0) - c0 * R.g[v]; }); });
      var mx = 0, piv = null, sc = 0; Object.keys(g).forEach(function (v) { sc = Math.max(sc, Math.abs(g[v])); }); Object.keys(r0).forEach(function (v) { if (Math.abs(r0[v]) > mx) { mx = Math.abs(r0[v]); piv = v; } });
      if (!piv || mx <= 1e-6 * Math.max(1, sc)) { derived.push(c); return; }
      var pv = r0[piv]; Object.keys(r0).forEach(function (v) { r0[v] /= pv; });
      rows.forEach(function (R) { var c1 = R.g[piv] || 0; if (c1) Object.keys(r0).forEach(function (v) { R.g[v] = (R.g[v] || 0) - c1 * r0[v]; }); });
      rows.push({ piv: piv, g: r0 }); indep.push(c);
    });
    return { indep: indep, derived: derived };
  }
  function eqsOf(s) { return eqRankFilter(eqsRaw(s)).indep; }
  function eqsRaw(s) {
    var o = [];
    live(s).steps.forEach(function (st) { [st.text, st.proof].forEach(function (t) {
      var x = norm(t).replace(/٫/g, ".");
      (x.match(EQ_CHUNK) || []).forEach(function (c0) {
        var c = c0.replace(/^[\s.,]+|[\s.,]+$/g, ""); if (c.indexOf("=") < 0 || /==|=>|<=|>=/.test(c)) return;
        var sides = c.split("=").map(function (y) { return y.trim(); }); if (sides.length < 2 || sides.some(function (y) { return !/[a-z0-9]/i.test(y); })) return;
        if (!sides.some(function (y) { return /[a-z]/i.test(y); })) return;   // فقط حساب (۲ + ۲ = ۴) معادله‌ای در مجهول نیست
        if (sides.length === 2 && sides.some(function (y) { return /^[a-z][0-9_′']*$/i.test(y); }) && sides.some(function (y) { return /^[\-−]?[0-9.]+$/.test(y); })) return;   // جواب: x = 3
        var k = c.replace(/\s+/g, ""); if (o.indexOf(k) < 0) o.push(k);
      });
    }); });
    return o;
  }
  A.liveEquations = function (pid) { var pg = pgOf(pid); return eqsOf(solOf(pg)); };
  A.liveEquationsDerived = function (pid) { var pg = pgOf(pid); return eqRankFilter(eqsRaw(solOf(pg))).derived; };
  function stepForm(r, pg, s) {
    var pid = r.p.id, L = live(s), nat = natOf(s, r), obj = nat === "objective";
    var d = SD[pid] = SD[pid] || { text: "", clear: "", unclear: "", prem: "", proof: "", base: "", real: false, pred: "", conf: "", when: "", far: false, data: [], cparts: [], unk: {}, sw: "", swWhy: "", bkm: "", bkmWhy: "" };
    var u = uOf(s) || {}, unk = unknownData(s, pg), TQ = (A.ASSIST && A.ASSIST.tutorQuestions) || {}, EQ = (TQ.exec && TQ.exec.qs) || ["روشن می‌بینی که این گام درست است؟", "می‌توانی ثابت کنی که درست است؟"];
    var withReal = !obj || d.real;
    var box = h("section", own({ class: "card lp-stepf", "data-nat": nat }), h("h4", {}, obj ? "گامِ بعدِ حل" : "گامِ واقعیِ بعد"),
      h("p", { class: "small" }, obj ? "این مسئله پاسخِ عینی دارد: داورِ هر گام برهان است، نه پیش‌بینیِ رویداد. هر گام را وارسی کن — دیدنِ درستیِ گام با ثابت کردنش فرق دارد؛ اگر فقط می‌بینی‌اش، شهودی ثبتش کن تا بعد ثابتش کنی." :
        "اجرا یعنی هر گام را وارسی کنی، نه فقط بنویسی؛ و پیش از انجام بدانی تقریباً به چه می‌رسی. پیش‌بینی‌ات با احتمال در «🎯 دفترِ پیش‌بینی» می‌نشیند و در موعد، خودت می‌گویی چه شد — کالیبراسیونِ پیش‌بینی‌هایت در «🧠 کارنامهٔ ذهن» از همین‌ها ساخته می‌شود."),
      prov(obj ? "cobj" : "c"),
      (A.MATH ? A.MATH.attach : Object)(field("lpStep", obj ? "گامِ بعد — یک گامِ استدلال، محاسبه یا ساخت (دقیق)" : "گامِ بعد — یک کارِ مشخص در دنیای واقعی (چه چیزی، با چه کسی یا با چه ابزاری)", d.text, function (v) { d.text = v; }, 2)),
      selF("lpClear", obj ? EQ[0] : lifePod(r, s) ? "روشن می‌بینی که این گام درست است — به آزمودنِ فرضیه نزدیکت می‌کند؟" : "روشن می‌بینی که این گام درست است — به مجهول نزدیکت می‌کند؟", ["بله", "مطمئن نیستم", "نه"], d.clear, function (v) { if (v === "نه") d.was = { text: txt(d.text), at: nowISO() }; d.clear = v; A.render(); }));
    /* A130 (سنجیده، نه تیک): «نه» گام را می‌بندد. یا بنویس کدام بخش روشن نیست، یا گام را کوچک‌تر بازنویسی کن — و بعد «روشن می‌بینی؟» را دوباره
       پاسخ بده. گامِ پیشین و تازه کنارِ هم ثبت می‌شوند */
    if (d.was) box.appendChild(h("div", { class: "col gap lp-unclear" }, h("p", { class: "small warnline" }, "گفتی روشن نمی‌بینی‌اش: «" + clip(d.was.text, 120) + "». بنویس دقیقاً کدام بخش روشن نیست، یا گام را بالا کوچک‌تر بازنویسی کن؛ بعد «روشن می‌بینی؟» را دوباره پاسخ بده."),
      field("lpUnclear", "کدام بخشِ این گام روشن نیست؟", d.unclear, function (v) { d.unclear = v; }, 2)));
    if (obj) box.appendChild(field("lpProof", EQ[1] + " — کدام داده، تعریف، قضیه یا گامِ پیشین آن را لازم می‌آورد؟", d.proof, function (v) { d.proof = v; }, 2));
    if (obj && (d.showBase || txt(d.base))) box.appendChild(h("div", { class: "card soft col gap lp-base" }, h("p", { class: "small warnline" }, "این گام استقرا یا «برای هر n ≥ …» را به کار می‌برد: گامِ استقرا بی حالتِ پایه هیچ چیز را ثابت نمی‌کند (B184). کوچک‌ترین n ای که حکم از آن آغاز می‌شود را جدا وارسی کن."),
      field("lpBase", "حالتِ پایه: برای کوچک‌ترین n (مثلاً n = ۱ یا همان k ِ «n ≥ k») چه دیدی و چطور وارسی‌اش کردی؟", d.base, function (v) { d.base = v; }, 0)));
    else box.appendChild(field("lpPrem", "به کدام داده یا دلیل تکیه دارد؟", d.prem, function (v) { d.prem = v; }, 0));
    unk.forEach(function (x) { box.appendChild(selF("lpSU_" + x.id, "در طرح گفتی نمی‌دانی «" + clip(x.t, 80) + "» کجا به کار می‌آید — در این گام به کار می‌آید؟", [["use", "بله — همین گام به کارش می‌برد"], ["notyet", "هنوز نه"]], d.unk[x.id] || "", function (v) { d.unk[x.id] = v; var i = d.data.indexOf(x.id); if (v === "use" && i < 0) d.data.push(x.id); if (v !== "use" && i >= 0) d.data.splice(i, 1); })); });
    /* نخستین گامِ واقعی ⇐ آخرین حلقهٔ شاخهٔ برگزیده */
    var ll = !L.steps.length ? lastLink(L) : "";
    if (ll) {
      box.appendChild(h("div", { class: "card soft col gap lp-bkmatch" }, h("p", { class: "small" }, "در «از آخر به عقب» آخرین حلقهٔ شاخهٔ برگزیده‌ات این بود: «" + clip(ll, 120) + "» — اجرا همان زنجیره است وارونه، پس نخستین گام باید همان باشد."),
        selF("lpBkMatch", "این نخستین گام همان آخرین حلقه است؟", BKM, d.bkm, function (v) { d.bkm = v; A.render(); }),
        d.bkm === "no" ? field("lpBkMatchW", "چرا از جای دیگری شروع می‌کنی؟", d.bkmWhy, function (v) { d.bkmWhy = v; }, 0) : null));
    }
    if (obj) box.appendChild(h("label", { class: "row gap small", for: "lpReal" }, h("input", { type: "checkbox", id: "lpReal", checked: d.real ? true : null, onchange: function (e) { d.real = e.target.checked; A.render(); } }), "این گام را با واقعیت یا محاسبهٔ بیرونی هم می‌سنجم (پیش‌بینی و روز)"));
    /* A13 (s07؛ A150): پیش از آزمایشِ واقعی، حالتِ حدی — آنچه با فکر دیده می‌شود را با آزمایشِ گران نیازما */
    if (withReal && (nat === "practical" || dataOf(s).some(function (x) { return /[0-9]/.test(norm(x.t)); }))) box.appendChild(h("p", { class: "small muted lp-stlim" }, "پیش از آزمایش: حالتِ حدی (یک اندازه صفر، خیلی بزرگ، یا دو داده برابر) چه پیش‌بینی می‌کند؟ اگر حالتِ حدی پاسخ را از پیش می‌گوید، آزمایش را برای جایی نگه دار که فکر به آن نمی‌رسد."));
    if (withReal) {
      box.appendChild(field("lpPred", "پیش از انجام: فکر می‌کنی چه می‌شود؟", d.pred, function (v) { d.pred = v; }, 2, "یک نتیجهٔ مشخص که بعداً بشود گفت شد یا نشد"));
      box.appendChild(selF("lpConf", "چقدر مطمئنی که همین می‌شود؟", CONF.map(function (x) { return [x, fa(x) + "٪"]; }), d.conf, function (v) { d.conf = v; }));
      box.appendChild(field("lpWhen", "کی انجامش می‌دهی؟ (روز، و اگر خواستی ساعت — همان روز نتیجه را می‌پرسم و پیش از آن ساعت یادآوری می‌کنم)", d.when, function (v) { d.when = v; }, 0, "مثلاً «پنجشنبه»، «فردا ۸ صبح»، «دهم آذر»، «آخرِ هفته»"));
      if (u.deadline) box.appendChild(h("p", { class: "small muted lp-deadnote" }, "مهلتِ خودِ مسئله: " + A.fdate(u.deadline)));
    }
    var tk = dataTicks(s, "lpSD_", d.data); if (tk) box.appendChild(tk);
    var ctk = condTicks(s, "lpSC_", d.cparts, typeOf(r, s) === "find" ? "این گام (یا معادله) کدام بخشِ شرط را به کار می‌برد؟" : "این گام کدام بخشِ حکم را پیش می‌برد؟"); if (ctk) box.appendChild(ctk);
    /* F7 (دورِ ۵، s35): گامی که از «چرخشِ اعلام‌شده» می‌آید هم باید به مجهول برسد — چرخش مجوزِ گم کردنِ هدف نیست */
    if (d.showGoal) box.appendChild(field("lpGoalW", "🎯 هدف را گم نکن — " + goalWord(r, s) + ": «" + clip((uOf(s) || {}).u, 100) + "». این گام (از چرخشِ اعلام‌شده) چطور به آن نزدیکت می‌کند؟", d.goalW || "", function (v) { d.goalW = v; }, 0));
    /* گامی که از طرح نمی‌آید ⇒ «طرح را عوض کردی؟»؛ گامی که فقط از طرحِ دوم می‌آید ⇒ «به طرحِ دومت رفتی؟» */
    if (L.plan && L.plan.at && (d.showSw || d.sw)) {
      var sw = h("div", { class: "card soft col gap lp-switch", "data-tag": d.swTag || "" }, h("p", { class: "small warnline" }, d.swTag === "p2" ? "این گام از طرحِ دومت («" + clip(L.plan.t2, 100) + "») می‌آید، نه از طرحِ اصلی — به طرحِ دوم رفتی؟" : "این گام از طرحِ ثبت‌شده‌ات («" + clip(L.plan.t, 100) + "») نمی‌آید — " + (negAction(L, d.text) ? "گامت کنشِ طرح («" + negAction(L, d.text) + "») را نفی می‌کند." : "کد واژهٔ مشترکی میانِ این گام و گام‌های طرح، طرحِ دوم، چرخشِ اعلام‌شده یا کار به عقب نیافت.")),
        selF("lpSwitch", "طرح را عوض کردی؟", SWITCH, d.sw, function (v) { d.sw = v; A.render(); }),
        d.sw && d.sw !== "same" ? field("lpSwitchW", "چرا؟ (طرحِ پیشین چه شد؟)", d.swWhy, function (v) { d.swWhy = v; }, 0) : null);
      if ((L.switches || []).filter(function (x) { return x.to !== "same"; }).length) sw.appendChild(prov("switch"));
      box.appendChild(sw);
    }
    var farBox = h("div", {}), out = h("div", { class: "small", "aria-live": "polite" });
    box.appendChild(farBox);
    box.appendChild(h("button", { class: "btn lp-stepsave", type: "button", onclick: function () {
      var why = [], st = txt(d.text), W = withReal && txt(d.when) ? A.willWhen(d.when) : null;
      if (!st) why.push("گامِ بعد را بنویس");
      else if (!obj && A.willConcrete && !A.willConcrete(st)) why.push("«" + st + "» گام نیست، آرزوست — یک کارِ مشخص بنویس");
      else if (obj && toks(st).length < 2) why.push("گام را دقیق‌تر بنویس");
      if (!d.clear) why.push("«روشن می‌بینی؟» را انتخاب کن");
      else if (d.clear === "نه") why.push("روشن نمی‌بینی‌اش: بنویس کدام بخش روشن نیست یا گام را کوچک‌تر بازنویسی کن، و «روشن می‌بینی؟» را دوباره پاسخ بده");
      else if (d.was && toks(d.unclear).length < 2 && !(txt(d.text) !== d.was.text && txt(d.text).length <= d.was.text.length)) why.push("پیش‌تر گفتی روشن نمی‌بینی‌اش: یا بنویس کدام بخش روشن نبود، یا گام را کوچک‌تر بازنویسی کن");
      if (obj && d.clear === "بله" && toks(d.proof).length < 2) why.push("«می‌توانی ثابت کنی؟» — بنویس کدام مقدمه این گام را لازم می‌آورد (اگر فقط می‌بینی‌اش، «مطمئن نیستم» را بزن تا شهودی ثبت شود)");
      unk.forEach(function (x) { if (!d.unk[x.id]) why.push("بگو «" + clip(x.t, 40) + "» در این گام به کار می‌آید یا نه"); });
      if (ll && !d.bkm) why.push("بگو این نخستین گام همان آخرین حلقهٔ «از آخر به عقب» است یا نه");
      else if (ll && d.bkm === "no" && toks(d.bkmWhy).length < 2) why.push("بگو چرا از جای دیگری شروع می‌کنی");
      if (st && L.plan && L.plan.at && !stepFollows(L, st)) {
        var tg = stepFollowsTag(L, st); if (d.swTag !== tg) { d.swTag = tg; if (tg === "p2" && !d.sw) d.sw = "plan2"; d.showSw = true; }
        if (!d.sw) { d.showSw = true; why.push("این گام از طرحت نمی‌آید — بگو طرح را عوض کردی یا نه"); }
        else if (d.sw !== "same" && toks(d.swWhy).length < 2) { d.showSw = true; why.push(d.sw === "plan2" ? "بگو چرا طرحِ اول کنار رفت (به طرحِ دوم رفتی)" : "بگو چرا طرح را عوض کردی"); }
      }
      /* G6 (دورِ ۶، s35): زیرِ چرخشِ اعلام‌شده گام با خودِ هدف (مجهول) سنجیده می‌شود، نه با برچسبِ «از کدام پارهٔ طرح» — گامی که با یک واژهٔ همگانی به
         پارهٔ نخست چسبیده («جمع») ولی چیزِ تازه‌ای (جایزه) می‌آورد همان خطرِ گم کردنِ هدف را دارد (گامِ «طرحِ دوم/کار به عقب» پرسشِ خودش را دارد) */
      var tgG = st && L.plan && L.plan.at ? stepFollowsTag(L, st) : "";
      /* H2 (دورِ ۷، s35): نخستین گامِ کار همان طرح است که با هدف سنجیده شد — خطرِ گم کردنِ هدف از وقتی است که چرخش راه افتاده (دست‌کم یک گامِ پیشین)؛
         هم‌پوشانیِ واژه با مجهول به‌تنهایی نشانهٔ دور شدن نیست */
      if (st && L.steps.length && L.plan && L.plan.at && txt(L.plan.rot) && (tgG === "rot" || tgG === "p1") && txt(u.u) && !mentions(st, u.u) && !stepToCause(s, st, d.data) && toks(d.goalW).length < 2) { d.showGoal = true; why.push("طرحت چرخشِ تکرارشونده دارد — بگو این گام چطور به " + goalWord(r, s) + " نزدیکت می‌کند (هدف را گم نکن)"); }
      if (obj && st && needsBase(s, r, st + " " + d.proof) && !L.steps.some(function (x) { return toks(x.base).length >= 2; }) && toks(d.base).length < 2) { d.showBase = true; why.push("حالتِ پایهٔ استقرا (کوچک‌ترین n) را جدا وارسی کن و بنویس"); }
      if (withReal) {
        if (txt(d.pred).length < 3) why.push("پیش‌بینی‌ات را بنویس");
        if (!d.conf) why.push("اطمینانت را انتخاب کن");
        if (!txt(d.when)) why.push("کِی؟ را بنویس");
        else if (!W) why.push("«" + d.when + "» زمان نیست — روزِ مشخص بنویس");
        else if (!W.date) why.push("روزش را هم بنویس (فقط ساعت آمده)");
        else if (W.past) why.push("«" + d.when + "» گذشته است");
        else if (u.deadline && W.date > u.deadline) why.push("«" + d.when + "» (" + A.fdate(W.date) + ") پس از مهلتِ خودِ مسئله (" + A.fdate(u.deadline) + ") است");
        else if (A.daysBetween(A.today(), W.date) > 365 && !d.far) {
          why.push("«" + d.when + "» بیش از یک سال بعد است (" + A.fdate(W.date) + ") — اگر واقعاً همین است، پایین تأیید کن");
          farBox.innerHTML = ""; farBox.appendChild(h("label", { class: "row gap small lp-farok", for: "lpFarOk" }, h("input", { type: "checkbox", id: "lpFarOk", onchange: function (e) { d.far = e.target.checked; } }), "بله، این گام واقعاً " + A.fdate(W.date) + " است"));
        }
      }
      out.innerHTML = "";
      if (why.length && (d.showSw || d.showGoal || d.showBase)) d.refD = A.today();   // R8 (I-live 2): روزِ آخرین ردِ صفحه — تازگیِ رد در پرسشِ نوبت
      if (why.length) { if ((d.showSw && !box.querySelector(".lp-switch")) || (d.showGoal && !box.querySelector("#lpGoalW")) || (d.showBase && !box.querySelector(".lp-base")) || (d.swTag && box.querySelector(".lp-switch") && box.querySelector(".lp-switch").getAttribute("data-tag") !== d.swTag)) { A.toast("هنوز نه: " + why.join("؛ "), "bad"); A.render(); return; } out.appendChild(h("p", { class: "bad lp-stepmiss" }, "هنوز نه: " + why.join("؛ ") + ".")); return; }
      var id = "ls" + (L.steps.length + 1), stp, usedBefore = usedMap(s, pg);
      if (withReal) {
        var due = W.date < A.today() ? A.today() : W.date;
        var fc = { id: A.uid("fc"), type: "fcast", q: clip(txt(d.pred), 200) + " — گامِ «" + clip(st, 60) + "» در «" + clip(r.p.title, 50) + "»", p: +d.conf, due: due, dim: "s_problem", live: { pid: pid, step: id } };
        S.put(fc);
        stp = { id: id, at: nowISO(), d: A.today(), text: st, clear: d.clear, prem: txt(d.prem), pred: txt(d.pred), conf: +d.conf, when: txt(d.when), due: due, data: d.data.slice(), fc: fc.id };
      } else {
        /* گامِ برهانی: بی رویداد و بی موعد — همان لحظه وارسی‌شده (یا شهودی) ثبت و بسته می‌شود */
        stp = { id: id, at: nowISO(), d: A.today(), text: st, clear: d.clear, proof: txt(d.proof), intuitive: d.clear === "مطمئن نیستم" || toks(d.proof).length < 2, data: d.data.slice(), due: A.today(), closed: true,
          out: { at: nowISO(), d: A.today(), done: "yes", what: "", match: "", prog: "", kind: "proof" } };
      }
      if (obj) stp.obj = true;
      if (d.cparts.length) stp.cparts = d.cparts.slice();
      if (toks(d.goalW).length >= 2) stp.goalWhy = txt(d.goalW);
      if (toks(d.base).length >= 2) stp.base = txt(d.base);
      if (d.was) stp.reclear = { before: d.was.text, unclear: txt(d.unclear), after: st, clear: d.clear, smaller: st !== d.was.text && st.length <= d.was.text.length };
      if (unk.length) stp.unknownAsk = JSON.parse(JSON.stringify(d.unk));
      if (ll) stp.backLink = { link: ll, match: d.bkm, why: txt(d.bkmWhy) };
      if (L.plan && L.plan.at && d.sw && !stepFollows(L, st)) {
        var swr = { at: nowISO(), d: A.today(), step: id, text: st, from: L.plan.t, to: d.sw, why: txt(d.swWhy), tag: stepFollowsTag(L, st) };
        (L.switches = L.switches || []).push(swr); stp.sw = d.sw;
        if (d.sw === "new") L.plan.switched = (L.plan.switched || 0) + 1;
      }
      L.steps.push(stp);
      /* برد: داده‌ای که تا این گام بی‌کار بود و حالا به کار رفت؛ گامی که ثابتش کردی */
      dataOf(s).forEach(function (x) { if (stp.data.indexOf(x.id) >= 0 && (!usedBefore[x.id] || usedBefore[x.id] === "aside")) win(L, "datum", x.t); });
      if (!withReal && !stp.intuitive) win(L, "proof", st);
      if (withReal) remindStep(r, stp);
      delete SD[pid]; S.put(pg); clearBad();
      clearBad(); A.toast(withReal ? "گام ثبت شد؛ " + (stp.due === A.today() ? "امروز" : A.fdate(stp.due)) + " در «امروز» می‌پرسد چه شد." : stp.intuitive ? "گام شهودی ثبت شد — بعداً ثابتش کن." : "گام با برهانش ثبت شد."); A.render();
    } }, withReal ? "ثبتِ گام و پیش‌بینی" : "ثبتِ گام (وارسی‌شده)"));
    box.appendChild(out);
    return box;
  }
  var OD = {};
  var MATCH = [["yes", "همان شد که پیش‌بینی کردم"], ["part", "تاحدی"], ["no", "پیش‌بینی‌ام درست درنیامد"]];
  var DONE = [["yes", "کامل انجامش دادم"], ["part", "تاحدی"], ["no", "نه"]];
  function lab(L0, k) { var x = L0.filter(function (y) { return y[0] === k; })[0]; return x ? x[1] : ""; }
  /* تور ۱ ِ پولیا (s21–s29): نتیجهٔ هر گام دربارهٔ حدسِ پیش از حل هم داوری می‌شود — «پیامدِ تازه‌ای را تأیید کرد / ردش کرد / ربطی نداشت»؛
     ردِ حدس ⇒ نوشتهٔ خودت «اگر آزمون حدس را رد کند، چه می‌کنی؟» دوباره جلوی چشمت و بازاندیشی (لازم). شمارِ تأییدها ⇐ سقفِ T_plausible (guessPanel). */
  var GREL = [["confirm", "پیامدی تازه از آن را تأیید کرد (پیامدی که حدس را با آن نساخته بودم)"], ["refute", "آن را رد کرد"], ["none", "ربطی به حدسم نداشت"]];
  /* پروندهٔ کارخانهٔ حدس (s.g[1].caseId، «اثبات یا رد کن: …») — سرانجامِ صفحه در خودِ پرونده: status «closed» و liveResult (کلیدهای cs.outcome
     شمارهٔ ادعاهای ایستگاهِ تصدیق‌اند، پس این‌جا نوشته نمی‌شود) */
  function closeGuessCase(g, v, why) {
    var cs = g && g.caseId ? S.get(g.caseId) : null; if (!cs || cs.status === "closed") return false;
    cs.status = "closed"; cs.closedAt = nowISO(); cs.liveResult = { v: v, why: clip(why, 200), at: cs.closedAt, d: A.today() }; S.put(cs);
    if (cs.src && cs.src.type === "lprob" && rec(cs.src.id)) { var pgC = pgOf(cs.src.id); (live(solOf(pgC)).claims || []).forEach(function (c) { if (c.caseId === cs.id) c.result = v; }); }
    return true;
  }
  A.liveCloseGuessCase = closeGuessCase;
  /* G5 (دورِ ۶، s01): «نتیجه» ِ مسئلهٔ بسته برای «مسئلهٔ حل‌شدهٔ مرتبط» — همان جوابی که به آن رسید (جوابِ بازه‌ای؛ آنچه آخرین گامِ واقعی نشان داد؛ گامِ آخرِ
     برهان)، نه جملهٔ «در یک نگاه» ِ بازنگری (که روش است، نه جواب) */
  A.liveResult = function (pid) {
    var r = rec(pid); if (!r) return ""; var s = solOf(pgOf(pid)), L = live(s), b = s.b && s.b[1];
    if (b && b.verdict === "range" && txt(b.rangeW)) return txt(b.rangeW);
    var last = L.steps.filter(function (x) { return x.closed && x.out && !x.out.auto; }).pop();
    if (last) return last.out.kind === "proof" ? txt(last.text) : txt(last.out.what) || txt(last.text);
    return txt(L.chat && L.chat.solution) || "";
  };
  function outcomeCard(r, pg, s, st) {
    var pid = r.p.id, fc = st.fc ? S.get(st.fc) : null, u = uOf(s) || {}, g = s.g && s.g[1], gAsk = !!(g && g.guess && !g.hit);
    var d = OD[st.id + pid] = OD[st.id + pid] || { done: "", what: "", match: fc && fc.outcome === "شد" ? "yes" : fc && fc.outcome === "نشد" ? "no" : "", prog: "", want: "", grel: "", reflect: "" };
    /* RN2a (دورِ ۱۹): نتیجه‌ای که در گفت‌وگو گفت همین‌جا از پیش پر است و برچسبِ «از گفت‌وگو» دارد — یک بار گفتن بس است؛ هر تغییرِ او جایش را می‌گیرد */
    var co = chatOut(st) ? st.out : null;
    if (co && d.chatAt !== co.at) { d.chatAt = co.at; d.done = co.done; d.what = co.what || ""; if (co.match) d.match = co.match; }
    var fromC = function (k) { return co && d[k] === (k === "what" ? co.what || "" : co[k]) ? " — از گفت‌وگو" : ""; };
    var box = h("section", own({ class: "card lp-out", "data-step": st.id }), h("h4", {}, "🔭 گامِ واقعی: انجامش دادی؟ چه شد؟"),
      /* دورِ ۳۴ (disp34، C28-22 pC3 s30 «— 2026-10-18 · پیش‌بینی‌ات …»): موعدِ گام به شکلِ فارسیِ صفحه، نه تاریخِ خامِ ISO — راهِ پیشین: Q31.DS34_TECH */
      h("p", { class: "small" }, "«", mx(st.text), "»" + (st.when ? " — " + ((A.Q31 || {}).DS34_TECH ? st.when : when34(st.when)) : "") + " · پیش‌بینی‌ات: «", mx(st.pred), "» (" + fa(st.conf) + "٪)"),
      co ? h("p", { class: "small good lp-ochat" }, "از گفت‌وگو: نتیجه‌ای که خودت گفتی («" + clip(co.msg || co.what, 160) + "») این‌جا ثبت شد. اگر درست است فقط بخش‌های خالی را بگو؛ اگر نه، اصلاحش کن.") : null,
      selF("lpODone", "انجامش دادی؟" + fromC("done"), DONE, d.done, function (v) { d.done = v; A.render(); }),
      field("lpOWhat", "چه شد؟ (واقعیت، نه تفسیر — حتی «هیچ»)" + fromC("what"), d.what, function (v) { d.what = v; }, 2));
    if (d.done && d.done !== "no") box.appendChild(selF("lpOMatch", "با پیش‌بینی‌ات می‌خواند؟ (داوریِ خودت)", MATCH, d.match, function (v) { d.match = v; }));
    box.appendChild(selF("lpOProg", "به حلِ مسئله نزدیک‌تر شدی؟", ["بله، روشن", "کمی", "نه"], d.prog, function (v) { d.prog = v; }));
    /* خواستن در ایست‌ها: با آنچه در آغاز نوشتی */
    if (u.why) box.appendChild(h("p", { class: "small muted lp-owhy" }, "در آغاز نوشتی چرا می‌خواهی حلش کنی: «" + u.why + "»"));
    box.appendChild(selF("lpOWant", "حالا، پس از این گام، چقدر می‌خواهی حلش کنی — نسبت به آغاز؟", WANT, d.want, function (v) { d.want = v; }));
    if (gAsk && d.done && d.done !== "no") {
      box.appendChild(selF("lpOGuess", "این نتیجه دربارهٔ حدسِ پیش از حلت («" + clip(g.guess, 60) + "») چه می‌گوید؟", GREL, d.grel, function (v) { d.grel = v; A.render(); }));
      if (d.grel === "refute") box.appendChild(h("div", { class: "card soft col gap lp-ifref" }, h("p", { class: "small warnline" }, "پیش از حل نوشتی اگر آزمون حدس را رد کند: «" + (g.ifRef || "— چیزی ننوشتی —") + "»" + (g.chal ? " · و آنچه گفتی ردش می‌کند: «" + g.chal + "»" : "") + "."),
        field("lpOReflect", "حالا که رد شد: همان کار را می‌کنی؟ چرا — و حدسِ اصلاح‌شده چیست؟", d.reflect, function (v) { d.reflect = v; }, 2),
        /* F7 (دورِ ۵، s22): «حدسِ تازه» فقط متن نماند — یک کلیک تا حدسِ تازهٔ همین مسئله شود (حدسِ ردشده در تاریخچه می‌ماند؛ شمارشِ پیامدها از نو) */
        selF("lpONewG", "حدسِ اصلاح‌شده را به‌عنوانِ حدسِ تازه ثبت کنم؟", [["no", "نه — فقط یادداشت"], ["yes", "بله — ثبت به‌عنوانِ حدس"]], d.newG || "", function (v) { d.newG = v; A.render(); }),
        d.newG === "yes" ? field("lpONewGT", "حدسِ تازه (یک جمله؛ با آزمونی که ردش کند)", d.newGT || "", function (v) { d.newGT = v; }, 0) : null,
        /* G5 (دورِ ۶، s01/s22): حدسِ تازه اطمینان و آزمونِ خودش را دارد — نه ارثِ حدسِ ردشده (۹۰٪ ِ آن حدس دربارهٔ این یکی چیزی نمی‌گوید) */
        d.newG === "yes" ? selF("lpONewGC", "چقدر به حدسِ تازه مطمئنی؟", ["50", "60", "70", "80", "90", "100"].map(function (x) { return [x, fa(x) + "٪"]; }), d.newGC || "", function (v) { d.newGC = v; }) : null,
        d.newG === "yes" ? field("lpONewGTest", "کدام آزمون می‌تواند حدسِ تازه را رد کند؟", d.newGTest || "", function (v) { d.newGTest = v; }, 0) : null,
        d.newG === "yes" ? field("lpONewGIf", "اگر آن آزمون ردش کرد، چه می‌کنی؟ (اختیاری)", d.newGIf || "", function (v) { d.newGIf = v; }, 0) : null));
    }
    box.appendChild(h("button", { class: "btn lp-outsave", type: "button", onclick: function () {
      var miss = []; if (!d.done) miss.push("«انجامش دادی؟»"); if (txt(d.what).length < 2) miss.push("«چه شد؟»"); if (d.done && d.done !== "no" && !d.match) miss.push("«با پیش‌بینی‌ات می‌خواند؟»"); if (!d.prog) miss.push("«نزدیک‌تر شدی؟»"); if (!d.want) miss.push("«چقدر می‌خواهی؟»");
      if (gAsk && d.done && d.done !== "no" && !d.grel) miss.push("«دربارهٔ حدست چه می‌گوید؟»");
      if (d.grel === "refute" && toks(d.reflect).length < 3) miss.push("«حالا که حدس رد شد، چه می‌کنی؟»");
      if (d.grel === "refute" && d.newG === "yes" && toks(d.newGT).length < 2) miss.push("«حدسِ تازه»");
      if (d.grel === "refute" && d.newG === "yes" && !d.newGC) miss.push("«چقدر به حدسِ تازه مطمئنی؟»");
      if (d.grel === "refute" && d.newG === "yes" && toks(d.newGTest).length < 2) miss.push("«کدام آزمون حدسِ تازه را رد می‌کند؟»");
      if (miss.length) { A.toast("اول این‌ها: " + miss.join("، "), "bad"); return; }
      var co0 = chatOut(st) ? st.out : null;
      st.out = { at: nowISO(), d: A.today(), done: d.done, what: txt(d.what), match: d.done === "no" ? "" : d.match, prog: d.prog, want: d.want }; st.closed = true;
      /* RN2a: یک رکورد — اگر همان گزارشِ گفت‌وگو را تأیید کرد «از گفت‌وگو» می‌ماند؛ اگر اصلاحش کرد، نوشتهٔ خودش است و گزارشِ گفت‌وگو فقط پیشینه */
      if (co0) { if (co0.done === d.done && txt(co0.what) === txt(d.what)) { st.out.from = "chat"; st.out.confirmed = true; } else { st.out.from = "page"; st.out.chatPrev = { done: co0.done, what: co0.what, at: co0.at }; } if (co0.msg) st.out.msg = co0.msg; if (co0.mid) { st.out.mid = co0.mid; st.out.sess = co0.sess || ""; } }
      if (gAsk && d.grel && d.done !== "no") { st.out.guess = { rel: d.grel, g: g.guess }; if (d.grel === "refute") { st.out.guess.reflect = txt(d.reflect); st.out.guess.ifRef = g.ifRef || ""; } }
      if (gAsk && d.grel === "refute" && d.newG === "yes" && txt(d.newGT)) { var Lg0 = live(s); (Lg0.guessHist = Lg0.guessHist || []).push(Object.assign({}, g, { refutedAt: st.out.at, by: st.id }));
        s.g[1] = { guess: txt(d.newGT), conf: +d.newGC || null, test: txt(d.newGTest), testRes: "", ifRef: txt(d.newGIf), before: false, seen: false, at: st.out.at, since: st.out.at, prev: g.guess, from: "live:refute" }; }
      /* G6 (دورِ ۶، s11): ردِ حدس در صفحه ⇒ پروندهٔ کارخانهٔ همان حدس با سرانجامش بسته می‌شود (پیش‌تر «باز» با سرانجامِ خالی می‌ماند) */
      if (gAsk && d.grel === "refute" && d.done !== "no") closeGuessCase(g, "نادرست", "گامِ «" + clip(st.text, 60) + "»: " + txt(d.what));
      if (fc) { fc.outcome = d.done === "no" ? "انجام نشد" : d.match === "yes" ? "شد" : d.match === "no" ? "نشد" : "تاحدی"; fc.outcomeAt = nowISO(); S.put(fc); }
      unremindStep(r, st);
      var L1 = live(s);
      if (d.done !== "no" && d.match === "yes") win(L1, "pred", st.pred);
      if (d.prog === "بله، روشن") win(L1, "goal", st.text);
      delete OD[st.id + pid]; S.put(pg); clearBad(); A.render();
    } }, "ثبتِ نتیجه"));
    return box;
  }
  /* گامِ بازی که با «حل شد» یا «کنار گذاشتن» بسته می‌شود: پیش‌بینی‌اش هرگز آزموده نشد ⇒ «انجام نشد» (بیرون از کالیبراسیون و بی‌موعد در دفتر) */
  /* دورِ ۱۸ (RM1d/INF6، DECISIONS_R18؛ C·W3 s23): «✅ حل شد» دیگر گامِ باز را خودکار «انجام نشد» (done:"no", auto:"solved") ثبت نمی‌کند — حدس بود و
     کارنامهٔ ذهن را دروغ می‌کرد (کیکی که پخت «انجام نشد» شد). حالا: (۱) گزارشِ گفت‌وگو (A.liveStepReport — مدل گزارش می‌دهد، صفحه می‌سنجد: پیامِ کاربرِ
     همین مسئله که نشانش داده شد واقعاً هست) بی پرسش ثبت می‌شود (from:"chat")؛ (۲) گامِ بازِ دیگر در کارتِ «پیش از حل شد» پرسیده می‌شود (انجام دادم / تاحدی /
     نه / نمی‌دانم). بستن با «کنار گذاشتن» همان رفتارِ پیشین را دارد (auto:"abandoned")؛ مسیرِ «solved» فقط گزارش‌های گفت‌وگو را می‌نشاند و بقیه باز می‌مانند
     تا خودِ کاربر بگوید (هرگز «نه» ِ خودکار). closeOpenR17 قرنطینه است (docs/overhaul/REMOVAL_CANDIDATES.md). */
  function closeOpen(s, why) {
    applyStepReps(s);
    if (why === "solved") return;
    live(s).steps.forEach(function (st) { if (st.closed) return; st.closed = true; st.out = { at: nowISO(), d: A.today(), done: "no", what: "", match: "", prog: "", auto: why };
      var f = st.fc && S.get(st.fc); if (f && !f.outcome) { f.outcome = "انجام نشد"; f.outcomeAt = nowISO(); f.auto = why; S.put(f); } });
  }
  function closeOpenR17(s, why) {   // قرنطینه (دورِ ۱۸، RM1d): بستنِ خودکارِ هر گامِ باز با «انجام نشد»
    live(s).steps.forEach(function (st) { if (st.closed) return; st.closed = true; st.out = { at: nowISO(), d: A.today(), done: "no", what: "", match: "", prog: "", auto: why };
      var f = st.fc && S.get(st.fc); if (f && !f.outcome) { f.outcome = "انجام نشد"; f.outcomeAt = nowISO(); f.auto = why; S.put(f); } });
  }
  var STEP_ASK = [["yes", "انجامش دادم"], ["part", "تاحدی انجامش دادم"], ["no", "انجامش ندادم"], ["unk", "نمی‌دانم / یادم نیست"]];
  /* نتیجهٔ یک گامِ باز را می‌نشاند — از پاسخِ خودِ کاربر در کارتِ بستن (by:"ask") یا از گزارشِ سنجیدهٔ گفت‌وگو (by:"chat") — بی پرچمِ auto: داده‌ای واقعی است */
  function setStepOut(L, st, o, by) {
    var at = nowISO(), unk = o.done === "unk";
    st.closed = true;
    st.out = { at: at, d: A.today(), done: unk ? "" : o.done, what: txt(o.what || ""), match: unk || o.done === "no" ? "" : (o.match || ""), prog: "", at_close: true, from: by };
    if (unk) st.out.unk = true;
    if (o.msg) st.out.msg = clip(o.msg, 300);
    var f = st.fc && S.get(st.fc);
    if (f && !f.outcome) { f.outcome = unk ? "نامعلوم" : o.done === "no" ? "انجام نشد" : o.match === "yes" ? "شد" : o.match === "no" ? "نشد" : o.match === "part" ? "تاحدی" : "نامعلوم"; f.outcomeAt = at; f.by = by; S.put(f); }
    if (!unk && o.done !== "no" && o.match === "yes") win(L, "pred", st.pred);
  }
  function applyStepReps(s) {
    var L = live(s), n = 0;
    L.steps.forEach(function (st) { var c = st.chatRep; if (st.closed || !c || !c.done) return; setStepOut(L, st, { done: c.done, what: c.what, match: c.match, msg: c.msg }, "chat"); n++; });
    return n;
  }
  /* A.liveStepReport(pid, rep) — قراردادِ coach_state برای مربی (a27): rep = { step: شناسهٔ گام | شمارهٔ ۱‌پایه | متنِ گام، done: "yes"|"part"|"no",
     what?: «چه شد» به حرفِ کاربر، match?: "yes"|"part"|"no", msg: شمارهٔ ۱‌پایهٔ پیامِ کاربر در آن سشن یا نقلِ عینیِ آن، sess?: شناسهٔ سشن }.
     صفحه می‌سنجد: گام از همین مسئله و باز است؛ پیامِ نشان‌داده پیامِ **کاربر** در سشنی است که به همین مسئله بسته است (نه مسئلهٔ دیگر)؛ «انجام دادم/تاحدی»
     از پیامی که فقط قصدِ آینده است («فردا…»، «می‌خوام…») پذیرفته نمی‌شود — ردِ نادرست فقط یعنی کاربر هنگامِ بستن پرسیده می‌شود (خطای نامتقارن). */
  var FUT_RE = /(?:^|\s)(?:فردا|پس[\s‌]?فردا|بعدا|بعداً|می[\s‌]?خوام|می[\s‌]?خواهم|خواهم|قراره|قرار\s+است)(?=[\s،,.!؟?]|$)/;
  function stepRepOk(r, rep, sess) {
    var pid = r.p.id, s = solOf(pgOf(pid)), L = live(s), st = null, k = rep && rep.step;
    if (!rep || ["yes", "part", "no"].indexOf(rep.done) < 0) return { err: "done باید yes|part|no باشد" };
    if (k != null && L.steps.filter(function (x) { return x.id === k; })[0]) st = L.steps.filter(function (x) { return x.id === k; })[0];
    else if (typeof k === "number" || /^\d+$/.test(String(k || ""))) st = L.steps[+k - 1] || null;
    else if (txt(k).length >= 3) { var nk = norm(k).replace(/\s+/g, ""); st = L.steps.filter(function (x) { var nx = norm(x.text).replace(/\s+/g, ""); return nx && (nx.indexOf(nk) >= 0 || nk.indexOf(nx) >= 0); })[0] || null; }
    if (!st) return { err: "گام در این مسئله نیست" };
    if (st.closed) return { err: "گام پیش‌تر بسته شده" };
    var SE = S.all("achat", function (x) { return x && (x.lprob === pid || (r.sess && x.id === r.sess) || (x.lprobLog || []).some(function (e) { return e && e.p === pid; })) && (!sess || x.id === sess); });
    var m = null, mse = null;
    SE.some(function (se) { mse = se; var U0 = (se.msgs || []).filter(function (y) { return y && y.role === "user"; });
      if (typeof rep.msg === "number" || /^\d+$/.test(String(rep.msg == null ? "" : rep.msg))) m = U0[+rep.msg - 1] || null;
      else if (txt(rep.msg).length >= 2) { var q = norm(rep.msg).replace(/\s+/g, ""); m = U0.filter(function (y) { return norm(y.text).replace(/\s+/g, "").indexOf(q) >= 0; })[0] || null; }
      return !!m; });
    if (!m) return { err: "پیامِ کاربری که نشان داده شد در گفت‌وگوی همین مسئله نیست" };
    if (rep.done !== "no" && FUT_RE.test(norm(m.text))) return { err: "پیام قصدِ آینده است، نه گزارشِ انجام" };
    /* دورِ ۱۹ (RN2a، بانکِ RN2.step): گزارش همان دم روی گام می‌نشیند، پس پیام باید خودش گزارشِ انجام باشد — نه شرط («اگه بپزمش…»)، نه کارِ در جریان
       («دارم انجامش میدم»)، نه گزارشی دربارهٔ مسئلهٔ دیگر («توی اون مسئلهٔ قبلی…»)، نه تأییدِ خالیِ فرضِ دستیار («باشه» پس از «فرض کن انجامش داده‌ای»)؛ و
       «چه شد» ِ مدل باید از حرفِ خودِ او باشد. ردِ نادرست فقط یعنی هنگامِ بستن پرسیده می‌شود (خطای نامتقارن). */
    var nm = norm(m.text);
    if (COND_RE.test(nm)) return { err: "پیام شرطی است، نه گزارشِ انجام" };
    if (PROG_RE.test(nm)) return { err: "کار در جریان است، هنوز نتیجه‌ای نیست" };
    if (OTHERP_RE.test(nm)) return { err: "گزارش دربارهٔ مسئلهٔ دیگری است" };
    if (toks(m.text).filter(function (w) { return ACK_W.indexOf(w) < 0; }).length === 0) return { err: "پیام فقط تأیید است، نه گزارشِ انجام" };
    if (txt(rep.what) && !saidIn(rep.what, m.text)) return { err: "«چه شد» ِ گزارش در پیامِ خودِ کاربر نیست" };
    return { st: st, s: s, m: m, se: mse };
  }
  var COND_RE = /^(?:اگه|اگر|چنانچه|در\s*صورتی\s*که)(?=\s)/, PROG_RE = /(?:^|\s)(?:دارم|داریم)\s+(?:\S+\s+){0,2}ن?می[\s\u200c]?\S+/,
    OTHERP_RE = /(?:اون|آن|همون|همان)\s+مسئله|مسئله(?:[\s\u200c]?ی|ٔ)?\s+(?:قبلی|دیگه|دیگر|پیشین)/, ACK_W = ["باشه", "باشد", "اوکی", "اوکیه", "آره", "اره", "بله", "خب", "خوب", "حتما", "حتماً", "چشم", "ok"];
  /* «چه شد» ِ مدل از حرفِ خودِ اوست؟ — عینِ آن (بی فاصله/نیم‌فاصله)، یا همهٔ عددهایش و دست‌کم یک واژهٔ معنادارش (با ریشهٔ هم‌آغاز: «پخت» ~ «پختمش») در پیامِ او.
     بازگفتِ مدل («پخت و خوب شد») پذیرفته است؛ ادعایی که هیچ پایه‌ای در پیامش ندارد («قبول کرد» برای «هنوز جواب نداده») نه. */
  function saidIn(w, t) {
    var a = nzq(w), b = nzq(t); if (a && b.indexOf(a) >= 0) return true;
    var nw = norm(w).match(/\d+(?:[.\/]\d+)?/g) || [], nt = norm(t).match(/\d+(?:[.\/]\d+)?/g) || [];
    if (!nw.every(function (n) { return nt.indexOf(n) >= 0; })) return false;
    var tw = toks(w), tt = toks(t); if (!tw.length) return !!nw.length;
    return tw.some(function (x) { return tt.some(function (y) { return y === x || (Math.min(x.length, y.length) >= 3 && (y.indexOf(x) === 0 || x.indexOf(y) === 0)); }); });
  }
  A.liveStepReport = function (pid, rep, sess) {
    var r = rec(pid); if (!r) return "مسئله نیست";
    var v = stepRepOk(r, rep, sess); if (v.err) return "ثبت نشد: " + v.err;
    v.st.chatRep = { done: rep.done, what: clip(txt(rep.what || "") || txt(v.m.text), 300), match: ["yes", "part", "no"].indexOf(rep.match) >= 0 ? rep.match : "", msg: clip(txt(v.m.text), 300), at: nowISO(), mid: msgId(v.m), sess: (v.se && v.se.id) || "" };   // INF15: شناسهٔ پیامِ منبع
    chatOutNow(v.st);
    S.put(pgOf(pid));
    return "✓ نتیجهٔ گامِ «" + clip(v.st.text, 50) + "» از گفت‌وگو ثبت شد (فرمِ اجرای گام با برچسبِ «از گفت‌وگو» از پیش پر است) — دوباره پرسیده نمی‌شود";
  };
  /* دورِ ۱۹ (RN2a، DECISIONS_R19؛ B·D2 s19، C·X3 s23): گزارشِ سنجیدهٔ گفت‌وگو همان دم نتیجهٔ گام است — یک کنش، یک رکورد (st.out با from:"chat")، نه
     chatRep ِ پنهانی که فقط در «✅ حل شد» نشانده می‌شد (فرمِ اجرا همان گام را با فیلدهای خالی دوباره می‌پرسید و دو نسخه می‌ماند). گام تا وقتی خودش فرم را
     تأیید/اصلاح کند یا «حل شد» بزند باز می‌ماند (pending)؛ «نزدیک‌تر شدی؟» و «چقدر می‌خواهی؟» را فقط خودش می‌گوید. ویرایشِ او در فرم همین رکورد را
     جایگزین می‌کند (from:"page"، chatPrev). کارنامهٔ ذهن (a29) همین st.out را همان دم یک بار می‌شمارد. */
  function chatOutNow(st) {
    var c = st && st.chatRep; if (!c || st.closed) return;
    st.out = { at: c.at, d: A.today(), done: c.done, what: c.what, match: c.done === "no" ? "" : c.match || "", prog: "", from: "chat", msg: c.msg, pending: true };
    if (c.mid) { st.out.mid = c.mid; st.out.sess = c.sess || ""; }
  }
  function chatOut(st) { return !!(st && !st.closed && st.out && st.out.from === "chat" && st.out.pending); }
  /* غافلگیری ⇒ داده است: گره‌گشا یا «دوباره فهمِ مسئله»؛ پیشرفتی نبود ⇒ «🌱 کوچک‌ترین گامِ بعد» */
  var MULTI_RE = /(?:دو|سه|چند|[2-9]|بیش\s*از\s*یک)\s*(?:تا\s*)?(?:جواب|پاسخ|ریشه)|جواب‌?\s*های|پاسخ‌?\s*های|هیچ\s*(?:جوابی|پاسخی)|جواب\s*ندارد|پاسخ\s*ندارد/;
  function multiCard(r, pg, s, why) {
    var u = uOf(s) || {};
    return h("section", own({ class: "card soft lp-multi" }), h("h4", {}, "شرط کافی نبود؟ چند جواب؟"),
      h("p", { class: "small" }, why + " اگر مجهول بیش از یک مقدار (یا هیچ مقداری) دارد، شرط برای تعیینش کافی (یا برآوردنی) نبود. در فهم گفتی: «" + (suffNow(s) || "—") + "»" + (u.sat ? " و دربارهٔ برآوردنی بودن: «" + ((SAT.filter(function (x) { return x[0] === u.sat; })[0] || [])[1] || u.sat) + "»" : "") + "."),
      h("button", { class: "btn ghost sm lp-multigo", type: "button", onclick: function () { live(s).reU = true; S.put(pg); A.go("lprob", r.p.id, "u"); } }, "↺ برگرد به «کافی است؟» در فهمِ مسئله"));
  }
  function afterCard(r, pg, s) {
    var st = lastClosed(s); if (!st || !st.out || openStep(s)) return null;
    var o = st.out, box = h("div", { class: "col gap lp-after" });
    var wl = winLine(live(s)); if (wl) box.appendChild(wl);
    var sq = suffCard(r, pg, s, "c"); if (sq) box.appendChild(sq);
    /* دورِ ۲ (s33): در گامِ برهانی «نتیجه» در متن و برهانِ گام است — «دو جواب» آن‌جا هم به «کافی است؟» پیوند می‌خورد */
    /* F2 (دورِ ۵، s22): کارتِ نتیجه هم همان را می‌پرسد که پرسشِ نوبت — پیش‌فرضِ شکسته، و دادهٔ کنارگذاشته پس از حدسِ ردشده */
    if (o.kind === "proof" && transfIn([st.text, st.proof].join(" "))) box.appendChild(h("p", { class: "card soft small warnline lp-equivq" }, "در این گام شرط یا معادله را تبدیل کردی: " + Q_EQUIV + " — چند جواب به دست آمد و هر کدام در شرطِ اصلی می‌نشیند؟"));
    /* F7 (دورِ ۵، s19): نتیجه‌ای که به حلقه‌ای از «از آخر به عقب» رسید (نقطهٔ میانی: «هفتهٔ ۸: ۴ کیلو کمتر») با همان حلقه پیوند می‌خورد */
    var cc0 = chosenChain(live(s)), lk = cc0 && o.what ? (cc0.links || []).filter(function (t) { return txt(t) && mentions(o.what, t); }) : [];
    if (lk.length) box.appendChild(h("p", { class: "small good lp-mslink" }, "🔗 این نتیجه به حلقهٔ «" + clip(lk[lk.length - 1], 80) + "» از «از آخر به عقب» رسید — نقطهٔ میانیِ راه."));
    var pb = presupBroken(s);
    if (pb) box.appendChild(h("section", own({ class: "card soft lp-presupback" }), h("h4", {}, "پیش‌فرضی که نگه داشتی"),
      h("p", { class: "small warnline" }, "پیش‌فرضی که نگه داشتی تا بیازمایی‌اش («" + clip(pb, 120) + "») — این نتیجه با آن می‌خواند؟ اگر نه، کنارش بگذار و به «کافی است؟» ِ فهم برگرد."),
      h("button", { class: "btn ghost sm lp-presupgo", type: "button", onclick: function () { live(s).reU = true; S.put(pg); A.go("lprob", r.p.id, "u"); } }, "↺ برگرد به «کافی است؟» در فهمِ مسئله")));
    var asl = asideList(s);
    if (asl.length && guessRefuted(s)) box.appendChild(h("section", own({ class: "card soft lp-asideback" }), h("h4", {}, "حدست رد شد — داده‌ای که کنار گذاشتی"),
      h("p", { class: "small" }, asl.map(function (x) { return "«" + clip(x.t, 60) + "» (دلیلت: «" + clip(x.why, 60) + "»)"; }).join("، ") + " — هنوز بی‌ربط است؟ دادهٔ کنارگذاشته گاهی همان عنصرِ غایب است.")));
    var mt0 = o.kind === "proof" ? [st.text, st.proof].join("\n") : o.what || "";
    if (MULTI_RE.test(norm(mt0))) box.appendChild(multiCard(r, pg, s, (o.kind === "proof" ? "در گامت نوشتی: «" : "در نتیجهٔ گامت نوشتی: «") + clip(o.kind === "proof" ? st.text : o.what, 100) + "»."));
    if (o.match === "no") box.appendChild(h("section", own({ class: "card soft lp-surprise" }), h("h4", {}, "غافلگیر شدی — این داده است، نه شکست"),
      h("p", { class: "small" }, "پیش‌بینی: «" + st.pred + "» · آنچه شد: «" + o.what + "». فاصلهٔ این دو جایی است که فهمت از مسئله یا از خودت ناقص بود."),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn ghost sm lp-toknot", type: "button", onclick: function () { stuck(r, pg, s, st); } }, "🪢 همین غافلگیری را در گره‌گشا بشکاف"),
        h("button", { class: "btn ghost sm lp-reu", type: "button", onclick: function () { live(s).reU = true; S.put(pg); A.go("lprob", r.p.id, "u"); } }, "↺ دوباره فهمِ مسئله"))));
    /* B9 (تورِ ۱ دورِ ۳، s19 — ویرایشِ کمینهٔ «coach»): خواستنی که پس از گام «کمتر» شد هم شکست/میلِ رها کردن است ⇒ همان کارتِ «🌱» */
    /* E8 (دورِ ۴، s19): پس از ثبتِ گامِ 🌱 برای همین نتیجه، کارت دوباره خالی نمی‌آید — فقط یک سطرِ «ثبت شد» */
    var wl0 = s.will || {}, wCommit = (wl0.log || []).filter(function (x) { return x && x.kind === "commit" && String(x.at) >= String(o.at || ""); }).pop(), wStep = wCommit && (wl0.steps || []).filter(function (x) { return String(x.at) === String(wCommit.at); })[0];
    if (wCommit) box.appendChild(h("p", { class: "small good lp-willdone" }, "🌱 " + (wStep ? "گامِ کوچکت ثبت شد: «" + clip(wStep.step, 80) + "» — وارسی: " + A.fdate(wStep.due) : "تصمیمت ثبت شد") + "."));
    else if ((o.prog === "نه" || o.done === "no" || o.want === "less") && A.willHost && A.willCard) {
      var hs = A.willHost("prob", r.p.id);
      if (hs) box.appendChild(A.willCard(hs, "live:" + (o.done === "no" ? "notdone" : o.prog === "نه" ? "noprog" : "less"), o.done === "no" ? "گام انجام نشد — اشکالی ندارد؛ داده است. چقدر می‌خواهی پیشش ببری و کوچک‌ترین گامِ بعد چیست؟" : o.prog === "نه" ? "پیشرفتی نبود. نه رها کن نه وانمود کن چیزی نشده: کوچک‌ترین گامِ مشخص بعد چیست، کی و چند دقیقه؟" : "پس از این گام کمتر می‌خواهی حلش کنی. نه رها کن نه وانمود کن چیزی نشده: کوچک‌ترین گامِ مشخص بعد چیست، کی و چند دقیقه؟ (یا آگاهانه، با دلیل، کنارش بگذار)"));
    }
    return box.children.length ? box : null;
  }
  /* گیر ⇒ گره‌گشا با همین مسئله (موقعیتِ ازپیش‌پرشده؛ یکی برای هر مسئله تا وقتی باز است) */
  function stuck(r, pg, s, st) {
    if (!A.knotNewCase) { A.toast("گره‌گشا در این نسخه بار نشده.", "bad"); return; }
    var L = live(s), pid = r.p.id;
    var ex = !st ? S.all("kcase", function (c) { return c.src && c.src.type === "eprob" && c.src.pid === pid && c.src.live && !c.src.step && c.status !== "closed" && c.status !== "done"; })[0] : null;
    if (ex) { A.go("kcase", ex.id, ex.step || "in"); return; }
    var kc = A.knotNewCase(), u = uOf(s) || {};
    kc.kinds = ["problem"]; kc.titleSet = true;
    kc.title = st ? "غافلگیری در «" + clip(r.p.title, 50) + "»" : "گیر در «" + clip(r.p.title, 60) + "»";
    kc.intake.statement = r.p.statement + (u.u ? "\nمجهول: " + u.u : "") + (u.d ? "\nداده‌ها: " + u.d : "") + (u.c ? "\nشرط: " + u.c : "");
    kc.intake.what = st ? "در مسئلهٔ حل‌نشدهٔ خودم «" + r.p.title + "» گامِ «" + st.text + "» را برداشتم." : "در مسئلهٔ حل‌نشدهٔ خودم «" + r.p.title + "» نمی‌دانم گامِ بعد چیست.";
    if (st) { kc.intake.expected = st.pred; kc.intake.actual = (st.out && st.out.what) || ""; }
    kc.intake.seen = "no";
    kc.src = { type: "eprob", pid: pid, live: true, step: st ? st.id : null };
    try { var rk = {}; (A.knotRank ? A.knotRank(kc) : []).forEach(function (x) { rk[x.fam] = { score: x.score, why: x.why }; }); kc.rank = rk; } catch (e) { }
    S.put(kc); if (L.knots.indexOf(kc.id) < 0) L.knots.push(kc.id); S.put(pg);
    A.go("kcase", kc.id, "in");
  }
  A.liveStuck = function (pid) { var r = rec(pid); if (!r) return; var pg = pgOf(pid); stuck(r, pg, solOf(pg), null); };
  function stepsList(s) {
    var L = live(s); if (!L.steps.length) return null;
    return h("details", { class: "small lp-steps", open: true }, h("summary", {}, "گام‌های واقعی (" + fa(L.steps.length) + ")"),
      h("ol", {}, L.steps.map(function (st) {
        var o = st.out;
        /* INF13 (دورِ ۱۹، B s11): فرمولِ گام، برهان، پیش‌بینی و نتیجه در فهرستِ ذخیره‌شده هم نمایش داده می‌شود (APP.MATH ِ a39؛ بی آن، همان متن) */
        if (o && o.kind === "proof") return h("li", { "data-step": st.id }, "«", mx(st.text), "» · ", st.intuitive ? "شهودی — هنوز ثابت نشده" : ["برهان: «", mx(st.proof), "»"], st.sw && st.sw !== "same" ? " · طرح عوض شد" : "");
        return h("li", { "data-step": st.id }, fixNote(st, "out") ? h("span", { class: "lp-fixwrap" }, fixNote(st, "out")) : null, fixNote(st, "what"), "«", mx(st.text), "» · پیش‌بینی: «", mx(st.pred), "» (" + fa(st.conf) + "٪) · ", o ? [(o.unk ? "نتیجه نامعلوم (به گفتهٔ خودت)" : lab(DONE, o.done)) + (o.from === "chat" ? " (از گفت‌وگو" + (o.pending ? " — هنوز در فرم تأیید نشده" : "") + ")" : ""), o.what ? [" — «", mx(o.what), "»"] : "", (o.match ? " · " + lab(MATCH, o.match) : "") + (o.prog ? " · پیشرفت: " + o.prog : "") + (o.guess ? " · حدس: " + lab(GREL, o.guess.rel).split(" (")[0] : "")] : "وارسی: " + A.fdate(st.due), st.sw && st.sw !== "same" ? " · طرح عوض شد" : "");
      })));
  }

  /* ---------- بستنِ صادقانه (دورِ ۲ ِ تور، R5؛ ۲۰۲۶-۱۰-۱۶) ----------
     «✅ حل شد» دیگر یک کلیک نیست وقتی چیزی پشتِ سر باز مانده:
     • مسئلهٔ کمکی ≠ مسئلهٔ اصلی (A246: «مسئلهٔ کمکی وسیله است، نه هدف»): برای هر مسئلهٔ کمکی بگو پل را طی کردی (نتیجهٔ آن چطور نتیجهٔ اصلی را داد) یا در حلِ
       نهایی به کار نرفت — پیش‌تر «✅ حل شد» پس از حلِ فقط مسئلهٔ کمکی، اصلی را می‌بست (s29)؛
     • گامِ شهودی («بعداً ثابتش کن»، A131): همین‌جا یادآوری می‌شود — یا حالا ثابتش کن، یا آگاهانه شهودی بماند (حکمِ بستن «با گامِ شهودی» می‌شود، نه «اثبات شد»).
     همه داوریِ خودِ کاربر است؛ کد فقط می‌پرسد و ناخالی/مشخص بودن را می‌سنجد. */
  function gateItems(r, s) {
    var L = live(s), o = [];
    L.aux.forEach(function (a, i) { if (!a.crossed && !a.unused) o.push({ k: "aux", i: i, a: a }); });
    if (natOf(s, r) === "objective") L.steps.forEach(function (st) { if (st.intuitive && !st.keepIntuitive) o.push({ k: "intu", st: st }); });
    /* دورِ ۱۸ (RM1d): گامِ بازی که گفت‌وگو نتیجه‌اش را گزارش نکرده — نتیجه‌اش پرسیده می‌شود (نه «انجام نشد» ِ خودکار) */
    L.steps.forEach(function (st) { if (!st.closed && !(st.chatRep && st.chatRep.done)) o.push({ k: "step", st: st }); });
    return o;
  }
  var XC = [["crossed", "پل را طی کردم — نتیجهٔ آن، نتیجهٔ اصلی را داد"], ["unused", "این مسئلهٔ کمکی در حلِ نهایی به کار نرفت"]];
  var IS = [["prove", "حالا ثابتش می‌کنم"], ["keep", "هنوز نه — آگاهانه شهودی می‌ماند"]];
  var GD = {};
  function solveClick(r, pg, s) {
    var L = live(s); (L.defects || []).forEach(function (x) { if (!x.resolvedAt && !x.retryAt) x.retryAt = nowISO(); });
    applyStepReps(s);   // RM1d: نتیجه‌ای که در گفت‌وگو گزارش شد، بی پرسش
    if (gateItems(r, s).length) { L.closing = { at: nowISO() }; S.put(pg); A.render(); return; }
    L.state = "solved"; L.stateAt = nowISO(); L.stateD = A.today(); delete L.closing; S.put(pg); A.go("lprob", r.p.id, "back");
  }
  function closeGateCard(r, pg, s) {
    var L = live(s); if (!L.closing) return null;
    var items = gateItems(r, s); if (!items.length) { delete L.closing; return null; }
    var pid = r.p.id, d = GD[pid] = GD[pid] || {};
    var box = h("section", own({ class: "card lp-close" }), h("h4", {}, "پیش از «حل شد»: چیزی پشتِ سر باز مانده"),
      /* RN2b (دورِ ۱۹): مقدمه فقط از نوع‌هایی که واقعاً باز مانده‌اند می‌گوید (گامِ رژیم «مسئلهٔ کمکی» یا «شهود» نیست) */
      h("p", { class: "small" }, [items.some(function (x) { return x.k === "aux"; }) ? "مسئلهٔ کمکی وسیله است، نه هدف" : "", items.some(function (x) { return x.k === "intu"; }) ? "گامی که فقط «می‌بینی» هنوز ثابت نشده" : "",
        items.some(function (x) { return x.k === "step"; }) ? "نتیجهٔ گامِ واقعیِ باز را فقط خودت می‌دانی — بی پاسخِ تو «انجام نشد» ثبت نمی‌شود" : ""].filter(Boolean).join("؛ ") + ". این‌ها را ببند — بعد «حل شد»."));
    items.forEach(function (it) {
      if (it.k === "aux") {
        var ka = "a" + it.i; d[ka] = d[ka] || { v: "", t: "" };
        box.appendChild(h("div", { class: "card soft col gap lp-closeaux", "data-aux": it.i }, h("p", { class: "small" }, "مسئلهٔ کمکی: «" + clip(it.a.t, 120) + "» — پلِ برگشتی که نوشتی: «" + clip(it.a.bridge, 120) + "»"),
          selF("lpXC_" + it.i, "حلِ آن چطور به حلِ مسئلهٔ اصلی رسید؟", XC, d[ka].v, function (v) { d[ka].v = v; A.render(); }),
          field("lpXCW_" + it.i, d[ka].v === "unused" ? "پس حلِ اصلی از کجا آمد؟ (یک خط)" : "نتیجهٔ کمکی ⇐ نتیجهٔ اصلی: دقیقاً چطور؟", d[ka].t, function (v) { d[ka].t = v; }, 0),
          it.a.k === "special" && natOf(s, r) === "objective" ? h("p", { class: "small warnline lp-closegen" }, "این مسئلهٔ کمکی حالتِ خاص بود: بگو چرا نتیجه‌اش برای همه برقرار است (استقرا، «برای هر … چون …»، تقارن، «بی کاستن از کلیت»). بی آن، مسئله با حکمِ «از حالت خاص به عام بدون استدلال» بسته می‌شود — نه «اثبات شد».") : null));
      } else if (it.k === "step") {
        var kp = "o" + it.st.id; d[kp] = d[kp] || { v: "", t: "", m: "" };
        box.appendChild(h("div", { class: "card soft col gap lp-closestep", "data-step": it.st.id }, h("p", { class: "small" }, "گامِ باز: «" + clip(it.st.text, 140) + "»" + (txt(it.st.pred) ? " — پیش‌بینی‌ات: «" + clip(it.st.pred, 100) + "»" : "")),
          selF("lpXS_" + it.st.id, "این گام چه شد؟ (بی پاسخِ تو «انجام نشد» ثبت نمی‌شود)", STEP_ASK, d[kp].v, function (v) { d[kp].v = v; A.render(); }),
          d[kp].v === "yes" || d[kp].v === "part" ? field("lpXSW_" + it.st.id, "چه شد؟ (یک خط)", d[kp].t, function (v) { d[kp].t = v; }, 0) : null,
          (d[kp].v === "yes" || d[kp].v === "part") && txt(it.st.pred) ? selF("lpXSM_" + it.st.id, "با پیش‌بینی‌ات می‌خواند؟", MATCH, d[kp].m, function (v) { d[kp].m = v; }) : null));
      } else {
        var ks = "s" + it.st.id; d[ks] = d[ks] || { v: "", t: "" };
        box.appendChild(h("div", { class: "card soft col gap lp-closeintu", "data-step": it.st.id }, h("p", { class: "small warnline" }, "این گام را شهودی ثبت کردی — «بعداً ثابتش کن»: «" + clip(it.st.text, 140) + "»"),
          selF("lpIS_" + it.st.id, "حالا؟", IS, d[ks].v, function (v) { d[ks].v = v; A.render(); }),
          d[ks].v === "prove" ? field("lpISP_" + it.st.id, "برهانش: کدام داده، تعریف، قضیه یا گامِ پیشین آن را لازم می‌آورد؟", d[ks].t, function (v) { d[ks].t = v; }, 0) : null));
      }
    });
    box.appendChild(h("div", { class: "row gap wrap" }, h("button", { class: "btn sm lp-closego", type: "button", onclick: function () {
      var miss = [];
      items.forEach(function (it) {
        if (it.k === "aux") { var x = d["a" + it.i] || {}; if (!x.v) miss.push("بگو مسئلهٔ کمکیِ «" + clip(it.a.t, 30) + "» چه شد"); else if (toks(x.t).length < (x.v === "crossed" ? 3 : 2)) miss.push(x.v === "crossed" ? "بنویس نتیجهٔ کمکی دقیقاً چطور نتیجهٔ اصلی را داد" : "بنویس حلِ اصلی از کجا آمد"); }
        else if (it.k === "step") { var z = d["o" + it.st.id] || {}; if (!z.v) miss.push("بگو گامِ «" + clip(it.st.text, 30) + "» چه شد"); else if ((z.v === "yes" || z.v === "part") && txt(z.t).length < 2) miss.push("بنویس گامِ «" + clip(it.st.text, 30) + "» چه شد"); else if ((z.v === "yes" || z.v === "part") && txt(it.st.pred) && !z.m) miss.push("بگو نتیجهٔ گامِ «" + clip(it.st.text, 30) + "» با پیش‌بینی‌ات می‌خواند یا نه"); }
        else { var y = d["s" + it.st.id] || {}; if (!y.v) miss.push("بگو گامِ شهودیِ «" + clip(it.st.text, 30) + "» را حالا ثابت می‌کنی یا نه"); else if (y.v === "prove" && toks(y.t).length < 2) miss.push("برهانِ گامِ «" + clip(it.st.text, 30) + "» را بنویس"); }
      });
      if (miss.length) { A.toast("هنوز نه: " + miss.join("؛ "), "bad"); return; }
      var at = nowISO();
      items.forEach(function (it) {
        if (it.k === "step") { var z = d["o" + it.st.id]; setStepOut(L, it.st, { done: z.v, what: z.t, match: z.m }, "ask"); unremindStep(r, it.st); }
        else if (it.k === "aux") { var x = d["a" + it.i]; if (x.v === "crossed") { it.a.crossed = { t: txt(x.t), at: at }; if (it.a.k === "special" && natOf(s, r) === "objective") it.a.crossed.gen = genArg(it.a.bridge + "\n" + x.t); } else it.a.unused = { t: txt(x.t), at: at }; }
        else { var y = d["s" + it.st.id]; if (y.v === "prove") { it.st.proof = txt(y.t); it.st.intuitive = false; it.st.provedAt = at; win(L, "proof", it.st.text); } else it.st.keepIntuitive = at; }
      });
      delete GD[pid]; delete L.closing; L.state = "solved"; L.stateAt = at; L.stateD = A.today(); S.put(pg); A.go("lprob", pid, "back");
    } }, "تأیید — حل شد"), h("button", { class: "btn ghost sm lp-closeback", type: "button", onclick: function () { delete L.closing; delete GD[pid]; S.put(pg); A.render(); } }, "برگرد به اجرا")));
    return box;
  }
  /* بازنگری‌ای که ایراد یافت ⇒ کارتِ «ناتمام» در اجرا تا دوباره «حل شد» */
  function defectCard(s) {
    var L = live(s), x = (L.defects || []).filter(function (y) { return !y.resolvedAt; }).pop(); if (!x) return null;
    return h("p", { class: "card soft small warnline lp-defect" }, "ناتمام — بازنگری‌ات ایراد یافت: «" + clip(x.why, 140) + "» (برگشت به «" + (BACK_TO_FA[x.to] || "اجرا") + "»). پس از درست کردن دوباره «✅ حل شد» — بازنگری از نو.");
  }
  /* «حالِ بستن» برای دستیار و تور: { state: open|solved|abandoned|incomplete|closing, verdict, label, back, gate:[…], aux:{n, crossed}, intuitive:n, proved } */
  function closeKinds(G) { var k = {}; G.forEach(function (x) { k[x.k] = 1; }); return [k.aux ? "پلِ مسئلهٔ کمکی" : "", k.intu ? "گامِ شهودی" : "", k.step ? "نتیجهٔ گامِ واقعی" : ""].filter(Boolean).join("، ") || "چیزی"; }
  A.liveClosure = function (pid) {
    /* F5 (دورِ ۵، s30): «✅ حل شد» ِ دوباره پس از درست کردنِ ایراد ⇒ «در بازنگری» (review)، نه «ناتمام» با برچسبِ ایرادِ کهنه — ایرادی که پس از آن «حل شد» زده شد
       (retryAt) تا وقتی کاربر در بازنگری است کنار است؛ «برگرد — هنوز حل نشده» یا ایرادِ تازه آن را دوباره «ناتمام» می‌کند */
    var r = rec(pid); if (!r) return null; var pg = pgOf(pid), s = solOf(pg), L = live(s), b = s.b && s.b[1], ph = phaseOf(s), retry = L.state === "solved" || !!L.closing, df = (L.defects || []).filter(function (y) { return !y.resolvedAt && !(retry && y.retryAt); }).pop();
    /* A12 (دورِ ۳، s03 D6): «✅ حل شد» زده شد ولی بازنگری هنوز ثبت نشده ⇒ «review» («در بازنگری — هنوز بسته نشده»)، نه «حل شد» — بستن یعنی بازنگریِ ثبت‌شده */
    var st = ph === "done" ? (b && b.state === "abandoned" ? "abandoned" : "solved") : df ? "incomplete" : L.closing ? "closing" : L.state === "solved" || L.state === "abandoned" ? "review" : "open";
    var vd = b && b.done ? b.verdict || (b.state === "abandoned" ? "" : "verified") : "";
    var lab = st === "incomplete" ? "ناتمام — برگرد به «" + (BACK_TO_FA[df.to] || "اجرا") + "»: " + clip(df.why, 80) : st === "solved" ? vLabel(vd, typeOf(r, s), b) || "حل شد" : st === "abandoned" ? "آگاهانه کنار گذاشته شد" : st === "closing" ? "پیش از «حل شد»: " + closeKinds(gateItems(r, s)) + " باز مانده است" : st === "open" ? "باز" : L.state === "abandoned" ? "در بازنگری — کنار گذاشتن هنوز ثبت نشده" : "در بازنگری — هنوز بسته نشده (تا بازنگری ثبت نشود «حل شد» نیست)";
    return { state: st, phase: ph, verdict: vd, label: lab, back: df ? df.to : null, gate: gateItems(r, s).map(function (x) { return x.k === "aux" ? { k: "aux", t: x.a.t } : x.k === "step" ? { k: "step", t: x.st.text } : { k: "intuitive", t: x.st.text }; }),
      date: L.closedD || L.stateD || "", aux: { n: L.aux.length, crossed: L.aux.filter(function (a) { return a.crossed; }).length }, intuitive: L.steps.filter(function (x) { return x.intuitive; }).length, proved: vd === "proved", refuted: vd === "refuted" || vd === "liferef", defects: (L.defects || []).length };
  };

  /* ---------- معادله‌ها در برابرِ مجهول‌ها (دورِ ۲، R3) ---------- */
  var EQD = {};
  var EQ_FEW = "معادله کم است: کدام بخشِ شرط هنوز به معادله درنیامده؟ (برای n مجهول دست‌کم n معادلهٔ مستقل لازم است)";
  function eqCard(r, pg, s) {
    var E = eqsOf(s), Ed = eqRankFilter(eqsRaw(s)).derived; if (!E.length) return null;
    var ty0 = typeOf(r, s); if (ty0 === "prove" || ty0 === "pod") return null;   // A9: برهان مجهول ندارد — شمارِ معادله‌ها در برابرِ مجهول‌ها بی‌معناست
    var pid = r.p.id, L = live(s), d = EQD[pid] = EQD[pid] || { n: L.eqUnk != null ? String(L.eqUnk) : "" };
    var box = h("section", own({ class: "card soft lp-eqs" }), h("h4", {}, "معادله‌ها در برابرِ مجهول‌ها"),
      h("p", { class: "small" }, "تا حالا " + fa(E.length) + " معادله نوشته‌ای:"), h("ul", { class: "small", dir: "ltr" }, E.slice(0, 8).map(function (e) { return h("li", {}, h("bdi", {}, e)); })),
      Ed.length ? h("p", { class: "small muted lp-eqder" }, "و " + fa(Ed.length) + " معادله که از جای‌گذاریِ همین‌ها درمی‌آید (تازه نیست، شمرده نشد): ", h("bdi", { dir: "ltr" }, Ed.slice(0, 4).join(" ؛ "))) : null,
      field("lpEqUnk", "چند مجهول داری؟ (عدد)", d.n, function (v) { d.n = v; }, 0),
      h("button", { class: "btn ghost sm lp-eqsave", type: "button", onclick: function () { var n = +norm(d.n).replace(/[^\d]/g, ""); if (!n) { A.toast("شمارِ مجهول‌ها را با عدد بنویس.", "bad"); return; } L.eqUnk = n; delete EQD[pid]; S.put(pg); A.render(); } }, "بسنج"));
    if (L.eqUnk) {
      var un = condUsed(s).filter(function (x) { return !x.used; }).map(function (x) { return "«" + clip(x.t, 50) + "»"; });
      box.appendChild(h("p", { class: "small " + (E.length === L.eqUnk ? "good" : "warnline") + " lp-eqmsg" }, E.length < L.eqUnk ? "معادله کم است: برای " + fa(L.eqUnk) + " مجهول دست‌کم " + fa(L.eqUnk) + " معادلهٔ مستقل لازم است — کدام بخشِ شرط هنوز به معادله درنیامده؟" + (un.length ? " (بخش‌هایی که هنوز در هیچ گامی نیامده‌اند: " + un.join("، ") + ")" : "")
        : E.length > L.eqUnk ? "معادله‌ها بیش از مجهول‌هایند: یا برخی از بقیه درمی‌آیند، یا با هم ناسازگارند — وارسی کن." : "شمارِ معادله‌ها و مجهول‌ها برابر است — مستقل‌اند؟ (هیچ‌کدام از بقیه درنمی‌آید؟)"));
    }
    return box;
  }

  /* ---------- مرورِ میانهٔ راه (دورِ ۲، R8؛ s35) — روی نردبانِ خودِ مسئله (۳ ⇐ ۷ ⇐ ۲۱ ⇐ ۶۰ روز از آغاز)، نه عددِ تازه ---------- */
  function checkDue(r, s) {
    var L = live(s), ph = phaseOf(s); if (ph === "done" || ph === "b" || !uOf(s)) return null;
    /* H2 (دورِ ۷، s36): نردبان از نخستین گامِ کار شمرده می‌شود، نه از روزِ ساختنِ مسئله — روزِ نخستِ کار هنوز «میانهٔ راه» نیست؛ بی هیچ گامی همان آغازِ مسئله */
    var day1 = function (x) { return x ? (A.localDay ? A.localDay(x) : String(x).slice(0, 10)) : ""; }, st1 = L.steps[0], w1 = st1 ? st1.d || day1(st1.at) : "";
    var u0 = uOf(s) || {}, start = w1 || L.startD || day1(u0.at); if (!start) return null;
    var n = (L.checkins || []).length, rung = LADDER[Math.min(n + 1, LADDER.length - 1)], due = A.addDays(start, LADDER.slice(1, n + 2).reduce(function (a, b) { return a + b; }, 0) || rung);
    /* E8 (دورِ ۴، s34): مرورِ دیرتر از موعد ثبت شد ⇒ پلهٔ بعد از روزِ همان مرور شمرده می‌شود (پیش‌تر کارت و «امروز» همان روز دوباره خالی برمی‌گشت) */
    var lastCk = n ? L.checkins[n - 1] : null; if (lastCk && lastCk.d) { var d2 = A.addDays(lastCk.d, rung); if (d2 > due) due = d2; }
    return due <= A.today() ? due : null;
  }
  var CKD = {};
  function checkinCard(r, pg, s) {
    if (!checkDue(r, s)) return null;
    var pid = r.p.id, L = live(s), d = CKD[pid] = CKD[pid] || { prob: "", self: "", want: "" };
    var box = h("section", own({ class: "card lp-checkin" }), h("h4", {}, "میانهٔ راه: چه آموختی؟"),
      h("p", { class: "small" }, "این مسئله مدتی است با توست. پیش از گامِ بعد، یک نگاهِ کوتاه به پشتِ سر — دربارهٔ خودِ مسئله و دربارهٔ خودت."),
      field("lpCkP", "دربارهٔ مسئله چه آموختی که روزِ اول نمی‌دانستی؟", d.prob, function (v) { d.prob = v; }, 0),
      field("lpCkS", "دربارهٔ خودت — شیوهٔ کارت، جایی که گیر می‌کنی — چه دیدی؟", d.self, function (v) { d.self = v; }, 0),
      selF("lpCkW", "حالا چقدر می‌خواهی حلش کنی — نسبت به آغاز؟", WANT, d.want, function (v) { d.want = v; }));
    box.appendChild(h("button", { class: "btn sm lp-ckgo", type: "button", onclick: function () {
      if (toks(d.prob).length < 2 || toks(d.self).length < 2 || !d.want) { A.toast("هر سه را بنویس — حتی کوتاه.", "bad"); return; }
      (L.checkins = L.checkins || []).push({ at: nowISO(), d: A.today(), prob: txt(d.prob), self: txt(d.self), want: d.want }); delete CKD[pid]; S.put(pg); clearBad(); A.toast("مرورِ میانهٔ راه ثبت شد."); A.render();
    } }, "ثبت و ادامه"));
    return box;
  }

  /* ---------- پیوست‌های گفت‌وگو ⇐ همین مسئله (دورِ ۲، R8؛ s21) — دستیار با A.liveAttach(pid, {name, id?, url?, mime?, sess?}) می‌بندد ---------- */
  A.liveAttach = function (pid, a) {
    var r = rec(pid); if (!r || !a || !txt(a.name)) return false; var pg = pgOf(pid), L = live(solOf(pg));
    L.attach = L.attach || []; var key = a.id || a.url || a.name;
    if (L.attach.some(function (x) { return (x.id || x.url || x.name) === key; })) return true;
    L.attach.push({ name: clip(txt(a.name), 120), id: a.id || "", url: a.url || "", mime: a.mime || "", sess: a.sess || "", at: nowISO() }); S.put(pg); return true;
  };
  A.liveAttachments = function (pid) { var r = rec(pid); if (!r) return []; var pg = pgOf(pid); return (live(solOf(pg)).attach || []).slice(); };
  function attachList(s) {
    var at = live(s).attach || []; if (!at.length) return null;
    return h("details", { class: "card small lp-attach", open: true }, h("summary", {}, "📎 پیوست‌های گفت‌وگو دربارهٔ همین مسئله (" + fa(at.length) + ")"),
      h("ul", {}, at.map(function (x) { return h("li", {}, x.url ? h("a", { href: x.url, target: "_blank", rel: "noopener" }, h("bdi", {}, x.name)) : h("bdi", {}, x.name), " · " + A.fdate(A.localDay ? A.localDay(x.at) : String(x.at).slice(0, 10))); })));
  }

  /* ---------- بازنگری (حل شد یا آگاهانه کنار گذاشتی) ---------- */
  var BKD = {};
  /* L2 (دورِ ۱۶): تازه‌کنندهٔ فهرستِ «کدام پرسش کمک کرد؟» ِ بازنگریِ باز — با هر ثبتِ سشنِ دستیار (achat) یک بار، پس از همان نوبت */
  var LB_LIVE = null;
  (function () { var put0 = S.put, tm = null; S.put = function (x) { var out = put0.apply(this, arguments);
    try { if (LB_LIVE && x && /^achat_/.test(String(x.id || ""))) { if (tm) clearTimeout(tm); tm = setTimeout(function () { tm = null; if (LB_LIVE) { try { LB_LIVE(); } catch (e) { console.error(e); } } }, 0); } } catch (e) { }
    return out; }; })();
  var DROPSRC = (A.WILL && A.WILL.DROPSRC) || [["thing", "از خودِ مسئله — دلیلش را دیده‌ام و سنجیده‌ام"], ["crit", "از حسِ پس از نقد یا شکست"], ["tired", "از خستگی"]];
  function usedQs(pg) { var o = []; ((pg.tut || {}).plan || []).forEach(function (e) { if (e && e.src === "live" && !e.skip && e.text && o.indexOf(e.q) < 0) o.push(e.q); }); return o; }
  /* تور ۱ (s11/s30): «کدام پرسش بیشتر کمک کرد؟» — پرسش‌های طرح، کارت‌هایی که واقعاً به کار رفتند، و پرسش‌هایی که دستیار در گفت‌وگوهای همین مسئله
     پرسید (سشن‌های achat با lprob = همین مسئله، یا سشنِ سازندهٔ آن؛ فقط خواندن) */
  function cardsUsed(r, s) {
    var L = live(s), g = s.g && s.g[1], o = [];
    if ((L.plan && Object.keys(L.plan.unused || {}).length) || L.steps.some(function (x) { return x.unknownAsk; })) o.push(["unused", "پرسشِ «از همهٔ داده‌ها استفاده کردی؟» (داده‌های به‌کارنرفته)"]);
    if (L.back) o.push(["back", "کار به عقب (فرض کن حل شده)" + ((L.back.chains || []).length > 1 ? " با شاخه‌های رقیب" : "")]);
    if (L.aux.length) o.push(["aux", "مسئلهٔ کمکی"]);
    if (L.related.some(function (x) { return x.carry; }) || (L.seen && L.seen.ans)) o.push(["rel", "مسئلهٔ مرتبط (همین مجهول را جایی دیده‌ای؟)"]);
    if (L.moves.length) o.push(["moves", "حرکت‌ها: " + L.moves.map(function (m) { return ((A.MOVES || {})[m.mv] || {}).fa || m.mv; }).join("، ")]);
    if (g && g.kit) o.push(["kit", "ابزارهای حدس (جدول، تفاضل‌ها، فرمول، رقیب‌ها، قیاس)"]);
    if ((L.suffLog || []).length) o.push(["suff", "پرسشِ «آیا شرط کافی است؟» (دوباره)"]);
    if ((L.rote || []).length) o.push(["rote", "ایستِ «پرسش‌ها را مکانیکی نخوان» و برگزیدنِ پرسشِ درست"]);
    return o;
  }
  /* (تاریخچه) دورهای ۲–۱۱: دروازهٔ «پرسش» واژهٔ پرسشی می‌خواست (QWORD) و سرِ پیش از «—» با HEADQ_RE/TAILREF_RE/headQ بریده یا نگه داشته می‌شد. از دورِ ۱۵
     (DECISIONS_R15 O1/O3) هر دو کنار رفت: جملهٔ پرسشی = جمله‌ای که به «؟» ختم می‌شود (هر شخص و فعل)، و سرِ پیش از «—» هرگز بریده نمی‌شود — پایین، qPassage. */
  /* دورِ ۱۲ (L5، s29 c23): «کدام پرسش کمک کرد؟» فقط پرسش‌های گفت‌وگو دربارهٔ **همین** مسئله — سشنی که پیش‌تر دربارهٔ چیزِ دیگری بود (مسئلهٔ باغچه) و بعد همین
     مسئله را ساخت (live_new)، فقط از پاسخِ سازنده به بعد؛ سشنی که بعدتر به مسئلهٔ دیگری رفت، فقط تا پیش از آن. لحظهٔ ساخت از خودِ رکورد (r.created، یا زمانِ درونِ شناسه) */
  function bornAt(r) { if (r.created) return String(r.created); var m = /^pb_l_([0-9a-z]+)[0-9a-z]{3}$/.exec(String(r.p.id || "")), n = m ? parseInt(m[1], 36) : NaN; return n > 1e12 && n < 1e14 ? new Date(n).toISOString() : ""; }
  /* (دورِ ۱۴: قاعدهٔ آغاز با N1 ِ پایین جایگزین شد؛ این شرح تاریخچه است) دورِ ۱۳ (M1، s29 c23، s30، s31، s36): یک قاعده برای هر راهی که مسئله موضوعِ سشن می‌شود — پنجرهٔ گفت‌وگوی مسئله از پیامی آغاز می‌شود که همین مسئله
     موضوعِ سشن شد و تا جایی است که سشن به موضوعِ دیگری رفت:
     • پاسخِ دستیاری که کنشش آن را ساخت یا با فرم ساخت/باز کرد (live_new، chat_invent، chat_solved، کلیکِ «ساختن» — بستنِ سشن در نوبتِ دستیار، lprobLog.ai)؛
     • رفتنِ سشن به آن (lprobAt / lprobLog بی نوبتِ دستیار) ⇒ نخستین پیامِ پس از آن؛
     • هیچ‌کدام معلوم نیست ⇒ لحظهٔ ساخت (r.created / زمانِ شناسه).
     مسئله‌ای که با chat_solved ساخته شد پیش از ثبت در همین گفت‌وگو حل و بازنگری شد (قاعدهٔ a27: «پس از بازنگریِ خودش») ⇒ از آغازِ سشن اگر پیش‌تر موضوعی نبود،
     وگرنه از نخستین پیامِ کاربر پس از آن موضوع که همین مسئله را نام برد. مسئلهٔ کنارگذاشته (chat_invent: dormant) موضوعِ سشن نشد ⇒ از پاسخِ سازنده فقط پرسشی
     که خودِ آن مسئله را نام می‌برد. پایان = رفتنِ سشن به مسئلهٔ دیگر (دفترِ lprobLog؛ برای سشنِ کهنهٔ بی دفتر: lprobAt و live_new ِ دیگر). */
  var CREATE_ACTS = ["live_new", "chat_invent", "chat_solved"], OPEN_ACTS = CREATE_ACTS.concat(["click", "go"]);
  function actsHas(m, L) { return !!m && m.role === "ai" && (m.actions || []).some(function (x) { return L.indexOf(x) >= 0; }); }
  function talkM(m) { return !!m && (m.role === "user" || m.role === "ai"); }
  function startAt(MS, t, ai) {
    var k = -1; for (var i = 0; i < MS.length; i++) if (talkM(MS[i]) && MS[i].at && String(MS[i].at) <= t) k = i;   // پیامِ بی زمان (رکوردِ کهنه) با لحظه سنجیده نمی‌شود
    if (k >= 0 && MS[k].role === "ai" && (ai === true || (ai == null && actsHas(MS[k], OPEN_ACTS)))) return k;
    /* بی کنشِ دستیار: نخستین پیامِ هم‌زمان یا پس از آن لحظه (پیامِ هم‌لحظه با رفتن، پس از رفتن نوشته شد) */
    var k2 = -1; for (var i2 = 0; i2 < MS.length; i2++) if (talkM(MS[i2]) && MS[i2].at && String(MS[i2].at) < t) k2 = i2;
    for (var j = k2 + 1; j < MS.length; j++) if (talkM(MS[j])) return j;
    return MS.length;
  }
  function creatIdx(MS, t) { var c = -1; if (t) MS.forEach(function (m, i) { if (actsHas(m, CREATE_ACTS) && m.at && String(m.at) <= t) c = i; }); return c; }
  /* دورِ ۱۴ (N1، s03/s07/s10/s11/s21/s23/s25/s29/s33/s35/s36/s37): یک قاعده، با **مرز** — نه با راهِ ساختن. موضوع‌های سشن = بسته شدن‌هایش (lprobLog؛ سشنِ
     کهنهٔ بی دفتر: lprobAt و live_new ِ دیگر) و ساختنِ همین مسئله در همین سشن (live_new / chat_solved — مسئلهٔ کنارگذاشتهٔ chat_invent موضوع نشد).
     پنجرهٔ P = از دیرترینِ {آغازِ سشن، لحظه‌ای که موضوعِ «دیگرِ» پیشین تمام شد} تا لحظه‌ای که سشن از P رفت. «تمام شد» = پیامِ رفتن: نخستین پیامِ کاربر
     پس از بسته شدنِ سشن به آن موضوعِ دیگر که همین P را نام می‌برد («باغچه تموم شد. حالا حوض: …»)؛ اگر چنین پیامی نیست، خودِ لحظهٔ بسته شدنِ سشن به P
     (startAt). پایانِ P = آغازِ موضوعِ دیگرِ بعدی با همین تعریف. بی موضوعِ دیگرِ پیشین ⇒ آغازِ سشن (پرسش‌های پیش از ساخت/ثبت، به هر راهی، مالِ همین مسئله‌اند). */
  /* نخستین پیامِ کاربر (تا پیامِ سازنده) که صورتِ مسئله را آورد — سهمِ واژه‌های **متمایزِ** صورت (toks یکتاست؛ تکرار شمرده نمی‌شود). صورتِ chat_solved را مدل
     بازنویسی می‌کند، پس آستانه نسبی است: نخستین پیامی که به سه‌چهارمِ بهترین هم‌پوشانی می‌رسد، به شرطی که بهترین دست‌کم ۴۰٪ باشد؛ وگرنه -1 (آغازِ پیشین می‌ماند —
     خطای نامتقارن: گزینه‌ای اضافه بی‌ضرر است، فهرستِ خالی نه). */
  function mentionIdx(MS, r, upto) {
    var st = toks(r.p.statement); if (st.length < 2) return -1;
    var sc = [], best = 0;
    for (var i = 0; i <= upto && i < MS.length; i++) { var m = MS[i]; if (!m || m.role !== "user") continue; var u = toks(m.text), f = st.filter(function (w) { return hit(w, u); }).length / st.length; sc.push([i, f]); if (f > best) best = f; }
    if (best < 0.4) return -1;
    for (var k = 0; k < sc.length; k++) if (sc[k][1] >= best * 0.75) return sc[k][0];
    return -1;
  }
  function msgWin(se, r) {
    var MS = se.msgs || [], pid = r.p.id, LG = (se.lprobLog || []).filter(Boolean), t0 = bornAt(r), only = {}, SUB = [], nmC = {};
    var namer = function (p) { if (nmC.hasOwnProperty(p)) return nmC[p]; var x = p === pid ? r : p ? rec(p) : null, pt = x && x.p ? toks([x.p.title, x.p.statement].join(" ")) : [];
      return (nmC[p] = pt.length ? function (m) { return !!m && m.role === "user" && toks(m.text).filter(function (w) { return hit(w, pt); }).length >= 2; } : null); };
    LG.forEach(function (e) { SUB.push({ p: e.p || "", i: startAt(MS, String(e.at || ""), e.ai) }); });
    if (!LG.length) {
      if (se.lprob && se.lprobAt) SUB.push({ p: se.lprob, i: startAt(MS, String(se.lprobAt), null) });
      else if (se.lprob === pid) SUB.push({ p: pid, i: t0 ? startAt(MS, t0, null) : 0 });
      lives().forEach(function (x) { if (x.p.id !== pid && x.sess === se.id && x.by === "assistant" && !x.dormant) { var cx = creatIdx(MS, bornAt(x)); if (cx >= 0) SUB.push({ p: x.p.id, i: cx }); } });
    }
    if (r.sess && se.id === r.sess) {
      var c = creatIdx(MS, t0);
      if (c >= 0 && r.dormant && r.by === "user") only[c] = true;   // chat_invent ِ کنارگذاشته: فقط پاسخِ سازنده، فقط پرسشی که خودِ آن را نام می‌برد
      else if (c >= 0) SUB.push({ p: pid, i: c });
      else if (!SUB.some(function (e) { return e.p === pid; })) SUB.push({ p: pid, i: t0 ? startAt(MS, t0, null) : 0 });
    }
    SUB.forEach(function (e, n) { e.n = n; });
    SUB.sort(function (x, y) { return x.i - y.i || x.n - y.n; });
    var begin = function (k) {
      var e = SUB[k], prev = null; for (var j = k - 1; j >= 0; j--) if (SUB[j].p !== e.p) { prev = SUB[j]; break; }
      if (!prev) return 0;
      var f = e.p ? namer(e.p) : null;
      if (f) for (var u = prev.i + 1; u <= e.i && u < MS.length; u++) if (f(MS[u])) return u;
      return e.i;
    };
    var W = [];
    SUB.forEach(function (e, k) { if (e.p !== pid) return; var nx = -1; for (var j = k + 1; j < SUB.length; j++) if (SUB[j].p !== pid) { nx = j; break; }
      W.push([begin(k), nx < 0 ? MS.length : begin(nx)]); });
    /* دورِ ۱۸ (RM6e، DECISIONS_R18؛ B·D4 s14): مسئله‌ای که در گفت‌وگو ساخته و بسته شد (chat_solved / chat_invent ِ همین سشن) پنجره‌اش از آغازِ سشن نیست، از
       **نخستین بار که کاربر صورتش را آورد** است (mentionIdx: واژه‌های **متمایزِ** صورت)؛ اگر چنین پیامی پیدا نشد، آغازِ پیشین می‌ماند (فهرستِ خالی
       بدتر از گزینهٔ اضافه است — پیروی از قاعدهٔ نامتقارنِ R5؛ DECISIONS «یا لحظهٔ ساخت» را این‌جا نرم کردیم چون صورتِ chat_solved بازنویسیِ مدل است). پرسش‌های تمرینِ روزِ پیش در همان سشن («بستهٔ ۹۶۰ گرمی») دیگر گزینهٔ مسئلهٔ «میانگینِ ۳۶ دانشجو» نیستند. */
    if (r.sess && se.id === r.sess && !(r.dormant && r.by === "user")) {
      var cC = creatIdx(MS, t0);
      if (cC >= 0 && actsHas(MS[cC], ["chat_solved", "chat_invent"])) {
        var m0 = mentionIdx(MS, r, cC);
        if (m0 >= 0) W = W.map(function (w) { return w[0] <= cC && cC < w[1] ? [Math.max(w[0], m0), w[1]] : w; });
      }
    }
    /* پرسشِ پاسخِ سازندهٔ مسئلهٔ کنارگذاشته که خودِ آن را نام می‌برد مالِ همان است، نه موضوعِ جاریِ سشن — «نام بردن» با واژه‌های عنوانش که در عنوانِ
       هم‌زادهای همان پاسخ نیستند (دو مسئلهٔ «… با جمعِ ۱۰» با «جمع» و «۱۰» از هم جدا نمی‌شوند) */
    var DM = lives().filter(function (x) { return x.sess === se.id && x.dormant && x.by === "user"; }).map(function (x) { return { id: x.p.id, c: creatIdx(MS, bornAt(x)), t: toks(x.p.title) }; }).filter(function (x) { return x.c >= 0; });
    var namesD = function (d, q) { var o = DM.filter(function (y) { return y.c === d.c && y.id !== d.id; }).reduce(function (a, y) { return a.concat(y.t); }, []), dt = d.t.filter(function (w) { return !hit(w, o); }), qt = toks(q);
      return dt.length > 0 && dt.filter(function (w) { return hit(w, qt); }).length >= Math.min(2, dt.length); };
    return function (mi, q) {
      var here = q == null ? [] : DM.filter(function (d) { return d.c === mi; });
      if (here.length && here.some(function (d) { return d.id !== pid && namesD(d, q); })) return false;
      if (only[mi]) return q == null || here.some(function (d) { return d.id === pid && namesD(d, q); });
      return W.some(function (w) { return mi >= w[0] && mi < w[1]; });
    };
  }
  /* دورِ ۱۵ (O1، DECISIONS_R15؛ جای شکستن به جمله و چسباندنِ دوباره — SPLIT_Q/joinKnown/refsBack/ownTail/XQ ِ دورهای ۱۲–۱۴ که هر دور الگوی تازه‌ای
     می‌خواست و الگوی بعدی را از دست می‌داد): هر پیامِ دستیار **حداکثر یک** گزینهٔ «کدام پرسش کمک کرد؟» می‌دهد — بخشِ پرسشیِ همان پیام. خطا نامتقارن
     است (پولیا؛ R5/F1): گزینهٔ کمی بلند بی‌ضرر است، تکهٔ بی‌مرجع یا پرسشی که بی‌صدا گم شود ایراد. پس پیش‌فرض «با هم نگه دار» است، نه «بشکن».
     • جمله: تا «؟ . ! :» ِ پیش از فاصله، یا سطرِ تازه — هرگز درونِ «…» (نقلِ کاربر یا عنوانِ صفحه جزءِ واژه‌های پرسش است).
     • جملهٔ پرسشی = به «؟» ختم می‌شود (هر شخص و هر فعل: «می‌کند؟»، «دادی؟»).
     • بخشِ پرسشی = رشتهٔ پیوستهٔ جمله‌های پرسشی، از آغازِ نخستینشان (سرِ پیش از «—»، «مثلاً»، «و»، «اگر» و معترضه همه در آن)؛ رشتهٔ پرسشیِ جدای دیگری
       در همان پیام به همان گزینه با « … » می‌پیوندد.
     • رشته‌ای که با ضمیر/پیوند/اشاره آغاز می‌شود (آن/این/اش/آنجا/همین/و/یا/مثلاً/اگر/«—»، «از آن»، «به آن») جملهٔ خبریِ پیش از خودش را — جای مرجع — هم می‌آورد.
     • فقط واژه/بندِ گفتمانی یا ستایشیِ آغاز («ولی»، «اما»، «آفرین،»، «عالی —») و نشانهٔ فهرست بریده می‌شود؛ «مثلاً»، «اگر»، «و» و سرِ پیش از «—» هرگز.
     دورِ ۱۶ (DECISIONS_R16 L1a–L1e) این را پالود: سرِ پیش از «:» هم می‌ماند مگر برچسبِ تنها باشد؛ «؟» ِ نقاب‌دار («؟۴۸۷؟») مرز نیست؛ رشتهٔ پرسشیِ جدای دوم
     گزینهٔ خودش است مگر با ضمیر/پیوند آغاز شود (پس «یک گزینه برای هر پیام» دیگر نیست)؛ مرجعِ ضمیرِ حدس/مجهول از رکورد؛ تکرارِ هم‌واژه یکی — پایین، qPassages و chatItems. */
  var QEND = /[؟?][»"')\]]*$/, DISC_HEAD = /^(?:(?:ولی|اما)(?:\s*[،,]|\s)|(?:خب|خوب|آفرین|عالی|باشه|درسته|احسنت)(?:\s*[،,!.]+|\s+[—–]))\s*/, BULLET_HEAD = /^(?:[-•*–—]+|[0-9]+[.)])\s*/;
  var ANA_W = ["آن", "این", "اش", "آنجا", "آن‌جا", "همانجا", "همان‌جا", "همینجا", "همین‌جا", "همین", "و", "یا", "مثلاً", "مثلا", "اگر"];
  /* ضمیرِ اشاره فقط وقتی برگشت است که خودش جای اسم نشسته باشد («آن را»، «به همین می‌رسی»، «از آن،»، پایانِ جمله) — صفتِ اشاره پیش از اسم («این گام …»،
     «کجا این شباهت می‌شکند») مرجعش را درونِ همان جمله دارد (دورِ ۱۴، N2؛ این‌جا فقط برای آغازِ رشته) */
  var DEM_W = ["آن", "این", "اون", "همین", "همان"], DEM_PRON_NEXT = /^(?:را|رو|که|هم|است|هست|نیست|بود|به|از|در|با|برای|تا|چه|چی|یعنی|ن?می)$/;
  function demBack(a) { var w = String(a || "").split(/\s+/).filter(Boolean);
    for (var i = 0; i < w.length; i++) { var c = w[i].replace(/[؟?،,.:!»«]+$/, ""); if (c === "اش") return true; if (DEM_W.indexOf(c) < 0) continue;
      if (c !== w[i] || i === w.length - 1) return true;
      if (DEM_PRON_NEXT.test(w[i + 1].replace(/[؟?،,.:!»«]+$/, ""))) return true; }
    return false; }
  /* دورِ ۱۶ (L1b، D·D1 s37): «؟» ِ چسبیده به رقم/حرف («؟۴۸۷؟»، «۳؟۵») نویسهٔ محوشده است، نه پایانِ جمله — واژه‌ای که «؟» ِ درونش پیش از نویسهٔ دیگری
     (نه فاصله، نه نشانهٔ بستن) آمده، سراسر نقاب است و هیچ «؟» اش جمله را نمی‌بندد */
  var MASK_RE = /[؟?][^\s»«"')\]،,.:;؛!؟?—–]/;
  function maskedAt(s, i) { var a = i, z = i; while (a > 0 && !/\s/.test(s.charAt(a - 1))) a--; while (z < s.length && !/\s/.test(s.charAt(z))) z++; return MASK_RE.test(s.slice(a, z)); }
  function qEnd(x) { var t = txt(x), m = /[؟?][»"')\]]*$/.exec(t); return !!m && !maskedAt(t, m.index); }
  function sentSplit(text) {
    var s = String(text == null ? "" : text), qOk = (s.match(/«/g) || []).length === (s.match(/»/g) || []).length, out = [], cur = "", dep = 0;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === "\n") { out.push(cur); cur = ""; dep = 0; continue; }
      if (qOk && ch === "«") dep++; else if (qOk && ch === "»" && dep > 0) dep--;
      cur += ch;
      if (!dep && /[؟?.!:]/.test(ch) && (i + 1 >= s.length || /\s/.test(s.charAt(i + 1))) && !(/[؟?]/.test(ch) && maskedAt(s, i))) { out.push(cur); cur = ""; }
    }
    out.push(cur);
    return out.map(txt).filter(Boolean);
  }
  /* دورِ ۱۶ (L1a): واحدهای پیام برای «کدام پرسش کمک کرد؟» — همان مرزهای sentSplit، با نشانِ نوعِ هر واحد: "head" = بندی که به «:» ختم می‌شود (سرِ پرسشِ
     بعدی، مگر برچسبِ تنها)، "quote" = واحدی که سراسر نقل‌قولِ «…؟» است (فکرِ بلندِ نقل‌شده، پرسشِ دستیار نیست؛ R15 D4 s30)، "" = جملهٔ عادی */
  function units(text) {
    var s = String(text == null ? "" : text), qOk = (s.match(/«/g) || []).length === (s.match(/»/g) || []).length, out = [], cur = "", dep = 0;
    var push = function (k) { var t = txt(cur); cur = ""; if (t) out.push({ t: t, k: k }); };
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i), closeQ = false;
      if (ch === "\n") { push(""); dep = 0; continue; }
      if (qOk && ch === "«") dep++; else if (qOk && ch === "»" && dep > 0) { dep--; closeQ = !dep; }
      cur += ch;
      if (dep || !(i + 1 >= s.length || /\s/.test(s.charAt(i + 1)))) continue;
      if (closeQ && /^«/.test(txt(cur)) && /[؟?.!]»$/.test(cur)) push("quote");
      else if (/[؟?.!:]/.test(ch) && !(/[؟?]/.test(ch) && maskedAt(s, i))) push(ch === ":" ? "head" : "");
    }
    push("");
    return out;
  }
  /* سرِ پیش از «:» = بندِ پیش از آن (پس از آخرین «؛» ِ همان واحد). برچسبِ تنها = فقط واژهٔ گفتمانی («حالا:»)، یا اسمِ «پرسش/سؤال» با تعیین‌گر و زنجیرهٔ
     اضافه‌اش و گروهِ حرف‌اضافه‌ای پس از آن، بی هیچ فعلی («یک پرسش:»، «اول یک پرسش:»، «یک پرسشِ دیگرِ بازنگری:»، «یک پرسش از همین فهرست:»، «همان پرسش از
     زاویهٔ دیگر:»، «یک پرسشِ دیگر پیش از سؤالِ بعد:») — هر سرِ دیگر («از آخر شروع کن:»، «پیش از رها کردنِ کلِ راه:»، «وارسی‌اش کن:») جزءِ پرسش است */
  var LBL_LEAD = ["و", "حالا", "پس", "اکنون", "اول", "خب", "خوب", "ولی", "اما"], LBL_DET = ["یک", "این", "همین", "همان", "دو", "سه", "اولین", "نخستین", "آخرین"],
    LBL_PREP = ["از", "پیش", "پس", "برای", "در", "درباره", "دربارهٔ", "با"], CONN_W = ["و", "یا", "مثلاً", "مثلا", "اگر", "یعنی"];
  function headClause(t) { var c = txt(t).replace(/[:：]$/, ""), k = c.lastIndexOf("؛"); return txt(k >= 0 ? c.slice(k + 1) : c); }
  /* دورِ ۱۷ (RC2d، DECISIONS_R17؛ D·7 s31/s33/s34/s38، C·V3 s25): برچسبِ تنها **ساختاری** است، نه واژه‌نامه‌ای — سری که بندِ پایانی‌اش (پس از آخرین «،»/«؛»)
     هیچ فعلی ندارد: نه فعلِ صرف‌شده («کرده‌ای»، «بردی»، «کن»، «می‌…»، «است»)، نه مصدر («رها کردنِ کلِ راه»). «یک قدم دقیق‌تر:»، «میانهٔ راه:»، «فقط یک چیز:»،
     «و یک پرسشِ آخر، کوتاه:»، «…، پس پرسشِ دیگری از همین فهرست:»، «پیش از آن:»، «با همین، سؤالِ بعدی:» همه برچسب‌اند (و بندِ فراگفتیِ پیش از «، پس» هم با
     سر می‌رود). خطا نامتقارن است: فعلِ ناشناخته سر را نگه می‌دارد (گزینهٔ کمی بلند بی‌ضرر است). بازشناسیِ فعل = ساختِ صرفی (پیشوندِ «می/نمی»، شناسه پس از
     ستاکِ گذشته، «ـه‌ای/ـه‌ام»، مصدر) + ردهٔ بستهٔ دستوری (رابط‌ها، همکردها و امرهای رایج) — نه داوریِ معنایی. bareLabelLex ِ دورِ ۱۶ قرنطینه ماند. */
  var COP_W = ["است", "نیست", "هست", "هستی", "هستند", "هستم", "هستیم", "بود", "بودی", "بودند", "بودم", "نبود", "نبودی", "شد", "شدی", "شدند", "نشد", "نشدی", "باشد", "باشی", "باشه", "باش", "بشود", "بشه", "شود", "شده", "توست", "اوست", "کجاست", "چیست", "کیست", "چیه", "کجاس", "تاست", "هاست"],
    LIGHT_W = ["کرد", "کردی", "کردم", "کردند", "کردیم", "کن", "بکن", "نکن", "کنی", "کنم", "کنیم", "کنید", "کند", "کنند", "بکنی", "بکنیم", "آمد", "اومد", "آمدی", "رفت", "رفتی", "گفت", "گفتی", "داد", "دادی", "زد", "زدی", "دید", "دیدی", "خورد", "برد", "بردی", "گرفت", "گرفتی", "داشت", "داشتی", "گذاشت", "گذاشتی", "ماند", "نوشت", "نوشتی", "رسید", "رسیدی", "پرسید", "خواند",
      "بده", "بدهید", "بزن", "بگیر", "بگذار", "بگو", "بگید", "بگویید", "بنویس", "ببین", "بخوان", "بخون", "بیازما", "بیاور", "بیا", "برو", "بپرس", "بسنج", "بشمار", "بساز", "بکش", "بمان", "بردار", "برگرد", "بگرد", "نگو", "نکن", "بدی", "بری", "بروی", "بکنی", "بزنی", "بگی", "بگویی",
      "دارم", "داری", "دارد", "داره", "دارند", "داریم", "خواهم", "خواهی", "خواهد", "توانی", "تونی"];
  function finiteW(w0, last, hasRa) {
    var w = String(w0 || "").replace(/[ي]/g, "ی").replace(/[ك]/g, "ک").replace(/[«»"'()،,.:؛!؟?]+/g, "");
    if (!w) return false;
    if (/^ن?می‌/.test(w) || w === "می" || w === "نمی") return true;   // «می‌کند»، «نمی‌دانی» (پیشوند با نیم‌فاصله؛ «میانه» نه)
    if (COP_W.indexOf(w) >= 0 || LIGHT_W.indexOf(w) >= 0) return true;
    if (/ه‌(?:ای|ام|ایم|اید|اند)$/.test(w) || /^(?:ای|ام|ایم|اید|اند)$/.test(w)) return true;   // ماضیِ نقلی: «کرده‌ای»، «ننوشته‌ای»
    if (/(?:[رینمواش]د|[فخسش]ت)(?:ی|م|یم|ید|ند)$/.test(w) && w.length >= 4) return true;   // ستاکِ گذشته + شناسه: «بردی»، «آمدی»، «شمردی» («بعدی» نه)
    if (/(?:[^\s]{2,})(?:دن|تن)ِ?$/.test(w) && w.length >= 4) return true;   // مصدر: «کردنِ»، «یافتن»
    if (last && hasRa && /^(?:ب|بی|ن)[^\s]{1,6}$/.test(w)) return true;   // امر در پایانِ بندِ مفعول‌دار: «… را بیازما»
    return false;
  }
  function verbal(seg) { var w = txt(seg).split(/\s+/).filter(Boolean), ra = w.some(function (x) { return /^(?:را|رو)$/.test(x.replace(/[،,]+$/, "")); });
    return w.some(function (x, i) { return finiteW(x, i === w.length - 1, ra); }); }
  function bareLabel(hd) {
    var t = txt(hd).replace(/^(?:[-•*–—]+|[0-9]+[.)])\s*/, ""); if (!t) return false;
    var segs = t.split(/[،,؛]/).map(txt).filter(Boolean); if (!segs.length) return true;
    /* فعلِ قابِ گفتن بی مفعول («حالا بگو:»، «بگید ببینم:») فقط پرسشِ بعد را معرفی می‌کند — سر، برچسب است؛ «همین را بگو:» (مفعول‌دار) نه */
    var ls = segs[segs.length - 1], lw = ls.split(/\s+/).filter(Boolean);
    if (!lw.some(function (x) { return /^(?:را|رو)$/.test(x); })) ls = lw.filter(function (x) { return !/^(?:بگو|بگید|بگویید|بگین|ببینم)$/.test(x.replace(/[،,]+$/, "")); }).join(" ");
    return !verbal(ls);
  }
  /* RC2e (دورِ ۱۷، A·D3 s01): سری که خودش می‌گوید همان پرسش تکرار می‌شود («همان پرسش:»، «باز هم همون سؤال:»، «سؤالم را تکرار کنم —»، «خب، دوباره:»،
     «یک بار دیگر می‌پرسم»، «سؤالم هنوز سر جاشه») قاب است، نه پرسش: می‌رود، و گزینه با پرسشِ پیشینِ هم‌موضوع یکی می‌شود. «همان پرسش از زاویهٔ دیگر» (پرسشِ
     تازه از زاویهٔ تازه؛ کنترلِ R16) و «پرسشم را عوض می‌کنم» قاب نیستند؛ «همان پرسش با بیانی دیگر» (همان، به واژه‌های دیگر) هست. */
  var REP_FRAME = [/(?:^|\s)(?:همان|همون|همین)\s+(?:پرسش|سوال|سؤال)(?:ی)?(?:\s+(?:قبلی|پیشین|قبل|بالا))?(?:\s+(?:با|به)\s+(?:بیان|زبان|واژه|کلمه|عبارت|لحن)\S*\s+(?:دیگر|دیگه|تازه))?\s*(?:$|[:،,—–]|\s+(?:را|رو)\s)/,
    /(?:پرسش|سوال|سؤال)(?:م|ام)\s+(?:(?:را|رو)\s+)?(?:تکرار|دوباره|هنوز|باز)/, /تکرار\s+(?:کنم|می\s*کنم|میکنم)/,
    /(?:^|[\s،,])(?:دوباره|باز\s+هم|یک\s+بار\s+دیگر|یه\s+بار\s+دیگه)(?:\s+(?:می\s*پرسم|میپرسم|بپرسم))?(?:\s*[،,][^:]*)?\s*$/];
  function repFrame(t) { var n = norm(txt(t).replace(/[:：]\s*$/, "")).replace(/\s+/g, " ").trim(); return !!n && REP_FRAME.some(function (re) { return re.test(n); }); }
  /* دورِ ۱۸ (RM6b، DECISIONS_R18؛ A·N1 s01): سرِ بی‌فعل فقط وقتی می‌رود که پرسشِ باقی‌مانده خودبسنده است. می‌ماند وقتی مرجعِ پرسش در خودِ سر است:
     • نشانگرِ گزینه/راه: «گزینهٔ ج»، «راهِ الف»، «پیشنهادِ دوم» (اسم + حرفِ گزینه یا عددِ ترتیبی)؛
     • نامِ نمادین یا عدد: «مثلثِ ABC»، «با فرضِ n زوج»، «مرحلهٔ ۲»؛
     • حرفِ موضوع: «دربارهٔ …»، «در موردِ …»، «راجع به …»، «در خصوصِ …» (موضوعی را نام می‌برد که پرسش درباره‌اش است)؛
     • «مسئلهٔ X» ِ نام‌دار («برای مسئلهٔ دومینوها:») یا اشاره + اسم («آن ستون»)؛
     • یا خودِ پرسش ضمیرِ اشاره/پیوستهٔ سوم‌شخص دارد («به آن»، «‌اش») که جز سر مرجعی ندارد.
     اسم‌های گفتمانی/فراگفتی (پرسش، سؤال، قدم، گام ِ بی شماره، چیز، نکته) نام‌دار نیستند: «یک پرسشِ دیگر:»، «حالا یک قدم عقب‌تر:»، «پیش از گامِ بعد:» می‌روند. */
  var HREF_LET = /(?:گزینه|راه|روش|حالت|پیشنهاد|طرح|مورد|فرض|مرحله|بند|شکل|نمودار|جدول|مسئله|گام)(?:\u0654|\u0650|ی|‌ی)?\s+(?:الف|ب|پ|ت|ج|د|اول|اولی|دوم|دومی|سوم|سومی|چهارم|پنجم|یکم|[0-9۰-۹]+|[a-z])(?=[\s،,:؛)]|$)/i,
    HREF_OPT = /(?:^|\s)گزینه/, HREF_LAT = /[A-Za-z0-9۰-۹]/, HREF_TOPIC = /(?:^|\s)(?:درباره(?:\u0654|ی|‌ی)?|در\s*مورد(?:\u0650)?|درمورد|راجع\s+به|در\s+خصوص(?:\u0650)?)\s+\S/,
    HREF_PROB = /(?:^|\s)مسئله(?:\u0654|ی|‌ی)\s+(?!بعد|بعدی|دیگر|دیگری|تازه|جدید)\S{2,}/, HREF_DEM = /(?:^|\s)(?:آن|این|اون|همین|همان|همون)\s+(?!(?:را|رو|که|هم|است|هست|به|از|در|با|برای|تا|پرسش|سؤال|سوال|قدم|چیز|نکته|بار|دفعه|مرتبه|جا|طور|حالا|الان|وقت|فهرست|لیست|گذشته|ترتیب|صورت|حال)(?:[\s،,:؛\u0650\u0654ی]|$))[آ-ی]{2,}/;
  function headRef(hd, q) {
    var t = txt(hd).replace(/[:：]\s*$/, ""); if (!t) return false;
    if (HREF_OPT.test(t) || HREF_LET.test(t) || HREF_LAT.test(t) || HREF_TOPIC.test(t) || HREF_PROB.test(t) || HREF_DEM.test(t)) return true;
    /* ضمیرِ پرسش فقط وقتی سر را نگه می‌دارد که سر نامزدِ مرجع دارد: اسمی جز واژه‌های فراگفتی («یک پرسش:» مرجعی نمی‌دهد) */
    var qq = txt(q || ""); if (!qq) return false;
    var hw = norm(t).split(/[\s،,؛]+/).filter(function (x) { return x.length >= 3 && !/^(?:پرسش|سوال|سؤال|قدم|چیز|نکته|فهرست|لیست|حالا|پیش|بعد|قبل|برای|درباره|همین|همان|همون|اکنون|اول|آخر|دیگر|دیگری|کوتاه|بعدی|یک|این|اون|آن)/.test(x); });
    if (!hw.length) return false;
    if (/\u200cاش(?=[\s؟?،,—–:]|$)/.test(qq)) return true;
    var w = qq.split(/\s+/).map(function (x) { return x.replace(/[؟?،,.:!»«]+$/, ""); });
    return w.some(function (x, i) { return /^(?:آن|اون)$/.test(x) && (i === w.length - 1 || DEM_PRON_NEXT.test(w[i + 1] || "") || /^(?:اطمینان|مطمئن)/.test(w[i + 1] || "")); }) || /(?:^|\s)به\s+(?:آن|اون)(?=\s|[؟?]|$)/.test(qq);
  }
  function bareLabelLex(hd) {   // قرنطینه (دورِ ۱۶، L1a): برچسبِ تنها با واژه‌نامهٔ «پرسش/سؤال» — جای آن bareLabel ِ ساختاری
    var w = txt(hd).replace(/^(?:[-•*–—]+|[0-9]+[.)])\s*/, "").split(/\s+/).filter(Boolean).map(function (x) { return x.replace(/[،,]+$/, ""); }), i = 0;
    while (i < w.length && LBL_LEAD.indexOf(w[i]) >= 0) i++;
    if (i >= w.length) return w.length > 0;
    if (LBL_DET.indexOf(w[i]) >= 0) i++;
    if (i >= w.length || !/^(?:پرسش|سؤال|سوال)/.test(w[i])) return false;
    while (/[ِٔ]$/.test(w[i]) && i + 1 < w.length) i++;
    i++;
    return i >= w.length || LBL_PREP.indexOf(w[i]) >= 0;
  }
  function connStart(hd) { var t = txt(hd); if (/^[—–]/.test(t)) return true; var f = (t.split(/\s+/)[0] || "").replace(/[،,]+$/, ""); return CONN_W.indexOf(f) >= 0; }
  /* RC2d (دورِ ۱۷، D·8 s36): پیوندِ گفتمانیِ «حرف‌اضافهٔ مرکب + ضمیرِ اشاره» در آغازِ جمله («پیش از آن،»، «به جای آن،»، «علاوه بر این،»، «در کنارِ این،»،
     «از این گذشته،») به جریانِ گفت‌وگو برمی‌گردد، نه به اسمی در جملهٔ پیش — گزینه بی آن خواناست و آن را نمی‌کشد (سرِ «:» ِ همین‌ها برچسبِ بی‌فعل است).
     «پیش از آنکه/اینکه …» (حرفِ ربط) و «بعد از ضربِ …» (مفعولِ صریح) دست نمی‌خورند. قابِ «بگو …؟» هم پیش از پرسشِ درونه‌ای (سه واژه یا بیشتر) می‌رود. */
  var ANA_LEAD = /^(?:(?:(?:پیش|بعد|پس|قبل|غیر)\s+از|علاوه\s+بر|به[\s\u200c]*جای\u0650?|در\s+کنار\u0650?|در\s+ادامه(?:\u0654|ی)?|با\s+وجود\u0650?)\s+(?:آن|این|اون|همین|همان|همون)|از\s+(?:این|آن|اون)\s+گذشته)\s*[،,]\s*/,
    SAY_LEAD = /^(?:بگو|بگید|بگویید|بگین)(?:\s+(?:ببینم|که))?\s+(?=(?:\S+\s+){2,}\S)/;
  function cleanHead(t) { var o = txt(t), pv; do { pv = o; o = o.replace(BULLET_HEAD, "").replace(DISC_HEAD, "").replace(ANA_LEAD, "").replace(SAY_LEAD, ""); } while (o !== pv); return o; }
  function anaStart(raw) {
    var t = txt(raw); if (/^[—–]/.test(t)) return true;
    var w = cleanHead(t).split(/\s+/).filter(Boolean), c = function (x) { return String(x || "").replace(/[؟?،,.:!»«]+$/, ""); };
    if (!w.length) return false;
    var k = /^(?:از|به|در|با|برای|تا)$/.test(c(w[0])) ? 1 : 0, f = c(w[k]);
    if (DEM_W.indexOf(f) >= 0) return demBack(w.slice(k, k + 2).join(" "));   // «این گام …» صفت است، «از آن،» ضمیر
    if (!k && /‌اش$/.test(f)) return true;   // ضمیرِ پیوسته در واژهٔ نخست («نتیجه‌اش را …؟» ⇐ «اگر مسئلهٔ مرتبطی داری:»)
    return !k && ANA_W.indexOf(f) >= 0;
  }
  /* تنها برچسبِ ستایش/تأییدِ پرسشی («آفرین، خیلی خوب؟»، «درسته؟»، «ادامه بده؟») پرسش نیست — همان استثنای ستایشیِ پیشین (دورِ ۲، s37؛ test_tour1_r2_live R8) */
  var RHET_W = ["خیلی", "خوب", "خوبه", "عالی", "آفرین", "درسته", "درست", "باشه", "احسنت", "ادامه", "بده", "بدی", "نه", "آره", "بله", "دیگه", "هست"];
  function rhetQ(x) { var t = toks(cleanHead(x)); return t.length > 0 && t.every(function (w) { return RHET_W.indexOf(w) >= 0; }); }
  /* دورِ ۱۶ (L1c، جای «یک گزینه برای هر پیام» ِ R15 O1؛ A·F2 s03): بخش‌های پرسشیِ یک پیام — [{ t: متنِ گزینه، qs: جمله‌های پرسشی (برای کلید)، pre: متنِ
     پیش از آن در همان پیام (برای مرجعِ L1d) }]. رشتهٔ پیوستهٔ پرسش‌ها یک گزینه است؛ رشتهٔ پرسشیِ دیگری که جملهٔ ناپرسشی (یا سرِ «:» ِ خودش) از اولی جدایش
     کرده گزینهٔ خودش است، مگر با ضمیر/پیوند آغاز شود (بی سر: anaStart ِ همان پرسش؛ با سر: سری که با پیوند آغاز می‌شود — «یعنی …:») — آن‌گاه با « … »
     به گزینهٔ پیشین می‌پیوندد. سرِ پیش از «:» (L1a) همیشه با پرسشش می‌آید، مگر برچسبِ تنها باشد. */
  /* ---------- دورِ ۱۷ (RC2b): پرسش‌های بازنگریِ خودِ گفت‌وگو ----------
     «کدام پرسش (از پرسش‌های من) کمک کرد / به کارت آمد / راه را باز کرد / مفیدتر بود؟» (پرسشی دربارهٔ **پرسش‌ها**، با پرسش‌واژه و فعلِ گذشته — «کدام پرسشِ پولیا
     این‌جا به کار می‌آید؟» و «کدام فرض به کار آمد؟» نه) و پرسشِ سلیقه (لذت/سلیقه، یا «دوست داشتی/خوشت آمد/چطور بود» دربارهٔ **نوعِ** مسئله — «دوست داری از n=1 شروع
     کنی؟» نه). به‌علاوهٔ هر پرسشی که a27 به‌عنوانِ پرسشِ بازنگری صادر می‌کند (نشانِ صادرشده: ASSIST.LB_META_QS / lbMetaQs() / LB_BEST_Q / LB_TASTE_Q — متن کپی نمی‌شود). */
  var META_Q_N = /(?:پرسش|سوال|سؤال)/, META_WH = /(?:کدام|کدوم|چه\s+(?:پرسش|سوال|سؤال))/,
    META_PAST = /(?:کمک\S*\s+(?:کرد|کردند|کرده)(?=[\s؟?.!،,]|$)|به\s+(?:کار|درد)\S*\s+(?:آمد|اومد|امد|خورد|رفت)(?=[\s؟?.!،,]|$)|باز\s+کرد(?=[\s؟?.!،,]|$)|مفید\S*\s+بود(?=[\s؟?.!،,]|$))/,
    TASTE_IN = /(?:لذت|سلیقه)/, TASTE_LIKE = /(?:دوست\s*(?:داشتی|نداشتی|داری|دارید|داشتید)|خوش\S*\s+(?:می\s*)?(?:آید|اید|یاد|میاد|آمد|اومد|امد|نیامد|نیومد|نمیاد)|چطور\s+بود|چه\s*طور\s+بود|چگونه\s+بود)/, TASTE_KIND = /(?:نوع|جور|مدل|دسته|شاخه|سبک)/;
  function lbMarks() {
    var AS = A.ASSIST || {}, o = [], add = function (x) { if (typeof x === "string" && txt(x)) o.push(x); else if (Array.isArray(x)) x.forEach(add); };
    add(AS.LB_META_QS); add(AS.LB_BEST_Q); add(AS.LB_TASTE_Q); try { if (typeof AS.lbMetaQs === "function") add(AS.lbMetaQs()); } catch (e) { }
    return o;
  }
  function lbMetaQ(t) {
    var n = norm(t).replace(/\s+/g, " ");
    if (META_Q_N.test(n) && META_WH.test(n) && META_PAST.test(n)) return true;
    if (TASTE_IN.test(n) || (TASTE_LIKE.test(n) && TASTE_KIND.test(n))) return true;
    return lbMarks().some(function (q) { return qMatch(t, q) >= 1; });
  }
  A.liveLbMetaQ = lbMetaQ;
  /* ---------- دورِ ۱۷ (RC2c): «(حدسِ تو: …)» فقط از حدسی که **همان پیام** نقل کرد ----------
     جملهٔ حدس = جمله‌ای که نقلِ «…» (یا "…") دارد و آن را به کاربر نسبت می‌دهد («حدس…»، «گفتی»، «نوشتی»، «می‌گویی»، «ادعا»). نقلِ برگزیده: نقلِ چسبیده به
     «حدس…» («حدسِ «…»»)، وگرنه آخرین نقلِ پیش از نشانه (««۸۰۰ هزار» … حدسی است»)، وگرنه آخرین نقلِ پس از آن («اول گفتی «۶» و بعد «۸»» ⇒ «۸»). بی نقل،
     جمله‌ای که «حدس» دارد و عدد/فرمول: همان عدد. حدسِ ثبت‌شدهٔ رکورد هرگز پیش‌فرض نیست (A·D2 s01/s09، B·D1 s11d، C·V1 s21/s28) — فقط وقتی پیامِ دستیار نشانِ
     گزارشِ مدل در همان نوبت را دارد (m.guess = {text} یا {g: شمارهٔ حدسِ ثبت‌شده}؛ قراردادِ coach_state.guess ِ a27). */
  var GQ_MARK = /حدس|گفتی|نوشتی|گفته[\s\u200c]?ای|می[\s\u200c]?(?:گی|گویی)(?:\s|$)|ادعا/;
  function quotesIn(s) {
    var o = [], dep = 0, st = -1;
    for (var i = 0; i < s.length; i++) { var c = s.charAt(i); if (c === "«") { if (!dep) st = i; dep++; } else if (c === "»" && dep > 0) { dep--; if (!dep) o.push({ a: st, z: i + 1, t: txt(s.slice(st + 1, i)) }); } }
    var re = /"([^"\n]{1,200})"/g, m; while ((m = re.exec(s))) if (!o.some(function (q) { return m.index >= q.a && m.index < q.z; })) o.push({ a: m.index, z: m.index + m[0].length, t: txt(m[1]) });
    return o.filter(function (q) { return q.t; }).sort(function (x, y) { return x.a - y.a; });
  }
  function guessQuote(sen) {
    var s = String(sen || ""), Q = quotesIn(s), mk = GQ_MARK.exec(s);
    if (!mk) return "";
    if (!Q.length) { if (!/حدس/.test(s)) return ""; var nm = s.match(/[0-9۰-۹][0-9۰-۹٫.,\/×^²]*/g); return nm ? nm[nm.length - 1].replace(/[.,]+$/, "") : ""; }
    var gi = s.search(/حدس\S*\s*\(?\s*[«"]/); if (gi >= 0) { var q1 = Q.filter(function (q) { return q.a > gi; })[0]; if (q1) return q1.t; }
    var before = Q.filter(function (q) { return q.z <= mk.index; }); if (before.length) return before[before.length - 1].t;
    return Q[Q.length - 1].t;
  }
  var REF_DEM = /(?:^|\s)(?:این|همین|همان|آن|اون|همون)(?=[\s،,؟?]|$)/, REF_CL = /(?:\u200cاش|[^\s]ش)(?=[\s؟?،,—–:]|$)/;
  /* ---------- دورِ ۱۸ (RM4 a/b، DECISIONS_R18؛ A·N2 s03/s04/s05، B·D2 s12/s18، C·W6 s24) ----------
     «(حدسِ تو: …)» با **هویت**، نه با نزدیکی: guessQuote هر «…» ِ کنارِ «حدس» را برمی‌داشت — برچسبِ خودِ سامانه («ناتمام — اکتشافی»)، واقعیتِ گزارش‌شده
     («دو سال»)، مَثَل («حدس بزن، ولی حدست را بیازما») — و m.guess روی هر گزینهٔ اشاره‌دار/ضمیردارِ کلِ پیام می‌نشست. حالا یادداشت فقط وقتی هست که:
     • پیامِ دستیار m.guess = { text | g, q } دارد (مربی از coach_state.guess ِ سنجیده می‌نویسد؛ g = متنِ حدس یا شمارهٔ حدسِ ثبت‌شدهٔ solve.g)؛
     • q (پرسشی که حدس را می‌آزماید) عیناً در همان پیام هست، و یادداشت **فقط** روی گزینه‌ای می‌نشیند که از q ساخته شد (اگر q در رشته‌ای از چند پرسش است،
       q گزینهٔ خودش می‌شود — chatItems)؛ بی q ⇒ بی یادداشت (m.guess ِ کهنهٔ بی q هم)؛
     • متنِ حدس در **پیامِ کاربر** (پیش از همان پیام در همان سشن) آمده باشد — یا حدسِ ثبت‌شدهٔ خودِ مسئله باشد.
     guessForR17 و guessQuote/semiSplit (مسیرِ نقلِ پیامِ دستیار) قرنطینه‌اند (docs/overhaul/REMOVAL_CANDIDATES.md). */
  function nzq(x) { return norm(String(x || "")).replace(/[\s«»"'()،,.:؛!؟?…]+/g, ""); }
  function gqOf(m) { var mg = m && m.guess; if (!mg || typeof mg !== "object") return ""; var q = txt(mg.q || ""); return q && nzq(q).length >= 4 && nzq(m.text).indexOf(nzq(q)) >= 0 ? q : ""; }
  function optHasQ(P, q) { var nq = nzq(q), nt = nzq(P.t); if (!nq) return false; if (nt.indexOf(nq) >= 0) return true; return (P.qs || []).some(function (x) { var nx = nzq(x); return nx.length >= 6 && nq.indexOf(nx) >= 0; }); }
  function userSaid(g, MS, mi) {
    var ng = nzq(g), nums = (norm(g).match(/\d+(?:[.\/]\d+)?/g) || []), tg = toks(g);
    return (MS || []).slice(0, mi == null ? (MS || []).length : mi).some(function (u) {
      if (!u || u.role !== "user") return false;
      var nu = nzq(u.text); if (ng && nu.indexOf(ng) >= 0) return true;
      var un = norm(u.text).match(/\d+(?:[.\/]\d+)?/g) || [], tu = toks(u.text);
      if (nums.length && !nums.every(function (n) { return un.indexOf(n) >= 0; })) return false;
      var hitN = tg.filter(function (w) { return hit(w, tu); }).length;
      return (nums.length && !tg.filter(function (w) { return !/^\d/.test(w); }).length) || (tg.length && hitN * 5 >= tg.length * 3);
    });
  }
  function guessFor(P, m, s0, MS, mi) {
    var q = gqOf(m); if (!q || !optHasQ(P, q)) return "";
    var mg = m.guess, rg = mg.g != null && /^\d+$/.test(String(mg.g)) && s0 && s0.g && s0.g[mg.g] && s0.g[mg.g].guess ? txt(s0.g[mg.g].guess) : "";
    var gt = txt(mg.text || (typeof mg.g === "string" && !/^\d+$/.test(mg.g) ? mg.g : "") || "");
    if (gt && userSaid(gt, MS, mi)) return gt;
    return rg;   // حدسِ ثبت‌شدهٔ خودِ مسئله (از فرمِ صفحه یا گزارشِ سنجیدهٔ پیشین)
  }
  function guessForR17(P, m, s0) {   // قرنطینه (دورِ ۱۸، RM4): یادداشت از نزدیکیِ نقل/اشاره
    var t = P.t; if (quotesIn(t).length) return "";   // مرجع درونِ خودِ گزینه است
    var dg = DEM_GUESS.test(t) || /حدسی\s+گفتی/.test(t), trig = dg || REF_DEM.test(t) || REF_CL.test(t); if (!trig) return "";
    var mg = m && m.guess; if (mg) { var gt = typeof mg === "string" ? mg : mg.text || (mg.g != null && s0 && s0.g && s0.g[mg.g] && s0.g[mg.g].guess) || ""; if (txt(gt)) return txt(gt); }
    var SS = sentSplit(P.pre || "").reverse();
    for (var i = 0; i < SS.length; i++) { var g = guessQuote(SS[i]); if (g) return g; if (!dg && quotesIn(SS[i]).length) return ""; }
    return "";
  }
  /* RC2c: بندِ خبریِ حدس پیش از «؛» ِ یک جملهٔ پرسشی (««فیل اضافه است» را حدس زدی؛ این حدس را …؟») جملهٔ خودش است — جایش را یادداشتِ «(حدسِ تو: …)» می‌گیرد */
  function semiSplit(U) {
    var o = [];
    U.forEach(function (u) {
      if (u.k || !qEnd(u.t)) { o.push(u); return; }
      var s = u.t, dep = 0, k = -1; for (var i = 0; i < s.length; i++) { var c = s.charAt(i); if (c === "«") dep++; else if (c === "»" && dep > 0) dep--; else if (c === "؛" && !dep) k = i; }
      var L = k > 0 ? txt(s.slice(0, k + 1)) : "", R = k > 0 ? txt(s.slice(k + 1)) : "";
      if (L && R && quotesIn(L).length && guessQuote(L)) { o.push({ t: L, k: "" }); o.push({ t: R, k: "" }); } else o.push(u);
    });
    return o;
  }
  /* keep(جملهٔ پرسشی) ⇐ فقط برای پاسخِ سازندهٔ مسئلهٔ کنارگذاشته (قاعدهٔ نام بردن، M1 — همان که بود، جمله‌به‌جمله): جملهٔ نگه‌نداشته رشته را می‌بُرد */
  function qPassages(text, keep) {
    var U = units(text), runs = [], out = [];   /* دورِ ۱۸ (RM4a): semiSplit (بریدنِ بندِ «حدس زدی؛» با guessQuote) دیگر خوانده نمی‌شود — گزینه نقلِ خودش را کامل دارد */
    U.forEach(function (u, i) {
      if (u.k === "head") { u.h = headClause(u.t); u.rep = repFrame(u.t); u.lab = u.rep || (bareLabel(cleanHead(u.h)) && !headRef(u.h, U[i + 1] && !U[i + 1].k ? U[i + 1].t : "")); }
      var pv = i > 0 && U[i - 1].k === "head" ? U[i - 1] : null;
      /* RC2b (دورِ ۱۷): پرسشِ بازنگریِ خودِ گفت‌وگو («کدام پرسش کمک کرد؟»، «سلیقه») هرگز گزینهٔ «کدام پرسش کمک کرد؟» نیست — با سرِ «:» اش هم سنجیده می‌شود */
      u.meta = !u.k && qEnd(u.t) && (lbMetaQ(u.t) || (!!pv && lbMetaQ(pv.t + " " + u.t)));
      u.q = !u.k && qEnd(u.t) && !u.meta && !rhetQ(u.t) && (!keep || keep(cleanHead(u.t)));
    });
    for (var i = 0; i < U.length; i++) if (U[i].q) { if (i && U[i - 1].q) runs[runs.length - 1].push(i); else runs.push([i]); }
    var stmt = function (k) { return k >= 0 && !U[k].q && !U[k].k && !qEnd(U[k].t); };
    runs.forEach(function (rn) {
      var a = rn[0], hd = a > 0 && U[a - 1].k === "head" && !U[a - 1].lab ? U[a - 1] : null, b = hd ? a - 1 : a, rp = a > 0 && U[a - 1].k === "head" && !!U[a - 1].rep;
      var seg = rn.map(function (j) { return U[j].t; }), qs = rn.map(function (j) { return cleanHead(U[j].t); }).filter(Boolean);
      if (hd) seg.unshift(hd.h + ":");
      var pi = b - 1; if (!hd && pi >= 0 && U[pi].lab) pi--;
      /* سرِ «:» خودش بندِ کامل است: فقط ضمیر/اشاره در آغازش جملهٔ پیش را می‌آورد، نه پیوندِ شرطی/افزایشی («اگر مسئلهٔ مرتبطی داری:» بسنده است؛ R4 E5d) */
      if (stmt(pi) && (hd ? anaStart(hd.h) && !connStart(hd.h) : anaStart(U[a].t))) { seg.unshift(U[pi].t); b = pi; }
      seg[0] = cleanHead(seg[0]);
      var t = seg.filter(Boolean).join(" ");
      if (!t) return;
      if (out.length && (hd ? connStart(hd.h) : anaStart(U[a].t))) { var L = out[out.length - 1]; L.t += " … " + t; L.qs = L.qs.concat(qs); }
      else out.push({ t: t, qs: qs, rep: rp || repFrame(U[a].t.split(/\s[—–]\s/)[0] || ""), pre: U.slice(0, b).map(function (u) { return u.t; }).join(" ") });
    });
    return out;
  }
  /* ---------- دورِ ۱۹ (RN5، DECISIONS_R19؛ A·D2 s02، D·5 s31) ----------
     جدا کردنِ q (پرسشی که حدس را می‌آزماید) از رشتهٔ چندپرسشی: qSplitR18 همیشه [بقیه، q] برمی‌گرداند — ترتیبِ گفت‌وگو وارونه می‌شد («کدام حالتِ خاص … ردش
     کند؟» پیش از «حدسی گفتی — چطور می‌آزمایی‌اش؟»، «ـش» بی مرجع) — و تکهٔ توضیحیِ q («… می‌آزمایی‌اش؟ با کدام وارسی یا حالتِ خاص؟») گزینهٔ یتیمِ جدا می‌شد.
     حالا: پرسشِ بی‌فعل (verbal ِ همین فایل؛ بی «اگر …»، که پرسشِ تازه‌ای است) پرسشِ کامل نیست و به پرسشِ پیش از خودش می‌چسبد؛ بریدن فقط میانِ دو پرسشِ
     کامل؛ تکه‌ها به همان ترتیبِ پیام می‌مانند؛ سر/پیش‌درآمدِ گزینه با نخستین تکه. اگر q پرسشِ نادرستی را نام برد، همان را نام برده — نه جابه‌جایی، یادداشت
     فقط روی همان (تصمیمِ هماهنگ‌کننده). */
  function fullQ(x) { var t = cleanHead(x).replace(/[؟?]+\s*$/, ""); return /^(?:و\s+)?(?:اگر|اگه)\s/.test(t) || verbal(t); }
  function anaQ(x) { var t = norm(String(x || "")).replace(/[‌]/g, " "); return /[آ-ی]ش\s*(?:(?:می\s*)?(?:کن(?:د|ی|ید|م|ه)?|بکن(?:د|ی)?|کرد|زن(?:د|ی)|ده(?:د|ی)?))(?=[\s؟?،,.!]|$)/.test(t) && !/^(?:و\s+)?(?:اگر|اگه)\s/.test(t); }
  A.liveAnaQ = anaQ;
  function qSplit(P, gq) {
    if ((P.qs || []).length < 2 || !optHasQ(P, gq)) return [P];
    var nq = nzq(gq), isIn = function (x) { var nx = nzq(x); return !!nx && (nq.indexOf(nx) >= 0 || nx.indexOf(nq) >= 0); };
    var G = [];
    /* دورِ ۲۰ (RO9، A·A17): پرسشی که مفعولش ضمیرِ پیوسته به پرسشِ پیشین است («کدام حالتِ خاص … ردش کند؟») از همان پرسش جدا نمی‌شود */
    P.qs.forEach(function (x, i) { if (i > 0 && (!fullQ(x) || anaQ(x)) && G.length) G[G.length - 1].qs.push(x); else G.push({ qs: [x] }); });
    G.forEach(function (g) { g.in = g.qs.some(isIn); });
    var M = []; G.forEach(function (g) { var L = M[M.length - 1]; if (L && L.in === g.in) L.qs = L.qs.concat(g.qs); else M.push({ in: g.in, qs: g.qs.slice() }); });
    if (M.length < 2 || !M.some(function (g) { return g.in; })) return [P];
    /* متنِ هر تکه از خودِ P.t، به ترتیب: هر پرسش را در P.t پیدا کن؛ پیش‌درآمدِ پیش از نخستین پرسش با تکهٔ اول می‌رود */
    var t = P.t, pos = 0, cut = [];
    P.qs.forEach(function (x) { var k = t.indexOf(x, pos); if (k < 0) k = pos; cut.push(k); pos = k + x.length; });
    var o = [], qi = 0;
    M.forEach(function (g, gi) { var a = gi === 0 ? 0 : cut[qi], z = gi === M.length - 1 ? t.length : cut[qi + g.qs.length]; qi += g.qs.length;
      o.push({ t: txt(t.slice(a, z)), qs: g.qs, rep: gi === 0 ? P.rep : false, pre: P.pre }); });
    return o.filter(function (x) { return x.t; });
  }
  function qSplitR18(P, gq) {   // قرنطینه (دورِ ۱۹، RN5): [بقیه، q] — ترتیب وارونه و تکهٔ توضیحیِ یتیم
    if ((P.qs || []).length < 2 || !optHasQ(P, gq)) return [P];
    var nq = nzq(gq), IN = P.qs.filter(function (x) { var nx = nzq(x); return nx && (nq.indexOf(nx) >= 0 || nx.indexOf(nq) >= 0); });
    if (!IN.length || IN.length === P.qs.length) return [P];
    var OUT = P.qs.filter(function (x) { return IN.indexOf(x) < 0; }), rest = P.t; IN.forEach(function (x) { rest = rest.replace(x, " "); });
    return [{ t: txt(rest), qs: OUT, rep: P.rep, pre: P.pre }, { t: IN.join(" "), qs: IN, rep: false, pre: P.pre }];
  }
  /* O2 (دورِ ۱۵): کلید = پرسش‌های صفحه/فهرست که هر جملهٔ پرسشیِ گزینه با آن یکی است — فهرست‌های مرحلهٔ همین مسئله، فهرست‌های نوع‌دارِ مربیِ تور (اثباتی،
     عملی، زندگی — همان که پیش از ثبت در کار بود؛ A·E1 s03) و پرسش‌های ثابتِ نوبت. بهترین هم‌خوانی برنده است، نه نخستین («به زبانِ خودت» هم در «اول کل»
     هست هم در بازگفتن؛ s35/s37). */
  function knownQs(r, s0) {
    var K = [], AS = A.ASSIST || {}, add = function (q) { if (q && typeof q === "string" && K.indexOf(q) < 0) K.push(q); };
    ["u", "p", "c", "b"].forEach(function (k) { try { phaseQs(r, s0, k).forEach(add); } catch (e) { } });
    cardUQs(r, s0).forEach(add);   // L3: برچسب‌های کارتی که واقعاً دید
    if (typeof AS.coachQs === "function") ["prove", "obj", "pract", "life", "any"].forEach(function (c) { ["u", "p", "c", "b"].forEach(function (k) { try { (AS.coachQs(k, c) || []).forEach(add); } catch (e) { } }); });
    [Q_GUESST, Q_RELUSE, Q_LINK, Q_PARTAUX, Q_ALLD, Q_ONLYANS, Q_LINE, Q_AUXP, Q_BACKW, Q_RESTATE_C, Q_ANALIM, Q_BASE, Q_EQUIV, EQ_FEW, Q_WHOLE, resultQ(r, s0)].forEach(add);
    return K;
  }
  function qSentsOf(q) { var o = sentSplit(q).filter(function (x) { return QEND.test(x); }); return o.length ? o : [txt(q)]; }
  function ovl(a, b) { var x = toks(qBody(a)), y = toks(qBody(b)); if (!x.length || !y.length) return 0; var n = x.filter(function (w) { return hit(w, y); }).length; return Math.min(n / x.length, n / y.length); }
  /* هم‌خوانیِ جملهٔ پرسشیِ دستیار با پرسشِ صفحه (یا یکی از جمله‌های پرسشیِ آن): ۰ یعنی نه؛ ≥ ۱ هم‌خوانیِ قوی (عین، دنبالهٔ عین، بیش از نیم از هر دو سو،
     تکهٔ عین)؛ کمتر از ۱ فقط بندِ «؛» یا «به زبانِ خودت» ِ پرسشِ فهرست (clauseOf) */
  function qMatch(a, q) {
    var na = norm(a).replace(/\s+/g, " ").trim(), Q = qSentsOf(q), best = 0;
    [q].concat(Q.length > 1 ? Q : []).forEach(function (x, n) {
      var nx = norm(x).replace(/\s+/g, " ").trim(), sc = 0;
      if (na === nx) sc = 4;
      else if (nx.length >= 8 && na.slice(-nx.length - 1) === " " + nx) sc = 3;
      else if (sameQPair(a, x) || sameQBoth(a, x) || fragOf(a, x)) sc = 1 + ovl(a, x);
      else if (n === 0 && clauseOf(a, x)) sc = 0.5 + ovl(a, x) * 0.4;
      if (sc > best) best = sc;
    });
    return best;
  }
  function keyOf(a, K) { var best = "", bs = 0; K.forEach(function (q) { var s = qMatch(a, q); if (s > bs) { bs = s; best = q; } }); return best; }
  /* N2 (دورِ ۱۴): هر گزینه = { t: همان که دستیار پرسید، k: نخستین کلید (یا "")، ks: همهٔ کلیدها، full: هر جملهٔ پرسشی‌اش کلید دارد } */
  function chatQs(r) { return chatItems(r).map(function (e) { return e.t; }); }
  function chatItems(r) {
    var pid = r.p.id, o = [], s0 = solOf(pgOf(pid)), K = knownQs(r, s0), CL = chatClose(s0);
    S.all("achat", function (x) { return x && (x.lprob === pid || (r.sess && x.id === r.sess) || (x.lprobLog || []).some(function (e) { return e && e.p === pid; })); }).forEach(function (se) {
      var MS = se.msgs || [], inW = msgWin(se, r), cut = closeCut(se, CL), rg = sessReg(se, pid);
      MS.forEach(function (m, mi) { if (!m || m.role !== "ai" || !inW(mi) || !cut(m, mi)) return;
        /* H3 (دورِ ۷، s02): پرسشی که کاربر پس از آن پاسخِ واقعی داد (پیامِ بعدیِ او، نه «نمی‌دونم») همیشه در فهرست می‌ماند */
        var nx = MS.slice(mi + 1).filter(function (y) { return y && y.role === "user"; })[0], ansd = !!(nx && txt(nx.text) && !/^\s*(?:نمی\s*(?:دونم|دانم)|نمیدونم|گیر\s*کردم)[.!؟?\s]*$/.test(norm(nx.text)));
        var PS = qPassages(m.text); if (!PS.length) return;
        /* M1: از پاسخِ سازندهٔ مسئلهٔ کنارگذاشته فقط پرسشی که خودِ آن را نام می‌برد — جمله‌به‌جمله، مثلِ پیش (O3: قاعده همان می‌ماند) */
        var inQ = [].concat.apply([], PS.map(function (x) { return x.qs; })).map(function (q) { return inW(mi, q); });
        if (!inQ.some(Boolean)) return;
        if (!inQ.every(Boolean)) { PS = qPassages(m.text, function (q) { return inW(mi, q); }); if (!PS.length) return; }
        var mk = (se.id || "") + "#" + mi, gq = gqOf(m);
        /* RM4b: q ِ حدس درونِ رشته‌ای از چند پرسش ⇒ q گزینهٔ خودش (تنها جایی که یادداشت می‌نشیند)؛ بقیهٔ رشته گزینهٔ دیگر */
        if (gq) PS = [].concat.apply([], PS.map(function (P) { return qSplit(P, gq); }));
        PS.forEach(function (P) {
          if (P.t.length < 8) return;
          var ks = [], full = P.qs.length > 0;
          P.qs.forEach(function (q) { var k = keyOf(q, K); if (!k) full = false; else if (ks.indexOf(k) < 0) ks.push(k); });
          /* O2: گزینه‌های با مجموعهٔ کلیدِ یکسان (همه کلیددار) یکی می‌شوند — تازه‌ترین واژه‌ها (C·T1: «اول کل» ِ کوتاهِ پیش از ثبت و بلندِ پس از آن).
             L1e (دورِ ۱۶، D·D2 s31): و دو گزینه‌ای که واژه‌های معنادارِ پرسش‌های یکی زیرمجموعهٔ دیگری است (همان پرسش به واژه‌های دیگر) — هرگز دو بخشِ یک پیام (L1c) */
          /* RC2c/RC2e (دورِ ۱۷): دو گزینه با حدس‌های متفاوت هرگز یکی نمی‌شوند (همان قاب، شیءِ دیگر)؛ زیرمجموعه بودن هم روی همهٔ واژه‌ها و هم روی **شیءِ** پرسش (objCw: بی بندِ امریِ آماده‌ساز
             و بی پیش‌درآمدِ «حالا که …،») — هر دو؛ گزینه‌ای که سرش خودش می‌گوید «همان پرسش» با گزینهٔ پیشینِ هم‌شیء (بیشترین واژهٔ مشترک؛ بی آن، تازه‌ترین) یکی می‌شود */
          var gn = guessFor(P, m, s0, MS, mi), sig = full ? ks.slice().sort().join("\n") : "", cw = cwSet(P.qs), ow = objCw(P.qs), hits = [], it = { t: P.t, k: ks[0] || "", ks: ks, full: full, sig: sig, a: ansd, mk: mk, cw: cw, ow: ow, pre: P.pre, g: gn, rg: rg, src: { sess: se.id, i: mi, text: m.text, at: m.at || "" } };
          o.forEach(function (e, i) { if ((e.g || "") !== (gn || "")) return; if (e.t === P.t || (e.mk !== mk && ((sig && e.sig === sig) || (cwSub(e.cw, cw) && cwSub(e.ow, ow))))) hits.push(i); });
          if (!hits.length && P.rep) { var bi = -1, bn = 0; o.forEach(function (e, i) { if (e.mk === mk || (e.g || "") !== (gn || "")) return; var n = cwOv(e.ow, ow); if (n >= bn) { bn = n; bi = i; } }); if (bi >= 0) hits.push(bi); }
          if (!hits.length) { o.push(it); return; }
          it.a = it.a || hits.some(function (i) { return o[i].a; });
          o[hits[0]] = it; for (var hk = hits.length - 1; hk >= 1; hk--) o.splice(hits[hk], 1);
        }); }); });
    var tailN = o.length - 8;
    var uq = txt((uOf(s0) || {}).u);
    /* INF2/RM2a (دورِ ۱۸): گزینه متنِ ساده است (<option>، bestQ ِ ذخیره‌شده، کارتِ a27) — TeX/ASCII ِ ریاضی با APP.MATH.toPlain خوانا می‌شود (a39)؛
       INF7: src = پیامِ کاملِ منبع (دکمهٔ «پیامِ کامل» کنارِ فهرست) */
    return o.filter(function (e, i) { return e.a || i >= tailN; }).map(function (e) { return { t: toPlain(e.g ? e.t + " (حدسِ " + (e.rg === "shoma" ? "شما" : "تو") + ": «" + clip(e.g, 100) + "»)" : refNote(e, "", uq)), k: e.k, ks: e.ks.slice(), full: e.full, src: e.src }; });
  }
  /* RN6c (دورِ ۱۹، DECISIONS_R19؛ B·D5 s12/s13): واژهٔ یادداشتِ حدس با ضمیرِ همان گفت‌وگو — همان که مربی (a27) برای سشن نگه می‌دارد و می‌خواند
     (ASSIST.convRegister: گزارشِ سنجیدهٔ مدل در s.coach.reg، وگرنه پشتیبانِ خودش)؛ بی آن، s.coach.reg؛ ناشناخته ⇒ «تو» (همان پیش‌فرضِ پیشین) */
  function sessReg(se, pid) {
    var AS = A.ASSIST || {}, v = "";
    try { v = typeof AS.convRegister === "function" ? AS.convRegister(se, "", pid ? [pid] : []) : ""; } catch (e) { v = ""; }
    if (v !== "shoma" && v !== "to") v = se && se.coach && se.coach.reg;
    return v === "shoma" ? "shoma" : "to";
  }
  /* RM2a/INF2: هر چاهکِ متنِ ساده در a38 که متنِ گفت‌وگو یا نوشتهٔ کاربر را نشان می‌دهد از همین می‌گذرد (APP.MATH.toPlain ِ a39؛ بی آن، همان متن) */
  function toPlain(x) { return A.MATH && A.MATH.toPlain ? A.MATH.toPlain(x) : x; }
  /* INF13 (دورِ ۱۹، DECISIONS_R19؛ B s11): متنِ ذخیره‌شدهٔ خودِ کاربر در نماها (صورت، خلاصهٔ فهم، فهرستِ گام‌ها، فرمِ نتیجه) با APP.MATH.nodes — فرمول خوانا،
     بقیه همان متن؛ بی a39 یا بی فرمول، همان رشته (h هم رشته و هم آرایهٔ گره می‌گیرد) */
  function mx(t) { var s0 = t == null ? "" : String(t); try { if (s0 && A.MATH && A.MATH.nodes && A.MATH.has && A.MATH.has(s0)) return A.MATH.nodes(s0); } catch (e) { } return s0; }
  /* RC2a (دورِ ۱۷، B·D1 s14): پنجرهٔ مسئله‌ای که در گفت‌وگو بسته شد (بازنگری از گفت‌وگو: solve.b[1].from = "chat") در **لحظهٔ بستن** تمام می‌شود — پاسخِ
     دستیار که chat_solved (یا chat_invent با solved) را زد و هر چه پس از آن (پرسشِ بازنگری، پرسشِ مسئلهٔ بعدی، «چرا n−1» پس از بستن) بیرونِ فهرست است.
     لحظه = L.stateAt (نخستین «حل شد»)؛ در سشنِ بستن با شمارهٔ پیام، در سشن‌های دیگر با زمان. */
  function chatClose(s0) {
    var b1 = s0 && s0.b && s0.b[1], L = s0 && s0.live, C = L && L.chat;
    if (!(b1 && b1.done && b1.from === "chat" && C && C.sess)) return null;
    var T = String(L.stateAt && (!C.at || String(L.stateAt) <= String(C.at)) ? L.stateAt : C.at || ""); return T ? { sess: C.sess, T: T } : null;
  }
  function closeCut(se, CL) {
    if (!CL) return function () { return true; };
    var MS = se.msgs || [];
    if (se.id === CL.sess) {
      var ci = -1, li = -1; MS.forEach(function (m, i) { if (!m || m.role !== "ai" || !m.at || String(m.at) > CL.T) return; li = i; if (actsHas(m, ["chat_solved", "chat_invent"])) ci = i; });
      var lim = ci >= 0 ? ci : li; return function (m, mi) { return lim < 0 || mi < lim; };
    }
    return function (m) { return !m.at || String(m.at) <= CL.T; };
  }
  /* شیءِ پرسش برای یکی کردن (RC2e): بندِ امرِ آماده‌سازِ پیش از «—» («همان شکل را با ضلعِ بلندتر بکش — زاویه‌ها عوض می‌شوند؟») و پیش‌درآمدِ «حالا که/وقتی/چون …،»
     بیرون؛ پرسشِ قاب‌دارِ تکرار («بگذار سؤالم را تکرار کنم — …») بی قاب */
  var PREFACE = /^(?:حالا|اکنون|الان|وقتی|چون|از\s+آنجا)\s+که?[^،,:؟?]*[،,]\s*/;
  function impEnd(x) { var w = txt(x).split(/\s+/).filter(Boolean), l = w[w.length - 1] || "", ra = w.some(function (y) { return /^(?:را|رو)$/.test(y); });
    return !!l && finiteW(l, true, ra) && !/^ن?می‌/.test(l) && COP_W.indexOf(l) < 0 && !/(?:ی|م|یم|ید|ند|ای|ام|اند|د)$/.test(l.replace(/^ب/, "")); }
  function objCw(qs) {
    return cwSet((qs || []).map(function (q) {
      var seg = String(q).split(/\s[—–]\s/);
      while (seg.length > 1 && (repFrame(seg[0]) || impEnd(seg[0]))) seg.shift();
      return seg.join(" — ").replace(PREFACE, "");
    }));
  }
  function cwOv(a, b) { var n = 0; (a || []).forEach(function (w) { if ((b || []).some(function (x) { return x === w || (Math.min(x.length, w.length) >= 3 && (x.indexOf(w) === 0 || w.indexOf(x) === 0) && Math.abs(x.length - w.length) <= 2); })) n++; }); return n; }
  /* L1e (دورِ ۱۶): واژه‌های معنادارِ جمله‌های پرسشیِ یک گزینه — بی واژه‌های ایست، بی فعل: واژهٔ پس از «می/نمی»، جای فعل در پایانِ هر بند (فارسی فاعل-مفعول-
     فعل است؛ بند = پاره‌ای میانِ «؟ . ! ؛ —»)، و همکردِ «به X فعل» («به کار رفته»، «به دست آوری»). پارهٔ میانِ دو خطِ تیره بدل/معترضه است و فعل ندارد.
     ضمیرِ پیوسته («اش») و پرسش‌واژه/قیدِ تکرار (کدام، چند، دوباره، دقیقاً …) واژهٔ نقش‌اند. بی آستانهٔ عددی: یا زیرمجموعه است یا نیست. */
  var CW_FN = ["اش", "دوباره", "کدام", "کدوم", "چند", "دقیقا", "واقعا", "فقط", "باز", "نیز", "اصلا", "حتی", "چیست", "چیه"];
  function cwSet(qs) {
    var o = [], isStop = function (w) { return !w || (w.length < 2 && !/\d/.test(w)) || STOP.indexOf(" " + w + " ") >= 0 || CW_FN.indexOf(w) >= 0; };
    (qs || []).forEach(function (q) { String(q).split(/[؟?.!؛;\n]+/).forEach(function (sen) {
      var seg = sen.split(/[—–]/);
      seg.forEach(function (c, si) {
        var apo = seg.length > 2 && si > 0 && si < seg.length - 1, raw = norm(dimFix(c)).split(/[^0-9a-zء-يپچژکگی]+/).filter(Boolean), last = -1;
        raw.forEach(function (w, i) { if (!isStop(w)) last = i; });
        /* دورِ ۱۷ (RC2e): جای فعل فقط وقتی پس از آن جز شناسه/«یا نه» نیامده — گزارهٔ پیش از رابط («کدام شرط اضافه است؟» ≠ «… لازم است؟») و عدد («جوابت ۱/۳ شد؟») واژهٔ معنادارند */
        if (last >= 0 && (/\d/.test(raw[last]) || !raw.slice(last + 1).every(function (w) { return /^(?:اند|ای|ام|ایم|اید|یا|نه|هم)$/.test(w); }))) last = -1;
        raw.forEach(function (w, i) {
          if (isStop(w) || (i > 0 && (raw[i - 1] === "می" || raw[i - 1] === "نمی"))) return;
          if (!apo && (i === last || (i === last - 1 && raw[i - 1] === "به"))) return;
          var x = stem(BROKEN[w] || w); x = SYN[x] || x; if (o.indexOf(x) < 0) o.push(x);
        });
      });
    }); });
    return o;
  }
  function cwSub(a, b) { if (!a || !b || !a.length || !b.length) return false; var sub = function (x, y) { return x.every(function (w) { return y.indexOf(w) >= 0; }); }; return sub(a, b) || sub(b, a); }
  /* L1d (دورِ ۱۶، مشاهدهٔ C: s23، s21/s29): گزینه‌ای که مرجعِ اصلی‌اش ضمیر/اشاره به حدسِ ثبت‌شده یا مجهولِ ثبت‌شدهٔ همین مسئله است — «این/همین حدس»، «حدسی گفتی»،
     یا ضمیرِ پیوستهٔ «‌اش» وقتی جملهٔ پیش از آن در همان پیام از «حدس» (یا «مجهول») گفت — مرجع را از رکورد در پرانتز می‌گیرد، تا هر گزینه تنها خوانا باشد.
     اگر خودِ گزینه متنِ حدس/مجهول را دارد، یا رکوردی نیست، دست نمی‌خورد. */
  var CLITIC_RE = /‌اش(?=[\s؟?،,—–:]|$)/, DEM_GUESS = /(?:^|\s)(?:این|همین|آن|همان)\s+حدس/, DEM_UNK = /(?:^|\s)(?:این|همین|آن|همان)\s+مجهول/;
  /* دورِ ۱۷ (RC2c): شاخهٔ «حدس» ِ این تابع دیگر خوانده نمی‌شود (chatItems حدس را با guessFor از همان پیام می‌گیرد و gq را خالی می‌دهد) — قرنطینه، نه حذف؛
     شاخهٔ «مجهول» همان می‌ماند */
  function refNote(e, gq, uq) {
    var t = e.t, pre = e.pre || "", cl = CLITIC_RE.test(t), tt = toks(t), own = function (x) { var w = toks(x); return w.length > 0 && w.every(function (y) { return hit(y, tt); }); };
    if (gq && !own(gq) && (DEM_GUESS.test(t) || /حدسی\s+گفتی/.test(t) || (cl && /حدس/.test(pre)))) return t + " (حدسِ تو: «" + clip(gq, 100) + "»)";
    if (uq && !own(uq) && (DEM_UNK.test(t) || (cl && /مجهول/.test(pre) && !/حدس/.test(pre)))) return t + " (مجهولِ تو: «" + clip(uq, 100) + "»)";
    return t;
  }
  /* L3 (دورِ ۱۶، A·F1 s03/s05/s10): پرسش‌های کارتِ فهم همان که کارت واقعاً نشان داد — برای «اثباتی» و «اثبات یا رد کن» برچسب‌های خودِ نوع
     (A.SOLVE_TYPES: حکم / فرض / بخش‌های حکم / «آیا همهٔ فرض لازم است؟» — در «اثبات یا رد کن» ِ زندگی هم همین برچسب‌ها، که «مجهول» ندارند)؛ یافتنی همان فهرستِ پیشین */
  function cardUQs(r, s) {
    var ty = typeOf(r, s);
    if (ty === "prove" || ty === "pod") { var T = T0(ty); return [T.u, T.d, T.c, T.suff].filter(function (x) { return typeof x === "string" && x; }); }
    try { return phaseQs(r, s, "u"); } catch (e) { return []; }
  }
  /* پرسش‌هایی که در صفحه پاسخ گرفتند: پرسش‌های کارتِ فهم (مجهول، داده‌ها، شرط، «کافی است؟» — کارت بی آن‌ها ثبت نمی‌شود) + پرسش‌های طرح که پاسخ دادی */
  function pageQs(r, s, pg) {
    var o = [], u = uOf(s), U0 = cardUQs(r, s);
    usedQs(pg).forEach(function (q) { if (o.indexOf(q) < 0) o.push(q); });
    /* F7 (دورِ ۵، s23): پرسش‌های طرح که در کارت‌های خودشان پاسخ گرفتند هم — «پیش‌تر … دیده‌ای؟» (کارتِ مسئلهٔ مرتبط)، «از خواسته به عقب» (کارتِ کار به عقب)، مسئلهٔ کمکی */
    var L = live(s), PQ = []; try { PQ = phaseQs(r, s, "p"); } catch (e) { PQ = []; }
    var byCard = [[L.seen && L.seen.ans, /پیش\s*تر[^؟?]*دیده/], [L.back, /به\s*عقب/], [L.aux.length, /ساده\s*تر|کمکی/]];
    byCard.forEach(function (bc) { if (!bc[0]) return; var q = PQ.filter(function (x) { return bc[1].test(norm(x)); })[0]; if (q && o.indexOf(q) < 0) o.push(q); });
    if (u) U0.slice(0, 4).forEach(function (q) { if (o.indexOf(q) < 0) o.push(q); });
    /* O2 (دورِ ۱۵، C·T1): پرسشی که فیلدِ خودش در صفحه پر شد پاسخ گرفته است — «اول کل، بعد جزءها» ⇐ lpOne (در انتها، تا شمارهٔ گزینه‌های پیشین نلغزد) */
    pageFields(r, s).forEach(function (f) { if (o.indexOf(f.q) < 0) o.push(f.q); });
    return o;
  }
  /* O2 (دورِ ۱۵): فیلدهای کارتِ فهم از تعریفِ خودِ کارت — برچسب‌های هر فیلد در همهٔ نوع‌ها (A.SOLVE_TYPES: u/d/c/suff) و پرسشِ صفحه‌اش (همان جایگاه در
     فهرستِ فهمِ همین مسئله، همان که pageQs برمی‌دارد)، و «اول کل» (lpOne). پرسشِ فهرست/تور که همهٔ جمله‌هایش را فیلدِ پرشده‌ای پاسخ داده، در صفحه پاسخ گرفته است. */
  function pageFields(r, s) {
    var u = uOf(s), u1 = u || {}, U0 = cardUQs(r, s), TY = A.SOLVE_TYPES || {}, d = live(s).uDraft || {};
    var lab = function (k) { return Object.keys(TY).map(function (t) { return TY[t] && TY[t][k]; }).filter(function (x) { return typeof x === "string" && x; }); };
    return [
      { on: !wholeOpen(s) && !!(txt(u1.one) || txt(d.one)), q: Q_WHOLE, l: [Q_WHOLE, "کلِ مسئله در یک جملهٔ کامل — بی‌جزئیات"] },
      { on: !!u && !!txt(u1.u), q: U0[0], l: lab("u").concat(U0[0] ? [U0[0]] : []) },
      { on: !!u && !!txt(u1.d), q: U0[1], l: lab("d").concat(U0[1] ? [U0[1]] : []) },
      { on: !!u && !!txt(u1.c), q: U0[2], l: lab("c").concat(U0[2] ? [U0[2]] : []) },
      { on: !!u && !!u1.suff, q: U0[3], l: lab("suff").concat(U0[3] ? [U0[3]] : []) }
    ].filter(function (f) { return f.on && f.q; });
  }
  var QCORE_STOP = ["چیست", "چیه", "چه", "چی", "کدام", "کدوم"];
  function labCov(x, l) { if (sameQPair(x, l)) return true; var c = toks(qBody(x)).filter(function (w) { return QCORE_STOP.indexOf(w) < 0; }), lt = toks(l);
    return c.length > 0 && c.length <= 3 && c.every(function (w) { return hit(w, lt); }); }
  /* کلیدِ K در فهرستِ 📄 همین بازنگری هست: خودش یا هم‌سانش (دوسویه)، یا هر جملهٔ پرسشی‌اش **عینِ** جمله‌ای از پرسشِ 📄 است یا فیلدِ پرشده‌ای که پرسشِ 📄 اش
     در همین فهرست است. هم‌پوشانیِ واژه با جمله‌ای از پرسشِ 📄 بس نیست («فرض را بخش‌بخش جدا بنویس» ≠ «شرط … بخش‌هایش را جدا بنویسی؟») — افتادنِ بی‌صدا ایراد است. */
  function keyShown(K, Qs, PF) {
    if (Qs.indexOf(K) >= 0 || Qs.some(function (Q) { return sameQPair(K, Q); })) return true;
    return qSentsOf(K).every(function (x) { return Qs.some(function (Q) { return qMatch(x, Q) >= 3; }) || PF.some(function (f) { return Qs.indexOf(f.q) >= 0 && f.l.some(function (l) { return labCov(x, l); }); }); });
  }
  A.liveChatQs = function (pid) { var r = rec(pid); return r ? chatQs(r) : []; };
  A.liveChatQItems = function (pid) { var r = rec(pid); return r ? chatItems(r) : []; };   // N2: { t: پرسشِ دستیار، k: پرسشِ صفحه/فهرستِ هم‌سان }
  /* R8 (I-live 4، s18): مسئلهٔ فقط‌درگفت‌وگو، گیر در اجرا با داده‌ای که هنوز به کار نرفته ⇒ «همهٔ داده‌ها؟» (و اگر همان را پرسیده بودی، داده با نامش)
     بر سطرِ 🎯 ِ هدف مقدم است (پولیا: «همهٔ داده‌ها را به کار برده‌ای؟» پرسشِ گیرِ اجراست). داده‌ها = عددهای صورتِ مسئله با واژهٔ کنارشان (نه تکه‌ای از
     فرمولِ خودِ کاربر)؛ «به کار رفته» = همان عدد در پیام‌های بعدیِ کاربر (نه پیامی که خودِ صورت را آورد). بی دادهٔ به‌کارنرفته ⇒ "" (سطرِ هدف می‌ماند). */
  var OPR = /[=+*×·÷^²³√π⅓½¼()]/;
  function stmtData(stmt) {
    var w = String(stmt || "").split(/\s+/).filter(Boolean), o = [], seen = {};
    w.forEach(function (x, i) {
      if (!/^[0-9۰-۹]+(?:[.٫/][0-9۰-۹]+)?[^0-9۰-۹]{0,3}$/.test(x) || OPR.test(x) || OPR.test(w[i - 1] || "") || OPR.test(w[i + 1] || "")) return;
      var n = numTok(x)[0]; if (!n || seen[n]) return; seen[n] = 1;
      o.push({ n: n, t: [w[i - 1] || "", x, (w[i + 1] || "").replace(/[،,.؛:؟?!]+$/, "")].join(" ").replace(/[،,.؛:؟?!]+(?=\s|$)/g, "").trim() });
    });
    return o;
  }
  A.liveChatStuckQ = function (stmt, texts, lastAi) {
    var D = stmtData(stmt); if (!D.length) return "";
    var st = toks(stmt), isStmt = function (t) { var tt = toks(t); return st.length >= 4 && st.filter(function (x) { return hit(x, tt); }).length >= Math.ceil(st.length * 0.6); };
    var T = (texts || []).filter(function (t) { return t && !/^\s*\[سامانه/.test(String(t)) && !isStmt(t); }).join("\n"), N = numTok(T);
    var un = D.filter(function (d) { return N.indexOf(d.n) < 0; }); if (!un.length) return "";
    return B3_RE.test(norm(lastAi || "")) ? "دادهٔ «" + clip(un[0].t, 60) + "» را کجا به کار برده‌ای؟ اگر هنوز نه، در کدام گام جا دارد؟" : Q_ALLD;
  };
  A.livePageQs = function (pid) { var r = rec(pid); if (!r) return []; var pg = pgOf(pid); return pageQs(r, solOf(pg), pg); };   // گزینه‌های «کدام پرسش کمک کرد؟» (پرسش‌های پاسخ‌گرفته در صفحه)
  /* ---------- بازنگری بر حسبِ نوع (دورِ ۲ ِ تور؛ R2/R5/R8) ----------
     • قانون یا رابطهٔ تجربی (عملی/زندگی): دامنه و حالتِ حدی (A150، «دامنه را باریک کن»)؛ دادهٔ وابسته به مجهول: یکنوایی (A151)؛ فضایی: حالتِ حدی هم.
     • کامل‌بیان‌شده: کلِ شرط (B086) با نامِ بخش‌های به‌کارنرفته؛ تبدیل‌ها هم‌ارز بودند؟ (B009)؛ اثباتی: همهٔ فرض (B095)، قاعدهٔ پاسکال (B060)، نتیجه = حکم،
       و برهانِ غیرمستقیم ⇐ مستقیم (C064/C067).
     • صداقتِ بستن (R5): بازنگری‌ای که ایراد یافت (وارسی «ایرادی یافتم»، بخشی از فرض به کار نرفت، نتیجه ≠ حکم، تبدیلِ ناهم‌ارز) نمی‌تواند «حل شد» ثبت کند —
       مسئله «ناتمام» می‌ماند و به مرحله‌ای که خودت می‌گویی برمی‌گردد؛ «حدسم نادرست بود» ⇒ «چرا شهودت خطا رفت؟»؛ سلیقه (C120)؛ پیش‌نویس با بستنِ صفحه نمی‌رود. */
  /* G5 (دورِ ۶، s01): «قانون» یعنی رابطهٔ تجربیِ یافته (برابری/تناسب) — معیارِ نابرابریِ خودت («پرداخت / درآمد ≤ ۰٫۴») قانون نیست */
  /* H3 (دورِ ۷، s01): «قانون/رابطه‌ای که یافتی» فقط برای مسئلهٔ عملی‌ای که خواسته‌اش کمیت یا رابطه است — نه تصمیم/انتخاب میانِ گزینه‌ها (و هرگز زندگی):
     «=» در مقدمهٔ یک گامِ تصمیم («= ۷ سال») قانونِ یافته نیست */
  var CHOICE_RE = /انتخاب|گزینه|تصمیم|کدوم\s*بهتر|کدام\s*بهتر|بهترین|(?:^|\s)[بن][ء-یپچژکگ]{1,12}م\s+یا\s+\S/;
  var LAW_RE = /قانون|فرمول|خطی|نمایی|متناسب|نسبت\s*مستقیم|رابطه\s*(?:ی\s*)?(?:بین|میان|خطی|ریاضی|عددی)|[a-z]\s*(?<![<>≤≥!])=(?!=)|(?<![<>≤≥!])=\s*[0-9a-z]/;
  var TRANSF_RE = /توان\s*(?:دو|2)|به\s*توان|مربع\s*(?:کرد|کن|می|گرفت)|جذر|رادیکال|ضرب\s*(?:کرد[ء-ی]*\s*)?در\s*[a-zء-ی(]|تقسیم\s*(?:کرد[ء-ی]*\s*)?بر\s*[a-zء-ی(]|\^\s*2|²|طرفین/;
  /* G6 (دورِ ۶، s25): «توانِ دو» ِ نمادین در اتحادی که فقط ساده می‌شود («n(n+2)+1 = (n+1)^2»، دو سو برابر برای هر مقدار) تبدیلِ شرط نیست — جوابی
     زائد نمی‌آورد و گم نمی‌کند؛ فقط وقتی معادله‌ای با توان اتحاد نیست (یا فعلِ تبدیل آمده: «مربع کردم»، «طرفین»، «ضرب در …») پرسشِ هم‌ارزی می‌آید */
  var TRANSF_SYM = /توان\s*(?:دو|2)|به\s*توان|\^\s*2|²/g;
  function isIdent(c) {
    var sd = c.split("=").map(function (x) { return x.trim(); }).filter(Boolean); if (sd.length < 2) return false;
    var P = sd.map(eqParse); if (P.some(function (x) { return !x; })) return false;
    var vs = []; P.forEach(function (x) { x.vars.forEach(function (v) { if (vs.indexOf(v) < 0) vs.push(v); }); });
    return [0.37, 1.91, 4.63].every(function (o) { var e = {}; vs.forEach(function (v, i) { e[v] = 1.7 + 0.61 * i + o; }); var a = P[0].f(e); return isFinite(a) && P.every(function (x) { var b = x.f(e); return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a)); }); });
  }
  /* دورِ ۱۸ (RM6d، DECISIONS_R18؛ A·E1 s03): ارزیابیِ عددی («sqrt((1/2)^2 + (1/2)^2) = sqrt(2)/2»، «۳² + ۳ = ۱۲»، «C(5,2) = 10») تبدیلِ معادله نیست —
     هیچ سویش مجهول ندارد، پس جوابی زائد نمی‌آورد و گم نمی‌کند. پرسشِ «تبدیل‌ها هم‌ارز بودند؟» فقط برای تبدیلِ عبارتی با مجهول: (۱) نشانهٔ تبدیل (فعلی یا
     نمادینِ توان/جذر) روی رابطه‌ای با مجهول، یا (۲) زنجیرهٔ دو رابطه یا بیشتر با مجهول که با «⇒/→/⇔/پس/یعنی» به هم بسته‌اند، دست‌کم یکی اتحاد نیست و تبدیلی پرخطر دارد
     («sqrt(x+1) = 3 ⇒ x + 1 = 9»، «۲/x = ۴ ⇒ x = ۱/۲»، «log(x) = 2 پس x = 100»؛ riskRel). مجهول = حرفِ لاتین که نامِ تابع نیست (sqrt، log، C(…)…)، یا تک‌حرفِ فارسی در
     رشته‌ای که عملگر و رقم دارد («ع² − ع − ۶ = ۰»). transfInR17 قرنطینه است. */
  var FN_NAMES = /\b(?:sqrt|cbrt|log|ln|lg|exp|sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|abs|max|min|gcd|lcm|mod|floor|ceil|[cp])\s*(?=\()/gi, REL_OP = /[=<>≤≥≠]/;
  function mathPieces(cl) {
    return cl.replace(/⇔|<=>|⟺/g, " ⇒ ").split(/⇒|=>|→|->|⟹|(?:^|\s)(?:پس|یعنی|بنابراین)(?=\s)/).map(function (p) {
      return txt((" " + p + " ").replace(/[آ-ی\u200c]{2,}/g, " ").replace(/\sو\s/g, " ").replace(/²/g, "^2").replace(/³/g, "^3"));
    }).filter(function (p) { return REL_OP.test(p) && /[0-9a-z\u0621-\u06cc]/i.test(p.replace(REL_OP, "")); });
  }
  function hasUnk(p) { var y = p.replace(FN_NAMES, "").replace(/√/g, ""); return /[a-z]/i.test(y) || (/[\u0621-\u06cc]/.test(y) && /[0-9]/.test(y) && /[+\-−*×÷\/^=]/.test(y)); }
  /* پرسشِ Q_EQUIV دربارهٔ تبدیلِ **پرخطر** است («توانِ دو، ضرب یا تقسیم در عبارتِ متغیر»): مجهول زیرِ توان/رادیکال/لگاریتم/قدرِمطلق یا در مخرج — زنجیرهٔ خطیِ
     «2x + 3 = 11 ⇒ 2x = 8 ⇒ x = 4» همیشه هم‌ارز است و پرسشِ نابجا نمی‌گیرد (ورودیِ بانک که آن را مثبت می‌خواست آگاهانه رد شد؛ گزارشِ رفع‌کننده) */
  function riskRel(p) { return /sqrt|√|log|ln|exp|abs|\^|\|/i.test(p) || /\/\s*(?:[a-z\u0621-\u06cc]|\([^)]*[a-z\u0621-\u06cc][^)]*\))/i.test(p); }
  function latVars(p) { var k = 0, M = {}; return p.replace(/[\u0621-\u06cc]/g, function (c) { if (!M[c]) M[c] = "zyxwvuts".charAt(k++ % 8); return M[c]; }); }
  function identRel(p) { if (/[<>≤≥≠]/.test(p)) return false; var q = latVars(p).replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/"); try { return isIdent(q); } catch (e) { return false; } }
  function transfIn(t) {
    var x = norm(t), CL = x.split(/[:،؛\n]/).map(mathPieces), P = [].concat.apply([], CL), U0 = P.filter(hasUnk);
    if (CL.some(function (c) { var u = c.filter(hasUnk); return u.length >= 2 && u.some(function (p) { return !identRel(p); }) && u.some(riskRel); })) return true;   // (۲) زنجیرهٔ رابطه‌های با مجهول (در یک بند) با تبدیلِ پرخطر
    if (!TRANSF_RE.test(x)) return false;
    if (P.length && !U0.length) return false;   // فقط ارزیابیِ عددی
    if (TRANSF_RE.test(x.replace(TRANSF_SYM, " "))) return true;
    var eqs = (x.replace(/²/g, "^2").match(EQ_CHUNK) || []).filter(function (c) { return /=/.test(c) && /\^/.test(c) && hasUnk(c); });
    if (!eqs.length) return !P.length && !(x.replace(/²/g, "^2").match(EQ_CHUNK) || []).some(function (c) { return /=/.test(c) && /\^/.test(c); });
    return eqs.some(function (c) { return !isIdent(c); });
  }
  function transfInR17(t) {   // قرنطینه (دورِ ۱۸، RM6d): ارزیابیِ عددی را هم تبدیل می‌شمرد
    var x = norm(t); if (!TRANSF_RE.test(x)) return false;
    if (TRANSF_RE.test(x.replace(TRANSF_SYM, " "))) return true;
    var eqs = (x.replace(/²/g, "^2").match(EQ_CHUNK) || []).filter(function (c) { return /=/.test(c) && /\^/.test(c); });
    return !eqs.length || eqs.some(function (c) { return !isIdent(c); });
  }
  A.liveTransf = transfIn;
  /* قرنطینهٔ دورِ ۱۸ (docs/overhaul/REMOVAL_CANDIDATES.md) — در دسترس، صدا زده نمی‌شوند */
  A.LIVE_R18_QUARANTINE = { closeOpenR17: closeOpenR17, guessForR17: guessForR17, guessQuote: guessQuote, semiSplit: semiSplit, transfInR17: transfInR17 };
  A.LIVE_R19_QUARANTINE = Object.assign(A.LIVE_R19_QUARANTINE || {}, { qSplit: qSplitR18 });   // دورِ ۱۹ (RN5) — docs/overhaul/REMOVAL_CANDIDATES.md
  var INDIRECT_RE = /خلف|تناقض|فرض\s*(?:کن|کنیم|می\s*کنیم)\s*(?:که\s*)?[^.؟]{0,40}نباشد|غیرمستقیم|غیر\s*مستقیم|برعکس\s*فرض/;
  var HIT_OPTS = ["درست بود", "تاحدی", "نادرست بود"];
  var BACK_TO = [["c", "اجرا — گامی را درست یا کامل می‌کنم"], ["p", "طرح — راهِ دیگری لازم است"], ["u", "فهم — مسئله را بد فهمیده بودم"]];
  var BACK_TO_FA = { c: "اجرا", p: "طرح", u: "فهمِ مسئله" };
  var LPOD = [["ok", "تأیید شد — شواهد با فرضیه خواند"], ["ref", "رد شد — شواهد خلافش را نشان داد"], ["unk", "هنوز نامعلوم — شواهدم ناکافی است"]];
  /* F5 (دورِ ۵، s29): «بیش از یک جواب» یعنی شرط مجهول را معین نکرد — تا همه یافته نشده‌اند یا شرط کامل نشده، «اثبات شد» نیست */
  var MULTI_ALL = [["all", "بله — همه را یافتم و نشان دادم جوابِ دیگری نیست"], ["completed", "شرط را کامل کردم — حالا جواب یکتاست"], ["no", "نه هنوز — همه را نیافته‌ام"]];
  var EQUIV = [["eq", "بله — هر تبدیل در هر دو جهت درست است (هم‌ارز)"], ["check", "یک‌سویه بود — هر جواب را در شرطِ اصلی جای‌گذاری و وارسی کردم"], ["no", "نه — ممکن است جوابِ زائد آمده یا جوابی گم شده باشد"]];
  function lbFlags(r, s) {
    var L = live(s), u = uOf(s) || {}, nat = natOf(s, r), ty = typeOf(r, s);
    var all = norm(L.steps.map(function (x) { return [x.text, x.proof, x.prem, x.base, x.out && x.out.what].join(" "); }).concat([L.plan && L.plan.t, u.prac && u.prac.measure]).join(" "));
    /* D1: وارسیِ برهان (همهٔ فرض، نتیجه = حکم) فقط برای حکمی که داورش برهان است — «اثبات یا رد کن» ِ زندگی برهان ندارد */
    var prf = (ty === "prove" || ty === "pod") && nat === "objective";
    /* F5 (دورِ ۵، s05): «اثبات یا رد کن» ِ زندگی (فرضیه) برهان ندارد ولی سرانجام دارد — تأیید شد / رد شد / هنوز نامعلوم، با سنجشِ هر بخشِ فرضیه */
    return { nat: nat, ty: ty, obj: nat === "objective", proof: prf, pod: ty === "pod" && prf, lpod: ty === "pod" && !prf, spatial: spatialOf(s, r), dep: u.dep || "",
      law: nat === "practical" && !CHOICE_RE.test(norm([r.p.statement, u.u].join(" "))) && LAW_RE.test(norm(L.steps.map(function (x) { return [x.text, x.proof, x.prem, x.base, x.out && x.out.what].join(" "); }).concat([L.plan && L.plan.t, u.prac && u.prac.measure]).join(" "))), transf: nat === "objective" && transfIn(all),
      /* E5 (دورِ ۴، s11): «غیرمستقیم ⇐ مستقیم» برای هر گامِ برهان‌شکل در مسئلهٔ کامل‌بیان‌شده، نه فقط «اثباتی/اثبات یا رد کن» */
      indirect: nat === "objective" && INDIRECT_RE.test(all),
      /* E5 (دورِ ۴، s01/s09): نتیجه با تک‌تکِ بخش‌های ثبت‌شدهٔ شرط سنجیده می‌شود («اثبات یا رد کن» سرانجامِ خودش را دارد) */
      parts: ty === "pod" && prf ? [] : condParts(s),
      cond: nat === "objective" ? condUsed(s).filter(function (x) { return !x.used; }) : [],
      /* A5: «داده بازه دارد» = دادهٔ عددی یا نمادی (کمیتی که می‌تواند به صفر یا بی‌نهایت برود)، یا مسئلهٔ فضایی؛ برای برهانِ «اثباتی» حالت‌های پایه/مرزی در خودِ BACK_PROVE است */
      /* E4 (دورِ ۴، s21): حالتِ حدی فقط برای یافتنیِ کامل‌بیان‌شده با دادهٔ عددی/نمادی (یا فضایی) — نامِ خانه‌های شطرنج («f6»، «b1») داده نیست */
      limit: spatialOf(s, r) || (ty === "find" && nat === "objective" && dataOf(s).concat([{ t: u.u }]).some(function (x) { var t0 = norm(x.t).replace(/(?:^|[^a-z0-9])[a-z]{1,2}[0-9]{1,2}(?=$|[^a-z0-9])/g, " "); return /[0-9]|(?:^|[^a-z])[a-z](?:$|[^a-z])/.test(t0); })),
      depNo: ty === "find" && u.dep === "" };
  }
  function lbDefect(d, F) { return d.chkRes === "ایرادی یافتم" || (F.proof && (d.hyp === "notall" || d.concl === "diff")) || (F.transf && d.equiv === "no") || (F.pod && d.pod === "gap") || cpNo(d, F); }
  /* E5: هر «نه» در سنجشِ بخش‌های شرط ⇒ ناتمام (هرگز «سالم») */
  function cpNo(d, F) { return !F.lpod && (F.parts || []).some(function (x, i) { return d.cp && d.cp[i] === "no"; }); }
  function cpRange(d, F) { return (F.parts || []).some(function (x, i) { return d.cp && d.cp[i] === "range"; }); }
  function cpImp(d, F) { return (F.parts || []).some(function (x, i) { return d.cp && d.cp[i] === "imp"; }); }
  var NEG_PART = /(?:^|\s)(?:نه|نیست|نبود|نشد|نرسید|نمی\s*رسد|نمی\s*رسه|نرسیده|برقرار\s*نیست|نقض|کمتر\s*از|بیشتر\s*از|نه\s*[0-9])(?=\s|$|[.,،؛])/;
  /* F5 (دورِ ۵، s01/s09): پیش‌تر mentions() هر بندی را که «نه» داشت کنار می‌گذاشت — یعنی همان بندی که باید سنجیده شود؛ پس هشدار هرگز نمی‌آمد.
     حالا سه راه، هر کدام فقط «چالشِ نرم» (کاربر داور است): (۱) بندی که بیش از نیمِ واژه‌های بخش را دارد (A4) و نفی/«نرسید» می‌گوید؛ (۲) بندی که عددِ
     همان بخش را دارد و نفی می‌کند («۵ ساله است نه ۷ ساله»، «به ۲۰ نرسید»)؛ (۳) بخش کرانه‌ای عددی با واحد دارد («دست‌کم ۲۰ میلیون»، «تا ۷ سال … نکنه»)
     و وارسی عددی با همان واحد می‌گوید که بیرونِ آن است («۱۷٫۵ میلیون»، «۵ ساله»). */
  function numsOf(t) { var o = [], re = /(\d+(?:[.٫/]\d+)?)\s*(?:٪|درصد)?\s*([ء-یپچژکگa-z]{2,})?/g, m, x = norm(t).replace(/٬/g, ""); while ((m = re.exec(x))) o.push({ v: parseFloat(m[1].replace("٫", ".").replace("/", ".")), u: m[2] || "", at: m.index, end: re.lastIndex }); return o; }
  /* F7 (دورِ ۵، s02): تقریبِ «بس» در برابرِ فاصلهٔ واقعی — هر دو عدد با واحد (عددِ واژه‌ای هم: «نیم سانت»، «یک سانت»). اگر فاصله‌ای که در واقعیت دیدی
     («نیم سانت جا کم بود») از تقریبی که بس دانستی («تا یک سانت») کوچک‌تر است، آن تقریب جواب را معین نمی‌کند — چالشِ نرم، داوری با خودت. */
  var NUMW = { "نیم": "0.5", "یک": "1", "یه": "1", "دو": "2", "سه": "3", "چهار": "4", "پنج": "5", "شش": "6", "هفت": "7", "هشت": "8", "ده": "10" };
  var MUNIT = /^(?:سانت|سانتی|متر|میلی|کیلو|گرم|لیتر|دقیقه|ساعت|روز|تومان|تومن|ریال|میلیون|هزار|درجه)/, MARGIN_W = /فاصله|حاشیه|اختلاف|فرق|جا\s|کمتر|بیشتر|کم\s*(?:بود|آمد|اومد|شد)|زیاد\s*(?:بود|آمد|شد)|دقت/;
  function wnum(t) { return norm(t).replace(/(^|\s)(نیم|یک|یه|دو|سه|چهار|پنج|شش|هفت|هشت|ده)(?=\s+[ء-یپچژکگ])/g, function (m, a, w) { return a + NUMW[w]; }); }
  function approxVsMargin(approx, texts) {
    var T = numsOf(wnum(approx)).filter(function (n) { return MUNIT.test(n.u); })[0]; if (!T) return null;
    var hitM = null;
    (texts || []).forEach(function (t) { String(t || "").split(/[.؛;\n،]/).forEach(function (cl) { if (hitM || !MARGIN_W.test(norm(cl) + " ")) return;
      numsOf(wnum(cl)).forEach(function (n) { if (!hitM && sameUnit(n.u, T.u) && n.v < T.v) hitM = { m: n.v, u: n.u, tol: T.v }; }); }); });
    return hitM;
  }
  A.liveApproxMargin = approxVsMargin;
  function sameUnit(a, b) { if (!a || !b) return false; var x = stem(a), y = stem(b); return x === y || (Math.min(x.length, y.length) >= 3 && (x.indexOf(y) === 0 || y.indexOf(x) === 0)); }
  var LOW_W = /(?:≥|>=|دست\s*کم|حداقل|لااقل|کم\s*کم|بیش\s*از|بیشتر\s*از|بالای|بالاتر\s*از)\s*$/, UP_W = /(?:≤|<=|حداکثر|نهایتا|نهایتاً|کمتر\s*از|زیر|تا)\s*$/, NEG_V = /(?:^|\s)(?:نشه|نشود|نباشد|نباشه|نره|نرود|نکنه|نکند|نکنیم|نکنم|نگذره|نگذرد|نرسه|نرسد)(?=\s|$|[.,،؛])/;
  function partBounds(part) {
    var x = norm(part), out = [];
    numsOf(part).forEach(function (n) { var pre = x.slice(Math.max(0, n.at - 16), n.at), lo = LOW_W.test(pre), up = UP_W.test(pre); if (!lo && !up) return;
      if (NEG_V.test(x.slice(n.end))) { var t0 = lo; lo = up; up = t0; }   // «بیشتر از ۴۰٪ … نشه» = کرانهٔ بالا؛ «تا ۷ سال اسباب‌کشی نکنه» = کرانهٔ پایین
      out.push({ v: n.v, u: n.u, lo: lo, up: up }); });
    return out;
  }
  function partNegated(chk, part) {
    var pt = toks(part), pn = numsOf(part).map(function (n) { return n.v; }), B = partBounds(part);
    return String(chk || "").split(/[.؛;\n،]/).some(function (cl) {
      var x = norm(cl), tt = toks(cl); if (!tt.length) return false;
      var neg = NEG_PART.test(x) || NEG_V.test(x);
      if (neg && pt.length && pt.filter(function (w) { return hit(w, tt); }).length * 2 > pt.length) return true;   // A4: بیش از نیم
      var cn = numsOf(cl);
      if (neg && cn.some(function (n) { return pn.indexOf(n.v) >= 0; })) return true;
      return cn.some(function (n) { return B.some(function (b) { return sameUnit(n.u, b.u) && ((b.lo && n.v < b.v) || (b.up && n.v > b.v)); }); });
    });
  }
  A.livePartNegated = partNegated;
  A.liveLookFlags = function (pid) { var r = rec(pid); return r ? lbFlags(r, solOf(pgOf(pid))) : null; };
  function lookBack(r, pg, s) {
    var pid = r.p.id, L = live(s), ab = L.state === "abandoned", g = s.g && s.g[1], F = lbFlags(r, s);
    var d = BKD[pid] = BKD[pid] || (L.bDraft ? JSON.parse(JSON.stringify(L.bDraft)) : { chkHow: "", chkRes: "", other: "", glance: "", use: "", worked: "", best: "", tool: "", newProb: "", newShare: "", newWhy: "", hit: "", hitWhy: "", taste: "", why: "", src: "", gain: "", unused: {} });
    d.unused = d.unused || {};
    var dTimer = null;
    function saveNow() { if (BKD[pid] !== d) return; L.bDraft = JSON.parse(JSON.stringify(d)); S.put(pg); }
    function saveDraft() { if (dTimer) clearTimeout(dTimer); dTimer = setTimeout(function () { dTimer = null; saveNow(); }, 350); }
    function rer() { if (dTimer) { clearTimeout(dTimer); dTimer = null; } saveNow(); A.render(); }
    var un = unusedOf(s, pg);
    var box = h("section", own({ class: "card lp-lb" }), h("div", { class: "eyebrow" }, ab ? "کنار گذاشتنِ آگاهانه" : "پس از حل"),
      h("h3", {}, ab ? "کنار می‌گذاری — با دلیل، بی شرم" : "بازنگری: نتیجه و راه را وارسی کن"),
      h("p", { class: "small" }, ab ? "رها کردنِ آگاهانه جایز است — مثلِ «🌱»: با دلیل، و یک بار بعدتر می‌پرسد «هنوز همان دلیل را قبول داری؟». آنچه تا این‌جا به دست آمد هم درس است." :
        "مهم‌ترین بخشِ کار همین نگاه به راه‌حلِ تمام‌شده است (C115) — و هیچ مسئله‌ای کاملاً تمام نمی‌شود (A138). درسِ تو یک کارتِ مرور می‌سازد، و مسئلهٔ تازه‌ای که از این می‌سازی چند روز بعد برای حل برمی‌گردد. اگر وارسی ایرادی یافت، مسئله «حل شد» ثبت نمی‌شود — ناتمام می‌ماند و برمی‌گردی."));
    var u0 = uOf(s); if (u0 && u0.why) box.appendChild(h("p", { class: "small muted lp-bwhy0" }, "در آغاز نوشتی چرا می‌خواهی حلش کنی: «" + u0.why + "»"));
    box.appendChild(selF("lpBWant", "در پایان، آن خواستن نسبت به آغاز چطور است؟", WANT, d.want || "", function (v) { d.want = v; }));
    var unk0 = unknownData(s, pg); if (unk0.length) box.appendChild(h("p", { class: "small warnline lp-bunk" }, "در طرح گفتی نمی‌دانی این‌ها کجا به کار می‌آیند و هنوز به کار نرفته‌اند: " + unk0.map(function (x) { return "«" + clip(x.t, 50) + "»"; }).join("، ") + " — پایین بگو چرا."));
    if (ab) {
      box.appendChild(field("lpBWhy", "چرا کنارش می‌گذاری؟ (دلیلِ خودِ مسئله)", d.why, function (v) { d.why = v; }, 2));
      box.appendChild(selF("lpBSrc", "این دلیل از کجاست؟", DROPSRC, d.src, function (v) { d.src = v; }));
      box.appendChild(field("lpBGain", "تا این‌جا چه به دست آمد؟ (حتی «فهمیدم کدام راه کار نمی‌کند»)", d.gain, function (v) { d.gain = v; }, 0));
    } else {
      box.appendChild(field("lpBChk", "نتیجه را وارسی می‌کنی؟ چطور — با یک واقعیت، عدد، نظرِ کسی، یا حالتِ خاص؟", d.chkHow, function (v) { d.chkHow = v; }, 2));
      box.appendChild(selF("lpBRes", "نتیجهٔ وارسی", ["نتیجه سالم ماند", "ایرادی یافتم", "نتوانستم وارسی کنم"], d.chkRes, function (v) { d.chkRes = v; rer(); }));
      if (F.parts.length) {
        d.cp = d.cp || {};
        var cpf = h("fieldset", { class: "col gap lp-bparts" }, h("legend", {}, F.ty === "prove" ? "برهانت هر بخشِ حکم را نشان می‌دهد؟" : F.lpod ? "شواهدت را با هر بخشِ فرضیه بسنج" : "نتیجه را با هر بخشِ شرطی که در فهم نوشتی بسنج"));
        /* F5 (دورِ ۵، s11): ثابت کردنِ «جوابی نیست» هم نتیجه است — گزینهٔ «ناممکن» برای هر بخش (پیش‌تر پاسخِ راستِ «نه» ایراد ثبت می‌کرد و تنها راهِ بستن «بله» ِ خلافِ معنا بود) */
        var CPO = F.lpod ? [["yes", "شواهد این بخش را تأیید کرد"], ["no", "شواهد این بخش را رد کرد"], ["unk", "نامعلوم — شاهدِ کافی ندارم"]]
          : F.ty === "prove" ? [["yes", "بله"], ["no", "نه — برآورده نمی‌کند"]] : [["yes", "بله"], ["no", "نه — برآورده نمی‌کند"], ["imp", "جوابی نیست — ثابت کردم این شرط‌ها با هم برآوردنی نیستند"]];
        /* G6 (دورِ ۶، s09): مسئلهٔ عملی گاهی جوابِ صادقانه‌اش بازه است یا «با این داده‌ها هدف دست‌نیافتنی است» — این هم جواب است (پولیا: جوابِ شرطی)،
           نه ایرادی که باید به طرح برگردد؛ با دلیلِ خودت */
        if (!F.lpod && !F.obj && F.ty === "find") CPO = CPO.concat([["range", "جوابِ صادقانه بازه است، یا با این داده‌ها دست‌نیافتنی است — دلیلش را می‌نویسم"]]);
        F.parts.forEach(function (pt, i) {
          cpf.appendChild(selF("lpBCP_" + i, "«" + clip(pt, 90) + "» — " + (F.ty === "prove" ? "برهانت این بخش را نشان می‌دهد؟" : F.lpod ? "شواهدت دربارهٔ این بخش چه می‌گوید؟" : "نتیجه این بخش را برآورده می‌کند؟"), CPO, d.cp[i] || "", function (v) { d.cp[i] = v; rer(); }));
          if (d.cp[i] !== "no" && d.cp[i] !== "imp" && d.cp[i] !== "range" && !F.lpod && partNegated(d.chkHow, pt)) cpf.appendChild(h("p", { class: "small warnline lp-bpneg", "data-part": i }, "وارسی‌ات دربارهٔ همین بخش «نه/نرسید» می‌گوید — نتیجه آن را برآورده می‌کند؟"));
        });
        box.appendChild(cpf);
        if (cpRange(d, F)) box.appendChild(field("lpBRangeW", "جوابِ بازه‌ای یا «دست‌نیافتنی»: بازه چیست، یا چرا با این داده‌ها نمی‌رسد؟ (با عدد یا شاهدِ خودت)", d.rangeW || "", function (v) { d.rangeW = v; }, 0));
      }
      if (F.lpod) box.appendChild(selF("lpBPodL", "سرانجامِ فرضیه — با شواهدِ واقعیت (نه برهان):", LPOD, d.podL || "", function (v) { d.podL = v; rer(); }));
      box.appendChild(prov("b"));
      box.appendChild(field("lpBOther", "از راهِ دیگری هم به همین می‌رسیدی؟ چطور؟", d.other, function (v) { d.other = v; }, 0));
      box.appendChild(field("lpBGlance", "کلِ حل را در یک نگاه (یک جمله) ببین", d.glance, function (v) { d.glance = v; }, 0));
      box.appendChild(field("lpBWorked", "چه چیزی خوب کار کرد — و چطور دوباره همین‌قدر خوب عمل کنی؟", d.worked, function (v) { d.worked = v; }, 0));
    }
    if (!ab && F.spatial) {
      box.appendChild(h("h4", {}, "وارسیِ شکل و اندازه"));
      box.appendChild(field("lpBSym", "تقارن: داده‌هایی که در مسئله نقشِ یکسان دارند، در نتیجه هم نقشِ یکسان دارند؟ (جابه‌جایشان کن — نتیجه عوض می‌شود؟)", d.sym || "", function (v) { d.sym = v; }, 0));
      box.appendChild(field("lpBUnits", "واحد و بُعد: اگر همهٔ اندازه‌ها را با واحدِ دیگری بسنجی، نتیجه درست می‌ماند؟ بُعدِ دو طرف یکی است (طول با طول، مساحت با مساحت)؟", d.units || "", function (v) { d.units = v; }, 0));
      /* A13 (s02): صورتِ حرفی و انتقال — نتیجه را با حرف‌ها بنویس تا وارسی‌های بالا ممکن شوند؛ همان روش برای کمیتِ دیگر (زاویه، حجم) */
      box.appendChild(field("lpBLetter", "صورتِ حرفی (اختیاری): نتیجه را با حرف‌ها (a، b، c …) به‌جای عددها بنویس — حالا تقارن، بُعد و حالتِ حدی را روی همین فرمول ببین.", d.letter || "", function (v) { d.letter = v; }, 0));
      box.appendChild(h("p", { class: "small muted lp-btransfer" }, "انتقال: همین روش (یا همین نتیجه) برای کمیتِ دیگری هم کار می‌کند — مثلاً به‌جای طول، زاویه؛ به‌جای مساحت، حجم؟ اگر آری، همان را پایین «مسئلهٔ تازه» کن."));
    }
    /* A5 (دورِ ۳، s26): حالتِ حدی (A150) برای هر مسئله‌ای که داده‌اش اندازه/عدد دارد (بازه دارد)، نه فقط فضایی */
    if (!ab && F.limit) box.appendChild(field("lpBLimit", "حالتِ حدی (A150): اگر یکی از اندازه‌ها به صفر برسد یا خیلی بزرگ شود (یا دو داده برابر شوند)، نتیجه‌ات همان را می‌گوید که باید؟", d.limit || "", function (v) { d.limit = v; }, 0));
    /* A13 (s07): «نه — داده‌ها ثابت‌اند» ِ فهم پس از حل دوباره سنجیده می‌شود؛ اگر حالا وابسته است، یکنوایی پرسیده می‌شود */
    if (!ab && F.depNo) {
      /* E8 (s-B، ردهٔ d): پرسش و گزینه‌ها هم‌جهت — «بله» یعنی بله (پیش‌تر «نه» با مقدارِ yes گیج می‌کرد) */
      box.appendChild(selF("lpBDep", "در فهم گفتی هیچ داده‌ای با مجهول عوض نمی‌شود. حالا که نتیجه را دیدی: داده‌ای هست که با مجهول عوض شود؟", [["no", "نه — داده‌ها ثابت ماندند"], ["yes", "بله — داده‌ای با مجهول عوض شد"]], d.depAgain || "", function (v) { d.depAgain = v; rer(); }));
      if (d.depAgain === "yes") box.appendChild(field("lpBMono", "کدام داده، و وقتی آن بیشتر شود نتیجه‌ات در جهتِ درست عوض می‌شود؟ (یکنوایی، A151)", d.mono || "", function (v) { d.mono = v; }, 0));
    }
    if (!ab && F.dep) box.appendChild(field("lpBMono", "یکنوایی (A151): گفتی «" + clip(F.dep, 80) + "» — وقتی آن بیشتر شود، نتیجه‌ات در جهتِ درست عوض می‌شود؟", d.mono || "", function (v) { d.mono = v; }, 0));
    if (!ab && F.law) box.appendChild(field("lpBLaw", "قانون یا رابطه‌ای که یافتی در کدام دامنه آزموده شد — و در حالتِ حدی (صفر، خیلی بزرگ) چه می‌گوید؟ دامنه را تا جایی که داده داری باریک کن.", d.law || "", function (v) { d.law = v; }, 0));
    if (!ab && F.nat === "practical") {
      var asd = asideMap(s), asl = dataOf(s).filter(function (x) { return asd[x.id]; });
      box.appendChild(h("h4", {}, "وارسیِ مسئلهٔ عملی"));
      if (asl.length) box.appendChild(h("p", { class: "small lp-basides" }, "آنچه با دلیل بیرون گذاشتی: " + asl.map(function (x) { return "«" + clip(x.t, 50) + "» (" + clip(asd[x.id], 60) + ")"; }).join("، ")));
      if (u0 && u0.prac && u0.prac.approx) box.appendChild(h("p", { class: "small muted" }, "تقریبی که بس دانستی: «" + u0.prac.approx + "»"));
      var avm = u0 && u0.prac && u0.prac.approx ? approxVsMargin(u0.prac.approx, [d.approx, d.chkHow].concat(L.steps.map(function (x) { return x.out && x.out.what; }))) : null;
      if (avm) box.appendChild(h("p", { class: "small warnline lp-bapproxm" }, "تقریبی که بس دانستی (" + fa(avm.tol) + " " + avm.u + ") از فاصلهٔ واقعی (" + fa(avm.m) + " " + avm.u + ") درشت‌تر است — با این تقریب جواب معین نمی‌شود؛ تقریب واقعاً بس بود؟"));
      box.appendChild(field("lpBApprox", "تقریبت بس بود؟ آنچه بیرون گذاشتی اثرِ محسوسی نشان داد؟ (در واقعیت چه دیدی)", d.approx || "", function (v) { d.approx = v; }, 2));
      /* E8 (s23): واحد و بُعد در بازنگریِ مسئلهٔ عملی هم (A152) */
      if (!F.spatial) box.appendChild(field("lpBUnits", "واحد و بُعد: دو سوی هر رابطه‌ات هم‌واحدند؟ اگر همه را با واحدِ دیگری بسنجی، نتیجه درست می‌ماند؟", d.units || "", function (v) { d.units = v; }, 0));
    }
    if (!ab && F.cond.length) box.appendChild(h("div", { class: "card soft col gap lp-bcond" }, h("p", { class: "small warnline" }, "از کلِ شرط استفاده کردی؟ (B086) این بخش‌ها در هیچ گام یا طرحی نیامدند: " + F.cond.map(function (x) { return "«" + clip(x.t, 60) + "»"; }).join("، ")),
      field("lpBCond", "هر کدام کجا به کار رفت — یا چرا لازم نبود؟", d.cond || "", function (v) { d.cond = v; }, 0)));
    if (!ab && F.transf) box.appendChild(selF("lpBEquiv", "در حل شرط یا معادله را تبدیل کردی (توانِ دو، ضرب یا تقسیم در عبارتِ متغیر…): شرطِ تازه هم‌ارزِ شرطِ اصلی بود؟ (B009)", EQUIV, d.equiv || "", function (v) { d.equiv = v; rer(); }));
    if (!ab && F.proof) {
      box.appendChild(h("h4", {}, "وارسیِ برهان"));
      /* A10 (دورِ ۳، s03/s38): در «اثبات یا رد کن» دو چیز هست — حکمی که سنجیده شد و ردِ تو. پرسش‌ها اول می‌پرسند کدام شد، بعد دربارهٔ همان می‌پرسند
         (پیش‌تر «همهٔ فرض به کار رفت؟» دربارهٔ حکمِ ردشده پرسیده می‌شد و پاسخِ راست «ایراد» ثبت می‌کرد) */
      var podR = F.pod && d.pod === "refuted";
      /* E5 (دورِ ۴، s27): گزینهٔ سوم — «هیچ‌کدام: استدلالم شکاف دارد» ⇒ ناتمام (پیش‌تر برای ثبتِ ایراد باید «ثابت/رد کردم» برگزیده می‌شد) */
      if (F.pod) box.appendChild(selF("lpBPod", "سرانجامِ «اثبات یا رد کن»: حکم را ثابت کردی یا رد کردی؟", [["proved", "ثابت کردم — حکم درست است"], ["refuted", "رد کردم — حکم نادرست است (مثالِ نقض یا برهانِ خلاف)"], ["gap", "هیچ‌کدام — استدلالم شکاف دارد"]], d.pod || "", function (v) { d.pod = v; rer(); }));
      if (!(F.pod && d.pod === "gap")) {
      box.appendChild(selF("lpBHyp", podR ? "ردِ تو (مثالِ نقض) همهٔ فرضِ حکم را برآورده می‌کند؟ (مثالی که بخشی از فرض را ندارد، حکم را رد نمی‌کند)" : "همهٔ فرض به کار رفت؟ (B095: هر بندِ فرض باید برای حکم لازم باشد)", podR ? [["all", "بله — همهٔ فرض در مثالم برقرار است و حکم نه"], ["notall", "نه — بخشی از فرض در مثالم برقرار نیست (پس رد نمی‌کند)"]] : [["all", "بله — هر بخشِ فرض جایی در برهان آمد"], ["notall", "نه — بخشی به کار نرفت (پس یا زائد است یا برهان ناقص)"]], d.hyp || "", function (v) { d.hyp = v; rer(); }));
      box.appendChild(selF("lpBConcl", podR ? "ردت دقیقاً خلافِ همان حکم را نشان می‌دهد (نه حکمی دیگر یا ضعیف‌تر)؟" : "نتیجه‌ای که برهانت واقعاً می‌دهد، با حکمی که ادعا شده بود یکی است؟", podR ? [["same", "بله — دقیقاً نقیضِ همان حکم"], ["diff", "نه — چیزِ دیگری را رد می‌کند"]] : [["same", "یکی است"], ["diff", "یکی نیست — برهان چیزِ دیگری (ضعیف‌تر/قوی‌تر/عکسش) را نشان می‌دهد"]], d.concl || "", function (v) { d.concl = v; rer(); }));
      box.appendChild(field("lpBDef", "قاعدهٔ پاسکال (B060): هر واژهٔ اصلیِ حکم را با تعریفش جایگزین کن — برهانت کجا از تعریفِ هر کدام استفاده کرد؟", d.def || "", function (v) { d.def = v; }, 0));
      }
    }
    if (!ab && F.indirect) box.appendChild(field("lpBDirect", "استدلالت غیرمستقیم (خلف) بود: می‌توانی مستقیمش کنی؟ کدام بخشش به فرضِ نادرست بسته نیست و جدا می‌ماند (C064/C067)؟", d.direct || "", function (v) { d.direct = v; }, 0));
    if (!ab && F.ty === "find" && F.obj) {
      box.appendChild(selF("lpBMulti", "چند جواب پیدا شد؟", [["one", "یکی"], ["many", "بیش از یکی"], ["none", "هیچ — شرط برآوردنی نبود"]], d.multi || "", function (v) { d.multi = v; rer(); }));
      if (d.multi === "many" || d.multi === "none") box.appendChild(multiCard(r, pg, s, d.multi === "many" ? "گفتی بیش از یک جواب پیدا شد." : "گفتی هیچ جوابی نبود."));
      /* E8 (s29): «بیش از یکی» ⇒ همه را یافتی؟ و شرط را با نام‌ها/خط‌های تازه دوباره بیان کن */
      if (d.multi === "many") box.appendChild(field("lpBMultiW", "همه را یافتی؟ کدام بخشِ شرط آن‌ها را از هم جدا نمی‌کند — شرط را با نام‌ها یا خط‌های تازه دوباره بیان کن.", d.multiW || "", function (v) { d.multiW = v; }, 0));
      if (d.multi === "many") box.appendChild(selF("lpBMultiAll", "پس شرط کافی نبود: همه را یافتی، یا شرط را کامل کردی؟", MULTI_ALL, d.multiAll || "", function (v) { d.multiAll = v; rer(); }));
    }
    var defect = !ab && lbDefect(d, F);
    if (defect) box.appendChild(h("div", { class: "card soft col gap lp-bdefect" }, h("h4", {}, "وارسی ایراد یافت — هنوز حل نشده"),
      h("p", { class: "small warnline" }, "بازنگری‌ای که ایراد می‌یابد کارش را درست کرده است — ولی مسئله را «حل شد» نمی‌بندد. ایراد را بنویس و بگو به کجا برمی‌گردی؛ مسئله ناتمام می‌ماند تا درستش کنی."),
      field("lpBDefW", "ایراد دقیقاً چیست؟", d.defWhy || "", function (v) { d.defWhy = v; }, 0),
      selF("lpBDefTo", "به کدام مرحله برمی‌گردی؟", BACK_TO, d.defTo || "", function (v) { d.defTo = v; })));
    /* «کدام پرسش کمک کرد؟» فقط پرسش‌ها (پرسش‌های طرح که پاسخشان دادی + پرسش‌های واقعیِ دستیار)؛ ابزارها جدا */
    /* E5 (دورِ ۴، s23/s29): «کدام پرسش کمک کرد؟» همیشه هست — پرسش‌هایی که در صفحه پاسخ دادی (کارتِ فهم، پرسش‌های طرح) و پرسش‌های دستیار، هر کدام کامل */
    /* N2 (دورِ ۱۴): گزینهٔ 💬 واژه‌های خودِ دستیار را نشان می‌دهد؛ اگر همان پرسشِ صفحه است (k) که در صفحه پاسخ دادی، یک گزینه می‌ماند (گزینهٔ صفحه) */
    /* O2 (دورِ ۱۵): گزینهٔ 💬 فقط وقتی می‌افتد که همهٔ جمله‌های پرسشی‌اش کلید دارند و هر کلید همین‌جا گزینهٔ 📄 دارد (پاسخِ فهرست یا فیلدِ خودش)؛
       گزینه‌ای با پرسشِ به واژه‌های خودِ دستیار (بی کلید) کامل می‌ماند (A·E1 s01) */
    var Qs = pageQs(r, s, pg), Cs = cardsUsed(r, s), PF = pageFields(r, s), chOk = function (e) { return Qs.indexOf(e.t) < 0 && !(e.full && e.ks.length && e.ks.every(function (K) { return keyShown(K, Qs, PF); })); }, ChI = chatItems(r).filter(chOk), Ch = ChI.map(function (e) { return e.t; });
    var bestOpts = Qs.map(function (q, i) { return [String(i), q]; }).concat(Ch.map(function (q, i) { return ["chat:" + i, "💬 " + q]; }));   // A13: کلِ پرسش، نه تکهٔ آغازش
    /* INF7 (دورِ ۱۸، A ارتقای ۳ s01): «پیامِ کامل» کنارِ فهرست — پیامِ کاملِ دستیار که گزینهٔ 💬 ِ برگزیده از آن آمد (وقتی سر یا مرجعی کوتاه شد، یک کلیک دورتر) */
    var fullBox = h("div", { class: "card soft small lp-bfull", dir: "rtl", hidden: true });
    var showFull = function () {
      var i = /^chat:/.test(d.best || "") ? +d.best.slice(5) : -1, e = i >= 0 ? ChI[i] : null;
      fullBox.innerHTML = "";
      if (!e || !e.src || !txt(e.src.text)) { fullBox.appendChild(h("p", {}, "اول یکی از پرسش‌های 💬 ِ دستیار را از فهرست برگزین — پیامِ کاملش این‌جا می‌آید.")); fullBox.hidden = false; return; }
      var body = h("div", { class: "lp-bfulltext", style: { whiteSpace: "pre-wrap" } });
      (A.MATH && A.MATH.nodes ? A.MATH.nodes(e.src.text) : [e.src.text]).forEach(function (n) { body.appendChild(typeof n === "string" ? document.createTextNode(n) : n); });
      fullBox.appendChild(h("p", { class: "muted" }, "پیامِ کاملِ دستیار" + (e.src.at ? " (" + A.fdate(String(e.src.at).slice(0, 10)) + ")" : "") + ":"));
      fullBox.appendChild(body); fullBox.hidden = false;
    };
    if (!defect && bestOpts.length) box.appendChild(h("div", { class: "col gap" }, selF("lpBBest", "کدام پرسش بیشتر از همه کمک کرد؟ (پرسش‌هایی که در صفحه پاسخ دادی، و پرسش‌های دستیار در گفت‌وگوی همین مسئله)", bestOpts.concat([["none", "هیچ‌کدام"]]), d.best, function (v) { d.best = v; if (!fullBox.hidden) showFull(); }),
      Ch.length ? h("div", { class: "row gap wrap" }, h("button", { class: "btn ghost sm lp-bfullbtn", type: "button", onclick: function () { if (!fullBox.hidden && fullBox.getAttribute("data-for") === (d.best || "")) { fullBox.hidden = true; return; } fullBox.setAttribute("data-for", d.best || ""); showFull(); } }, "پیامِ کامل")) : null, fullBox));
    /* L2 (دورِ ۱۶، A·F3 s06/s10): فهرست زنده است — پیامِ تازهٔ دستیار وقتی همین بازنگری باز است گزینه‌های #lpBBest را همان‌جا تازه می‌کند (بی رسمِ دوبارهٔ
       کارت، تا نوشته‌ها و جای کاربر بمانند)؛ گزینه‌ای که برگزیده بود با همان متن برگزیده می‌ماند */
    LB_LIVE = defect ? null : function () {
      if (!document.contains(box)) { LB_LIVE = null; return; }
      var nI = chatItems(r).filter(chOk), nCh = nI.map(function (e) { return e.t; });
      if (nCh.join("\n") === Ch.join("\n")) return;
      var cur = /^chat:/.test(d.best || "") ? Ch[+d.best.slice(5)] : null;
      ChI = nI; Ch = nCh;
      bestOpts = Qs.map(function (q, i) { return [String(i), q]; }).concat(Ch.map(function (q, i) { return ["chat:" + i, "💬 " + q]; }));
      if (cur != null) { var ni = Ch.indexOf(cur); d.best = ni >= 0 ? "chat:" + ni : ""; }
      var se = document.getElementById("lpBBest");
      if (!se || !box.contains(se)) { rer(); return; }
      se.innerHTML = "";
      [["", "—"]].concat(bestOpts, [["none", "هیچ‌کدام"]]).forEach(function (op) { se.appendChild(h("option", { value: op[0], selected: (d.best || "") === op[0] }, op[1])); });
      se.value = d.best || "";
      saveDraft();
    };
    if (!defect && Cs.length) box.appendChild(selF("lpBTool", "و کدام ابزار؟ (اختیاری)", Cs.map(function (c) { return [c[0], "🧰 " + c[1]]; }).concat([["none", "هیچ‌کدام"]]), d.tool || "", function (v) { d.tool = v; }));
    if (!defect) {
      box.appendChild(field("lpBUse", ab ? "درسِ تو به قلمِ خودت (اختیاری): کجای دیگر به کار می‌آید؟" : "درسِ تو به قلمِ خودت: این روش یا نتیجه کجای دیگر به کار می‌آید؟", d.use, function (v) { d.use = v; }, 2));
      if (!ab) box.appendChild(field("lpBTaste", "این نوع مسئله برایت چطور بود — کدام بخشش را دوست داشتی و کدامش را نه؟ (سلیقه و خطِ کارِ خودت را بشناس، C120)", d.taste || "", function (v) { d.taste = v; }, 0));
      box.appendChild(prov("new"));
      box.appendChild(field("lpBNew", ab ? "مسئلهٔ تازه‌ای که از این ساختی (اختیاری) — چند روز بعد برای حل برمی‌گردد" : "مسئلهٔ تازه‌ای که از این ساختی (کمی متفاوت، یا همان روش جای دیگر) — چند روز بعد برای حل برمی‌گردد", d.newProb, function (v) { d.newProb = v; }, 2));
      box.appendChild(selF("lpBNewS", "مسئلهٔ تازه با این مسئله چه چیزی مشترک دارد؟", SHARE, d.newShare || "", function (v) { d.newShare = v; rer(); }));
      box.appendChild(field("lpBNewW", "در یک خط: دقیقاً چه چیزی از این مسئله در آن هست؟", d.newWhy || "", function (v) { d.newWhy = v; }, 0));
      /* A4 (دورِ ۳): «ساختار — هم‌ریخت» همان نگاشتِ خودِ کاربر را می‌خواهد که «مسئلهٔ مرتبط» می‌خواهد (A.liveMapOk) — «دقیقاً همان مسئله است» نگاشت نیست */
      if (d.newShare === "form") box.appendChild(field("lpBNewM", "نگاشت: هر جزءِ این مسئله ⇐ کدام جزءِ مسئلهٔ تازه؟ (مثلاً «نقطه‌ها ⇐ جوراب‌ها، مربع‌های کوچک ⇐ رنگ‌ها»)", d.newMap || "", function (v) { d.newMap = v; }, 0));
    }
    if (g && g.guess && !ab && !defect) {
      box.appendChild(h("p", { class: "small" }, "حدسِ پیش از حلت: «" + g.guess + "»" + (g.conf ? " با اطمینانِ " + fa(g.conf) + "٪" : "")));
      box.appendChild(selF("lpBHit", "حدست با آنچه شد می‌خواند؟", HIT_OPTS, d.hit, function (v) { d.hit = v; rer(); }));
      if (d.hit === "نادرست بود" || d.hit === "تاحدی") box.appendChild(field("lpBHitW", d.hit === "نادرست بود" ? "چرا شهودت خطا رفت — کدام فرضِ پنهان یا نشانهٔ فریبنده تو را به آن حدس برد؟" : "کدام بخشِ حدس نادرست بود و چرا؟ (اختیاری)", d.hitWhy || "", function (v) { d.hitWhy = v; }, 0));
    }
    var ua = defect ? null : unusedAsk(un, d.unused, "lpBU_"); if (ua) box.appendChild(ua);
    if (d.softShow) box.appendChild(softField("lpBSoftWhy", d));
    box.appendChild(h("div", { class: "row gap wrap" }, h("button", { class: "btn lp-lbsave", type: "button", onclick: function () {
      var miss = [], soft = [];
      if (ab) { if (txt(d.why).length < 3) miss.push("«چرا کنارش می‌گذاری؟»"); if (!d.src) miss.push("«این دلیل از کجاست؟»"); }
      else {
        if (txt(d.chkHow).length < 3) miss.push("«وارسیِ نتیجه»"); if (!d.chkRes) miss.push("«نتیجهٔ وارسی»");
        if (F.pod && !d.pod) miss.push("«سرانجام: ثابت کردی یا رد کردی؟»");
        if (F.proof && !(F.pod && d.pod === "gap")) { if (!d.hyp) miss.push("«همهٔ فرض به کار رفت؟»"); if (!d.concl) miss.push("«نتیجه با حکم یکی است؟»"); }
        if (!cpImp(d, F)) F.parts.forEach(function (pt, i) { if (!(d.cp && d.cp[i])) miss.push("«" + clip(pt, 40) + "» — " + (F.lpod ? "شواهدت دربارهٔ این بخش چه می‌گوید؟" : "نتیجه این بخش را برآورده می‌کند؟")); });
        if (F.lpod && !d.podL) miss.push("«سرانجامِ فرضیه: تأیید، رد، یا هنوز نامعلوم؟»");
        if (cpRange(d, F) && toks(d.rangeW).length < 2) miss.push("«بازه یا دلیلِ دست‌نیافتنی بودن»");
        if (F.transf && !d.equiv) miss.push("«تبدیل‌ها هم‌ارز بودند؟»");
      }
      if (defect) {
        /* F5 (دورِ ۵، s03): ثبتِ ایراد هرگز منتظرِ پاسخ به سنجش‌های دیگر (هر بخشِ شرط، فرض/حکم، هم‌ارزی) نمی‌ماند — ایراد خودش کافی است */
        miss = [];
        if (toks(d.defWhy).length < 2) miss.push("«ایراد دقیقاً چیست؟»"); if (!d.defTo) miss.push("«به کدام مرحله برمی‌گردی؟»");
        if (miss.length) { A.toast("اول این‌ها: " + miss.join("، "), "bad"); return; }
        var atD = nowISO(), dfx = { at: atD, d: A.today(), why: txt(d.defWhy), to: d.defTo, chkHow: txt(d.chkHow), chkRes: d.chkRes, hyp: d.hyp || "", concl: d.concl || "", equiv: d.equiv || "" };
        if (cpNo(d, F)) dfx.parts = F.parts.filter(function (x, i) { return d.cp[i] === "no"; });
        if (F.pod && d.pod === "gap") dfx.pod = "gap";
        (L.defects = L.defects || []).push(dfx); L.state = "open"; L.reopenAt = atD; if (d.defTo === "u") L.reU = true;
        delete BKD[pid]; delete L.bDraft; if (dTimer) clearTimeout(dTimer); S.put(pg);
        A.toast("ناتمام — برگرد به «" + BACK_TO_FA[d.defTo] + "». ایراد ثبت شد؛ پس از درست کردن دوباره «✅ حل شد»."); A.go("lprob", pid, d.defTo === "u" ? "u" : d.defTo === "p" ? "plan" : "exec");
        return;
      }
      if (!ab) {
        [["other", "راهِ دیگر"], ["glance", "در یک نگاه"], ["worked", "چه کار کرد"]].forEach(function (x) { if (toks(d[x[0]]).length < 2) miss.push("«" + x[1] + "»"); });
        if (txt(d.use).length < 5) miss.push("«درسِ تو»"); if (txt(d.newProb).length < 5) miss.push("«مسئلهٔ تازه»");
        if (toks(d.taste).length < 2) miss.push("«این نوع مسئله برایت چطور بود؟» (سلیقه)");
        if (g && g.guess && !d.hit) miss.push("«داوریِ حدس»");
        if (g && g.guess && d.hit === "نادرست بود" && toks(d.hitWhy).length < 3) miss.push("«چرا شهودت خطا رفت؟»");
        if (F.spatial) { if (toks(d.sym).length < 2) miss.push("«تقارن»"); if (toks(d.units).length < 2) miss.push("«واحد و بُعد»"); }
        if (F.limit && !txt(d.limit)) miss.push("«حالتِ حدی»"); else if (F.limit && toks(d.limit).length < 2) soft.push(["limit", "«حالتِ حدی» — اگر یکی از اندازه‌ها به صفر یا بی‌نهایت برود، نتیجه‌ات چه می‌گوید؟"]);
        if (F.depNo && !d.depAgain) miss.push("«داده‌ها هنوز ثابت‌اند؟»");
        if ((F.dep || (F.depNo && d.depAgain === "yes")) && toks(d.mono).length < 2) miss.push("«یکنوایی»");
        if (F.law && toks(d.law).length < 3) miss.push("«دامنه و حالتِ حدیِ قانونت»");
        if (F.nat === "practical" && !txt(d.approx)) miss.push("«تقریبت بس بود؟»"); else if (F.nat === "practical" && toks(d.approx).length < 2 && !APPROX_RE.test(norm(d.approx))) soft.push(["approx", "«تقریبت بس بود؟» — در واقعیت چه دیدی؟ (مثلاً «±۱۰٪ بس بود»)"]);
        if (F.nat === "practical" && !F.spatial && toks(d.units).length < 2) miss.push("«واحد و بُعد»");
        if (F.nat === "practical" && u0 && u0.prac && u0.prac.approx) { var avm2 = approxVsMargin(u0.prac.approx, [d.approx, d.chkHow].concat(L.steps.map(function (x) { return x.out && x.out.what; }))); if (avm2) soft.push(["approxm", "تقریبِ بس (" + fa(avm2.tol) + " " + avm2.u + ") از فاصلهٔ واقعی (" + fa(avm2.m) + " " + avm2.u + ") درشت‌تر است — تقریب بس بود؟"]); }
        if (F.ty === "find" && F.obj && d.multi === "many" && toks(d.multiW).length < 2) miss.push("«همه را یافتی؟ شرط را دوباره بیان کن»");
        if (F.ty === "find" && F.obj && d.multi === "many" && !d.multiAll) miss.push("«همه را یافتی، یا شرط را کامل کردی؟»");
        /* F5 (دورِ ۵، s05): تأییدِ فرضیه با بخشی که شواهد ردش کرد نمی‌خواند — چالشِ نرم */
        if (F.lpod && d.podL === "ok" && F.parts.some(function (x, i) { return d.cp && d.cp[i] === "no"; })) soft.push(["lpodno", "گفتی فرضیه تأیید شد ولی شواهد بخشی از آن را رد کرد — کدام درست است؟"]);
        F.parts.forEach(function (pt, i) { if (d.cp && d.cp[i] === "yes" && partNegated(d.chkHow, pt)) soft.push(["cpneg" + i, "وارسی‌ات دربارهٔ «" + clip(pt, 40) + "» «نه/نرسید» می‌گوید ولی گفتی برآورده می‌کند — کدام درست است؟"]); });
        if (F.cond.length && toks(d.cond).length < 2) miss.push("«بخش‌های شرط که به کار نرفتند»");
        if (F.proof && toks(d.def).length < 2) miss.push("«قاعدهٔ پاسکال: برهان کجا از تعریف استفاده کرد؟»");
        if (F.indirect && toks(d.direct).length < 2) miss.push("«برهانِ غیرمستقیم ⇐ مستقیم»");
        if (F.ty === "find" && F.obj && !d.multi) miss.push("«چند جواب پیدا شد؟»");
      }
      if (bestOpts.length && !d.best && !defect) miss.push("«کدام پرسش کمک کرد؟»");
      if (!d.want) miss.push("«خواستن در پایان»");
      /* A157: مسئلهٔ تازه باید تازه باشد — نه تقریباً همان صورت (A.kNearCopy). دورِ ۲ (R4): «چه چیزی مشترک است» را خودت اعلام می‌کنی (روش، مجهول، داده، شرط،
         ساختار، نتیجه) با یک خطِ مشخص — کد دیگر با واژه‌های مشترک «هیچ چیزِ مشترکی ندارد» نمی‌گوید (مسئلهٔ تازه با همان روش اغلب هیچ واژهٔ مشترکی ندارد) */
      if (txt(d.newProb)) {
        if (sameText(d.newProb, r.p.statement) || sameText(d.newProb, r.p.title) || sameText(d.newProb, (u0 || {}).one)) soft.push(["copy", "«مسئلهٔ تازه» همان مسئلهٔ اصلی است — چیزی را عوض کن (مجهول، داده یا شرط)"]);
        if (!d.newShare) miss.push("«مسئلهٔ تازه چه چیزی با این مشترک دارد؟»");
        else if (d.newShare === "form" && !mapOk(d.newMap)) miss.push("«ساختار — هم‌ریخت» نگاشت می‌خواهد: هر جزءِ این مسئله ⇐ جزءِ متناظر در تازه (مثلاً «شهرها ⇐ رأس‌ها»)");
        if (!spec(d.newWhy)) miss.push("«در یک خط: چه چیزی از این مسئله در آن هست؟» (دست‌کم سه واژهٔ معنادار)");
        else if (near(d.newWhy, d.newProb) || near(d.newWhy, r.p.statement)) soft.push(["copywhy", "خطِ «چه چیزی مشترک است» رونوشتِ صورت است — بگو دقیقاً چه چیزی"]);
      }
      unusedMiss(un, d.unused).forEach(function (x) { miss.push(x); });
      var sg = softGate(d, soft, miss);
      if (miss.length) { A.toast(missToast(d, miss, "بالای دکمه"), "bad"); var sgB = box.querySelector(".lp-softgate"); if (d.softShow && !sgB) rer(); else if (d.softShow && sgB) sgB.replaceWith(softField("lpBSoftWhy", d)); return; }
      var at = nowISO(), keep = {}; un.forEach(function (x) { keep[x.id] = { ans: d.unused[x.id].ans, why: txt(d.unused[x.id].why), t: x.t }; });
      var b = { state: L.state, chkHow: txt(d.chkHow), chkRes: d.chkRes, other: txt(d.other), glance: txt(d.glance), worked: txt(d.worked), use: txt(d.use), newProb: txt(d.newProb), unused: keep, want: d.want, at: at, done: true, from: "live" };
      if (txt(d.newProb)) { b.newShare = d.newShare; b.newWhy = txt(d.newWhy); if (d.newShare === "form") b.newMap = txt(d.newMap); }
      if (bestOpts.length) {
        var bv = d.best, bq = "";
        if (bv === "none") bq = ""; else if (/^chat:/.test(bv)) { bq = Ch[+bv.slice(5)] || ""; b.bestKind = "chat"; var bk = (ChI[+bv.slice(5)] || {}).k; if (bk) b.bestListQ = bk; } else { bq = Qs[+bv] || ""; b.bestKind = "q"; }
        b.bestQ = bq; L.bestQ = b.bestQ;
      }
      if (d.tool && d.tool !== "none") { var cc = Cs.filter(function (c) { return c[0] === d.tool; })[0]; if (cc) { b.bestCard = cc[0]; b.bestTool = cc[1]; } }
      if (!ab) {
        b.taste = txt(d.taste);
        if (F.spatial) { b.sym = txt(d.sym); b.units = txt(d.units); if (txt(d.letter)) b.letter = txt(d.letter); }
        if (F.limit) b.limit = txt(d.limit);
        if (F.depNo) b.depAgain = d.depAgain;
        if (F.dep || (F.depNo && d.depAgain === "yes")) b.mono = txt(d.mono);
        if (F.law) b.law = txt(d.law);
        if (F.nat === "practical") { b.approx = txt(d.approx); if (!F.spatial) b.units = txt(d.units); }
        if (F.parts.length) b.parts = F.parts.map(function (x, i) { return { t: x, ok: d.cp[i] }; });
        if (d.multi === "many") { b.multiW = txt(d.multiW); b.multiAll = d.multiAll; }
        if (F.lpod) b.podL = d.podL;
        if (F.cond.length) b.cond = txt(d.cond);
        if (F.transf) b.equiv = d.equiv;
        if (F.proof) { b.hyp = d.hyp; b.concl = d.concl; b.def = txt(d.def); }
        if (F.indirect) b.direct = txt(d.direct);
        if (sg) { b.soft = sg; (L.softLog = L.softLog || []).push({ where: "b", keys: sg.keys, why: sg.why, at: sg.at }); }
        if (F.ty === "find" && F.obj && d.multi) b.multi = d.multi;
        /* حکمِ صادقانهٔ بستن: «اثبات شد» فقط برای برهانِ کاملِ وارسی‌شده؛ گامِ شهودیِ ثابت‌نشده ⇒ «با گامِ شهودی»؛ «نتوانستم وارسی کنم» ⇒ «وارسی نشد» */
        var pfSteps = L.steps.filter(function (x) { return x.out && x.out.kind === "proof"; }), intu = L.steps.filter(function (x) { return x.intuitive; });
        /* A3: پلِ «خاص ⇐ عام» بی استدلالِ تعمیم ⇒ هرگز «اثبات شد»؛ A10: «اثبات یا رد کن» که رد شد ⇒ «رد شد»، نه «اثبات شد» */
        var noGen = F.obj && L.aux.some(function (a) { return a.crossed && a.crossed.gen === false; });
        var full = F.obj && pfSteps.length && (!F.proof || (d.hyp === "all" && d.concl === "same")) && (!F.transf || d.equiv !== "no");
        b.verdict = d.chkRes === "نتوانستم وارسی کنم" ? "unverified" : intu.length ? "intuitive" : noGen ? "special" : F.lpod ? (d.podL === "ok" ? "lifeok" : d.podL === "ref" ? "liferef" : "lifeunk")
          : d.multi === "many" && d.multiAll !== "all" && d.multiAll !== "completed" ? "partial" : cpImp(d, F) ? "impossible" : cpRange(d, F) ? "range" : full ? (F.pod && d.pod === "refuted" ? "refuted" : "proved") : "verified";
        /* F5 (s29): «بیش از یکی» یعنی شرط کافی نبود — کارتِ فهم هم همین را می‌گوید (دفترِ «کافی است؟»)، نه «کافی است» ِ آغاز */
        if (d.multi === "many" && suffNow(s) === "کافی است") (L.suffLog = L.suffLog || []).push({ at: at, d: A.today(), ans: "ناکافی است — چیزی کم است", why: "بازنگری: بیش از یک جواب پیدا شد", where: "b" });
        if (F.pod) b.pod = d.pod;
        if (b.verdict === "range") b.rangeW = txt(d.rangeW);
      }
      if (ab) { b.why = txt(d.why); b.src = d.src; b.gain = txt(d.gain); }
      s.b[1] = b; U.seed(s, "b");
      if (g && g.guess && d.hit) { g.hit = d.hit; g.hitAt = at; if (txt(d.hitWhy)) g.hitWhy = txt(d.hitWhy); }
      if (g && (b.verdict === "proved" || b.verdict === "refuted") && guessFate(g) === "ok") { g.proved = at; }
      if (g && guessFate(g) === "refuted") { g.refuted = at; delete g.proved; }
      if (g && !ab) { var gfv = guessFate(g); if (gfv === "refuted") closeGuessCase(g, "نادرست", "بازنگری: " + clip(g.hitWhy || b.chkHow || "", 160)); else if (gfv === "ok" && (b.verdict === "proved" || b.verdict === "refuted" || b.verdict === "lifeok")) closeGuessCase(g, "درست", "بازنگری: " + VERDICT_FA[b.verdict]); }
      ((L.defects || []).filter(function (x) { return !x.resolvedAt; })).forEach(function (x) { x.resolvedAt = at; });
      var les = { lv: 1, use: b.use, newProb: b.newProb, glance: b.glance, at: at, live: true };
      if (b.use && A.newCard) { var cd = A.newCard("در مسئلهٔ «" + r.p.title + "» چه درسی گرفتی و کجای دیگر به کارش می‌بری؟ (بی‌نگاه)", b.use + (b.newProb ? "\nمسئلهٔ تازه‌ای که ساختی: " + b.newProb : "") + (b.worked ? "\nچه خوب کار کرد: " + b.worked : ""), { pb: pid, due: A.addDays(A.today(), 1) }); les.card = cd && cd.id; }
      if (b.use) s.lessons.push(les);
      /* «مسئلهٔ تازه‌ای که خودت ساختی» ⇒ مسئلهٔ حل‌نشدهٔ تازه، خفته تا پلهٔ دومِ نردبان؛ داور، نوع و فضایی بودن را از همین مسئله ارث می‌برد (R2) */
      if (b.newProb) { var nr = create(clip(b.newProb, 80), b.newProb, "", { origin: { type: "lprob", id: pid, share: b.newShare || "", map: b.newMap || "", why: b.newWhy || "" }, dormant: A.addDays(A.today(), LADDER[1]) }); b.newPid = nr.p.id; L.made = (L.made || []).concat([nr.p.id]); }
      if (ab) {
        var w = s.will = s.will || {}; w.steps = w.steps || []; w.log = w.log || [];
        var riv = U.nextIv(LADDER[0], true);
        w.drop = { at: at, why: b.why, src: b.src, trig: "live:abandon", due: A.addDays(A.today(), riv), iv: riv };
        w.log.push({ at: at, kind: "commit", trig: "live:abandon", desire: "drop", hope: "", budget: "" });
      }
      closeOpen(s, L.state);
      L.closedAt = at; L.closedD = A.today(); delete BKD[pid]; delete L.bDraft; if (dTimer) clearTimeout(dTimer); S.put(pg); S.put(r);
      clearBad(); A.toast(ab ? "کنار گذاشتنِ آگاهانه ثبت شد؛ " + A.fdate(s.will.drop.due) + " یک بار می‌پرسد." : (b.verdict === "proved" ? (F.ty === "find" ? "حل شد. " : "اثبات شد. ") : b.verdict === "refuted" ? "رد شد (حکم نادرست است). " : "") + (guessFate(g) === "refuted" ? "حدسِ پیش از حلت رد شد. " : "") + "بازنگری ثبت شد: درس، کارتِ مرور، و مسئلهٔ تازه‌ات " + A.fdate(A.addDays(A.today(), LADDER[1])) + " برمی‌گردد.");
      A.render();
    } }, ab ? "ثبتِ کنار گذاشتن" : defect ? "ثبتِ ایراد — برگرد (ناتمام)" : "ثبتِ بازنگری"),
      h("button", { class: "btn ghost sm lp-reopen", type: "button", onclick: function () { saveNow(); L.state = "open"; S.put(pg); A.go("lprob", pid, "exec"); } }, "برگرد — هنوز حل نشده")));
    box.addEventListener("input", saveDraft); box.addEventListener("change", saveDraft);
    return box;
  }
  var VERDICT_FA = { proved: "✅ اثبات شد — همهٔ گام‌ها ثابت شدند و بازنگری ایرادی نیافت", impossible: "✅ ناممکن (اثبات شد) — نشان دادی که شرط‌ها با هم برآوردنی نیستند",
    lifeok: "✅ تأیید شد — شواهدِ واقعیت با فرضیه خواند (برهان نیست؛ شاهدِ تازه می‌تواند عوضش کند)", liferef: "✅ رد شد — شواهدِ واقعیت فرضیه را رد کرد", lifeunk: "بسته شد — هنوز نامعلوم: شواهد برای داوری ناکافی بود",
    partial: "حل شد — بیش از یک جواب و شرط کافی نبود: هنوز همهٔ جواب‌ها یافته نشده (نه «اثبات شد»)", refuted: "✅ رد شد — حکم نادرست است: ردِ تو (مثالِ نقض یا برهانِ خلاف) وارسی شد و ایرادی نداشت",
    range: "✅ حل شد — جواب: بازه یا «دست‌نیافتنی» (با دلیل)",
    special: "حل شد — ولی از حالتِ خاص به عام بدون استدلال (هنوز ثابت نشده)", verified: "حل شد — وارسی: نتیجه سالم ماند", intuitive: "حل شد — با گامِ شهودیِ هنوز ثابت‌نشده", unverified: "حل شد — وارسی نشد" };
  A.LIVE_VERDICT_FA = VERDICT_FA;   // دورِ ۲۱ (R4): یک واژه‌نامهٔ حکم برای پرونده (هرگز «intuitive» ِ خام)
  /* دورِ ۲۸ (R7 surface، C100 — A28-39 pwA2 p7 «حکمِ وارسی: «کنار رفت…» (اصلاح شد ⇐ «maybe»)»): حکمِ وارسیِ گفت‌وگو (verified/maybe) در سطرِ «تغییر» با واژهٔ خودِ پرونده
     (همان VERD_FA ِ a40)، هرگز مقدارِ خامِ انگلیسی؛ VERDICT_FA ِ بستن («maybe» ندارد) دست نمی‌خورد */
  var CHKVERD_FA28 = { verified: "وارسی شد — با پیام‌های خودت", maybe: "شاید — به گزارشِ گفت‌وگو، از پیام‌هایت سنجیده نشد", unverified: "وارسی نشد" };
  function chkVerdFa28(v) { return VERDICT_FA[v] || CHKVERD_FA28[v] || "حکمِ پیشین"; }
  A.liveChkVerdFa28 = chkVerdFa28;
  /* A1 (دورِ ۳، s11/s21/s26): «حدست — اثبات شد» فقط وقتی حدس رد نشده است؛ حدسِ ردشده «رد شد» است، با پاسخِ «چرا شهودت خطا رفت؟» (R5) */
  /* G5 (دورِ ۶، s06): مسئلهٔ یافتنی که همهٔ گام‌هایش ثابت شد «حل شد» است، نه «اثبات شد» (حکمی نبود که ثابت شود)؛ داده همان «proved» می‌ماند */
  function vLabel(vd, ty, b) { if (vd === "proved" && ty === "find") return "✅ حل شد — همهٔ گام‌ها ثابت شدند و بازنگری ایرادی نیافت"; if (vd === "range") return VERDICT_FA.range + (b && b.rangeW ? ": «" + clip(b.rangeW, 120) + "»" : ""); return VERDICT_FA[vd]; }
  function guessFate(g) { return !g || !g.guess ? "" : g.hit === "نادرست بود" ? "refuted" : g.hit === "تاحدی" ? "part" : "ok"; }
  function backSummary(s) {
    var b = s.b && s.b[1]; if (!b || !b.done) return null; var g = s.g && s.g[1], L = live(s), gf = guessFate(g);
    return h("div", { class: "small lp-lbsum", "data-verdict": b.verdict || "" }, h("p", {}, b.state === "abandoned" ? "کنار گذاشته شد: «" + (b.why || "") + "»" : vLabel(b.verdict, typeOf(null, s), b) || "حل شد — وارسی: " + (b.chkRes || "")),
      gf === "ok" && (b.verdict === "proved" || b.verdict === "refuted") ? h("p", { class: "good lp-proved" }, "حدسِ پیش از حلت «" + clip(g.guess, 100) + "» — " + (b.verdict === "refuted" ? "درست درآمد: برهان (ردِ حکم) یقین می‌دهد." : typeOf(null, s) === "find" ? "درست درآمد: حلی با گام‌های ثابت‌شده یقین می‌دهد (نه «احتمالاً»)." : "اثبات شد (نه «احتمالاً»: برهان یقین می‌دهد).")) : null,
      gf === "refuted" ? h("p", { class: "warnline lp-guessrefuted" }, "حدسِ پیش از حلت «" + clip(g.guess, 100) + "» — رد شد: آنچه حل نشان داد خلافِ آن بود." + (g.hitWhy ? " چرا شهودت خطا رفت (نوشتهٔ خودت): «" + clip(g.hitWhy, 160) + "»" : "")) : null,
      gf === "part" ? h("p", { class: "muted lp-guesspart" }, "حدسِ پیش از حلت «" + clip(g.guess, 100) + "» — فقط تاحدی درست بود" + (g.hitWhy ? ": «" + clip(g.hitWhy, 160) + "»" : ".")) : null,
      (L.aux || []).some(function (a) { return a.crossed && a.crossed.gen === false; }) ? h("p", { class: "warnline lp-nogen" }, "از حالت خاص به عام بدون استدلال: نتیجهٔ مسئلهٔ کمکیِ خاص بی استدلالِ تعمیم (استقرا، «برای هر …» با دلیل، تقارن) به حکمِ کلی رسید — حالتِ خاص چیزی کلی را ثابت نمی‌کند.") : null,
      (L.defects || []).length ? h("p", { class: "muted lp-defsum" }, "بازنگری " + fa(L.defects.length) + " بار ایراد یافت و برگشتی — همان ایرادها هم درس‌اند.") : null,
      b.use ? h("p", {}, "درس: " + b.use) : null, b.taste ? h("p", { class: "muted" }, "سلیقه‌ات: " + b.taste) : null, b.newProb ? h("p", {}, "مسئلهٔ تازه‌ات: " + b.newProb) : null,
      b.bestQ ? h("p", { class: "muted" }, "پرسشی که بیشتر کمک کرد: «" + b.bestQ + "»") : null,
      b.newPid && rec(b.newPid) ? h("button", { class: "linkish", type: "button", onclick: function () { A.go("lprob", b.newPid); } }, "🔭 مسئلهٔ تازه‌ات") : null);
  }

  /* ---------- صفحهٔ یک مسئلهٔ حل‌نشده ---------- */
  /* بخشی که خودت باز یا بسته کردی با بازسازیِ صفحه (مثلاً پس از انتخابِ یک گزینه) همان می‌ماند */
  var SECO = {};
  function sec(key, title, open, body, cls) {
    var sk = (A.state && A.state.arg) + "|" + key, op = SECO[sk] != null ? SECO[sk] : open;
    var det = h("details", { class: "card lp-sec " + (cls || ""), "data-sec": key, open: op ? true : null }, h("summary", {}, h("strong", {}, title)));
    det.addEventListener("toggle", function () { SECO[sk] = det.open; });
    (Array.isArray(body) ? body : [body]).forEach(function (b) { if (b) det.appendChild(b); });
    return det;
  }
  var LAST_NAV = "";
  A.V.lprob = function (pid, sub) {
    var nav = pid + "|" + (sub || ""); if (nav !== LAST_NAV) { LAST_NAV = nav; clearBad(); Object.keys(SECO).forEach(function (k) { if (k.indexOf(pid + "|") === 0) delete SECO[k]; }); }
    var r = rec(pid); if (!r) return A.empty("مسئله پیدا نشد.", h("button", { class: "btn", onclick: function () { A.go("e_prob", null, "live"); } }, "مسئله‌های حل‌نشده"));
    var pg = pgOf(pid), s = solOf(pg), L = live(s), t = A.today();
    /* «🌱» ِ رها کردن: «نه — دوباره پیش می‌برمش» ⇒ مسئله دوباره باز */
    if (L.state === "abandoned" && s.will && !s.will.drop && (s.will.log || []).some(function (x) { return x.kind === "drop-recheck" && x.keep === "back" && String(x.at) > String(L.stateAt || ""); })) { L.state = "open"; L.backAt = nowISO(); delete s.b[1]; S.put(pg); }
    var ph = phaseOf(s), want = sub === "u" || sub === "plan" || sub === "exec" || sub === "back" ? { u: "u", plan: "p", exec: "c", back: "b" }[sub] : ph;
    var root = h("div", { class: "page lp-page", dir: "rtl", "data-lp-nat": natOf(s, r), "data-lp-kind": natOf(s, r), "data-lp-ph": ph, "data-lp-coach": r.coach ? "1" : null });
    var strip = h("div", { class: "row gap wrap lp-strip" }, ["u", "p", "c", "b"].map(function (k) { return h("span", { class: "chip" + (k === ph ? " on" : ""), "data-ph": k }, phName(k, r, s)); }));
    root.appendChild(A.head("🔭 مسئلهٔ حل‌نشدهٔ خودم · " + phName(ph, r, s), mx(r.p.title), mx(r.p.statement), h("div", { class: "col gap" }, strip,
      h("div", { class: "row gap wrap" }, h("button", { class: "btn ghost sm", type: "button", onclick: function () { A.go("e_prob", null, "live"); } }, "← مسئله‌های حل‌نشده"),
        A.V.dossier ? h("button", { class: "btn ghost sm lp-dossier", type: "button", onclick: function () { A.go("dossier", pid); } }, "📜 پروندهٔ کامل") : null,
        ph !== "u" && ph !== "done" ? h("button", { class: "btn ghost sm lp-stuck", type: "button", onclick: function () { stuck(r, pg, s, null); } }, "🪢 گیر کرده‌ام — گره‌گشا با همین مسئله") : null,
        r.origin && r.origin.type === "lprob" && rec(r.origin.id) ? h("button", { class: "linkish small", type: "button", onclick: function () { A.go("lprob", r.origin.id); } }, backFrom(r)) : null))));
    /* E5 (دورِ ۴، s24): مسئلهٔ «ساختار — هم‌ریخت» نگاشتِ خودِ کاربر را با خود می‌آورد */
    if (r.origin && r.origin.type === "lprob" && txt(r.origin.map)) root.appendChild(h("p", { class: "card soft small lp-childmap" }, "نگاشتی که در بازنگریِ «" + clip((rec(r.origin.id) || { p: { title: "" } }).p.title, 40) + "» نوشتی: «" + r.origin.map + "» — هر گامِ این را از راهِ همین نگاشت با حلِ آن مقایسه کن."));
    if (r.dormant && r.dormant > t && !r.woke) root.appendChild(h("p", { class: "card soft small lp-dormnote" }, "این مسئله را خودت در بازنگری ساختی؛ " + A.fdate(r.dormant) + " برای حل برمی‌گردد — می‌توانی همین حالا هم شروعش کنی."));
    /* برگشتِ مسئلهٔ ساختهٔ خودت: «شروع می‌کنم» یا «فعلاً نه» — «فعلاً نه» یک پله دورتر روی همان نردبان (۳ ⇐ ۷ ⇐ ۲۱ ⇐ ۶۰)، نه هر روز */
    if (r.dormant && r.dormant <= t && !r.woke) root.appendChild(h("section", { class: "card soft lp-wake" }, h("p", { class: "small" }, "مسئله‌ای که خودت در بازنگری ساختی برگشته است. حالا حلش می‌کنی؟"),
      h("div", { class: "row gap wrap" }, h("button", { class: "btn sm lp-wakego", type: "button", onclick: function () { r.woke = nowISO(); delete UD[pid]; S.put(r); A.go("lprob", pid, "u"); } }, "شروع می‌کنم"),
        h("button", { class: "btn ghost sm lp-snooze", type: "button", onclick: function () { var iv = U.nextIv(r.dIv || LADDER[1], true); r.dIv = iv; r.snoozes = (r.snoozes || 0) + 1; r.dormant = A.addDays(t, iv); S.put(r); A.toast("باشد؛ " + A.fdate(r.dormant) + " دوباره می‌پرسد."); A.go("e_prob", null, "live"); } }, "فعلاً نه"))));
    try { var rv = U.reviewPanel(r.p, pg); if (rv) root.appendChild(rv); } catch (e) { console.warn(e); }
    try { var stc24 = staleCard(pid); if (stc24) root.appendChild(stc24); } catch (e) { console.warn(e); }   // دورِ ۲۴ (R3، B24·D17): «🕰 کهنه پس از اصلاح»
    /* E8 (دورِ ۴، s19): گامِ 🌱 که همین امروز ثبت شد همین حالا «انجامش دادی؟» نمی‌خواهد (پیش‌تر بلافاصله پس از ثبت، کارتِ 🌱 ِ خالی دوباره می‌آمد) */
    try { var wOpen = s.will && (s.will.steps || []).filter(function (x) { return !x.closed; }).pop(), wToday = !!(wOpen && A.localDay && A.localDay(wOpen.at) === t);
      var wd = A.willDue ? A.willDue().filter(function (x) { return x.kind === "prob" && x.id === pid && !(x.what === "step" && wToday); }) : []; if (wd.length) { var hs = A.willHost("prob", pid); if (hs) root.appendChild(A.willCard(hs, "due")); } } catch (e) { console.warn(e); }
    try { var cc = coachCard(r, pg, s, ph); if (cc) root.appendChild(cc); } catch (e) { console.warn(e); }
    try { var ic = incubCard(r, pg, s); if (ic) root.appendChild(ic); } catch (e) { console.warn(e); }
    try { var ck = checkinCard(r, pg, s); if (ck) root.appendChild(ck); } catch (e) { console.warn(e); }
    var os = openStep(s);
    if (os && (os.due <= t || chatOut(os)) && ph === "c") root.appendChild(outcomeCard(r, pg, s, os));   // RN2a: گزارشِ گفت‌وگو ⇒ فرم همان دم، حتی پیش از موعد
    /* تور ۱ (s34): امید/میلِ کم در آغاز ⇒ «🌱 کوچک‌ترین گامِ بعد» پیش از کارتِ کاملِ فهم؛ بعد به فهم می‌رود */
    var lowStart = ph === "u" && r.hope === "low" && !uOf(s) && !r.lowDone && A.willHost && A.willCard;
    if (lowStart) {
      var hsL = A.willHost("prob", pid), wl0 = hsL && hsL.box.will, committed = !!(wl0 && (wl0.log || []).some(function (x) { return x.trig === "live:lowstart"; }));
      if (hsL) root.appendChild(h("div", { class: "col gap lp-lowstart" }, prov("will"), A.willCard(hsL, "live:lowstart", "گفتی امید یا میلت کم است. پیش از فهمِ کامل، فقط کوچک‌ترین گامِ بعد: آن‌قدر کوچک که مطمئنی انجامش می‌دهی — حتی «فقط صورتِ مسئله را دوباره بخوانم». بعد با هم آن را می‌فهمیم."),
        h("button", { class: "btn " + (committed ? "" : "ghost ") + "sm lp-lowgo", type: "button", onclick: function () { r.lowDone = nowISO(); S.put(r); A.go("lprob", pid, "u"); } }, committed ? "گامِ کوچکم را نوشتم — حالا بفهمیمش" : "حالا مستقیم به فهمِ مسئله می‌روم")));
    }
    /* فهم */
    root.appendChild(sec("u", "۱) فهمِ مسئله" + (uOf(s) && ph !== "u" ? " ✓" : ""), want === "u" && !lowStart, ph === "u" ? uCard(r, pg, s) : [uSum(s),
      ph !== "done" ? h("button", { class: "btn ghost sm lp-reu2", type: "button", onclick: function () { L.reU = true; S.put(pg); A.go("lprob", pid, "u"); } }, "↺ دوباره فهمِ مسئله") : null]));
    /* پیوستِ گفت‌وگو (A.liveAttach) از همان آغاز دیده شود — عکسی که هنگامِ گفتنِ صورت فرستاده شد، در مرحلهٔ فهم هم (ادغامِ G1/G2) */
    if (ph === "u") { try { var al0 = attachList(s); if (al0) root.appendChild(al0); } catch (e) { console.warn(e); } return root; }
    /* طرح */
    var planBody = [suffCard(r, pg, s, "p"), askCard(r, pg, s), relatedCard(r, pg, s), backCard(r, pg, s), auxCard(r, pg, s), movesCard(r, pg, s), planCard(r, pg, s), ph === "p" ? incubBtn(r, pg, s, "p") : null];
    root.appendChild(sec("p", "۲) طرح" + (L.plan && L.plan.at ? " ✓" : ""), want === "p", planBody));
    /* اجرا */
    var exBody = [];
    if (!(L.plan && L.plan.at)) exBody.push(h("p", { class: "small muted" }, "اول طرحت را ثبت کن (بخشِ ۲) — بعد گامِ واقعیِ بعد، با پیش‌بینی."));
    else if (ph === "c") {
      exBody.push(defectCard(s));
      exBody.push(closeGateCard(r, pg, s));
      exBody.push(guessPanel(r, pg, s));
      exBody.push(stepsList(s));
      exBody.push(eqCard(r, pg, s));
      if (os && os.due > t && !chatOut(os)) exBody.push(h("div", { class: "card soft small lp-cur" }, "گامِ جاری: «", mx(os.text), "» — وارسی " + A.fdate(os.due) + " ",
        h("button", { class: "btn ghost sm lp-early", type: "button", onclick: function () { os.due = t; var f0 = os.fc && S.get(os.fc); if (f0) { f0.due = t; S.put(f0); } S.put(pg); A.render(); } }, "زودتر انجامش دادم — نتیجه را ثبت کنم")));
      if (!os) { exBody.push(afterCard(r, pg, s)); exBody.push(stepForm(r, pg, s)); exBody.push(incubBtn(r, pg, s, "c")); }
      exBody.push(h("div", { class: "row gap wrap lp-endrow" },
        h("button", { class: "btn ghost sm lp-solved", type: "button", onclick: function () { solveClick(r, pg, s); } }, "✅ حل شد — بازنگری"),
        h("button", { class: "btn ghost sm lp-abandon", type: "button", onclick: function () { L.state = "abandoned"; L.stateAt = nowISO(); L.stateD = A.today(); S.put(pg); A.go("lprob", pid, "back"); } }, "⏹ آگاهانه کنارش می‌گذارم")));
    } else exBody.push(stepsList(s));
    root.appendChild(sec("c", "۳) " + phName("c", r, s), want === "c", exBody));
    root.appendChild(sec("claims", "ادعاهای درونِ مسئله" + (L.claims.length ? " (" + fa(L.claims.length) + ")" : ""), want === "p" || want === "c", claimsCard(r, pg, s), "lp-claimsec"));
    if (ph === "b" || ph === "done") root.appendChild(sec("b", "۴) بازنگری", true, ph === "b" ? lookBack(r, pg, s) : backSummary(s)));
    try { var al = attachList(s); if (al) root.appendChild(al); } catch (e) { console.warn(e); }
    try { if (A.HOST && A.HOST.upload && A.attachSection) root.appendChild(A.attachSection(r.id, { group: "مسئله‌های من", title: r.p.title || "مسئله" })); } catch (e) { console.warn(e); }
    return root;
  };
  /* e_prob با شناسهٔ مسئلهٔ زنده (پیوندهای «امروز»، 🌱، مرورِ فاصله‌دار، آینهٔ درایو) ⇒ همین صفحه */
  var rawE = A.V.e_prob;
  if (rawE) A.V.e_prob = function (pid, tab) { if (pid && rec(pid)) return A.V.lprob(pid, tab === "sim" ? null : tab); return rawE.apply(this, arguments); };
  /* همهٔ خواننده‌های «مسئله» (🌱، مرورِ فاصله‌دار، کارنامه) این مسئله را هم بیابند — بی آن‌که در شبیه‌ساز، حرکت‌ها یا گرافِ «prob» بیاید (A.probs دست نمی‌خورد) */
  var rawG = A.getProb;
  if (rawG) A.getProb = function (id) { var p = rawG(id); if (p) return p; var r = rec(id); return r ? r.p : p; };

  /* ---------- «امروز»: یک سطر برای هر نوع ---------- */
  A.liveDue = function () {
    var t = A.today(), steps = [], back = [], incub = [], coach = [], checkin = [], kept = [];
    lives().forEach(function (r) {
      if (r.dormant && r.dormant <= t && !r.woke) back.push(r);
      var pg = S.get("eprog_" + r.p.id); if (!pg || !pg.solve || !pg.solve.live) return;
      var s = solOf(pg), o = openStep(s), ph = phaseOf(s); if (o && o.due <= t && ph === "c") steps.push({ r: r, st: o });
      var L = live(s);
      if (ph !== "done" && L.incub && !L.incub.back && L.incub.due <= t) incub.push(r);   // «کنار بگذار تا فردا» ⇒ فردا: چه به ذهنت رسید؟
      if (r.coach && L.coach && L.coach.due && L.coach.due <= t && L.coach.last && !L.coach.last.back) coach.push(r);   // پیگیریِ فاصله‌دارِ مربیگری
      if (!(o && o.due <= t && ph === "c") && !(r.dormant && r.dormant > t && !r.woke) && checkDue(r, s)) checkin.push(r);
      /* دورِ ۲۲ (P8، بانکِ R22 #174): مسئلهٔ تازه‌ای که در بازنگری نگه داشته شد (b.newProbs، بی مسئلهٔ زنده) هم روی همان پلهٔ دومِ نردبان در «امروز» برمی‌گردد — تا خودش «باز کن» بزند */
      var bb = s.b && s.b[1]; ((bb && bb.newProbs) || []).forEach(function (x) { if (!x || x.pid || x.dismissed) return; var due = x.due || A.addDays(String(x.at || t).slice(0, 10), LADDER[1]); if (due <= t) kept.push({ r: r, x: x }); });   // مرورِ میانهٔ راه روی نردبانِ خودِ مسئله (روزی که گامی موعد دارد، همان سطرِ گام بس است — کارت در صفحه هست)
    });
    return { steps: steps, back: back, incub: incub, coach: coach, checkin: checkin, kept: kept };
  };
  function backFrom(r) {
    var o = r.origin || {}, pr = o.type === "lprob" ? rec(o.id) : null;
    if (o.type === "chat") return "ساخته‌شده در گفت‌وگو با دستیار";
    if (pr && o.via === "chat") return "ساخته از «" + clip(pr.p.title, 40) + "» در گفت‌وگو با دستیار";
    if (pr) return "از بازنگریِ «" + clip(pr.p.title, 40) + "»";
    return "از بازنگریِ یک مسئلهٔ دیگر";
  }
  if (typeof A.dueList === "function" && !A.dueList._live) {
    var rawDue = A.dueList;
    A.dueList = function () {
      var items = rawDue.apply(this, arguments) || [];
      try {
        var D = A.liveDue();
        if (D.steps.length === 1) { var x = D.steps[0]; items.push({ k: "knot", live: 1, txt: "🔭 گامِ واقعی: «" + clip(x.st.text, 70) + "» — انجامش دادی؟ چه شد؟", sub: "«" + clip(x.r.p.title, 50) + "» · پیش‌بینی‌ات: «" + clip(x.st.pred, 60) + "»", go: function () { A.go("lprob", x.r.p.id, "exec"); } }); }
        else if (D.steps.length > 1) items.push({ k: "knot", live: D.steps.length, txt: "🔭 " + fa(D.steps.length) + " گامِ واقعی موعدِ وارسی است — انجامش دادی؟ چه شد؟", sub: D.steps.slice(0, 3).map(function (y) { return "«" + clip(y.r.p.title, 40) + "»"; }).join(" · "), go: function () { A.go("lprob", D.steps[0].r.p.id, "exec"); } });
        /* متنِ «امروز» (تورِ پولیا دورِ ۲، rerunD s31/s34؛ ادغامِ G1/G2 — یک منبع، لایهٔ رونویسِ a27 برداشته شد): شمار با فهرست می‌خواند («و k تای دیگر»)،
           «دیروز» فقط اگر دیروز بود (وگرنه «n روز پیش»)، و برچسب از خاستگاهِ واقعی: بازنگریِ همین صفحه، گفت‌وگو با دستیار، یا ساخته از مسئلهٔ دیگری در گفت‌وگو */
        if (D.back.length === 1) { var b = D.back[0]; items.push({ k: "knot", live: 1, txt: "🧩 مسئلهٔ تازه‌ای که خودت ساختی برگشت: «" + clip(b.p.title, 70) + "»", sub: backFrom(b) + " — حالا حلش کن", go: function () { A.go("lprob", b.p.id, "u"); } }); }
        else if (D.back.length > 1) items.push({ k: "knot", live: D.back.length, txt: "🧩 " + fa(D.back.length) + " مسئلهٔ تازه‌ای که خودت ساختی برگشت", sub: D.back.slice(0, 3).map(function (y) { return "«" + clip(y.p.title, 40) + "»"; }).join(" · ") + (D.back.length > 3 ? " و " + fa(D.back.length - 3) + " تای دیگر" : ""), go: function () { A.go("lprob", D.back[0].p.id, "u"); } });
        D.incub.forEach(function (y) { var ic = live(solOf(pgOf(y.p.id))).incub || {}, d0 = ic.d || String(ic.at || "").slice(0, 10), n = d0 && A.daysBetween ? A.daysBetween(d0, A.today()) : 1;
          items.push({ k: "knot", live: 1, txt: "😴 " + (n > 1 ? fa(n) + " روز پیش" : "دیروز") + " «" + clip(y.p.title, 60) + "» را کنار گذاشتی — چه چیزی به ذهنت رسید؟", sub: "پس از تلاشِ جدی؛ همان را بنویس، حتی «هیچ»", go: function () { A.go("lprob", y.p.id); } }); });
        (D.kept || []).forEach(function (y) { items.push({ k: "knot", live: 1, txt: "🧩 مسئلهٔ تازه‌ای که در بازنگری ساختی برگشت: «" + clip(y.x.title || y.x.t, 70) + "»", sub: "از بازنگریِ «" + clip(y.r.p.title, 40) + "» — حالا حلش می‌کنی؟ («باز کن» در پروندهٔ همان مسئله)", go: function () { A.go("dossier", y.r.p.id); } }); });
        D.checkin.forEach(function (y) { items.push({ k: "knot", live: 1, txt: "🔭 میانهٔ راهِ «" + clip(y.p.title, 60) + "»: چه آموختی؟", sub: "دربارهٔ مسئله و دربارهٔ خودت — هنوز همان را می‌خواهی؟", go: function () { A.go("lprob", y.p.id); } }); });
        D.coach.forEach(function (y) { items.push({ k: "knot", live: 1, txt: "🧑‍🏫 پیگیریِ مربیگری: «" + clip((y.coach && y.coach.who) || "", 30) + "» — «" + clip(y.p.title, 50) + "»", sub: "این بار بی همان پرسش (یا با پرسشی کلی‌تر) می‌رسد؟", go: function () { A.go("lprob", y.p.id); } }); });
      } catch (e) { console.warn(e); }
      return items;
    };
    A.dueList._live = true;
  }

  /* ---------- INF15 (دورِ ۱۹b، DECISIONS_R19b) — اصلاحِ یک پیامِ پیشین، از هر فاصله: سویِ صفحه ----------
     مالک (۲۰۲۶-۱۰-۱۷): «اشتباه گفتم، منظورم … بود» باید همه‌چیزِ ساخته از آن پیام را برگرداند. هر رکوردی که از پیامی ساخته شد شناسهٔ همان پیام را دارد
     (src: {sess, mid})؛ رکوردهای کهنه‌تر بی شناسه با همان نشانه‌های پیشین شناخته می‌شوند (متنِ پیام در گزارشِ گام، «sess + زمان» برای حدس و پایانِ
     گفت‌وگو). اصلاح هرگز چیزی را پاک نمی‌کند: مقدارِ پیشین در fixHist با «اصلاح شد ⇐» می‌ماند. دو راه، یک مسیر:
       • «✏️ اصلاح» روی حبابِ خودِ او (a40 ⇐ A.retractMsg(sess, msg, newText)) — کاربر داور است، بی مدل.
       • گزارشِ مدل coach_state.retract {msg, what, fix} (a27 ⇐ A.liveRetractChat(sess, rt, curText)) — صفحه می‌سنجد: تکه در پیامِ پیشینِ خودِ اوست،
         اصلاح در پیامِ کنونی است و نشانهٔ اصلاحِ اول‌شخص دارد، و اصلاح با تکه یکی نیست.
     قلاب‌ها (A.onRetract(cb)): مربی (a27/a29) با همان رویداد انبارهای خودش (coach.guess، said/ans، وعده‌ها، رویدادهای کارنامه) را برمی‌گرداند. */
  /* شناسهٔ پیام = همان AS.msgId ِ مربی (a27): m.id، وگرنه "u" + seq، وگرنه "t" + زمان — یک شناسه برای هر دو سو */
  function msgId(m, i) { if (!m) return ""; var AS0 = A.ASSIST; if (AS0 && typeof AS0.msgId === "function") { try { var x = AS0.msgId(m); if (x) return String(x); } catch (e) { } }
    if (m.id) return String(m.id); if (m.seq != null) return "u" + m.seq; return m.at ? "t" + m.at : "m#" + (i == null ? "" : i); }
  A.liveMsgId = function (m) { return msgId(m); };
  function sysTurn(t) { return /^\s*\[(?:سامانه|اصلاحِ پیامِ قبلی)/.test(String(t || "")); }
  function umsgs(se) { return ((se && se.msgs) || []).filter(function (m) { return m && m.role === "user" && !sysTurn(m.text); }); }
  /* نرمالِ مقایسه: رقمِ فارسی/عربی ⇒ لاتین، ی/ک، نیم‌فاصله ⇒ فاصله، منهای یونیکد ⇒ «-» */
  function nz(t) { return String(t == null ? "" : t).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); })
    .replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[ً-ْٰـ]/g, "").replace(/[‌‏‎]/g, " ").replace(/[−–]/g, "-").replace(/\s+/g, " ").trim(); }
  function msgFind(se, ref) {
    var U0 = umsgs(se), all = (se && se.msgs) || [];
    if (ref && typeof ref === "object") return all.indexOf(ref) >= 0 && ref.role === "user" ? ref : null;
    if (typeof ref === "number" || /^\d+$/.test(String(ref == null ? "" : ref))) return U0[+ref - 1] || null;
    var k = String(ref || ""); if (!k) return null;
    var byId = all.filter(function (m, i) { return m && m.role === "user" && msgId(m, i) === k; })[0]; if (byId) return byId;
    var q = nz(k); return q.length >= 2 ? U0.filter(function (m) { return nz(m.text).indexOf(q) >= 0; }).pop() || null : null;
  }
  /* پیامِ کاربری که نوبتِ جاریِ دستیار پاسخِ آن است (برای برچسبِ منبعِ فیلدی که دستیار پر می‌کند) */
  function turnSrc() {
    var AS0 = A.ASSIST; if (!AS0 || typeof AS0.busy !== "function" || !AS0.busy() || !AS0._turnSession) return null;
    var se = AS0._turnSession, U0 = umsgs(se), m = U0[U0.length - 1]; return m ? { sess: se.id, mid: msgId(m), at: m.at || "" } : null;
  }
  A.liveTurnSrc = turnSrc;
  /* آخرین پیامِ کاربر در سشن تا زمانِ at (برای رکوردهای کهنهٔ بی شناسه) */
  function inferMid(sid, at) { var se = sid && S.get(sid); if (!se || !at) return ""; var o = ""; umsgs(se).forEach(function (m) { if (m.at && String(m.at) <= String(at)) o = msgId(m); }); return o; }
  function srcIs(src, sid, mid) { return !!(src && ((src.mid && src.mid === mid && (!src.sess || src.sess === sid)) || (src.parts || []).some(function (p) { return p && p.mid === mid && (!p.sess || p.sess === sid); }))); }
  /* دورِ ۲۱ (R3b، C21-4/B·D… s22): رکوردی که از چند پیام ساخته شد یک src برای هر span دارد (src.parts) — اصلاحِ هر کدام همان بخش را می‌یابد */
  /* دورِ ۲۲ (P3، C22-6 s25): همهٔ بندهای همان پیام (نه فقط نخستین) — «۱۰ تاشو چک کردم» بندِ چهارمِ پیامِ ۱ بود */
  function srcPart(src, sid, mid) { if (!src) return null; var P = (src.parts || []).filter(function (x) { return x && x.mid === mid && (!x.sess || x.sess === sid); }), p = P[0]; return p ? Object.assign({}, src, { mid: p.mid, msg: p.mid, span: P.map(function (x) { return x.span; }).join(" … "), at: p.at || src.at }) : src; }
  function sameClip(a, b, n) { return !!txt(a) && nz(clip(txt(a), n)) === nz(clip(txt(b), n)); }
  function msgTexts(m) { return [m.text].concat((m.textHist || []).map(function (x) { return x.text; })); }
  function sameAny(a, m, n) { return msgTexts(m).some(function (t) { return sameClip(a, t, n); }); }

  /* ---- دورِ ۲۰ (RO1/RO2، DECISIONS_R20): منبعِ هر رکورد = {sess, mid, msg, span, key, at} — span همان جمله/بندی از پیامِ او که رکورد از آن آمد.
     اصلاح فقط رکوردی را عوض می‌کند که span ِ آن تکهٔ اصلاح‌شده را دارد یا key اش همان است که مدل گزارش داد؛ بقیهٔ رکوردهای همان پیام دست نمی‌خورند. ---- */
  /* دورِ ۲۳ (Q4، D23-4 «؟۴۸۷؟»): «؟» ِ رقمِ نقاب‌دار مرزِ بند نیست */
  function clauses(t) { var T0 = String(t == null ? "" : t).replace(MASK_RE, function (c) { return c === "?" ? "\u0008" : "\u0007"; }); return clauses0(T0).map(function (c) { return c.replace(/\u0007/g, "؟").replace(/\u0008/g, "?"); }); }
  function clauses0(t) { return String(t == null ? "" : t).split(/[.!؟?؛;\n]+(?=\s|$)|[.!؟?؛;\n]{2,}|[،,]\s*|\s+(?:ولی|اما|و\s*بعدش?|بعدش)\s+/).map(txt).filter(Boolean); }
  function ctoks(t) { return tokz(nz(t)).map(function (w) { return hz(w).toLowerCase(); }).filter(function (w) { return w.length >= 2 || /\d/.test(w); }); }
  function overlapN(a, b) { var B = ctoks(b); return ctoks(a).filter(function (w, i, X) { return X.indexOf(w) === i && B.indexOf(w) >= 0; }).length; }
  function srcSpan(text, val) {
    var T = txt(text); if (!T) return ""; if (!txt(val)) return clip(T, 300);
    if (fzHas(T, val)) { var C0 = clauses(T).filter(function (c) { return fzHas(c, val); })[0]; if (C0) return clip(C0, 300);
      return clip(val, 600); }   // دورِ ۲۱ (ADDENDUM R3+، A21-3): مقداری که چند بندِ پیام را می‌پوشاند — span همهٔ آن بندهاست، نه فقط یکی
    var best = "", bn = 0, many = []; clauses(T).forEach(function (c) { var n = overlapN(val, c); if (n > bn) { bn = n; best = c; } if (n >= 2) many.push(c); });
    if (many.length > 1 && ctoks(val).length >= 6) return clip(many.join(" … "), 600);
    return clip(bn ? best : T, 300);
  }
  A.liveSrcSpan = srcSpan;
  /* پیامِ کاربر که این مقدار از آن آمد: بیشترین هم‌پوشانیِ واژه (دست‌کم نیمِ واژه‌های مقدار) — first: نخستین، وگرنه آخرین؛ نبود ⇒ null (منبع نامعلوم، نه پیامِ پایانی) */
  function bestMsg(se, val, first) {
    var V = ctoks(val), U0 = umsgs(se), best = null, bs = 0; if (!V.length) return null;
    U0.forEach(function (m) { var sc = fzHas(m.text, clip(txt(val), 60)) ? 1 : overlapN(val, m.text) / V.filter(function (w, i, X) { return X.indexOf(w) === i; }).length; if (sc >= 0.5 && (sc > bs || (!first && sc === bs))) { bs = sc; best = m; } });
    return best;
  }
  function mkSrc(sid, m, key, val) { var id = msgId(m); return { sess: sid, mid: id, msg: id, span: srcSpan(m.text, val), key: key || "", at: m.at || "", val: clip(txt(val), 300) }; }
  /* دورِ ۲۱ (R3b): مقداری که دستیار از چند پیامِ او ساخت (یا در نوبتِ «[سامانه]» پر کرد) ⇒ یک span برای هر پیامی که بندی از آن را دارد؛ منبعِ اصلی پیامی است
     که بیشترین هم‌پوشانی را دارد (برابری ⇒ نخستین) — نه پیامِ نوبت، نه پیامِ پایانی. بندهای مقدار با « و / ، / .» جدا می‌شوند تا هر بند به پیامِ خودش برسد. */
  function vClauses(v) { return String(v == null ? "" : v).split(/[.!؟?؛;\n،,]+|\s+و\s+(?=\S)/).map(txt).filter(function (c) { return ctoks(c).length; }); }
  function partOf(se, c) {
    /* دورِ ۲۲ (P3، C22-6 s25 «۱۰ تاشو چک کردم ⇒ ۸»): بندی که عیناً در پیامی آمده مقدم است — نه بندِ کوتاه‌ترِ پیامِ دیگر («خب ۱۰ تا چک کردم») با نسبتِ بیشتر */
    var best = null, bn = 0, br = 0, bx = 0, C0 = ctoks(c); umsgs(se).forEach(function (m) { clauses(m.text).forEach(function (mc) { var M0 = ctoks(mc), sh = C0.filter(function (w, i, X) { return X.indexOf(w) === i && M0.indexOf(w) >= 0; }), n = sh.length, r = n / Math.max(1, M0.length);
      if (!(n >= 2 || (n === 1 && /\d/.test(sh[0])) || (n === 1 && M0.length <= 2))) return;   // هم‌پوشانیِ معنادار: دو واژه، یا یک عدد، یا بندِ کوتاهِ پاسخ («همون صبح»)
      var ex = fzHas(mc, c) || fzHas(c, mc) ? 1 : 0;
      if (ex > bx || (ex === bx && (n > bn || (n === bn && r > br)))) { bx = ex; bn = n; br = r; best = { m: m, span: mc }; } }); });
    return bn ? best : null;
  }
  function mkSrcMulti(se, val, key) {
    if (!se || !txt(val)) return null; var parts = [], seen = {};
    vClauses(val).forEach(function (c) { var p = partOf(se, c); if (!p) return; var id = msgId(p.m), k = id + "|" + p.span; if (seen[k]) return; seen[k] = 1; parts.push({ mid: id, sess: se.id, span: clip(p.span, 300), at: p.m.at || "", vc: clip(c, 200), n: overlapN(c, p.span) }); });
    if (!parts.length) return null;
    var tot = {}; parts.forEach(function (p) { tot[p.mid] = (tot[p.mid] || 0) + p.n; }); var prim = parts.slice().sort(function (a, b) { return (tot[b.mid] - tot[a.mid]) || (String(a.at) < String(b.at) ? -1 : 1); })[0];
    var src = { sess: se.id, mid: prim.mid, msg: prim.mid, span: prim.span, key: key || "", at: prim.at, val: clip(txt(val), 300) };
    if (parts.some(function (p) { return p.mid !== prim.mid; })) src.parts = parts.map(function (p) { return { mid: p.mid, sess: p.sess, span: p.span, at: p.at, vc: p.vc }; });
    return src;
  }
  A.liveSrcMulti = function (sid, val, key) { return mkSrcMulti(S.get(sid), val, key); };
  /* منبعِ اصلی همان پیامی است که پیش‌تر هم بود (بیشترین هم‌پوشانیِ کلِ مقدار، bestMsg)؛ parts فقط وقتی همان پیام یکی از آن‌هاست افزوده می‌شود — بندی از پیامِ قدیمیِ
     مسئلهٔ دیگر منبعِ اصلی نمی‌شود */
  function srcOfVal(se, val, key) {
    var m = bestMsg(se, val, true), ms = mkSrcMulti(se, val, key); if (!m) return ms;
    var id = msgId(m), base = mkSrc(se.id, m, key, val); if (ms && ms.parts && ms.parts.some(function (p) { return p.mid === id; })) base.parts = ms.parts;
    return base;
  }
  /* قرارداد برای بخش‌های دیگر (مربی، تمرین): A.liveSrc(sess, msgRef|null, key, value) ⇒ src؛ بی msgRef همان پیامی که نوبتِ جاری پاسخِ آن است (یا بهترین هم‌پوشانی) */
  A.liveSrc = function (sid, ref, key, val) {
    var se = sid && S.get(sid); if (!se) return null; var m = ref != null ? msgFind(se, ref) : null;
    if (!m) { var ts = turnSrc(); m = ts && ts.sess === sid ? msgFind(se, ts.mid) : null; if (!m || (txt(val) && !overlapN(val, m.text))) m = bestMsg(se, val, true) || m; }
    return m ? mkSrc(se.id, m, key, val) : null;
  };

  /* ---- تکهٔ عوض‌شده: «مقدارِ پیشین ⇐ مقدارِ تازه» از (تکهٔ پیامِ پیشین، اصلاح، پیامِ کنونی) ---- */
  var WD = [["یکشنبه", 1], ["یک شنبه", 1], ["دوشنبه", 2], ["سه شنبه", 3], ["چهارشنبه", 4], ["پنجشنبه", 5], ["پنج شنبه", 5], ["جمعه", 6], ["شنبه", 0]];
  function wdOf(t) { var x = nz(t); for (var i = 0; i < WD.length; i++) if (new RegExp("(?:^|[^ء-ی])" + WD[i][0] + "(?![ء-ی])").test(x)) return { w: WD[i][1], tok: WD[i][0] }; return null; }
  function tokz(t) { return String(t == null ? "" : t).replace(/[،,؛!؟?«»"“”()]/g, " ").replace(/(\S)[.:](?=\s|$)/g, "$1").split(/\s+/).filter(Boolean); }
  function eqT(a, b) { return nz(a) === nz(b); }
  var RT_NUMW = ["یک", "یه", "دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "ده", "نیم"];
  /* دورِ ۲۳ (Q4، D23-8 oD1 «هر قرص ۰٫۳ گرمه» ⇐ «۰٫۲۵ گرمه»): ممیزِ فارسی «٫» هم عدد است — وگرنه «۰٫۳» واژه خوانده می‌شد، پنجرهٔ هم‌اندازه رد می‌شد و کلِ «هر قرص ۰٫۳» جای «۰٫۲۵» می‌نشست */
  function isNum(w) { var x = nz(w); return /^-?\d+(?:[.٫\/]\d+)?%?$/.test(x) || /^\d+(?:[.٫]\d+)?ه$/.test(x) || /^\d+(?:[.٫]\d+)?(?:\s*[×xX*]\s*\d+(?:[.٫]\d+)?)+$/.test(x) || RT_NUMW.indexOf(x) >= 0; }   // دورِ ۲۲ (P3، B·D4 s11): «۱۰×۱۰» هم یک عدد است
  function hz(w) { var x = nz(w); return x.length > 3 ? x.replace(/ه$/, "") : x; }
  function affix(F, X) { var p = 0, q = 0; while (p < F.length && p < X.length && eqT(F[p], X[p])) p++; while (q < F.length - p && q < X.length - p && eqT(F[F.length - 1 - q], X[X.length - 1 - q])) q++; return { p: p, q: q }; }
  function cores(F, X) {
    var a = affix(F, X), o = F.slice(a.p, F.length - a.q), n = X.slice(a.p, X.length - a.q);
    if (!o.length || !n.length) { if (a.p > 0) { o = [F[a.p - 1]].concat(o); n = [X[a.p - 1]].concat(n); } else if (a.q > 0) { o = o.concat([F[F.length - a.q]]); n = n.concat([X[X.length - a.q]]); } }
    return { o: o.join(" "), n: n.join(" ") };
  }
  /* دورِ ۲۰ (RO4): واژه‌ها با جایشان در متنِ اصلی ⇒ هستهٔ تفاوت به‌صورتِ زیررشتهٔ عینیِ متن (با نشانه‌گذاری) */
  function tokPos(t) { var o = [], re = /[^\s،,؛!؟?«»"“”()]+/g, mm; while ((mm = re.exec(t))) { var w = mm[0], e = mm.index + w.length; if (w.length > 1 && /[.:]$/.test(w)) { w = w.slice(0, -1); e--; } if (w) o.push({ t: w, s: mm.index, e: e }); } return o; }
  function exactCore(a, b) {
    var F = tokPos(a), X = tokPos(b); if (!F.length || !X.length) return null;
    var p = 0, q = 0; while (p < F.length && p < X.length && eqT(F[p].t, X[p].t)) p++; while (q < F.length - p && q < X.length - p && eqT(F[F.length - 1 - q].t, X[X.length - 1 - q].t)) q++;
    var i0 = p, i1 = F.length - q, j0 = p, j1 = X.length - q;
    if (i1 <= i0 || j1 <= j0) { if (p > 0) { i0--; j0--; } else if (q > 0) { i1++; j1++; } }
    if (i1 <= i0 || j1 <= j0) return null;
    return { o: a.slice(F[i0].s, F[i1 - 1].e), n: b.slice(X[j0].s, X[j1 - 1].e) };
  }
  /* دورِ ۲۷ (R2، C48؛ A27-9 s04 «۴ نفریم نه ۵» برای تکهٔ پیشینِ «ما ۵ نفر وارثیم نه ۴ نفر»): «X نه Y» در نقلِ پیشین یعنی مقدارِ آن پیام X است و Y نفی‌شده —
     بخشِ نفی‌شده («نه Y» / «به‌جای Y») مقدارِ پیشینِ او نیست. فقط وقتی Y عدد یا روزِ هفته است و پیش از «نه» در همان بند هم‌رده‌اش آمده (وگرنه «نه» شاید عددِ ۹ یا نفیِ دیگری است). */
  var NEG48 = /(^|[\s‌،,:؛])(?:نه|به[\s‌]*جای|بجای)[\s‌]+([^،,.؛;!؟?\n—–]{1,40})/g;
  function negStrip48(t) { t = String(t == null ? "" : t); var out = t, cut = [], m; NEG48.lastIndex = 0;
    while ((m = NEG48.exec(t))) { var a = m.index + m[1].length, Y = m[2], y0 = tokz(Y)[0] || "", pre = t.slice(0, a), cl = pre.split(/[.؛;!؟?\n—–]/).pop();
      var numY = isNum(y0) || /^[0-9۰-۹٠-٩]/.test(y0), wdY = !!wdOf(y0);
      if (!(numY && tokz(cl).some(isNum)) && !(wdY && !!wdOf(cl))) continue;
      /* Y تا پایانِ هم‌رده‌اش: عدد + یکا/نامِ شمرده‌شدهٔ پس از آن (همان که پیش از «نه» با X آمد) */
      var Yt = tokz(Y), k = 1; if (numY && Yt[1] && !isNum(Yt[1]) && tokz(cl).some(function (w) { return eqT(w, Yt[1]); })) k = 2;
      var z = a + m[0].length - m[1].length - Y.length, ys = Y.indexOf(Yt[k - 1]) + Yt[k - 1].length; cut.push([a, z + ys]); }
    for (var i = cut.length - 1; i >= 0; i--) out = out.slice(0, cut[i][0]) + out.slice(cut[i][1]);
    return out.replace(/[\s‌]{2,}/g, " ").replace(/[\s‌]+([،,.؛!؟?])/g, "$1").trim(); }
  A.liveNegStrip48 = negStrip48;
  /* دورِ ۳۲ (corr32، A32-18 A s01 p72–p73 «۱۸ میلیون و ۵۰۰ هم نیست؛ ۱۹ میلیونه» ⇒ صورت «… ۱۹ میلیون و ۵۰۰ …»، و سپس «همون ۱۸ میلیون» به صورت نرسید): هستهٔ تفاوتِ واژه‌به‌واژه
     از کمیتِ مرکب فقط رقمِ نخست را برمی‌داشت («۱۸» ⇒ «۱۹») و «و ۵۰۰» جا می‌ماند — مقداری ساخت که نه او گفت نه مدل (۱۹٬۰۰۰٬۵۰۰). وارسی با مقدار (همان خوانندهٔ مبلغِ صفحه، numPair30):
     وقتی نقلِ مدل و fix ِ او هر کدام یک کمیتِ مرکب‌اند و هستهٔ واژه‌ای تکه‌ای از آن کمیت است، جفت همان دو کمیتِ کامل است («۱۸ میلیون و ۵۰۰» ⇒ «۱۹ میلیون»). بی واژه‌خوانی. */
  function cmp32(frag, fix, r, srcT) { try { if (!r || (r.parts || []).length || !txt(frag) || !txt(fix)) return null;
      var A0 = occs24(String(frag)).filter(function (x) { return !x.word; }), B0 = occs24(String(fix)).filter(function (x) { return !x.word; });
      if (A0.length !== 1 || B0.length !== 1) return null;
      var MG = /^\s*(هزار|میلیون|میلیارد)(?![آ-ی])/, span = function (T, x) { var e = x.e, m = MG.exec(String(T).slice(e)); if (m) e += m[0].length; return String(T).slice(x.s, e).trim(); };
      var ao = span(frag, A0[0]), bn = span(fix, B0[0]);
      /* «۱۹» (نقلِ مدل، بی بزرگی) ⇐ «۱۸ میلیون»: بزرگیِ مقدارِ پیشین همان است که خودش در پیامِ منبع کنارِ همان عدد نوشت («۱۹ میلیونه») — وارسی با متنِ پیام، نه حدس */
      if (!A0[0].cmp30 && !B0[0].cmp30) { var mb = MG.exec(String(fix).slice(B0[0].e)); if (!mb || MG.test(String(frag).slice(A0[0].e)) || !txt(srcT) || nz(ao) !== nz(r.o)) return null;
        var re = new RegExp("(?:^|[^0-9۰-۹٠-٩.٫])" + String(ao).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*" + mb[1] + "(?![آ-ی]{2})"); if (!re.test(String(srcT))) return null;
        return { o: ao + " " + mb[1], n: bn, cmp32: true }; }
      if (!txt(ao) || !txt(bn) || nz(ao) === nz(r.o) || nz(ao).indexOf(nz(r.o)) < 0 || !numPair30(ao, bn)) return null;
      return { o: ao, n: bn, cmp32: true }; } catch (e) { return null; } }
  A.liveCmp32 = cmp32;
  function coreDiff(frag, fix, cur) {
    /* دورِ ۲۷ (R2، C48): بخشِ نفی‌شدهٔ نقلِ پیشین هستهٔ تفاوت نیست («ما ۵ نفر وارثیم نه ۴ نفر» ⇐ «۴ نفر»: ۵ ⇒ ۴، نه «۴ نفر» ⇒ «۴ نفر») */
    var fs48 = negStrip48(frag); if (fs48 && nz(fs48) !== nz(frag) && tokz(fs48).length) frag = fs48;
    var F = tokz(frag), X = tokz(fix); if (!F.length || !X.length) return null;
    /* دورِ ۲۰ (RO4): اصلاحِ یک‌تکه‌ایِ فرمول («n(n+1)/2» برای «حدسم n(n−1)/2») جای تنها تکهٔ فرمول‌وارِ همان پیام می‌نشیند */
    var FM = /[0-9۰-۹()\/^+\-−=×*·]/, Fr = txt(frag).split(" "), Xr = txt(fix).split(" "), fml = function (w) { return FM.test(w) && /[A-Za-z()\/^]/.test(w) && !/[ء-ی]/.test(w); };
    var fx = Xr.length === 1 && fml(Xr[0]) ? Fr.filter(fml) : [];
    if (fx.length === 1) return { o: fx[0], n: Xr[0] };
    var a = affix(F, X);
    if (a.p + a.q > 0) {
      var W = F;
      if (X.length < F.length) W = a.q > 0 && a.p === 0 ? F.slice(F.length - X.length) : a.p > 0 && a.q === 0 ? F.slice(0, X.length) : F;
      var c = cores(W, X);
      /* دورِ ۲۰ (RO4، B·D4/C20-9/A16): پنجرهٔ هم‌اندازه فقط وقتی هستهٔ تفاوت هم‌رده است (عدد/روزِ هفته: «۵ لیتر» ⇐ «۶») — جملهٔ تازهٔ کوتاه‌تر جای کلِ بقیهٔ تکه
         می‌نشیند («اول حالت خاص رو امتحان کنم» ⇐ «اول شکل بکشم»، نه «اول شکل بکشم رو امتحان کنم») */
      var same = function (a0, b0) { var A0 = tokz(a0), B0 = tokz(b0); return (A0.length && A0.every(isNum) && B0.length && B0.every(isNum)) || (!!wdOf(a0) && !!wdOf(b0)); };
      if (W !== F && !same(c.o, c.n)) { c = cores(F, X); W = F; }
      return { o: c.o, n: c.n, win: W.join(" "), winN: X.join(" ") };
    }
    /* «… نه Y» در پیامِ کنونی: Y (یا آغازِ آن) همان مقدارِ پیشین است */
    var ny = /(?:^|\s)نه\s+([^،,.؛!؟?\n]{1,60})/.exec(String(cur || "")), Fn = F.map(nz), Fh = F.map(hz);
    if (ny) { var Y = tokz(ny[1]); for (var k = Math.min(3, Y.length); k >= 1; k--) { var ys = Y.slice(0, k).map(hz); for (var i = 0; i + k <= Fh.length; i++) if (ys.every(function (y, j) { return Fh[i + j] === y; })) return { o: F.slice(i, i + k).join(" "), n: X.join(" ") }; } }
    /* لنگر: آغازِ اصلاح در تکه هست */
    var i0 = Fn.indexOf(nz(X[0]));
    if (i0 >= 0) { var r = 0; while (r < X.length && i0 + r < F.length && eqT(F[i0 + r], X[r])) r++;
      if (r < X.length && i0 + r < F.length && isNum(F[i0 + r]) && isNum(X[r])) { var W2 = F.slice(i0, Math.min(F.length, i0 + X.length)), c2 = cores(W2, X); return { o: c2.o, n: c2.n, win: W2.join(" "), winN: X.join(" ") }; }
      return { o: F.slice(i0, i0 + r).join(" "), n: X.join(" ") }; }
    /* هم‌رده: روزِ هفته، عدد */
    var wo = wdOf(frag), wn = wdOf(fix); if (wo && wn) { var ft = F.filter(function (w) { var z = wdOf(w); return z && z.w === wo.w; })[0] || wo.tok; return { o: ft, n: X.filter(function (w) { return wdOf(w); })[0] || X.join(" ") }; }
    var xn = X.filter(isNum), fnum = F.map(function (w, i) { return isNum(w) ? i : -1; }).filter(function (i) { return i >= 0; });
    /* دورِ ۲۲ (P3، D s34 «یه تا اسکیس»): اصلاحی که جملهٔ تازه است («یه اسکیس زدم و دومی رو نصفه ول کردم») عددِ تنها نیست — فقط وقتی همهٔ واژه‌های غیرِعددیِ اصلاح در تکه هستند */
    var Fh0 = F.map(hz), xNew = X.filter(function (w) { return !isNum(w) && ctoks(w).length && FUNC_W.indexOf(hz(w)) < 0 && Fh0.indexOf(hz(w)) < 0; });
    if (xn.length === 1 && fnum.length && !xNew.length) { var xi = X.indexOf(xn[0]), unit = X[xi + 1], pick = fnum.filter(function (i) { return unit && F[i + 1] && eqT(F[i + 1], unit); })[0];
      if (pick == null) pick = fnum[fnum.length - 1]; return { o: F[pick], n: xn[0] }; }
    return { o: F.join(" "), n: X.join(" ") };
  }
  /* دورِ ۲۱ (R3f، B·D4 s17/C21-4 s23): اصلاحی که چند عدد را با هم عوض می‌کند («۲۵ در ۳۵» ⇐ «۳۰ در ۴۰»، ✏️ «۲۰ … ۴ ستون» ⇐ «۲۵ … ۶ ستون») ⇒ یک تکه برای هر
     span ِ عوض‌شده؛ هر تکه با همسایهٔ معنادارش (واحد/نام) تا عددِ تنها جای دیگری ننشیند. پنجره‌ای از تکه که واژه‌های غیرِعددی‌اش با اصلاح یکی است. */
  function ctxTok(T, i, dir) { var j = i + dir; if (j < 0 || j >= T.length) return null; var w = T[j]; return !isNum(w) && ctoks(w).length && FUNC_W.indexOf(hz(w)) < 0 ? w : null; }
  function numParts(F, X) {
    if (!F.length || !X.length || X.length > F.length || !X.some(isNum)) return null;
    for (var i = 0; i + X.length <= F.length; i++) {
      var ok = true, diff = [];
      for (var j = 0; j < X.length && ok; j++) { var a = F[i + j], b = X[j]; if (eqT(a, b)) continue; if (isNum(a) && isNum(b)) diff.push(j); else ok = false; }
      if (!ok || diff.length < 2) continue;
      return diff.map(function (j) { var W = F.slice(i, i + X.length), r = ctxTok(W, j, 1), l = r ? null : ctxTok(W, j, -1), p = { o: W[j], n: X[j] };
        if (r) { p.win = W[j] + " " + r; p.winN = X[j] + " " + r; } else if (l) { p.win = l + " " + W[j]; p.winN = l + " " + X[j]; } return p; });
    }
    return null;
  }
  /* دورِ ۲۱ (R3e، bank #65/#66): تاریخِ خورشیدی («۳۰ مهر» ⇐ «۲ آبان») یک تکه است، نه فقط عددِ روز */
  var FA_MON = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"], FA_MON_RE = new RegExp("(\\d{1,2})\\s*(" + FA_MON.join("|") + ")(?![ء-ی]{2})");
  function faDateOf(t) { var x = nz(t), m = FA_MON_RE.exec(x); return m ? { d: +m[1], mo: FA_MON.indexOf(m[2]) + 1, txt: m[0] } : null; }
  function jParts(iso) { try { var P = new Intl.DateTimeFormat("en-u-ca-persian", { month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(new Date(iso + "T12:00:00Z")), o = {}; P.forEach(function (p) { if (p.type === "month" || p.type === "day") o[p.type] = +String(p.value).replace(/[^\d]/g, ""); }); return o; } catch (e) { return {}; } }
  function isoOfFa(fd, near) { if (!fd) return ""; var base = new Date(String(near || A.today()).slice(0, 10) + "T12:00:00Z").getTime(); if (isNaN(base)) return "";
    for (var k = 0; k <= 370; k++) for (var sg = 1; sg >= -1; sg -= 2) { if (!k && sg < 0) continue; var iso = new Date(base + sg * k * 864e5).toISOString().slice(0, 10), p = jParts(iso); if (p.month === fd.mo && p.day === fd.d) return iso; } return ""; }
  A.liveFaDateIso = function (t, near) { return isoOfFa(faDateOf(t), near); };
  var rawCoreDiff = coreDiff;
  /* دورِ ۲۲ (P3، بانکِ R22 #71 «۱۰×۱۰» ⇐ «۸ در ۸»): نوشتنِ ضرب با «در» همان «×» است — فقط همان تکهٔ ضرب، به خطِ خودِ پیامِ پیشین */
  var rawCoreDiff0 = rawCoreDiff;
  rawCoreDiff = function (frag, fix, cur) { var X = String(fix || "").trim(), mx0 = /^([0-9۰-۹]+(?:[.٫][0-9۰-۹]+)?)\s*(?:در|×|x|X|\*)\s*([0-9۰-۹]+(?:[.٫][0-9۰-۹]+)?)$/.exec(X), ft = tokz(frag).filter(function (w) { return /^[0-9۰-۹]+(?:[.٫][0-9۰-۹]+)?\s*[×xX*]\s*[0-9۰-۹]+/.test(w); });
    if (mx0 && ft.length === 1) { var sep = (/[×xX*]/.exec(ft[0]) || ["×"])[0]; return { o: ft[0], n: mx0[1] + sep + mx0[2] }; } return rawCoreDiff0(frag, fix, cur); };
  coreDiff = function (frag, fix, cur) { var fo = faDateOf(frag), fn = faDateOf(fix); if (fo && fn && (fo.d !== fn.d || fo.mo !== fn.mo)) { var ro = fzRe(fo.txt), rn = fzRe(fn.txt), mo0 = ro && ro.exec(String(frag)), mn0 = rn && rn.exec(String(fix)); return { o: mo0 ? mo0[0] : fo.txt, n: mn0 ? mn0[0] : fn.txt }; /* متنِ عینیِ او (رقمِ فارسی) */ } var P = numParts(tokz(frag), tokz(fix)); if (P) return { o: P.map(function (p) { return p.o; }).join(" … "), n: P.map(function (p) { return p.n; }).join(" … "), parts: P }; return rawCoreDiff(frag, fix, cur); };
  /* دورِ ۲۸ (R2، C88؛ D28-12 tD1 «طولِ پذیرایی … ۵ متر نیست، ۵٫۵ متره» ⇒ «۴ متر» ِ همان جمله جایگزین شد؛ B28·D8 nB1 «سومی رو قبول دارم: ۲ میلیون و ۸۰۰ منهای ۵۰۰ هزار
     میشه ۲ میلیون و ۳۰۰» ⇒ دادهٔ «۸۰۰» ⇒ «۳۰۰»): جفتِ اصلاح از حرفِ خودِ او، نه از جای قرارگیری در تکه (پنجرهٔ پسوند/پیشوند که «۴ متر» یا «۲ میلیون و ۸۰۰» را برمی‌داشت):
     (۱) «X نیست/نبود، Y» یا «Y … نه X» ⇒ همان X ِ نام‌برده (اگر در تکه نیست ⇒ absent28: صفحه می‌پرسد کدام عدد — a27 retractCheck)؛
     (۲) بازگفتِ همان جمله با تنها یک تکهٔ متفاوت ⇒ همان تکه — کوچک‌ترین، عدد با واژه‌های بزرگی‌اش («۲ میلیون و ۵۰۰» ⇐ «۲ میلیون و ۳۰۰»)؛ نتیجه‌ای که اصلاح شد هرگز داده‌ای را عوض نمی‌کند. */
  var MAG28 = /^(?:و|هزار|میلیون|میلیارد|میلیار|هزارتومن)$/;
  function phr28(T, i, dir) { var j = i; while (T[j + dir] && (isNum(T[j + dir].t) || MAG28.test(nz(T[j + dir].t)))) j += dir; if (dir < 0) while (j < i && nz(T[j].t) === "و") j++; else while (j > i && nz(T[j].t) === "و") j--; return j; }
  function named28(cur, fix) { try {
      var own = String(cur || ""); if (/^\s*\[اصلاحِ?[\s‌]*پیامِ?[\s‌]*قبلی\]/.test(own)) return null; own = own.replace(/«[^»]*»|"[^"]*"/g, " ");
      /* دورِ ۳۱ (bind، C31-36 pwC2 «۲٪ مردمه، نه ۱٪»): «٪» ِ فارسی همان «%» است برای خواندنِ عدد (isNum)؛ برش‌ها از متنِ خودِ او (own0) — نوشته‌اش همان می‌ماند */
      var own0 = own; own = own.replace(/٪/g, "%");
      var fv = numOccs(String(fix || "")).map(function (o) { return o.v; }); if (!fv.length) return null;
      /* عبارتِ چندعددی («۸ در ۸ بود نه ۱۰ در ۱۰»، «۲۵ در ۳۵ نبود، ۳۰ در ۴۰») کارِ numParts ِ پیشین است، نه این خواننده */
      if (/[0-9۰-۹][\s\u200c]*(?:در|×|x|\*)[\s\u200c]*[0-9۰-۹]/.test(own)) return null;
      var P = tokPos(own), val = function (a, b) { var o = numOccs(own0.slice(P[a].s, P[b].e)); return o.length ? o[0].v : null; }, cl = function (a, b) { for (var k = Math.min(a, b); k < Math.max(a, b); k++) if (/[.!؟?؛;\n]/.test(own0.slice(P[k].e, P[k + 1].s))) return false; return true; };
      var unitW = function (k) { var w = P[k] && nz(P[k].t); return !!w && k > 0 && !/[.!؟?؛;،,\n:]/.test(own0.slice(P[k - 1].e, P[k].s)) && !isNum(w) && !MAG28.test(w) && FUNC_W.indexOf(w) < 0 && !/^(?:نیست|نبود|نه|بود|است|هست|میشه|شد)/.test(w) && w.length >= 2; };
      for (var i = 0; i < P.length; i++) { var w = nz(P[i].t);
        /* «X [یکا] نیست/نبود، … Y» */
        if (/^(?:نیست|نبود)(?:ن|ند|ه|ش|یم|ید|ی|م)?$/.test(w) && i > 0) { var u = unitW(i - 1) && isNum(P[i - 2] ? P[i - 2].t : "") ? i - 1 : -1, xe = u >= 0 ? i - 2 : i - 1; if (!P[xe] || !isNum(P[xe].t)) continue; var xs = phr28(P, xe, -1);
          for (var k = i + 1; k < Math.min(P.length, i + 8); k++) { if (!isNum(P[k].t)) continue; var ye = phr28(P, k, 1), yv = val(k, ye); if (yv != null && fv.some(function (v) { return veq(v, yv); })) {
            var X = own0.slice(P[xs].s, P[u >= 0 ? u : xe].e), Y = own0.slice(P[k].s, P[ye].e); if (u >= 0 && !(P[ye + 1] && eqT(P[ye + 1].t, P[u].t))) Y += " " + P[u].t; else if (u >= 0) Y = own0.slice(P[k].s, P[ye + 1].e);
            return { o: X, n: Y, how: "neg" }; } break; } }
        /* «Y [یکا/فعل] نه X [یکا]» (C48: Y درست است، X ِ نفی‌شده مقدارِ پیشین) */
        if (w === "نه" && P[i + 1] && isNum(P[i + 1].t)) { var x2e = phr28(P, i + 1, 1), xu = unitW(x2e + 1) ? x2e + 1 : -1;
          for (var b = i - 1; b >= Math.max(0, i - 5); b--) { if (!isNum(P[b].t)) continue; var ys2 = phr28(P, b, -1), y2v = val(ys2, b); if (!cl(b, i)) break; if (y2v != null && fv.some(function (v) { return veq(v, y2v); })) {
            return { o: own0.slice(P[i + 1].s, P[xu >= 0 ? xu : x2e].e), n: own0.slice(P[ys2].s, P[b].e) + (xu >= 0 ? " " + P[xu].t : ""), how: "na" }; } break; } }
      } return null; } catch (e) { console.warn(e); return null; } }
  A.liveNamed28 = named28;
  /* (۱) را در تکه پیدا کن: همان دنبالهٔ واژه‌ها (عدد با بزرگی‌اش، یکا اگر گفت) — یک‌بار؛ واژهٔ پس از عدد که در مقدارِ درست هم هست («۵ نفر» ⇐ «۴ نفر») جزوِ تکه است */
  function locate28(frag, nm, fix) { var F = tokPos(String(frag || "")), X = tokz(nm.o); if (!F.length || !X.length) return null; var hits = [];
    var stem28 = function (w) { var z = nz(w).replace(/[\s\u200c]+/g, ""); var y = z.replace(/(?:ان|ها|ای|ی|ه|ش|ست|است)+$/, ""); return y.length >= 2 ? y : z; };
    var sup28 = function (t) { return String(t).replace(/[²³]$/, ""); };
    for (var i = 0; i + X.length <= F.length; i++) { var ok = X.every(function (x, j) { return eqT(F[i + j].t, x) || (isNum(x) && X.length === 1 && eqT(sup28(F[i + j].t), x)) || (j === X.length - 1 && !isNum(x) && (hz(F[i + j].t) === hz(x) || stem28(F[i + j].t) === stem28(x))); }); if (!ok) continue;
      if (i > 0 && (isNum(F[i - 1].t) || (MAG28.test(nz(F[i - 1].t)) && (nz(F[i - 1].t) !== "و" || (F[i - 2] && (isNum(F[i - 2].t) || MAG28.test(nz(F[i - 2].t)))))))) continue; var e = i + X.length - 1; if (F[e + 1] && (MAG28.test(nz(F[e + 1].t)) && nz(F[e + 1].t) !== "و" && !tokz(fix).some(function (t) { return eqT(t, F[e + 1].t); }) || (nz(F[e + 1].t) === "و" && F[e + 2] && isNum(F[e + 2].t)))) continue; hits.push(i); }
    /* «۴ نفر نیستیم» برای «۱۸ میلیون ÷ ۴ = …»: همان عدد بی یکا، فقط اگر یک‌بار و تنها (نه درونِ «۴ میلیون») آمده */
    if (!hits.length && X.length > 1 && isNum(X[0]) && !X.slice(1).some(isNum)) { var r1 = locate28(frag, { o: X[0], n: (tokz(nm.n).filter(isNum)[0] || nm.n) }, fix); return r1 && r1.o ? r1 : { many: !!(r1 && r1.many) }; }
    if (hits.length !== 1) return { many: hits.length > 1 };
    var s = hits[0], e2 = s + X.length - 1, o = String(frag).slice(F[s].s, F[e2].e - (X.length === 1 && /[²³]$/.test(F[s].t) ? 1 : 0)), n = String(nm.n).trim(), FX = tokz(fix);
    var a0 = s, b0 = e2, nPre = "", nPost = "";
    if (isNum(F[e2].t) && F[e2 + 1] && !isNum(F[e2 + 1].t)) { var fx1 = FX.filter(function (t) { return eqT(t, F[e2 + 1].t) || (!isNum(t) && stem28(t) === stem28(F[e2 + 1].t)); })[0];
      if (fx1 && !tokz(n).some(function (t) { return eqT(t, fx1) || (!isNum(t) && stem28(t) === stem28(fx1)); })) { b0 = e2 + 1; nPost = " " + F[e2 + 1].t; } }   // املای خودِ رکورد («میلی‌گرم»، نه «میلی‌گرمه» ِ جملهٔ اصلاح)
    /* عددِ تنهای نام‌برده با همسایهٔ معنادارش که در مقدارِ درست هم هست («دقیقه‌ای ۲ لیتره» ⇐ «دقیقه‌ای ۱٫۶ لیتر») — جای همان کمیت، نه هر «۲ لیتر» */
    if (X.length === 1 && s > 0 && !isNum(F[s - 1].t) && !MAG28.test(nz(F[s - 1].t)) && FX.some(function (t) { return eqT(t, F[s - 1].t); }) && !tokz(n).some(function (t) { return eqT(t, F[s - 1].t); })) { a0 = s - 1; nPre = F[s - 1].t + " "; }
    if (a0 !== s || b0 !== e2) { o = String(frag).slice(F[a0].s, F[b0].e); n = nPre + n + nPost; }
    return { o: o, n: n }; }
  /* (۲) بازگفت: بندی از پیامِ کنونی که همان تکه است با یک بازهٔ عددیِ متفاوت (هم‌ترازیِ واژه‌به‌واژه) */
  function restate28(frag, cur) { try { var own = String(cur || ""); if (/^\s*\[اصلاحِ?[\s‌]*پیامِ?[\s‌]*قبلی\]/.test(own)) return null; var F = tokPos(String(frag || "")); if (F.length < 4) return null; var best = null;
      own.split(/[.!؟?؛;\n:]+(?=\s|$)|[:—–]\s/).forEach(function (cl) { var X = tokPos(cl); if (X.length < 4) return;
        var p = 0, q = 0; while (p < F.length && p < X.length && eqT(F[p].t, X[p].t)) p++; while (q < F.length - p && q < X.length - p && eqT(F[F.length - 1 - q].t, X[X.length - 1 - q].t)) q++;
        /* بندِ او ممکن است با واژه‌ای پیش از تکه آغاز شود («سومی رو قبول دارم، … ») — پیشوندِ بند تا نخستین واژهٔ تکه کنار می‌رود */
        if (p === 0) { var k0 = -1; for (var k = 0; k < X.length && k0 < 0; k++) if (eqT(X[k].t, F[0].t)) k0 = k; if (k0 > 0) { X = X.slice(k0); p = 0; q = 0; while (p < F.length && p < X.length && eqT(F[p].t, X[p].t)) p++; while (q < F.length - p && q < X.length - p && eqT(F[F.length - 1 - q].t, X[X.length - 1 - q].t)) q++; } }
        var i0 = p, i1 = F.length - q, j0 = p, j1 = X.length - q; if (i1 <= i0 || j1 <= j0 || p + q < Math.max(3, Math.ceil(0.6 * F.length))) return;
        for (var a = i0; a < i1; a++) if (!isNum(F[a].t) && !MAG28.test(nz(F[a].t))) return; for (var b = j0; b < j1; b++) if (!isNum(X[b].t) && !MAG28.test(nz(X[b].t))) return;
        /* تا مرزِ عبارتِ عددی: «۲ میلیون و ۵۰۰» نه «۵۰۰» ِ تنها (که در «۵۰۰ هزار» ِ همان جمله هم هست) */
        while (i0 > 0 && j0 > 0 && eqT(F[i0 - 1].t, X[j0 - 1].t) && (isNum(F[i0 - 1].t) || MAG28.test(nz(F[i0 - 1].t)))) { i0--; j0--; }
        while (i1 < F.length && j1 < X.length && eqT(F[i1].t, X[j1].t) && MAG28.test(nz(F[i1].t)) && nz(F[i1].t) !== "و") { i1++; j1++; }
        var r = { o: String(frag).slice(F[i0].s, F[i1 - 1].e), n: cl.slice(X[j0].s, X[j1 - 1].e), how: "restate" }; if (!best || p + q > best.k) best = Object.assign(r, { k: p + q }); });
      if (!best) return null; delete best.k; return best; } catch (e) { console.warn(e); return null; } }
  A.liveRestate28 = restate28;
  /* عددِ تنهای نام‌برده («۴ نیست، ۵ ـه») که در پیامِ منبع چند بار با معناهای گوناگون آمده ⇒ فهرستِ جاهایش به واژه‌های خودش (برای «کدام؟» ِ a27) */
  A.liveOccOf28 = function (t, x) { var P = tokPos(String(t || "")), X = tokz(x); if (X.length !== 1 || !isNum(X[0])) return []; var out = [];
    P.forEach(function (p, i) { if (!eqT(p.t, X[0])) return; if (P[i + 1] && MAG28.test(nz(P[i + 1].t)) && nz(P[i + 1].t) !== "و") return; if (P[i - 1] && (isNum(P[i - 1].t) || (MAG28.test(nz(P[i - 1].t)) && (nz(P[i - 1].t) !== "و" || (P[i - 2] && (isNum(P[i - 2].t) || MAG28.test(nz(P[i - 2].t)))))))) return;
      var a = Math.max(0, i - 1), b = Math.min(P.length - 1, i + 1); out.push(String(t).slice(P[a].s, P[b].e)); }); return out; };
  var coreDiff27 = coreDiff;
  coreDiff = function (frag, fix, cur) { try { var nm = named28(cur, fix); if (nm) { var L = locate28(frag, nm, fix);
        if (L && L.o) return { o: L.o, n: L.n, c88: "named" }; }   // ناپیدا ⇒ راهِ پیشین (a27 retractCheck خودش «کدام عدد؟» را برای X ِ بی‌یکای ناپیدا می‌پرسد)
      var rs = restate28(frag, cur); if (rs) return { o: rs.o, n: rs.n, c88: "restate" }; } catch (e) { console.warn(e); } return coreDiff27(frag, fix, cur); };
  /* دورِ ۳۱ (bind، C205 (1)): هستهٔ تفاوتی که تکهٔ پایانیِ یک کمیتِ مرکب است («۴۰۰» ⇐ «۷۰۰» از «بنزین ۴ میلیون و ۲۰۰» / «۲ میلیون و ۴۰۰ ⇒ ۷۰۰») همان کمیتِ کامل است:
     o/n تا مرزِ کمیت (عدد با واژه‌های بزرگی‌اش) گسترده می‌شوند — تکهٔ رقمیِ تنها هرگز جای کمیتِ دیگری («۱ میلیون و ۴۰۰»، «۳ میلیون و ۴۰۰») نمی‌نشیند */
  var MAGH31 = /^(?:و|هزار|میلیون|میلیارد|میلیار|هزارتومن)(?:‌?ه|ـه)?$/;
  function widen31(D) { try { if (!D || (D.parts || []).length || !D.win || !D.winN) return D;
      var W = String(D.win), WN = String(D.winN), F = tokPos(W), X = tokPos(WN); if (!F.length || !X.length) return D;
      var p = 0, q = 0; while (p < F.length && p < X.length && eqT(F[p].t, X[p].t)) p++; while (q < F.length - p && q < X.length - p && eqT(F[F.length - 1 - q].t, X[X.length - 1 - q].t)) q++;
      var f0 = p, f1 = F.length - q - 1, x0 = p, x1 = X.length - q - 1;
      var qt = function (w) { return isNum(w) || MAGH31.test(nz(w)); }, gap = function (T, P, k) { return /[.!؟?؛;:،,\n()=+×÷*\/−-]/.test(String(T).slice(P[k].e, P[k + 1].s)); };
      for (var k = f0; k <= f1; k++) if (!qt(F[k].t)) return D; for (k = x0; k <= x1; k++) if (!qt(X[k].t)) return D;
      if (f1 < f0 && x1 < x0) return D;
      /* به دو سو تا مرزِ کمیت، به دستورِ کمیت: N [بزرگی] (و N [بزرگی])* — عددی که بی «و» پس از بزرگی می‌آید («۳۲۰ هزار: ۲۵ × …») کمیتِ دیگری است */
      var mg = function (w) { return w != null && MAGH31.test(nz(w)) && nz(w) !== "و"; }, same = function (a, b) { return F[a] && X[b] && eqT(F[a].t, X[b].t); };
      for (;;) { if (same(f1 + 1, x1 + 1) && mg(F[f1 + 1].t) && !gap(W, F, f1)) { f1++; x1++; continue; }
        if (same(f1 + 1, x1 + 1) && nz(F[f1 + 1].t) === "و" && same(f1 + 2, x1 + 2) && isNum(F[f1 + 2].t) && f1 >= 0 && mg(F[f1].t)) { f1 += 2; x1 += 2; continue; } break; }
      for (;;) { var a0 = f0 > f1 ? F[f0] : F[f0]; if (f0 > 0 && x0 > 0 && same(f0 - 1, x0 - 1) && isNum(F[f0 - 1].t) && a0 && mg(a0.t) && !gap(W, F, f0 - 1)) { f0--; x0--; continue; }
        if (f0 > 1 && x0 > 1 && same(f0 - 1, x0 - 1) && nz(F[f0 - 1].t) === "و" && same(f0 - 2, x0 - 2) && mg(F[f0 - 2].t)) { f0 -= 2; x0 -= 2; if (f0 > 0 && x0 > 0 && same(f0 - 1, x0 - 1) && isNum(F[f0 - 1].t)) { f0--; x0--; } continue; }
        if (f0 > 0 && x0 > 0 && same(f0 - 1, x0 - 1) && mg(F[f0 - 1].t) && f0 <= f1 && nz(F[f0].t) === "و") { f0--; x0--; if (f0 > 0 && x0 > 0 && same(f0 - 1, x0 - 1) && isNum(F[f0 - 1].t)) { f0--; x0--; } continue; }
        break; }
      /* هسته‌ای که فقط درج است («۳ میلیون» ⇐ «۳ میلیون و ۱۰۰»): سوی خالی همان کمیتِ پیش از درج را می‌گیرد */
      if (f1 < f0 && x1 >= x0) { var z = f0; while (z > 0 && (mg(F[z - 1].t) || isNum(F[z - 1].t)) && same(z - 1, x0 - (f0 - z) - 1)) z--; if (z < f0) { var d0 = f0 - z; f0 = z; x0 = x0 - d0; f1 = f0 + d0 - 1; } }
      if (x1 < x0 && f1 >= f0) { var z2 = x0; while (z2 > 0 && (mg(X[z2 - 1].t) || isNum(X[z2 - 1].t)) && same(f0 - (x0 - z2) - 1, z2 - 1)) z2--; if (z2 < x0) { var d1 = x0 - z2; x0 = z2; f0 = f0 - d1; x1 = x0 + d1 - 1; } }
      if (f1 < f0 || x1 < x0) return D;
      while (f0 < f1 && nz(F[f0].t) === "و") f0++; while (x0 < x1 && nz(X[x0].t) === "و") x0++; while (f1 > f0 && nz(F[f1].t) === "و") f1--; while (x1 > x0 && nz(X[x1].t) === "و") x1--;
      var o = W.slice(F[f0].s, F[f1].e), n = WN.slice(X[x0].s, X[x1].e);
      if (nz(o) === nz(D.o) && nz(n) === nz(D.n)) return D;
      if (!/(?:^|\s)(?:هزار|میلیون|میلیارد|میلیار)/.test(nz(o) + " " + nz(n)) || !/[0-9۰-۹٠-٩]/.test(o) || !/[0-9۰-۹٠-٩]/.test(n)) return D;
      return Object.assign({}, D, { o: o, n: n, o31: D.o, n31: D.n }); } catch (e) { return D; } }
  /* دورِ ۳۱ (bind، B31·D8 s11 «صفحه ۸×۸ بود» ⇒ «دومینو روی صفحهٔ ۸×۸ بود بی دو گوشه»): فعلِ ربط/گذشتهٔ جملهٔ اصلاح («بود/است/ـه/شد») جزوِ مقدارِ تازه نیست و واژهٔ
     دستوریِ پس از مقدارِ پیشین در تکه («که») جزوِ مقدارِ پیشین نیست — هر دو از دو سرِ جفت (و پنجره‌اش) کنار می‌روند تا فقط کمیت جایگزین شود */
  var VERB31 = /^(?:بود|بوده|بودن|بودند|است|ست|هست|هستن|هستند|ه|ـه|شد|شده|شدن|میشه|می‌شه|میشن)$/;
  function trim31(D) { try { if (!D || (D.parts || []).length) return D; var cut = function (o, n) { var O = tokz(o), N = tokz(n), ch = false;
        while (N.length > 1 && VERB31.test(nz(N[N.length - 1])) && !(O.length && eqT(O[O.length - 1], N[N.length - 1]))) { N.pop(); ch = true; }
        while (ch && O.length > 1 && !/[0-9۰-۹٠-٩]/.test(O[O.length - 1]) && FUNC_W.indexOf(hz(O[O.length - 1])) >= 0) O.pop();
        return ch ? { o: O.join(" "), n: N.join(" ") } : null; };
      var c = cut(D.o, D.n); if (!c || !/[0-9۰-۹٠-٩]/.test(c.o) || !/[0-9۰-۹٠-٩]/.test(c.n)) return D; var E = Object.assign({}, D, { o: c.o, n: c.n, o31t: D.o, n31t: D.n });
      if (D.win && D.winN) { var w = cut(D.win, D.winN); if (w) { E.win = w.o; E.winN = w.n; } else { delete E.win; delete E.winN; } } return E; } catch (e) { return D; } }
  A.liveTrim31 = trim31;
  var coreDiff31 = coreDiff;
  /* … و جفت جای تکه‌ای را که مدل نقل کرد (ctx31) با خود دارد: در متنی که همان تکه را دارد، جایگزینی فقط درونِ همان تکه است — رقمِ همسانِ بندِ دیگرِ همان پیام/صورت («۳ میلیون و ۴۰۰» ِ
     فهرستِ خرج، «۸ متر» ِ فاصلهٔ تیر از دیوار) کمیتِ دیگری است */
  coreDiff = function (frag, fix, cur) { var D = trim31(widen31(coreDiff31(frag, fix, cur))); if (D && typeof D === "object" && !(D.parts || []).length && D.ctx31 == null && txt(frag) && tokz(frag).length >= 3) D.ctx31 = String(frag).trim();
    if (D && typeof D === "object" && D.cur31 == null && txt(cur) && !/^\s*\[اصلاحِ/.test(String(cur))) { D.cur31 = String(cur); D.fix31 = String(fix || ""); } return D; };
  A.liveCoreDiff = coreDiff;
  /* الگوی مبهمِ یک متن: رقم در هر سه خط، ی/ک، فاصله/نیم‌فاصله، «ه» ِ محاوره‌ایِ پایانی اختیاری؛ مرزِ واژه/عدد */
  /* دورِ ۲۱ (R3c، B·D3 s19 «یه کیلو» ≡ «یک کیلو»): چند واژهٔ محاوره/رسمیِ هم‌معنا در الگو هم‌ارزند */
  var COLLOQ = { "یه": "(?:یه|یک)", "یک": "(?:یک|یه)", "همون": "(?:همون|همان)", "همان": "(?:همان|همون)", "اون": "(?:اون|آن)", "آن": "(?:آن|اون)" };
  function fzSrc(t) {
    var s1 = nz(t); if (s1.split(" ").some(function (w) { return COLLOQ[w]; })) { var W0 = s1.split(" "); return W0.map(function (w, i) { return COLLOQ[w] || fzSrc0(i === W0.length - 1 ? w : w + "\u0002").replace(/\\u0002$|\u0002$/, ""); }).join("[\\s\\u200c]*"); }
    return fzSrc0(t);
  }
  function fzSrc0(t) {
    var s0 = nz(t), out = "", ws = false;
    for (var i = 0; i < s0.length; i++) { var c = s0.charAt(i);
      if (c === " ") { if (!ws) out += "[\\s\\u200c]*"; ws = true; continue; } ws = false;
      if (/\d/.test(c)) out += "[" + c + String.fromCharCode(1776 + +c) + String.fromCharCode(1632 + +c) + "]";
      else if (c === "ی") out += "[یي]"; else if (c === "ک") out += "[کك]"; else if (c === "-") out += "[\\-−–]";
      else if (c === "ه" && i === s0.length - 1 && s0.length > 3 && /[ء-ی]/.test(s0.charAt(i - 1))) out += "(ه?)";
      else out += c.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
    return out;
  }
  /* دورِ ۲۲ (P3، C22-8 s23 «۱.۵.۵ پیمونه»): عدد به‌تمامی — «۱» درونِ «۱.۵» (یا «۵» درونِ «۰٫۵») نیست؛ مرزِ اعشار هم مرزِ عدد است */
  function fzRe(t) { var src = fzSrc(t); if (!src) return null; var s0 = nz(t), D0 = "[0-9۰-۹٠-٩]", lb = /^\d/.test(s0) ? "(?<!" + D0 + "[.٫/])" : "", la = /\d$/.test(s0) ? "(?![.٫/]" + D0 + ")" : "";
    return new RegExp("(?<![0-9۰-۹٠-٩A-Za-zء-ی\\u200c])" + lb + src + la + "(?=(?:ه|ی|ش|ها|ای|ن|ند)?(?![0-9۰-۹٠-٩A-Za-zء-ی]))"); }   // دورِ ۲۳ (Q4، #91): «نفرن» ِ محاوره
  /* دورِ ۲۷ (R2، A27-8): مقدارِ t در متنِ v جایی پس از «نه» / «به‌جای» آمده (نفی‌شده) */
  function negated27(v, t) { var re = fzRe(t); if (!re) return false; var g = new RegExp(re.source, "g"), x = String(v || ""), m;
    while ((m = g.exec(x))) { if (/(?:^|[\s‌،,:؛(])(?:نه|به[\s‌]*جای|بجای)[\s‌]+$/.test(x.slice(Math.max(0, m.index - 14), m.index))) return true; if (!m[0].length) g.lastIndex++; } return false; }
  function fzHas(v, t) { var re = fzRe(t), x = String(v || ""); return !!(re && (re.test(x) || re.test(x.replace(/[ً-ْٰـ]/g, "")))); }   // دورِ ۲۰: کسرهٔ اضافه («دستِ») مانعِ هم‌خوانی نیست
  /* دورِ ۲۲ (P3، B·D4 bp2 «۶۰ متر مربعه متر مربعه»، s19 «عروسی ۱۵ اسفنده تا عروسی …»): جایگزینی یک بار و بر کوچک‌ترین بازه — وقتی مقدارِ درست واژه‌هایی
     دارد که همان دم کنارِ مقدارِ پیشین در متن آمده‌اند («۵۰» ⇐ «۶۰ متر مربعه» در «۵۰ متر مربعه»)، بازه تا همان واژه‌ها کش می‌آید (فقط از روی واژه‌های دستوری)، نه تکرارشان */
  function spanGrow(s, i, j, old, nw) {
    var O = ctoks(old), N = tokPos(String(nw)).map(function (x) { return x.t; }).filter(function (w) { var c = ctoks(w)[0]; return c && !isNum(w) && FUNC_W.indexOf(c) < 0 && O.indexOf(c) < 0; }).map(function (w) { return ctoks(w)[0]; });
    if (!N.length) return { s: i, e: j };
    var T = tokPos(s), e = j, b = i, k, n0, stop = /[.!؟?؛;\n،,:]/;
    var after = T.filter(function (x) { return x.s >= j; }), before = T.filter(function (x) { return x.e <= i; }).reverse();
    for (k = 0, n0 = 0; k < after.length && n0 < 3; k++) { var a = after[k], c1 = ctoks(a.t)[0] || ""; if (stop.test(s.slice(e, a.s))) break;
      if (N.indexOf(c1) >= 0) { e = a.e; n0 = 0; continue; } if (FUNC_W.indexOf(c1) >= 0) { n0++; continue; } break; }
    for (k = 0, n0 = 0; k < before.length && n0 < 3; k++) { var z = before[k], c2 = ctoks(z.t)[0] || ""; if (stop.test(s.slice(z.e, b))) break;
      if (N.indexOf(c2) >= 0) { b = z.s; n0 = 0; continue; } if (FUNC_W.indexOf(c2) >= 0) { n0++; continue; } break; }
    return { s: b, e: e };
  }
  /* دورِ ۲۳ (Q4، B·D4): جایگزینی که بازه را تا واژه‌های پیرامون کش داد و ترتیبشان را وارونه کرد (واژهٔ پس از مقدارِ پیشین در مقدارِ تازه پیش از عدد آمده) */
  function growGarble(cur, D) {
    if (!D || (D.parts || []).length) return false; var S0 = String(cur || ""), ow = D.win && D.winN && nz(D.win) !== nz(D.o) ? D.win : D.o, nn = ow === D.win ? D.winN : D.n, re = fzRe(ow), m = re && re.exec(S0); if (!m) return false;
    var e0 = spanGrow(S0, m.index, m.index + m[0].length, ow, nn); if (e0.s === m.index && e0.e === m.index + m[0].length) return false;
    var NO = numOccs(nn); if (!NO.length) return false; var preN = ctoks(String(nn).slice(0, NO[0].s)), postN = ctoks(String(nn).slice(NO[NO.length - 1].e));
    var aft = ctoks(S0.slice(m.index + m[0].length, e0.e)), bef = ctoks(S0.slice(e0.s, m.index));
    return aft.some(function (w) { return preN.indexOf(w) >= 0; }) || bef.some(function (w) { return postN.indexOf(w) >= 0; });
  }
  function lessonGarble(v, D) {
    if (!D || (D.parts || []).length || !txt(v)) return false; var o = ctoks(D.o), n = ctoks(D.n); if (!o.length || n.length < o.length + 3) return false;
    var nv = fixVal(v, D); if (nv == null) return false; var i = nv.indexOf(txt(D.n)); if (i < 0) return false;
    var pre = nv.slice(0, i), post = nv.slice(i + txt(D.n).length);
    return (!!pre.trim() && !/[،,؛;.!؟?:]\s*$/.test(pre)) || (!!post.trim() && !/^\s*[،,؛;.!؟?]/.test(post));
  }
  /* دورِ ۲۴ (R3، A24-3): واحدِ ناگفتهٔ عددی که در جای i ِ متن است — عددهای واحددارِ همان جمله که هم‌خانوادهٔ واحدِ u اند همه یک واحد دارند ⇒ همان؛ وگرنه null */
  function impliedUnit(T, i, u) {
    var S0 = String(T || ""), a = 0, b = S0.length, re = /[.!؟?؛;\n]+(?=\s|$)/g, mm; while ((mm = re.exec(S0))) { if (mm.index < i) a = mm.index + mm[0].length; else { b = mm.index; break; } }   // نقطهٔ اعشار («۳.۲») مرزِ جمله نیست
    var seg = S0.slice(a, b), at = i - a, U = numOccs(seg).filter(function (x) { return x.u && !(x.s <= at && at < x.e) && ufam(x.u) === ufam(u); }).map(function (x) { return x.u; });
    return U.length && U.every(function (y) { return y === U[0]; }) ? U[0] : null;
  }
  /* مقدارِ v را با diff اصلاح کن؛ null یعنی جای اصلاح در v نیست */
  /* دورِ ۲۷ (R2، B27·D8 s17 «حساب نهایی ۲۴ × ۰.۷ = ۱۶.۸» ⇒ «۲۴ × ۰٫۷۵ = ۱۶.۸»؛ C47 «Proposals are never made by text replacement»): جایگزینیِ یک عملوندِ برابریِ نوشته‌شده
     (عبارتی که حاصلش در همان متن است و درست است) برابریِ دروغ می‌سازد — آن متن با جایگزینی عوض نمی‌شود؛ عددهایش «کهنه» نشان می‌خورند و بازحسابِ دقیق (fullCopy26) پیشنهاد می‌شود */
  /* دورِ ۳۱ (bind، C205 (1)): آیا عددِ [at, en) ِ متنِ T تکه‌ای از کمیتِ دیگری است؟ — پس از «N <بزرگی> و» (پایانِ کمیتِ مرکب)، پیش از «<بزرگی>» ای که پیشین ندارد
     («۴۰۰ هزار» برای «۴۰۰»)، پیش از «و N» ِ پس از بزرگی، یا شمارهٔ فهرست («۱)»، «۱.» در آغازِ بند) */

  function qPart31(T, at, en, old) { try { T = String(T || ""); var pre = T.slice(Math.max(0, at - 40), at), post = T.slice(en, en + 40), ow = tokz(old).map(nz);
      if (/(?:^|[^0-9۰-۹٠-٩])[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?[\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)[\s\u200c]+و[\s\u200c]+$/.test(pre)) return true;
      var nx = /^[\s\u200c]*([آ-ی]+)/.exec(post); if (nx && /^(?:هزار|میلیون|میلیارد|میلیار)$/.test(nx[1]) && ow.indexOf(nx[1]) < 0) return true;
      if (/^[\s\u200c]*\)/.test(post) && /(?:^|[\s:،,؛\n(])$/.test(pre)) return true;   // «۱)» شمارهٔ فهرست
      return false; } catch (e) { return false; } }
  A.liveQPart31 = qPart31;
  /* … مگر همان کمیتِ کامل (با بزرگی/بخشِ مرکبش) در تکه‌ای که مدل نقل کرد هم هست: «۸» ِ «قیمت ۸ میلیارده» در «قیمت ۸ میلیارد است» همان کمیت است (r20 RO2) */
  function qWhole31(V, at, en) { V = String(V || ""); var pre = /([0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?[\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)[\s\u200c]+و[\s\u200c]+)$/.exec(V.slice(Math.max(0, at - 40), at)), post = /^([\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)(?:[\s\u200c]+و[\s\u200c]+[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)?)/.exec(V.slice(en, en + 40));
    return (pre ? pre[1] : "") + V.slice(at, en) + (post ? post[1] : ""); }
  function sameSrc31(T, at, en, D) { try { var src = String((D && (D.ctx31 || D.win)) || ""); if (!txt(src)) return false; var w = qWhole31(T, at, en); return nz(w) !== nz(String(T).slice(at, en)) && fzHas(src, w.trim()); } catch (e) { return false; } }
  /* دورِ ۳۱ (bind، C205 (1)؛ A31-33 s07 «گلدانِ دوم ۸ سانت نیست، ۹ سانته» با تکهٔ «۸» ِ مدل ⇒ «۲، ۴، ۶، ۸ و ۱۰ ساعت نور» ِ صورت): کمیتی که جملهٔ او با یکا نام برد («۸ سانت»)
     همان رقم با یکای خانوادهٔ دیگر نیست — یکای آن رقم در متن (پس از خودش، یا یکای پایانیِ فهرستی که در آن است: «… ۸ و ۱۰ ساعت») */
  function occUnit31(T, en) { T = String(T || ""); var u = unitAt(T, en); if (u) return u.u; var m = /^(?:[\s‌]*(?:[،,]|و)[\s‌]*[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)+/.exec(T.slice(en)); if (!m) return ""; var u2 = unitAt(T, en + m[0].length); return u2 ? u2.u : ""; }
  function unitClash31(T, at, en, cur, fix) { try { if (!txt(cur)) return false; var nm = named28(cur, fix || ""); if (!nm) return false; var N = numOccs(String(nm.o)); if (N.length !== 1 || !N[0].u) return false;
      var uo = occUnit31(T, en); return !!uo && ufam(uo) !== ufam(N[0].u); } catch (e) { return false; } }
  A.liveUnitClash31 = unitClash31;
  var RATEQ31 = /^(?:[آ-ی]+‌ای|روزی|ماهی|سالی|ساعتی|نفری|متری|کیلویی|لیتری|عددی|تایی|دونه‌ای|شبی|هفته‌ای)$/;
  function ident31(frag, old, fix) { var F = tokPos(String(frag)), hit = []; F.forEach(function (x, i) { if (eqT(x.t, old)) hit.push(i); }); if (hit.length !== 1) return null; var i = hit[0];
    var fn = numOccs(String(fix)); if (fn.length !== 1) return null; var nNum = String(fix).slice(fn[0].s, fn[0].e);
    var ua = unitAt(String(frag), F[i].e), q = i > 0 && (RATEQ31.test(nz(F[i - 1].t)) || /^[آ-ی]+‌ای$/.test(String(F[i - 1].t))) && !/[،,:؛.]/.test(String(frag).slice(F[i - 1].e, F[i].s)) ? i - 1 : -1;
    /* فقط قیدِ نرخ («دقیقه‌ای ۲») هویت را از همان رقمِ کمیتِ دیگر جدا می‌کند؛ یکای تنها نه — «قالب ۲۰ سانتیه» برای «قالبِ ۲۰» ِ عنوان همان کمیت است (بانکِ R22 #176) */
    if (q < 0) return null; var e = F[i].e, s0 = F[q].s, o = String(frag).slice(s0, e).replace(/[\s‌]+$/, "");
    var n = F[q].t + " " + nNum;
    return { o: o, n: n.replace(/[\s‌]+$/, ""), id31: true }; }
  A.liveIdent31 = ident31;
  /* جملهٔ او کمیت را کامل‌تر از رقمِ مدل نام می‌برد؟ — واژه یا نشانه‌ای جز رقم و ممیز («۲٪»، «۸ سانت»، «۸ میلیارد»)؛ «۰٫۷» برای «۰.۷» نه (B s17) */
  function more31(a, b) { var k = function (t) { return String(t || "").replace(/[0-9۰-۹٠-٩.٫,٬\s‌]+/g, ""); }; return k(a) !== "" && k(a) !== k(b); }
  /* همان قاعدهٔ A.liveRetract برای راه‌های سشن: رقمِ تنهای مدل ⇒ کمیتِ نام‌بردهٔ جملهٔ او (named28، اگر کامل‌تر است) یا هویتِ همان رقم در تکهٔ نقل‌شده (ident31) */
  function idOf31(frag, old, fix, cur) { try { if (!txt(old) || !isNum(old) || !txt(fix)) return null; var nm = txt(cur) ? named28(cur, fix) : null;
      if (nm) { var a = numOccs(nm.o), b = numOccs(old); if (a.length === 1 && b.length === 1 && veq(a[0].v, b[0].v) && more31(nm.o, old)) { var D = coreDiff(frag, fix, cur); return D && D.c88 === "named" ? D : null; } }
      return txt(frag) ? ident31(frag, old, fix) : null; } catch (e) { return null; } }
  A.liveForeign31 = function (T, at, en, old, src) { try { if (qPart31(T, at, en, old)) { if (txt(src) && sameSrc31(T, at, en, { ctx31: String(src) })) return false; var o0 = String(old || ""); if (/(?:هزار|میلیون|میلیارد)/.test(o0)) { var w = String(T).slice(Math.max(0, at - 30), en + 30); if (fzHas(w, o0)) return false; } return true; } return resAt31(T, at); } catch (e) { return false; } };
  /* عددِ c ِ متنِ V تکه‌ای از کمیتی جز کمیتِ پیشینِ D است؟ (پایانِ «N <بزرگی> و» یا آغازِ «c <بزرگی>» که با کمیتِ پیشینِ اصلاح — به مقدار، با بزرگی — یکی نیست) */
  function foreign31(V, c, D, p) { try { V = String(V || ""); var at = c.s, en = c.e, old = String((p && (p.o0 || p.o)) || (D && D.o) || ""); if (!qPart31(V, at, en, old) || sameSrc31(V, at, en, D)) return false;
      var pre = /([0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?[\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)[\s\u200c]+و[\s\u200c]+)$/.exec(V.slice(Math.max(0, at - 40), at)), post = /^([\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)(?:[\s\u200c]+و[\s\u200c]+[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)?)/.exec(V.slice(en, en + 40));
      var whole = (pre ? pre[1] : "") + V.slice(at, en) + (post ? post[1] : ""), Q = [D && D.o, D && D.o31, old].filter(function (x) { return txt(x); });
      var wv = occs24(whole).map(function (o) { return o.v * (o.mag30 || 1); });
      return !Q.some(function (q) { if (nz(q) === nz(whole)) return true; var qv = occs24(String(q)).map(function (o) { return o.v * (o.mag30 || 1); }); return qv.length === 1 && wv.length === 1 && veq(qv[0], wv[0]) && /(?:هزار|میلیون|میلیارد)/.test(q); }); } catch (e) { return false; } }
  /* دورِ ۳۱ (bind، C205 (1)/C47؛ ORACLE_R31_F8 nB2 «کارتن ۳۰ تا» کنارِ «۱۸ + ۱۲ = ۳۰ تا»): عددی که در متن حاصلِ رابطهٔ نوشته‌شده است (پس از «=/میشه/یعنی») کمیتی است که او حساب کرد —
     اصلاحِ یک داده هرگز آن را با متن‌جایگزینی عوض نمی‌کند (کهنه می‌شود، با پیشنهاد) */
  function resAt31(T, at) { try { var O = ann25(String(T)), R = runs25(String(T), O); return R.some(function (r) { return r && r.res && r.res.s <= at && at < r.res.e; }); } catch (e) { return false; } }
  function fixVal(v, D, sp) { var r = fixVal0(v, D, sp); if (r == null || !D) return r;
    try { var s0 = String(v), ov = numParts0(D).map(function (p) { var a = numOccs(p.o); return a.length === 1 ? a[0].v : null; }).filter(function (x) { return x != null; }); if (!ov.length) return r;
      var O = ann25(s0), RN = runs25(s0, O); if (RN.some(function (q) { return q.res && isFinite(q.val) && veq(q.val, q.res.v) && q.ops.some(function (o) { return o !== q.res && ov.some(function (x) { return veq(x, o.v); }); }); })) return null; } catch (e) { }
    return r; }
  function fixVal0(v, D, sp) {
    var s0 = String(v == null ? "" : v); if (!D || !txt(s0)) return null;
    /* دورِ ۲۱ (R3f): چند تکه ⇒ هر تکه جدا؛ عددِ تنها فقط وقتی همسایه‌اش نیست که مقدار همان عدد است یا span ِ رکورد همان جای پیام را دارد */
    if (D.parts && D.parts.length) {
      var cur = s0, hit = false, ph = [];
      D.parts.forEach(function (p, k) { var tag = "\u0001" + k + "\u0001", r = p.win ? fixVal0(cur, { o: p.win, n: tag }) : null, nn = p.winN;
        if (r == null && (!p.win || (sp && fzHas(sp, p.win)) || ctoks(cur).length <= 2)) { r = fixVal0(cur, { o: p.o, n: tag }); nn = p.n; }
        if (r != null && r !== cur) { cur = r; hit = true; ph.push([tag, nn]); } });
      ph.forEach(function (x) { cur = cur.split(x[0]).join(x[1]); });
      return hit && nz(cur) !== nz(s0) ? cur : null;
    }
    /* دورِ ۲۹ (D29-5 tD1، بانکِ R29 #61): عددِ تنهای «پیشین» هرگز شمارهٔ گام/مرحله («گام ۴:») را نمی‌گیرد — نخستین همانندِ غیرِبرچسب */
    var ctx31 = null; try { if (D.ctx31 && nz(D.ctx31) !== nz(s0)) { var cr31 = fzRe(D.ctx31), cm31 = cr31 && cr31.exec(s0); if (cm31) ctx31 = { s: cm31.index, e: cm31.index + cm31[0].length }; } } catch (e31) { ctx31 = null; }
    var lab29 = function (mm) { var k = mm[0].search(/[0-9۰-۹٠-٩]/), at = mm.index + (k < 0 ? 0 : k); return LABEL29L.test(s0.slice(Math.max(0, at - 12), at)); };
    var tryRep = function (old, nw) { var re = fzRe(old); if (!re) return null; var m = re.exec(s0);
      /* دورِ ۳۱ (bind، C205 (1) «never digit-match»؛ A31-15 s01 «پولِ رنگ ۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰» ⇒ «۱ میلیون و ۴۰۰ می‌مونه» ⇒ «۱ میلیون و ۷۰۰»، D31-9 tD3 «۳ م و ۴۰۰» ِ
         فهرستِ خرج): عددِ تنهای «پیشین» فقط یک کمیتِ کامل را می‌گیرد — هرگز تکه‌ای از کمیتِ مرکبِ دیگری («N میلیون و ۴۰۰»، «۴۰۰ هزار» وقتی پیشین «هزار» ندارد) — و هرگز
         شمارهٔ گام/فهرست («۱)»، C31-36) */
      var part31 = function (mm) { if (!mm || !isNum(old)) return false; var k = mm[0].search(/[0-9۰-۹٠-٩]/), at = mm.index + (k < 0 ? 0 : k), en = mm.index + mm[0].length; return (qPart31(s0, at, en, old) && !sameSrc31(s0, at, en, D)) || (!!ctx31 && resAt31(s0, at)) || (!!ctx31 && (at < ctx31.s || at >= ctx31.e)) || (!!D.cur31 && unitClash31(s0, at, at + (mm[0].replace(/[^0-9۰-۹٠-٩.٫]+$/, "").length - (k < 0 ? 0 : k)), D.cur31, D.fix31)); };
      if (m && (isNum(old) || ctx31) && (lab29(m) || part31(m) || (ctx31 && (m.index < ctx31.s || m.index >= ctx31.e)))) { var g29 = new RegExp(re.source, re.flags.indexOf("g") < 0 ? re.flags + "g" : re.flags), m2; m = null; while ((m2 = g29.exec(s0))) { if (!lab29(m2) && !part31(m2)) { m = m2; break; } if (g29.lastIndex === m2.index) g29.lastIndex++; } }
      if (!m) return null; if (ctx31 && (m.index < ctx31.s || m.index >= ctx31.e)) return null; var n2 = nw;
      if (m[m.length - 1] === "" && /ه$/.test(nz(old)) && /ه$/.test(nw)) n2 = nw.replace(/ه$/, "");
      /* دورِ ۲۹ (R2 correction، D29-26 arD2 «… چراغ ۱۵ متره و …» ⇒ «… چراغ ۱۲ متر و …»؛ بانکِ R29 #74): وقتی پیشین و تازه فقط در عدد فرق دارند (پسوندِ «ـه/است» ِ فعل جزوِ داده نیست)،
         فقط همان عدد در جای خودش عوض می‌شود — نقلِ او بیرون از عدد بایت‌به‌بایت می‌ماند */
      var nO29 = numOccs(old), nN29 = numOccs(n2); if (nO29.length === 1 && nN29.length === 1) { var so29 = String(old), sn29 = String(n2), cut29 = function (t, q) { return nz((t.slice(0, q.s) + " # " + t.slice(q.e)).replace(/[\s‌]*[،,:؛.]+[\s‌]*$/, "").replace(/[\s‌]*(?:ـ?ه|است|هست|اند|ان)[\s‌]*$/, "")); };
        if (cut29(so29, nO29[0]) === cut29(sn29, nN29[0])) { var seg29 = s0.slice(m.index, m.index + m[0].length), dm29 = /[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?/.exec(seg29);
          if (dm29) { var a29 = m.index + dm29.index; return s0.slice(0, a29) + sn29.slice(nN29[0].s, nN29[0].e) + s0.slice(a29 + dm29[0].length); } } }
      /* دورِ ۲۲ (P3، بانکِ R22 #66 «اتاقم ۵۰ متر مربعه» ⇐ «۶۰ متره»): وقتی مقدارِ درست «عدد + همان واحد (یا آغازِ واحدِ متن)» است، فقط عدد عوض می‌شود و واحدِ نوشتهٔ خودش می‌ماند */
      var nO = numOccs(old), nN = numOccs(n2); if (nO.length === 1 && nN.length === 1 && txt(nz(old)) === txt(nz(String(old).slice(nO[0].s, nO[0].e)))) { var rest = ctoks(String(n2).slice(nN[0].e)), aft = ctoks(s0.slice(m.index + m[0].length, m.index + m[0].length + 60));
        /* دورِ ۳۱ (bind، C31-29 s23 «۱۵ تان» ⇒ «۱۵ تان تا مهمون»): واژهٔ پس از عددِ تازه که همان واژهٔ پس از عددِ او با پسوندِ محاوره/فعل است («تان» ⇐ «تا»، «نفرن» ⇐ «نفر») هم واژهٔ خودِ اوست — فقط عدد */
        if (txt(String(n2).slice(0, nN[0].s)) === "" && rest.length && rest.every(function (w, k) { return aft[k] && (aft[k] === w || aft[k].indexOf(w) === 0 || (k === 0 && w.indexOf(aft[k]) === 0 && w.length - aft[k].length <= 2 && aft[k].length >= 2)); })) return s0.slice(0, m.index) + String(n2).slice(nN[0].s, nN[0].e) + s0.slice(m.index + m[0].length);
        /* دورِ ۲۳ (Q4، بانکِ R23 #108 «کیک برای قالبِ ۲۰» ⇐ «۲۲ سانتی»): مقدارِ تازه «عدد + واحد» است و متن پس از عدد واحدی ندارد ⇒ فقط عدد (متنِ بی‌واحد بی‌واحد می‌ماند) */
        /* دورِ ۲۴ (R3، A24-3 s02 «۳.۲ متر طول، ۱.۸ عرض، ۱.۶ ارتفاع» ⇐ «۱۵۰ سانت»، بانکِ R24 #57): واحدِ ناگفتهٔ جای عدد از همسایه‌های همان جمله پیداست (عددهای واحددارِ
           هم‌خانواده همه یک واحد دارند) — اگر آن واحد واحدِ مقدارِ تازه نیست، عدد با واحدِ خودش نوشته می‌شود («۱۵۰ سانت ارتفاع»، نه «۱۵۰ ارتفاع» که ۱۵۰ متر خوانده می‌شود);
           بی هیچ همسایهٔ واحددار («قالبِ ۲۰» ⇐ «۲۲ سانتی»، بانکِ R23 #109) همان عددِ تنها */
        if (txt(String(n2).slice(0, nN[0].s)) === "" && nN[0].u && ctoks(ucanon(String(n2).slice(nN[0].e))).every(function (w) { return UCAN[w]; }) && !unitAt(s0, m.index + m[0].length)) {
          var iu24 = impliedUnit(s0, m.index, nN[0].u), ua24 = unitAt(String(n2), nN[0].e), raw24 = String(n2).slice(nN[0].s, nN[0].e + (ua24 ? ua24.len : 0)).trim();
          return s0.slice(0, m.index) + (iu24 && ufac(iu24) !== ufac(nN[0].u) ? raw24 : String(n2).slice(nN[0].s, nN[0].e)) + s0.slice(m.index + m[0].length); } }
      var e0 = spanGrow(s0, m.index, m.index + m[0].length, old, n2); return s0.slice(0, e0.s) + n2 + s0.slice(e0.e); };
    if (D.win && D.winN && nz(D.win) !== nz(D.o)) { var w = tryRep(D.win, D.winN); if (w != null) return w; }
    var r0 = tryRep(D.o, D.n); if (r0 == null && D.alt && nz(D.alt.o) !== nz(D.o)) r0 = tryRep(D.alt.o, D.alt.n);   // دورِ ۲۰ (RO4): تکهٔ عینی با نشانه‌گذاری ⇐ همان تکه بی نشانه‌گذاری
    /* دورِ ۲۲ (P3، بانکِ R22 #80 «طرحش ⇐ بودجه‌ش» در «تحویلِ طرحِ کارگاه»): یک واژه به شکلِ دیگرش (ضمیر/کسرهٔ اضافه) — همان واژه، با پسوندِ نوشتهٔ خودِ رکورد */
    if (r0 == null && tokz(D.o).length === 1 && tokz(D.n).length === 1 && /[ء-ی]/.test(D.o) && !isNum(D.o)) { var stem = function (w) { return nz(w).replace(/\s+/g, "").replace(/(?:ش|ی|ه)$/, ""); }, so0 = stem(D.o), sn0 = String(D.n).replace(/[\u200c]?(?:ش|ی)$/, "");
      if (so0.length >= 3) { var TP = tokPos(s0); for (var q = 0; q < TP.length; q++) { var tw = TP[q].t, tn = nz(tw).replace(/\s+/g, ""); if (tn.indexOf(so0) === 0 && tn.length - so0.length <= 2) { var suf = tw.slice(tw.length - (tw.length - (function () { var k = 0, c = 0; while (k < tw.length && c < so0.length) { if (!/[ً-ْٰـ]/.test(tw.charAt(k))) c++; k++; } return k; })()));
            if (/^ِ$/.test(suf) && /ه$/.test(sn0)) suf = "ٔ"; r0 = s0.slice(0, TP[q].s) + sn0 + suf + s0.slice(TP[q].e); break; } } } }
    return r0;
  }
  A.liveFixVal = fixVal;
  A.liveGrowGarble = function (cur, D) { try { return growGarble(cur, D); } catch (e) { return false; } };
  /* روزِ هفته: تاریخ با همان جابه‌جاییِ هفتهٔ فارسی (شنبه = ۰)؛ «… بعد» یا تاریخِ گذشته ⇒ هفتهٔ بعد */
  function shiftDate(iso, oldT, newT) {
    var wo = wdOf(oldT), wn = wdOf(newT); if (!iso || !wo || !wn || wo.w === wn.w) return iso;
    var d0 = new Date(String(iso).slice(0, 10) + "T12:00:00Z"); if (isNaN(d0)) return iso;
    var pw = (d0.getUTCDay() + 1) % 7, delta = wn.w - pw; if (delta < 0 && /بعد/.test(nz(newT))) delta += 7;
    /* دورِ ۲۸ (C134): «اگر گذشته، همان روز در نخستین هفتهٔ بعد» — تاریخِ جایگزین‌شده‌ای که چند هفته پیش بود با یک +۷ هنوز گذشته می‌ماند */
    var d1 = new Date(d0.getTime() + delta * 864e5), o = d1.toISOString().slice(0, 10); while (o < A.today()) { d1 = new Date(d1.getTime() + 7 * 864e5); o = d1.toISOString().slice(0, 10); }
    return o;
  }
  A.retractShiftDate = shiftDate;
  /* حالِ گام از متن: باز (هنوز نه)، نیمه، انجام؛ و هم‌خوانی */
  function stepCls(t) { var x = nz(t);
    var st = /هنوز\s*(?:\S+\s*){0,2}ن(?:کرد|داد|رفت|زد|شد)|انجام\s*ند|نکردمش|نکردم(?:\s|$)|ندادم/.test(x) ? "open" : /فقط\s*شروع|شروع(?:ش)?\s*کردم|نیمه|نصفه|تا\s*حدی|تاحدی/.test(x) ? "part" : /انجام\s*(?:دادم|شد)|کردمش|تموم\s*شد|تمام\s*شد|به\s*دست\s*(?:اومد|آمد)/.test(x) ? "yes" : "";
    var mt = /جواب\s*نداد|نشد|نمی\s*خونه|کار\s*نکرد|نخوند/.test(x) ? "no" : /جواب\s*داد|کار\s*کرد|خوب\s*شد|خوند/.test(x) ? "yes" : "";
    return { st: st, match: mt }; }

  /* ---- رکوردهای ساخته از پیامِ m (سشنِ se) در مسئلهٔ pid ---- */
  function derivedSlots(pid, se, m) {
    var r = rec(pid); if (!r) return [];
    var pg = pgOf(pid), s = solOf(pg), L = live(s), sid = se.id, mid = msgId(m), out = [];
    var add = function (kind, label, obj, key, owner, src) { out.push({ kind: kind, label: label, obj: obj, key: key, owner: owner || obj, src: src ? srcPart(src, sid, mid) : null, full: src || null }); };
    var g = s.g && s.g[1];
    if (g && (srcIs(g.src, sid, mid) || g.mid === mid || (g.chatFrom && g.chatFrom.sess === sid && (g.chatFrom.mid === mid || inferMid(sid, g.chatFrom.at) === mid)) || (/^chat/.test(String(g.from || "")) && g.sess === sid && !g.mid && !(g.src && g.src.mid) && inferMid(sid, g.at) === mid)))
      add("guess", "حدس", g, "guess", null, g.src);
    L.steps.forEach(function (st, i) {
      var c = st.chatRep, o = st.out, lb = "گامِ " + fa(i + 1) + " «" + clip(st.text, 40) + "»";
      var fromM = (c && (c.mid === mid || (!c.mid && sameAny(c.msg, m, 300)))) || (o && o.from === "chat" && (o.mid === mid || (!o.mid && sameAny(o.msg, m, 300)))) || (o && o.from === "page" && o.chatPrev && o.mid === mid);
      if (fromM) add("step", lb, st, "out", null, (o && o.src) || (c && c.src) || null);
      if (srcIs(st.src, sid, mid)) add("stepPlan", lb, st, "text", null, st.src);
    });
    if (L.plan && srcIs(L.plan.src, sid, mid)) add("plan", "طرح", L.plan, "t", null, L.plan.src);
    if (L.chat && L.chat.sess === sid && (L.chat.mid === mid || (!L.chat.mid && !L.chat.srcSet && inferMid(sid, L.chat.at) === mid))) add("ans", "جوابِ گفته‌شده در گفت‌وگو", L.chat, "solution", null, L.chat.src);
    var u1 = s.u && s.u[1];
    if (u1) {
      /* دورِ ۲۰ (B·D1): فرمِ بسته‌شده در گفت‌وگو دیگر به پیامِ پایانی نسبت داده نمی‌شود — فقط منبعِ مُهرخورده (srcSet)؛ رکوردِ کهنهٔ بی‌مُهر همان راهِ پیشین */
      ["one", "u", "c"].forEach(function (k) { var sr = u1.src && u1.src[k]; if ((sr && !sr.edited && srcIs(sr, sid, mid)) || (!sr && !u1.srcSet && u1.from === "chat" && (k === "one" || k === "u") && inferMid(sid, u1.at) === mid)) add("u", { one: "کلِ مسئله", u: "مجهول/حکم", c: "شرط" }[k], u1, k, null, sr); });
      (u1.dl || []).forEach(function (x) { if (x.src && !x.src.edited && srcIs(x.src, sid, mid)) add("u", "داده", x, "t", u1, x.src); });
      (u1.nota || []).forEach(function (x) { if (srcIs(x.src, sid, mid)) add("u", "نماد", x, "m", u1, x.src); });
    }
    var dr = L.uDraft;
    if (dr) {
      ["one", "u", "c", "guess"].forEach(function (k) { if (dr.src && dr.src[k] && !dr.src[k].edited && srcIs(dr.src[k], sid, mid)) add(k === "guess" ? "guess" : "draft", "پیش‌نویسِ فرمِ فهم: " + ({ one: "کلِ مسئله", u: "مجهول", c: "شرط", guess: "حدس" })[k], dr, k, null, dr.src[k]); });
      (dr.dl || []).forEach(function (x) { if (x.src && !x.src.edited && srcIs(x.src, sid, mid)) add("draft", "پیش‌نویسِ فرمِ فهم: داده", x, "t", dr, x.src); });
    }
    if (txt(r.p.statement) && (r.src ? !r.src.edited && srcIs(r.src, sid, mid) : r.sess === sid && (r.srcMid === mid || (!r.srcMid && inferMid(sid, r.created) === mid && msgTexts(m).some(function (t) { return nz(t).indexOf(nz(r.p.statement).slice(0, 40)) >= 0; }))))) { add("stmt", "صورتِ مسئله", r.p, "statement", r, r.src); if (txt(r.p.title) && (!r.src || !r.src.tEdited)) add("stmt", "عنوانِ مسئله", r.p, "title", r, r.src); }   // دورِ ۲۱ (C21-4 s23): عنوان هم از همان پیام‌ها
    var b = s.b && s.b[1];
    if (b && (b.verdict === "verified" || b.verdict === "maybe")) { var cm = (b.chkMsgs || []).filter(function (t) { return sameAny(t, m, 160); })[0]; if (cm) add("verdict", "حکمِ وارسی", b, "verdict", null, { span: srcSpan(cm, b.chkHow || b.chkRes || "چک") }); }
    /* دورِ ۲۰ (RO1، D·2/B·D2): درسِ بازنگری (و کارتش) هم رکوردِ ساخته از پیام است */
    if (b && b.done) [["use", "درسِ بازنگری"], ["glance", "بازنگری در یک نگاه"], ["chkHow", "راهِ وارسی"]].forEach(function (kk) { var k = kk[0], sr = b.src && b.src[k];
      if (txt(b[k]) && ((sr && srcIs(sr, sid, mid)) || (!sr && !b.srcSet && b.from === "chat" && msgTexts(m).some(function (t) { return fzHas(t, clip(txt(b[k]), 40)); })))) add("lesson", kk[1], b, k, null, sr); });
    return out;
  }
  var KIND_OF = { guess: ["guess"], step: ["step"], plan: ["plan", "stepPlan"], ans: ["ans", "verdict"], fact: ["u", "draft", "stmt", "stepPlan"], said: ["u", "draft", "stmt", "lesson"], form: ["draft", "u"], lesson: ["lesson"] };
  function hist(owner, e) { (owner.fixHist = owner.fixHist || []).push(e); }
  function histHas(owner, e) { return (owner.fixHist || []).some(function (x) { return x.src === e.src && x.field === e.field && (x.item || "") === (e.item || "") && (e.d ? x.d === e.d : nz(x.old) === nz(e.old) && nz(x.new) === nz(e.new)); }); }
  function revertFc(st, why) { var f = st.fc && S.get(st.fc); if (f && f.outcome) { (f.outcomeHist = f.outcomeHist || []).push({ outcome: f.outcome, at: f.outcomeAt || "", why: why }); delete f.outcome; delete f.outcomeAt; S.put(f); } }

  /* دورِ ۲۰ (RO1): پیوندِ رکورد با تکهٔ اصلاح‌شده — span (جملهٔ منبع؛ برای رکوردِ کهنهٔ بی span همان بندی از پیام که مقدارش را دارد) یا key ِ گزارشِ مدل */
  /* دورِ ۲۱ (R3f): تکهٔ پیشینِ D که در این متن هست (چند تکه ⇒ نخستین تکهٔ حاضر) */
  function dOf(D, t) { if (!D) return ""; if (!(D.parts || []).length || fzHas(t, D.o)) return D.o; var p = D.parts.filter(function (q) { return (q.win && fzHas(t, q.win)) || fzHas(t, q.o); })[0]; return p ? (p.win && fzHas(t, p.win) ? p.win : p.o) : D.parts[0].o; }
  function D37q(D, q) { return D && typeof D === "object" && q && !D.ctx31 && A.E37 && A.E37.on() ? Object.assign({}, D, { ctx31: String(q) }) : D; }   // engine37 E4: carry the model's quote
  function fragClause(text, frag) { if (frag && typeof frag === "object" && frag.ctx31 && A.E37 && A.E37.on()) { var c37 = A.E37.quoteClause(text, frag, clauses, fzHas); if (c37) return c37; }   // engine37 E4: the clause the model quoted
    if (frag && typeof frag === "object") frag = dOf(frag, text); var C = clauses(text); return C.filter(function (c) { return fzHas(c, frag); })[0] || srcSpan(text, frag) || txt(text); }
  function slotVal(x) { var v = x.kind === "step" ? ((x.obj.out && x.obj.out.what) || (x.obj.chatRep && x.obj.chatRep.what) || x.obj.text) : x.obj[x.key]; return typeof v === "string" ? v : ""; }
  var KEY_KIND = { datum: ["u", "draft", "stmt"], fact: ["u", "draft", "stmt"], data: ["u", "draft", "stmt"], guess: ["guess"], plan: ["plan", "stepPlan"], step: ["step", "stepPlan"], lesson: ["lesson"], verdict: ["verdict"], ans: ["ans"], stmt: ["stmt"], statement: ["stmt"], deadline: ["deadline"], card: ["card"] };
  function keyHit(x, key) { if (!key) return false; var k = String(key), kk = k.split(":")[0].toLowerCase(); if ((KEY_KIND[kk] || []).indexOf(x.kind) < 0) return false; var id = k.split(":").slice(1).join(":");
    return !id || !x.src || !x.src.key || nz(x.src.key) === nz(k) || x.src.key.split(":")[0] === kk || (x.obj && x.obj.id === id); }
  function spanHit(sp, D, o) {
    if (!sp || !D) return false; if (fzHas(sp, D.o) || (D.win && fzHas(sp, D.win)) || (D.alt && fzHas(sp, D.alt.o))) return true;
    if ((D.parts || []).some(function (p) { return fzHas(sp, p.o) || (p.win && fzHas(sp, p.win)); })) return true;   // دورِ ۲۱ (R3f): هر تکه
    var F = ctoks(o && o.frag || ""); if (!F.length || (o && o.full)) return false; var n = F.filter(function (w, i, X) { return X.indexOf(w) === i && ctoks(sp).indexOf(w) >= 0; }).length; return n > 0 && n * 2 >= F.filter(function (w, i, X) { return X.indexOf(w) === i; }).length;
  }
  function slotRel(x, oldMsg, D, o) {
    if (keyHit(x, o.key)) return true;
    var sp = (x.src && x.src.span) || (x.kind === "verdict" ? "" : srcSpan(oldMsg, slotVal(x))); if (!sp && x.kind !== "verdict") sp = oldMsg;
    return spanHit(sp, D, o);
  }
  /* ---- دورِ ۲۱ (R3d، DECISIONS_R21؛ C21-4 s23، D·5 s37، bank #61–#64/#74/#82): وابستگی‌ها ----
     حکمِ وارسی، سرانجامِ حدس و «حل شد» داده‌هایی را که به کار بردند ثبت می‌کنند (uses = عکسِ همان داده‌ها پیش از هر اصلاح): حکم ⇐ داده‌هایی که در متنِ وارسی‌اش
     آمده (اگر هیچ داده‌ای نام نبرد، مسئله همان‌طور که بیان شده بود — همهٔ داده‌ها)؛ «حل شد» ⇐ همهٔ داده‌ها (جواب از همان‌ها آمد)؛ سرانجامِ حدس ⇐ داده‌هایی که آزمونش
     نام برد. داده‌ای که عوض شد (با اصلاح یا با «بله» به «این‌جا هم عوض شود؟») هر کدام را که آن داده را به کار برده بود با دلیل کنار می‌گذارد؛ «حل شد» ⇒ اجرا دوباره باز. */
  function depData(pid) {
    var r = rec(pid), s = solOf(pgOf(pid)), u1 = s.u && s.u[1], o = [];
    /* دورِ ۲۳ (Q4، C23-5 s25): صورت بند به بند — حکمی که «n=1» را نام برد بندِ «۱۰ تاشو چک کردم» را به کار نبرده است (نه کلِ صورت با هر عددش) */
    if (r && txt(r.p.statement)) { var SC = clauses(r.p.statement); if (SC.length > 1) SC.forEach(function (c, i) { o.push({ k: "stmt:" + i, t: c }); }); else o.push({ k: "stmt", t: r.p.statement }); }
    if (u1) { ["one", "c"].forEach(function (k) { if (txt(u1[k])) o.push({ k: "u." + k, t: u1[k] }); }); (u1.dl || []).forEach(function (x) { if (txt(x.t)) o.push({ k: "dl:" + (x.id || ""), t: x.t }); });
      if (u1.prac && txt(u1.prac.measure)) o.push({ k: "prac.measure", t: u1.prac.measure }); }
    return o;
  }
  function usesDatum(ev, t) {
    if (!txt(ev) || !txt(t)) return false;
    /* دورِ ۲۳ (Q4، بانکِ R23 #97): عددی که الگوی نقاب‌دارِ داده را پر می‌کند («۱۴۵۷۰» برای «؟۴۵۷؟») آن داده را به کار برده است */
    var MK = (nz(t).match(/[؟?]*\d+(?:[؟?]+\d*)+|[؟?]+\d+/g) || []).filter(function (x) { return /[؟?]/.test(x) && /\d/.test(x); });
    if (MK.some(function (x) { var re = new RegExp("(?<!\\d)" + x.replace(/[؟?]/g, "\\d") + "(?!\\d)"); return re.test(nz(ev)); })) return true;
    var nums = nz(t).match(/\d+(?:[.\/]\d+)?/g) || [];
    if (nums.some(function (n) { return fzHas(ev, n); })) return true;
    var T = ctoks(ucanon(t)).filter(function (w) { return !/^\d/.test(w) && FUNC_W.indexOf(w) < 0 && w.length >= 3; }), E = ctoks(ucanon(ev));
    return T.length >= 2 && T.filter(function (w, i, X) { return X.indexOf(w) === i && E.indexOf(w) >= 0; }).length >= 2;
  }
  function stampUses(pid) {
    var pg = pgOf(pid), s = solOf(pg), L = live(s), b = s.b && s.b[1], g = s.g && s.g[1], dat = depData(pid), dirty = false;
    /* دورِ ۲۳ (Q4، C23-5 s25 «۱۰ تاشو چک کردم ⇐ ۸» کنارِ برهانِ استقرا): صورت بند به بند سنجیده می‌شود (depData) و شاهدِ کلی بی fallback است؛ قاعدهٔ پیشین در A.LIVE_R22_QUARANTINE_Q4.pickAll */
    /* دورِ ۲۳ (Q4، بانکِ R23 #103 «برهانِ کلی برای هر n»): شاهدی که خودش کلی است (برای هر n، استقرا، در حالتِ کلی) و هیچ داده‌ای را نام نمی‌برد بر مقدارِ معینی بنا نیست */
    var GEN23 = /برای[\s‌]*(?:هر|همه|همهٔ)|(?:^|[\s(])هر[\s‌]+[a-zA-Zn](?![a-zA-Z])|استقرا|(?<![آ-ی])کلی(?![آ-ی])|در[\s‌]*حالت[\s‌]*کلی|for\s+(?:all|every|any)/i;
    /* دورِ ۲۴ (R3، C23-5 s25 «۱۰ تاشو چک کردم ⇐ ۸» کنارِ وارسیِ «n=11 را حساب کردم: ۱۱/۱۲»): وقتی شاهد هیچ داده‌ای را نام نمی‌برد، پایه «مسئله همان‌طور که اعلام شد» است —
       داده‌ها/شرط/کلِ مسئله در فرمِ فهم؛ بندهای روایتیِ صورت («۱۰ تا چک کردم»، «درسته دیگه؟») که در هیچ دادهٔ اعلام‌شده‌ای نیامده‌اند پایهٔ حکم نیستند. بی فرمِ فهم همان کلِ صورت. */
    /* فقط وقتی حکمِ اعلام‌شده خودش کلی است (اثباتِ «برای هر n …»): برهانِ حکمِ کلی بر نمونه‌های روایت‌شده بنا نیست؛ در مسئلهٔ «پیدا کن» صورت همان داده است
       (C21-4 s23 «تابه‌م ۲۵ در ۳۵» با فرمِ ناقص — «حل شد» همچنان کنار می‌رود) */
    var u1g = s.u && s.u[1], genClaim = !!(u1g && u1g.type === "prove" && GEN23.test(nz([u1g.u, u1g.one].join(" "))));
    var decl = genClaim ? dat.filter(function (d) { return !/^stmt/.test(d.k); }) : [];
    var pick = function (ev, all) { var u = dat.filter(function (d) { return usesDatum(ev, d.t); }); if (!u.length && all && !GEN23.test(nz(ev))) u = decl.length ? decl : dat; return u.map(function (d) { return { k: d.k, t: clip(d.t, 300) }; }); };
    if (b && b.verdict && b.verdict !== "unverified" && !b.uses) { b.uses = pick([b.chkHow, /سالم ماند/.test(String(b.chkRes || "")) ? "" : b.chkRes].concat(b.chkMsgs || []).join(" "), true); dirty = true; }
    if (L.state === "solved" && !L.solvedUses) { L.solvedUses = pick(L.chat && L.chat.solution ? String(L.chat.solution) : "", true); /* دورِ ۲۳ (Q4، C23-5): شاهدِ «حل شد» خودِ جواب است («با استقرا» کلی) */ if (L.chat && txt(L.chat.solution)) L.solvedUses.push({ k: "ans", t: clip(L.chat.solution, 300) }); dirty = true; }
    var gOut = g && (g.hit || g.refuted || g.proved || L.steps.some(function (st) { return st.out && st.out.guess; }));
    if (gOut && !g.uses) { g.uses = pick([g.test].concat(L.steps.filter(function (st) { return st.out && st.out.guess; }).map(function (st) { return [st.text, st.out.what].join(" "); })).join(" "), false); dirty = true; }
    if (dirty) S.put(pg);
  }
  A.liveStampUses = stampUses;
  /* دورِ ۲۲ (P3، C22-9 s29 «مربع بهترین است»، B·D5 s19، D s34): وابستگی از پایه‌ای که هر حکم واقعاً به کار برد — مدل آن را با اصلاح گزارش می‌دهد
     (retract.rests: ["verdict","solved","guess","suff"]؛ [] = هیچ‌کدام) و صفحه می‌سنجد: آنچه مدل «مستقل» خواند فقط وقتی کنار می‌رود که متنِ شاهدِ خودش همان
     مقدارِ پیشین را نام برده باشد (شاهدِ نوشته بر گزارش مقدم است). اصلاحِ موعد (key=deadline) به حدس، حکم و داوریِ کفایت دست نمی‌زند؛ داوریِ کفایت فقط
     با عوض شدنِ یک دادهٔ اعلام‌شده (داده‌ها/شرط/ریاضی‌کردن) — نه هر واژهٔ صورت. بی گزارشِ مدل همان سنجهٔ دورِ ۲۱. */
  var RESTS_OK = /^(?:verdict|solved|guess(?::[\w-]+)?|suff)$/;
  function restsOf(x) { return Array.isArray(x) ? x.map(function (y) { return String(y || "").trim().toLowerCase(); }).filter(function (y) { return RESTS_OK.test(y); }) : null; }
  A.liveRestsOf = restsOf;
  function setAsideDeps(pid, D, c) {
    var pg = pgOf(pid), s = solOf(pg), L = live(s), b = s.b && s.b[1], g = s.g && s.g[1], ch = [], at = (c && c.at) || nowISO();
    var used0 = function (U) { return (U || []).some(function (u) { return fzHas(u.t, dOf(D, u.t)); }); };
    if (String((c && c.key) || "").split(":")[0].toLowerCase() === "deadline") return ch;
    var RS = restsOf(c && c.rests), names = function (t) { return !!txt(t) && (fzHas(t, dOf(D, t)) || (D.parts || []).some(function (p) { return fzHas(t, p.o); })); };
    var gate = function (nm, dflt, own) { if (!RS) return dflt; return RS.some(function (y) { return y === nm || y.indexOf(nm + ":") === 0; }) || names(own); };
    var used = function (U, nm, own) { return gate(nm, used0(U), own); };
    var why = "یک داده‌ای که به کار رفته بود عوض شد («" + clip(D.parts ? D.parts.map(function (p) { return p.o; }).join("، ") : D.o, 60) + "» ⇐ «" + clip(D.parts ? D.parts.map(function (p) { return p.n; }).join("، ") : D.n, 60) + "»)";
    if (b && b.verdict && b.verdict !== "unverified" && used(b.uses, "verdict", [b.chkHow, /سالم ماند/.test(String(b.chkRes || "")) ? "" : b.chkRes].concat(b.chkMsgs || []).join(" "))) {
      (b.verdictHist = b.verdictHist || []).push({ verdict: b.verdict, chkRes: b.chkRes || "", chkBy: b.chkBy || "", at: at, why: why, src: (c && c.mid) || "", by: (c && c.by) || "user" });
      ch.push({ kind: "verdict", label: "حکمِ وارسی", old: chkVerdFa28(b.verdict), new: "کنار رفت — با مقدارِ درست دوباره وارسی شود", why: why });
      b.superseded = { at: at, was: b.verdict, why: why }; b.verdict = "unverified"; b.chkBy = "superseded";
    }
    if (L.state === "solved" && used(L.solvedUses, "solved", L.chat ? L.chat.solution : "")) {
      (L.stateHist = L.stateHist || []).push({ state: "solved", at: at, was: L.stateAt || "", why: why }); L.state = "open"; L.reopened = { at: at, why: why };
      ch.push({ kind: "state", label: "«حل شد»", old: "حل شد", new: "کنار رفت — اجرا دوباره باز شد", why: why });
    }
    /* دورِ ۳۵ (take35، C25-8 شکلِ دوم C s23 ✏️ «۱ ⇐ ۱٫۵ پیمانه شکر، ۱۰۰ ⇐ ۱۲۰ گرم کره» کنارِ حدسِ «ضرب در ۳۵ تقسیم بر ۲۰ یعنی ۱٫۷۵» ِ ردشده): بی گزارشِ مدل (✏️) «بر همهٔ داده‌ها
       بناست» (g.uses = همهٔ صورت) خودِ تصمیمِ معناست — همان وارسیِ دورِ ۲۵ (A.liveRestsOn: حسابِ نوشتهٔ خودِ حدس آن داده را ندارد ⇒ «no») حدس را از کنار رفتن نگه می‌دارد؛
       با rests ِ مدل همان گزارش. قرنطینه: Q31.TK35_GUESS */
    var gKeep35 = !RS && g && !(A.Q31 || {}).TK35_GUESS && txt(g.text || g.guess || "") && (function () { try { return A.liveRestsOn(String(g.text || g.guess || ""), D, { src: "", ctx: [g.test].concat(L.steps.filter(function (st) { return st.out && st.out.guess; }).map(function (st) { return st.text; })).filter(txt).join("\n") }) === "no"; } catch (e) { return false; } })();
    /* دورِ ۳۶ (take36، C25-8 C s23 p5 «تخم‌مرغ ۹ زدم، نه ۸» کنارِ حدسِ «زمان پخت هم ۲.۸ برابر میشه» که با روش رد شده بود؛ W2): حدسی که خودش رد کرد فقط وقتی با اصلاحِ یک داده کنار می‌رود
       که ردش بر همان عدد بود — حسابِ نوشتهٔ خودِ حدس یا شاهدِ ردش (آزمون و گام‌های ردکننده) مقدارِ پیشینِ همان داده را **به عدد** دارد (۲.۸ ≠ ۸)؛ ردِ روشی (شاهد بی آن عدد) با اصلاحِ داده سر جایش می‌ماند،
       حتی اگر rests ِ مدل «guess» بگوید (حکمِ مالک). قرنطینه: Q31.TK36_GUESS */
    var gNum36 = function () { try { var ev = [g.text || g.guess || "", g.test].concat(L.steps.filter(function (st) { return st.out && st.out.guess; }).map(function (st) { return [st.text, st.out.what].join(" "); })).filter(txt).join(" \n "), EO = numOccs(ev);
        return (D.parts || [D]).some(function (p) { return numOccs(String(p.o || "")).some(function (a) { return EO.some(function (b) { return veq(a.v, b.v) && ucompat25(ufam(a.u), ufam(b.u)); }); }); }); } catch (e) { return true; } };
    var gRS36 = !!RS && RS.some(function (y) { return y === "guess" || y.indexOf("guess:") === 0; });
    var gMeth36 = !!g && !(A.Q31 || {}).TK36_GUESS && gRefuted(g, L) && (RS ? (!gRS36 || (isNumD(D) && !gNum36())) : (isNumD(D) && !gNum36()));   // rests ِ مدل بی «guess» ⇒ ردِ او می‌ماند (شاهدِ متنی آن را برنمی‌گرداند)
    if (g && !gKeep35 && !gMeth36 && used(g.uses, "guess", [g.test].concat(L.steps.filter(function (st) { return st.out && st.out.guess; }).map(function (st) { return [st.text, st.out.what].join(" "); })).join(" "))) {
      var was = g.hit || (g.refuted ? "رد شد" : g.proved ? "ثابت شد" : ""), og = L.steps.filter(function (st) { return st.out && st.out.guess; });
      if (was || og.length) { g.outSup = { at: at, why: why, hit: g.hit || "", refuted: g.refuted || "", proved: g.proved || "" }; delete g.hit; delete g.refuted; delete g.proved;
        og.forEach(function (st) { st.out.guessSup = Object.assign({}, st.out.guess, { at: at, why: why }); was = was || (st.out.guess.rel === "refute" ? "رد شد" : st.out.guess.rel === "confirm" ? "پیامدی تأیید شد" : ""); delete st.out.guess; delete OD[st.id + pid]; });
        ch.push({ kind: "guess", label: "سرانجامِ حدس", old: was || "داوری شده", new: "کنار رفت — با مقدارِ درست دوباره آزموده شود", why: why }); }
    }
    /* ADDENDUM R3+ (A21-7): داوریِ «کافی است؟/متناقض است» روی همهٔ داده‌هاست ⇒ داده‌ای که عوض شد آن را به «هنوز نمی‌دانم» برمی‌گرداند (با دلیل)، نه بی‌صدا */
    var u1d = s.u && s.u[1], decl = u1d ? [u1d.c].concat((u1d.dl || []).map(function (x) { return x.t; })).concat(u1d.prac ? [u1d.prac.measure] : []).filter(txt) : [];
    var declCh = !decl.length || decl.some(names) || (c && c.declared);
    /* دورِ ۲۵ (P4، C25-8 s23 ✏️ «۱ ⇐ ۱.۵ پیمانه، ۱۰۰ ⇐ ۱۲۰ گرم» کنارِ «k = (۲۵ × ۳۵) ÷ (۲۰ × ۲۰)»): وقتی «ریاضی‌کردنِ» خودش مجهول را با عدد نوشته، داوریِ «معین می‌شود؟» بر همان
       عددها بناست — داده‌ای که در آن فرمول نیست (شکر و کره) این داوری را کنار نمی‌زند؛ مگر مدل «suff» را نام ببرد. بی فرمولِ عددی همان سنجهٔ پیشین. */
    var meas25 = u1d && u1d.prac ? String(u1d.prac.measure || "") : ""; if (declCh && /[0-9۰-۹]/.test(meas25) && numOccs(meas25).length >= 2 && !names(meas25) && isNumD(D) && !(D.parts || [D]).some(function (p) { var pr = numPair(p.win || p.o, p.winN || p.n); return pr && numOccs(meas25).some(function (o) { return veq(o.v, pr.a.v) && ucompat25(ufam(o.u), ufam(pr.a.u || pr.b.u)); }); })) declCh = false;
    var sn = suffNow(s); if (sn && sn !== "هنوز نمی‌دانم" && (s.u && s.u[1]) && gate("suff", declCh, "")) { (L.suffLog = L.suffLog || []).push({ at: at, d: A.today(), ans: "هنوز نمی‌دانم", why: why + " — داوریِ پیشین («" + sn + "») دوباره سنجیده شود", where: "fix" });
      ch.push({ kind: "suff", label: "داوریِ «با همین داده‌ها معین می‌شود؟»", old: sn, new: "دوباره سنجیده شود", why: why }); }
    if (ch.length) S.put(pg);
    return ch;
  }
  A.liveSetAsideDeps = function (pid, D, c) { return D ? setAsideDeps(pid, D, c || {}) : []; };
  /* دورِ ۲۳ (Q4، C23-5): حکمِ وارسیِ این مسئله دادهٔ D را مصرف کرده است؟ — همان سنجهٔ setAsideDeps (rests ِ مدل، وگرنه uses ِ ثبت‌شده؛ شاهدِ نوشته مقدم است) */
  A.liveVerdictUses = function (pid, D, rests) { try { var s = solOf(pgOf(pid)), b = s.b && s.b[1]; if (!b || !D) return false; stampUses(pid);
    var RS = restsOf(rests), own = [b.chkHow, /سالم ماند/.test(String(b.chkRes || "")) ? "" : b.chkRes].concat(b.chkMsgs || []).join(" "), named = !!txt(own) && (fzHas(own, dOf(D, own)) || (D.parts || []).some(function (p) { return fzHas(own, p.o); }));
    if (RS) return RS.indexOf("verdict") >= 0 || named; return named || (b.uses || []).some(function (u) { return fzHas(u.t, dOf(D, u.t)); }); } catch (e) { return true; } };

  /* یک مسئله: رکوردهای ساخته از m را برگردان و اصلاح را بنشان. D = diff، full = {old, new} متنِ کاملِ پیام در راهِ ✏️ */
  function retractOne(pid, se, m, D, o) {
    var r = rec(pid); if (!r) return [];
    var pg = pgOf(pid), s = solOf(pg), L = live(s), at = nowISO(), mid = msgId(m), by = o.by || "user", ch = [];
    stampUses(pid);   // دورِ ۲۱ (R3d): عکسِ داده‌هایی که حکم/حدس/«حل شد» به کار بردند — پیش از هر تغییر
    var slots = derivedSlots(pid, se, m), want = KIND_OF[o.what] || null;
    /* دورِ ۲۰ (RO1): فقط رکوردی که span اش تکهٔ اصلاح‌شده را دارد یا key اش گزارشِ مدل است — نه هر چه از همان پیام آمد */
    var oldMsg = o.full ? o.full.old : m.text;
    slots = slots.filter(function (x) { return slotRel(x, oldMsg, D, o); });
    var pick = want ? slots.filter(function (x) { return want.indexOf(x.kind) >= 0; }) : slots;
    var oldTxt = o.full ? fragClause(o.full.old, D) : o.frag, newTxt = o.full ? (fixVal(oldTxt, D) || fragClause(o.full.new, D.n)) : o.fix;
    var why = function (old) { return "اصلاح شد ⇐ «" + clip(old, 80) + "»"; };
    var base = { at: at, src: mid, sess: se.id, by: by, corr: o.corr || "", d: D ? nz(D.o) + "⇒" + nz(D.n) : "" };
    /* دورِ ۲۱ (R3b، bank #60): رکوردِ چندپیامی ⇒ فقط بندی از مقدار که از همین پیام آمد عوض می‌شود («صبح» ِ پیامِ ۱، نه «همان صبح» ِ پیامِ ۲) */
    function partFix(x, cur) {
      var P = ((x.full && x.full.parts) || []).filter(function (p) { return p && p.mid === mid && p.vc; });
      if (P.length && x.full.parts.some(function (p) { return p.mid !== mid; })) {
        var out = cur, hit = false; P.forEach(function (p) { var vc = p.vc.replace(/…$/, ""), i = out.indexOf(vc); if (i < 0) { var n0 = nz(out), j = n0.indexOf(nz(vc)); if (j >= 0 && n0.length === out.length) i = j; } if (i < 0) return;
          var seg = out.slice(i, i + vc.length), nv0 = fixVal(seg, D, p.span); if (nv0 != null && nz(nv0) !== nz(seg)) { out = out.slice(0, i) + nv0 + out.slice(i + vc.length); hit = true; } });
        if (hit) return out;
        var other = x.full.parts.filter(function (p) { return p.mid !== mid && p.vc; }).some(function (p) { return fzHas(p.vc, dOf(D, p.vc)); });
        if (other) return null;   // تکه فقط در بندِ پیامِ دیگری است ⇒ این پیام آن را نساخت
      }
      return fixVal(cur, D, x.src && x.src.span);
    }
    function setText(x) {
      var cur = x.obj[x.key]; if (typeof cur !== "string" || !txt(cur)) return false;
      var nv = partFix(x, cur);
      /* دورِ ۲۲ (P3، C22-10 s23 «… قالبِ ۲۵×۳۵» پس از «۲۵ در ۳۰»): عنوان همان واقعیتِ صورت را به نوشتنِ دیگر دارد — به معنا (numCopy) */
      if ((nv == null || nz(nv) === nz(cur)) && x.kind === "stmt" && x.key === "title") nv = numCopy(cur, D, fragClause(oldMsg, D));
      if (nv == null || nz(nv) === nz(cur)) return false;
      /* دورِ ۲۳ (Q4، B·D4 s19 «۱۶ هفته تا عروسی …» ⇐ «عروسی ۱۵ اسفنده»): وقتی جایگزینیِ درجا واژه‌های پیرامون را جابه‌جا می‌کند («عروسی ۱۵ اسفنده برادرم مونده»)
         صورت درجا بازنویسی نمی‌شود — متنِ کاملِ پیشنهادی (صورتِ خودش + جملهٔ اصلاحِ خودش) با «این‌جا هم عوض شود؟» */
      if (x.kind === "stmt" && x.key === "statement" && !o.full && growGarble(cur, D)) { var fs0 = txt(fragSent(String(o.curText || ""), o.fix || D.n)) || txt(o.fix || D.n);
        ch.asks = (ch.asks || []).concat([{ pid: pid, path: "stmt", field: "stmt", sig: "lpNewS", label: "صورتِ مسئله", old: cur, new: cur.replace(/[\s.!]+$/, "") + " (اصلاحِ خودم: " + fs0.replace(/[.!]+$/, "") + ").", named: true, d: { o: D.o, n: D.n, parts: D.parts || null } }]); return false; }
      var e = Object.assign({}, base, { field: x.key, old: cur, new: nv, why: why(cur) }); if (x.owner !== x.obj) e.item = x.obj.id || ""; if (histHas(x.owner, e)) return false;
      hist(x.owner, e); x.obj[x.key] = nv; ch.push({ kind: x.kind, label: x.label, old: cur, new: nv }); return true;
    }
    function shiftDue(st) {
      if (!D || !wdOf(D.o) || !wdOf(D.n) || !st.due) return false; var nd = shiftDate(st.due, D.o, D.n); if (nd === st.due) return false;
      var e = Object.assign({}, base, { field: "due", old: st.due, new: nd, why: why(st.due) }); if (histHas(st, e)) return false; hist(st, e);
      unremindStep(r, st); var od = st.due; st.due = nd; var f = st.fc && S.get(st.fc); if (f) { f.due = nd; S.put(f); } if (st.remind) remindStep(r, st);
      ch.push({ kind: "plan", label: "موعدِ «" + clip(st.text, 40) + "»", old: od, new: nd }); return true;
    }
    function doStep(x) {
      var st = x.obj, oc = stepCls(oldTxt), nc = stepCls(newTxt), changed = false;
      /* دورِ ۲۳ (Q4، B·D3 s19 «یک کیلو اضافه شد» ⇐ «نیم»): «چه شد؟» که خودش در صفحه نوشت هرگز بی‌صدا عوض نمی‌شود — فقط گزارشِ گفت‌وگو (chatRep) پیرو است؛
         نسخهٔ صفحه با «این‌جا هم عوض شود؟» (copyCands ⇒ out:<id>) */
      if (st.out && st.out.from === "page") { var cr0 = st.chatRep; if (cr0 && txt(cr0.what)) { var cv0 = fixVal(cr0.what, D, x.src && x.src.span); if (cv0 == null && isNumD(D)) cv0 = numCopy(cr0.what, D, fragClause(oldMsg, D), fragSent(oldMsg, D));
          if (cv0 != null && nz(cv0) !== nz(cr0.what)) { hist(st, Object.assign({}, base, { field: "chatRep", old: cr0.what, new: cv0, why: why(cr0.what) })); ch.push({ kind: "step", label: x.label + " — گزارشِ گفت‌وگو", old: cr0.what, new: cv0 }); cr0.what = cv0; changed = true; } }
        return changed; }
      var stCh = nc.st && nc.st !== oc.st, mCh = nc.match && nc.match !== oc.match;
      if (st.out && (stCh || mCh)) {
        var e = Object.assign({}, base, { field: "out", old: JSON.parse(JSON.stringify(st.out)), new: nc.st === "open" ? null : { done: nc.st === "part" ? "part" : nc.st || st.out.done, match: nc.match || st.out.match || "" }, why: why(st.out.what || st.out.done) });
        e.old.withdrawn = true;
        if (!(st.fixHist || []).some(function (y) { return y.src === mid && y.field === "out" && JSON.stringify(y.new) === JSON.stringify(e.new); })) {
          hist(st, e); revertFc(st, e.why);
          if (nc.st === "open") { var o0 = st.out; delete st.out; delete st.chatRep; st.closed = false; ch.push({ kind: "step", label: x.label, old: (o0.done === "yes" ? "انجام شد" : o0.done) + (o0.what ? " — " + o0.what : ""), new: "هنوز انجام نشده (باز)" }); }
          else { var ov = st.out, nd = nc.st === "part" ? "part" : nc.st || ov.done, nm = nd === "no" ? "" : nc.match || ov.match || "";
            st.out = Object.assign({}, ov, { done: nd, match: nm, what: clip(txt(o.full ? newTxt : o.fix) || ov.what, 300), from: ov.from === "page" ? "page" : "chat", pending: true, at: at, d: A.today(), fixed: true }); delete st.out.confirmed; delete st.out.at_close;
            if (st.chatRep) st.chatRep = Object.assign({}, st.chatRep, { done: nd, match: nm, what: st.out.what });
            st.closed = false; ch.push({ kind: "step", label: x.label, old: (ov.done === "yes" ? "انجام شد" : ov.done) + (ov.match ? " · " + ov.match : ""), new: (nd === "part" ? "نیمه‌کاره" : nd === "yes" ? "انجام شد" : nd) + (nm ? " · " + nm : "") }); }
          delete OD[st.id + pid]; changed = true;
        }
      } else if (st.out) { if (setText({ kind: "step", label: x.label, obj: st.out, key: "what", owner: st })) { if (st.chatRep) st.chatRep.what = st.out.what; delete OD[st.id + pid]; changed = true; } }
      return changed;
    }
    function doGuess(x) {
      if (setText(x)) { if (x.obj === (s.g && s.g[1]) && L.uDraft && nz(L.uDraft.guess) === nz(ch[ch.length - 1].old)) L.uDraft.guess = x.obj.guess; return true; }
      /* راهِ ✏️: حدس دیگر در پیامِ تازه نیست و پیامِ تازه نشانهٔ حدس ندارد ⇒ حدس پس گرفته می‌شود (در تاریخچه می‌ماند) */
      if (o.full && x.key === "guess" && txt(x.obj.guess) && !fzHas(o.full.new, clip(x.obj.guess, 60)) && !/حدس|فکر\s*(?:کنم|می\s*کنم)|شاید|احتمالا|به\s*نظرم/.test(nz(o.full.new))) {
        var e = Object.assign({}, base, { field: "guess", old: x.obj.guess, new: "", why: "پس گرفته شد ⇐ «" + clip(x.obj.guess, 80) + "»" }); if (histHas(x.owner, e)) return false;
        hist(x.owner, e); x.obj.withdrawn = { at: at, old: x.obj.guess, by: by, src: mid }; x.obj.wd = x.obj.withdrawn; x.obj.status = "withdrawn"; ch.push({ kind: "guess", label: x.label, old: x.obj.guess, new: "(پس گرفته شد)" }); x.obj.guess = ""; return true;
      }
      return false;
    }
    function superVerdict(why0) {
      var b = s.b && s.b[1]; if (!b || !(b.verdict === "verified" || b.verdict === "maybe")) return false;
      (b.verdictHist = b.verdictHist || []).push({ verdict: b.verdict, chkRes: b.chkRes || "", chkBy: b.chkBy || "", at: at, why: why0, src: mid, by: by });
      ch.push({ kind: "verdict", label: "حکمِ وارسی", old: chkVerdFa28(b.verdict), new: "کنار رفت (بر پایهٔ مقدارِ اصلاح‌شده بود)" });
      b.superseded = { at: at, was: b.verdict, why: why0 }; b.verdict = "unverified"; b.chkBy = "superseded"; return true;
    }
    function run(list) {
      var n0 = ch.length;
      list.forEach(function (x) {
        if (x.kind === "step") doStep(x);
        else if (x.kind === "guess") { if (!(x.obj === (s.g && s.g[1]) && gRefuted(x.obj, L))) doGuess(x); }   // دورِ ۲۳ (Q4، D23-7): حدسِ آزموده‌وردشده بازنویسی نمی‌شود — «رد شد» می‌ماند
        else if (x.kind === "verdict") { /* پس از جواب */ }
        else if (x.kind === "lesson") { var o1 = x.obj[x.key]; if (lessonGarble(o1, D)) return;   // دورِ ۲۲ (P3، D s38): جملهٔ کامل درونِ بندِ درس ننشیند — مربی متنِ کامل را از خودش می‌پرسد
          if (setText(x) && x.key === "use") { var nv1 = x.obj.use; (s.lessons || []).forEach(function (lo) { if (nz(lo.use) === nz(o1)) { lo.use = nv1; var cd = lo.card && S.get(lo.card); if (cd) { var na = fixVal(cd.a, D); if (na != null && na !== cd.a) { (cd.fixHist = cd.fixHist || []).push(Object.assign({}, base, { field: "a", old: cd.a, new: na, why: why(o1) })); cd.a = na; S.put(cd); ch.push({ kind: "card", label: "کارتِ بازسازی", old: o1, new: nv1 }); } } } }); } }
        else if (x.kind === "stepPlan") { setText(x); shiftDue(x.obj); }
        else if (x.kind === "plan") { setText(x); if (x.obj.t2) setText(Object.assign({}, x, { key: "t2" })); if (x.obj.due && D && wdOf(D.o) && wdOf(D.n)) { var nd = shiftDate(x.obj.due, D.o, D.n); if (nd !== x.obj.due) { hist(x.obj, Object.assign({}, base, { field: "due", old: x.obj.due, new: nd, why: why(x.obj.due) })); ch.push({ kind: "plan", label: "موعدِ طرح", old: x.obj.due, new: nd }); x.obj.due = nd; } } }
        else setText(x);
      });
      /* دورِ ۲۰ (RO1، B·D2/D·2): حکمِ وارسی فقط وقتی کنار می‌رود که داده‌ای که به کار برد عوض شد (جواب، صورت، داده‌های فهم) یا خودِ بندِ وارسی اصلاح شد */
      /* دورِ ۲۱ (R3d): جوابِ اصلاح‌شده یا بندِ وارسی ⇒ حکم کنار می‌رود؛ دادهٔ اصلاح‌شده ⇒ فقط آنچه همان داده را به کار برده بود (حکم، سرانجامِ حدس، «حل شد») — نه کنار گذاشتنِ کور */
      var vx = list.filter(function (x) { return x.kind === "verdict"; })[0], ansCh = ch.slice(n0).some(function (c) { return c.kind === "ans"; }), datCh = ch.slice(n0).some(function (c) { return ["stmt", "u", "draft"].indexOf(c.kind) >= 0; });
      if (ansCh || (vx && spanHit(vx.src && vx.src.span, D, o))) superVerdict(ansCh ? "جوابی که وارسی بر آن بود اصلاح شد" : "بندِ وارسی اصلاح شد");
      if (ansCh || datCh) setAsideDeps(pid, D, { at: at, mid: mid, by: by, key: o.key || "", rests: o.rests, declared: ch.slice(n0).some(function (c) { return c.kind === "u" || c.kind === "draft"; }) }).forEach(function (c) { ch.push(c); });
      return ch.length > n0;
    }
    /* دورِ ۳۳ (take33، A33-11 A s08 p14 «… نمیشه ۱۳، میشه ۱۴ دقیقه»؛ C88 «درست کردنِ یک نتیجه هرگز داده را عوض نمی‌کند»): وقتی گزارشِ مدل می‌گوید آنچه اصلاح شد جوابِ اوست
       (what = ans) و رکوردِ جواب پیدا نشد، صفحه دیگر خودش «پس لابد داده بود» نمی‌گیرد و صورت/عنوان/فهم را بازنویسی نمی‌کند («… چطوری ۱۳ دقیقه؟» ⇒ «۱۴» — ۱۳ هدفِ معما بود، نه جواب).
       این بازگشت تصمیمِ معنا بود؛ قرنطینه: Q31.TK33_KINDFALL ⇒ راهِ پیشین. گونه‌های دیگر (حدس، گام، …) مثلِ پیش. */
    if (!run(pick) && want && (o.what !== "ans" || (A.Q31 || {}).TK33_KINDFALL)) run(slots.filter(function (x) { return pick.indexOf(x) < 0; }));
    /* دورِ ۲۴ (R3، C24-11 oC1 «مقصد هنوز نوشته «با ۱۵ ساعت در هفته…» و فرمِ فهم هم «از گفت‌وگو: … ۱۵ ساعت» رو می‌پرسه»، بانکِ R24 #62): پیشنهادهای «از گفت‌وگو: … درست است؟»
       که هنوز تأیید نشده‌اند پیشنهادِ صفحه از حرف‌های او هستند، نه نوشتهٔ خودش — همان واقعیت (به معنا و نقش، حتی اگر از پیامِ دیگری آمده باشد) با مقدارِ درست نشان داده می‌شود؛
       مقدارِ پیشین در fixHist می‌ماند. مقصدِ 🧭 (A.STORY.dest) از همین پیش‌نویس‌ها و مجهولِ گفت‌وگو (chatUnk) خوانده می‌شود، پس همراه می‌آید. */
    try { chatDraftsFollow(L, D, oldMsg, base, ch); } catch (e) { console.warn(e); }
    /* دادهٔ کارتِ فهم: سطرِ «d» از dl دوباره ساخته می‌شود */
    var u1 = s.u && s.u[1]; if (u1 && ch.some(function (c) { return c.kind === "u"; })) u1.d = (u1.dl || []).map(function (x) { return txt(x.t); }).join(" · ");
    if (ch.some(function (c) { return c.kind === "draft" || c.kind === "guess"; })) delete UD[pid];
    if (ch.some(function (c) { return c.kind === "stmt"; })) S.put(r);
    if (ch.length) (L.retracts = L.retracts || []).push({ at: at, sess: se.id, mid: mid, frag: clip(o.frag || "", 300), fix: clip(o.fix || "", 300), what: o.what || "", by: by, corr: o.corr || "", changed: ch });
    S.put(pg);
    return ch;
  }
  /* ---- دورِ ۲۴ (R3، B24·D17 s11، C23-5، D23-5، بانکِ R24 #63/#66/#69/#81): عددهایی که از مقدارِ اصلاح‌شده **حساب** شده بودند ----
     «صفحهٔ ۸×۸ (۱۰۰ خانه)»، «۹۸ خانه»، «۴۹ دومینو»، «(۵۰ و ۴۸)»، «10^2 = 100» پس از «۸×۸ نه ۱۰×۱۰» کهنه‌اند. عددی کهنه است که با یک عملِ حساب (+ − × ÷ توان) از مقدارِ
     پیشین (یا عددی که خودش از آن حساب شده) و عددی که **پیش از آن** در همان مسئله آمده (صورت، فرمِ فهم، طرح، گام‌ها — به همین ترتیب) به دست بیاید؛ هم‌واحد با مقدارِ پیشین
     (عددِ واحددار از مقدارِ بی‌واحد حساب نمی‌شود). همان حساب با مقدارِ درست «پیشنهادِ دوباره‌حساب» است (۱۰×۱۰=۱۰۰ ⇒ ۸×۸=۶۴) — فقط وقتی همهٔ راه‌های یافته یک عدد می‌دهند؛
     هیچ عددی بی‌صدا بازنویسی نمی‌شود (نوشتهٔ خودش است): نشانِ «کهنه پس از اصلاح» در صفحهٔ مسئله، در سطرِ نتیجه و برای مدل. عددی که دیگر در متنِ رکورد نیست
     (خودش درستش کرد) دیگر نشان نمی‌خورد. تاریخِ موعد/نام/هر چه از آن مقدار حساب نشده دست نمی‌خورد. */
  var NUMW_RE24 = null;   // عددِ واژه‌ایِ کوچک («دو گوشه»، «سه بار») — نه «یه/یک» (حرفِ تعریف) و نه «نه» (منفی)؛ تنبل ساخته می‌شود (NUMW_V پایین‌تر تعریف شده)
  /* دورِ ۲۵ (P4): هر رکورد با «بخش»ش — given (صورت و فرمِ فهم: داده)، work (طرح، گام، آزمونِ حدس، کارِ پیشین)، role (نتیجهٔ گام، جواب، نتیجهٔ گفت‌وگو)، t1 (حدس و پیش‌بینی:
     فقط با عبارتِ نوشتهٔ خودشان). نتیجه‌های ثبت‌شدهٔ گفت‌وگو (coachEv «res») و دفترِ «کارِ پیشین» (L.prior) هم رکوردند — فقط خوانده می‌شوند. */
  function staleRecs(pid, sid) {
    var r = rec(pid), s = solOf(pgOf(pid)), L = live(s), u1 = s.u && s.u[1], g = s.g && s.g[1], out = [], add = function (k, lab, t, zone) { if (typeof t === "string" && txt(t)) out.push({ k: k, lab: lab, t: t, zone: zone || "work" }); };
    if (r) add("stmt", "صورتِ مسئله", r.p.statement, "given");
    if (u1) { add("u.one", "کلِ مسئله", u1.one, "given"); add("u.c", "شرط", u1.c, "given"); (u1.dl || []).forEach(function (x, i) { add("dl:" + (x.id || i), "دادهٔ " + fa(i + 1), x.t, "given"); }); if (u1.prac) ["approx", "measure"].forEach(function (k) { add("prac." + k, CAND_FA[k] || k, u1.prac[k], "given"); }); }
    /* دورِ ۲۶ (Q2، U4/C25-15 pwB1 «۱۵ ⇐ ۱۸ متر» به گام‌هایی که از 294300 حساب شده بودند نرسید؛ A26-15 s04 «۱۱ میلیارد تقسیم بر ۴ نفر میشه ۲٫۷۵»): زنجیرهٔ وابستگی از نوشته‌های خودِ او
       می‌گذرد، نه فقط از رکوردها — پیام‌های خودش در پنجرهٔ همین مسئله (msgWin) و متنِ نخستِ گامی که بعداً خودش درستش کرد «زمینه»اند (zone ctx): فقط رابطهٔ نوشته‌شده یا هم‌جمله در آن‌ها
       خوانده می‌شود، و عددِ پیامی که در هیچ رکوردی نیست با برچسبِ «پیامِ خودت» نشان داده می‌شود. */
    var ctxIds = [sid, L.chat && L.chat.sess, r && r.sess].filter(function (x, i, X) { return x && X.indexOf(x) === i; });
    try { ctxIds.forEach(function (id) { var se = S.get(id); if (!se || !r) return; var inW = null; try { inW = msgWin(se, r); } catch (e) { inW = null; }
        (se.msgs || []).forEach(function (m, i) { if (!m || m.role !== "user" || sysTurn(m.text) || (inW && !inW(i))) return; add("msg:" + id + ":" + msgId(m), "پیامِ خودت", m.text, "ctx"); var l27 = out[out.length - 1]; if (l27 && l27.k === "msg:" + id + ":" + msgId(m)) { l27.at = String(m.at || ""); l27.mid = msgId(m); } }); }); } catch (e) { console.warn(e); }   // دورِ ۲۷ (R2): زمان و شناسهٔ پیام برای ترتیبِ وابستگی (C47)
    /* دورِ ۲۶ (Q2، U6/B26·D4 s17 «مخزن بتنی ۱۷ مترمکعبی»، بانکِ R26 #46): برنامه‌ای که در گفت‌وگوی همین مسئله گفت هم رکوردِ این مسئله است (متنش تکه‌ای از پیامِ خودش) */
    try { var CT = out.filter(function (x) { return x.zone === "ctx"; }).map(function (x) { return nz(x.t); }); ctxIds.forEach(function (id) { var se = S.get(id); ((se && se.plans) || []).forEach(function (q) { if (!q || q.done || !txt(q.text) || !CT.some(function (t) { return t.indexOf(nz(q.text)) >= 0; })) return; add("splan:" + id + ":" + q.id, "برنامه", q.text, "role"); }); }); } catch (e) { console.warn(e); }
    if (g) { add("g.guess", "حدس", g.guess, "t1"); add("g.test", "آزمونِ حدس", g.test); }
    if (L.prior && Array.isArray(L.prior.steps)) L.prior.steps.forEach(function (x, i) { var n = x.n || i + 1; if (x.fixed && txt(x.fixed.t) && txt(x.quote) && nz(x.quote) !== nz(x.fixed.t)) add("priorq:" + n, "گامِ " + fa(n) + " ِ کارِ پیشین (متنِ نخست)", x.quote, "ctx");
      add("prior:" + n, "گامِ " + fa(n) + " ِ کارِ پیشین", x.fixed && txt(x.fixed.t) ? x.fixed.t : x.quote);
      if (out.length && out[out.length - 1].k === "prior:" + n) { out[out.length - 1].st37 = !!x.stale; out[out.length - 1].acc37 = !!(x.fixed && x.fixed.kind === "accept"); }   // engine37b E9: the step's own stale mark; written by accepting a page proposal
      /* دورِ ۲۹ (R2، C143/C47؛ بانکِ R29 #93 «عرضِ اتاقِ دوم ۴ نیست، ۳» گامِ ۱ ِ اتاقِ اول را کهنه می‌کرد): گامِ دفتر نقلِ پیامی از اوست — زمانِ همان پیام زمانِ نوشتنِ گام است (ترتیبِ نوشتن، C47) */
      var l29 = out[out.length - 1], q29 = nz(x.quote || ""); if (l29 && l29.k === "prior:" + n && q29.length >= 6) { var m29 = out.filter(function (y) { return y.zone === "ctx" && /^msg:/.test(y.k) && y.at && nz(y.t).indexOf(q29) >= 0; }).sort(function (a, b) { return String(a.at).localeCompare(String(b.at)); })[0]; if (m29) l29.at = m29.at; } });
    if (L.plan) { add("plan", "طرح", L.plan.t); add("plan2", "طرحِ دوم", L.plan.t2); }
    (L.steps || []).forEach(function (st, i) { add("step:" + st.id, "گامِ " + fa(i + 1), st.text); add("pred:" + st.id, "پیش‌بینیِ گامِ " + fa(i + 1), st.pred, "t1"); if (st.out) add("out:" + st.id, "نتیجهٔ گامِ " + fa(i + 1), st.out.what, "role"); });
    try { var seen = {}; [sid, L.chat && L.chat.sess, r && r.sess].filter(function (x, i, X) { return x && X.indexOf(x) === i; }).forEach(function (id) { var se = S.get(id); if (!se || !Array.isArray(se.coachEv)) return;
        se.coachEv.forEach(function (e, i) { if (!e || e.wd || e.how !== "res" || !e.ok || !e.src20 || !txt(e.src20.span)) return; if (e.pk && /^l:/.test(String(e.pk)) && String(e.pk) !== "l:" + pid) return; var k = "res:" + id + ":" + (e.at || i); if (seen[k] || out.some(function (x) { return x.zone !== "ctx" && x.t === e.src20.span; })) return; seen[k] = 1; add(k, "نتیجهٔ گفت‌وگو", e.src20.span, "role"); }); }); } catch (e) { console.warn(e); }
    if (L.chat && txt(L.chat.solution) && !out.some(function (x) { return x.zone !== "ctx" && x.t === L.chat.solution; })) add("ans", "جوابِ گفته‌شده", L.chat.solution, "role");
    /* دورِ ۲۷ (R2، C47): رکوردی که تکه‌ای از یک پیامِ خودش است زمان و شناسهٔ همان پیام را دارد (نخستین پیامِ هم‌متن) — ترتیبِ نوشتن، نه ترتیبِ رکوردها؛
       رکوردِ فرم (طرح، گام، حدس، فهم) زمانِ ثبتِ خودش را دارد (D27-24 s37: «کل بر ۴ بخش‌پذیر» ِ فرم پیش از «رقم اول ۴» نوشته شده بود) */
    var MS27 = out.filter(function (x) { return x.zone === "ctx" && x.mid; }).sort(function (a, b) { return String(a.at).localeCompare(String(b.at)); });
    var AT27 = { plan: L.plan && L.plan.at, plan2: L.plan && L.plan.at, "g.guess": g && g.at, "g.test": g && g.at, "u.one": u1 && u1.at, "u.c": u1 && u1.at };
    (L.steps || []).forEach(function (st) { AT27["step:" + st.id] = st.at; AT27["pred:" + st.id] = st.at; AT27["out:" + st.id] = (st.out && st.out.at) || st.at; });
    if (u1) (u1.dl || []).forEach(function (x, i) { AT27["dl:" + (x.id || i)] = x.at || u1.at; });
    out.forEach(function (x) { if (x.mid || nz(x.t).length < 4) return; var h = MS27.filter(function (y) { return nz(y.t).indexOf(nz(x.t)) >= 0; })[0]; if (h) { x.at = h.at; x.hmid = h.mid; } else if (AT27[x.k]) x.at = String(AT27[x.k]); });
    return out.filter(function (x) { return x.zone !== "ctx" || !out.some(function (y) { return y.zone !== "ctx" && nz(y.t) === nz(x.t); }); });
  }
  function occs24(t) { if (!NUMW_RE24) NUMW_RE24 = new RegExp("(^|[^آ-ی])(" + Object.keys(NUMW_V).filter(function (w) { return NUMW_V[w] >= 2 && NUMW_V[w] <= 12 && w !== "نه"; }).join("|") + ")(?=[\\s‌]|$)", "g");
    var O = numOccs(t).map(function (o) { return { v: o.v, u: o.u, s: o.s, e: o.e, raw: String(t).slice(o.s, o.e) }; }), m, T = String(t), re = new RegExp(NUMW_RE24.source, "g");
    while ((m = re.exec(T))) { var s0 = m.index + m[1].length; if (!O.some(function (o) { return o.s <= s0 && s0 < o.e; })) O.push({ v: NUMW_V[m[2]], u: "", s: s0, e: s0 + m[2].length, raw: m[2], word: true }); }
    return mag30(T, O.sort(function (a, b) { return a.s - b.s; })); }
  /* ==== دورِ ۳۰ (correction، F8 — «یک خوانندهٔ اصلاح»؛ A30-7، B29·D14، B30·D7، B30·D8، B30·D9، C30-9، C30-16، D30-7) ====
     ریشه: خوانندهٔ عددِ موتورِ کهنگی رقم به رقم می‌خواند — «۲ میلیون و ۴۰۰» دو عدد بود (۲ و ۴۰۰)، پس «۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰» به «۴۰۰ ⇒ ۷۰۰» تبدیل می‌شد:
     هر «۴۰۰/۲۰۰» ِ دیگری هم‌رقم بود (B29·D14 «۵۰۰ به‌جای ۲۰۰» برای سطرِ نقاش) و عبارت‌هایی که آن مبلغ در آن‌ها بود («۲ میلیون و ۴۰۰ ÷ ۲۵ = ۹۶ هزار») هیچ عملوندی
     از داده نداشتند (عملوندِ مرکب در runs25 بی‌نشانی بود). حالا مبلغِ مرکب یک کمیت است: یک رخداد با مقدار به یکای بزرگیِ نخستش (۲٫۴ میلیون)، mag30 = آن بزرگی، و جای کاملش؛
     جزءِ دومِ بی‌بزرگی به بزرگیِ پایین‌تر خوانده می‌شود («۲ میلیون و ۴۰۰» = ۲٬۴۰۰٬۰۰۰ — خوانشِ دیگر alt30 می‌ماند و runs25 هر کدام را که حاصلِ نوشتهٔ خودش را درست کند
     برمی‌گزیند، C63). عددِ تنها با بزرگی («۸ میلیون») همان رخداد است با mag30 (برای نمایش به مقیاسِ خودش). فقط موتورِ کهنگی/اصلاح این را می‌خواند (numOccs دست نمی‌خورد). */
  function mag30(T, O) {
    var DG = "0-9۰-۹٠-٩", drop = [];
    O.forEach(function (o) { if (o.word || drop.indexOf(o) >= 0) return; var mg = MAGLX27.exec(T.slice(o.e)); if (!mg) return; var M = magV27(mg[1]); o.mag30 = M;
      var e1 = o.e + mg[0].length, m2 = new RegExp("^[\\s‌]+و[\\s‌]+([" + DG + "]+(?:[.٫][" + DG + "]+)?)(?![" + DG + "])").exec(T.slice(e1)); if (!m2) return;
      var v2 = parseFloat(nz(m2[1]).replace("٫", ".")), e2 = e1 + m2[0].length, mg2 = MAGLX27.exec(T.slice(e2)), M2 = mg2 ? magV27(mg2[1]) : 0;
      if (M2 && M2 >= M) return; if (!M2 && !(v2 < 1000)) return; var abs2 = M2 ? v2 * M2 : v2 * M / 1000; if (!(abs2 < M)) return;
      var in2 = O.filter(function (q) { return q !== o && q.s >= o.e && q.s < (M2 ? e2 + mg2[0].length : e2); }); in2.forEach(function (q) { drop.push(q); });
      o.alt30 = M2 || M < 1e6 ? null : +(o.v + v2 / M).toPrecision(12); o.v = +(o.v + abs2 / M).toPrecision(12); o.e = M2 ? e2 + mg2[0].length : e2; o.raw = T.slice(o.s, o.e); o.cmp30 = true; o.u = (unitAt(T, o.e) || {}).u || o.u || ""; });
    return drop.length ? O.filter(function (o) { return drop.indexOf(o) < 0; }) : O; }
  A.liveOccs30 = function (t) { return occs24(t).map(function (o) { return { v: o.v, s: o.s, e: o.e, raw: o.raw, mag: o.mag30 || 0, cmp: !!o.cmp30 }; }); };
  /* جفتِ اصلاح با همان خواننده: مبلغِ مرکب یک عدد است («۲ میلیون و ۴۰۰» ⇐ «۲ میلیون و ۷۰۰» ⇒ ۲٫۴ ⇒ ۲٫۷ میلیون)؛ بی مبلغِ مرکب همان numPair ِ پیشین */
  function numPair30(o, n) {
    var A0 = occs24(o).filter(function (x) { return !x.word; }), B0 = occs24(n).filter(function (x) { return !x.word; });
    if (!A0.some(function (x) { return x.cmp30; }) && !B0.some(function (x) { return x.cmp30; })) return numPair(o, n);
    var M = function (x) { return x.mag30 || 1; }, same = function (x, y) { return veq(x.v * M(x), y.v * M(y)); };
    var pk = function (x) { return { v: x.v, u: x.u || "", s: x.s, e: x.e, fa: /[۰-۹٠-٩]/.test(x.raw), sep: "", word: false, mag30: x.mag30 || 0, cmp30: !!x.cmp30 }; };
    var conv = function (x, y) { var b = pk(y); if (M(x) !== M(y)) b.v = +(y.v * M(y) / M(x)).toPrecision(12); return b; };   // مقدارِ تازه به بزرگیِ مقدارِ پیشین
    if (A0.length === 1 && B0.length === 1) return same(A0[0], B0[0]) ? null : { a: pk(A0[0]), b: conv(A0[0], B0[0]), nums: [] };
    if (A0.length === B0.length) { var d = A0.map(function (x, i) { return same(x, B0[i]) ? -1 : i; }).filter(function (i) { return i >= 0; });
      if (d.length === 1) return { a: pk(A0[d[0]]), b: conv(A0[d[0]], B0[d[0]]), nums: A0.filter(function (x, i) { return i !== d[0]; }).map(function (x) { return x.v; }) }; }
    return null; }
  A.liveNumPair30 = function (o, n) { var p = numPair30(o, n); return p ? { a: p.a.v, b: p.b.v, mag: p.a.mag30 || 0 } : null; };
  function staleScan24(pid, D) {
    if (!D) return []; var pairs = [];
    numParts0(D).forEach(function (p) { var pr = numPair(p.o, p.n); if (pr) { pairs.push({ a: pr.a.v, b: pr.b.v * (pr.a.u && pr.b.u ? ufac(pr.b.u) / ufac(pr.a.u) : 1), u: pr.a.u || pr.b.u || "" }); return; }
      var A0 = multVals(p.o0 || p.o), B0 = multVals(p.n); if (A0 && B0 && A0.length === B0.length) A0.forEach(function (a, i) { pairs.push({ a: a, b: B0[i], u: "" }); }); });
    pairs = pairs.filter(function (q) { return !veq(q.a, q.b); }); if (!pairs.length) return [];
    var R0 = staleRecs(pid), occ = []; R0.forEach(function (rc, i) { occs24(rc.t).forEach(function (o) { o.ri = i; o.pos = i * 1e6 + o.s; occ.push(o); }); });
    var oldV = function (v) { return pairs.filter(function (q) { return veq(q.a, v); })[0]; };
    /* جای مقدار: پیشین — یا تازه، وقتی رکورد همان دم با اصلاح عوض شد («۱۵ تا مداد … ۴ تا رسید») */
    var firstOld = occ.filter(function (o) { return !!oldV(o.v) || pairs.some(function (q) { return veq(q.b, o.v); }); }).reduce(function (m0, o) { return Math.min(m0, o.pos); }, Infinity); if (firstOld === Infinity) return [];
    var der = [];   // {v, re (null|number), pos}
    var OPS = [function (x, y) { return x + y; }, function (x, y) { return x - y; }, function (x, y) { return y - x; }, function (x, y) { return x * y; }, function (x, y) { return y ? x / y : NaN; }, function (x, y) { return x ? y / x : NaN; }, function (x, y) { return Number.isInteger(y) && y > 1 && y < 5 ? Math.pow(x, y) : NaN; }];
    occ.forEach(function (c) {
      if (c.pos <= firstOld || oldV(c.v) || pairs.some(function (q) { return veq(q.b, c.v); })) return;
      if (c.u && ufam(c.u) !== ufam(pairs[0].u)) return;
      var dO = pairs.map(function (q) { return { v: q.a, re: q.b }; }).concat(der.filter(function (d) { return d.pos < c.pos; })), K = occ.filter(function (o) { return o.pos < c.pos && !oldV(o.v) && (o.ri === 0 || o.ri === c.ri); }).map(function (o) { var d0 = der.filter(function (d) { return d.pos === o.pos; })[0]; return d0 || { v: o.v, re: o.v }; });
      var res = []; dO.forEach(function (x, i) { dO.concat(K).forEach(function (y, j) { if (j === i && j < dO.length) return; OPS.forEach(function (f) { var v = f(x.v, y.v); if (isFinite(v) && veq(v, c.v)) { var nv = f(x.re, y.re); res.push(isFinite(nv) ? +(+nv).toPrecision(10) : null); } }); }); });
      /* عددی که دست‌کم یک راهِ حسابش با مقدارِ درست همان می‌ماند (۱۰÷۱۰=۱ ⇒ ۸÷۸=۱) از اصلاح اثر نمی‌گیرد — کهنه نیست */
      if (!res.length || res.some(function (z) { return z != null && veq(z, c.v); })) return; var re = res.every(function (z) { return z != null && veq(z, res[0]); }) ? res[0] : null;
      der.push({ v: c.v, re: re, pos: c.pos, ri: c.ri, raw: c.raw, s: c.s, e: c.e });
    });
    return der.map(function (d) { var rc = R0[d.ri]; return { k: rc.k, lab: rc.lab, raw: d.raw, v: d.v, re: d.re, ctx: clip(rc.t.slice(Math.max(0, d.s - 24), d.e + 24), 70) }; });
  }
  /* ==== دورِ ۲۵ (P4 «STALE-NUMBER MECHANISM»، DECISIONS_R25 + روشن‌سازیِ C11؛ A25-9، C25-4، C25-8، D25-18، D25-19، B25·D10) ====
     ریشه: سنجهٔ دورِ ۲۴ «هر عددی که با یک عمل از مقدارِ پیشین و **هر** عددِ پیش‌تر به دست بیاید» هم‌زمانیِ حسابی را «حساب‌شده» می‌خواند (۸ = ۱۶ ÷ ۲ برای هدفِ ۸ کیلو، ۱۳ = ۹ + ۴ برای
     دادهٔ خام، ۱۰٪ = ۲۰ − ۱۰) و با همان هم‌زمانی «مقدارِ تازه» می‌ساخت. قاعدهٔ تازه — عددی «حساب‌شده از مقدارِ اصلاح‌شده» است که **خودِ متن آن را حاصل نشان بدهد** و **رابطه‌اش شناخته شود**:
       ۱) جایگاهِ حاصل: پس از «= ≈ ⇒ ≤»، «یعنی/میشه/پس/جمعاً/سهم/هر نفر/ماهی…»، با «رسید/شد/ماند» پس از آن، در پرانتزِ توضیح، یا رکوردی که خودش نتیجه است (نتیجهٔ گام، جواب، نتیجهٔ گفت‌وگو).
          عددِ دادهٔ صورت/فرمِ فهم که چنین نشانی ندارد «داده» است (هدف، اندازهٔ سنجیده، درصدِ داده، کران) و هرگز کهنه نمی‌شود؛ بازگفتِ همان داده هم.
       ۲) هرگز نامزد: شمارهٔ فهرست («۲.»)، برچسب («گامِ ۳»، «n=۴»، «صفحهٔ ۳»)، سال؛ ساعت و روزِ ماه فقط در تفاضلِ هم‌جنس (۹ − ۷ ساعت، ۲۲ام − ۱۵ام).
       ۳) عملوندِ یک عبارتِ نوشته («۵×۱۵»، «(a − 10)²»، «۱/۴») حاصل نیست — مگر بازگفتِ عددی که کهنگی‌اش ثابت شده.
       ۴) رابطه، به ترتیبِ شاهد: (الف) عبارتِ نوشته‌ای که مقدارش همان عدد است («۵ × ۲.۵ = ۱۲.۵»، «۲۰ لیتر با ۱۰٪ یعنی ۲»، «۱۰×۱۰» در رکوردِ دیگر)؛ (ب) واژهٔ خودِ جمله («محیط»، «مساحت»، «جفت»)؛
          (ج) یک عمل با عددی از همان جمله یا جمله‌ای که مقدارِ کهنه در آن است؛ (د) یک عمل با عددی پیش‌تر در همان مسئله. بالاترین ردهٔ دارای رابطه داوری می‌کند.
       ۵) بُعد: جمع و تفریق فقط هم‌واحد؛ نسبتِ دو هم‌واحد عددِ همان واحد نمی‌دهد؛ حاصلِ واحددار از مقدارِ واحدِ دیگر بی عملوندِ واحددار نمی‌آید؛ درصد = ÷۱۰۰.
       ۶) C11: «مقدارِ تازه» فقط وقتی همهٔ رابطه‌های همان رده یک عدد بدهند (حسابِ خودِ صفحه)؛ وگرنه صفحه می‌پرسد «این عدد از آن حساب شده بود؟» و عددی پیشنهاد نمی‌کند.
          رابطه‌ای که با مقدارِ درست همان عدد را بدهد یعنی عدد از اصلاح اثر نمی‌گیرد.
     واحدِ مقدارِ پیشینِ بی‌واحد («۱.۶» ⇐ «۱۵۰ سانت») از رکوردی که همان مقدار را با واحد دارد خوانده می‌شود؛ اگر پیدا نشود هیچ عددِ تازه‌ای ساخته نمی‌شود.
     قاعدهٔ پیشین: A.LIVE_R24_QUARANTINE_P4.staleScan (docs/overhaul/REMOVAL_CANDIDATES.md). */
  var D25 = "0-9۰-۹٠-٩";
  var MONTH25 = /^[\s‌]*(?:فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند|ژانویه|فوریه|مارس|آوریل|ژوئن|ژوئیه|جولای|اوت|آگوست|سپتامبر|اکتبر|نوامبر|دسامبر)(?![آ-یء])/;
  var LABEL25 = /(?:گام|مرحله|قدم|شماره|ردیف|بند|سؤال|سوال|پرسش|جلسه|تمرین|فصل|بخش|صفحه|مسئله|حالت|شکل|جدول)[ِٔهی‌]{0,3}[\s‌]*$|(?:^|[^a-zA-Z])(?<![0-9۰-۹٠-٩][\s‌]*)[nkijm]\s*=\s*$/;   // دورِ ۲۶ (Q2): «0.12 m = 24» — حرفِ پس از عدد یکاست، نه برچسب
  var PREMARK25 = /[=≈≃≅⇒→⟹≤≥<>]|(?:^|[\s‌(،,:؛«])(?:یعنی|می‌?شه|میشه|می‌?شود|میشود|می‌?شد|پس(?![\s‌]*از(?![آ-ی]))|جمعاً|جمعا|مجموعاً|مجموعا|مجموع(?:ِ|ش)?|روی[\s‌]*هم|در[\s‌]*کل|در[\s‌]*مجموع|کلاً|حاصل(?:ش|ِ)?|جواب(?:ش|ِ)?|برابر(?:ِ|[\s‌]*با)?|مساوی(?:ِ|[\s‌]*با)?|سهم(?:ِ|ش)?|نفری|هر[\s‌]*(?:نفر|کدام|کدوم|کس|کی|یک|بچه|کدومشون|کدامشان)|ماهی|هفته‌ای|روزی|سالی|ساعتی|محیط(?:ِ|ش)?|مساحت(?:ِ|ش)?|حجم(?:ِ|ش)?)(?=[\s‌:،,(]|$)/g;
  var POSTMARK25 = /^[\s‌]*(?:[^\s‌.،,؛;!؟?()«»]+[\s‌]+){0,3}?(?:رسید|می‌?رسه|می‌?رسد|شد|می‌?شه|میشه|می‌?شود|درمیاد|در[\s‌]*می‌?آید|درآمد|دراومد|درومد|موند|ماند|می‌?مونه|می‌?ماند)(?=[\s‌.،,؛;!؟?)»]|$)/;
  var OPCH25 = "×*·⋅∙÷\\/+−–\\-^";
  var OPW25 = "ضرب[\\s‌]*در|ضربدر|تقسیم[\\s‌]*بر|به[\\s‌]*علاوه[ٔی]?|بعلاوه[ٔی]?|منهای|به[\\s‌]*توان[ِ]?";
  /* دورِ ۲۶ (Q2): نامِ یکا یا شمرده‌شده میانِ عدد و عملگر بخشی از همان عملوند است («۱۲۰ وات ÷ ۱۲ ولت»، «۱۱ میلیارد تقسیم بر ۴ نفر») — واژهٔ ربط یا فعل نه */
  var WORDOP26 = /^([\s‌]*(?:[آ-یءًٌٍَُِّْٔ‌]+[\s‌]+){1,2})(?=[×*·⋅∙÷+]|[\/−–\-][\s‌]*[0-9۰-۹٠-٩]|ضرب[\s‌]*در(?![آ-ی])|ضربدر(?![آ-ی])|تقسیم[\s‌]*بر(?![آ-ی])|به[\s‌]*علاوه|بعلاوه|منهای(?![آ-ی]))/;
  var WORDLK26 = /^([\s‌]*(?:[آ-یءًٌٍَُِّْٔ‌]+[\s‌]*){1,2}?)(?=[\s‌]*[،,:]?[\s‌]*(?:[=≈≃≅⇒→⟹]|(?:یعنی|می‌?شه|میشه|می‌?شود|میشود)(?![آ-ی])))/;
  var NOSKIP26 = /^(?:و|یا|که|پس|یعنی|می‌?شه|میشه|می‌?شود|میشود|است|هست|بود|شد|از|تا|با|در|را|رو|به|هم|ولی|اما|اگر|اگه|چون|برای|این|آن|اون|هر|بر|ضرب|تقسیم|منهای|بعلاوه)$/;
  /* دورِ ۲۶ (Q2، U7 s19 «پس ۳٫۵ کیلو کم کردم»، بانکِ R26 #62 «ترازو ۰٫۵ کیلو کمتر نشون داد»): عددی که خودش «سنجیده/دیده/انجام‌شده» گزارش کرده حاصلِ حساب نیست — فقط با عبارتِ نوشتهٔ خودش کهنه می‌شود */
  var MEAS26 = /(?:ترازو|خط‌?کش|کرنومتر|متر[\s‌]*کردم|اندازه[\s‌]*(?:گرفتم|گرفتیم|گیری[\s‌]*کردم|زدم)|وزن[\s‌]*(?:کردم|کشیدم)|شمردم|شماردم|نشون[\s‌]*(?:داد|میده|می‌ده)|نشان[\s‌]*(?:داد|می‌دهد)|کم[\s‌]*(?:کردم|شدم|کرده‌ام)|اضافه[\s‌]*(?:کردم|شدم)|طول[\s‌]*کشید)(?![آ-ی])/;
  var RIGHT_OP25 = new RegExp("^[\\s‌]*(?:[" + OPCH25 + "²³]|(?:" + OPW25 + ")(?![آ-ی])|در[\\s‌]*[" + D25 + "]|\\((?=[\\s‌]*[" + D25 + "a-zA-Zα-ωπ√(−-]))");
  var LEFT_FN25 = /(?:sqrt|√|[a-zA-Zα-ωπ])[\s‌]*\([\s‌]*$|[\/÷×*·^][\s‌]*\(?[\s‌]*$/;
  var PHYS25 = { len: 1, area: 1, vol: 1, mass: 1, time: 1, days: 1, money: 1, deg: 1, cup: 1, lb: 1 };
  function sents25(T) { var out = [], re = /[.!؟?؛;\n]+(?=[\s‌]|$)|\n/g, m, s = 0; T = String(T); while ((m = re.exec(T))) { if (/[.]/.test(m[0]) && new RegExp("[" + D25 + "]$").test(T.slice(0, m.index)) && new RegExp("^[.][" + D25 + "]").test(T.slice(m.index))) continue; out.push([s, m.index + m[0].length]); s = m.index + m[0].length; } out.push([s, T.length]); return out; }
  /* عددهای یک متن با نقشِ هر کدام */
  function ann25(T) {
    T = String(T == null ? "" : T); var O = occs24(T), SN = sents25(T);
    O.forEach(function (o, i) {
      var ua = o.word ? null : unitAt(T, o.e), ue = o.e + (o.u && ua ? ua.len : 0), aft = T.slice(ue), aft0 = T.slice(o.e), pv = O[i - 1], bef = T.slice(0, o.s), gap = T.slice(pv ? pv.ue : 0, o.s);
      var pc = /^[\s‌]*(?:٪|%|درصد)/.exec(aft0); o.pct = !!pc || /(?:^|[\s‌،,(])صدی[\s‌]*$/.test(bef); if (pc) ue = o.e + pc[0].length; o.ue = ue; aft = T.slice(ue);   // دورِ ۲۶ (Q2، بانکِ R26 #44): «صدی ۸» = ۸٪
      o.sent = SN.findIndex(function (z) { return o.s >= z[0] && o.s < z[1]; }); var ss = SN[o.sent] ? SN[o.sent][0] : 0, sb = T.slice(ss, o.s);
      var sgap = pv && pv.ue > ss ? gap : sb;
      /* ۲) هرگز نامزد */
      var idx = /^[\s‌]*$/.test(sb.replace(/^[\s‌«(\-–•*]+/, "")) && /^[.)\-–:]?[\s‌]+(?![\s‌]*[0-9۰-۹٠-٩])/.test(aft0) && /^[.)\-–]/.test(aft0) && !o.word;
      var idx2 = !o.word && Number.isInteger(o.v) && /(?:^|[\s‌.،؛:])$/.test(bef) && /^[.)][\s‌]+[^\s‌0-9۰-۹٠-٩]/.test(aft0) && O.some(function (q) { return q !== o && !q.word && Number.isInteger(q.v) && Math.abs(q.v - o.v) === 1 && /^[.)][\s‌]+[^\s‌0-9۰-۹٠-٩]/.test(T.slice(q.e)); });
      var lab = LABEL25.test(bef) && !RIGHT_OP25.test(aft), yr = /سال[ِ‌]?[\s‌]*$/.test(bef) || (!o.word && !o.u && Number.isInteger(o.v) && o.v >= 1300 && o.v <= 2100 && /^[\s‌]*[\/\-][0-9۰-۹٠-٩]{1,2}[\/\-]/.test(aft0));
      var ord = /^(?:م|ام|اُم|مین|‌ام|‌م)(?![آ-یء])/.test(aft0);
      o.struct = !!(idx || idx2 || lab || yr || (!o.word && /[آ-یء]$/.test(bef)));   // دورِ ۲۶ (Q2، s36 «ن۱ + ن۲ = نک»): رقمِ چسبیده به حرف زیرنویس/برچسب است
      o.kind = (/ساعت[ِ‌]?[\s‌]*$/.test(bef) && o.u !== "hr" && o.u !== "min") || /^[\s‌]*(?::[0-9۰-۹٠-٩]{2}|(?:و[\s‌]*نیم[\s‌]*)?(?:صبح|ظهر|عصر|شب|بامداد|بعد[\s‌]*از[\s‌]*ظهر|بعدازظهر)(?![آ-یء]))/.test(aft0) ? "clock" : (o.u === "dom" || MONTH25.test(aft0) || ord) ? "dom" : "";
      /* ۳) عملوند */
      o.opnd = RIGHT_OP25.test(aft) || (pv ? new RegExp("^[\\s‌]*(?:[" + OPCH25 + "]|(?:" + OPW25 + ")|در)[\\s‌]*\\(?[\\s‌]*$").test(gap) && !(/^[\s‌]*در[\s‌]*$/.test(gap) && pv.struct) : false) || LEFT_FN25.test(bef) || new RegExp("[a-zA-Zα-ωπ)²³][\\s‌]*[" + OPCH25 + "][\\s‌]*\\(?[\\s‌]*$").test(bef);
      /* دورِ ۲۶ (Q2، D25-19 s36 «۰٫۱ح = ۱ ⇒ ح = ۱۰»): ضریبِ یک نماد («۰٫۱ح»، «3x») عملوندِ عبارتِ نمادین است، نه حاصل */
      o.coef = !o.word && !ua && /^[a-zA-Zα-ωπآ-یء](?![a-zA-Zα-ωπآ-یء‌])/.test(aft0) && !/^[مهی]/.test(aft0); if (o.coef) o.opnd = true;
      /* ۱) جایگاهِ حاصل */
      var mk = false, g2 = sgap.slice(-70), m, last = -1; PREMARK25.lastIndex = 0; while ((m = PREMARK25.exec(g2))) { last = m.index + m[0].length; if (m[0].length === 0) PREMARK25.lastIndex++; }
      if (last >= 0) { var rest = g2.slice(last); mk = !/[.؛;\n!؟?]/.test(rest) && (rest.match(/[^\s‌،,:()«»]+/g) || []).length <= 3;
        /* عددِ واژه‌ای پس از نامِ یک کمیت شمار است («مجموعِ چهار ضلع ۴۰ است») نه حاصل — فقط با نشانِ صریح */
        if (mk && o.word && !/[=≈≃≅⇒→⟹]|یعنی|می‌?شه|میشه|می‌?شود|میشود|پس/.test(g2.slice(0, last).slice(-12))) mk = false; }
      if (!mk && /\([\s‌]*$/.test(gap)) { mk = true; o.par = true; }                        // پرانتزِ توضیح
      if (!mk && pv && pv.par && pv.sent === o.sent && /^[\s‌]*(?:و|،|,)[\s‌]*$/.test(gap)) { mk = true; o.par = true; }   // «(۵۰ و ۴۸)»
      if (!mk) { var nx = O[i + 1], a2 = T.slice(ue, nx ? nx.s : (SN[o.sent] ? SN[o.sent][1] : T.length)), a2c = a2.split(/[.،,؛;!؟?\n]/)[0] || ""; mk = POSTMARK25.test(a2c);
        /* دورِ ۲۶ (Q2، pwB1 «با بازده ۵۰٪ میشه ۴۹۰ وات»، «با ۴ مترِ روی بام میشه ۱۲»): «X … میشه Y» — حاصل Y است، نه X */
        if (mk && nx && a2c === a2 && /(?:می‌?شه|میشه|می‌?شود|میشود|می‌?رسه|می‌?رسد|درمیاد|در[\s‌]*می‌?آید)[\s‌]*(?:حدود(?:ِ|اً)?[\s‌]*|تقریباً[\s‌]*|تقریبا[\s‌]*)?$/.test(a2)) mk = false; }
      var z0 = SN[o.sent] ? SN[o.sent][0] : 0, z1 = SN[o.sent] ? SN[o.sent][1] : T.length, cs0 = z0, ce0 = z1; for (var q0 = o.s - 1; q0 >= z0; q0--) if (/[،,؛;:]/.test(T.charAt(q0))) { cs0 = q0 + 1; break; } for (var q1 = o.e; q1 < z1; q1++) if (/[،,؛;:]/.test(T.charAt(q1))) { ce0 = q1; break; }
      o.meas = MEAS26.test(T.slice(cs0, ce0));
      o.mark = mk; o.raw = o.raw || T.slice(o.s, o.e); o.cls = ""; if (!o.u && !o.pct && !o.kind) { var cw = /^[\s‌]*([آ-یء]{2,})/.exec(T.slice(o.e)); if (cw) { var w0 = canTok(nz(cw[1]).replace(/ی$/, "")); if (!CLSSTOP25.test(w0) && !CLSSTOP25.test(cw[1])) o.cls = w0; } }
    });
    return O;
  }
  /* عبارت‌های نوشتهٔ یک متن (عدد، + − × ÷ ^ ² sqrt، پرانتز، «در»، «تقسیم بر»، «با ۱۰٪»، «۱۰٪ از») با مقدار و حاصلِ نوشته‌اش */
  /* دورِ ۲۷ب (leftovers؛ بانکِ R27 #71، C63): بزرگیِ عدد («هزار/میلیون/میلیارد») در عبارتِ نوشته بخشی از عملوند است و «N میلیون و M هزار» یک عدد — همان قاعدهٔ
     خوانندهٔ حسابِ صفحه (a46 tokens: جزءِ دوم کوچک‌تر از یک واحدِ مقیاسِ جزءِ اول). «N میلیون و M» با M ِ بی‌بزرگی دو خوانش دارد (M یا M هزار)؛ C63: اگر دقیقاً یکی
     حاصلِ نوشتهٔ او را درست کند همان، وگرنه عبارت حاصلی نمی‌گیرد (صفحه حدس نمی‌زند). بی هیچ بزرگی در عملوندها، رفتارِ پیشین دست نمی‌خورد. */
  var MAGLX27 = /^[\s\u200c]*(هزار|میلیون|میلیارد|میلیار)(?:ه|ی|ـه)?(?![\u0621-\u06cc])/;
  function magV27(w) { return w === "هزار" ? 1e3 : w === "میلیون" ? 1e6 : 1e9; }
  function mag2nd27(T, e, sc) {
    var m = new RegExp("^[\\s\u200c]+و[\\s\u200c]+([" + D25 + "]+)(?![.٫" + D25 + "])").exec(T.slice(e)); if (!m) return null;
    var v2 = parseFloat(nz(m[1])), e2 = e + m[0].length, mg = MAGLX27.exec(T.slice(e2)), s2 = mg ? magV27(mg[1]) : 1;
    if (!(v2 * s2 < sc)) return null; if (mg) return { alts: [v2 * s2], e: e2 + mg[0].length };
    return { alts: sc >= 1e6 && v2 < 1000 ? [v2, v2 * 1e3] : [v2], e: e2 };
  }
  A.liveMag2nd27 = mag2nd27;
  function runs25(T, O) {
    T = String(T); var runs = [], used = -1, NUM = new RegExp("^[" + D25 + "]+(?:[.٫][" + D25 + "]+)?"), ws = /^[\s‌]+/;
    var lex = function (p0) { var tk = [], p = p0, m;
      for (;;) { if ((m = ws.exec(T.slice(p)))) p += m[0].length; var c = T.charAt(p), R = T.slice(p), pt = tk[tk.length - 1];
        if ((m = NUM.exec(R))) { if (pt && (pt.t === "n" || pt.t === ")")) break; var oc = O.filter(function (o) { return o.s === p && !o.word; })[0], e = p + m[0].length, t = { t: "n", v: parseFloat(nz(m[0]).replace("٫", ".")), o: oc || null, s: p, e: e };
          var at = /^[a-zA-Zα-ωπآ-یء]+/.exec(T.slice(e)); if (at && !unitAt(T, e) && (/^[a-zA-Zα-ωπ]/.test(at[0]) || (at[0].length === 1 && "همی".indexOf(at[0]) < 0))) t.bad = true;
          var ua = unitAt(T, e); if (ua) e += ua.len; var pc = /^[\s‌]*(?:٪|%|درصد)/.exec(T.slice(e)); if (pc) { t.pct = true; e += pc[0].length; }
          if (!ua && !t.pct && !t.bad) { var mg27 = MAGLX27.exec(T.slice(e)); if (mg27) { t.sc = magV27(mg27[1]); e += mg27[0].length; var cm27 = mag2nd27(T, e, t.sc); if (cm27) { t.alts = cm27.alts.map(function (x) { return t.v * t.sc + x; }); t.v = t.alts[0]; t.sc = 1; t.o = oc && oc.cmp30 ? oc : null; t.cmp = true; e = cm27.e; } } }
          t.e2 = e; tk.push(t); p = e; if (t.bad) break;
          var mw = WORDOP26.exec(T.slice(p)); if (mw && !mw[1].trim().split(/[\s‌]+/).some(function (w) { return NOSKIP26.test(nz(w).replace(/[ًٌٍَُِّْٔ]/g, "")); })) p += mw[1].length;
          continue; }
        if (/^(?:sqrt|√)/.test(R)) { m = /^(?:sqrt|√)/.exec(R); tk.push({ t: "f", s: p }); p += m[0].length; continue; }
        if (c === "(" || c === ")") { tk.push({ t: c, s: p }); p++; continue; }
        if (c === "²" || c === "³") { tk.push({ t: "p", v: c === "²" ? 2 : 3, s: p }); p++; continue; }
        if (/[×*·⋅∙]/.test(c)) { tk.push({ t: "*", s: p }); p++; continue; } if (/[÷\/]/.test(c)) { tk.push({ t: "/", s: p }); p++; continue; }
        if (c === "+") { tk.push({ t: "+", s: p }); p++; continue; } if (/[−–\-]/.test(c)) { tk.push({ t: "-", s: p }); p++; continue; } if (c === "^") { tk.push({ t: "^", s: p }); p++; continue; }
        if ((m = /^(?:ضرب[\s‌]*در|ضربدر)(?![آ-ی])/.exec(R))) { tk.push({ t: "*", s: p }); p += m[0].length; continue; }
        if ((m = /^تقسیم[\s‌]*بر(?![آ-ی])/.exec(R))) { tk.push({ t: "/", s: p }); p += m[0].length; continue; }
        if ((m = /^(?:به[\s‌]*علاوه[ٔی]?|بعلاوه[ٔی]?)(?![آ-ی])/.exec(R))) { tk.push({ t: "+", s: p }); p += m[0].length; continue; }
        if ((m = /^منهای(?![آ-ی])/.exec(R))) { tk.push({ t: "-", s: p }); p += m[0].length; continue; }
        if ((m = /^به[\s‌]*توان[ِ]?(?![آ-ی])/.exec(R))) { tk.push({ t: "^", s: p }); p += m[0].length; continue; }
        if (pt && pt.t === "n" && (m = new RegExp("^(?:در|[xX])(?=[\\s‌]*[" + D25 + "])").exec(R))) { tk.push({ t: "*", s: p }); p += m[0].length; continue; }
        if (pt && pt.t === "n" && !pt.pct && (m = new RegExp("^با(?=[\\s‌]*[" + D25 + "]+(?:[.٫][" + D25 + "]+)?[\\s‌]*(?:٪|%|درصد))").exec(R))) { tk.push({ t: "*", s: p }); p += m[0].length; continue; }
        if (pt && pt.t === "n" && pt.pct && (m = new RegExp("^(?:از|ِ)(?=[\\s‌]*[" + D25 + "])").exec(R))) { tk.push({ t: "*", s: p }); p += m[0].length; continue; }
        break; }
      return { tk: tk, end: p }; };
    /* تجزیه: بلندترین پیشوندِ کامل */
    var parse = function (tk) { var i = 0, ok = true, best = 0, nops = 0, bestOps = 0;
      var B = function () { var t = tk[i]; if (!t) { ok = false; return null; }
        if (t.t === "n") { i++; return { k: "n", t: t }; } if (t.t === "(") { i++; var e = E(); if (!ok || !tk[i] || tk[i].t !== ")") { ok = false; return null; } i++; return e; }
        if (t.t === "f") { i++; nops++; var b = B(); return ok ? { k: "f", a: b } : null; } if (t.t === "-") { i++; var b2 = B(); return ok ? { k: "neg", a: b2 } : null; } ok = false; return null; };
      var F = function () { var b = B(); if (!ok) return null; var t = tk[i]; if (t && t.t === "p") { i++; nops++; return { k: "^", a: b, b: { k: "c", v: t.v } }; } if (t && t.t === "^") { i++; nops++; var e = F(); return ok ? { k: "^", a: b, b: e } : null; } return b; };
      var Tm = function () { var a = F(); while (ok && tk[i]) { var t = tk[i]; if (t.t === "*" || t.t === "/") { var s0 = i, n0 = nops; i++; nops++; var b = F(); if (!ok) { ok = true; i = s0; nops = n0; break; } a = { k: t.t, a: a, b: b }; } else if (t.t === "(" || t.t === "f") { var s1 = i, n1 = nops; nops++; var b3 = F(); if (!ok) { ok = true; i = s1; nops = n1; break; } a = { k: "*", a: a, b: b3 }; } else break; } return a; };
      var E = function () { var a = Tm(); while (ok && tk[i] && (tk[i].t === "+" || tk[i].t === "-")) { var t = tk[i], s0 = i, n0 = nops; i++; nops++; var b = Tm(); if (!ok) { ok = true; i = s0; nops = n0; break; } a = { k: t.t, a: a, b: b }; } return a; };
      var tree = E(); if (!ok || !tree) return null; best = i; bestOps = nops; return bestOps > 0 ? { tree: tree, n: best } : null; };
    O.forEach(function (o) { if (o.word || o.s <= used) return;
      var st = o.s, b = T.slice(0, st), m; for (var g = 0; g < 4 && (m = /(?:sqrt|√)?[\s‌]*\([\s‌]*$|(?:sqrt|√)[\s‌]*$|[−\-][\s‌]*$/.exec(b)) && m[0]; g++) { if (/^[−\-]/.test(m[0]) && new RegExp("[" + D25 + "a-zA-Z)²³٪%][\\s‌]*$").test(b.slice(0, m.index))) break; st = m.index; b = T.slice(0, st); }
      var L = lex(st), P = parse(L.tk); if (!P) return; var tk = L.tk.slice(0, P.n), nx = L.tk[P.n], lastT = tk[tk.length - 1], end = lastT.t === "n" ? lastT.e2 : lastT.s + 1;
      if (tk.some(function (t) { return t.bad; })) return;
      /* دورِ ۲۷ (R2، C47؛ U34 s11 «صفحهٔ ۱۰×۱۰ (۱۰۰ خانه)»): «(» که فقط یک عدد را در بر دارد حاصلِ همان عبارت است («A×B (C)»)، نه ضربِ ناتمام — رابطهٔ نوشته‌شده است، نه حدسِ صفحه */
      var parRes27 = nx && nx.t === "(" && L.tk[P.n + 1] && L.tk[P.n + 1].t === "n" && (L.tk.length === P.n + 2 || (L.tk.length === P.n + 3 && L.tk[P.n + 2].t === ")"));
      if (nx && /^[*\/+\-^fp(]$/.test(nx.t) && !parRes27) return;                                                       // عبارتِ ناتمام/نمادین
      /* دورِ ۲۶ (Q2، U6 s17 «V = 200 m^2 × 0.12 m = 24 m^3»): یکای لاتینِ پس از آخرین عملوند (m، cm، kg، s، W …) یکاست، نه نماد */
      var lu26 = lastT.t === "n" ? /^[\s‌]*(?:mm|cm|km|m|kg|mg|g|ml|lit|l|min|hr|h|s|kwh|kw|w|kj|j|v|a|hz|pa)(?:\^?[23]|[²³])?(?=[\s‌]*(?:[=≈≃≅⇒→⟹،,.؛;)]|$))/i.exec(T.slice(end)) : null; if (lu26) end += lu26[0].length;
      if (new RegExp("^[\\s‌]*(?:[a-zA-Zα-ωπ]|[" + OPCH25 + "])").test(T.slice(end)) || /[a-zA-Zα-ωπ=][\s‌]*$/.test(T.slice(0, st)) && /[a-zA-Zα-ωπ][\s‌]*$/.test(T.slice(0, st)) || new RegExp("[" + OPCH25 + "][\\s‌]*$").test(T.slice(0, st))) return;
      var ops = tk.filter(function (t) { return t.t === "n" && t.o; }).map(function (t) { return t.o; });
      var ev = function (sub) { var f = function (n) { if (!n) return NaN; if (n.k === "n") { var v = sub && n.t.o ? sub(n.t.o) : n.t.v; if (v == null) return NaN; v = v * (sub && n.t.o && n.t.o.cmp30 ? n.t.o.mag30 : (n.t.sc || 1)); return n.t.pct ? v / 100 : v; } if (n.k === "c") return n.v; if (n.k === "f") return Math.sqrt(f(n.a)); if (n.k === "neg") return -f(n.a);
          var x = f(n.a), y = f(n.b); return n.k === "+" ? x + y : n.k === "-" ? x - y : n.k === "*" ? x * y : n.k === "/" ? (y ? x / y : NaN) : Math.pow(x, y); }; return f(P.tree) / rk27; };
      var rk27 = 1, magRun27 = tk.some(function (t) { return t.t === "n" && (t.sc > 1 || t.cmp); });
      var run = { addOnly: !tk.some(function (t) { return /^[*\/^pf]$/.test(t.t); }), s: st, e: end, ops: ops, ev: ev, val: ev(null), txt: T.slice(st, end).trim(), two: tk.length === 3 && tk[0].t === "n" && tk[2].t === "n" && tk[1].t === "*" ? [tk[0].o, tk[2].o] : null };
      if (!isFinite(run.val)) return; runs.push(run); used = end - 1; ops.forEach(function (q) { q.opnd = true; q.run = run; });
      /* حاصلِ نوشته: عبارت + «=/≈/⇒/یعنی/میشه/(» + عددِ بعدی */
      var c = O.filter(function (q) { return q.s >= end; })[0];
      var tw = c ? WORDLK26.exec(T.slice(end, c.s)) : null; if (tw && tw[1].trim() && !tw[1].trim().split(/[\s‌]+/).some(function (w) { return NOSKIP26.test(nz(w).replace(/[ًٌٍَُِّْٔ]/g, "")); })) end += tw[1].length;
      if (c && !c.word) { var lk = /^[\s‌]*(?:[=≈≃≅⇒→⟹]|=>|[،,:]?[\s‌]*(?:که[\s‌]+)?(?:یعنی|می‌?شه|میشه|می‌?شود|میشود|برابر(?:ِ|[\s‌]*با)?|مساوی(?:ِ|[\s‌]*با)?)|\()[\s‌]*(?:(?:حدود(?:ِ|اً)?|تقریباً|تقریبا|≈)[\s‌]*)?$/.exec(T.slice(end, c.s));
        /* دورِ ۲۷ب (#71، C63): عبارتِ دارای بزرگی با مقیاسِ حاصلِ خودش سنجیده می‌شود؛ خوانشِ «N میلیون و M» همانی است که حاصلِ او را درست کند (فقط یکی)؛ حاصلِ بی‌بزرگی که با
           هیچ خوانشی جور نیست حاصلِ این عبارت گرفته نمی‌شود (مقیاسش را صفحه حدس نمی‌زند) */
        if (lk && magRun27) { var cm0 = c.cmp30 ? [null, c.mag30 === 1e3 ? "هزار" : c.mag30 === 1e6 ? "میلیون" : "میلیارد"] : MAGLX27.exec(T.slice(c.e)); rk27 = cm0 ? magV27(cm0[1]) : 1; var apx0 = /≈|≃|حدود|تقریب/.test(lk[0]);
          var ct27 = tk.filter(function (t) { return t.cmp && t.alts && t.alts.length > 1; })[0];
          if (ct27) { var fit27 = ct27.alts.filter(function (a) { ct27.v = a; return eqR25(ev(null), c, apx0); }); ct27.v = fit27.length === 1 ? fit27[0] : ct27.alts[0]; if (fit27.length !== 1) lk = null; else if (ct27.o && ct27.o.cmp30) ct27.o.v = +(ct27.v / ct27.o.mag30).toPrecision(12); }
          else if (!cm0 && !eqR25(ev(null), c, apx0)) lk = null;
          run.val = ev(null); }
        if (lk && !RIGHT_OP25.test(T.slice(c.ue))) { run.res = c; run.approx = /≈|≃|حدود|تقریب/.test(lk[0]); c.rel = run; c.mark = true; c.opnd = false;
          /* دورِ ۲۶ (Q2، pwB1 «۱۰۲ ÷ ۶۰ میشه ۱ و خرده‌ای، یعنی ۱٫۷ ساعت»): بخشِ صحیحِ خارج‌قسمت و سپس مقدارِ دقیق‌تر — حاصلِ همان عبارت مقدارِ دوم است */
          var c2 = O.filter(function (q) { return q.s > c.s && !q.word; })[0];
          if (c2 && !c.pct && Number.isInteger(c.v) && !eqR25(run.val, c, run.approx) && veq(Math.floor(run.val + 1e-9), c.v) && /^[\s‌]*(?:و[\s‌]*(?:خرده‌?ای|خورده‌?ای|اندی)[\s‌]*)?[،,]?[\s‌]*(?:یعنی|=|≈|یا)[\s‌]*(?:(?:حدود(?:ِ|اً)?|تقریباً|تقریبا)[\s‌]*)?$/.test(T.slice(c.ue, c2.s)) && eqR25(run.val, c2, true)) {
            run.res = c2; run.approx = true; c2.rel = run; c2.mark = true; c2.opnd = false; c.rel = null; c.struct = true; } } }
      /* دورِ ۲۷ب: عبارتِ دارای بزرگی بی حاصلِ سازگار خوانده نمی‌شود — همان رفتارِ پیش از این دور (لِکسر پیش‌تر سرِ «میلیون» می‌ایستاد)؛ عددهای درونش هم عبارتِ تازه نمی‌سازند («۸۰۰ ÷ ۸» از میانِ «۲ میلیون و ۸۰۰ ÷ ۸») */
      if (magRun27 && !run.res) { runs.pop(); ops.forEach(function (q) { delete q.opnd; delete q.run; }); }
    });
    return runs;
  }
  function dec25(raw) { var m = /[.٫]([0-9۰-۹٠-٩]+)/.exec(String(raw || "")); return m ? m[1].length : 0; }
  /* C9 ِ همین دور: مقدارِ نوشته وقتی پذیرفته است که مقدارِ دقیق به همان شمارِ رقم‌های خودش گرد (یا بریده) شود */
  function eqR25(val, c, approx) { var cv = c.pct ? c.v / 100 : c.v; if (veq(val, cv)) return true; var d = dec25(c.raw) + (c.pct ? 2 : 0); if (!d && !approx) return false; var k = Math.pow(10, d); return veq(Math.round(val * k) / k, cv) || veq(Math.trunc(val * k + 1e-9) / k, cv); }
  function outV25(val, c, rounded) { var v = c.pct ? val * 100 : val; if (!isFinite(v)) return null; if (rounded) { var k = Math.pow(10, dec25(c.raw)); v = Math.round(v * k) / k; } return +(+v).toPrecision(10); }
  function famU25(o) { return o.pct ? "pct" : o.kind ? o.kind : ufam(o.u); }                                  // واحدِ شناخته (برای «همان کمیت»)
  function fam25(o) { return famU25(o) || o.qf || o.cls || ""; }                                              // جنس برای سنجشِ بُعد: واحد، وگرنه واژهٔ پس از عدد
  function ucompat25(a, b) { return !a || !b || a === b; }
  /* جفت‌های پیشین ⇐ تازه؛ واحدِ مقدارِ بی‌واحد از رکوردها */
  function pairs25(D, RC, clause) {
    var pairs = [];
    numParts0(D).forEach(function (p) { var pr = numPair30(p.o, p.n); if (pr) { var a = pr.a, b = pr.b, q = { a: a.v, b: b.v, u: a.u || b.u || "", mag30: a.mag30 || 0 };
        /* دورِ ۲۶ (Q2، pwC1 «باغ ۲ هکتاره» ⇐ «۲٫۵»): جفتِ بی‌یکا یکای خودِ عدد را در بندِ پیامِ او دارد («۲ هکتاره») — همان یکا برای هر دو سو */
        /* دورِ ۳۱: یکای هر داده نخست از منبعِ خودش (cl29) — بازحسابِ «همهٔ داده‌های جاری» بندِ آن داده را ندارد؛ نبود ⇒ همان بندِ پیشین */
        if (!a.u && !b.u && (p.cl29 || clause)) { var cu26 = p.cl29 ? numOccs(String(p.cl29)).filter(function (o) { return o.u && UFAC[o.u] && veq(o.v, a.v); }) : [];
          if (cu26.length !== 1 && clause) cu26 = numOccs(String(clause)).filter(function (o) { return o.u && UFAC[o.u] && veq(o.v, a.v); }); if (cu26.length === 1) q.u = cu26[0].u; }
        if (a.u && b.u) { q.b = b.v * ufac(b.u) / ufac(a.u); q.u = a.u; }
        else if (!a.u && b.u && UFAC[b.u] && ufac(b.u) !== 1 || (!a.u && b.u && UFAC[b.u] && RC.some(function (rc) { return rc.O.some(function (o) { return o.u && o.u !== b.u && ufam(o.u) === ufam(b.u) && veq(o.v, a.v); }); }))) {
          var hit = null; RC.forEach(function (rc) { rc.O.forEach(function (o) { if (!hit && o.u && ufam(o.u) === ufam(b.u) && veq(o.v, a.v)) hit = o; }); });
          if (hit) { q.b = b.v * ufac(b.u) / ufac(hit.u); q.u = hit.u; } else { q.nore = true; q.u = ""; } }
        /* دورِ ۳۳ (stale33، C33-15 pwC1 p36 «ساعتی ۱۲ متر مکعب» ⇐ «۹ متر مکعب در ساعته»: هستهٔ بریدهٔ جفت «۱۲ متر / ۹ متر» یکای «متر» گرفت و «۴۰ + ۱۲ = ۵۲ متر» ِ افتِ فشار همان داده شد):
           یکای داده همانی است که در جملهٔ منبعِ خودش کنارِ همان عدد نوشته شده — اگر آن‌جا یکای خانوادهٔ دیگری دارد، یکای هستهٔ بریده کنار می‌رود (وارسیِ رکورد، نه معنا). قرنطینه: Q31.S33_UNIT. */
        if (a.u && UFAC[a.u] && !(A.Q31 && A.Q31.S33_UNIT) && (p.cl29 || clause)) { var su33 = []; [p.cl29, clause].some(function (t) { if (!t) return false; var T33 = String(t), i33 = T33.indexOf(String(p.o0 || p.o)); if (i33 < 0) i33 = T33.indexOf(String(p.o)); if (i33 < 0) return false; su33 = numOccs(T33).filter(function (o) { return veq(o.v, a.v) && o.s >= i33 && o.s < i33 + String(p.o0 || p.o).length; }); return su33.length > 0; });   // همان جایی از جمله که هستهٔ جفت آمده — نه هر هم‌رقمِ آن جمله (بانکِ R28 #52 «۴ لیتری» کنارِ «۴ متر»)
          if (su33.length === 1 && su33[0].u && UFAC[su33[0].u] && ufam(su33[0].u) !== ufam(a.u)) { q.u = su33[0].u; q.b = b.u && ufam(b.u) === ufam(a.u) ? b.v : b.u && UFAC[b.u] ? b.v * ufac(b.u) / ufac(su33[0].u) : b.v; q.src33 = true; } }
        var an = annText25(p.o, a.v); if (an) { q.kind = an.kind; q.pct = an.pct; if (an.struct) q.skip = true; }
        if (p.at29) q.at29 = p.at29;   // دورِ ۲۹ (C89): جفتِ اصلاحِ پیشینِ هنوز جاری
        if (p.from35) q.from35 = p.from35;   // دورِ ۳۵ (C29-14): زمانِ نخستین گفتنِ همان دادهٔ دیگر
        if (p.src35) q.src35 = p.src35;   // دورِ ۳۵ (C32-7): پیامِ منبعِ نخستِ همان داده
        if (p.cl29) q.cl37 = String(p.cl29);   // engine37 E4: the datum's own clause in its source message
        if (p.since29) q.since29 = p.since29;   // دورِ ۲۹ (C142): مقدارِ میانیِ زنجیره — فقط در نوشته‌های پس از اصلاحِ پیشین
        if (p.cid31) q.cid31 = p.cid31; if (p.oth31) q.oth31 = true; if (p.h33) q.h33 = true;   // دورِ ۳۱: کدام داده (ریشهٔ زنجیرهٔ ثبت) — جفتِ جایگزینِ alt31 فقط از دادهٔ دیگر
        pairs.push(q); return; }
      var A0 = multVals(p.o0 || p.o), B0 = multVals(p.n); if (A0 && B0 && A0.length === B0.length) A0.forEach(function (a, i) { pairs.push({ a: a, b: B0[i], u: "", mult: true }); }); });
    return pairs.filter(function (q) { return !veq(q.a, q.b) && !q.skip; });
  }
  function annText25(t, v) { try { return ann25(t).filter(function (o) { return veq(o.v, v); })[0] || null; } catch (e) { return null; } }
  /* هستهٔ یکتا: RC = [{k, lab, t, zone: given|work|role|t1}] به ترتیب؛ خروجی = [{k, lab, raw, v, re (عدد|null), ask (bool), rel, ctx}] */
  /* دورِ ۲۶ (Q2): تبدیلِ واحدِ نوشتهٔ خودش («6131 ثانیه، حدودِ ۱۰۲ دقیقه»، «294300 ژول = ۲۹۴٫۳ کیلوژول») یک رابطهٔ شناخته است — خواندنش با «حسابِ صفحه» (a46 ST.arithChk، نه نسخهٔ محلی):
     فقط تبدیلی که صفحه درست می‌خواند؛ عددِ دوم همان کمیتِ عددِ اول است در واحدِ دیگر (k = مقدارِ دقیق ÷ عددِ اول). */
  function convs25(rc) { var ST0 = A.STORY; if (!ST0 || typeof ST0.arithChk !== "function" || !/[0-9۰-۹٠-٩]/.test(rc.t)) return; var CK = []; try { CK = ST0.arithChk(rc.t) || []; } catch (e) { return; }
    CK.forEach(function (c) { if (!c || !c.conv || !c.ok || c.pos == null || c.pe == null || !isFinite(c.val)) return; var In = rc.O.filter(function (o) { return !o.word && o.s >= c.pos && o.s < c.pe; }); if (In.length < 2) return;
      var x = In[0], y = In[In.length - 1], sv = parseFloat(c.said); if (!isFinite(sv) || !veq(sv, y.v) || !x.v || (y.rel && y.rel.res === y) || y.conv) return; y.conv = { x: x, y: y, k: c.val / x.v, rounded: !veq(c.val, y.v) }; y.mark = true; y.opnd = false; }); }
  function ctxW25(T, o, n) { var S0 = sents25(T), z = S0.filter(function (q) { return o.s >= q[0] && o.s < q[1]; })[0] || [0, String(T).length], cl = String(T).slice(z[0], z[1]), a = cl.slice(0, o.s - z[0]), b = cl.slice((o.ue != null ? o.ue : o.e) - z[0]);
    var f = function (t) { return ftoks(t).filter(function (w) { return w.length >= 2 && !/^[\d#]/.test(w) && !UCAN[w] && FUNC_W.indexOf(w) < 0 && !numOccs(w).length && !CLSSTOP25.test(w); }); };
    return f(a).slice(-(n || 4)).concat(f(b).slice(0, n || 4)); }
  /* دورِ ۲۹ (R2، C89): رده‌های (ج)/(د) ِ staleCore25 قرنطینه‌اند — on فقط برای بازبینیِ مالک (A.LIVE_R29_QUARANTINE_C89.on = true)، هرگز در راهِ صفحه */
  var Q29C89 = { on: false, shapes: ["a factor of her own written expression solved for (c.opnd / c.run)", "a remainder clause «N تا می‌مونه / کم میاد / اضافه میاد»"], why: "C89: رابطهٔ یک‌عملیِ حدسی (رده‌های ج/د) بازحسابِ دقیق در امتدادِ وابستگیِ ثبت‌شده نیست — ضربِ عدد در نسبتِ اصلاح است" };
  A.LIVE_R29_QUARANTINE_C89 = Q29C89;
  /* دورِ ۳۰ (correction، C143/C198): کمیتِ نام‌برده با شماره در جملهٔ اصلاح — «میزِ دوم»، «عرضِ اتاقِ دوم»، «گلدانِ دوم» ⇒ { stem: ریشهٔ نام، ord: شماره } */
  var ORD30 = "اول|اولی|دوم|دومی|سوم|سومی|چهارم|پنجم|ششم|هفتم|هشتم|نهم|دهم|آخر";
  function qual30Of(t) { var m = new RegExp("([آ-ی]{2,})(?:ِ|‌ی|ی)?[\\s‌]+(" + ORD30 + ")(?![آ-ی])").exec(String(t || "").replace(/«[^»]*»/g, " ")); if (!m) return null;
    var w = m[1].replace(/(?:ه|ی)$/, ""); if (w.length < 2 || /^(?:بار|دفعه|مرحله|گام|قدم|روز|هفته|ماه|سال|نوبت|سری|اصلاح|اشتباه)$/.test(w)) return null;
    var stem = w.length > 3 ? w.slice(0, w.length - 1) : w; stem = stem.replace(/[او]/g, "[اوآ]"); return { stem: stem, ord: m[2].replace(/ی$/, ""), word: m[1] }; }
  /* جمله‌ای که همان نام را دارد و شمارهٔ دیگری از آن نمی‌گوید */
  function qualHit30(st, Q) { var re = new RegExp("(?:^|[^آ-ی])" + Q.stem + "[آ-ی]{0,3}(?:ِ|‌ی)?(?:[\\s‌]+(" + ORD30 + "))?(?![آ-ی])", "g"), m, hit = false, other = false;
    while ((m = re.exec(String(st)))) { hit = true; if (m[1] && m[1].replace(/ی$/, "") !== Q.ord) other = true; else if (m[1]) return true; }
    return hit && !other; }
  A.liveQual30 = function (t, st) { var q = qual30Of(t); return st == null ? q : !!q && qualHit30(st, q); };
  function staleCore25(RC0, D, dbg, opt) {
    opt = opt || {};
    if (!D) return []; var RC = RC0.filter(function (rc) { return typeof rc.t === "string" && txt(rc.t); }).map(function (rc, i) { var O = ann25(rc.t); var R = runs25(rc.t, O); O.forEach(function (o) { o.ri = i; o.pos = i * 1e6 + o.s; o.zone = rc.zone || "work"; }); var x = { k: rc.k, lab: rc.lab, t: rc.t, zone: rc.zone || "work", O: O, R: R, at: rc.at || "", mid: rc.mid || "", hmid: rc.hmid || "", st37: !!rc.st37, acc37: !!rc.acc37 }; convs25(x); return x; });
    var pairs = pairs25(D, RC, opt.clause || ""); if (!pairs.length) return [];
    var occ = []; RC.forEach(function (rc) { rc.O.forEach(function (o) { occ.push(o); }); });
    /* ---- دورِ ۲۶ (Q2، DECISIONS_R26 «Marking follows dependency, not equal digits»؛ U5 pwB1: کابلِ «۱۵ متر» کنارِ ارتفاعِ «۱۵ متره») ----
       عددِ هم‌مقدار با مقدارِ پیشین «بازگفتِ همان داده» است، مگر نوشتهٔ خودش چیزِ دیگری نشان دهد:
       (۱) خودش حاصلِ حسابی است که مقدارِ پیشین در آن نیست — عبارتِ نوشته («۱۸۰ ÷ ۱۲ = ۱۵ آمپر»)، تبدیلِ واحد، یا یک عملِ هم‌بُعد با دو عددِ پیش‌ترِ همان جمله («با ۳ مترِ تا پمپ میشه ۱۵ متر») ⇒ کمیتِ دیگری است (twin)؛
       (۲) چنین کمیتِ مستقلِ هم‌مقداری هست و واژه‌های پیرامونِ این عدد با همان یکی است، نه با بندِ دادهٔ اصلاح‌شده («کابل هم ۱۵ متر») ⇒ بازگفتِ آن کمیت است، نه این داده. */
    var SYM26 = /[a-zA-Zα-ωπ]|(?:^|[\s‌×*+\-−(=0-9۰-۹])[آ-یء](?=[\s‌×*+\-−)=]|$)/, CUT26 = /[⇒⟹→؛;\n]|=>|(?:^|[\s‌،,])پس(?=[\s‌])/g;
    var oldIs = function (v) { return pairs.some(function (q) { return veq(q.a, v); }); };
    var OPS0 = [function (x, y) { return x + y; }, function (x, y) { return x - y; }, function (x, y) { return y - x; }, function (x, y) { return x * y; }, function (x, y) { return y ? x / y : NaN; }, function (x, y) { return x ? y / x : NaN; }];
    var indep = function (o) {
      if (o.rel && o.rel.res === o) return !o.rel.ops.some(function (q) { return q !== o && oldIs(q.v); });
      if (o.conv) return !oldIs(o.conv.x.v);
      if (!o.mark || o.opnd || o.word) return false;
      var S0 = RC[o.ri].O.filter(function (q) { return q.sent === o.sent && q.pos < o.pos && !q.struct && !q.kind && !oldIs(q.v) && !veq(q.v, o.v); }), fo = famU25(o);
      for (var i = 0; i < S0.length; i++) for (var j = i + 1; j < S0.length; j++) { var x = S0[i], y = S0[j], fx = famU25(x), fy = famU25(y);
        for (var k = 0; k < OPS0.length; k++) { if (k < 3 && [fx, fy, fo].filter(Boolean).some(function (f, i0, F) { return f !== F[0]; })) continue; if (k >= 3 && fo && fx === fo && fy === fo) continue;
          var xv = k >= 3 && x.pct ? x.v / 100 : x.v, yv = k >= 3 && y.pct ? y.v / 100 : y.v, v = OPS0[k](xv, yv); if (isFinite(v) && veq(v, o.pct && k >= 3 ? o.v / 100 : o.v)) return true; } }
      return false; };
    var clW = ftoks(String(opt.clause || "") + " " + numParts0(D).map(function (p) { return p.o; }).join(" ")).filter(function (w) { return w.length >= 2 && !/^[\d#]/.test(w) && !UCAN[w] && FUNC_W.indexOf(w) < 0 && !numOccs(w).length; });
    var sameW = function (a, b) { return a === b || (Math.min(a.length, b.length) >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); }, shares = function (W, V) { return W.some(function (w) { return V.some(function (v) { return sameW(w, v); }); }); };
    /* دورِ ۳۵ (stale35، C29-10 C pwC1 p33 «۶ ⇒ ۷ میلی‌متر» ⇒ «۵۴ میلیون ⇒ ۶۰ میلیون» از «۵ میلیون» ِ قیمتِ پنل): عددی که در نوشتهٔ خودش واژهٔ بزرگیِ پول («هزار/میلیون/میلیارد») دارد هرگز
       همان دادهٔ یکای فیزیکی («۵ میلی‌متر») نیست — وارسیِ نوشته (واژهٔ کنارِ همان عدد)، نه معنا. قرنطینه: Q31.S35_MAG. */
    var magW35 = function (o) { try { return /^[\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)/.test(String(RC[o.ri].t || "").slice(o.e, o.e + 14)); } catch (e) { return false; } };
    /* دورِ ۳۵ (stale35، C32-7 C s23 «مهمونا ۱۸ ⇒ ۱۶» ⇒ «۳»: «۲۴ ÷ ۸» ِ تکه‌های کیک هم با «تخم‌مرغ ۸ ⇒ ۹» هم‌رقم بود و هم با «هر کیک ۸ ⇒ ۱۰ تیکه»): وقتی چند دادهٔ ثبت‌شده با یک عدد
       هم‌رقم‌اند، داده‌ای که پیامِ منبعِ نخستش **همین پیام** است همان داده است (منبع، نه رقم)؛ بی چنین منبعی همان ترتیبِ پیشین. قرنطینه: Q31.S35_FROM. */
    var rootOf = function (o) { var r37 = rootOf35(o); return A.E37 && A.E37.on() && r37 ? A.E37.rootKeep(o, r37, RC, opt) : r37; };   // engine37 E4 (a50_engine37.js)
    var rootOf35 = function (o) { var r35 = rootOf0(o); if (!r35 || (A.Q31 && A.Q31.S35_FROM)) return r35; var mid = RC[o.ri].mid; if (!mid || r35.q.src35 === mid) return r35;
      for (var i = 0; i < pairs.length; i++) { var q = pairs[i]; if (q === r35.q || q.src35 !== mid || !ucompat25(ufam(q.u), ufam(o.u)) || o.struct) continue; var k = q.u && o.u && UFAC[q.u] && UFAC[o.u] ? ufac(o.u) / ufac(q.u) : 1; if (veq(q.a, o.v * k)) return { q: q, st: "old" }; } return r35; };
    var rootOf0 = function (o) { for (var i = 0; i < pairs.length; i++) { var q = pairs[i]; if (!ucompat25(ufam(q.u), ufam(o.u)) || o.struct || !!q.pct !== !!o.pct && q.pct != null) continue;
        if (q.u && UFAC[q.u] && !(A.Q31 && A.Q31.S35_MAG) && magW35(o)) continue; var k = q.u && o.u && UFAC[q.u] && UFAC[o.u] ? ufac(o.u) / ufac(q.u) : 1; if (veq(q.a, o.v * k)) return { q: q, st: "old" }; if (!q.nore && veq(q.b, o.v * k)) return { q: q, st: "new" }; } return null; };
    /* دورِ ۲۷ (R2، C66؛ بانکِ R27 #87 «گرم‌کردن: ۴۰ + ۱۲ = ۵۲ دقیقه»، #88 «قالب ۲۵ سانته، ۲۵ ÷ ۴ = ۶٫۲۵ سانت»): یکای عددِ بی‌یکا از نوشتهٔ خودش —
       (۱) عملوندِ جمع/تفریقی که حاصلش یکا دارد همان یکا را دارد (هم‌بُعدیِ جمع)؛ (۲) بازگفتِ عددی که همان دم در همان جمله با یکا آمد («۲۵ سانته، ۲۵ ÷ ۴») همان کمیت است.
       ضرب/تقسیم بُعد را عوض می‌کند (۵۰ × ۰٫۱۵ = ۷٫۵ مترمکعب) و از آن یکایی برای عملوند برداشته نمی‌شود. هم‌رقمی با یکای دیگر همان داده نیست. */
    RC.forEach(function (rc) { rc.R.forEach(function (r) { if (!r.addOnly || !r.res || !r.res.u || !UFAC[r.res.u]) return; var ops = r.ops.filter(function (o) { return !o.word && o !== r.res; }); if (!ops.length || ops.some(function (o) { return o.u; })) return;
      ops.forEach(function (o) { o.u27 = r.res.u; }); });
      rc.O.forEach(function (o) { if (o.u || o.u27 || o.word || o.struct) return; var pv = rc.O.filter(function (q) { return q !== o && q.s < o.s && q.sent === o.sent && q.u && UFAC[q.u] && veq(q.v, o.v); }).pop(); if (pv) o.u27 = pv.u; }); });
    /* … و بزرگیِ عدد («۴ میلیون») بخشی از مقدار است: عددِ با «هزار/میلیون/میلیارد» همان داده‌ای نیست که بی آن آمده («۴ نفریم» ⇐ «۵»؛ بانکِ R27 #70) */
    var MAGRE27 = /^[\s\u200c]*(?:هزار|میلیون|میلیارد|میلیار)(?:ه|ی|ـه)?(?![\u0621-\u06cc])/, dTxt27 = String(opt.clause || "") + " " + numParts0(D).map(function (p) { return p.o + " " + p.n + (p.cl29 ? " " + p.cl29 : ""); }).join(" ");   /* دورِ ۳۱ (propagate، C205، A31-28/D30-6): بزرگیِ هر داده از نوشتهٔ نخستِ خودش (cl29) — نه فقط از بندِ اصلاحِ همین نوبت */
    /* بزرگیِ خودِ داده: پس از مقدارِ پیشینِ جفت در بندِ او / متنِ اصلاح (نه هر عددِ هم‌رقمِ آن بند — «۴ میلیون» کنارِ «۵ نفریم») */
    var magIn27 = function (q) { return numOccs(dTxt27).some(function (x) { return veq(x.v, q.a) && MAGRE27.test(dTxt27.slice(x.e, x.e + 14)); }); };
    occ.forEach(function (o) { o.root = rootOf(o);
      if (o.root && !o.u && MAGRE27.test(RC[o.ri].t.slice(o.e, o.e + 14)) && !magIn27(o.root.q)) { o.eq27 = true; o.root = null; }
      if (o.root && !o.u && o.u27) { var q = o.root.q, qu = q.u && UFAC[q.u] ? q.u : ""; if (!qu) { var qw27 = (new RegExp("(?:^|[^0-9۰-۹٠-٩.٫])" + "[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?" + "[\\s\\u200c]*(ثانیه|دقیقه|ساعت|روز|هفته|ماه|سال)").exec(String(opt.clause || "") + " " + numParts0(D).map(function (p) { return p.o; }).join(" ")) || [])[1], UW27 = { min: "دقیقه", hr: "ساعت", day: "روز", wk: "هفته" };
          if ((q.u && q.u !== o.u27) || (qw27 && UW27[o.u27] && UW27[o.u27] !== qw27)) { o.eq27 = true; o.root = null; } return; } var qa = o.root.st === "old" ? q.a : q.b;   // یکای بیرونِ جدولِ تبدیل («ثانیه»): نامِ دیگر ⇒ کمیتِ دیگر
        if (ufam(o.u27) !== ufam(qu) || !veq(o.v * ufac(o.u27), qa * ufac(qu))) { o.eq27 = true; o.root = null; } } });
    /* ---- دورِ ۲۷ (R2، C47 «A number is stale only if the record shows it built from the corrected value»؛ T9) ----
       ترتیبِ نوشتن وابستگی را می‌بُرد، نه هم‌رقمی:
       (۱) پیامی که **پیش از** نخستین پیامِ آن داده نوشته شد آن داده را ندارد — هم‌رقمش کمیتِ دیگری است (B27·D12 pwB2: «۲» ِ جمعِ تهران پیش از «نمرهٔ مادر: شیراز ۲»؛ C27-14 s23: «۳۵ تقسیم بر ۲۰» ِ روزِ اول پیش از «۳۵ دقیقه»)؛
       (۲) پیامی که اصلاح در آن گفته شد (و هر چه پس از آن) با مقدارِ درست نوشته شده — کهنه نیست و عددِ نفی‌شده‌اش («نه ۱۰») ریشه نیست (D27-12 pwD1: «۴۰ + ۱۰ دقیقه = ۵۰»)؛
       (۳) در ✏️، هم‌رقمی که او در همان پیام دست نزد همان داده نیست — ویرایشِ خودش داور است (D27-24 s37: «۴+۵+۷+۲»، «بر ۴» کنارِ «رقمِ اول ۴ ⇐ ۵»). */
    /* دورِ ۲۹ (R2، C89): داده‌ای که پیش‌تر اصلاح شد (جفتِ «جاری» ِ ثبتِ اصلاح‌ها، q.at29) فقط در نوشته‌ای ریشه است که پیش از آن اصلاح نوشته شد — پس از آن با مقدارِ تازه نوشته شده */
    /* دورِ ۳۰ (correction، C143/C198؛ B30·D6 «میزِ دوم ۸ برش می‌خواد، نه ۷»، D30-8 «عرضِ اتاقِ دوم ۳ نیست»، A30-16 «گلدانِ دوم ۸ سانت نیست»): اصلاحی که کمیتِ نام‌برده
       با شماره («<نام>ِ دوم») را می‌گوید فقط به جمله‌هایی می‌بندد که همان نام را دارند و شمارهٔ دیگری از آن را نمی‌گویند — هم‌رقمِ جمله‌ای که آن نام را ندارد («۱۸ + ۷ = ۲۵» ِ مهمان‌ها،
       «اتاقِ اول») ریشه نیست. ضربِ «N × V» ِ جمله‌ای که «هر <نام> V» و «N <نام>» را دارد یک عضو از N عضو است: (N − ۱) × V + مقدارِ تازه (C198)، نه N × مقدارِ تازه. */
    var Q30 = opt.qual30 || null;
    /* بندِ همان عدد (تا ویرگول) شمارهٔ دیگری از همان نام را بگوید ⇒ کمیتِ دیگری است («گلدونِ آخر ۱۶ / ۴»)؛ و وقتی داده در نوشتهٔ او برای «هر <نام>» آمده («هر میز ۷ برش») جمله‌ای که آن نام را
       ندارد هم‌رقمِ دیگری است («۱۸ + ۷ = ۲۵» ِ مهمان‌ها). فهرستِ قدها («(۴ + ۸ + …) / ۵») بی نام همان داده می‌ماند (A s07، جایگاهِ عضو در فهرست). */
    /* خانهٔ داده: بندی که نام را با «هر» یا با همان شماره کنارِ مقدارِ پیشین دارد («هر میز ۷ برش»، «اتاقِ دوم ۳ در ۵») — آن وقت هم‌رقمِ جمله‌ای که آن نام را ندارد کمیتِ دیگری است
       («۴۲ × ۳ = ۱۲۶» ِ نوه، «۱۸ + ۷» ِ مهمان‌ها) */
    var each30 = Q30 ? RC.some(function (rc) { var re = new RegExp("(?:(?:^|[\\s‌،,:])هر[\\s‌]+" + Q30.stem + "[آ-ی]{0,3}|" + Q30.stem + "[آ-ی]{0,3}(?:ِ|‌ی)?[\\s‌]+" + Q30.ord + "(?:ی)?)(?![آ-ی])[^.؛;،,\\n]{0,14}?([0-9۰-۹]+(?:[.٫][0-9۰-۹]+)?)", "g"), m;
        while ((m = re.exec(rc.t))) { var v = parseFloat(nz(m[1]).replace("٫", ".")); if (pairs.some(function (p0) { return veq(p0.a, v); })) return true; } return false; }) : false;
    if (Q30) occ.forEach(function (o) { if (!o.root || o.root.st !== "old") return; var T = RC[o.ri].t, SN = sents25(T), z = SN[o.sent] || [0, T.length], st = T.slice(z[0], z[1]);
      var c0 = z[0], c1 = z[1]; for (var q0 = o.s - 1; q0 >= z[0]; q0--) if (/[،,؛;]/.test(T.charAt(q0))) { c0 = q0 + 1; break; } for (var q1 = o.e; q1 < z[1]; q1++) if (/[،,؛;]/.test(T.charAt(q1))) { c1 = q1; break; }
      var cl = T.slice(c0, c1), nm = new RegExp("(?:^|[^آ-ی])" + Q30.stem).test(cl), nmS = new RegExp("(?:^|[^آ-ی])" + Q30.stem).test(st);
      if ((nm && !qualHit30(cl, Q30)) || (each30 && !nmS)) { o.q30 = true; o.root = null; } });
    var member30 = function (r, c) { if (!r.two || !r.two[0] || !r.two[1]) return null; var x = r.two[0], y = r.two[1], R0 = x.root && x.root.st === "old" ? x : y.root && y.root.st === "old" ? y : null, N0 = R0 === x ? y : x; if (!R0 || N0.root) return null;
      var T = RC[c.ri].t, SN = sents25(T), z = SN[c.sent] || [0, T.length], st = T.slice(z[0], z[1]); if (!new RegExp("(?:^|[\\s‌،,:])هر[\\s‌]+" + Q30.stem).test(st)) return null;
      if (!RC[c.ri].O.some(function (q) { return q !== N0 && q.sent === c.sent && veq(q.v, N0.v) && new RegExp("^[\\s‌]*(?:تا[\\s‌]+)?" + Q30.stem).test(T.slice(q.e)); })) return null;
      var q = R0.root.q; return { v: (N0.v - 1) * q.a + q.b, t: fa(String(N0.v - 1)) + " × " + R0.raw + " + " + fmtNum(q.b, { fa: true }) }; };
    /* دورِ ۳۱ (propagate، C205 «identity, never digits»؛ C s23 p21 «مهمونا ۱۵ تا هم نیستن، ۱۸» ⇒ «۳ ⇒ ۴»: «÷ ۸» ِ تکه‌های کیک با «۸ ⇒ ۹» ِ تخم‌مرغ‌ها بازحساب شد): وقتی یک عدد با چند
       دادهٔ ثبت‌شده هم‌رقم است، دادهٔ آن عدد همانی است که زمانِ نوشتنش با آن می‌خواند (پیش از اصلاحِ آن / پس از مقدارِ میانی) — نه نخستین جفتِ فهرست. اگر جفتِ نخست به زمان نمی‌خورد،
       جفتِ دیگری که هم‌رقم است و به زمان می‌خورد (و بزرگی‌اش هم) داده است؛ هیچ ⇒ ریشه نیست (همان رفتارِ پیشین). */
    /* دورِ ۳۵ (stale35، C29-14 C s23 p12 «قطرِ قالب ۲۰ نیست، ۲۲» ⇒ «۱٫۷۵ ⇒ ≈ ۱٫۸۲» = ۴۰ ÷ ۲۲: «۳۵» ِ «۳۵ تقسیم بر ۲۰» (طولِ قالب، پیامِ ۱) با «۳۵ دقیقه ⇒ ۴۰» ِ زمانِ پخت (پیامِ ۲) بازحساب شد):
       دادهٔ دیگری از ثبتِ اصلاح‌ها فقط در نوشته‌ای ریشه است که **پس از** نخستین پیامِ همان داده نوشته شد (from35 = زمانِ پیامِ منبعِ نخستِ زنجیره) — وارسیِ زمانِ نوشتن، نه رقم. قرنطینه: Q31.S35_FROM. */
    var pre35 = function (q, o) { var at = RC[o.ri].at; return !!(q && q.oth31 && q.from35 && at && RC[o.ri].zone !== "given" && String(at) < String(q.from35) && !(A.Q31 && A.Q31.S35_FROM)); };
    var tOk31 = function (q, o) { var at = RC[o.ri].at; if (pre35(q, o)) return false; if (q.oth31 && !at && opt.und31) return false; if (q.at29 && at && String(at) >= String(q.at29)) return false; if (q.since29 && RC[o.ri].zone !== "given" && (!at || String(at) < String(q.since29))) return false; return true; };
    var alt31 = function (o, q0) { for (var i = 0; i < pairs.length; i++) { var q = pairs[i]; if (q === q0 || !ucompat25(ufam(q.u), ufam(o.u)) || o.struct || !!q.pct !== !!o.pct && q.pct != null) continue; var k = q.u && o.u && UFAC[q.u] && UFAC[o.u] ? ufac(o.u) / ufac(q.u) : 1;
        if (!q0 || !q0.cid31 || !q.cid31 || (q.cid31 === q0.cid31 && !q.h33)) continue;   // همان داده (یا بی‌نشان) ⇒ نه — «تازه» همان می‌ماند؛ دورِ ۳۳ (A33-16): مقدارِ دیگری از تاریخچهٔ همان داده در بازهٔ خودش (h33) جانشینِ مقدارِ ناهم‌زمان است
        if (!veq(q.a, o.v * k) || !tOk31(q, o)) continue; if (!o.u && MAGRE27.test(RC[o.ri].t.slice(o.e, o.e + 14)) && !magIn27(q)) continue; return { q: q, st: "old" }; } return null; };
    occ.forEach(function (o) { var q = o.root && o.root.q, at = RC[o.ri].at; if (q && q.at29 && at && String(at) >= String(q.at29)) { o.fresh29 = true; o.root = null; }
      if (q && q.since29 && RC[o.ri].zone !== "given" && (!at || String(at) < String(q.since29))) { o.pre29 = true; o.root = null; }
      /* دورِ ۳۱: دادهٔ دیگری از ثبت (بازحسابِ همهٔ داده‌ها) فقط نوشته‌ای را می‌گیرد که زمانِ نوشتنش معلوم است — بی زمان، هم‌رقمی شاهد نیست (C s23 p18 «۲۴ ÷ ۸» با «۸ ⇒ ۹» ِ تخم‌مرغ) */
      if (q && q.oth31 && o.root && !at && opt.und31) { o.unk31 = true; o.root = null; }
      if (q && o.root && pre35(q, o)) { o.pre35 = true; o.root = null; }
      if (q && !o.root && pairs.length > 1) { var a31 = alt31(o, q); if (a31) { o.root = a31; o.alt31 = true; delete o.fresh29; delete o.pre29; } } });
    /* دورِ ۲۹ (R2، C143 «the correction binds to the quantity her sentence names»؛ بانکِ R29 #83 «۵ تا پنجره نه ۴» کنارِ «۶ متر در ۴ متر»، #71 «ضخامت ۵ نیست، ۶ میلی‌متره» کنارِ «۸ × ۵ = ۴۰ میلیون»؛ C29-10 pwC1):
       (۱) داده‌ای که شمرده می‌شود («N تا پنجره») کمیتِ یکادار («۴ متر») نیست؛ (۲) داده‌ای با یکای فیزیکی («میلی‌متر») عملوندِ بی‌یکای حسابی نیست که حاصلش پول/بزرگی («… = ۴۰ میلیون») است،
       و عددِ با بزرگیِ «میلیون/هزار» هم نیست */
    var CNT29 = function (q) { return numParts0(D).some(function (p) { var pr = numPair(p.o, p.n); if (!pr || !veq(pr.a.v, q.a)) return false; return /^[\s‌]*تا(?:[\s‌]|$)/.test(String(p.o).slice(pr.a.e)) || /ساعتِ?[\s‌]*$/.test(String(p.o).slice(0, pr.a.s)); }); };   // «N تا X» یا «ساعتِ N» (#96)
    var UQ29 = function (q) { if (q.u) return q.u; var hit = ""; numParts0(D).forEach(function (p) { if (hit) return; var pr = numPair(p.o, p.n); if (!pr || !veq(pr.a.v, q.a)) return; var w = (/^[\s‌]*([آ-ی]+)/.exec(String(p.o).slice(pr.a.e)) || [])[1] || "";
        [w, w.replace(/(?:ی|ه|یه)$/, "")].some(function (x) { var c = x ? ctoks(ucanon(x))[0] : ""; if (c && UCAN[c] && UFAC[c]) { hit = c; return true; } return false; }); }); return hit; };
    occ.forEach(function (o) { var q = o.root && o.root.q; if (!q || o.root.st !== "old") return; var T29 = RC[o.ri].t;
      if (CNT29(q) && o.u && UFAC[o.u]) { o.c143 = true; o.root = null; return; }
      /* یکای داده که خواننده‌اش نشناخت («۴ لیتری نیستن، ۵ لیتری‌ان»؛ بانکِ R28 #52): همان واژه بی پسوندِ صفت/فعل — عددِ یکادارِ خانوادهٔ دیگر («۴ متر عرض») همان داده نیست */
      var qu29 = UQ29(q); if (qu29 && o.u && UFAC[o.u] && ufam(o.u) !== ufam(qu29)) { o.c143 = true; o.root = null; return; }
      /* (۳) یکای داده (شناخته یا از واژهٔ خودش) و عملوندِ بی‌یکای عبارتی که حاصلش یکای خانوادهٔ دیگری دارد («۲ × (۵ + ۴) × ۳ = ۵۴ مترمربع» کنارِ «قوطی ۴ لیتری»؛ بانکِ R28 #52) */
      if (qu29 && !o.u) { var rr29 = o.run || o.rel; var F29 = ufam(qu29), G29 = rr29 && rr29.res && rr29.res.u && UFAC[rr29.res.u] ? ufam(rr29.res.u) : "", geo29 = { len: 1, area: 2, vol: 3 };
        if (rr29 && rr29.res !== o && G29 && F29 && F29 !== G29 && !(geo29[F29] && geo29[G29] && geo29[G29] > geo29[F29]) && G29 !== "money") { o.c143 = true; o.root = null; return; } }   // طول ⇒ مساحت/حجم سازگار است
      if (q.u && UFAC[q.u] && PHYS25[ufam(q.u)] && ufam(q.u) !== "money" && !o.u) { if (MAGRE27.test(T29.slice(o.e, o.e + 14))) { o.c143 = true; o.root = null; return; }
        var r29 = o.run || o.rel; if (r29 && r29.res && r29.res !== o && (MAGRE27.test(T29.slice(r29.res.e, r29.res.e + 14)) || /^[\s‌]*(?:تومن|تومان|ریال)/.test(T29.slice(r29.res.e, r29.res.e + 10)))) { o.c143 = true; o.root = null; } } });
    var ord27 = opt.ord27 || null, inSp27 = function (sp, a, b) { return (sp || []).some(function (z) { return a < z[1] && b > z[0]; }); };
    if (ord27) occ.forEach(function (o) { var rc = RC[o.ri], mid = rc.mid || rc.hmid || "", at = rc.at || "";
      if (ord27.srcT && o.root && o.root.st === "old" && !o.root.q.oth31 && o.s < ord27.srcAt && (mid ? mid === ord27.srcMid : nz(rc.t) === nz(ord27.srcT)) && nz(rc.t) === nz(ord27.srcT)) { o.pre33 = true; o.root = null; return; }   // دورِ ۳۳ (A33-6): پیش از بندِ داده در همان پیام
      if (mid && (ord27.fresh || []).indexOf(mid) >= 0 || ord27.freshAt && at && at >= ord27.freshAt) { o.fresh27 = true; o.root = null; return; }
      if (!o.root || o.root.st !== "old") return;
      if (ord27.preAt && at && at < ord27.preAt && rc.zone !== "given" && !(o.root.q.oth31 && !(A.Q31 && A.Q31.S33_ORD))) { o.pre27 = true; o.root = null; return; }   // دورِ ۳۳ (stale33، بانکِ R27 B27·D8): ترتیبِ نوشتنِ این داده ریشهٔ دادهٔ دیگرِ ثبت (oth31، بازحسابِ همهٔ داده‌ها) را نمی‌بُرد   // دادهٔ صورت/فرمِ فهم خودِ داده است، هر وقت نوشته شده باشد
      var E = ord27.edit; if (!E || !mid || mid !== E.mid) return; var off = E.oldT.indexOf(rc.t), sp = E.spans; if (off < 0) { off = E.newT.indexOf(rc.t); sp = E.spansN; } if (off < 0) return;
      if (!inSp27(sp, off + o.s, off + o.e)) { o.eq27 = true; o.root = null; } });
    occ.forEach(function (o) { if (o.root && o.root.st === "old" && indep(o)) { o.twin = true; o.root = null; } });
    /* دورِ ۲۶ (Q2، A26-34 tA1 «دبیش دقیقه‌ای ۲ لیتره» ⇐ «۱٫۶»؛ «هر روز: ۱۲ × ۲ = ۲۴ لیتر» ِ همان پیام): هم‌مقدار در بندی با نرخِ زمانیِ دیگر کمیتِ دیگری است (a38 rate26، همان سنجهٔ نسخه‌ها) */
    var R026 = RATE26.filter(function (r) { return r[1].test(String(opt.clause || "") + " " + numParts0(D).map(function (p) { return p.o; }).join(" ")); }).map(function (r) { return r[0]; });
    if (R026.length) occ.forEach(function (o) { if (!o.root || o.root.st !== "old" || o.zone === "given") return; var r1 = rate26(RC[o.ri].t, o); if (r1.length && !r1.some(function (x) { return R026.indexOf(x) >= 0; })) { o.twin = true; o.root = null; } });
    /* دورِ ۲۶ (Q2، D26-46 s37 / بانکِ R26 #71 «x + 4 + 8 + 7 + y = ۳۰» کنارِ «۴ نفر مهمون»): عددِ بی‌واحد در یک عبارتِ **نمادین** فقط وقتی همان داده است که شاهد داشته باشد — عددِ دیگری از همان
       بند دادهٔ همین مسئله باشد (صورت/فرمِ فهم؛ «۱۰٪» ≡ «۰٫۱») یا واژه‌ای از بندِ دادهٔ اصلاح‌شده کنارش باشد؛ وگرنه فقط هم‌رقم است */
    var GV26 = []; occ.forEach(function (o) { if (o.zone === "given" && !o.struct) GV26.push(o.pct ? o.v / 100 : o.v); });
    occ.forEach(function (o) { if (!o.root || o.root.st !== "old" || o.zone === "given" || o.zone === "ctx" || famU25(o) || o.cls) return; var rc = RC[o.ri], T = rc.t, a = 0, b = T.length, m; CUT26.lastIndex = 0; while ((m = CUT26.exec(T))) { if (m.index + m[0].length <= o.s) a = m.index + m[0].length; else if (m.index >= o.e && b === T.length) b = m.index; }
      var cl = T.slice(a, b); if (!SYM26.test(cl) || !/[=+×*\-−]/.test(cl)) return;
      var nb = rc.O.filter(function (q) { return q !== o && q.s >= a && q.s < b && !q.struct && !veq(q.v, o.v); });
      if (nb.some(function (q) { return GV26.some(function (g) { return veq(g, q.pct ? q.v / 100 : q.v); }); }) || shares(ctxW25(T, o), clW)) return;
      o.bare26 = true; o.root = null; });
    var twins = occ.filter(function (o) { return o.twin; });
    if (twins.length) occ.forEach(function (o) { if (!o.root || o.root.st !== "old" || o.rel || o.conv) return; var tw = twins.filter(function (t) { return veq(t.v, o.v) && ucompat25(famU25(t), famU25(o)); }); if (!tw.length) return;
      var W = ctxW25(RC[o.ri].t, o), TW = tw.reduce(function (a, t) { return a.concat(ctxW25(RC[t.ri].t, t, 12)); }, []);
      if (W.length && shares(W, TW) && !shares(W, clW)) { o.twinOf = true; o.root = null; } });
    var firstOld = occ.filter(function (o) { return o.root; }).reduce(function (m0, o) { return Math.min(m0, o.pos); }, Infinity); if (firstOld === Infinity) return [];
    var der = [], items = [], seen = {};
    /* دورِ ۲۷ (R2، A26-15 s04 «۲٫۷۵ میلیارد» ⇒ «۲۷۵۰ میلیون / ۱۰ = ۲۷۵ میلیون»): بزرگیِ عدد («هزار/میلیون/میلیارد») بخشی از مقدار است — بازگفتِ همان حاصل در مقیاسِ دیگر همان حاصل است (مشتقِ مشتق) */
    var mag27 = function (o) { if (o.cmp30) return o.mag30; var m = /^[\s\u200c]*(هزار|میلیون|میلیارد|میلیار)(?:ه|ی|ـه)?(?![\u0621-\u06cc])/.exec(RC[o.ri].t.slice(o.e, o.e + 14)); return m ? (m[1] === "هزار" ? 1e3 : m[1] === "میلیون" ? 1e6 : 1e9) : 0; };
    /* دورِ ۲۸ (R2، C89؛ بانکِ R28 #48 «۲ × (۵ + ۴) × ۳ = ۵۴» ⇒ ۷۳٫۵: «۳» ِ ارتفاع هم‌رقمِ حاصلِ گامِ ۴ «۱۲ ÷ ۴ = ۳ قوطی» بود و با ۳٫۵ ِ آن بازحساب شد؛ A28-38): عددی که پس از این عدد نوشته شد
       (در همان پیام/همان متنِ خانه، یا در رکوردِ بعدی) هرگز منبعِ آن نیست — وابستگی فقط از نوشته‌شدهٔ پیشین */
    var after28 = function (d, o, strict) { if (d.ri28 == null || o.ri == null || typeof homeOf !== "function") return false; var ab = function (ri, s0) { var hm = homeOf(ri); if (hm < 0 && RC[ri].zone !== "ctx" && RC[ri].zone !== "given") { var t0 = nz(RC[ri].t); if (t0.length >= 8) RC.forEach(function (rc, i) { if (hm < 0 && i !== ri && (rc.zone === "given" || rc.zone === "ctx") && nz(rc.t).indexOf(t0) >= 0) hm = i; }); }
        if (hm >= 0) { var off = RC[hm].t.indexOf(RC[ri].t); if (off >= 0) return [hm, off + s0]; } return [ri, s0]; };
      /* در همان جمله رابطهٔ نوشته‌شده هر دو سو را دارد («a(20 − a) = ۱۰۰ − (a − 10)²») — فقط جملهٔ بعدی منبع نیست */
      var A0 = ab(d.ri28, d.s28), B0 = ab(o.ri, o.s); if (A0[0] !== B0[0]) return strict ? A0[0] > B0[0] : false;   // رکوردهای جدا بی خانهٔ مشترک: ترتیبِ نوشتن دانسته نیست (C25-4: رابطهٔ نوشته‌شده در رکوردِ دیگر) if (A0[1] <= B0[1]) return false;
      return /[.؛;!؟?\n](?=\s|$)/.test(String(RC[A0[0]].t).slice(B0[1], A0[1])); };
    /* … و میانِ چند منبعِ هم‌مقدارِ پیشین، دفترِ کارِ پیشین برای گامِ همان دفتر مقدم است (زنجیرهٔ «dep» ِ خودش با مقدارِ جاریِ هر داده — C89)، نه نسخهٔ همان حساب در صورت/پیام */
    var kind28 = function (ri) { return ri == null || !RC[ri] ? "" : /^prior:/.test(String(RC[ri].k)) ? "prior" : "x"; };
    var derOf = function (o) { var C0 = der.filter(function (d) { return veq(d.v, o.v) && ucompat25(d.fu, famU25(o)) && !!d.pct === !!o.pct && (!d.loc27 || d.loc27.ri === o.ri && d.loc27.sent === o.sent) && !after28(d, o); });
      var d0 = (kind28(o.ri) === "prior" ? C0.filter(function (d) { return kind28(d.ri28) === "prior"; })[0] : null) || C0[0] || null; if (d0) return d0;   // loc27: ضریبِ «۱ ± درصد» فقط در جملهٔ خودش
      var mo = mag27(o); if (!mo) return null; var d1 = der.filter(function (d) { return d.mag && d.mag !== mo && veq(d.v * d.mag, o.v * mo) && ucompat25(d.fu, famU25(o)) && !d.pct && !o.pct; })[0];
      return d1 ? Object.assign({}, d1, { v: o.v, re: d1.re == null ? null : +(d1.re * d1.mag / mo).toPrecision(10), mag: mo }) : null; };
    var staleSent = function (o) { var rc = RC[o.ri]; return rc.O.some(function (q) { return q.sent === o.sent && (q.root || q.der); }); };
    /* دورِ ۲۶ (Q2، D25-19 s36 «… ۰٫۱×۲۰ + ۰٫۲۵×ح = ۰٫۱۵(۲۰+ح)؛ پس ۲ + ۰٫۲۵ح = ۳ + ۰٫۱۵ح ⇒ ۰٫۱ح = ۱ ⇒ ح = ۱۰»): معادلهٔ نمادینی که مقدارِ کهنه را دارد «سرِ زنجیره» است؛ هر عددِ **تازهٔ** پس از آن
       در همان رکورد (جملهٔ ثابتِ معادلهٔ بعدی، حاصلِ «⇒»/«پس») به آن وابسته است. صفحه جبر حساب نمی‌کند ⇒ فقط می‌پرسد (C11). ضریبِ نماد و عددی که پیش‌تر آمده (دادهٔ خودِ معادله) هرگز. */
    var HEAD26 = {}, headEnd = function (ri) { if (HEAD26[ri] !== undefined) return HEAD26[ri]; var rc = RC[ri], T = rc.t, cuts = [0], m; CUT26.lastIndex = 0; while ((m = CUT26.exec(T))) cuts.push(m.index + m[0].length); cuts.push(T.length); var he = -1;
      for (var k = 0; k + 1 < cuts.length && he < 0; k++) { var a = cuts[k], b = cuts[k + 1], cl = T.slice(a, b); if (!/=/.test(cl) || !SYM26.test(cl)) continue; if (rc.O.some(function (q) { return q.s >= a && q.s < b && (q.root && q.root.st === "old" || q.der && q.der.re !== undefined && !q.chain); })) he = b; }
      return (HEAD26[ri] = he); };
    var chain26 = function (c) { var he = headEnd(c.ri); if (he < 0 || c.s < he) return false; return !RC[c.ri].O.some(function (q) { return q.s < c.s && q !== c && !q.struct && veq(q.v, c.v) && !!q.pct === !!c.pct && !q.chain; }); };
    /* دورِ ۲۶ (Q2، D26-8 pwD1 «۵۷ = ۵۵ + ۲»): «پیش از این عدد نوشته شده» درونِ همان پیامی سنجیده می‌شود که رکورد تکه‌ای از آن است (ترتیبِ رکوردها ترتیبِ زمان نیست): در همان رکورد یا همان پیام ⇒
       جای نوشتن؛ رکوردِ دیگر ⇒ فقط رکوردی که پیش از آن پیام/رکورد آمده و خودش تکهٔ همان پیام نیست */
    var OFF26 = {}, offOf = function (ri, hm) { var k = ri + ":" + hm; if (OFF26[k] === undefined) OFF26[k] = hm >= 0 ? RC[hm].t.indexOf(RC[ri].t) : -1; return OFF26[k]; };
    var before26 = function (q, c, hm) { if (q.ri === c.ri) return q.pos < c.pos; if (hm >= 0) { var off = offOf(c.ri, hm); if (q.ri === hm) return off >= 0 ? q.s < off + c.s : false; if (homeOf(q.ri) === hm) { var o2 = offOf(q.ri, hm); return off >= 0 && o2 >= 0 ? o2 + q.s < off + c.s : q.ri < c.ri; } return q.ri < hm; } return q.pos < c.pos; };
    var HOME = {}, homeOf = function (ri) { if (HOME[ri] !== undefined) return HOME[ri]; var t0 = nz(RC[ri].t), h = -1; if (RC[ri].zone !== "ctx" && t0.length >= 4) RC.forEach(function (rc, i) { if (h < 0 && rc.zone === "ctx" && nz(rc.t).indexOf(t0) >= 0) h = i; }); return (HOME[ri] = h); };   // دورِ ۲۶ (Q2): پیامی که این رکورد تکه‌ای از آن است
    var staleRec = function (o) { return RC[o.ri].O.some(function (q) { return q.root || q.der; }); };   // دورِ ۲۶ (Q2): عددِ یک پیامِ زمینه فقط وقتی «عملوندِ ممکن» است که همان پیام عددِ کهنه دارد
    /* دورِ ۲۶ (Q2، pwC1 «باغ ۲ هکتاره» ⇒ «۲۰۰۰۰ متر مربع»): ریشه‌ای که در یکای دیگری نوشته شد مقدارش را در یکای خودش دارد (همان ضریبِ rootOf) */
    var rk26 = function (o) { var q = o.root.q; return q.u && o.u && UFAC[q.u] && UFAC[o.u] ? ufac(o.u) / ufac(q.u) : 1; };
    /* دورِ ۲۹ (#65 بانکِ R29 «۲۰ تا کارتن … ۱۸ نیست، ۲۰»): عددی که با مقدارِ تازه برابر است (ریشهٔ «new») پیش از اصلاح هم همان بود — مقدارِ پیشینش خودِ اوست، نه مقدارِ پیشینِ داده */
    var curV = function (o) { return o.root && (o.root.st !== "new" || o.zone === "given") ? o.root.q.a / rk26(o) : o.v; };   // نوشتهٔ بازنویسی‌شدهٔ صفحه (صورت/داده) همان داده است          // مقدارِ «پیش از اصلاح» ِ هر عدد
    /* دورِ ۲۷ (R2، B27·D8 s17 «۱۶٫۸ ⇒ ۱۸» = ۲۴ × ۰٫۷۵ در حالی که خودِ ۲۴ از اصلاحِ پیشین کهنه بود ⇒ ۲۱٫۶): عملوندی که اصلاحِ پیشینِ بازمانده کهنه‌اش کرده با مقدارِ تازهٔ همان
       اصلاح در بازحساب می‌آید (۲۱٫۶ × ۰٫۷۵ = ۱۶٫۲)، و اگر آن یکی پرسیده شده بود (بی عدد) بازحسابِ این هم پرسیده می‌شود */
    var PREV27 = opt.prev27 || [], prevOf = function (o) { var k = RC[o.ri].k; return PREV27.filter(function (x) { return x.k === k && veq(x.v, o.v); })[0] || null; };
    /* دورِ ۲۸ (R2، C89/C110؛ A28-38 pwA2 «۱۲ تقسیم بر ۴ میشه ۳» ⇒ «۳ ⇒ ۲٫۵»: آن «۱۲» صفحه‌های مانده بود — هم‌رقمِ دادهٔ «روز اول ۱۲ صفحه» و هم‌رقمِ حاصلِ کهنهٔ «مونده … = ۱۲» که پیش‌تر نوشته شد):
       عددی که هم مقدارِ پیشینِ داده است و هم حاصلِ کهنه‌ای که پیش از آن نوشته شد با بازحسابِ دیگر، دو معنا دارد ⇒ کهنه است ولی عددی پیشنهاد نمی‌شود (پرسش) — هرگز یکی را حدس نمی‌زند.
       فقط بیرون از جملهٔ خودِ داده (جایی که داده نام برده شد، همان داده است) */
    var amb28 = function (o) { if (!o.root || o.root.q.nore || o.zone === "given") return false;
      var d = der.filter(function (x) { return veq(x.v, o.v) && x.re != null && !after28(x, o, true) && !(x.ri28 === o.ri) && ucompat25(x.fu, famU25(o)) && !!x.pct === !!o.pct; })[0]; return !!d && !veq(d.re, o.root.q.b / rk26(o)); };
    var newV = function (o) { if (o.root) return o.root.q.nore || amb28(o) ? null : o.root.q.b / rk26(o); var d = o.der || derOf(o); if (d && !o.given) return d.re; var p27 = prevOf(o); if (p27) return p27.re == null ? null : p27.re; return o.v; };   // مقدارِ «پس از اصلاح»
    var isStaleOp = function (o) { return !!o.root || !!(o.der || (derOf(o) && !o.given)); };
    /* دورِ ۳۵ (stale35، A34-5 A s09 p25 «۳۲ تا نفروختم، ۳۳ تا» ⇒ «۱۶۶۴۰ ⇒ ۱۷۵۴۰» از «۲۸۸۰۰ − ۱۲۱۶۰ = ۱۶۶۴۰»: «۱۲۱۶۰» خودش حاصلِ حسابی است که در هیچ رکوردی نوشته نشده
       (۳۲ × ۳۸۰ — هر دو کهنه)): بازحساب فقط وقتی عدد می‌دهد که هر عملوندِ دیگرِ عبارت در رکوردها ردی دارد — داده/ریشه، بازحسابِ همین گذر، نشانِ باز، یکا یا واژهٔ بزرگی، صورتِ مسئله،
       یا همان عدد جای دیگری از نوشته‌ها. مقداری کلان (عددِ درستِ ≥ ۱۰۰، بی یکا و بی واژه) که فقط همین‌جا آمده خاستگاهِ ثبت‌شده ندارد ⇒ صفحه نمی‌تواند وارسی کند که جاری است: عدد کهنه
       می‌ماند، بی پیشنهاد و بی پرسش (blk35). فقط کنار گذاشتنِ عدد، هرگز تصمیمِ تازه. قرنطینه: Q31.S35_ORPH. */
    var orph35 = function (q) { if ((A.Q31 && A.Q31.S35_ORPH) || !q || isStaleOp(q) || q.u || q.pct || q.word || q.kind || q.zone === "given" || mag27(q) || prevOf(q)) return false;
      if (!(Number.isInteger(q.v) && Math.abs(q.v) >= 100)) return false;
      var cx = function (o) { var T = String(RC[o.ri].t || ""); return nz(T.slice(Math.max(0, o.s - 14), o.e + 14)).replace(/[\s\u200c]+/g, " "); }, c0 = cx(q);   // همان عبارت در رکوردِ دیگر (رونوشتِ همان نوشته) خاستگاه نیست
      return !occ.some(function (o) { return o !== q && veq(o.v, q.v) && cx(o) !== c0; }); };
    var mm = function (o, v) { return o.pct ? v / 100 : v; };
    /* «۲+۲=۴»: در جمعِ خالص، دو عددِ هم‌مقدار شاید دو چیزِ جدا باشند (فقط یکی کهنه) ⇒ صفحه عدد پیشنهاد نمی‌کند (C11)؛ در ضرب/توان همان کمیت است («۱۰×۱۰») */
    var dupSum = function (r) { if (!r.addOnly) return false; var S0 = r.ops.filter(function (o) { return isStaleOp(o) && !(o.root && o.root.q.mult); }); return S0.some(function (o, i) { return S0.some(function (q, j) { return j > i && veq(q.v, o.v); }); }); };
    /* دورِ ۲۷ب (leftovers؛ D27-24، قراردادِ ۱ ِ correction): رکوردِ فرم (گام، پیش‌بینی، نتیجه، طرح، حدس، فهم، داده) که زمانِ ثبت ندارد ترتیبِ نوشتنش با داده دانسته نیست —
       پس پرسشِ بی‌عدد («این هم کهنه است؟») که فقط از رابطهٔ حدسی آمده درباره‌اش ساخته نمی‌شود؛ رابطهٔ نوشته‌شده (پیشنهادِ دقیق) همچنان می‌رسد (C47: فقط وابستگیِ ثبت‌شده). */
    var FORM27 = /^(?:step|pred|out|plan2?|g\.(?:guess|test)|u\.(?:one|c)|dl):?/;
    var push = function (c, re, ask, rel, isNew) { if (ask && re == null && FORM27.test(String(RC[c.ri].k || "")) && !RC[c.ri].at && !RC[c.ri].mid && !RC[c.ri].hmid) return; c.given = false; c.der = { ri28: c.ri, s28: c.s, v: c.v, re: re, f: fam25(c), fu: famU25(c), pct: c.pct, pos: c.pos, ctx: c.zone === "ctx", mag: mag27(c) }; if (isNew) der.push(c.der); var rc = RC[c.ri], key = rc.k + "|" + c.s; if (seen[key]) return; seen[key] = 1;
      items.push({ k: rc.k, lab: rc.lab, raw: c.raw, v: c.v, re: re, ask: !!ask, blk35: re == null && !!c.blk35, rel: rel || "", pos: c.pos, mag: mag27(c) || 0, dec30: /[.٫]/.test(c.raw), ctx: clip(rc.t.slice(Math.max(0, c.s - 24), c.e + 24), 70) }); };
    /* داده: عددِ بخشِ «داده» (صورت/فرمِ فهم) که نشانِ حاصل ندارد — و هر بازگفتِ بعدی‌اش */
    occ.forEach(function (o) { if (o.zone === "given" && (!o.mark || o.opnd) && !o.root && !o.struct && !(o.rel && o.rel.res === o)) o.givenSrc = true; });
    occ.forEach(function (o) { if (o.zone === "ctx" && !o.mark && !o.opnd && !o.root && !o.struct && !o.rel && !o.conv && !o.twin && !o.twinOf) o.gctx = true; });   // دورِ ۲۶ (Q2): دادهٔ ساده در پیامِ خودش («بازده رو ۵۰٪ گرفتم») — فقط برای «عملوندِ نامعلوم»؛ نامزدِ کهنگی را نمی‌بندد
    var givenOf = function (c) { return occ.some(function (g) { return g.givenSrc && g !== c && g.pos < c.pos && veq(g.v, c.v) && !!g.pct === !!c.pct && ucompat25(famU25(g), famU25(c)); }); };
    var givenCtx = function (c) { return occ.some(function (g) { return g.gctx && g !== c && g.pos < c.pos && veq(g.v, c.v) && !!g.pct === !!c.pct && ucompat25(famU25(g), famU25(c)) && !(g.der || derOf(g)); }); };
    /* عددِ بی‌واحد جنسِ همان مقدار را می‌گیرد که پیش‌تر با واحد آمده («3.2» در sqrt همان «۳.۲ متر» است) */
    occ.forEach(function (o) { if (famU25(o) || o.struct) return; var g = occ.filter(function (q) { return q !== o && !q.struct && veq(q.v, o.v) && !!q.pct === !!o.pct && ufam(q.u); })[0]; if (g) o.qf = ufam(g.u); });
    var OPS = [["+", function (x, y) { return x + y; }], ["-", function (x, y) { return x - y; }], ["r-", function (x, y) { return y - x; }], ["*", function (x, y) { return x * y; }], ["/", function (x, y) { return y ? x / y : NaN; }], ["r/", function (x, y) { return x ? y / x : NaN; }], ["^", function (x, y) { return Number.isInteger(y) && y > 1 && y < 5 ? Math.pow(x, y) : NaN; }]];
    var dimOk = function (op, fx, fy, fc, kx, ky) {
      if (kx || ky) return (op === "-" || op === "r-") && kx === ky;                       // ساعت/روزِ ماه فقط در تفاضلِ هم‌جنس
      if (op === "+" || op === "-" || op === "r-") { var F = [fx, fy, fc].filter(Boolean), PF = F.filter(function (f) { return PHYS25[f] || f === "pct"; });
        /* دورِ ۲۶ (Q2، U33 s11 «دو گوشه … ۹۸ خانه می‌ماند»): نامِ شمرده‌شده بُعد نیست — «۱۰۰ خانه − دو گوشه» هم‌جنس است؛ یکای فیزیکی (و درصد) باید یکی باشد و با نامِ شمرده‌شده جمع نمی‌شود */
        if (PF.length) return PF.length === F.length && PF.every(function (f) { return f === PF[0]; });
        return !fx || !fc || fx === fc; }   // حاصل از جنسِ همان عملوندِ کهنه است («۹۸ خانه» از «۱۰۰ خانه»)؛ «۲۳ میلیون» از «۱۸ ماه» + «۵ میلیون» نه (بانکِ R25 #140)
      if (op === "^") return !fy;
      /* دورِ ۲۷ (R2، D27-11 pwD1 «۱۷۰ ضربدر ۱۰ میشه ۱۷۰۰ ثانیه یعنی ۱۷ دقیقه» ⇒ «۱۷ = ۱۷۰ ÷ ۱۰ ثانیه»): تقسیم بر کمیتِ فیزیکی همان یکا را به حاصل نمی‌دهد مگر مقسوم هم همان یکا باشد */
      if (op === "/" && PHYS25[fy] && fc === fy && fx !== fy) return false;
      if (op === "r/" && PHYS25[fx] && fc === fx && fy !== fx) return false;
      if (fx === "pct" && fy === "pct") return false;
      var px = PHYS25[fx], py = PHYS25[fy], pc = PHYS25[fc];
      if (px && py && pc && fx === fy && fy === fc) return false;                           // نسبت/ضربِ دو هم‌واحد همان واحد نمی‌دهد
      if (fc && fx && fc !== fx && fx !== "pct" && fc !== "pct" && !fy) return false;      // حاصلِ واحددار از واحدِ دیگر بی عملوندِ واحددار
      return true; };
    /* عملوندی که خودش شاید از مقدارِ کهنه آمده باشد (رابطه دارد ولی نشانِ حاصل ندارد) «نامعلوم» است: حاصلِ وابسته به آن کهنه می‌شود ولی عددِ تازه نمی‌گیرد (C11) */
    var unc = function (y) { if (y.givenSrc || y.root || y.struct || givenOf(y) || y.rel || givenCtx(y)) return false; return implicit(y, 4, true).length > 0; };
    var implicit = function (c, tier, plain, same29) { var res = [], X = [], cv = mm(c, c.v);
      pairs.forEach(function (q) { var ro = occ.filter(function (o) { return o.root && o.root.q === q; }), o0 = ro.filter(function (o) { return o.kind || o.u || o.cls; })[0] || ro[0]; X.push({ v: q.a, re: q.nore ? null : q.b, f: o0 ? (o0.pct ? "pct" : o0.kind ? o0.kind : (ufam(q.u) || fam25(o0))) : ufam(q.u), pct: !!(o0 && o0.pct), kind: (o0 && o0.kind) || "", q: q }); });
      /* دورِ ۲۶ (Q2، U5): در جمله‌ای که کمیتِ مستقلِ هم‌مقدار با دادهٔ اصلاح‌شده دارد («… میشه ۱۵ متر» ِ کابل)، آن مقدار عملوندِ حدسی نیست؛ و عددِ کهنه در ردهٔ (ج) فقط وقتی عملوند است
         که خودش پیش از این عدد در همین جمله یا جملهٔ پیشینِ همین رکورد آمده باشد (زنجیرهٔ نوشتهٔ خودش) — عددِ کهنهٔ جای دیگر فقط در ردهٔ (د) */
      var home = homeOf(c.ri);
      var twinS = RC[c.ri].O.filter(function (q) { return q.sent === c.sent && (q.twin || q.twinOf); });
      if (twinS.length) X = X.filter(function (x) { return !twinS.some(function (q) { return veq(q.v, x.v); }); });
      der.forEach(function (d) { if (plain && d.pos >= c.pos) return; if (tier === 4 && d.ctx && Math.floor(d.pos / 1e6) !== home) return;
        /* دورِ ۲۶ (Q2، D26-8 pwD1 «۵۷ = ۵۵ + ۲» که ۵۵ پس از آن نوشته شده؛ C25-4 pwC1 «۴ تا پنل» = «۸ ساعت» ÷ «۲ هکتار»): در ردهٔ (د) عملوند باید پیش از این عدد نوشته شده باشد */
        if (tier === 4 && !plain && !occ.some(function (q) { return q !== c && before26(q, c, home) && (q.der || q.root || derOf(q)) && veq(q.v, d.v); })) return;
        if (same29 && d.pos >= c.pos) return;
        if (tier !== 4 && !plain && !same29 && !RC[c.ri].O.some(function (q) { return q !== c && q.pos < c.pos && (q.sent === c.sent || q.sent === c.sent - 1) && (q.der || q.root || derOf(q)) && veq(q.v, d.v); })) return; X.push({ v: d.v, re: d.re, f: d.f, pct: !!d.pct, kind: "" , d: d }); });
      var Y = occ.filter(function (y) { return y !== c && y.pos < c.pos && !y.struct && !y.fresh27 && !y.root && !veq(y.v, c.v) && !(y.der || (derOf(y) && !y.given)) && (tier === 4 || y.ri === c.ri && y.sent === c.sent || staleSent(y)) && (y.zone !== "ctx" || tier !== 4 && staleSent(y) || y.ri === home); })
        .map(function (y) { return { v: y.v, re: !plain && unc(y) ? null : y.v, f: fam25(y), pct: y.pct, kind: y.kind || "", ri: y.ri, mag27: !!mag27(y) }; });
      var cMag27 = mag27(c), cSent27 = staleSent(c); X.forEach(function (x) { if (x.mag27 == null) x.mag27 = x.d ? !!x.d.mag : (x.q ? numOccs(dTxt27).some(function (z) { return veq(z.v, x.q.a) && MAGRE27.test(dTxt27.slice(z.e, z.e + 14)); }) : false); });
      /* دورِ ۲۹ (C89، same29): هم‌عملوندِ تازه فقط از نوشتهٔ همان جمله، پیش از این عدد (دادهٔ اصلاح‌شده هر جا) */
      if (same29) { var SS29 = RC[c.ri].O.filter(function (q) { return q !== c && q.sent === c.sent && q.pos < c.pos && !q.struct; }); Y = Y.filter(function (y) { return y.ri === c.ri && SS29.some(function (q) { return veq(q.v, y.v); }); }); }
      X.forEach(function (x, i) { if (veq(x.v, c.v) && !!x.pct === !!c.pct) return;

        X.concat(Y).forEach(function (y, j) { if (j <= i) return;
          /* دورِ ۲۷ (R2، C66؛ بانکِ R27 #67/#99 «پس با ۲ میلیون بودجه کافیه» ⇒ ۲ = ۱۲ ÷ ۶): بزرگیِ حاصل («میلیون») از یکی از عملوندها می‌آید — در رده‌های (ج) و (د) رابطه‌ای که هیچ
             عملوندش بزرگی ندارد برای عددِ «… میلیون» هم‌رقمی است، نه وابستگی */
          if (!plain && cMag27 && !(x.mag27 || y.mag27) && (tier === 4 || !cSent27 || RC[c.ri].zone === "role")) return;   // دورِ ۲۹ (C89؛ D29-11 «۲ میلیون تومن» = ۳۰۰ ÷ ۱۵۰): رکوردِ تک‌عددیِ نتیجه هم   // ردهٔ (ج): فقط وقتی جملهٔ خودش داده/حاصلِ کهنه ندارد
          OPS.forEach(function (op) { if (!dimOk(op[0], x.f, y.f, fam25(c), x.kind, y.kind)) return;
            if (tier === 4 && !plain && /[*\/]/.test(op[0]) && x.f && fam25(c) && x.f !== fam25(c) && x.f !== "pct" && fam25(c) !== "pct" && y.f && y.f !== "pct" && y.f !== x.f && y.f !== fam25(c)) return;   // سه جنسِ گوناگون با یک ضرب/تقسیم از هر جای مسئله: حدس است، نه رابطه
            if (tier === 4 && !plain && /[*\/]/.test(op[0]) && !fam25(c) && x.f && y.f && x.f !== y.f && x.f !== "pct" && y.f !== "pct" && (PHYS25[x.f] || PHYS25[y.f])) return;
            if (tier === 3 && !plain && /[*\/]/.test(op[0]) && !fam25(c) && x.f && y.f && x.f !== y.f && PHYS25[x.f] && PHYS25[y.f]) return;   // دورِ ۲۶ (Q2، pwC1 پس از یکای «هکتار»: «۴ تا پنل» = «۸ ساعت» ÷ «۲ هکتار»): در ردهٔ (ج) هم ضرب/تقسیمِ دو جنسِ فیزیکیِ گوناگون شمارِ تنها نمی‌دهد   // C25-4 pwC1   // C25-4 pwC1 «۴ تا پنل» = «۸ ساعت» ÷ «۲ هکتار»: حاصلِ دو جنسِ گوناگون شمارِ تنها نیست
            if (!plain && x.q && op[0] === "r/" && RC[c.ri].zone === "role") return;   // دورِ ۲۹ (C89؛ D29-11 «۲ میلیون تومن» = ۳۰۰ ÷ «۱۵۰»): نتیجهٔ تنها با تقسیم بر دادهٔ اصلاح‌شده حدسِ نسبت است
            var mul = /[*\/^]/.test(op[0]), xv = mul && x.pct ? x.v / 100 : x.v, yv = mul && y.pct ? y.v / 100 : y.v, v = op[1](xv, yv), tv = mul ? cv : c.v; if (!isFinite(v) || !veq(v, tv)) return;
            /* دورِ ۲۹ (C89؛ D29-11 «پس‌اندازم ۱۸ میلیونه» = «۱۵۰ هزار» × ۱۲): بزرگیِ هر دو سو شمرده می‌شود — هم‌رقمی در مقیاسِ دیگر رابطه نیست */
            if (!plain && mul && op[0] !== "^") { var cm29 = mag27(c) || 1, xm29 = x.q ? (function () { var z = numOccs(dTxt27).filter(function (o) { return veq(o.v, x.q.a); })[0]; var m = z && /^[\s‌]*(هزار|میلیون|میلیارد)/.exec(dTxt27.slice(z.e, z.e + 14)); return m ? (m[1] === "هزار" ? 1e3 : m[1] === "میلیون" ? 1e6 : 1e9) : 1; })() : (x.d && x.d.mag) || 1, ym29 = y.ri != null && y.mag27 ? (function () { var yo = occ.filter(function (o) { return o.ri === y.ri && veq(o.v, y.v); })[0]; return yo ? mag27(yo) || 1 : 1; })() : 1;
              if ((cm29 > 1 || xm29 > 1 || ym29 > 1) && !(cm29 === 1 && (xm29 === 1 || ym29 === 1) && !(xm29 > 1 && ym29 > 1))) { var vs29 = op[1](xv * xm29, yv * ym29); if (!isFinite(vs29) || !veq(vs29, tv * cm29)) return; } }
            if (dbg && !plain) dbg.push({ imp: c.raw, k: RC[c.ri].k, x: x.v, op: op[0], y: y.v, tier: tier });
            if (x.re == null || y.re == null) { res.push(null); return; } var nv = op[1](mul && x.pct ? x.re / 100 : x.re, mul && y.pct ? y.re / 100 : y.re); res.push(isFinite(nv) ? outV25(mul ? nv : (c.pct ? nv / 100 : nv), c, false) : null); }); }); });
      return res; };
    /* (ب) واژهٔ خودِ جمله */
    var wordRel = function (c) { var rc = RC[c.ri], T = rc.t, SN = sents25(T), z = SN[c.sent] || [0, T.length], pv = rc.O.filter(function (q) { return q.pos < c.pos; }).pop(), before = T.slice(Math.max(z[0], pv ? pv.ue : 0, c.s - 40), c.s), after = T.slice(c.ue, c.ue + 24), res = [];
      var inS = rc.O.filter(function (q) { return q.sent === c.sent && q.pos < c.pos && !q.struct; }), two = rc.R.filter(function (r) { return r.two && r.two[0] && r.two[1] && r.two[0].sent === c.sent && r.s < c.s; }).pop();
      var sq = /(?:^|[^آ-ی])مربع/.test(T.slice(z[0], c.s).replace(/متر[\s‌]*مربع/g, "")), one = inS.filter(function (q) { return q.root || q.der; });
      var per = /محیط(?:ِ|ش)?[\s‌:]*(?:حدودِ?[\s‌]*)?$/.test(before), ar = /مساحت(?:ِ|ش)?[\s‌:]*(?:حدودِ?[\s‌]*)?$/.test(before), prs = /^[\s‌]*جفت/.test(after);
      var tryF = function (f, ops, name) { var v0 = f(ops.map(curV)); if (!isFinite(v0) || !veq(v0, c.v)) return; if (!ops.some(isStaleOp)) return; var nv = ops.map(newV); res.push({ re: nv.some(function (x) { return x == null; }) ? null : outV25(f(nv), c, false), name: name }); };
      if (per && two) tryF(function (a) { return 2 * (a[0] + a[1]); }, two.two, "محیط = ۲ × (طول + عرض)"); else if (per && sq) one.forEach(function (q) { tryF(function (a) { return 4 * a[0]; }, [q], "محیطِ مربع = ۴ × ضلع"); });
      if (ar && two) tryF(function (a) { return a[0] * a[1]; }, two.two, "مساحت = طول × عرض"); else if (ar && sq) one.forEach(function (q) { tryF(function (a) { return a[0] * a[0]; }, [q], "مساحتِ مربع = ضلع × ضلع"); });
      if (prs) occ.filter(function (q) { return (q.root || q.der) && q.pos < c.pos; }).forEach(function (q) { tryF(function (a) { return a[0] * (a[0] - 1) / 2; }, [q], "شمارِ جفت‌ها = n(n−۱)÷۲"); });
      /* دورِ ۲۹ (C157 و قرنطینهٔ C89؛ بانکِ R26 #56 «جدول ۱۴۴ خانه دارد · نصفش ۷۲ تا»): «نصفش / دو برابرش» واژهٔ خودش است — مرجعش حاصلِ درست پیش از آن (همین رکورد یا رکوردِ پیشین)، نه هر عدد */
      var hw29 = /نصف(?:ش|ِش|ه|ِ)?[\s‌]*$/.test(before) ? 0.5 : /(?:دو|۲)[\s‌]*برابر(?:ش|ِش)?[\s‌]*$/.test(before) ? 2 : 0;
      if (hw29) { var kp29 = String(RC[c.ri].k).split(":")[0], pr29 = -1; for (var ri29 = c.ri - 1; ri29 >= 0 && pr29 < 0; ri29--) if (String(RC[ri29].k).split(":")[0] === kp29 && RC[ri29].O.some(function (q) { return !q.word; })) pr29 = ri29;
        var ant29 = occ.filter(function (q) { return q !== c && q.pos < c.pos && (q.ri === c.ri || q.ri === pr29) && !q.word; }).pop();
        if (ant29 && !isStaleOp(ant29)) ant29 = occ.filter(function (q) { return q !== c && q.pos < c.pos && veq(q.v, ant29.v) && (q.der || q.root); }).pop() || ant29;   /* بازگفتِ همان حاصل («۱۴۴ خانه» ِ داده) */
        if (ant29) tryF(function (a) { return a[0] * hw29; }, [ant29], hw29 === 2 ? "دو برابرِ «" + ant29.raw + "»" : "نصفِ «" + ant29.raw + "»"); }
      return res.filter(function (r, i, X) { return X.findIndex(function (y) { return y.re === r.re && y.name === r.name; }) === i; }); };
    /* رکوردی که خودش نتیجه است: فقط وقتی یک عدد دارد («۲٫۴ لیتر رب»، «۷۸ جفت نقطه») — پیامِ بلندِ نتیجه نشانِ حاصل می‌خواهد */
    var ROLE = function (o) { return o.zone === "role" && RC[o.ri].O.filter(function (q) { return !q.struct; }).length === 1; };
    /* دورِ ۲۶ (Q2، A26-15 s07 «تفاضل‌ها ۵، ۴، ۳، ۱ شدن» پس از ✏️ ِ قدها؛ بانکِ R26 #47): واژهٔ خودش رابطه را نام برده — فهرستِ پس از «تفاضل/اختلاف» تفاضلِ دو عضوِ پیاپیِ فهرستی است که پیش‌تر
       نوشته (هر جای مسئله). هر تفاضل فقط به دو عضوِ خودش وابسته است: عضوِ اصلاح‌شده ⇒ همان دو تفاضل، با حسابِ دقیق؛ تفاضلی که هیچ عضوش عوض نشد هرگز. */
    var LSEP26 = /^[\s‌]*(?:[،,]|و)[\s‌]*$/, LISTS26 = []; RC.forEach(function (rc) { var cur = []; rc.O.forEach(function (o, i) { if (o.struct || o.word) { if (cur.length > 2) LISTS26.push(cur); cur = []; return; } var pv = cur[cur.length - 1];
        if (pv && LSEP26.test(rc.t.slice(pv.e, o.s))) cur.push(o); else { if (cur.length > 2) LISTS26.push(cur); cur = [o]; } }); if (cur.length > 2) LISTS26.push(cur); });
    var DIFFS26 = []; RC.forEach(function (rc) { var re = /تفاضل|اختلاف‌?ها|اختلافِ?[\s‌]*(?:هر|دو)/g, m; while ((m = re.exec(rc.t))) { var z = sents25(rc.t).filter(function (q) { return m.index >= q[0] && m.index < q[1]; })[0] || [0, rc.t.length], L = [];
        rc.O.forEach(function (o) { if (o.s < m.index || o.s >= z[1] || o.struct || o.word) return; var pv = L[L.length - 1]; if (!pv || LSEP26.test(rc.t.slice(pv.ue != null && pv.ue > pv.e && !/[،,]/.test(rc.t.slice(pv.e, pv.ue)) ? pv.e : pv.e, o.s))) L.push(o); });
        if (L.length < 2) continue; var src = null;
        LISTS26.forEach(function (S0) { if (src || S0[0].pos >= L[0].pos || S0.length < L.length + 1) return; for (var k = 0; k + L.length < S0.length && !src; k++) { var ok = true; for (var j = 0; j < L.length && ok; j++) ok = veq(Math.abs(S0[k + j + 1].v - S0[k + j].v), L[j].v); if (ok) src = S0.slice(k, k + L.length + 1); } });
        if (src) L.forEach(function (c, j) { c.diffOf = [src[j], src[j + 1]]; c.mark = true; DIFFS26.push(c); }); } });
    /* دورِ ۲۷ (R2، بانکِ R27 #86 «۲۰ درصد اضافه برای برش: ۳٫۶ × ۱٫۲ = ۴٫۳۲»): ضریبِ «۱ ± درصد» در همان جمله‌ای که درصدِ اصلاح‌شده آمده همان درصد است (۱٫۲ = ۱ + ۲۰٪ ⇒ ۱٫۲۵) —
       رابطهٔ نوشته‌شدهٔ همان جمله؛ «۱٫۲» ِ جملهٔ دیگر («هر کارتن ۱٫۲ مترمربع») هرگز */
    occ.forEach(function (o) { if (o.root || o.struct || o.pct || o.der || o.word || o.u) return; var pr = RC[o.ri].O.filter(function (q) { return q.sent === o.sent && q.pct && q.root && q.root.st === "old" && !q.root.q.nore; })[0]; if (!pr) return; var q = pr.root.q;
      [[1, "+"], [-1, "−"]].forEach(function (sg) { if (o.der || !veq(o.v, 1 + sg[0] * q.a / 100)) return; push(o, +(1 + sg[0] * q.b / 100).toPrecision(10), false, "۱ " + sg[1] + " «" + pr.raw + "»", true); if (o.der) o.der.loc27 = { ri: o.ri, sent: o.sent }; }); });
    var REM29 = []; RC.forEach(function (rc) { var T = rc.t; rc.O.forEach(function (c) { if (c.struct || c.word || c.root) return; if (!/^[\s‌]*(?:[آ-ی]{1,8}[\s‌]+)?(?:می[\s‌]*مونه|می[\s‌]*ماند|اضافه[\s‌]*می[\s‌]*(?:اد|آید|یاد)|زیاد[\s‌]*میاد)/.test(T.slice(c.ue != null ? c.ue : c.e, (c.ue != null ? c.ue : c.e) + 24))) return;
        var r = rc.O.filter(function (q) { return q.rel && q.rel.res === q && (q.sent === c.sent || q.sent === c.sent - 1) && q.pos < c.pos; }).pop(); if (!r) return;
        var nd = null; RC.forEach(function (rc2) { if (nd) return; rc2.O.forEach(function (q) { if (nd || q === r || q === c || q.struct) return; if (/^[\s‌]*(?:[آ-ی]{1,8}[\s‌]+)?لازم/.test(rc2.t.slice(q.ue != null ? q.ue : q.e, (q.ue != null ? q.ue : q.e) + 16)) && veq(r.v - q.v, c.v)) nd = q; }); });
        if (nd) REM29.push({ c: c, r: r, need: nd.v, nraw: nd.raw }); }); });
    for (var pass = 0, grew = true, t4 = false; pass < 12 && (grew || !t4); pass++) { if (!grew) t4 = true; grew = false;
      /* دورِ ۲۹ (R2 correction، C162 «A remainder clause computed from a corrected factor is a C89 dependant of it»؛ بانکِ R29 #92 «۲۰ متر لازمه … ۸ × ۳ = ۲۴، ۴ متر می‌مونه»):
         بندِ «N می‌مونه / اضافه میاد» درست پس از حاصلِ نوشتهٔ همان جمله، وقتی نیازِ «M … لازمه» در همان نوشته است و حاصل − نیاز = N — رابطهٔ نوشته‌شده است، با مقدارِ جاری بازحساب می‌شود */
      REM29.forEach(function (z) { var c = z.c, r = z.r; if (c.der || c.root || !isStaleOp(r)) return; var nr = newV(r), re = nr == null ? null : outV25(nr - z.need, c, false); if (re != null && veq(re, c.v)) return; push(c, re, re == null, "«" + r.raw + "» − «" + z.nraw + "»", true); grew = true; });
      DIFFS26.forEach(function (c) { if (c.der || c.root || c.fresh27 || (ord27 && ord27.preAt && RC[c.ri].at && RC[c.ri].at < ord27.preAt && RC[c.ri].zone !== "given")) return; var a = c.diffOf[0], b = c.diffOf[1]; if (!isStaleOp(a) && !isStaleOp(b)) return; var na = newV(a), nb = newV(b), re = na == null || nb == null ? null : outV25(Math.abs(nb - na), c, false);
        if (re != null && veq(re, c.v)) { c.given = true; return; } c.root = null; push(c, re, re == null, "تفاضلِ «" + a.raw + "» و «" + b.raw + "»", true); grew = true; });
      occ.forEach(function (c) {
        if (c.pos <= firstOld || c.root || c.struct || c.der || c.fresh27) return;   // دورِ ۲۷ (C47): نوشته با مقدارِ درست
        /* دورِ ۲۷ (R2، C47؛ D27-24 s37 گام‌های فرمِ «بر ۴ … ۷۲ یا ۷۶» که پیش از «رقمِ اول ۴» نوشته شدند): عددِ رکوردی که پیش از نخستین پیامِ داده نوشته شد از آن ساخته نشده است */
        if (ord27 && ord27.preAt && RC[c.ri].at && RC[c.ri].at < ord27.preAt && RC[c.ri].zone !== "given") return;
        /* (الف) حاصلِ نوشتهٔ همین رکورد */
        if (c.rel && c.rel.res === c) { var r = c.rel, vOld = r.ev(curV);
          if (eqR25(vOld, c, r.approx) && r.ops.some(isStaleOp)) { var mem30 = Q30 ? member30(r, c) : null, vNew = mem30 ? mem30.v : r.ev(newV), rounded = !veq(vOld, c.pct ? c.v / 100 : c.v), re = isFinite(vNew) && !dupSum(r) ? outV25(vNew, c, rounded) : null;
            if (re != null && !mem30 && r.ops.some(orph35)) { re = null; c.blk35 = true; }   // دورِ ۳۵ (A34-5): عملوندِ بی‌خاستگاه ⇒ بی عدد
            if (re != null && veq(re, c.v)) { (items.same35 = items.same35 || []).push({ k: RC[c.ri].k, v: c.v }); return; } push(c, re, re == null, mem30 ? mem30.t + " (به‌جای «" + r.txt + "»)" : r.txt, true);
            /* دورِ ۲۷ (R2، بانکِ R27 #79): گردکردن به رقم‌های خودِ او نشان‌دار است («≈»)، نه عددِ دقیق‌نما */
            if (rounded && re != null && isFinite(vNew) && !veq(re, c.pct ? vNew * 100 : vNew)) { var it27 = items[items.length - 1]; if (it27 && it27.pos === c.pos) it27.rd = true; }
            grew = true; return; }
          if (eqR25(vOld, c, r.approx)) { c.given = true; return; }                           // حاصلِ عبارتی که مقدارِ اصلاح‌شده در آن نیست
          /* دورِ ۲۶ (Q2، U38 s17 «… × ۰٫۸ = ۱۹ متر»): عددِ صحیحی که گردشدهٔ همان عبارت است حاصلِ همان عبارت است (با همان گردکردن) */
          if (!c.pct && Number.isInteger(c.v) && isFinite(vOld) && veq(Math.round(vOld), c.v)) { if (r.ops.some(isStaleOp)) { var vN3 = r.ev(newV), reR = isFinite(vN3) && !dupSum(r) ? Math.round(vN3) : null; if (reR != null && veq(reR, c.v)) return; push(c, reR, reR == null, r.txt, true); grew = true; return; } c.given = true; return; }
          /* دورِ ۲۶ (Q2): خارج‌قسمتِ صحیحِ نوشتهٔ خودش («۱۰۲ ÷ ۶۰ میشه ۱ و خرده‌ای») — همان عبارت، بخشِ صحیح */
          if (!c.pct && Number.isInteger(c.v) && isFinite(vOld) && veq(Math.floor(vOld + 1e-9), c.v)) { if (r.ops.some(isStaleOp)) { var vN2 = r.ev(newV), reF = isFinite(vN2) ? Math.floor(vN2 + 1e-9) : null; if (reF != null && veq(reF, c.v) || c.zone === "ctx") return; push(c, reF, reF == null, r.txt, false); grew = true; return; } c.given = true; return; } }
        /* (الف۳) دورِ ۲۶ (Q2): تبدیلِ واحدِ همان کمیت («6131 ثانیه، حدودِ ۱۰۲ دقیقه») — عددِ اول کهنه ⇒ این هم، با همان ضریب و همان گردکردنِ خودش */
        if (c.diffOf) return;                                                                  // تفاضلِ نام‌برده: فقط با دو عضوِ خودش
        if (c.conv) { var cx = c.conv.x; if (dbg) dbg.push({ conv: c.raw, x: cx.raw, st: isStaleOp(cx) }); if (isStaleOp(cx)) { var nx26 = newV(cx), re26 = nx26 == null ? null : outV25(nx26 * c.conv.k, c, c.conv.rounded); if (re26 != null && veq(re26, c.v)) return; push(c, re26, re26 == null, "تبدیلِ واحدِ «" + cx.raw + "»", true); grew = true; return; } c.given = true; return; }
        if (c.twin || c.twinOf) return;                                                        // کمیتِ مستقلِ هم‌مقدار با دادهٔ اصلاح‌شده — هرگز کهنه
        if (c.meas) return;                                                                    // سنجیده/دیده — داده است، نه حاصل
        /* بازگفتِ عددی که کهنگی‌اش ثابت شده (هر جا، مگر دادهٔ بی‌نشان پیش از آن) */
        var d0 = derOf(c); if (d0 && !c.given && !(c.zone === "given" && !c.mark && c.pos < d0.pos) && !c.kind && !givenOf(c) && !indep(c)) { push(c, d0.re, d0.re == null, d0.rel || "", false); grew = true; return; }
        if (givenOf(c)) return;
        if (c.zone === "work" && !c.coef && !c.kind && !c.word && chain26(c)) { c.chain = true; push(c, null, true, "", true); grew = true; return; }   // دورِ ۲۶ (Q2): زنجیرهٔ معادلهٔ نمادین ⇒ پرسش
        /* دورِ ۲۶ (Q2، B26·D4 aB3 «… حقوق ۱۸ ضربدر ۱.۲ = ۲۱.۶. کسری ۵.۷ میلیون.»): زنجیرهٔ حاصل‌های نوشتهٔ خودش — عددِ نخستِ جمله‌ای که درست پس از جمله‌ای با دو حاصلِ نوشته
           (پس از «=») می‌آید و دقیقاً یک عمل از آن دو حاصل است، که دست‌کم یکی‌شان کهنه است (۲۷٫۳ − ۲۱٫۶ = ۵٫۷ ⇒ ۲۷٫۳ − ۲۲٫۸ = ۴٫۵). هر دو عملوند حاصلِ نوشتهٔ همان پیام‌اند،
           نه هم‌رقمی از جای دیگر؛ حاصلی که هیچ عملوندش کهنه نیست هرگز. */
        if (!c.opnd && !c.mark && !c.rel && c.sent > 0 && !RC[c.ri].O.some(function (q) { return q !== c && q.sent === c.sent && q.pos < c.pos && !q.struct; })) {
          var PR26 = RC[c.ri].O.filter(function (q) { return q.sent === c.sent - 1 && q.rel && q.rel.res === q; }), hit26 = null;
          PR26.forEach(function (a) { PR26.forEach(function (b2) { if (hit26 || a === b2 || !(isStaleOp(a) || isStaleOp(b2))) return;
            [["-", function (x, y) { return x - y; }], ["+", function (x, y) { return x + y; }], ["*", function (x, y) { return x * y; }], ["/", function (x, y) { return x / y; }]].forEach(function (op) {
              if (hit26 || (op[0] === "+" || op[0] === "*") && a.pos > b2.pos) return; if (!veq(op[1](a.v, b2.v), c.v)) return; var na = newV(a), nb = newV(b2); hit26 = { re: na == null || nb == null ? null : outV25(op[1](na, nb), c, false), t: "«" + a.raw + "» " + op[0] + " «" + b2.raw + "»" }; }); }); });
          if (hit26) { if (hit26.re != null && veq(hit26.re, c.v)) return; push(c, hit26.re, hit26.re == null, hit26.t, true); grew = true; return; } }
        if (c.opnd || c.zone === "t1" || !(c.mark || ROLE(c))) return;
        if (c.kind) return;
        /* دورِ ۲۶ (Q2): عددِ پیامِ زمینه فقط با رابطهٔ نوشته‌شدهٔ خودش (عبارت، تبدیلِ واحد، بازگفت) کهنه می‌شود — رابطهٔ حدسیِ یک‌عملی (رده‌های ج و د) در متنِ آزادِ گفت‌وگو تصادف می‌سازد */
        if (c.zone === "ctx") { /* دورِ ۲۶ (Q2، بانکِ R26 #52 «هر دور ۲۵ دقیقه‌ست، ۴ دور یعنی ۱۰۰ دقیقه»): در پیامِ خودش فقط جمله‌ای که خودِ مقدارِ اصلاح‌شده در آن است — یک عمل با همان مقدار و عددی از همان جمله */
          var rs26 = RC[c.ri].O.filter(function (q) { return q !== c && q.sent === c.sent && q.pos < c.pos && q.root && q.root.st === "old"; }); if (!rs26.length) return;
          var ratC29 = !!(c.opnd || c.run) || /^[\s‌]*(?:تا[\s‌]+)?(?:می[\s‌]*مونه|کم[\s‌]*میاد|اضافه[\s‌]*میاد)/.test(RC[c.ri].t.slice(c.ue != null ? c.ue : c.e, (c.ue != null ? c.ue : c.e) + 20));
          var cc = ratC29 || /^[\s‌]*(?:تا[\s‌]+)?(?:می[\s‌]*مونه|کم[\s‌]*میاد|اضافه[\s‌]*میاد)/.test(RC[c.ri].t.slice(c.ue != null ? c.ue : c.e, (c.ue != null ? c.ue : c.e) + 20)) ? [] : implicit(c, 3).filter(function () { return true; }).map(function (z) { return { re: z }; });   // دورِ ۲۹ (C89): نه عاملِ عبارتِ خودش، نه بندِ باقی‌مانده
          /* دورِ ۲۶ (Q2، A26-34 tA1 «… یعنی ۲۶٫۵ لیتر. … دبیش دقیقه‌ای ۲ لیتره، پس روزی حدودِ ۱۳ دقیقه»): یک عمل میانِ همان مقدارِ کهنهٔ این جمله و حاصلی که خودش پیش‌تر در همین پیام
             گفت (پس از «=»/«یعنی»)؛ با واژهٔ تقریب پیش از عدد («حدودِ»، «تقریباً»، «≈») گردکردنِ ضرب/تقسیمِ خودش پذیرفته است (C16) و مقدارِ تازه هم گرد می‌شود (۲۶٫۵ ÷ ۱٫۶ ≈ ۱۷) */
          if (!cc.length && !ratC29) { var ap26 = /(?:حدود[ِ]?|تقریباً|تقریبا|≈|~)[\s‌]*$/.test(RC[c.ri].t.slice(Math.max(0, c.s - 14), c.s)), WR26 = RC[c.ri].O.filter(function (q) { return q !== c && q.pos < c.pos && q.sent <= c.sent && (q.rel && q.rel.res === q || q.mark && !q.opnd && !q.word) && !q.root && !isStaleOp(q); });
            rs26.forEach(function (a) { WR26.forEach(function (b2) { [[function (x, y) { return y / x; }, "÷", "r/"], [function (x, y) { return x * y; }, "×", "*"], [function (x, y) { return y - x; }, "−", "r-"], [function (x, y) { return x + y; }, "+", "+"]].forEach(function (op) {
              if (!dimOk(op[2], fam25(a) || ufam(a.root.q.u), fam25(b2), fam25(c))) return;   // دورِ ۲۷ (R2، D27-11 pwD1 «۱۷ دقیقه = ۱۷۰ ÷ ۱۰ ثانیه»): همان سنجهٔ بُعد
              var v0 = op[0](a.v, b2.v); if (!isFinite(v0) || !(veq(v0, c.v) || ap26 && /[÷×]/.test(op[1]) && Number.isInteger(c.v) && !veq(v0, c.v) && veq(Math.round(v0), c.v))) return; var na = newV(a), nb = newV(b2); if (orph35(a) || orph35(b2)) { c.blk35 = true; na = null; } var v1 = na == null || nb == null ? null : op[0](na, nb);
              cc.push({ re: v1 == null || !isFinite(v1) ? null : ap26 && !veq(v0, c.v) ? Math.round(v1) : outV25(v1, c, false) }); }); }); }); }
          if (!cc.length || cc.some(function (z) { return z.re != null && veq(z.re, c.v); })) return;
          var o26 = cc.every(function (z) { return z.re != null && veq(z.re, cc[0].re); }) ? cc[0].re : null; push(c, o26, o26 == null, "", true); grew = true; return; }        /* (الف۲) عبارتِ نوشته در رکوردِ دیگر با همین مقدار */
        var cand = []; RC.forEach(function (rc) { rc.R.forEach(function (r2) { if (r2.res && !veq(r2.res.v, c.v)) return; if (!r2.ops.some(isStaleOp)) return; var v0 = r2.ev(curV); if (!veq(v0, c.pct ? c.v / 100 : c.v)) return; var v1 = r2.ev(newV); if (r2.ops.some(orph35)) { c.blk35 = true; v1 = NaN; } cand.push({ re: isFinite(v1) ? outV25(v1, c, false) : null, name: r2.txt }); }); });
        var tierName = cand.length ? cand[0].name : "";
        if (!cand.length) { cand = wordRel(c); tierName = cand.length ? cand[0].name : ""; }
        /* دورِ ۲۷ (R2، C47/C66): رده‌های (ج) و (د) می‌مانند (زنجیرهٔ نوشتهٔ او میانِ جمله‌ها و پیام‌ها؛ برداشتنشان نُه ورودیِ بانک‌های R24–R26 را می‌شکست) — ولی رکوردی که پیش از
           نخستین پیامِ داده نوشته شد هرگز نامزد نیست (پایینِ همین حلقه، pre27c)؛ D27-30 اکنون از عبارتِ نوشتهٔ «√(۱۵² + ۸²)» (ردهٔ الف) پیش از آن جواب می‌گیرد. */
        /* دورِ ۲۷ب (leftovers؛ C27-23 pwC1 «… ۱۹٫۸ ÷ ۲٫۱ ≈ ۹٫۴ ⇒ ۱۰ پنل»، «۲ ⇒ ۲٫۵ هکتار» ⇒ «۱۰ ⇒ ۱۲٫۵» از ردهٔ (د) «۱۰ = ۲ × ۵»): عددی که خودِ متن آن را گردِ/بازگفتِ حاصلِ یک
           عبارتِ نوشته نشان می‌دهد («حاصل ⇒ / یعنی / ≈ عدد») وابستگیِ نوشته‌شده‌اش را دارد — همان حاصل؛ رابطهٔ حدسیِ یک‌عملی (رده‌های ج و د) جای آن را نمی‌گیرد (C47).
           اگر آن حاصل کهنه است، قاعدهٔ «گردشده» (پایین) می‌پرسد؛ وگرنه کهنه نیست. نُه ورودیِ بانک‌های R24–R26 که به رده‌های (ج)/(د) تکیه دارند این شکل را ندارند. */
        var wr27 = false; try { var Oc27 = RC[c.ri].O.filter(function (q) { return q !== c && !q.word && (q.ue != null ? q.ue : q.e) <= c.s; }), q27 = Oc27[Oc27.length - 1];
          wr27 = !!q27 && !!q27.rel && q27.rel.res === q27 && /^[\s‌]*(?:⇒|=>|→|یعنی|≈)[\s‌]*$/.test(RC[c.ri].t.slice(q27.ue != null ? q27.ue : q27.e, c.s)); } catch (e) { wr27 = false; }
        /* دورِ ۲۹ (R2 correction، C89 «Scaling a number by the ratio of a correction is never a proposal»؛ D29-11 tD1 «۱۸ ⇒ ۱۵، ۲ ⇒ ≈ ۱٫۶۷، ۶ ⇒ ۵» = ۲۷۰۰ ÷ ۱۸۰ …؛ B29·D13 nB2 «۶ ⇒ ۶٫۴»):
           رده‌های (ج) و (د) — رابطهٔ یک‌عملیِ حدسی میانِ هر دو عددی که حاصلشان این عدد است — وابستگیِ ثبت‌شده نیستند: ضرب/تقسیمشان دقیقاً «ضربِ عدد در نسبتِ اصلاح» است و جمع/تفریقشان هم‌رقمی.
           قرنطینه (A.LIVE_R29_QUARANTINE_C89، docs/overhaul/REMOVAL_CANDIDATES.md)، نه پس‌افتاده: عددی که فقط از این راه به داده می‌رسید نه کهنه می‌شود نه پیشنهاد می‌گیرد. */
        /* … ولی رابطه‌ای که خودش با واژه نوشت می‌ماند (بانکِ R26 «صدی ۸ لیتر می‌سوزونه، پس ۳۳٫۶ لیتر»): عددی که خودش عملوندِ عبارتی نیست و پس از «پس/میشه/یعنی» ِ همان جمله آمده،
           با عملوندهایی که پیش از آن در همان جمله نوشت — بازحسابِ دقیقِ نوشتهٔ خودش، نه حلِ یک حاصل برای یکی از عامل‌هایش («۱۸ = ۲۷۰۰ ÷ ۱۵۰») */
        var anch29 = !c.opnd && !c.run && (function () { var T29 = RC[c.ri].t, pv = RC[c.ri].O.filter(function (q) { return q !== c && q.sent === c.sent && q.pos < c.pos && !q.struct; }).pop(); return !!pv && /(?:^|[\s‌،,])(?:پس|میشه|می[\s‌]*شه|می[\s‌]*شود|یعنی)(?=[\s‌]|$)/.test(T29.slice(pv.ue != null ? pv.ue : pv.e, c.s)); })();
        /* راهِ نسبت (C89) دقیقاً دو شکل دارد و همان دو قرنطینه‌اند (A.LIVE_R29_QUARANTINE_C89.shapes): (الف) عددی که خودش عاملِ عبارتِ نوشتهٔ اوست («۱۸ × ۱۵۰ هزار = …») —
           حلِ حاصل برای یکی از عامل‌ها («۱۸ ⇒ ۱۵ = ۲۷۰۰ ÷ ۱۸۰»، «۲ ⇒ ≈ ۱٫۶۷») ضربِ آن عامل در نسبتِ اصلاح است؛ (ب) بندِ باقی‌مانده («۶ تا می‌مونه») که رابطه‌اش را C141/C162 می‌خوانند،
           نه رابطهٔ حدسی («۶ ⇒ ۵ = ۹۰۰ ÷ ۱۸۰»). رده‌های (ج)/(د) برای بقیه می‌مانند (بانک‌های R24–R26: «صدی ۸ … پس ۳۳٫۶»، «۸٪ آن رب ⇒ ۲٫۴»، «محیط ۲۶») */
        var rat29 = !!(c.opnd || c.run) || /^[\s‌]*(?:تا[\s‌]+)?(?:می[\s‌]*مونه|می[\s‌]*ماند|کم[\s‌]*میاد|اضافه[\s‌]*میاد)/.test(RC[c.ri].t.slice(c.ue != null ? c.ue : c.e, (c.ue != null ? c.ue : c.e) + 20));
        /* دورِ ۳۳ (stale33، §10.2 «can be computed from ≠ was computed from»؛ A33-16 A s04 «دو سال خیلی دیره» ⇒ «۲ ⇒ ۳» = ۸ ÷ ۴؛ C32-5/C32-7 s23؛ R33-D-14 tD3 «۷ ⇐ ۸» ⇒ ۱۴ عددِ سراسری):
           رابطهٔ یک‌عملیِ حدسی میانِ دو عددِ هر جای مسئله (ردهٔ د) و میانِ جمله‌ها (ردهٔ ج ِ بی‌لنگر) وابستگیِ **ثبت‌شده** نیست — صفحه از هم‌رقمی تصمیم می‌گرفت که این عدد از داده ساخته شده.
           قرنطینه فقط ردهٔ (د) است (رابطهٔ حدسی میانِ دو عددِ **هر جای** مسئله، میانِ رکوردها)؛ ردهٔ (ج) — زنجیرهٔ نوشتهٔ خودش در همان پیام — می‌ماند، چون برداشتنش هفت موردِ بانک‌های R24–R27b را شکست («۹۸ خانه می‌ماند»، «۸٪ آن رب»، «در ۱۸ ماه، یعنی ماهی ۵»). بی وابستگیِ ثبت‌شده ⇒ نه نشانِ کهنه، نه پرسش. قرنطینهٔ راهِ پیشین: Q31.S33_IMPL. */
        var IMPL33 = !!(A.Q31 && A.Q31.S33_IMPL);
        var imp27 = false; if ((Q29C89.on || !rat29 || anch29) && !cand.length && !wr27) { cand = implicit(c, 3, false, rat29 && !Q29C89.on).map(function (z) { return { re: z }; }); }   // ردهٔ (ج): رابطه‌ای که خودش در همان پیام/جملهٔ پیوسته نوشت (بانک‌های R24–R26) — می‌ماند
        if ((Q29C89.on || !rat29) && !cand.length && t4 && !wr27 && IMPL33) { cand = implicit(c, 4).map(function (z) { return { re: z }; }); }
        if (dbg) dbg.push({ v: c.v, k: RC[c.ri].k, cand: cand });
        /* دورِ ۲۶ (Q2، D25-19 s36 «۰٫۱×۲۰ + ۰٫۲۵×ح = ۰٫۱۵(۲۰+ح) ⇒ ۰٫۱ح = ۱ ⇒ ح = ۱۰»): نتیجهٔ یک زنجیرهٔ «⇒» که معادلهٔ نمادینِ آغازش مقدارِ کهنه را دارد به آن وابسته است؛ صفحه جبر را حساب نمی‌کند ⇒ می‌پرسد */
        /* دورِ ۲۶ (Q2، s17 «۲۴ × ۰.۷ = ۱۶.۸ مترمکعب، پس یه مخزن بتنی ۱۷ مترمکعبی»): عددِ صحیحی که گردِ بالا/پایینِ یک حاصلِ کهنهٔ هم‌جنس در همان پیام است از آن برداشته شده — انتخابِ خودِ اوست، صفحه عدد پیشنهاد نمی‌کند، می‌پرسد */
        if (!cand.length && !c.pct && Number.isInteger(c.v)) { var hm = homeOf(c.ri), prv = c.ri - 1; while (prv >= 0 && RC[prv].zone === "ctx") prv--;
          var src26 = occ.filter(function (q) { return q !== c && q.der && before26(q, c, hm) && (q.ri === c.ri || q.ri === hm || (q.ri === prv && RC[c.ri].zone === "role" && RC[prv].zone === "role")) && (famU25(q) === famU25(c) || !famU25(q)) && !Number.isInteger(q.v) && (veq(Math.ceil(q.v), c.v) || veq(Math.floor(q.v), c.v)); })[0];
          if (src26) { push(c, null, true, "گردشدهٔ «" + src26.raw + "»", true); grew = true; return; } }
        if (!cand.length) return;
        if (cand.some(function (z) { return z.re != null && veq(z.re, c.v); })) return;                 // با مقدارِ درست همان می‌ماند ⇒ اثر نمی‌گیرد
        var one = !imp27 && cand.every(function (z) { return z.re != null && veq(z.re, cand[0].re); }) ? cand[0].re : null;
        push(c, one, one == null, one != null ? tierName : "", true); c.der.rel = one != null ? tierName : ""; grew = true;
      });
    }
    if (opt.info) opt.info.occ = occ.map(function (o) { o.rk = RC[o.ri].k; return o; });
    var real = items.filter(function (it) { return !/^(?:msg|priorq):/.test(it.k); });
    var out35 = items.filter(function (it) { if (/^priorq:/.test(it.k)) return false; if (!/^msg:/.test(it.k)) return true; return !opt.noCtx && !real.some(function (y) { return veq(y.v, it.v); }); })
      .filter(function (it, i, X) { return !/^msg:/.test(it.k) || X.findIndex(function (y) { return /^msg:/.test(y.k) && veq(y.v, it.v) && y.re === it.re; }) === i; }).sort(function (a, b) { return a.pos - b.pos; });
    if (A.E37 && A.E37.on() && A.E37.verifyItems) out35 = A.E37.verifyItems(out35, RC, items, pairs);   // engine37b E9: a number only from her written derivation with verified operands
    out35.same35 = items.same35 || []; return out35;   // دورِ ۳۵ (C32-5): «با ورودی‌های جاری همان می‌ماند» برای props29
  }
  /* ---- دورِ ۲۵ (P4؛ D25-18 «تحویل ۸ ⇐ ۱۰ صبح» کنارِ برهانِ حجم، B25·D10 «۱۶ ⇐ ۱۸ هفته» کنارِ وزن‌کشی، C25-8 ✏️ شکر/کره کنارِ حدسِ «۱٫۷۵ برابر»): «این حکم/حدس/نتیجه بر مقدارِ
     اصلاح‌شده بنا بود؟» — yes: عددی از آن با رابطهٔ شناخته از مقدارِ پیشین آمده؛ no: (۱) مقدارِ اصلاح‌شده ساعت/تاریخ/برچسب است و رابطه‌ای نیست، (۲) خودِ او حسابِ آن عدد را نوشته و
     مقدارِ اصلاح‌شده در آن حساب نیست (پایهٔ نوشته)، (۳) جنسِ عددهایش (واحد یا واژهٔ پس از عدد: «کیلو» ≠ «هفته»، «میلیون» ≠ «ماه») با مقدارِ اصلاح‌شده یکی نیست؛ unknown: هیچ‌کدام —
     فراخوان همان فرضِ پیشین («بر همهٔ داده‌ها بناست») را نگه می‌دارد. opt = { src: متنِ پیامی که مقدارِ پیشین در آن بود, ctx: نوشته‌های خودش (برای حسابِ نوشته) } */
  var CLSSTOP25 = /^(?:تا|تای|تایی|تاشو|و|در|از|که|است|هست|بود|بودیم|نبود|نیست|نه|هم|رو|را|با|به|یا|ولی|اما|پس|شد|میشه|می‌شه|می|بار|برابر|تقسیم|ضرب|ضربدر|منهای|بعلاوه|یعنی|برای|هر|این|آن|اون|دیگه|دیگر|بیشتر|کمتر|اضافه|کم|داریم|دارم|دارد|داره|گرفتم|کردم|زدم|می‌خواد|میخواد)$/;
  function cls25(T, o) { var f = fam25(o); if (f) return f; var m = /^[\s‌]*([آ-یء]{2,})/.exec(String(T).slice(o.ue != null ? o.ue : o.e)); if (!m) return ""; var w = canTok(nz(m[1]).replace(/ی$/, "")); return CLSSTOP25.test(w) || CLSSTOP25.test(m[1]) ? "" : w; }
  A.liveRestsOn = function (span, D, opt) { try { opt = opt || {}; span = String(span || ""); var src = String(opt.src || ""), ctx = String(opt.ctx || "");
      /* دورِ ۲۶ (Q2): نوشته‌های خودش «زمینه»اند (هر سطر یک رکوردِ ctx — فقط رابطهٔ نوشته‌شده)؛ نتیجه‌ای که خودِ دادهٔ اصلاح‌شده را در همان نقش بازمی‌گوید «yes» است، و نتیجه‌ای که همهٔ
         عددهایش یا حسابِ نوشتهٔ بی آن داده دارند یا بازگفتِ کمیتِ مستقلِ هم‌مقدارند («۱۸۰ ÷ ۱۲ = ۱۵ آمپر و کابل هم ۱۵ متر» کنارِ ارتفاعِ ۱۵ متر) «no». */
      var RC = [{ k: "src", t: src, zone: "given" }].concat(ctx.split(/\n+/).filter(function (t) { return txt(t) && nz(t) !== nz(src) && nz(t) !== nz(span); }).map(function (t, i) { return { k: "msg:c" + i, t: t, zone: "ctx" }; })).concat((opt.results || []).filter(function (t) { return txt(t) && nz(t) !== nz(span); }).map(function (t, i) { return { k: "res:r" + i, t: String(t), zone: "role" }; })).concat([{ k: "span", t: span, zone: "role" }]).filter(function (x) { return txt(x.t); });
      var P = pairs25(D, []), P0 = numParts0(D); if (!P.length && !P0.some(function (p) { return numPair(p.o, p.n); })) return "unknown";
      var info = {}, IT = staleCore25(RC, D, null, { clause: opt.clause || "", info: info, noCtx: true });
      var ITs = IT.filter(function (it) { return it.k === "span"; });
      if (ITs.length) return ITs.every(function (it) { return it.re == null; }) && !opt.derOnly ? "ask" : "yes";
      if (opt.derOnly) return "unknown";
      var SP = (info.occ || []).filter(function (o) { return o.rk === "span" && !o.struct; });
      var clW0 = ftoks(String(opt.clause || "")).filter(function (w) { return w.length >= 2 && !/^[\d#]/.test(w) && !UCAN[w] && FUNC_W.indexOf(w) < 0 && !numOccs(w).length; });
      if (SP.some(function (o) { return o.root && o.root.st === "old" && ((famU25(o) && famU25(o) === ufam(o.root.q.u)) || ctxW25(span, o).some(function (w) { return clW0.indexOf(w) >= 0; })); })) return "yes";   // همان داده در همان نقش (یکا یا واژهٔ بندِ خودش) — عددِ هم‌رقمِ تنها نه (بانکِ R25 #144)
      if (SP.length && SP.filter(function (o) { return !o.word && !(o.opnd && !o.rel); }).every(function (o) { return o.twin || o.twinOf || (o.given && !o.der) || (o.rel && o.rel.res !== o); })) return "no";
      var SO = ann25(span).filter(function (o) { return !o.struct; }); runs25(span, SO);
      var olds = []; P0.forEach(function (p) { var pr = numPair(p.o, p.n); if (!pr) return; var o1 = annText25(p.o, pr.a.v), o2 = src ? ann25(src).filter(function (o) { return veq(o.v, pr.a.v); })[0] : null, o = o2 || o1; olds.push({ v: pr.a.v, kind: (o2 && o2.kind) || (o1 && o1.kind) || "", struct: !!(o && o.struct), cls: (o2 && cls25(src, o2)) || (o1 && cls25(p.o, o1)) || ufam(pr.a.u || pr.b.u) }); });
      if (!olds.length) return "unknown";
      if (olds.every(function (q) { return q.kind || q.struct; })) return "no";
      /* (۲) پایهٔ نوشته */
      var nums = SO.filter(function (o) { return !o.word && !(o.opnd && !o.rel); }), all = [span, ctx].filter(txt).map(function (t) { var O = ann25(t); return { O: O, R: runs25(t, O) }; });
      if (nums.length) { var based = nums.every(function (c) { return all.some(function (x) { return x.R.some(function (r) { return r.res && eqR25(r.val, c, r.approx) && veq(r.res.v, c.v) && !r.ops.some(function (q) { return olds.some(function (od) { return veq(od.v, q.v); }); }); }); }); });
        if (based) return "no"; }
      /* (۳) جنس */
      var C0 = SO.map(function (o) { return cls25(span, o); }).filter(Boolean), CO = olds.map(function (q) { return q.cls; });
      if (C0.length && CO.every(Boolean) && !C0.some(function (c) { return CO.indexOf(c) >= 0; })) return "no";
      return "unknown"; } catch (e) { console.warn(e); return "unknown"; } };
  A.liveAnn25 = function (t) { var O = ann25(t); runs25(t, O); return O; };
  A.liveRuns25 = function (t) { var O = ann25(t); return runs25(t, O).map(function (r) { return { txt: r.txt, val: r.val, res: r.res ? r.res.raw : null, s: r.s, e: r.e }; }); };
  A.liveStaleCore = function (RC, D, dbg, opt) { try { return staleCore25(RC || [], D, dbg, opt); } catch (e) { console.warn(e); return []; } };
  /* دورِ ۲۶ (Q2، U4/U5/C25-15/D26-8): کدام گام‌های دفترِ «کارِ پیشین» از دادهٔ اصلاح‌شده حساب شده‌اند؟ — همان موتور (وابستگیِ نوشته‌شده، نه عددِ هم‌رقم). a45 ِ دفتر فقط همین را می‌پرسد.
     o = { pid, sid, steps: [{n, t, q}], frag, fix, old, cur, stmt, msgs: [متنِ پیام‌های خودش] } ⇒ null (اصلاحِ غیرِ عددی/نامعلوم: سنجهٔ پیشینِ دفتر) یا { n: [{v, re, ask}] } */
  A.livePriorStale = function (o) { try { o = o || {}; var D = txt(o.old) && txt(o.fix) ? (rolePair(o.old, o.fix, o.cur || "") || { o: txt(o.old), n: txt(o.fix) }) : coreDiff(o.frag, o.fix, o.cur || ""); if (!D || !isNumD(D)) return null;
      var RC = [], ST0 = o.steps || [], add = function (k, lab, t, zone) { if (typeof t === "string" && txt(t)) RC.push({ k: k, lab: lab, t: t, zone: zone }); };
      if (o.pid && rec(o.pid)) RC = staleRecs(o.pid, o.sid).filter(function (x) { return !/^prior/.test(x.k); }); else { add("stmt", "صورتِ مسئله", o.stmt, "given"); (o.msgs || []).forEach(function (t, i) { add("msg:m" + i, "پیامِ خودت", t, "ctx"); }); }
      ST0.forEach(function (x) { if (txt(x.q) && nz(x.q) !== nz(x.t)) add("priorq:" + x.n, "", x.q, "ctx"); add("prior:" + x.n, "گامِ " + fa(x.n), x.t, "work"); if (RC.length && RC[RC.length - 1].k === "prior:" + x.n) RC[RC.length - 1].st37 = !!x.stale; });
      RC = RC.filter(function (x) { return x.zone !== "ctx" || !RC.some(function (y) { return y.zone !== "ctx" && nz(y.t) === nz(x.t); }); });
      /* دورِ ۲۸ (R2، C89): عددِ گامی که اصلاحِ بازِ پیشین کهنه‌اش کرده با مقدارِ پیشنهادیِ همان اصلاح وارد می‌شود (همان prev27 ِ مسئلهٔ زنده) */
      var prev28 = []; ST0.forEach(function (x) { (x.stale || []).forEach(function (q) { if (q && q.re != null) prev28.push({ k: "prior:" + x.n, v: q.v, re: q.re }); });
        /* … و عملوندی که حاصلِ گامِ پیش‌نیازش است (dep) با پیشنهادِ همان گام («۵۴ ÷ ۹» ِ گامِ ۲ با ۶۳ ِ گامِ ۱) */
        /* دورِ ۲۹ (C89؛ C29-14 shape s23 «۲۴ ÷ ۸ = ۳» پس از پذیرفتنِ «۱۵ × ۲ = ۳۰» ⇒ «۳ ⇒ ۲٫۴»): حاصلِ گامِ پیش‌نیازی که بازنویسی شد (نقلِ نخست ≠ متنِ جاری) با مقدارِ جاری‌اش وارد می‌شود */
        var res29 = function (t) { var i = String(t || "").lastIndexOf("="); if (i < 0) return null; var O = numOccs(String(t).slice(i + 1)); return O.length ? O[0].v : null; };
        (Array.isArray(x.dep) ? x.dep : []).forEach(function (dn) { var y = ST0.filter(function (z) { return z.n === dn; })[0]; if (!y || !txt(y.q) || nz(y.q) === nz(y.t)) return; var a = res29(y.q), b = res29(y.t); if (a != null && b != null && !veq(a, b) && !prev28.some(function (p0) { return p0.k === "prior:" + x.n && veq(p0.v, a); })) prev28.push({ k: "prior:" + x.n, v: a, re: b, acc29: true }); });
        (Array.isArray(x.dep) ? x.dep : []).forEach(function (dn) { var y = ST0.filter(function (z) { return z.n === dn; })[0]; ((y && y.stale) || []).forEach(function (q) { if (q && q.re != null && !prev28.some(function (p0) { return p0.k === "prior:" + x.n && veq(p0.v, q.v); })) prev28.push({ k: "prior:" + x.n, v: q.v, re: q.re }); }); }); });
      /* دورِ ۲۹ (C89/C142): اصلاحی که در سشن ثبت شده (staleMark / liveSessStale همین نوبت) با همان زنجیره و همان تابعِ پیشنهاد — مقدارِ جاریِ همهٔ داده‌ها */
      var se29 = o.sid ? S.get(o.sid) : null, ch29 = null; try { if (se29) { ch29 = chain29(se29, D, { look: true }); if (ch29 && ch29.e) D = ch29.D; else ch29 = null; } } catch (e29) { ch29 = null; }
      /* دورِ ۲۹ (C143/C47): ترتیبِ نوشتن در دفتر هم — گامی که پیش از نخستین پیامِ همان داده نوشته شد از آن ساخته نشده (همان ord27.preAt ِ مسئلهٔ زنده) */
      var ord29 = null; try { if (se29 && txt(o.frag)) { var U29 = umsgs(se29), src29 = U29.filter(function (u) { return fzHas(String(u.text || ""), String(o.frag)); }).pop();
          if (src29) { var key29 = datumKey27(src29.text, D), f29 = key29 ? U29.filter(function (u) { return fzHas(String(u.text || ""), key29); })[0] : null; if (!key29 && !(A.Q31 && A.Q31.S33_ORD)) { key29 = key33Of(String(src29.text || ""), D); f29 = key29 ? U29.filter(function (u) { return fzHas(String(u.text || ""), key29); })[0] : null; }   /* دورِ ۳۳ (R33-D-14): کلید از بندِ خودِ داده */
            if (f29 && f29.at) { ord29 = { fresh: [], freshAt: "", preAt: String(f29.at), edit: null };
              RC.forEach(function (rc) { if (!/^prior:/.test(rc.k) || rc.at) return; var qq = nz((ST0.filter(function (x) { return "prior:" + x.n === rc.k; })[0] || {}).q || rc.t); var hm = U29.filter(function (u) { return u.at && nz(u.text).indexOf(qq) >= 0; })[0]; if (hm) rc.at = String(hm.at); }); } } } } catch (e29b) { ord29 = null; }
      var out = {}; props29(RC, D, ch29, null, { clause: fragClause(String(o.src || o.frag || ""), D) || String(o.frag || ""), noCtx: true, prev27: prev28, ord27: ord29, und31: !(o.pid && rec(o.pid)), qual30: o.cur ? qual30Of(o.cur) : null }).forEach(function (it) { var m = /^prior:(\d+)$/.exec(it.k); if (!m) return; (out[m[1]] = out[m[1]] || []).push({ v: it.v, re: it.re, ask: !!it.ask }); });
      /* دورِ ۲۷ (R2، C47 نیمهٔ دوم؛ بانکِ R27 #67/#73): گامی از دفتر که به گامِ کهنه‌ای وابسته است (dep ِ دفتر) و عبارتی از آن ندارد هم کهنه است — بی عدد (پرسش)؛ زنجیره‌ای.
         فقط وقتی فراخوان dep ِ گام‌ها را می‌دهد (قرارداد برای a45: steps[i].dep) */
      for (var g27 = true; g27;) { g27 = false; ST0.forEach(function (x) { if (out[x.n] || !Array.isArray(x.dep)) return; if (x.dep.some(function (d) { return !!out[d]; })) { out[x.n] = []; g27 = true; } }); }
      return out; } catch (e) { console.warn(e); return null; } };
  /* دورِ ۲۶ (Q2، U31/B26·D2 s16، بانکِ R26 #45): نتیجه‌ای که پیش از اصلاحِ یک داده به دست آمده «حل به نتیجه رسید» ِ ساده نیست. rid = {pid?, sess?} ⇒ null یا {o, n, why}:
     مسئلهٔ زنده: نشانِ کهنهٔ زنده (A.liveStale) یا نتیجهٔ کهنه‌شدهٔ گفت‌وگو؛ مسئلهٔ گفت‌وگو: صورتی که اصلاح شد و پس از آن هیچ نتیجهٔ تازه‌ای ثبت نشده، یا نتیجهٔ کهنه‌شده. */
  A.liveCorrStale = function (rid) { try { rid = rid || {}; var se = rid.sess ? S.get(rid.sess) : null, C = (se && se.coach) || {};
      if (rid.pid && rec(rid.pid)) { var X = A.liveStale(rid.pid).filter(function (x) { return !/^msg:/.test(x.k); }); if (X.length) return { o: X[0].from.o, n: X[0].from.n, why: "stale" }; }
      var EV = ((se && se.coachEv) || []).filter(function (e) { return e && !e.wd && e.ok && e.how === "res" && (!rid.pid || !e.pk || String(e.pk) === "l:" + rid.pid); });
      var st = EV.filter(function (e) { return e.stale; }).pop(); if (st && !EV.some(function (e) { return !e.stale && String(e.at || "") > String(st.stale.at || ""); })) return { o: st.stale.old || "", n: st.stale["new"] || "", why: st.stale.ask ? "ask" : "res" };
      /* دورِ ۳۶ (take36، R34-D-8 D arD1 p5): سطرِ «پس گرفته شد» ِ تاریخچهٔ صورت و سطری که خودش پس گرفته شد تغییرِ صورت نیستند — پس از پس‌گرفتن، صورت همان است که حاصل با آن ساخته شد و
         🧭 دیگر «نتیجه با عددِ پیشین به دست آمده بود» نمی‌گوید. آخرین تغییرِ مؤثرِ صورت = آخرین سطری که نه پس‌گرفتن است و نه پس گرفته شد. قرنطینه: Q31.TK36_RT */
      if (!rid.pid && se) { var H = (A.Q31 || {}).TK36_RT ? (C.stmtHist || []).slice(-1)[0] : (C.stmtHist || []).filter(function (h) { return h && !h.undo33; }).slice(-1)[0]; if (H && H.at && !((se.coachEv || []).some(function (e) { return e && !e.wd && e.ok && (e.how === "res" || e.how === "solved") && String(e.at || "") > String(H.at); }))) { var d = coreDiff(String(H.old || ""), String(C.stmt || ""), "") || {}; return { o: d.o || "", n: d.n || "", why: "stmt" }; } }
      return null; } catch (e) { return null; } };
  A.liveStaleRecs = function (pid, sid) { try { return staleRecs(pid, sid); } catch (e) { console.warn(e); return []; } };
  A.LIVE_R24_QUARANTINE_P4 = { staleScan: staleScan24 };   // دورِ ۲۵ (P4) — docs/overhaul/REMOVAL_CANDIDATES.md
  /* نمایشِ مقدارِ تازه: حسابِ دقیقِ صفحه؛ اگر رقم‌های اعشارش از دو رقم بیش از نوشتهٔ خودش بگذرد با «≈» گرد نشان داده می‌شود (مقدارِ ذخیره‌شده همان دقیق است) */
  /* دورِ ۲۷ (R2، C67؛ D27-30 «۱۷ ⇒ ۱۴»): بازحسابِ گنگ دقیق و تقریبی با هم نشان داده می‌شود («√۲۰۸ ≈ ۱۴٫۴۲»)، نه گردشده به رقم‌های نوشتهٔ او */
  /* دورِ ۳۰ (correction، C161؛ A30-24 «۲٫۷۵ ⇒ ≈ ۱٫۸۳۳۳»، D30-10 «۱۴ ⇒ ≈ ۹٫۳۳»، B30·D8 «۹۶ ⇒ ≈ ۸۸٫۸۹»): پیشنهادِ دقیقی که اعشارِ ناپایان است کسرِ دقیقش را نشان می‌دهد
     («۸۸ و ۸ نهم ≈ ۸۸٫۸۹») — همان نوشتارِ صفحه (a46 ST.arithExactT)؛ مخرج فقط وقتی کسر واقعاً همان مقدار است (۲ تا ۱۲)، وگرنه همان «≈» ِ پیشین */
  function exact30(re) { var ST0 = A.STORY; if (!ST0 || typeof ST0.arithExactT !== "function" || !isFinite(re)) return null;
    for (var d = 2; d <= 12; d++) { var n = re * d, rn = Math.round(n); if (Math.abs(n - rn) < 1e-7 * Math.max(1, Math.abs(n))) { var t = ""; try { t = ST0.arithExactT(String(rn), String(d)); } catch (e) { t = ""; } return /≈/.test(t) ? t : null; } }
    return null; }
  A.liveExact30 = exact30;
  /* دورِ ۳۰ (correction، B30·D8 «۸ ⇒ ۸٫۶۴» به‌جای «۸ میلیون و ۶۴۰»): عدد و پیشنهاد به مقیاسِ نوشتهٔ خودش — بزرگیِ عددِ او («میلیون/هزار») کنارِ مقدار می‌آید؛ مبلغِ صحیح‌نویس
     («۸ میلیون»، «۲ میلیون و ۴۰۰») به همان شیوه («۸ میلیون و ۶۴۰»)، اعشارنویس («۴٫۴۶ میلیون») به همان اعشار؛ منفی = «کم» (−۱۵۰ هزار). بی بزرگی همان fmtNum. */
  var MAGN30 = { 1000: "هزار", 1000000: "میلیون", 1000000000: "میلیارد" };
  function fmtQ30(val, mag, dec) { if (!mag || !MAGN30[mag] || !isFinite(val)) return fmtNum(val, { fa: true }); var neg = val < 0, a = Math.abs(val), sg = neg ? "−" : "";
    if (!dec) { var N = Math.floor(a + 1e-9), rest = Math.round((a - N) * 1000 * 1e6) / 1e6; if (Number.isInteger(rest) || veq(rest, Math.round(rest))) { rest = Math.round(rest);
        var low = mag / 1000, lowN = MAGN30[low] || ""; if (!N) return sg + fmtNum(rest, { fa: true }) + (lowN ? " " + lowN : "");
        return sg + fmtNum(N, { fa: true }) + " " + MAGN30[mag] + (rest ? " و " + fmtNum(rest, { fa: true }) : ""); } }
    return sg + fmtNum(a, { fa: true }) + " " + MAGN30[mag]; }
  /* دورِ ۳۰ (tail B28·D15، pwB1 «۰٫۰۸۲ ⇒ ≈ ۰٫۰۹۸، ۰٫۰۸۲ ⇒ ۰٫۰۹۸»): یک عدد با یک مقدارِ تازه یک پیشنهاد است — دو رکوردِ همان عدد (یکی گردشده «≈») یک بار، با نوشتارِ دقیق */
  function uq30(X) { var o = []; X.forEach(function (x) { var j = o.findIndex(function (y) { return veq(y.v, x.v) && (y.mag || 0) === (x.mag || 0) && y.re != null && x.re != null && Math.abs(y.re - x.re) <= 0.005 * Math.max(1, Math.abs(x.re)); });
      if (j < 0) o.push(x); else if (o[j].rd && !x.rd) o[j] = x; }); return o; }
  function fmtV30(x) { return x && x.mag ? fmtQ30(x.v, x.mag, x.dec30) : fmtNum(x.v, { fa: true }); }
  A.liveFmtQ30 = fmtQ30;
  function fmtRe25(x) { if (x && x.mag && MAGN30[x.mag] && x.re != null && !x.rd) { var ex = exact30(x.re); return ex ? ex + " " + MAGN30[x.mag] : fmtQ30(x.re, x.mag, x.dec30); }
    return fmtRe25b(x); }
  function fmtRe25b(x) { var k = Math.pow(10, dec25(x.raw) + 2), r = Math.round(x.re * k) / k; if (x.rd) return "≈ " + fmtNum(r, { fa: true }); if (veq(r, x.re)) return fmtNum(r, { fa: true });
    var ex30 = exact30(x.re); if (ex30) return ex30;
    /* دورِ ۲۹ (A29-14 s04 «۲۷۵۰ ⇒ √۳۳۶۱۱۱۱ ≈ ۱۸۳۳٫۳۳» = ۱۱۰۰۰ ÷ ۶): کسرِ گویا با مخرجِ کوچک («۱۸۳۳ و ۱ سوم») ریشهٔ گنگ نیست — √ فقط وقتی مربعش صحیح است و خودش کسرِ ساده نیست */
    var rat29 = (function () { for (var d = 2; d <= 12; d++) if (Math.abs(x.re * d - Math.round(x.re * d)) < 1e-7 * Math.max(1, Math.abs(x.re * d))) return true; return false; })();
    var N = Math.round(x.re * x.re), sq = !rat29 && x.re > 0 && Math.abs(x.re * x.re - N) < 1e-6 * Math.max(1, N) && N > 1 && Math.round(Math.sqrt(N)) * Math.round(Math.sqrt(N)) !== N;
    return (sq ? "√" + fmtNum(N, { fa: true }) + " " : "") + "≈ " + fmtNum(r, { fa: true }); }
  function staleScan(pid, D, sid, opt) { return staleCore25(staleRecs(pid, sid), D, null, opt); }
  /* دورِ ۲۷ (R2، C47): ترتیبِ نوشتن برای موتورِ کهنگی — se: سشن، m: پیامِ اصلاح‌شده، D: تفاوت، x = { edit: {old, new} (✏️) | cur: پیامِ اصلاح‌کننده (گفت‌وگو) }
     preAt: زمانِ نخستین پیامِ خودش که همان داده را با همسایه‌اش دارد («۳۵ دقیقه»)؛ عددِ تنها بی همسایه ⇒ بی preAt (محتاط). */
  function chgSpans27(a, b) { var F = tokPos(a), X = tokPos(b), sa = [], sb = [];
    if (F.length === X.length) { F.forEach(function (f, i) { if (!eqT(f.t, X[i].t)) { sa.push([f.s, f.e]); sb.push([X[i].s, X[i].e]); } }); return { a: sa, b: sb }; }
    var p = 0, q = 0; while (p < F.length && p < X.length && eqT(F[p].t, X[p].t)) p++; while (q < F.length - p && q < X.length - p && eqT(F[F.length - 1 - q].t, X[X.length - 1 - q].t)) q++;
    var i0 = p, i1 = F.length - q, j0 = p, j1 = X.length - q; if (i1 > i0) sa.push([F[i0].s, F[i1 - 1].e]); if (j1 > j0) sb.push([X[j0].s, X[j1 - 1].e]); return { a: sa, b: sb }; }
  function datumKey27(t, D) { var T = String(t || ""); if (D.win && fzHas(T, D.win) && tokz(D.win).some(function (w) { return !isNum(w); })) return D.win;
    if (tokz(D.o).length > 1 && tokz(D.o).some(function (w) { return !isNum(w); }) && fzHas(T, D.o)) return D.o;
    var ov = numOccs(String(D.o || "")); if (ov.length !== 1) return null;
    var hit = numOccs(T).filter(function (o) { return veq(o.v, ov[0].v); }); if (hit.length !== 1) return null; var h0 = hit[0], raw = T.slice(h0.s, h0.e);
    var nx = /^[\s\u200c]*([\u0621-\u06cc\u200c]{2,})/.exec(T.slice(h0.ue != null ? h0.ue : h0.e)), w = nx ? nx[1] : "";
    if (h0.ue != null && h0.ue > h0.e) return T.slice(h0.s, h0.ue);
    var STOP27 = /^(?:بود|است|نه|و|یا|که|هست|بودیم|بودم|نبود|شد|میشه|می‌شه|پس|ولی|اما)$/;
    if (!w || FUNC_W.indexOf(w) >= 0 || STOP27.test(w)) { var pv = /([\u0621-\u06cc\u200c]{2,})[\s\u200c:]*$/.exec(T.slice(Math.max(0, h0.s - 30), h0.s)), w0 = pv ? pv[1] : ""; return w0 && FUNC_W.indexOf(w0) < 0 && !STOP27.test(w0) ? w0 + " " + raw : null; }
    return raw + " " + w; }
  /* دورِ ۳۳ (stale33، R33-D-14): کلیدِ داده از بندِ خودش در پیامِ منبع؛ شمارشگرِ تنها («۷ تا») با نامِ شمرده («۷ تا آستین») — همان شکلِ نوشته، نه معنا */
  function key33Of(t, D) { var cl = fragClause(String(t || ""), D), k = datumKey27(cl, D);
    if (!k) { var ov = numOccs(String(D.o || "")); if (ov.length === 1) { var h = numOccs(cl).filter(function (o) { return veq(o.v, ov[0].v); })[0]; if (h) { var nx0 = /^[\s‌]*([\u0621-\u06cc‌]{2,})/.exec(cl.slice(h.ue != null ? h.ue : h.e)); if (nx0) k = cl.slice(h.s, h.ue != null ? h.ue : h.e) + " " + nx0[1]; } } }   // بندی که داده را دو بار دارد: نخستین بیان در همان بند
    if (k && /[\s‌](?:تا|عدد|دونه|دانه)$/.test(k)) { var i = cl.indexOf(k); if (i >= 0) { var nx = /^[\s‌]+([\u0621-\u06cc‌]{2,})/.exec(cl.slice(i + k.length)); if (nx) k = k + " " + nx[1]; } } return k; }
  function ord27Of(se, m, D, x) { var o = { fresh: [], freshAt: "", preAt: "", edit: null }; try { x = x || {}; if (!se || !m) return o; var U = umsgs(se), mi = U.indexOf(m);
      if (x.edit && txt(x.edit.old) && txt(x.edit.new)) { var cs = chgSpans27(String(x.edit.old), String(x.edit.new)); o.edit = { mid: msgId(m), oldT: String(x.edit.old), newT: String(x.edit.new), spans: cs.a, spansN: cs.b }; }
      else if (x.cur) { o.fresh.push(msgId(x.cur)); if (x.cur.at) o.freshAt = String(x.cur.at); }
      /* ✏️: دادهٔ اصلاح‌شده همان بازه‌های ویرایش است — کلیدش هر بازه با واژهٔ پیش از آن («اول ۴»، «→ ۴۴۵۷۶»)؛ نخستین پیامی که یکی از آن‌ها را دارد */
      if (o.edit && mi >= 0) { var firsts = o.edit.spans.map(function (z) { var pre = o.edit.oldT.slice(0, z[0]).replace(/[\s\u200c]+$/, ""), pw = /(\S+)$/.exec(pre), k0 = (pw ? pw[1] + " " : "") + o.edit.oldT.slice(z[0], z[1]);
          return pw ? U.slice(0, mi + 1).filter(function (u) { return fzHas(String(u.text || ""), k0) || String(u.text || "").indexOf(k0) >= 0; })[0] : null; }).filter(Boolean);
        if (firsts.length === o.edit.spans.length && firsts.every(function (f) { return f.at; })) o.preAt = firsts.map(function (f) { return String(f.at); }).sort()[0]; return o; }
      var key = datumKey27(m.text, D); if (key && mi >= 0) { var first = U.slice(0, mi + 1).filter(function (u) { return fzHas(String(u.text || ""), key); })[0]; if (first && first.at) o.preAt = String(first.at); }
      /* دورِ ۳۳ (stale33، R33-D-14 tD3 p39 «میزِ دوم ۸ تا آستین می‌گیره، نه ۷»: در پیامِ منبع «۷» دو بار آمده ⇒ کلیدی ساخته نشد ⇒ ترتیبِ نوشتن خاموش ماند و ۱۴ عددِ نوشته‌شده
         در پیام‌های پیشین «حساب‌شده از ۷» شدند): کلید از **بندِ خودِ داده** در پیامِ منبع (نقلِ وارسی‌شدهٔ مدل) ساخته می‌شود، نه از کلِ پیام — نوشتهٔ پیش از نخستین بیانِ همان کلید از این داده ساخته نشده. قرنطینه: Q31.S33_ORD. */
      if (!o.preAt && !key && mi >= 0 && !(A.Q31 && A.Q31.S33_ORD)) { var key33 = key33Of(String(m.text || ""), D); if (key33) { var first33 = U.slice(0, mi + 1).filter(function (u) { return fzHas(String(u.text || ""), key33); })[0]; if (first33 && first33.at) o.preAt = String(first33.at); } }   // کلید از بندِ خودِ داده (نه کلِ پیام)
      /* دورِ ۳۳ (stale33، A33-6 A s02 p20: «۴ تقسیم بر ۳ = ۱٫۳۳ متر هر تکه، ۸ ÷ ۳ = ۳ تا میله» ⇒ پس‌گرفتنِ «۳ تا میله» «۱٫۳۳» را کهنه کرد): ترتیبِ نوشتن درونِ همان پیامِ منبع —
         هم‌رقمی که **پیش از** بندِ داده در همان پیام نوشته شده، پیش از آن‌که داده را بگوید نوشته شده است و آن داده نیست. وارسیِ جایِ نوشته، نه معنا. قرنطینه: Q31.S33_ORD. */
      if (!(A.Q31 && A.Q31.S33_ORD) && mi >= 0 && !o.edit) { var cl33 = fragClause(String(m.text || ""), D), i33 = cl33 ? String(m.text || "").indexOf(cl33) : -1; if (i33 > 0) { o.srcMid = msgId(m); o.srcT = String(m.text || ""); o.srcAt = i33; } }
    } catch (e) { console.warn(e); } return o; }
  A.liveOrd27 = function (sid, ref, D, x) { var se = S.get(sid), m = se && msgFind(se, ref); return ord27Of(se, m, D, x); };
  /* ---- دورِ ۲۹ (R2 correction، C89 + C142؛ خانوادهٔ F8: B29·D13 nB2 «۱۸ هم نه، ۲۰ هزار» ⇒ «۴۵۰ ⇒ ۴۸۰، ۳۰ ⇒ ۳۲»؛ D29-10 tD1 «۱۷۰ هم نیست، ۱۸۰»؛ D29-11 «۳۰۰۰ ⇒ ۳۶۰۰» (دقیق ۲۲ × ۱۸۰)؛
     C29-14 s23 «۱٫۷۵ ⇒ ۳۵/۲۲» با ۳۵ ِ کهنه؛ A29-14 s04 «۶ نفریم نه ۵»؛ C29-11 pwC1) ----
     یک تابعِ پیشنهاد: ثبتِ اصلاح‌های عددیِ هر سشن (se.corr29) — هر اصلاح {o0: مقدارِ نخستِ همان داده (متنِ او)، a0، o/n/a/b: همین اصلاح، at: زمانِ پیامِ اصلاح‌کننده، cm: شناسهٔ آن پیام}.
     (۱) زنجیره (C142): اصلاحی که X ِ آن مقدارِ جاریِ داده‌ای است که پیش‌تر اصلاح شد — و X را در همان پیامِ اصلاح یا در نوشته‌ای پس از آن یافت (نه در نوشتهٔ پیش از آن: «۱۸ تا کارتن») —
         اصلاحِ دومِ همان داده است: جای اولی را می‌گیرد (هر دو در تاریخچه) و پایه‌اش مقدارِ نخستِ داده است («۱۵ هزار ⇒ ۲۰ هزار»، نه «۱۸ ⇒ ۲۰»).
     (۲) پیشنهاد (C89): همان موتورِ وابستگیِ نوشته‌شده (staleCore25) با همهٔ داده‌های اصلاح‌شدهٔ جاری با هم — هر داده با مقدارِ جاری‌اش؛ از خروجی فقط عددهایی می‌مانند که به همین اصلاح
         وابسته‌اند (بی این اصلاح نبودند یا پیشنهادِ دیگری داشتند). */
  function reg29(se) { if (!se) return []; return (se.corr29 = se.corr29 || []); }
  function pair29(D) { if (!D || (D.parts && D.parts.length > 1)) return null; var P = numParts0(D)[0], pr = P ? numPair30(P.o, P.n) : null; return pr ? { a: pr.a.v, b: pr.b.v, au: pr.a.u || "", bu: pr.b.u || "" } : null; }
  function uok29(x, y) { return !x || !y || ufam(x) === ufam(y); }
  /* دورِ ۳۱ (propagate، C205 «identity, never digits»؛ A31-28 s04 «همون ۵ نفر» پس از «۱۱ میلیارد ⇒ ۱۲»، D30-6 tD3 «۱۹۰ هم نیست، ۱۹۵»): ثبتِ اصلاح فقط رقم‌ها را نگه می‌داشت («۱۱»، «۱۸۵»)
     و بزرگیِ داده («۱۱ میلیارد»، «۱۸۵ هزار») فقط در بندِ همان نوبتِ اصلاح دیده می‌شد (magIn27) — پس در بازحسابِ «همهٔ داده‌های جاری» و در اصلاحِ دومی که پیامِ اصلاحِ پیشین را نقل می‌کند
     («۱۹۰ ـه»)، همان داده در نوشته‌هایش «کمیتِ دیگری» خوانده می‌شد (۲٫۲ به‌جای ۲٫۴؛ هیچ کهنه‌ای). هر حلقهٔ ثبت بزرگیِ خودش را از نوشتهٔ منبعِ همان حلقه دارد (cl: عددِ X با واژهٔ بزرگی‌اش
     در پیامِ منبع؛ cl0: همان برای مقدارِ نخستِ داده) — فقط همان عدد با همان واژه، نه بندِ کامل (عددِ هم‌رقمِ دیگری در همان بند داده نمی‌شود). */
  var MAG31 = /^[\s\u200c]*(هزار|میلیون|میلیارد|میلیار)(?:ه|ی|ـه)?(?![\u0621-\u06cc])/;
  function magTok31(se, mid, v) { try { var m = mid ? msgFind(se, mid) : null; if (!m || v == null) return ""; var T = String(m.text || ""), hit = "";
      numOccs(T).some(function (o) { if (!veq(o.v, v)) return false; var w = MAG31.exec(T.slice(o.e, o.e + 14)); if (w) hit = fa(String(v)).replace(/\./g, "٫") + " " + w[1];
        else { var u = unitAt(T, o.e); if (u && UFAC[u.u]) hit = fa(String(v)).replace(/\./g, "٫") + T.slice(o.e, o.e + u.len); }   // یکای همان عدد در منبعش («۵ میلی‌متر») — بازحسابِ «۰٫۰۰۵ متر» با همان داده
        return true; }); return hit; } catch (e) { return ""; } }
  function mag31Fill(se, R) { R.forEach(function (x) { if (x.cl == null) x.cl = magTok31(se, x.src, x.a); });
    R.forEach(function (x) { if (x.cl0 != null) return; var y = x, guard = 0; while (y && y.prev && guard++ < 30) { var p0 = R.filter(function (z) { return z.id === y.prev; })[0]; if (!p0) break; y = p0; } x.cl0 = y && y !== x ? (y.cl0 != null ? y.cl0 : y.cl || "") : x.cl || ""; }); }
  function chain29(se, D, ctx) { ctx = ctx || {}; var R = reg29(se), p = pair29(D); try { mag31Fill(se, R); } catch (e31) { } if (!p) return { D: D, e: null, others: R.filter(function (e) { return !e.sup; }), reg: R };
    var e = R.filter(function (x) { return !x.sup && veq(x.a, p.a) && veq(x.b, p.b) && (!ctx.src || x.src === ctx.src || x.src0 === ctx.src); }).pop() || null;
    if (!e && ctx.look) return { D: D, e: null, others: [] };   // دفترِ کارِ پیشین / پذیرش: فقط اصلاحی که ثبت شده (هرگز ثبتِ تازه از این‌جا)
    if (!e) { var E = R.filter(function (x) { return !x.sup && veq(x.b, p.a) && uok29(x.bu || x.au, p.au) && (ctx.src && ctx.src === x.cm || ctx.mAt && x.at && String(ctx.mAt) >= String(x.at)); }).pop() || null;
      var cmM = ctx.cm ? msgFind(se, ctx.cm) : null;
      e = { id: "c" + (R.length + 1) + "_" + Date.now().toString(36), at: (cmM && cmM.at) || ctx.at || nowISO(), src: ctx.src || "", cm: ctx.cm || "", o: String(D.o || ""), n: String(D.n || ""), a: p.a, b: p.b, au: p.au, bu: p.bu,
        o0: E ? E.o0 : String((numParts0(D)[0] || {}).o || D.o || ""), a0: E ? E.a0 : p.a, src0: E ? E.src0 || E.src : ctx.src || "", prev: E ? E.id : "" };
      if (E) { E.sup = e.id; E.supAt = e.at; } if (veq(e.a0, e.b)) e.back = true;   // اصلاحِ دوم به همان مقدارِ نخست برگشت ⇒ داده دیگر اصلاح‌شده نیست
      try { e.cl = magTok31(se, e.src, e.a); e.cl0 = E ? (E.cl0 != null ? E.cl0 : E.cl || "") : e.cl; } catch (e31) { }   // دورِ ۳۱: بزرگیِ همین حلقه و مقدارِ نخستِ داده
      R.push(e); if (R.length > 60) se.corr29 = R.slice(-60); }
    /* مقدارِ تازه در قالبِ همان داده: «۱۸۰» ِ تنها برای «۱۵۰ هزار» ⇐ «۱۸۰ هزار» (بزرگی و یکای داده از نوشتهٔ نخستش؛ #78 بانکِ R29) */
    var dg = function (t) { var o = [], re = /[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?/g, m; while ((m = re.exec(String(t)))) o.push({ s: m.index, e: m.index + m[0].length }); return o; };
    var nT = function () { var NO = dg(e.o0), NN = dg(e.n), rest = String(e.n).slice(0, NN.length ? NN[0].s : 0) + String(e.n).slice(NN.length ? NN[0].e : 0);
      if (NO.length !== 1 || NN.length !== 1 || /[آ-ی]{2,}/.test(rest.replace(/(?:^|[\s‌])(?:است|ـه|ه|هست|بود)(?=$|[\s‌.،])/g, " "))) return e.n; return e.o0.slice(0, NO[0].s) + String(e.n).slice(NN[0].s, NN[0].e) + e.o0.slice(NO[0].e); };
    var Dx = e.prev || e.src0 !== e.src ? { o: e.o0, n: nT() } : D;
    if (e.cl0 && Dx === D) Dx = Object.assign({}, D, { cl29: e.cl0 }); else if (e.cl0) Dx.cl29 = e.cl0;   // دورِ ۳۱: بزرگیِ دادهٔ ریشه
    /* زمانی که مقدارِ میانیِ یک داده (x.a) «جاری» شد: نخستین اصلاحِ همان زنجیره که به آن رسید */
    var since = function (x) { var t = "", y = x, guard = 0; while (y && y.prev && guard++ < 30) { var p0 = R.filter(function (z) { return z.id === y.prev; })[0]; if (!p0) break; if (veq(p0.b, x.a) && p0.at && (!t || String(p0.at) < t)) t = String(p0.at); y = p0; } return t; };
    R.forEach(function (x) { if (x.prev) x.since29 = since(x); });
    /* آغازِ زنجیره: مقدارِ نخستِ داده فقط در نوشته‌های پیش از نخستین اصلاحِ آن ریشه است (C29-12 pwC1: «۲ × (۳ + ۴)» ِ پس از «۲ ⇒ ۲٫۵» دادهٔ «۲ هکتار» نیست) */
    var start = function (x) { var y = x, guard = 0; while (y && y.prev && guard++ < 30) { var p0 = R.filter(function (z) { return z.id === y.prev; })[0]; if (!p0) break; y = p0; } return y && y !== x ? String(y.at || "") : ""; };
    R.forEach(function (x) { if (x.prev) x.start29 = start(x); });
    /* دورِ ۳۵ (C29-14): زمانِ پیامِ منبعِ نخستِ هر زنجیره (نخستین بارِ گفتنِ همان داده) */
    R.forEach(function (x) { if (x.at035) return; try { var y = x, g = 0; while (y && y.prev && g++ < 30) { var p0 = R.filter(function (z) { return z.id === y.prev; })[0]; if (!p0) break; y = p0; } var r0 = (y && (y.src0 || y.src)) || x.src0 || x.src, m0 = msgFind(se, r0); x.at035 = m0 && m0.at ? String(m0.at) : ""; x.src035 = m0 ? msgId(m0) : ""; } catch (e35) { } });
    /* پس‌گرفتن (C160): داده به مقدارِ نخست برگشت — نوشته‌هایی که با مقدارِ پس‌گرفته («۱۱ / ۵») پس از آن اصلاح آمدند با مقدارِ نخست بازحساب می‌شوند؛ نوشتهٔ پیش از آن دست نمی‌خورد */
    if (e.back && e.prev) Dx = { o: e.o, n: e.n, parts: [{ o: e.o, n: e.n, since29: e.since29 || "" }] };
    return { D: Dx, e: e, chained: !!e.prev, prevE: e.prev ? R.filter(function (x) { return x.id === e.prev; })[0] || null : null, others: R.filter(function (x) { return !x.sup && x !== e && !x.back && x.id !== e.prev; }), reg: R }; }
  /* staleCore25 با همهٔ داده‌های جاری؛ فقط عددهای وابسته به این اصلاح */
  function props29(RC, D, ch, dbg, opt) { var others = (ch && ch.others) || [], pe = ch && ch.prevE;
    if (others.length && A.E37 && A.E37.on()) others = A.E37.sameProbList(others, ch && ch.e);   // engine37b E12: another problem's data are not current inputs here
    /* دورِ ۳۵ (stale35، C32-5 C s23 p16 «هر کیک ۸ تیکه نمیشه، ۱۰ تیکه» در حالی که «تخم‌مرغ ۸ ⇒ ۹» ِ مسئلهٔ دیگر در ثبتِ اصلاح‌ها بود): اصلاحِ دیگری که مقدارِ پیشینش همان رقمِ این داده است
       در بازحسابِ «همهٔ داده‌های جاری» همین داده را دوپاره می‌کرد (کدام «۸»؟) — دادهٔ دیگری است، و این جا جایی ندارد. قرنطینه: Q31.S35_PREV. */
    if (!(A.Q31 && A.Q31.S35_PREV) && others.length) { var pp35 = ch && ch.e ? { a: ch.e.a, a0: ch.e.a0 } : (function () { var q = pair29(D); return q ? { a: q.a, a0: q.a } : null; })();
      if (pp35) others = others.filter(function (x) { return !(veq(x.a, pp35.a) || veq(x.a0 != null ? x.a0 : x.a, pp35.a) || (pp35.a0 != null && veq(x.a0 != null ? x.a0 : x.a, pp35.a0))); }); }
    if (!others.length && !pe) return staleCore25(RC, D, dbg, opt);
    var R31 = (ch && ch.e && ch.e.id) || others.length ? (function () { var all = others.slice(); if (ch && ch.e) all.push(ch.e); if (pe) all.push(pe); return all; })() : [];
    var rootId31 = function (x) { var y = x, g = 0; while (y && y.prev && g++ < 30) { var p0 = R31.filter(function (z) { return z.id === y.prev; })[0]; if (!p0) return "p:" + y.prev; y = p0; } return y ? y.id : ""; };
    var curId31 = ch && ch.e ? rootId31(ch.e) : "cur";
    var part = function (x) { return { o: x.o0, n: x.n, at29: x.start29 || x.at || "", cl29: x.cl0 || "", cid31: rootId31(x), oth31: true, from35: x.at035 || "", src35: x.src035 || "" }; }, midOf = function (x) { return x.prev && x.o && !veq(x.a, x.a0) ? [{ o: x.o, n: x.n, since29: x.since29 || "", at29: x.at || "", cl29: x.cl || "", cid31: rootId31(x), oth31: true }] : []; }, P0 = numParts0(D)[0] || { o: D.o, n: D.n };   // دورِ ۳۱: cl29 = بزرگیِ هر داده؛ cid31 = کدام داده
    /* زنجیره (C142): مقدارِ میانی («۱۱ میلیارد» پس از «۸ ⇒ ۱۱») در نوشته‌هایی که پس از اصلاحِ پیشین آمدند همان داده است */
    var mid = pe && ch.e && ch.e.o && !ch.e.back && !veq(ch.e.a, ch.e.a0) ? [{ o: ch.e.o, n: P0.n, since29: ch.e.since29 || pe.at || "", cl29: ch.e.cl || "", cid31: curId31 }] : [];
    /* دورِ ۳۳ (stale33، A33-16 A s04 p23 «قیمتِ خونه ۱۲ میلیارده» در حالی که شمارِ وارث‌ها ۴ ⇒ ۵ ⇒ ۴ ⇒ ۵ ⇒ ۶ رفته بود: «۱۱ / ۴ = ۲٫۷۵» ِ نوشته‌شده وقتی ۴ دوباره جاری بود
       «⇒ ۳ میلیارد» گرفت — یعنی با ورودیِ کهنه): بازحساب با ورودیِ **جاریِ** هر داده. هر مقداری که یک داده در تاریخچهٔ ثبتِ اصلاح‌هایش داشت، در بازهٔ زمانیِ خودش
       (از اصلاحی که به آن رسید تا اصلاحِ بعدی) همان داده است و با مقدارِ جاریِ آن داده وارد می‌شود — وارسیِ رکورد (زنجیرهٔ ثبت + زمانِ نوشتن)، نه هم‌رقمی. قرنطینهٔ راهِ پیشین
       (فقط یک مقدارِ میانی): Q31.S33_CUR. */
    var hist33 = function (x, nNow, cid, cur) { if ((A.Q31 && A.Q31.S33_CUR) || !x) return []; var REG33 = (ch && ch.reg) || R31, C33 = [], y = x, g = 0; while (y && g++ < 30) { C33.unshift(y); var p0 = y.prev ? REG33.filter(function (z) { return z.id === y.prev; })[0] : null; if (!p0) break; y = p0; }
      var out = []; for (var i = 0; i < C33.length - 1; i++) { var e0 = C33[i], e1 = C33[i + 1]; if (veq(e0.b, x.b) || !e0.at || !e1.at || !txt(e0.n)) continue;
        if (cur && e0.id === x.prev && mid.length) continue;   // همان مقدارِ میانیِ راهِ پیشین (mid)
        out.push({ o: e0.n, n: nNow, since29: String(e0.at), at29: String(e1.at), cl29: e0.cl || "", cid31: cid, oth31: !cur, h33: true }); }
      return out; };
    if (ch && ch.e && !ch.e.back) mid = mid.concat(hist33(ch.e, P0.n, curId31, true));
    var st29 = ch.e && ch.e.start29 && !ch.e.back ? ch.e.start29 : "", cl31 = P0.cl29 || (ch.e && ch.e.cl0) || "";
    var Dall = { o: D.o, n: D.n, parts: [{ o: P0.o, n: P0.n, at29: st29, cl29: cl31, cid31: curId31, src35: (ch && ch.e && (ch.e.src035 || ch.e.src0 || ch.e.src)) || "" }].concat(mid).concat(others.reduce(function (a, x) { var h33 = hist33(x, x.n, rootId31(x), false); return a.concat([part(x)]).concat(h33.length || !(A.Q31 && A.Q31.S33_CUR) && x.prev ? h33 : midOf(x)); }, [])) };
    if (mid.length || st29) D = { o: D.o, n: D.n, parts: [{ o: P0.o, n: P0.n, at29: st29, cl29: cl31 }].concat(mid) };
    /* کدام عددها به این اصلاح وابسته‌اند: همان موتور با همین یک داده (C1 — رفتارِ پیشین، بی هیچ عددِ تازه)؛ مقدارِ پیشنهادی: همان موتور با همهٔ داده‌های جاری (A1) */
    /* دورِ ۳۵ (stale35، R34-D-13 D tD1 p5 «۵ متر نیست، ۵٫۵» پس از «پرت ۱۰ ⇒ ۱۲ درصد»: «۲۲ ⇒ ۲۴٫۲» و «۱۸ میلیون و ۷۰۰ ⇒ ۲۰ میلیون و ۵۷۰» با «۱٫۱» ای ساخته شد که همان اصلاحِ پیشین
       «۱٫۱ ⇒ ۱٫۱۲» کهنه‌اش کرده و هنوز باز است): در بازحسابِ «همهٔ داده‌های جاری» (A1) نشانِ بازِ اصلاح‌های دیگر هم می‌ماند — عملوندی که خودش داده نیست (ریشه ندارد) و در همین گذر هم
       بازحساب نشد (der)، با مقدارِ پیشنهادیِ نشانِ بازِ خودش وارد می‌شود؛ نشانی که عدد ندارد ⇒ بازحسابِ این هم بی عدد. وارسیِ رکورد (همان رکورد + همان عدد در دفترِ کهنگی)، نه هم‌رقمی.
       قرنطینهٔ راهِ پیشین (فقط پذیرفته‌ها): Q31.S35_PREV. */
    var o2 = Object.assign({}, opt || {}, { prev27: ((opt && opt.prev27) || []).filter(function (p0) { return p0 && (p0.acc29 || (p0.open35 && !(A.Q31 && A.Q31.S35_PREV))); }) }), C1 = staleCore25(RC, D, dbg, opt), A1 = staleCore25(RC, Dall, null, o2);
    /* دورِ ۳۵ (stale35، C32-5 «۳ ⇒ ۲٫۴» = ۲۴ ÷ ۱۰ با ۲۴ ای که پیشنهادِ «۲۴ ⇒ ۳۰» اش هنوز باز بود): عددی که بازحسابِ همهٔ داده‌های جاری (A1) برایش پیشنهادی نساخت، پیشنهادِ گذرِ تک‌داده (C1)
       را نمی‌گیرد وقتی داده‌های دیگری در کارند — آن عدد با ورودی‌های کهنه حساب شده است؛ اگر A1 گفت با ورودی‌های جاری همان می‌ماند (same35) ⇒ همان عدد، وگرنه بی عدد و بی پرسش. */
    var many35 = !(A.Q31 && A.Q31.S35_PREV) && (others.length > 0 || ((o2.prev27 || []).length > 0));
    /* فقط وقتی همان رکورد عددی دارد که دادهٔ اصلاح‌شدهٔ دیگری (مقدارِ پیشینش) یا نشانِ بازِ همان رکورد است — وگرنه حسابِ تک‌داده همان حسابِ جاری است (بانکِ R26 U7 «نیم کیلو» = ۸ ÷ ۱۸) */
    var touch35 = function (x) { try { var rc = RC.filter(function (r) { return r.k === x.k; })[0]; if (!rc) return true; var V = numOccs(String(rc.t || "")).map(function (o) { return o.v; });
        if ((o2.prev27 || []).some(function (p0) { return p0 && p0.k === x.k && !veq(p0.v, x.v); })) return true;
        return others.some(function (y) { return V.some(function (v) { return veq(v, y.a) || (y.a0 != null && veq(v, y.a0)); }); }); } catch (e) { return true; } };
    return C1.map(function (x) { var y = A1.filter(function (z) { return z.k === x.k && veq(z.v, x.v); })[0]; if (y) return Object.assign({}, x, { re: y.re, ask: y.ask, blk35: y.re == null && y.blk35 ? y.blk35 : false, rel: y.rel || x.rel, rd: y.rd });
      if (many35 && x.re != null && touch35(x)) { var s35 = (A1.same35 || []).filter(function (z) { return z.k === x.k && veq(z.v, x.v); })[0]; return s35 ? Object.assign({}, x, { re: x.v }) : Object.assign({}, x, { re: null, ask: false, blk35: "cur" }); } return x; }); }
  A.liveChain29 = function (sid, D, ctx) { try { var se = S.get(sid); if (!se) return null; var c = chain29(se, D, ctx); S.put(se); return c; } catch (e) { console.warn(e); return null; } };
  A.liveCorrReg29 = function (sid) { var se = S.get(sid); return se ? (se.corr29 || []).slice() : []; };
  /* دورِ ۳۱ (propagate، C89/C205 «every proposal equals the oracle's value with ALL current data»؛ A s04 p26/p27: پیشنهادِ «۲٫۲ ⇒ ۲» ِ اصلاحِ قیمت با ۶ وارث ساخته شده بود و پس از
     «همون ۵ نفر» همان «۲» ماند و پذیرفته شد): هر نشانِ بازِ کهنه پیشنهادش را با همان تابع (props29) و همان زنجیرهٔ خودش، ولی با مقدارِ جاریِ همهٔ داده‌ها پس از این اصلاح، دوباره می‌گیرد —
     پیشنهادِ پیشین در تاریخچهٔ همان عدد (reH) می‌ماند. فقط عددی که همان نشان دارد؛ عددِ تازه‌ای افزوده نمی‌شود و نشانی پاک نمی‌شود. */
  function refresh31(ENT, cur, se, recsOf) { if (!se || !Array.isArray(ENT)) return; var R = reg29(se), RC = null;
    ENT.forEach(function (x) { if (!x || x === cur || !x.c29 || !(x.items || []).length) return; var e = R.filter(function (z) { return z.id === x.c29; })[0]; if (!e || e.sup) return;
      var pe = e.prev ? R.filter(function (z) { return z.id === e.prev; })[0] || null : null, ch = { e: e, prevE: pe, others: R.filter(function (z) { return !z.sup && z !== e && !z.back && z.id !== e.prev; }) };
      if (!ch.others.length) return; var D = x.D31 ? { o: x.D31.o, n: x.D31.n, cl29: x.D31.cl29 || "" } : { o: x.from.o, n: x.from.n }; if (RC == null) RC = recsOf();
      var it2 = props29(RC, D, ch, null, { clause: x.cl31 || "", ord27: x.o27 || null, prev27: [] });
      x.items.forEach(function (it) { var y = it2.filter(function (z) { return z.k === it.k && veq(z.v, it.v); })[0]; if (!y || y.re == null || it.re == null || veq(y.re, it.re)) return; (it.reH = it.reH || []).push({ re: it.re, at: nowISO(), how: "C89: recomputed with every datum's current value" }); it.re = y.re; if (y.rd != null) it.rd = y.rd; }); }); }
  /* ---- دورِ ۳۱ (propagate، C199 «a single value replaced by a range»؛ D31-12 tD3 p45 «دستمزدِ اتوکار ۱۵۰ نیست، بین ۱۴۰ تا ۱۶۰ ـه» ⇒ «۶۰۰ هزار ⇒ ۵۶۰ هزار» با سرِ پایینِ بازه؛
     B31·D37 nB3 p15 «از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰ نیست، از ۱ میلیون تا ۱ میلیون و ۳۰۰» ⇒ «چیزی ثبت نشده بود») ----
     بازه یک مقدارِ تازه نیست: هر وابسته با همان تابعِ پیشنهاد (props29، همان زنجیره و همهٔ داده‌های جاری) یک بار با سرِ پایین و یک بار با سرِ بالا بازحساب می‌شود؛ اگر رابطه در بازه یکنواست
     (مقدارِ میانهٔ بازه میانِ دو سر می‌افتد) پیشنهاد «از a تا b» است، وگرنه پرسیده می‌شود (هیچ عددی). بازه به جای بازه: هر سر با سرِ همتای خودش (کمترین با کمترین، بیشترین با بیشترین). */
  function range31(t) { try { t = String(t || ""); if (!/(?:^|[\s‌])تا(?=[\s‌])/.test(t)) return null; var O = occs24(t).filter(function (o) { return !o.word && !/^(?:هزار|میلیون|میلیارد|میلیار)$/.test(String(o.raw || t.slice(o.s, o.e))); }); if (O.length !== 2) return null;   // واژهٔ بزرگیِ تنها («۹۰۰ هزار») عدد نیست
      var mid = t.slice(O[0].e, O[1].s); if (!/^[\s‌]*(?:هزار|میلیون|میلیارد)?[\s‌]*(?:تومن|تومان|متر|کیلو|سانت|لیتر|درصد|٪)?[\s‌]*تا[\s‌]*$/.test(mid)) return null;
      var pre = t.slice(0, O[0].s); if (!/(?:^|[\s‌،,:])(?:بین|از)[\s‌]*$/.test(pre)) return null;
      var M = function (o) { return o.mag30 || 0; }, lo = O[0], hi = O[1]; if (!M(lo) && M(hi)) { var w = MAG31.exec(mid); if (w) lo = Object.assign({}, lo, { mag30: magV27(w[1]) }); }
      var val = function (o) { return o.v * (M(o) || 1); }; if (val(lo) >= val(hi)) return null;
      var raw = function (o, other) { var r = String(o.raw || t.slice(o.s, o.e)); if (M(o) && !o.cmp30) { var w0 = MAG31.exec(t.slice(o.e)); if (w0 && r.indexOf(w0[1]) < 0) r = String(t.slice(o.s, o.e + w0[0].length)).trim(); }
        if (!M(o) && M(other) && MAG31.exec(mid)) r = r + " " + MAG31.exec(mid)[1]; return r; };
      return { lo: { raw: raw(lo, hi), v: lo.v, mag: M(lo) }, hi: { raw: raw(hi, lo), v: hi.v, mag: M(hi) }, text: t.slice(O[0].s, O[1].e) }; } catch (e) { return null; } }
  A.liveRange31 = range31;
  function midRaw31(rg) { var m = rg.lo.mag || rg.hi.mag || 0, a = rg.lo.v * (rg.lo.mag || m || 1), b = rg.hi.v * (rg.hi.mag || m || 1), v = (a + b) / 2; return m && MAGN30[m] ? fmtQ30(v / m, m, false) : fmtNum(v, { fa: true }); }
  /* سه بازحساب (پایین، بالا، میانه) ⇒ یک فهرست: rg = [کمینه، بیشینه] یا ask (یکنوا نیست / عددی نیامد) */
  function mergeRange31(Lo, Hi, Mi) { return Lo.map(function (x) { var h = Hi.filter(function (y) { return y.k === x.k && veq(y.v, x.v); })[0], m = Mi.filter(function (y) { return y.k === x.k && veq(y.v, x.v); })[0];
      if (!h || x.re == null || h.re == null) return Object.assign({}, x, { re: null, ask: true, rg: null });
      var a = Math.min(x.re, h.re), b = Math.max(x.re, h.re), mono = !!m && m.re != null && m.re >= a - 1e-9 && m.re <= b + 1e-9;
      return Object.assign({}, x, { re: null, rd: x.rd || h.rd, rg: mono ? [a, b] : null, ask: !mono, rgAsk: !mono }); }); }
  function fmtRg31(x) { if (!x.rg) return "؟ (رابطه در این بازه یکنوا نیست — کدام سر؟)"; var lo = Object.assign({}, x, { re: x.rg[0] }), hi = Object.assign({}, x, { re: x.rg[1] }); return "از " + fmtRe25(lo) + " تا " + fmtRe25(hi); }
  A.liveFmtRg31 = fmtRg31;
  /* همان زنجیره بی ثبت: رونوشتِ ثبتِ اصلاح‌ها (بازه مقدارِ تازهٔ یگانه نیست؛ ثبتِ بازه در ثبتِ اصلاح‌ها ساخته نشده — handoff) */
  function rangeItems31(se, D, rg, recs, ctx, opt) { var mk = function (raw) { var De = { o: D.o, n: raw, cl29: D.cl29 || "" }, ch = null;
      if (se) { var cl = { id: se.id, msgs: se.msgs, corr29: JSON.parse(JSON.stringify(se.corr29 || [])) }; try { ch = chain29(cl, De, ctx || {}); De = ch.D; } catch (e) { ch = null; } }
      return props29(recs, De, ch, null, opt || {}); };
    return mergeRange31(mk(rg.lo.raw), mk(rg.hi.raw), mk(midRaw31(rg))); }
  function rangeMark31(pid, D, base, rg) {
    var se = base && base.sess ? S.get(base.sess) : null, P = numParts0(D)[0]; if (!P) return null;
    var items = rangeItems31(se, D, rg, staleRecs(pid, base && base.sess), { src: base.src || "", cm: base.cm || "", mAt: base.mAt || "", at: base.cAt || base.at || "" }, { clause: (base && base.clause) || "", ord27: (base && base.ord27) || null, prev27: [], qual30: base && base.cur30 ? qual30Of(base.cur30) : null });
    if (!items.length) return null; var pg = pgOf(pid), L = live(solOf(pg)), from = { o: P.o, n: rg.text };
    var ent = { at: (base && base.at) || nowISO(), src: (base && base.src) || "", sess: (base && base.sess) || "", c29: "", from: from, items: items, rg31: true };
    L.stale24 = (L.stale24 || []).filter(function (x) { return !(x.from.o === from.o && x.from.n === from.n); }).concat([ent]);
    if (L.prior && Array.isArray(L.prior.steps)) L.prior.steps.forEach(function (x, i) { var mine = items.filter(function (it) { return it.k === "prior:" + (x.n || i + 1); }); if (mine.length) x.stale25 = { at: ent.at, from: from.o, to: from.n, nums: mine.map(function (it) { return { v: it.v, re: null, rg: it.rg, ask: !!it.ask }; }) }; });
    S.put(pg); var U = function (X) { return X.filter(function (t, i) { return X.indexOf(t) === i; }); };
    return { kind: "stale", label: "عددهای حساب‌شده از «" + clip(from.o, 30) + "»", old: U(items.map(function (x) { return fmtV30(x); })).join("، "),
      new: "کهنه پس از اصلاح — با بازهٔ «" + clip(from.n, 40) + "» دوباره حساب شود (" + U(items.map(function (x) { return fmtV30(x) + " ⇒ " + fmtRg31(x); })).join("، ") + ")", why: "این عددها در نوشتهٔ خودش حاصلِ حساب از «" + clip(from.o, 30) + "» بودند؛ مقدارِ تازه بازه است" }; }
  /* دورِ ۳۵ (stale35، A34-13 A s08 p15 «معمای خودم … نمیشه ۱۳، میشه ۱۴ دقیقه» ⇒ «عددهای حساب‌شده از «۱۳ دقیقه»: «۱۳، ۲۲، ۱۸، ۱۱، ۴، ۱۵» … (۱۸ ⇒ ۱۹، ۴ ⇒ ۵ …)»):
     وقتی گزارشِ وارسی‌شدهٔ مدل می‌گوید آنچه اصلاح شد **جوابِ خودِ او** است (retract.what = "ans")، مقدارِ پیشین حاصلِ کارِ اوست، نه داده‌ای که چیزی از آن حساب شده باشد —
     عددهای عبارتِ خودِ جواب («۹−۵=۴، بعد ۹+۴=۱۳») ورودیِ آن‌اند، و عددهای مسئلهٔ دیگر («۱۱ + ۷ = ۱۸») هیچ پیوندِ ثبت‌شده‌ای با آن ندارند. پس موتورِ کهنگیِ عددی (هم‌مقداری و
     رابطهٔ حدسیِ ردهٔ ج) برای اصلاحِ جواب اجرا نمی‌شود؛ آنچه بر جواب بنا بود (حکمِ وارسی، «حل شد») را گزارشِ خودِ مدل (rests) و setAsideDeps کنار می‌گذارند، و گامی که پیوندِ ثبت‌شده
     (der33) دارد مثلِ پیش. قرنطینهٔ راهِ پیشین: Q31.S35_ANS. */
  function ansRes35(o) { return !!o && String(o.what || "") === "ans" && !(A.Q31 && A.Q31.S35_ANS); }
  A.liveAnsRes35 = ansRes35;
  function staleMark(pid, D, base) { D = amt35(D); var rg31 = base && base.fix31 ? range31(base.fix31) : null;   // دورِ ۳۵ (A34-33)
    if (rg31 && D && !D.parts && !range31(D.o)) { try { var r31 = rangeMark31(pid, D, base, rg31); if (r31) return r31; } catch (e31) { console.warn(e31); } }
    /* بازه به جای بازه: دو جفت (سرِ پایین، سرِ بالا) */
    var ro31 = D && !D.parts ? range31(D.o) : null, rn31 = D && !D.parts ? range31(D.n) : null;
    if (ro31 && rn31) D = { o: D.o, n: D.n, parts: [{ o: ro31.lo.raw, n: rn31.lo.raw }, { o: ro31.hi.raw, n: rn31.hi.raw }].filter(function (p) { return nz(p.o) !== nz(p.n) && (!!numPair30(p.o, p.n) || !!numPair(p.o, p.n)); }) }; if (D.parts && !D.parts.length) D = null; if (!D) return null;
    return staleMark1(pid, D, base); }
  /* دورِ ۳۵ (stale35، R34-D-13): نشان‌های بازِ دفترِ کهنگیِ سشن (se.stale26، اصلاح‌هایی که پیش از ثبتِ مسئلهٔ زنده یا در گفت‌وگو آمدند) — برای همان گذرِ prev27؛ کلیدِ «msg:<mid>» ِ
     گفت‌وگو در رکوردهای مسئلهٔ زنده «msg:<sid>:<mid>» است. فقط نشانِ اصلاحِ دیگری (نه زنجیرهٔ همین داده) و نه پذیرفته‌شده. */
  function open35(se, skip, live, recs) { var out = []; if (!se || (A.Q31 && A.Q31.S35_PREV)) return out;
    var add = function (k, it) { if (!out.some(function (y) { return y.k === k && veq(y.v, it.v); })) out.push({ k: k, v: it.v, re: it.re == null ? null : it.re, open35: true, acc29: !!it.acc && it.re != null }); };   // پیشنهادِ پذیرفته‌شده مقدارِ جاریِ همان عدد است (C32-5)
    /* متنِ رکوردِ گفت‌وگو (پیامِ خودش، صورتِ گفت‌وگو، نتیجهٔ گفت‌وگو) — رکوردِ مسئلهٔ زنده‌ای که نقلِ همان متن است (گامِ «کارِ پیشین» از همان پیام) همان نوشته است */
    var srcT = function (k) { k = String(k); if (/^msg:/.test(k)) { var m = msgFind(se, k.split(":").pop()); return m ? String(m.text || "") : ""; } if (k === "stmt") return String((se.coach || {}).stmt || ""); var r = /^res:(\d+)$/.exec(k), e = r ? (se.coachEv || [])[+r[1]] : null; return e && e.src20 ? String(e.src20.span || "") : ""; };
    (se.stale26 || []).forEach(function (x) { if (!x || (skip && skip(x))) return; (x.items || []).forEach(function (it) { if (!it || (it.acc && it.re == null) || it.k == null) return; var k = live && /^msg:/.test(String(it.k)) && String(it.k).split(":").length === 2 ? "msg:" + se.id + ":" + String(it.k).slice(4) : it.k;
      add(k, it);
      if (live && Array.isArray(recs)) { var T = nz(srcT(it.k)).replace(/[\s\u200c]+/g, " "); if (T.length >= 8) recs.forEach(function (rc) { var t = nz(String(rc.t || "")).replace(/[\s\u200c]+/g, " ").trim(); if (t.length >= 6 && T.indexOf(t) >= 0 && numOccs(String(rc.t || "")).some(function (o) { return veq(o.v, it.v); })) add(rc.k, it); }); } }); }); return out; }
  /* دورِ ۳۵ (stale35، A34-5): عددِ وابسته‌ای که عملوندِ بی‌خاستگاه دارد (blk35) کهنه است و پرسیده نمی‌شود — «از … حساب شده بود؟» برای آن نادرست است (وابستگی‌اش روشن است، یک عملوندش نه) */
  function blkF35(items, sure) { var B = function (cur) { return items.filter(function (x) { return x.re == null && x.blk35 && (x.blk35 === "cur") === cur; }).map(function (x) { return fmtV30(x); }).filter(function (t, i, X) { return X.indexOf(t) === i && !sure.some(function (y) { return fmtV30(y) === t; }); }); }, O = B(false), Cu = B(true);
    return (O.length ? " — «" + O.join("، ") + "»: بی پیشنهاد — یکی از عددهای حسابش در هیچ نوشته‌ای خاستگاه ندارد؛ خودت با مقدارِ تازه دوباره حساب کن" : "") +
      (Cu.length ? " — «" + Cu.join("، ") + "»: بی پیشنهاد — صفحه نتوانست آن را با مقدارِ جاریِ همهٔ داده‌های اصلاح‌شده دوباره حساب کند؛ خودت دوباره حساب کن" : ""); }
  /* دورِ ۳۵ (stale35، A34-5 برچسبِ «عددهای حساب‌شده از «۳۵ تا»» وقتی داده «۳۲ تا» بود): برچسب همان مقداری است که **این** اصلاح جایش را گرفت (حلقهٔ آخرِ ثبت)، نه مقدارِ نخستِ زنجیره —
     شناسهٔ دفتر (from) همان می‌ماند. قرنطینه: Q31.S35_LAB. */
  function lab35(ch, oT) { try { if ((A.Q31 && A.Q31.S35_LAB) || !ch || !ch.e || !ch.e.prev || ch.e.back || !txt(ch.e.o)) return oT; var t = String(ch.e.o).trim();
      /* بندی که مقدارِ پیشین درونِ جمله‌ای آمده («خاله‌م هم سهم داره پس ۶ نفریم») برچسب نیست — خودِ همان عدد با بزرگی/یکای نوشته‌اش (cl ِ همان حلقه) */
      if (t.length > 24 || numOccs(t).length > 2 || tokz(t).length > 4) t = txt(ch.e.cl) ? String(ch.e.cl) : fmtNum(ch.e.a, { fa: true });
      return t || oT; } catch (e) { return oT; } }
  function staleMark1(pid, D, base) {
    /* دورِ ۲۹ (C89/C142): ثبتِ اصلاح در سشن، زنجیره به اصلاحِ پیشینِ همان داده، و پیشنهاد با مقدارِ جاریِ همهٔ داده‌ها (props29) */
    var se29 = base && base.sess ? S.get(base.sess) : null, ch29 = null; try { if (se29 && isNumD(D)) { ch29 = chain29(se29, D, { src: base.src || "", cm: base.cm || "", mAt: base.mAt || "", at: base.cAt || base.at || "" }); D = ch29.D; S.put(se29); } } catch (e29) { console.warn(e29); ch29 = null; }
    var fromO = D.parts ? D.parts.map(function (p) { return p.o; }).join("، ") : D.o, fromN = D.parts ? D.parts.map(function (p) { return p.n; }).join("، ") : D.n;
    var prev27 = []; try { prev27 = A.liveStale(pid).filter(function (x) { return !(x.from && x.from.o === fromO && x.from.n === fromN); }).map(function (x) { return { k: x.k, v: x.v, re: x.re, open35: true }; }); } catch (e27) { prev27 = []; }
    try { open35(se29, function (x) { return (x.from && x.from.o === fromO && x.from.n === fromN) || (ch29 && ch29.prevE && x.c29 === ch29.prevE.id); }, true, staleRecs(pid, base && base.sess)).forEach(function (p0) { if (!prev27.some(function (y) { return y.k === p0.k && veq(y.v, p0.v); })) prev27.push(p0); }); } catch (e35) { }   // دورِ ۳۵ (R34-D-13)
    /* زنجیره: ترتیبِ نوشتن از پیامِ نخستِ داده (src0)، نه از پیامِ اصلاحِ پیشین — وگرنه همهٔ نوشته‌های پیش از آن اصلاح «پیش از داده» خوانده می‌شدند (A29-14 s04 «۶ نفریم نه ۵») */
    var o27 = (base && base.ord27) || null; if (o27 && ch29 && ch29.e && ch29.e.src0 && ch29.e.src0 !== ch29.e.src) { var m0 = msgFind(se29, ch29.e.src0); o27 = Object.assign({}, o27, { preAt: m0 && m0.at ? String(m0.at) : "", edit: null }); }
    var items = props29(staleRecs(pid, base && base.sess), D, ch29, null, { clause: (base && base.clause) || "", ord27: o27, prev27: prev27, qual30: base && base.cur30 ? qual30Of(base.cur30) : null }); var pg = pgOf(pid), L = live(solOf(pg));
   
    /* زنجیره: نشانِ اصلاحِ پیشینِ همان داده جای خود را به این می‌دهد (در تاریخچه می‌ماند)؛ عددی که این پیشنهادِ تازه را گرفت از نشانِ اصلاح‌های دیگر هم «جاری» نمی‌ماند */
    var sup29 = function (x) { return ch29 && ch29.prevE && x.c29 === ch29.prevE.id; };
    if (ch29 && (ch29.prevE || items.length)) { var keep = []; (L.stale24 || []).forEach(function (x) { if (sup29(x)) { (L.stale24h = L.stale24h || []).push(Object.assign({ supAt: nowISO(), how: "superseded by a later correction of the same datum" }, x)); return; }
        x.items = (x.items || []).filter(function (it) { var hit = items.some(function (y) { return y.k === it.k && veq(y.v, it.v); }); if (hit) (L.stale24h = L.stale24h || []).push({ supAt: nowISO(), how: "superseded (current value of every datum)", from: x.from, item: it, c29: x.c29 || "" }); return !hit; });
        if (x.items.length) keep.push(x); }); L.stale24 = keep;
      /* دورِ ۲۹ (C160؛ بانکِ R29 #97 «نه ببخشید، همون ۴ درست بود»): اصلاحی که پس گرفته شد — داده به مقدارِ نخستش برگشت؛ پیشنهادهای ساخته بر مقدارِ پس‌گرفته در دفتر «کنار رفته» می‌شوند (در تاریخچه)، نه کهنهٔ باز */
      /* دورِ ۳۳ (stale33، R33-D-15 tD3 p15 «نه، همون ۱۲۰ درست بود» نشانِ کهنهٔ گام‌های ۲ و ۴ را هم پاک کرد که از اصلاحِ دیگری («۱۸۵ ⇐ ۱۹۵») بودند ⇒ «همه درست» با عددهای کهنه):
         پس‌گرفتنِ یک اصلاح فقط نشان‌هایی را کنار می‌گذارد که **همان** اصلاح ساخت — نشانِ هر گام منبعِ خودش را دارد (c29 ِ ثبت، یا جفتِ کهنه/تازه‌اش)؛ نشانِ دادهٔ دیگر می‌ماند. قرنطینه: Q31.S33_BACK. */
      var ids33 = {}, vals33 = []; try { var REG33 = ch29.reg || [], y33 = ch29.e, g33 = 0; while (y33 && g33++ < 30) { ids33[y33.id] = true; vals33.push(y33.a, y33.b); var p33 = y33.prev ? REG33.filter(function (z) { return z.id === y33.prev; })[0] : null; y33 = p33; } } catch (e33) { }
      var mine33 = function (m) { if (A.Q31 && A.Q31.S33_BACK) return true; if (m.c29) return !!ids33[m.c29]; var N = numOccs(String(m.from || m.frag || "") + " " + String(m.to || m.fix || "")).map(function (o) { return o.v; }); return !N.length || N.some(function (v) { return vals33.some(function (w) { return veq(v, w); }); }); };
      if (ch29.e && ch29.e.back && L.prior && Array.isArray(L.prior.steps)) L.prior.steps.forEach(function (x) { ["stale", "stale25"].forEach(function (k) { if (!x[k] || !mine33(x[k])) return; (x.staleHist = x.staleHist || []).push(Object.assign({ done: nowISO(), how: "withdrawn: the correction was taken back (C160)" }, x[k])); delete x[k]; }); });
      S.put(pg); }
    if (!items.length) return null;
    var ent = { at: (base && base.at) || nowISO(), src: (base && base.src) || "", sess: (base && base.sess) || "", c29: ch29 && ch29.e ? ch29.e.id : "", from: { o: D.parts ? D.parts.map(function (p) { return p.o; }).join("، ") : D.o, n: D.parts ? D.parts.map(function (p) { return p.n; }).join("، ") : D.n }, items: items,
      cl31: clip((base && base.clause) || "", 300), o27: o27 ? JSON.parse(JSON.stringify(o27)) : null, D31: D.parts ? null : { o: D.o, n: D.n, cl29: D.cl29 || "" } };
    L.stale24 = (L.stale24 || []).filter(function (x) { return !(x.from.o === ent.from.o && x.from.n === ent.from.n); }).concat([ent]);
    try { refresh31(L.stale24, ent, se29, function () { return staleRecs(pid, base && base.sess); }); } catch (e31) { console.warn(e31); }
    /* دفترِ «کارِ پیشین» (با P1): گامی که عددش کهنه شد نشان می‌گیرد — حکمش دست نمی‌خورد (نمایشِ ردیف با a45) */
    if (L.prior && Array.isArray(L.prior.steps)) L.prior.steps.forEach(function (x, i) { var mine = items.filter(function (it) { return it.k === "prior:" + (x.n || i + 1); }); if (mine.length) x.stale25 = { at: ent.at, from: ent.from.o, to: ent.from.n, c29: ent.c29 || "", nums: mine.map(function (it) { return { v: it.v, re: it.re, ask: !!it.ask }; }) }; });
    S.put(pg);
    var U = function (X) { return X.filter(function (t, i) { return X.indexOf(t) === i; }); };
    var sure = items.filter(function (x) { return x.re != null; }), askI = items.filter(function (x) { return x.re == null && !x.blk35; }), bF35 = blkF35(items, sure);
    var reF = U(uq30(sure).map(function (x) { return fmtV30(x) + " ⇒ " + fmtRe25(x); })), askF = U(askI.map(function (x) { return fmtV30(x); })).filter(function (t) { return !sure.some(function (x) { return fmtV30(x) === t; }); });
    var lb35 = lab35(ch29, ent.from.o);
    /* C11: فقط حسابِ خودِ صفحه «مقدارِ تازه» است؛ بقیه پرسیده می‌شوند */
    return { kind: "stale", label: "عددهای حساب‌شده از «" + clip(lb35, 30) + "»", old: U(items.map(function (x) { return fmtV30(x); })).join("، "),
      new: "کهنه پس از اصلاح — با «" + clip(ent.from.n, 30) + "» دوباره حساب شود" + (reF.length ? " (" + reF.join("، ") + ")" : "") + bF35 + (askF.length ? " — «" + askF.join("، ") + "»: از «" + clip(lb35, 30) + "» حساب شده بود؟ (صفحه رابطه‌اش را نشناخت و عددی پیشنهاد نمی‌کند)" : ""),
      why: "این عددها در نوشتهٔ خودش حاصلِ حساب از «" + clip(ent.from.o, 30) + "» بودند" };
  }
  /* نشان‌های زنده: فقط عددی که هنوز در متنِ همان رکورد هست (خودش درستش نکرده) */
  A.liveStale = function (pid) { try { var L = live(solOf(pgOf(pid))), out = [];
      (L.stale24 || []).forEach(function (ent) { var R0 = staleRecs(pid, ent.sess);
        /* دورِ ۲۷ (R2، B27·D6 bp2 «با ۶۰: ۶۰ × ۰.۱۵ = ۹ متر مکعب»): بازحسابِ خودش با مقدارِ درست نشان را پاک می‌کند — عددی که مقدارِ تازهٔ پیشنهادی‌اش را خودش پس از اصلاح نوشت دیگر کهنه نیست
           (بازحساب با مقدارِ پیشین — همان عددِ کهنه — نشان را نگه می‌دارد) */
        var after27 = []; try { var se27 = ent.sess ? S.get(ent.sess) : null; umsgs(se27).forEach(function (u) { if (String(u.at || "") > String(ent.at || "") && !acc28(u.text) && !ACCNO27.test(nz(u.text))) after27 = after27.concat(numOccs(u.text).map(function (o) { return o.v; })); }); } catch (e27) { after27 = []; }   // دورِ ۲۸ (C87): پذیرفتن بازحساب نیست
        ent.items.forEach(function (x) { if (x.acc) return; var rc = R0.filter(function (y) { return y.k === x.k; })[0]; if (!rc || !occs24(rc.t).some(function (o) { return veq(o.v, x.v); })) return;
        if (x.re != null && !veq(x.re, x.v) && after27.some(function (v) { return veq(v, x.re); })) return;
        if (!out.some(function (y) { return y.k === x.k && veq(y.v, x.v); })) out.push(Object.assign({ from: ent.from, at: ent.at }, x)); }); }); return out; } catch (e) { return []; } };
  function staleCard(pid) { var X = A.liveStale(pid); if (!X.length) return null;
    return h("div", { class: "card soft small lp-stale", dir: "rtl" }, h("p", {}, h("strong", {}, "🕰 کهنه پس از اصلاح: "), "این عددها در نوشتهٔ خودت از «" + clip(X[0].from.o, 30) + "» حساب شده بودند؛ اکنون «" + clip(X[0].from.n, 30) + "» است — دوباره حسابشان کن."),
      h("ul", {}, X.map(function (x) { return h("li", { "data-stale": x.k, "data-ask": x.re == null && !x.rg ? "1" : "0" }, x.lab + ": «" + x.raw + "»" + (x.rg ? " ⇒ با بازهٔ تازه می‌شود " + fmtRg31(x) + " — درست است؟" : x.re != null ? " ⇒ با مقدارِ درست می‌شود " + fmtRe25(x) + (x.rel ? " (از «" + clip(x.rel, 40) + "»)" : "") + " — درست است؟" : " — این عدد از «" + clip(x.from.o, 30) + "» حساب شده بود؟ اگر آری، دوباره حسابش کن (صفحه عددی پیشنهاد نمی‌کند)") + " (" + x.ctx + ")"); }))); }
  A.liveStaleCard = staleCard;
  /* مقدارِ نسخه‌ای از همان واقعیت (همان سنجهٔ copyCands): عددی ⇒ numCopy (مقدار+واحد+نقش)؛ واژه‌ای ⇒ جایگزینیِ کمینه وقتی همان واقعیت است */
  /* دورِ ۲۶ (Q2، C11؛ U34 s11 «صفحهٔ ۸×۸ (۱۰۰ خانه)»، U38 s17 «۱۸۰ مترمربع × ۰٫۱۲ متر × ۰٫۸ = ۱۹ متر»، C26-35 s23 «ضرب در ۳۰ تقسیم بر ۲۰ یعنی ۱٫۷۵»، بانکِ R26 #51/#56/#57):
     متنی که هم مقدارِ پیشین را دارد و هم عددی که در همان متن از آن حساب شده، نیمه‌کاره پیشنهاد نمی‌شود — یا حسابِ دقیقِ خودِ صفحه برای **کلِ** متن (همان موتورِ کهنگی، روی همان متن)،
     یا هیچ پیشنهادی (عددِ وابسته‌ای که صفحه رابطه‌اش را نشناخت در «🕰 کهنه پس از اصلاح» پرسیده می‌شود). mk(V) = همان جایگزینیِ مقدار، روی متنِ V. */
  function fullCopy26(v, nv, D, clause, mk) {
    if (nv == null || !D || !isNumD(D)) return nv; var it = [];
    var inf = {}; try { it = staleCore25([{ k: "x", lab: "", t: String(v), zone: "work" }], D, null, { clause: clause || "", noCtx: true, info: inf }); } catch (e) { return nv; }
    it = it.filter(function (x) { return x.k === "x"; }); if (!it.length) return nv;
    /* عملوندِ همان عبارت که صفحه با مقدارِ درست حسابش کرد («۳ × ۵ = ۱۵»: همان «۳») هم با مقدارِ درست نوشته می‌شود — وگرنه «۳ × ۵ = ۱۶» */
    (inf.occ || []).forEach(function (o) { if (o.rk !== "x" || !o.root || o.root.st !== "old" || o.root.q.nore || !o.run || !o.run.res || !o.run.res.der || o.word) return; var q = o.root.q, kq = q.u && o.u && UFAC[q.u] && UFAC[o.u] ? ufac(o.u) / ufac(q.u) : 1;
      it.push({ k: "x", raw: o.raw, re: q.b / kq, pos: o.s, v: o.v }); });
    if (it.some(function (x) { return x.re == null || !/^[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?$/.test(String(x.raw || "")); })) return null;
    var V = String(v), bad = false;
    it.slice().sort(function (a0, b0) { return b0.pos - a0.pos; }).forEach(function (x) { var s0 = x.pos % 1e6, raw = String(x.raw); if (V.slice(s0, s0 + raw.length) !== raw) { bad = true; return; }
      var k = Math.pow(10, dec25(raw) + 2), r = Math.round(x.re * k) / k; if (!veq(r, x.re)) { bad = true; return; }
      V = V.slice(0, s0) + fmtNum(r, { fa: /[۰-۹٠-٩]/.test(raw), sep: /٫/.test(raw) ? "٫" : /\./.test(raw) ? "." : "" }) + V.slice(s0 + raw.length); });
    if (bad) return null; var nv2 = null; try { nv2 = mk(V); } catch (e2) { nv2 = null; }
    if (nv2 == null && nz(V) !== nz(v)) nv2 = V;
    return nv2 != null && nz(nv2) !== nz(v) ? nv2 : null;
  }
  function copyVal24(v, D, oldClause, oldSent) { if (typeof v !== "string" || !txt(v)) return null; var nv = null;
    if (isNumD(D)) { nv = numCopy(v, D, oldClause, oldSent); nv = fullCopy26(v, nv, D, oldClause, function (V) { return numCopy(V, D, oldClause, oldSent); }); } else { nv = fixVal(v, D); if (nv != null && nz(nv) !== nz(v) && !sameFact(v, D, oldClause)) nv = null; }
    return nv != null && nz(nv) !== nz(v) ? nv : null; }
  function chatDraftsFollow(L, D, oldMsg, base, ch) {
    if (!D) return; var oc = fragClause(oldMsg, D), os = fragSent(oldMsg, D), hit = false;
    var one = function (owner, obj, key, lab, chatRec) { var v = obj[key], nv = copyVal24(v, D, oc, os); if (nv == null) return;
      var e = Object.assign({}, base, { field: key, old: v, new: nv, why: "اصلاح شد ⇐ «" + clip(v, 80) + "»", chatDraft: true }); if (owner !== obj) e.item = obj.id || ""; if (histHas(owner, e)) return;
      hist(owner, e); obj[key] = nv; if (chatRec && nz(chatRec.t) === nz(v)) { chatRec.was = chatRec.was || []; chatRec.was.push(v); chatRec.t = nv; } ch.push({ kind: "draft", label: lab, old: v, new: nv }); hit = true; };
    var d = L.uDraft, CF = { one: "کلِ مسئله", u: "مجهول", c: "شرط" };
    if (d && d.chat) { ["one", "u", "c"].forEach(function (f) { var cr = d.chat[f]; if (cr && cr.st === "ask" && nz(cr.t) === nz(d[f])) one(d, d, f, "پیش‌نویسِ «از گفت‌وگو» — " + CF[f], cr); });
      (d.dl || []).forEach(function (row, i) { var cr = row.chat; if (cr && cr.st === "ask" && nz(cr.t) === nz(row.t)) one(d, row, "t", "پیش‌نویسِ «از گفت‌وگو» — دادهٔ " + fa(i + 1), cr); }); }
    if (L.planChat && L.planChat.st === "ask" && nz(L.planChat.t) === nz(L.planDraft)) { var o0 = { t: L.planDraft }; one(L, o0, "t", "پیش‌نویسِ «از گفت‌وگو» — طرح", L.planChat); if (o0.t !== L.planDraft) L.planDraft = o0.t; }
    if (L.chatUnk && txt(L.chatUnk.t)) { var nu = copyVal24(L.chatUnk.t, D, oc, os); if (nu != null) { (L.chatUnk.was = L.chatUnk.was || []).push(L.chatUnk.t); L.chatUnk.t = nu; hit = true; } }
    (L.chatImpItems || []).forEach(function (it) { var ni = it && copyVal24(it.t, D, oc, os); if (ni != null) { (it.was = it.was || []).push(it.t); it.t = ni; } });
    return hit;
  }
  var RT_HOOKS = [];
  A.onRetract = function (cb) { if (typeof cb === "function" && RT_HOOKS.indexOf(cb) < 0) RT_HOOKS.push(cb); return function () { var i = RT_HOOKS.indexOf(cb); if (i >= 0) RT_HOOKS.splice(i, 1); }; };
  function pidsOf(se) {
    var o = []; var push = function (p) { if (p && rec(p) && o.indexOf(p) < 0) o.push(p); };
    push(se.lprob); (se.lprobLog || []).forEach(function (e) { push(e && e.p); });
    lives().forEach(function (r) { if (r.sess === se.id) push(r.p.id); });
    /* دورِ ۲۲ (P3، B·D3 s11، R4+): مسئله‌ای (حتی حل‌شده و از سشنِ دیگر) که رکوردی از پیام‌های همین سشن دارد هم به اصلاح می‌رسد — منبعِ رکورد، نه پنجرهٔ سشن */
    lives().forEach(function (r) { if (o.indexOf(r.p.id) >= 0) return; var so = solOf(pgOf(r.p.id)), L = so && so.live, u1 = so && so.u && so.u[1], b = so && so.b && so.b[1], hit = function (sr) { return !!(sr && (sr.sess === se.id || (sr.parts || []).some(function (p) { return p && p.sess === se.id; }))); };
      if (hit(r.src) || (u1 && (["one", "u", "c"].some(function (k) { return u1.src && hit(u1.src[k]); }) || (u1.dl || []).some(function (x) { return hit(x.src); }))) || (L && ((L.chat && L.chat.sess === se.id) || (L.plan && hit(L.plan.src)) || (L.steps || []).some(function (st) { return hit(st.src) || (st.out && hit(st.out.src)); }))) || (b && b.src && ["use", "glance", "chkHow"].some(function (k) { return hit(b.src[k]); }))) push(r.p.id); });
    return o;
  }
  function msgInWin26(se, pid, m) { try { var r = rec(pid); if (!r || !se || !m) return false; var i = (se.msgs || []).indexOf(m); if (i < 0) return false; return !!msgWin(se, r)(i); } catch (e) { return false; } }
  A.livePidsOfSess = function (sid) { var se = S.get(sid); return se ? pidsOf(se) : []; };   // دورِ ۲۲ (P3، B·D3): مربی همان مجموعهٔ مسئله‌های صفحه را برمی‌گرداند
  /* A.retractMsg(sessId, msgRef, newText|null, {frag, fix, what, by, corr}) — تنها ورودیِ مشترک (✏️ و مربی).
     newText ⇒ راهِ ✏️: متنِ حباب عوض می‌شود (پیشین در textHist) و diff از دو متن ساخته می‌شود. بی newText ⇒ frag/fix ِ سنجیده‌شده. */
  A.retractMsg = function (sid, ref, newText, opts) {
    var o = Object.assign({}, opts || {}), se = sid && S.get(sid); if (!se) return { ok: false, err: "سشن نیست" };
    var m = msgFind(se, ref); if (!m) return { ok: false, err: "پیامِ کاربر در این سشن نیست" };
    if (sysTurn(m.text)) return { ok: false, err: "نوبتِ سامانه/اصلاح ویرایش نمی‌شود" };
    var mid = msgId(m), D = null, at = nowISO();
    if (newText != null) {
      var nt = String(newText).trim(); if (!nt) return { ok: false, err: "متنِ خالی اصلاح نیست (پاک کردن نیست)" };
      if (nz(nt) === nz(m.text)) return { ok: false, same: true, err: "متن عوض نشد" };
      /* دورِ ۲۱ (bank #84): فقط نشانه‌گذاری عوض شد ⇒ متن ذخیره می‌شود، ولی نه تکه‌ای، نه رکوردی، نه رویدادِ خود-اصلاح */
      var T1 = tokz(m.text), T2 = tokz(nt); if (T1.length === T2.length && T1.every(function (w, i) { return eqT(w, T2[i]); })) { if (!o.keepText) editCommit(m, nt, o.by || "user", false); S.put(se);
        return shapeRes({ ok: true, punct: true, dup: true, changed: [], ask: [], mid: mid, frag: "", fix: "", note: "فقط نشانه‌گذاری عوض شد؛ رکوردی عوض نشد." }); }
      var F = tokz(m.text), X = tokz(nt), c = cores(F, X), ex = exactCore(String(m.text), nt);
      /* دورِ ۲۰ (RO4، B·D3/D·10): تکه و اصلاح عینِ متنِ پیام‌اند (با ویرگول و پرانتز) تا مربی همان را در پیامِ پیشین بیابد */
      D = ex ? { o: ex.o, n: ex.n, alt: { o: c.o, n: c.n } } : { o: c.o, n: c.n }; o.frag = o.frag || (ex ? ex.o : c.o); o.fix = o.fix || (ex ? ex.n : c.n); o.full = { old: String(m.text), new: nt };
      /* دورِ ۲۱ (R3f، B·D4 s17، bank #68/#69): ✏️ که چند عدد را جدا جدا عوض کرد ⇒ یک تکه برای هر span (هر کدام با همسایه‌اش)، نه یک تکهٔ درشت */
      var NP = numParts(tokz(m.text), tokz(nt)); if (NP && tokz(m.text).length === tokz(nt).length) D.parts = NP;
      /* دورِ ۲۲ (P3، بانکِ R22 #62): یک عددِ تنها که عوض شد («دو» ⇐ «سه») همسایهٔ معنادارش را هم با خود دارد («دو پیمونه» ⇐ «سه پیمونه») — تا «همان واقعیت» به معنا سنجیده شود */
      else if (isNum(D.o) && isNum(D.n) && tokz(D.o).length === 1) { var W1 = tokz(m.text), W2 = tokz(nt), ii = -1; for (var q1 = 0; q1 < W1.length && q1 < W2.length; q1++) if (!eqT(W1[q1], W2[q1])) { ii = q1; break; }
        if (ii >= 0 && W1.length === W2.length) { var rr = ctxTok(W1, ii, 1), ll = rr ? null : ctxTok(W1, ii, -1); if (rr) { D.win = W1[ii] + " " + rr; D.winN = W2[ii] + " " + rr; } else if (ll) { D.win = ll + " " + W1[ii]; D.winN = ll + " " + W2[ii]; } } }
    } else D = coreDiff(o.frag, o.fix, o.cur || "");
    if (!D) return { ok: false, err: "اصلاح فهمیده نشد" };
    var ev = { sess: se.id, mid: mid, msg: m, frag: o.frag, fix: o.fix, what: o.what || "", by: o.by || (newText != null ? "user" : "model"), newText: newText != null ? String(newText).trim() : null, diff: D, changed: [], pids: [] };
    var prior = (m.corr || []).some(function (x) { return nz(x.fix).indexOf(nz(D.n)) >= 0 && nz(x.frag).indexOf(nz(D.o)) >= 0; });
    /* ADDENDUM R3+ (A21-19): ✏️ ِ تکراری روی پیامی که اصلاحِ پیشینش چیزی را عوض کرده بود ⇒ «پیش‌تر اصلاح شده بود»، نه «هیچ رکوردی ساخته نشده بود» */
    var earlierFix = (m.corr || []).some(function (x) { return x.n > 0; });
    var asks = [];
    pidsOf(se).forEach(function (pid) { var ch = retractOne(pid, se, m, D, Object.assign({}, o, { by: ev.by, curText: o.cur || "" })); if (ch.length) { ev.pids.push(pid); ch.forEach(function (c) { c.pid = pid; ev.changed.push(c); }); } asks = asks.concat(ch.asks || []).concat(copyCands(pid, D, fragClause(o.full ? o.full.old : m.text, D), o.key, { sent: fragSent(o.full ? o.full.old : m.text, D), rests: o.rests, mid: mid, sid: se.id, what: o.what || "" })); });
    retractSess(se, m, D, Object.assign({}, o, { by: ev.by })).forEach(function (c) { ev.changed.push(c); });
    try { asks = asks.concat(sessCands(se, D, o.full ? o.full.old : m.text, { mid: mid, rests: o.rests })); } catch (e) { console.warn(e); }   // دورِ ۲۳ (Q4، A23-30): خواستهٔ سنجاق‌شده و حدس‌های گفت‌وگو
    asks = askCopies(se, asks, { mid: mid, frag: o.frag, fix: o.fix, key: o.key, rests: o.rests }); ev.ask = asks;
    /* دورِ ۲۷ (R2، C47): ترتیبِ نوشتن — ✏️: همان پیام (متنِ پیشین و تازه)؛ گفت‌وگو: پیامِ اصلاح‌کننده (تازه‌ترین پیامِ خودش پس از پیامِ اصلاح‌شده) */
    var ord27 = ord27Of(se, m, D, o.full ? { edit: o.full } : { cur: umsgs(se).filter(function (u) { return u !== m; }).filter(function (u, i, U0) { return i === U0.length - 1 && String(u.at || "") >= String(m.at || ""); })[0] || null });
    /* دورِ ۲۴ (R3، B24·D17): عددهای حساب‌شده از مقدارِ پیشین در هر مسئله‌ای که این اصلاح به آن رسید (تغییر یا پرسش) نشانِ «کهنه پس از اصلاح» می‌گیرند */
    /* دورِ ۲۶ (Q2، A26-15 s04/s07): … و در هر مسئله‌ای که پیامِ اصلاح‌شده در پنجرهٔ گفت‌وگوی آن است — حتی اگر هیچ رکوردی عوض نشد (عددِ حساب‌شده فقط در پیام‌های خودش بود) */
    try { ev.pids.concat(asks.map(function (q) { return q.pid; })).concat(pidsOf(se).filter(function (p0) { return msgInWin26(se, p0, m); })).filter(function (p0, i, X) { return p0 && X.indexOf(p0) === i && !ansRes35(o); }).forEach(function (pid) { var sc = staleMark(pid, D, { at: at, src: mid, sess: se.id, fix31: newText == null ? o.fix || "" : "", cm: mid, mAt: m.at || "", cAt: at, clause: fragClause(o.full ? o.full.old : m.text, D), ord27: ord27 }); if (sc) { sc.pid = pid; ev.changed.push(sc); } }); } catch (e) { console.warn(e); }
    RT_HOOKS.forEach(function (cb) { try { var x = cb(ev); if (Array.isArray(x)) x.forEach(function (c) { if (c) ev.changed.push(typeof c === "string" ? { kind: "coach", label: c, old: "", new: "" } : c); }); } catch (e) { console.error(e); } });
    if (ev.newText != null && !o.keepText) editCommit(m, ev.newText, ev.by, prior && !ev.changed.length);
    var PT = (D.parts || []).length > 1 ? D.parts.map(function (p) { return { frag: p.o, fix: p.n }; }) : [{ frag: o.frag || "", fix: o.fix || "" }];
    if (!(prior && !ev.changed.length)) PT.forEach(function (pt) { (m.corr = m.corr || []).push({ at: at, by: ev.by, frag: clip(pt.frag, 300), fix: clip(pt.fix, 300), what: o.what || "", n: ev.changed.length, pids: ev.pids.slice() }); });
    var full37 = null; try { full37 = A.DS37 && A.DS37.fullOf ? A.DS37.fullOf(o.full ? o.full.old : m.text, o.frag, o.fix, o.full) : null; } catch (e37) { full37 = null; }   /* rebuild37 dossier37e: the two whole texts, for the 📜 head pair */
    (se.retracts = se.retracts || []).push({ at: at, mid: mid, by: ev.by, frag: clip(o.frag || "", 300), fix: clip(o.fix || "", 300), full37: full37 || undefined, changed: ev.changed.map(function (c) { return { kind: c.kind, label: c.label, old: c.old, new: c.new, pid: c.pid || "" }; }), dup: prior && !ev.changed.length && !asks.length, ask: asks.map(function (q) { return q.id; }) });
    S.put(se);
    /* دورِ ۲۴ (R3، C24-12 s23): «what» ِ ✏️ از آنچه واقعاً عوض شد یا پرسیده شد — نه از هر رکوردی که از همان پیام ساخته شده بود (حدسِ همان پیام what=guess می‌کرد و
       مربی حدسِ «۱.۷۵ برابر» را با «۱۲۰» جایگزین می‌کرد)؛ فقط وقتی هیچ نبود، همهٔ رکوردهای همان پیام */
    var kinds0 = ev.changed.map(function (c) { return c.kind; }).concat(asks.map(function (q) { return /^(?:stmt|title)$/.test(String(q.path || "")) ? "stmt" : /^(?:u\.|dl:|prac)/.test(String(q.path || "")) ? "u" : /^plan/.test(String(q.path || "")) ? "plan" : /^(?:out|step)/.test(String(q.path || "")) ? "step" : ""; }).filter(Boolean)).filter(function (k) { return k !== "coach" && k !== "verdict" && k !== "state" && k !== "suff" && k !== "stale"; });
    var kinds = kinds0.length ? kinds0 : ev.changed.map(function (c) { return c.kind; }).concat(pidsOf(se).reduce(function (a, pid) { return a.concat(derivedSlots(pid, se, m).map(function (x) { return x.kind; })); }, []));
    var what = o.what || (kinds.indexOf("guess") >= 0 ? "guess" : kinds.indexOf("step") >= 0 ? "step" : kinds.indexOf("plan") >= 0 || kinds.indexOf("stepPlan") >= 0 ? "plan" : kinds.indexOf("ans") >= 0 ? "ans" : kinds.length ? "fact" : "said");
    var dupNow = (prior || earlierFix) && !ev.changed.length && !asks.length; if (dupNow && se.retracts.length) { se.retracts[se.retracts.length - 1].dup = true; S.put(se); }
    return shapeRes({ ok: true, changed: ev.changed, pids: ev.pids, mid: mid, dup: prior && !ev.changed.length && !asks.length, what: what, frag: o.frag, fix: o.fix, parts: PT, ask: asks, note: dupNow ? "پیش‌تر از همین پیام اصلاح شده بود؛ چیزِ تازه‌ای عوض نشد." : retractNote(ev.changed, o, asks) });
  };
  function editCommit(m, nt, by, silent) { if (!silent) (m.textHist = m.textHist || []).push({ text: m.text, at: nowISO(), by: by || "user" }); m.text = String(nt); m.editedAt = nowISO(); }
  /* راهِ ✏️ با مربی: برگرداندنِ صفحه (keepText) ⇐ نوبتِ «[اصلاحِ پیامِ قبلی]» ⇐ AS.retractApply ِ مربی (تکه هنوز در متنِ پیشین است) ⇐ همین: متنِ تازهٔ حباب.
     ch = تغییرهایی که مربی گزارش کرد (به سرگذشتِ همان اصلاح افزوده می‌شود تا دستیار همه را بداند) */
  A.liveEditCommit = function (sid, ref, nt, o) {
    var se = S.get(sid), m = se && msgFind(se, ref); if (!m) return false; o = o || {};
    if (nz(m.text) !== nz(nt)) editCommit(m, nt, o.by, !!o.silent);
    var R = se.retracts || [], last = R[R.length - 1], ch = (o.ch || []).filter(Boolean);
    if (last && ch.length && last.mid === msgId(m)) { ch.forEach(function (t) { last.changed.push({ kind: "coach", label: String(t), old: "", new: "" }); }); last.dup = false; var c = (m.corr || [])[m.corr.length - 1]; if (c) c.n += ch.length; }
    S.put(se); return true;
  };
  /* یک مسئلهٔ معین — قراردادِ مربی (a27 retractApply): A.liveRetract(pid, msgId, {what, fix, frag, old, msg, n, at, sess, by}).
     msgId = AS.msgId ِ پیامِ اصلاح‌شده (وگرنه n ِ ۱‌پایه یا متنِ msg)؛ by = شناسهٔ پیامِ اصلاح‌کننده (برای «… نه Y»). برمی‌گرداند {ok, changed, changes: [متن]، text}؛
     هیچ تغییر ⇒ changes خالی و text «چیزی …» (مربی آن را «تغییر» نمی‌خواند)؛ رد ⇒ text «ثبت نشد: …». دوباره‌خوانی با همان اصلاح بی‌اثر است. */
  function asResult(res) {
    shapeRes(res);
    /* دورِ ۲۶ (Q2، pwC1 «صورتِ مسئله: «ایده: آبیاری…» (اصلاح شد ⇐ «ایده: آبیاری…»)» — دو سوی یکسان، تغییر دیده نمی‌شد): متنِ بلند با پنجرهٔ تفاوت (a27 chLine20)، نه برشِ آغازِ متن */
    var CL26 = A.ASSIST && A.ASSIST.chLine20;
    res.changes = (res.changed || []).map(function (c) { if (CL26 && typeof c.old === "string" && typeof c.new === "string" && c.old && c.new && (c.old.length > 60 || c.new.length > 60)) { try { return CL26(c.label, c.old, c.new); } catch (e26) { } }
      return c.label + (c.old || c.new ? ": «" + clip(typeof c.new === "string" ? c.new : "", 60) + "» (اصلاح شد ⇐ «" + clip(typeof c.old === "string" ? c.old : "", 60) + "»)" : ""); });   // دورِ ۲۴ (R3، B24·D16): یک سو
    res.text = res.ok ? (res.changes.length ? "✓ " + res.changes.join("؛ ") : "چیزی از آن پیام در مسئلهٔ زنده ثبت نشده بود") + askLine(res.ask) : "ثبت نشد: " + (res.err || "");
    return res;
  }
  A.liveRetract = function (pid, ref, opts) {
    var o = opts || {}, r = rec(pid); if (!r) return asResult({ ok: false, err: "مسئله نیست" });
    var SE = S.all("achat", function (x) { return x && (!o.sess || x.id === o.sess) && (x.lprob === pid || r.sess === x.id || x.id === o.sess || (x.lprobLog || []).some(function (e) { return e && e.p === pid; })); });
    var se = null, m = null, byId = false;
    SE.some(function (x) { var y = msgFind(x, ref); if (y) { se = x; m = y; byId = typeof ref === "string" && msgId(y) === ref; return true; } return false; });
    if (!m && o.n != null) SE.some(function (x) { var y = msgFind(x, +o.n); if (y && (!o.msg || nz(clip(y.text, 300)) === nz(clip(o.msg, 300)) || msgTexts(y).some(function (t) { return nz(t).indexOf(nz(o.frag || "")) >= 0; }))) { se = x; m = y; byId = true; return true; } return false; });
    if (!m && txt(o.msg)) SE.some(function (x) { var y = umsgs(x).filter(function (u) { return msgTexts(u).some(function (t) { return nz(clip(t, 300)) === nz(clip(o.msg, 300)); }); }).pop(); if (y) { se = x; m = y; byId = true; return true; } return false; });
    if (!m) return asResult({ ok: false, err: "پیام در گفت‌وگوی این مسئله نیست" });
    if (o.newText != null) return asResult(A.retractMsg(se.id, m, o.newText, o));
    var frag = o.frag || (!byId && typeof ref === "string" ? ref : m.text), cm = o.by ? msgFind(se, o.by) : null, cur = o.cur || (cm ? cm.text : "");
    /* دورِ ۲۲ (P3، C22-8 s23 «۱.۵.۵ پیمونه»، D s37 «بر ۴ ⇐ بر ۵»، s34 «یه تا اسکیس»): در نوبتِ ✏️ صفحه همان دم با متنِ کاملِ پیشین/تازه برگرداند و پرسید
       (A.retractMsg ⇒ se.retracts)؛ تکه‌ای که مربی سپس برای همان ✏️ می‌فرستد («۴» ⇐ «۵» بی جایش) دوباره اعمال نمی‌شود — نه زنجیره روی متنِ تازه، نه پرسشِ تازه با عددِ تنها */
    if (cm && /^\s*\[اصلاحِ?[\s‌]*پیامِ?[\s‌]*قبلی\]/.test(String(cm.text || "")) && (se.retracts || []).some(function (x) { return x && x.mid === msgId(m) && x.by === "user" && !x.refused && String(x.at || "") <= String(cm.at || "~"); }))
      return asResult({ ok: true, changed: [], ask: [], edit: true, note: "✏️: صفحه همان دم از متنِ کاملِ پیام برگرداند (نتیجه‌اش در همان ساختار است)" });
    /* دورِ ۳۱ (bind، C205 (1)؛ C31-36 pwC2: مدل old «۱» / fix «۲» فرستاد، جملهٔ او «۲٪ … نه ۱٪»): وقتی جملهٔ خودِ او کمیتِ پیشین را کامل‌تر نام می‌برد (با یکا/درصد/بزرگی)
       و همان مقدار است، جفت از حرفِ اوست (coreDiff ⇒ named28/locate28)، نه از رقمِ تنهای مدل — رقمِ تنها «۱)» ِ فهرست را می‌گرفت */
    var nm31 = null; try { nm31 = txt(o.old) && isNum(o.old) && cur ? named28(cur, o.fix) : null; if (nm31) { var a31 = numOccs(nm31.o), b31 = numOccs(o.old); if (!(a31.length === 1 && b31.length === 1 && veq(a31[0].v, b31[0].v) && more31(nm31.o, o.old))) nm31 = null;
        if (nm31) { var Dn31 = coreDiff(frag, o.fix, cur); if (!Dn31 || Dn31.c88 !== "named") nm31 = null; } } } catch (e31) { nm31 = null; }
    /* … و وقتی مدل رقمِ تنها فرستاد (old «۲»، fix «۱٫۶») و جملهٔ او کمیت را نام نمی‌برد («۱٫۶ لیتر شد، نه ۲»)، هویتِ کمیت از تکه‌ای است که مدل نقل کرد: همان یک رقم در تکه با
       قیدِ نرخ و یکایش («دقیقه‌ای ۲ لیتره» ِ پمپ) — A31-42 tA1: «۲» ِ «۱۲ × ۲ = ۲۴ لیتر برای درختچه‌ها» کمیتِ دیگری است */
    var id31 = null; try { if (!nm31 && txt(o.old) && isNum(o.old) && txt(o.fix) && txt(frag)) id31 = ident31(frag, o.old, o.fix); } catch (e31) { id31 = null; }
    var D = id31 ? id31 : !nm31 && txt(o.old) && txt(o.fix) && msgTexts(m).some(function (t) { return fzHas(t, o.old); }) ? (rolePair(o.old, o.fix, cur) || growOld24(o.old, o.fix, msgTexts(m)) || { o: txt(o.old), n: txt(o.fix) }) : coreDiff(frag, o.fix, cur);   // دورِ ۲۴ (R3، B24·D5): نقشِ عدد
    if (!D) return asResult({ ok: false, err: "اصلاح فهمیده نشد" }); if (!byId || o.by) D = trim31(D);
    if (D && !(D.parts || []).length && D.ctx31 == null && txt(frag) && tokz(frag).length >= 2) D = Object.assign({}, D, { ctx31: String(frag).trim() });   // دورِ ۳۱: کمیتِ کاملِ تکهٔ نقل‌شده («۱۵۰ میلیون») همان کمیت است   // دورِ ۳۱ (bind، B31·D8)
    var o2 = Object.assign({}, o, { edit31: /^\s*\[اصلاحِ?[\s‌]*پیامِ?[\s‌]*قبلی\]/.test(String(cur || "")) || !!o.edit, by: "model", corrId: o.by || "", frag: frag, fix: o.fix, corr: o.corr || (cm ? clip(cm.text, 120) : ""), curText: cur });
    var ch1 = retractOne(pid, se, m, D, o2), ch = ch1.concat(retractSess(se, m, D, o2));
    /* دورِ ۳۶ (take36، A35-4 A s08 p15 «… نمیشه ۱۳، میشه ۱۴ دقیقه» با retract {what: ans, msg: «۹−۵=۴، بعد ۹+۴=۱۳», rests: [solved, verdict]} ⇒ «چیزی ثبت نشده بود»): جوابِ او رکوردِ متنی
       نداشت (solution «») ولی «حل شد» و حکمِ وارسیِ همین مسئله **پس از** همان پیام و در همان سشن ثبت شدند (منشأ) و شاهدِ آن‌ها همان جواب را به عدد نام می‌برد (old ِ مدل) — آنچه مدل
       گفت بر جواب بناست (rests) با همان موتور (setAsideDeps، با تاریخچه؛ پس‌گرفتن برش می‌گرداند) کنار می‌رود. بی rests، یا منشأ/شاهدِ دیگر ⇒ مثلِ پیش. قرنطینه: Q31.TK36_ANS */
    if (!ch.length && String(o.what || "") === "ans" && !(A.Q31 || {}).TK36_ANS) { try { var RS36 = restsOf(o.rests), pg36 = pgOf(pid), so36 = solOf(pg36), L36 = live(so36), b36 = so36.b && so36.b[1], mAt36 = String(m.at || "");
        var after36 = !!mAt36 && L36.state === "solved" && String(L36.stateAt || "") > mAt36 && !!L36.chat && L36.chat.sess === se.id && !txt(L36.chat.solution);
        var ev36 = [r.p.statement, b36 ? b36.chkHow : "", b36 ? (b36.chkMsgs || []).join(" ") : ""].concat((L36.solvedUses || []).map(function (u) { return u.t; })).filter(txt).join(" \n "), ON36 = numOccs(String(o.old || "")).filter(function (q) { return !q.word; });
        var named36 = ON36.length === 1 && numOccs(ev36).some(function (q) { return veq(q.v, ON36[0].v); });
        if (RS36 && (RS36.indexOf("solved") >= 0 || RS36.indexOf("verdict") >= 0) && after36 && named36) {
          var vb36 = !!(b36 && (b36.verdict === "verified" || b36.verdict === "maybe")) && RS36.indexOf("verdict") >= 0, at36 = nowISO(), why36 = "جوابی که بر آن بنا بود اصلاح شد («" + clip(o.old, 40) + "» ⇐ «" + clip(o.fix, 40) + "»)";
          if (vb36) { (b36.verdictHist = b36.verdictHist || []).push({ verdict: b36.verdict, chkRes: b36.chkRes || "", chkBy: b36.chkBy || "", at: at36, why: why36, src: msgId(m), by: "model" }); ch.push({ kind: "verdict", label: "حکمِ وارسی", old: chkVerdFa28(b36.verdict), new: "کنار رفت (بر جوابِ اصلاح‌شده بود)" }); b36.superseded = { at: at36, was: b36.verdict, why: why36 }; b36.verdict = "unverified"; b36.chkBy = "superseded"; }
          if (RS36.indexOf("solved") >= 0) { (L36.stateHist = L36.stateHist || []).push({ state: "solved", at: at36, was: L36.stateAt || "", why: why36 }); L36.state = "open"; L36.reopened = { at: at36, why: why36 }; ch.push({ kind: "state", label: "«حل شد»", old: "حل شد", new: "کنار رفت — اجرا دوباره باز شد", why: why36 }); }
          if (ch.length) { (L36.retracts = L36.retracts || []).push({ at: at36, sess: se.id, mid: msgId(m), frag: clip(frag || "", 300), fix: clip(o.fix || "", 300), what: "ans", by: "model", corr: o.corr || "", changed: ch.slice(), ans36: true }); S.put(pg36); } } } catch (e36) { console.warn(e36); } }
    var asks = askCopies(se, (ch1.asks || []).concat(copyCands(pid, D, fragClause(m.text, D), o.key, { sent: fragSent(m.text, D), rests: o.rests, mid: msgId(m), sid: se.id, what: o.what || "" })), { mid: msgId(m), frag: frag, fix: o.fix, key: o.key, rests: o.rests });
    try { if (!ansRes35(o) && (ch1.length || asks.length || msgInWin26(se, pid, m) || HELD31.length)) { var sc24 = staleMark(pid, D, { at: nowISO(), src: msgId(m), sess: se.id, cur30: cur || "", fix31: o.fix || "", cm: cm ? msgId(cm) : "", mAt: m.at || "", cAt: (cm && cm.at) || "", clause: fragClause(m.text, D37q(D, frag)), ord27: ord27Of(se, m, D, { cur: cm && cm !== m ? cm : null }) }); if (sc24) ch.push(sc24); } } catch (e) { console.warn(e); }   // دورِ ۲۴ (R3، B24·D17)؛ دورِ ۲۶ (Q2): پیامِ اصلاح‌شده در پنجرهٔ همین مسئله
    try { fill31(pid); } catch (e31) { console.warn(e31); }
    /* دورِ ۲۱ (R3h، B·D13 s19): اصلاحِ گفت‌وگو هم حبابِ منبع را نشان می‌زند (همان m.corr ِ ✏️) — یک بار برای هر تکه */
    var PT = (D.parts || []).length > 1 ? D.parts.map(function (p) { return { frag: p.o, fix: p.n }; }) : [{ frag: D.o, fix: D.n }];
    PT.forEach(function (pt) { if (!(m.corr || []).some(function (x) { return nz(x.frag) === nz(pt.frag) && nz(x.fix) === nz(pt.fix); })) (m.corr = m.corr || []).push({ at: nowISO(), by: "model", frag: clip(pt.frag, 300), fix: clip(pt.fix, 300), what: o.what || "", n: ch.length, pids: ch.length ? [pid] : [], chat: true }); else (m.corr || []).forEach(function (x) { if (nz(x.frag) === nz(pt.frag) && nz(x.fix) === nz(pt.fix) && ch.length) { x.n = (x.n || 0) + ch.length; if ((x.pids || []).indexOf(pid) < 0) x.pids = (x.pids || []).concat([pid]); } }); });
    S.put(se);
    return asResult({ ok: true, changed: ch, ask: asks, parts: PT, note: retractNote(ch, o, asks) });
  };
  /* ---- دورِ ۳۳ (take33 — خانوادهٔ «پس‌گرفتن»، §10.2): پس‌گرفتنِ یک اصلاح همهٔ آنچه همان اصلاح نوشت را دقیقاً به پیش از آن برمی‌گرداند ----
     ریشه (C30-16 aC3 p45 / pwC1 p40، A33-12 A s08 p15): «همون ۴ میلیون و ۲۰۰ درست بود» گزارشِ مدل است (retract با msg = جملهٔ اصلاحِ پیشین، fix = مقدارِ پیش از آن)؛ صفحه آن را
     اصلاحِ تازه‌ای روی پیامِ اصلاح می‌خواند که رکوردی از خودش ندارد ⇒ «چیزی ثبت نشده بود»، نشانِ کهنه ماند، و «حل شد»/«وارسی شد» ِ کنارگذاشته و صورتِ بازنویسی‌شده برنگشت.
     حالا (a27 undo33 تصمیمِ «پس‌گرفتنِ همان اصلاح» را فقط از گزارشِ مدل + دفترِ اصلاح‌ها می‌گیرد) این‌جا فقط دفترها خوانده می‌شوند: هر سطرِ تاریخچه‌ای که در بازهٔ زمانیِ
     همان اصلاح (w0..w1 ِ همان اجرای همگامِ اعمال) نوشته شد برگردانده می‌شود — مقدارِ کنونی هنوز همان «تازه» ِ آن سطر باشد (وگرنه دست نمی‌خورد: کارِ بعدیِ خودش است).
     هیچ واژه‌ای خوانده نمی‌شود. برمی‌گرداند [{label, old, new}] (old = آنچه بود، new = آنچه برگشت). */
  function inW33(t, w0, w1) { t = String(t || ""); return !!t && t >= String(w0) && t <= String(w1); }
  function undoHist33(owner, targets, w0, w1, sid, label, out) {
    (owner && owner.fixHist || []).forEach(function (e) { if (!e || e.undo33 || !inW33(e.at, w0, w1) || (e.sess && sid && e.sess !== sid) || typeof e.old !== "string") return;
      var T = targets.filter(function (x) { return x && (!e.item || x.id === e.item || x === owner) && typeof x[e.field] === "string" && nz(x[e.field]) === nz(e["new"]); });
      if (e.item) { var Ti = T.filter(function (x) { return x.id === e.item; }); if (Ti.length) T = Ti; }
      var x = T[0]; if (!x) return; var cur = x[e.field]; x[e.field] = e.old; e.undo33 = { at: nowISO() };
      (owner.fixHist = owner.fixHist || []).push({ at: nowISO(), field: e.field, item: e.item || undefined, old: cur, "new": e.old, why: "اصلاح پس گرفته شد — به پیش از آن برگشت", by: "undo33", sess: sid || e.sess || "" });
      out.push({ label: label(e), old: cur, "new": e.old }); }); }
  A.liveUndo33 = function (sid, w0, w1) {
    var out = []; try {
      lives().forEach(function (r) { var pid = r.p.id, pg = pgOf(pid), s = solOf(pg), L = live(s), n0 = out.length, ttl = clip(r.p.title || "", 40);
        var LB = { statement: "صورتِ مسئله", title: "عنوانِ مسئله", one: "کلِ مسئله", u: "مجهول/حکم", c: "شرط", t: "داده", guess: "حدس", solution: "جوابِ گفته‌شده در گفت‌وگو", what: "گام" };
        var lab = function (e) { return (LB[e.field] || e.field) + " ِ «" + ttl + "»"; };
        undoHist33(r, [r.p, r], w0, w1, sid, lab, out);
        var u1 = s.u && s.u[1]; if (u1) undoHist33(u1, [u1].concat(u1.dl || []), w0, w1, sid, lab, out);
        if (L.uDraft) undoHist33(L.uDraft, [L.uDraft].concat(L.uDraft.dl || []), w0, w1, sid, lab, out);
        var g = s.g && s.g[1]; if (g) undoHist33(g, [g], w0, w1, sid, lab, out);
        (L.steps || []).forEach(function (st) { undoHist33(st, [st, st.out, st.chatRep].filter(Boolean), w0, w1, sid, lab, out); });
        var b = s.b && s.b[1];
        if (b) { var vh = (b.verdictHist || []).filter(function (h) { return h && !h.undo33 && inW33(h.at, w0, w1); })[0];
          if (vh && b.verdict === "unverified") { var was = b.verdict; b.verdict = vh.verdict; if (vh.chkRes != null) b.chkRes = vh.chkRes; b.chkBy = vh.chkBy || b.chkBy; vh.undo33 = { at: nowISO() }; if (b.superseded && inW33(b.superseded.at, w0, w1)) { (b.supHist33 = b.supHist33 || []).push(b.superseded); delete b.superseded; }
            out.push({ label: "حکمِ وارسیِ «" + ttl + "»", old: was === "unverified" ? "وارسی نشده" : was, "new": vh.verdict === "verified" ? "وارسی شد" : vh.verdict }); }
          else if (b.chkSup && inW33(b.chkSup.at, w0, w1) && b.verdict === "unverified") { var cs = b.chkSup; b.verdict = cs.verdictPrev || "verified"; b.chkBy = cs.chkByPrev || "msgs"; (b.supHist33 = b.supHist33 || []).push(cs); delete b.chkSup;
            out.push({ label: "حکمِ وارسیِ «" + ttl + "»", old: "وارسی نشده", "new": b.verdict === "verified" ? "وارسی شد" : b.verdict }); } }
        var sh = (L.stateHist || []).filter(function (h) { return h && !h.undo33 && h.state === "solved" && inW33(h.at, w0, w1); })[0];
        if (sh && L.state === "open" && L.reopened && inW33(L.reopened.at, w0, w1)) { L.state = "solved"; if (sh.was) L.stateAt = sh.was; sh.undo33 = { at: nowISO() }; (L.reopenHist33 = L.reopenHist33 || []).push(L.reopened); delete L.reopened;
          out.push({ label: "وضعِ «" + ttl + "»", old: "دوباره باز", "new": "حل شد" }); }
        if (g && g.outSup && inW33(g.outSup.at, w0, w1)) { ["hit", "refuted", "proved"].forEach(function (k) { if (g.outSup[k]) g[k] = g.outSup[k]; }); (g.outSupHist33 = g.outSupHist33 || []).push(g.outSup); delete g.outSup; out.push({ label: "سرانجامِ حدسِ «" + ttl + "»", old: "کنار رفته", "new": "برگشت" }); }
        (L.steps || []).forEach(function (st) { if (st.out && st.out.guessSup && inW33(st.out.guessSup.at, w0, w1)) { var gs = st.out.guessSup; delete st.out.guessSup; st.out.guess = Object.assign({}, gs); delete st.out.guess.at; delete st.out.guess.why; } });
        var sl = (L.suffLog || []), sl1 = sl.filter(function (x) { return x && inW33(x.at, w0, w1) && x.where === "fix"; })[0];
        if (sl1) { var prev = sl.filter(function (x) { return x && String(x.at || "") < String(w0); }).pop(); if (prev) { sl.push({ at: nowISO(), d: A.today(), ans: prev.ans, why: "اصلاح پس گرفته شد — داوریِ پیشین برگشت", where: "undo33" }); out.push({ label: "داوریِ «با همین داده‌ها معین می‌شود؟»", old: sl1.ans, "new": prev.ans }); } }
        if (out.length > n0) S.put(pg); if (out.length > n0) S.put(r); });
      var se = S.get(sid);
      if (se) { var T = (se.coach || {}).story || {}, ns = 0;
        Object.keys(T).forEach(function (key) { ((T[key] && T[key].items) || []).forEach(function (it) { if (!it || !Array.isArray(it.was) || !it.was.length) return; var w = it.was[it.was.length - 1];
          if (w && typeof w === "object" && !w.undo33 && inW33(w.at, w0, w1) && typeof w.t === "string") { var cur = it.t; it.t = w.t; w.undo33 = { at: nowISO() }; ns++; out.push({ label: ({ whole: "کل در یک جمله", u: "مجهول", c: "شرط", d: "داده", plan: "طرح", step: "گام", res: "نتیجه", calc: "حسابِ تو" }[it.k] || "ثبت") + " (از گفت‌وگو)", old: cur, "new": w.t }); } }); });
        if (ns) S.put(se); }
    } catch (e) { console.warn(e); }
    return out;
  };
  /* ---- دورِ ۳۳ (take33، A32-2 A s09 p20 «۴۰۰ هم دقیق نبود … ۳۹۰» پس از «۳۸۰ ⇐ ۴۰۰»): اصلاحِ دومِ همان داده به رکوردهایی می‌رسد که اصلاحِ نخست نوشت ----
     ریشه: رکوردها فقط با پیامِ منشأشان انتخاب می‌شدند؛ گزارشِ مدل (retract.msg = جملهٔ پیامِ اصلاحِ نخست) پیامی را نشانه می‌گرفت که خودش رکوردی نساخته بود، پس صورتِ مسئله و
     دادهٔ فرم «۴۰۰» ماندند. حالا (a27: پیامِ نشانه‌گرفته خودش اصلاحِ پذیرفته‌شده است و پس‌گرفتن نیست) رکوردهایی که دفترِ همان اصلاح (بازهٔ w0..w1) نوشت و هنوز مقدارِ «تازه» ِ آن را
     دارند همان داده‌اند — زنجیرهٔ رکورد، نه واژه — و با همان موتورِ جایگزینی (fixVal) اصلاح می‌شوند، با تاریخچه. o = {old, fix, frag, cur, curId}. برمی‌گرداند [{label, old, new, pid}]. */
  A.liveChain33 = function (sid, w0, w1, o) {
    var out = []; try { o = o || {}; var D = txt(o.old) && txt(o.fix) ? (rolePair(o.old, o.fix, o.cur || "") || { o: txt(o.old), n: txt(o.fix) }) : coreDiff(o.frag || "", o.fix || "", o.cur || ""); if (!D) return out;
      lives().forEach(function (r) { var pid = r.p.id, pg = pgOf(pid), s = solOf(pg), L = live(s), n0 = out.length, ttl = clip(r.p.title || "", 40);
        var LB = { statement: "صورتِ مسئله", title: "عنوانِ مسئله", one: "کلِ مسئله", u: "مجهول/حکم", c: "شرط", t: "داده" };
        var walk = function (owner, targets) { (owner && owner.fixHist || []).slice().forEach(function (e) { if (!e || e.undo33 || e.chain33 || !inW33(e.at, w0, w1) || (e.sess && sid && e.sess !== sid) || typeof e["new"] !== "string") return;
          var x = targets.filter(function (y) { return y && (!e.item || y.id === e.item || y === owner) && typeof y[e.field] === "string" && nz(y[e.field]) === nz(e["new"]); }); if (e.item) { var xi = x.filter(function (y) { return y.id === e.item; }); if (xi.length) x = xi; } x = x[0]; if (!x) return;
          var cur = x[e.field], nv = null; try { nv = fixVal(cur, D); } catch (er) { nv = null; } if (nv == null || nz(nv) === nz(cur)) return;
          x[e.field] = nv; (owner.fixHist = owner.fixHist || []).push({ at: nowISO(), src: e.src || "", sess: sid || e.sess || "", by: "model", corr: clip(o.cur || "", 120), d: nz(D.o) + "⇒" + nz(D.n), field: e.field, item: e.item || undefined, old: cur, "new": nv, why: "اصلاحِ دومِ همان داده (رکوردی که اصلاحِ پیشین نوشته بود)", chain33: o.curId || true });
          out.push({ label: (LB[e.field] || e.field) + " ِ «" + ttl + "»", old: cur, "new": nv, pid: pid }); }); };
        walk(r, [r.p, r]); var u1 = s.u && s.u[1]; if (u1) walk(u1, [u1].concat(u1.dl || [])); if (L.uDraft) walk(L.uDraft, [L.uDraft].concat(L.uDraft.dl || []));
        if (out.length > n0) { S.put(pg); S.put(r); } });
    } catch (e) { console.warn(e); }
    return out;
  };
  /* ---- دورِ ۳۳ (take33): نقطهٔ ورودِ کوچک کنارِ موتورِ کهنگی (قلمروِ stale33؛ در تحویل نام برده شد) — نشان‌های «⟳ کهنه»/«عددهای حساب‌شده از …» که **همان** اصلاح
     (بازهٔ w0..w1) گذاشت، وقتی آن اصلاح پس گرفته شد، به تاریخچهٔ خودشان می‌روند (همان قراردادِ stale26h/stale24h/staleHist ِ زنجیرهٔ C160؛ پاک نمی‌شوند). منطقِ کهنگی را
     دوباره نمی‌سازد: نه رابطه‌ای می‌سنجد، نه نشانی می‌سازد. برمی‌گرداند شمارِ نشان‌های برداشته. */
  A.liveStaleWithdraw33 = function (sid, w0, w1, why) { var n = 0, how = why || "withdrawn: the correction was taken back (take33)"; try {
      var se = S.get(sid);
      if (se) { var keep = []; (se.stale26 || []).forEach(function (x) { if (x && inW33(x.at, w0, w1)) { (se.stale26h = se.stale26h || []).push(Object.assign({ supAt: nowISO(), how: how }, x)); n++; } else keep.push(x); }); se.stale26 = keep;
        var T = (se.coach || {}).story || {}; Object.keys(T).forEach(function (key) { ((T[key] && T[key].items) || []).forEach(function (it) { if (it && it.stale31 && inW33(it.stale31.at, w0, w1)) { (it.staleHist31 = it.staleHist31 || []).push(Object.assign({ done: nowISO(), how: how }, it.stale31)); delete it.stale31; n++; } }); });
        var evW = function (EV) { var hit = false; (EV || []).forEach(function (e) { if (e && e.stale31 && inW33(e.stale31.at, w0, w1)) { e.lines = (e.lines || []).filter(function (l) { return !STALE31.test(String(l || "")); }); (e.staleHist31 = e.staleHist31 || []).push(Object.assign({ done: nowISO(), how: how }, e.stale31)); delete e.stale31; n++; hit = true; } }); return hit; };
        evW(se.evlog); S.put(se); }
      lives().forEach(function (r) { var pid = r.p.id, pg = pgOf(pid), L = live(solOf(pg)), n0 = n, keep = [];
        (L.stale24 || []).forEach(function (x) { if (x && inW33(x.at, w0, w1) && (!x.sess || !sid || x.sess === sid)) { (L.stale24h = L.stale24h || []).push(Object.assign({ supAt: nowISO(), how: how }, x)); n++; } else keep.push(x); }); L.stale24 = keep;
        if (L.prior && Array.isArray(L.prior.steps)) L.prior.steps.forEach(function (x) { ["stale", "stale25"].forEach(function (k) { if (x[k] && inW33(x[k].at, w0, w1)) { (x.staleHist = x.staleHist || []).push(Object.assign({ done: nowISO(), how: how }, x[k])); delete x[k]; n++; } }); });
        (L.evlog || []).forEach(function (e) { if (e && e.stale31 && inW33(e.stale31.at, w0, w1)) { e.lines = (e.lines || []).filter(function (l) { return !STALE31.test(String(l || "")); }); (e.staleHist31 = e.staleHist31 || []).push(Object.assign({ done: nowISO(), how: how }, e.stale31)); delete e.stale31; n++; } });
        if (n > n0) S.put(pg); });
    } catch (e) { console.warn(e); }
    return n; };
  /* ---- دورِ ۲۰ (RO2): رکوردهای سطحِ سشن (موعد/یادآور، کارت) که از همان پیام ساخته شدند ---- */
  function hmFa(t) { return t ? fa(String(t)) : ""; }
  function wdFa(iso) { try { return new Date(String(iso).slice(0, 10) + "T12:00:00Z").toLocaleDateString("fa-IR", { weekday: "long", timeZone: "UTC" }); } catch (e) { return ""; } }
  /* دورِ ۲۱ (R3e، bank #65/#66): سطرِ موعد با نامِ روز («پنجشنبه ۳۰ مهر ۱۴۰۵») — همان که او گفته بود */
  function dlFa(x) { return (x.date ? (wdFa(x.date) ? wdFa(x.date) + " " : "") + A.fdate(x.date) : "") + (x.time ? "، ساعت " + hmFa(x.time) : ""); }
  /* مقداری که span ِ موعد از آن پیدا می‌شود: کار + روزِ هفته + روز و ماهِ خورشیدی + ساعت (بندِ خودِ او، نه عنوانِ موعد) */
  function dlVal(x) { var p = x.date ? jParts(x.date) : {}; return [x.what, x.date ? wdFa(x.date) : "", p.day ? p.day + " " + (FA_MON[p.month - 1] || "") : "", x.time || ""].join(" "); }
  A.liveDlVal = dlVal;
  /* ---- دورِ ۲۶ (Q2، D26-38 s34 p9 / s38 📜، بانکِ R26 #53): رکوردی که صفحه «از گفت‌وگو» از **همان پیام** ثبت کرد (نتیجه، گام، طرح، داده، مجهول … — دفترِ یک‌داستانِ سشن و رویدادِ 📜) نقلِ
     همان پیام است؛ ✏️ یا اصلاحِ همان پیام آن را هم تازه می‌کند (پیشین در تاریخچه: «اصلاح شد ⇐ …») — «از آن تکه هیچ رکوردی ساخته نشده بود» وقتی «نتیجه (از گفت‌وگو)» هنوز واژه‌های پیشین را دارد دروغ است. */
  /* دورِ ۳۱ (bind، C205 (2)): نشانِ «کهنه» ِ سطرِ خودش — قرارداد (a45/a40 و propagate می‌خوانند): e.stale31 / it.stale31 = { at, src, o, n, items: [{ raw, v, re|null, disp, redisp }], line }.
     line = «⟳ کهنه — با <n> ⇒ <پیشنهاد>» (یک عدد) یا «⟳ کهنه — با <n>: <پیشین> ⇒ <پیشنهاد>، …»؛ عددی که رابطه‌اش شناخته نیست ⇒ «… از <o> حساب شده بود — با <n> دوباره حساب شود (صفحه عددی پیشنهاد نمی‌کند)». */
  var STALE31 = /^⟳ کهنه — /, HELD31 = [], EDIT31 = false;
  /* سطرِ ادعای خودش: حسابِ نوشته (runs25 با حاصل)، سنجهٔ a46، یا رابطهٔ گفته‌شده میانِ دو عدد با «= / ≈ / میشه / می‌مونه / کم دارم / یعنی» («۲ متر مکعب = ۲۰۰۰ کیلوگرم»،
     «… ۸۰۰ هزار … میشه، ۱ میلیون و ۶۰۰ هزار می‌مونه») — نه سطرِ تنها-داده («پمپ باید ۱۲۵ متر مکعب رو تو ۸ ساعت بده») */
  var REL31 = /[0-9۰-۹٠-٩][^.!؟?؛\n]*?(?:[=≈]|(?:^|[\s‌])(?:میشه|می[‌\s]?شه|می[‌\s]?شود|می[‌\s]?مونه|میمونه|می[‌\s]?ماند|کم[\s‌]*دارم|کم[\s‌]*میارم|یعنی|برابرِ?|پس)(?![آ-ی]))[^.!؟?؛\n]*?[0-9۰-۹٠-٩]|[0-9۰-۹٠-٩][^.!؟?؛\n]*?(?:میشه|می[‌\s]?شه|می[‌\s]?مونه|میمونه|کم[\s‌]*دارم)(?![آ-ی])/;
  function claimLine31(t) { try { var O = ann25(String(t)), R = runs25(String(t), O); if (R.some(function (r) { return r && r.res; })) return true; if (A.STORY && A.STORY.arithChk && A.STORY.arithChk(String(t)).length) return true; return REL31.test(String(t)); } catch (e) { return false; } }
  A.liveHeld31 = function (t, D) { try { if (!D || !txt(t)) return false; if (!isNumD(D)) return claimLine31(t); var IT = staleCore25([{ k: "x", lab: "", t: String(t), zone: "work" }], D, null, { clause: "", noCtx: true }).filter(function (x) { return x.k === "x"; }); return IT.length > 0 || claimLine31(t); } catch (e) { return false; } };
  function staleOf31(D, IT, base) { var oT = D.parts ? D.parts.map(function (p) { return p.o; }).join("، ") : D.o, nT = D.parts ? D.parts.map(function (p) { return p.n; }).join("، ") : D.n;
    var X = uq30(IT), sure = X.filter(function (x) { return x.re != null; }), ask = X.filter(function (x) { return x.re == null; });
    var items = X.map(function (x) { return { raw: x.raw, v: x.v, re: x.re == null ? null : x.re, disp: fmtV30(x), redisp: x.re == null ? null : fmtRe25(x) }; });
    var line = !X.length ? "⟳ کهنه — «" + clip(oT, 30) + "» اصلاح شد (⇒ «" + clip(nT, 30) + "»)؛ حسابِ این سطر با مقدارِ تازه دوباره سنجیده شود" : "⟳ کهنه — با " + clip(nT, 40) + (sure.length === 1 && !ask.length ? " ⇒ " + fmtRe25(sure[0]) : sure.length ? ": " + sure.map(function (x) { return fmtV30(x) + " ⇒ " + fmtRe25(x); }).join("، ") : "")
      + (ask.length ? (sure.length ? " · " : " — ") + "«" + ask.map(function (x) { return fmtV30(x); }).join("، ") + "» از «" + clip(oT, 30) + "» حساب شده بود؛ دوباره حساب شود (صفحه رابطه‌اش را نشناخت و عددی پیشنهاد نمی‌کند)" : "");
    return { at: (base && base.at) || nowISO(), src: (base && base.src) || "", sess: (base && base.sess) || "", o: oT, n: nT, items: items, line: line }; }
  /* سطرهای نگه‌داشته‌ای که خودشان عددِ وابسته‌ای از مقدارِ پیشین نداشتند: عددهای کهنهٔ همان اصلاح (L.stale24 ِ تازه‌ترین) که در همان سطرند پیشنهادشان را می‌دهند */
  function fill31(pid) { var H = HELD31; HELD31 = []; if (!H.length) return; var L = live(solOf(pgOf(pid))), ent = (L.stale24 || [])[(L.stale24 || []).length - 1];
    H.forEach(function (h) { var e = h.e, line = String((e.lines || [])[0] || ""), V = occs24(line).map(function (o) { return o.v; });
      var IT = ent ? (ent.items || []).filter(function (x) { return V.some(function (v) { return veq(v, x.v); }); }) : [];
      if (!IT.length) return; var st = staleOf31(h.D, IT, h.base); e.stale31 = st; e.lines = e.lines.filter(function (l) { return !STALE31.test(String(l || "")); }).concat([st.line]); if (h.put) h.put(); }); }
  A.liveStaleOf31 = function (t, D) { try { if (!D || !isNumD(D)) return null; var IT = staleCore25([{ k: "x", lab: "", t: String(t), zone: "work" }], D, null, { clause: "", noCtx: true }).filter(function (x) { return x.k === "x"; }); return IT.length ? staleOf31(D, IT, null) : null; } catch (e) { return null; } };
  /* سطرِ «⟳ کهنه» ِ لحظهٔ نمایش: اگر پس از اصلاح خودش همان حساب را با مقدارِ تازه نوشت (هر پیشنهادِ دقیق در پیامی از خودش پس از آن، نه «آره» ِ پذیرش — همان سنجهٔ A.liveStale)
     ⇒ «✓ با … دوباره حساب کردی: …»؛ وگرنه همان سطرِ ذخیره‌شده. متنِ خودش و نشانش دست نمی‌خورند. */
  A.liveStale31Line = function (e) { try { var st = e && e.stale31; if (!st || !st.line) return null; var sure = (st.items || []).filter(function (x) { return x.re != null; }); if (!sure.length || (st.items || []).some(function (x) { return x.re == null; })) return st.line;
      var sid = (e.src && e.src.sess) || st.sess || "", se = sid ? S.get(sid) : null; if (!se) return st.line;
      var later = umsgs(se).filter(function (u) { return String(u.at || "") > String(st.at || "") && !acc28(u.text); }), vals = [];
      later.forEach(function (u) { numOccs(u.text).forEach(function (o) { vals.push(o.v); }); try { occs24(u.text).forEach(function (o) { if (o && o.v != null) vals.push(o.v); }); } catch (e1) { } });
      if (!sure.every(function (x) { return vals.some(function (v) { return veq(v, x.re); }); })) return st.line;
      return "✓ با " + clip(st.n, 40) + " دوباره حساب کردی: " + sure.map(function (x) { return x.redisp; }).join("، ") + " (پیشین: " + sure.map(function (x) { return x.disp; }).join("، ") + ")"; } catch (e2) { return e && e.stale31 ? e.stale31.line : null; } };
  A.liveStale31View = function (D) { try { ((D && D.events) || []).forEach(function (ev) { if (!ev || !ev.stale31 || !Array.isArray(ev.lines)) return; var l = A.liveStale31Line(ev); if (l == null) return; ev.lines = ev.lines.map(function (x) { return STALE31.test(String(x || "")) ? l : x; }); }); } catch (e) { console.warn(e); } return D; };
  /* دورِ ۳۲ (corr32، S1 A32-5 A s08 p14؛ C88): «نتیجهٔ همین سطرِ اوست» فقط وقتی سطر بازنویسی می‌شود که حسابِ خودِ سطر با مقدارِ تازه بخواند — سطری که حسابش
     درست بود («۹+۴=۱۳» ✓) و با مقدارِ تازه غلط می‌شود («۹+۴=۱۴» ✗) حسابِ درستِ خودش است، نه آنچه پس گرفت (جوابِ مسئله: «۱۳ دقیقه» ⇒ «۱۴ دقیقه»). وارسی = موتورِ
     حسابِ صفحه (a46 ST.arithChk) روی دو متن، نه واژه: پیش همه ✓ و پس از جایگزینی دست‌کم یک ✗ ⇒ سطر با واژه‌های خودش و نشانِ خودش می‌ماند (بی «⟳ کهنه»: هیچ عددِ آن از
     مقدارِ پس‌گرفته حساب نشده است). C86 («۱۸ میلیون × ۱۲ = ۲۱۶ هزار» ⇐ «۲۱۶ میلیون»: حسابِ غلطِ خودش درست می‌شود) دست نمی‌خورد. */
  var KEEP32 = [], KEPT32 = [];
  function arithKeep32(t, nv) { try { var AC = A.STORY && A.STORY.arithChk; if (!AC || nv == null) return false; var a = AC(String(t), String(t)) || [], b = AC(String(nv), String(nv)) || [];
      return a.length > 0 && a.every(function (c) { return c && c.ok === true; }) && b.some(function (c) { return c && c.ok === false; }); } catch (e) { return false; } }
  /* دورِ ۳۲ (corr32، B32·D22 nB3 p9/p12 «۲۵ ⇐ ۲۷ ⇐ ۲۸ ⇐ ۲۷»): ثبتِ «از گفت‌وگو» ای که مقدارِ کنونی‌اش را اصلاحِ پیشینی از **همین** پیام گرفت (it.was[].corr = متنِ پیامِ اصلاح‌کننده)
     همان داده است، نه نسخه‌ای در پیامِ دیگر — اصلاحِ دوم مثلِ اولی خودکار به آن می‌رسد و «این‌جا هم عوض شود؟» پرسیده نمی‌شود. وارسی = زنجیرهٔ رکورد (متنِ همان پیام)، نه واژه. */
  function chain32(it, srcText) { var k = nz(clip(String(srcText || ""), 120)); return !!k && ((it && it.was) || []).some(function (w) { return w && txt(w.corr) && nz(w.corr) === k; }); }
  function storyFollow26(se, m, D, base, ch, oldMsg) {
    var mid = msgId(m), C = se.coach || {}, T = C.story || {}, seen = {}; HELD31 = [];
    /* دورِ ۳۲ (corr32، R32-D-14 tD1 p26 «قرنیز ۱۶۰ نیست، ۱۷۰» ⇒ «… چیزی در صفحه ثبت نشده بود» با این‌که سطرِ «متری ۱۶۰ … ۱۸ × ۱۶۰ = ۲ میلیون و ۸۸۰» نشانِ «⟳ کهنه» گرفت):
       سطرِ نگه‌داشته‌ای که نشانِ کهنه گرفت هم تغییرِ ثبت‌شده است (kind: stale ⇒ «<رکورد>: «<سطرِ او>» — ⟳ کهنه …») — وگرنه سطرِ صفحه به او دروغ می‌گفت. */
    var LB32 = { whole: "کل در یک جمله (از گفت‌وگو)", u: "مجهول (از گفت‌وگو)", c: "شرط (از گفت‌وگو)", d: "داده (از گفت‌وگو)", plan: "طرح (از گفت‌وگو)", step: "گام (از گفت‌وگو)", res: "نتیجه (از گفت‌وگو)", calc: "حسابِ تو (از گفت‌وگو)" };
    var heldNote32 = function (label, t, line) { var k = "held:" + nz(t); if (seen[k] || /⟳|اصلاح شد ⇐/.test(String(t || ""))) return;   /* متنِ ساختهٔ صفحه (نشانِ کهنه/تاریخچه) سطرِ او نیست (B_nB1 r31) */ seen[k] = 1; ch.push({ kind: "stale", label: label, old: clip(String(t), 90), new: line, why: "سطرِ خودش با واژه‌های خودش ماند؛ عددهای وابسته‌اش کهنه شد" }); };
    var kept32 = function (t) { var k = nz(t); if (!KEPT32.some(function (x) { return nz(x.t) === k; })) KEPT32.push({ t: clip(String(t), 160), o: D.o, n: D.n }); };
    var fixT = function (t) { if (typeof t !== "string" || !txt(t)) return null; var nv = null; try { nv = fixVal(t, D, oldMsg); } catch (e) { nv = null; } if ((nv == null || nz(nv) === nz(t)) && D.alt) { try { nv = fixVal(t, D.alt, oldMsg); } catch (e2) { nv = null; } } return nv != null && nz(nv) !== nz(t) ? nv : null; };
    /* بانکِ R21 #75: سطرِ تغییر فقط تکهٔ متفاوت («۲۵۰» ⇐ «۲۰۰»)، نه کلِ نقلِ «بارش …» — متنِ کامل در تاریخچهٔ خودِ رکورد است */
    var note = function (label, o0, n0) { var k = nz(o0); if (seen[k]) return; seen[k] = 1; var oo = o0, nn = n0;
      try { var DF = A.ASSIST && A.ASSIST.diffFrag20, d = DF ? DF(o0, n0) : null; if (d && d.runs.length === 1 && d.o.length <= 40 && d.n.length <= 40 && d.o && d.n) { oo = d.o; nn = d.n;
          /* دورِ ۳۱ (bind، C205 (1)): تکهٔ رقمیِ کمیتِ مرکب («۷۰۰» ⇐ «۴۰۰») در سطرِ تغییر همان کمیتِ کامل است («۲ میلیون و ۷۰۰» ⇐ «۲ میلیون و ۴۰۰») */
          if ((isNum(oo) || MAGH31.test(nz(oo))) && (isNum(nn) || MAGH31.test(nz(nn))) && isNumD(D) && txt(D.o) && txt(D.n) && fzHas(o0, D.o) && fzHas(n0, D.n) && /(?:هزار|میلیون|میلیارد)/.test(D.o + D.n)) { oo = D.o; nn = D.n; } } } catch (e) { }
      try { var q37 = A.DS37 && A.DS37.qtyPair ? A.DS37.qtyPair(o0, n0, oo, nn, A.DS37.diffPos ? A.DS37.diffPos(o0, n0) : null) : null; if (q37) { oo = q37.o; nn = q37.n; } } catch (e37) { }   /* rebuild37 dossier37 (A36-2): never «میلیون.» ⇐ «هزار.»; dossier37d (F37-1): grown at the changed place */
      ch.push({ kind: "story", label: label, old: oo, new: nn, why: "همان پیام را خودش اصلاح کرد" }); };
    /* دورِ ۳۱ (bind، C205 (2) / C88؛ S1 A31-24 s02 p19 «بنزین ۴ میلیون و ۲۰۰ نبود، ۴ میلیون و ۵۰۰ بود» ⇒ سطرِ درستِ «… = ۵ میلیون و ۷۰۰» ِ او بازنویسی و ✗ شد):
       اصلاحِ گفت‌وگو (by: model) دادهٔ او را عوض می‌کند، نه سطری را که او از آن داده حساب کرده بود. سطری که عددی حاصل از مقدارِ پیشین دارد (همان موتورِ کهنگی روی همان سطر:
       held31) با واژه‌های خودش می‌ماند، نشانش با همان واژه‌ها سنجیده می‌ماند، و یک سطرِ «⟳ کهنه — با … ⇒ …» می‌گیرد (پیشنهادِ دقیق؛ بی رابطهٔ شناخته ⇒ پرسش بی عدد).
       سطرِ تنها-داده («بنزین ۴ میلیون و ۲۰۰») خودِ داده است و مثلِ پیش با تاریخچه عوض می‌شود. ✏️ ِ خودش (by: user) متنِ خودش را عوض کرده است — راهِ پیشین. */
    /* دورِ ۳۵ (stale35، B34·D9 B nB3 p11 «غذا نفری ۳۲۰ نیست، ۳۵۰ هزاره» پس از «مهمون‌ها ۲۵ ⇒ ۲۷ ⇒ ۲۸»: سطرِ «۲۵ × ۳۲۰ هزار = ۸ میلیون» ِ خودش «⟳ کهنه — با ۳۵۰ هزار ⇒
       ۸ میلیون و ۷۵۰» گرفت — با ۲۵ ِ کهنه، کنارِ «۸ میلیون ⇒ ۹ میلیون و ۸۰۰» ِ درستِ همان اصلاح): پیشنهادِ سطرِ نگه‌داشته فقط با موتورِ یکتای پیشنهاد (props29) و ثبتِ اصلاح‌ها ساخته
       می‌شود — هر دادهٔ دیگرِ اصلاح‌شده با مقدارِ **جاری‌اش** وارد می‌شود (وارسیِ رکورد: زنجیرهٔ ثبت + زمانِ نوشتن)؛ عددی که آن موتور با ورودی‌های جاری بازحساب نکرد عددِ پیشنهادی
       نمی‌گیرد (کهنه می‌ماند، بی عدد). بی هیچ اصلاحِ دیگری در ثبت، همان راهِ پیشین. قرنطینه: Q31.S35_HELD. */
    var cur35 = function (t, IT) { if (A.Q31 && A.Q31.S35_HELD) return IT; try { var Rg = reg29(se), p0 = pair29(D); if (!p0 || !Rg.length) return IT;
        var pe = Rg.filter(function (x) { return !x.sup && veq(x.b, p0.a); }).pop() || null, oth = Rg.filter(function (x) { return !x.sup && !x.back && x !== pe && !(veq(x.a, p0.a) && veq(x.b, p0.b)); });
        if (!oth.length) return IT;
        var IT2 = props29([{ k: "x", lab: "", t: String(t), zone: "work" }], D, { e: null, prevE: pe, others: oth, reg: Rg }, null, { clause: fragClause(oldMsg, D) || "", noCtx: true }).filter(function (x) { return x.k === "x"; });
        return IT.map(function (x) { var y = IT2.filter(function (z) { return veq(z.v, x.v); })[0]; return y && y.re != null ? Object.assign({}, x, { re: y.re, rd: y.rd != null ? y.rd : x.rd }) : Object.assign({}, x, { re: null, ask: true, cur35: true }); }); } catch (e35) { console.warn(e35); return IT; } };
    var held31 = function (t) { if (base.by !== "model" || EDIT31 || typeof t !== "string" || !txt(t)) return null;   // ✏️ ِ خودش متنِ خودش را عوض کرده است
      /* فقط سطری که کمیتِ بسته‌شده (به هویت، نه رقم — fixT با نگهبان‌های C205 (1)) در آن هست: «۱۲ × ۲ = ۲۴ لیتر برای درختچه‌ها» برای «دقیقه‌ای ۲ لیتر» ِ پمپ نه (A31-42) */
      if (fixT(t) == null) return null;
      /* دورِ ۳۶ (take36، A35-5 A s08 p16 «همون ۱۳ درست بود» پس از «… میشه ۱۴ دقیقه، چون ۹ + ۵ = ۱۴»): پس‌گرفتن (دفترِ اصلاح‌ها همان اصلاح را برگرداند) ادعای همان پیام را پس می‌گیرد،
         نه حسابِ نوشتهٔ درستش — سطری که هر حسابِ نوشته‌اش را صفحه ✓ می‌خواند بی نشانِ «⟳ کهنه» می‌ماند (حسابِ «۹ + ۵ = ۱۴» راست است). قرنطینه: Q31.TK36_TBK */
      if (base.tb36 && !(A.Q31 || {}).TK36_TBK) { try { var AC36 = A.STORY && A.STORY.arithChk, a36 = AC36 ? AC36(String(t), String(t)) || [] : []; if (a36.length && a36.every(function (c) { return c && c.ok === true && !c.ask; })) return KEEP32; } catch (e36) { } }
      /* … مگر آنچه اصلاح شد حاصلِ همین سطرِ اوست («۱۸ میلیون × ۱۲ = ۲۱۶ هزار» ⇐ «۲۱۶ میلیون»: درست کردنِ نتیجهٔ خودش، C86/C8) — آن سطر با تاریخچه عوض و دوباره سنجیده می‌شود */
      try { var rr31 = fzRe(String(D.o)), mm31 = rr31 && rr31.exec(String(t)); if (mm31) { var k31 = mm31[0].search(/[0-9۰-۹٠-٩]/); if (k31 >= 0 && resAt31(String(t), mm31.index + k31)) return arithKeep32(t, fixT(t)) ? KEEP32 : null; } } catch (e31) { }
      if (!isNumD(D)) return claimLine31(t) ? [] : null;
      try { var IT = staleCore25([{ k: "x", lab: "", t: String(t), zone: "work" }], D, null, { clause: fragClause(oldMsg, D) || "", noCtx: true }).filter(function (x) { return x.k === "x"; }); if (IT.length) return cur35(t, IT);
        /* سطری که حسابِ نوشته‌شده دارد (ادعای عددیِ خودش — a46/a45 همان سطر را می‌سنجند) و مقدارِ پیشین در آن است هم سطرِ خودش است: نگه داشته می‌شود؛ عددهای وابسته‌اش را
           موتورِ کهنگیِ همان اصلاح (staleMark) پس از این پر می‌کند (fill31) */
        if (claimLine31(t)) return []; return null; } catch (e) { return null; } };
    Object.keys(T).forEach(function (key) { ((T[key] && T[key].items) || []).forEach(function (it) { if (!it || (it.mid !== mid && !chain32(it, m.text)) || it.k === "prior") return; var h31 = held31(it.t); if (h31 === KEEP32) { kept32(it.t); return; } if (h31) { it.stale31 = staleOf31(D, h31, base); heldNote32(LB32[it.k] || "ثبتِ «از گفت‌وگو»", it.t, it.stale31.line); return; } var nv = fixT(it.t); if (nv == null) return; (it.was = it.was || []).push({ t: it.t, at: base.at, corr: base.corr || "" }); var o0 = it.t; it.t = nv;
      if (Array.isArray(it.pieces)) it.pieces = it.pieces.map(function (p) { return fixT(p) || p; }); note("ثبتِ «از گفت‌وگو»", o0, nv); }); });
    var evFix = function (L, put) { var hit = false; (L || []).forEach(function (e) { if (!e || !e.src || e.src.mid !== mid || (e.src.sess && e.src.sess !== se.id) || !/^c(?:res|step|plan23|data|unk|whole|cond|tried|lb|calc)$/.test(String(e.k || "")) || !(e.lines || []).length) return;
        var h31 = held31(e.lines[0]); if (h31 === KEEP32) { kept32(e.lines[0]); return; } if (h31) { var st31 = staleOf31(D, h31, base); e.stale31 = st31; e.lines = e.lines.filter(function (l) { return !STALE31.test(String(l || "")); }).concat([st31.line]); hit = true; heldNote32(String(e.title || "ثبتِ «از گفت‌وگو»"), e.lines[0], st31.line); if (!h31.length) HELD31.push({ e: e, put: put || function () { S.put(se); }, D: D, base: base }); return; }
        var nv = fixT(e.lines[0]); if (nv == null) return; var o0 = e.lines[0];
        /* دورِ ۲۸ (story، C86، S1 A28-5): نشانِ صفحه از متنِ تازهٔ سطر دوباره سنجیده می‌شود؛ نشانِ پیشین (بی جایگزینیِ رشته‌ای) به تاریخچه می‌رود (a45 ST.relines28) */
        e.lines = A.STORY && A.STORY.relines28 ? A.STORY.relines28(e, nv, o0, "اصلاح شد ⇐ «" + clip(o0, 160) + "»", fixT) : [nv].concat(e.lines.slice(1).map(function (l) { return /^اصلاح شد ⇐/.test(l) ? l : (fixT(l) || l); })).concat(["اصلاح شد ⇐ «" + clip(o0, 160) + "»"]); hit = true; note(String(e.title || "ثبتِ «از گفت‌وگو»"), o0, nv); }); if (hit && put) put(); };
    evFix(se.evlog, null);
    pidsOf(se).forEach(function (pid) { var pg = pgOf(pid); if (!pg) return; var L = live(solOf(pg)); evFix(L.evlog, function () { S.put(pg); });
      var h2 = false; (L.chatImpItems || []).forEach(function (it) { if (!it || it.mid !== mid) return; var nv = fixT(it.t); if (nv == null) return; (it.was = it.was || []).push(it.t); it.t = nv; h2 = true; }); if (h2) S.put(pg); });
  }
  function retractSess(se, m, D, o) {
    var mid = msgId(m), at = nowISO(), ch = [], dk = D ? nz(D.o) + "⇒" + nz(D.n) : "", oldMsg = o.full ? o.full.old : m.text;
    var base = { at: at, src: mid, sess: se.id, by: o.by || "user", corr: o.corr || "", d: dk, tb36: !!o.undo33 };
    EDIT31 = !!o.edit31 || /^\s*\[اصلاحِ?[\s‌]*پیامِ?[\s‌]*قبلی\]/.test(String(o.curText || o.cur || ""));   // ✏️ — در رکورد ذخیره نمی‌شود
    var done = function (x) { return (x.fixHist || []).some(function (y) { return y.src === mid && y.d === dk; }); };
    var rel = function (x, kind, val) { return keyHit({ kind: kind, src: x.src, obj: x }, o.key) || spanHit((x.src && x.src.span) || srcSpan(oldMsg, val), D, o); };
    /* دورِ ۲۲ (P3، D s38 «فردا ۸ صبح ⇐ ۱۰ صبح» با key=datum): کلیدِ «datum/fact» هم به موعد می‌رسد وقتی مقدارِ پیشین همان ساعت/روزِ موعد است — و موعدی که مربی
       منبع زد (src20) هم همان پیام را دارد */
    var dlHit = function (x) { var kk = String(o.key || "").split(":")[0].toLowerCase(); if (kk && ["datum", "fact", "data", "deadline", "plan", "date", "time"].indexOf(kk) < 0) return false;
      var pt = A.ASSIST && A.ASSIST.parseTime, t0 = pt && /ساعت|صبح|ظهر|عصر|شب|:/.test(nz(D.o + " " + D.n)) ? pt(D.o) : ""; if (x.time && t0 && t0 === x.time) return true;
      var w0 = wdOf(D.o); if (x.date && w0 && wdOf(D.n) && (new Date(x.date + "T12:00:00Z").getUTCDay() + 1) % 7 === w0.w) return true;
      var f0 = faDateOf(D.o); if (x.date && f0) { var jp = jParts(x.date); if (jp.month === f0.mo && jp.day === f0.d) return true; } return false; };
    /* دورِ ۲۳ (Q4، D23-6 s35 «شورایاری» ⇐ «شهرداریِ منطقه»): موعدِ دوپیامی — «چه» از یک پیام («… به شورایاری بدم») و تاریخ از پیامِ بعد («مهلتش ۱۵ آبانه») —
       موعدِ همین گفت‌وگو که «چه» اش همان واژه‌های پیشین را دارد هم به اصلاح می‌رسد (فقط اصلاحِ واژه‌ای، نه عددِ تنها) */
    var dlOwn = function (x) { return x.sess === se.id || (x.src20 && x.src20.sess === se.id) || (x.src && x.src.sess === se.id); };
    var dlWhat = function (x) { var o0 = txt(D.o); return !!o0 && !(D.parts || []).length && /[آ-ی]{2}/.test(o0) && !isNum(o0) && fzHas(x.what, o0); };
    S.all("deadline", function (x) { return x && !x.done && ((x.src && srcIs(x.src, se.id, mid)) || (x.src20 && x.src20.msg === mid && (!x.src20.sess || x.src20.sess === se.id)) || (dlOwn(x) && dlWhat(x))); }).forEach(function (x) {
      if (done(x) || !(rel(x, "deadline", x.what) || dlHit(x))) return;
      var before = dlFa(x), oc = fragClause(oldMsg, D), nc = fixVal(oc, D) || o.fix || "", pt = A.ASSIST && A.ASSIST.parseTime, any = false, ow = x.what;
      var time27 = x.time; if (x.time && pt) { var t0 = pt(oc), t1 = pt(nc); if (t0 === x.time && t1 && t1 !== t0) { x.time = t1; any = true; } }
      /* دورِ ۲۷ب (C58 «یک راه»): روزِ موعدِ ثبت‌شده را این‌جا جابه‌جا نمی‌کنیم — همان یک تابعِ a41 (A.PR.rebook27): ثبتِ پیشین «جایگزین شد» با یک سطرِ تاریخچه و روزِ تازه
         یک بار پرسیده می‌شود (هرگز بی «آره» ِ او). جابه‌جاییِ پیشین فقط وقتی rebook27 نیست (قرنطینه‌وار، همان بدنه) */
      var nd27 = x.date && wdOf(D.o) && wdOf(D.n) ? shiftDate(x.date, D.o, D.n) : "", fdn = faDateOf(D.n); if (!nd27 && x.date && fdn && !wdOf(D.n)) nd27 = isoOfFa(fdn, x.date) || "";
      if (nd27 && nd27 !== x.date && A.PR && typeof A.PR.rebook27 === "function") { var um27 = (se.msgs || []).filter(function (q) { return q && q.role === "user"; }).slice(-1)[0] || {}, wn27 = fixVal(x.quote || x.what, D), rb = null, ed27 = o.by !== "model";
        var tm27 = x.time !== time27 ? x.time : ""; x.time = time27;   // ساعتِ تازه (اگر بود) با همان یک راه می‌رود
        /* دورِ ۲۹ (dates، C144؛ B29·D21، بانکِ R29 #147): در ✏️ موعدی که متنش با همین ✏️ عوض نمی‌شود (fixVal چیزی در آن نیافت) کارِ دیگری از همان پیام است —
           روزش با «پنجشنبه ⇐ شنبه» ِ کارِ دیگر جابه‌جا یا «جایگزین» نمی‌شود (پیش‌تر shiftDate هر موعدِ آن پیام را می‌برد) */
        if (ed27 && wn27 == null) return;   /* ed27 = ✏️ ِ خودش (o.by !== "model") */
        try { rb = A.PR.rebook27(se, x, { kind: "deadline", date: nd27, time: tm27, src: wn27 != null ? wn27 : (x.quote || x.what), at: String(um27.at || ""), why: ed27 ? "✏️ ِ خودش — جایگزین شد؛ روزِ تازه پرسیده شد" : o.corr ? "به گفتهٔ خودش: «" + o.corr + "»" : "اصلاحِ خودش", by: ed27 ? "edit" : "corr", move: !ed27, queue: ed27, src20: mid, d: dk, oldT: before, what: !ed27 && wn27 != null ? wn27 : undefined }); } catch (e) { rb = null; }
        if (!rb && tm27) x.time = tm27;
        if (rb && rb.moved) { ch.push({ kind: "deadline", label: "یادآورِ «" + clip(x.what, 40) + "»", old: before, new: dlFa(x) }); return; }
        if (rb) { S.put(se); ch.push({ kind: "deadline", label: "یادآورِ «" + clip(x.what, 40) + "»", old: before, new: "روزِ تازه پرسیده شد" }); return; } }
      if (x.date && wdOf(D.o) && wdOf(D.n)) { var nd = shiftDate(x.date, D.o, D.n); if (nd !== x.date && !(A.PR && A.PR.rebook27)) { x.date = nd; any = true; } }
      if (x.date && fdn && !wdOf(D.n)) { var nd2 = isoOfFa(fdn, x.date); if (nd2 && nd2 !== x.date && !(A.PR && A.PR.rebook27)) { x.date = nd2; any = true; } }   // دورِ ۲۱ (R3e): تاریخِ خورشیدی
      var nw = fixVal(x.what, D); if (nw != null && nw !== x.what) { x.what = clip(nw, 120); any = true; }
      if (!any) return;
      (x.fixHist = x.fixHist || []).push(Object.assign({}, base, { field: "deadline", old: before + (ow !== x.what ? " — " + ow : ""), new: dlFa(x), why: o.by === "model" && o.corr ? "به گفتهٔ خودش: «" + o.corr + "»" : o.by !== "model" ? "با ✏️ ِ خودش روی همان پیام" : "اصلاح شد ⇐ «" + clip(before, 60) + "»" }));   // دورِ ۲۵ (P7، A25-21): دلیل حرفِ خودش است، نه مقدارِ پیشین
      S.put(x); try { if (A.ASSIST && A.ASSIST.deadlineSync) A.ASSIST.deadlineSync(x); } catch (e) { }
      ch.push({ kind: "deadline", label: "یادآورِ «" + clip(x.what, 40) + "»", old: ow !== x.what ? ow + (before !== dlFa(x) ? " · " + before : "") : before, new: ow !== x.what ? x.what + (before !== dlFa(x) ? " · " + dlFa(x) : "") : dlFa(x) });   // دورِ ۲۳ (Q4، D23-6): «چه» ِ عوض‌شده هم در سطر
    });
    /* دورِ ۲۱ (R9/R3h): اندازه‌های همان پیام (m.pts و دفترِ سشن) با همان تکه — نمودار از رکورد دوباره کشیده می‌شود */
    var ptFix = function (p) { var nr = fixVal(p.raw, D); if (nr == null || nz(nr) === nz(p.raw)) return null; var y = parseFloat(nz(nr).replace("٫", ".").replace(/\s*و\s*نیم/, "")) + (/و\s*نیم/.test(nz(nr)) ? 0.5 : 0); return isNaN(y) || y === p.y ? null : { raw: nr, y: y }; };
    var oldClause0 = fragClause(oldMsg, D);
    (m.pts || []).forEach(function (p) { if (!fzHas(oldClause0, p.raw) && !spanHit(oldClause0, D, o)) return; var f = ptFix(p); if (!f || done(p)) return; (p.fixHist = p.fixHist || []).push(Object.assign({}, base, { field: "y", old: p.raw, new: f.raw })); var o0 = p.raw; p.raw = f.raw; p.y = f.y; ch.push({ kind: "measure", label: "نقطهٔ نمودار «" + p.x + "»", old: o0, new: f.raw }); });
    S.all("mlog", function (x) { return x && x.sess === se.id; }).forEach(function (lg) { var any = false;
      lg.pts.forEach(function (p) { if (p.mid !== mid) return; var f = ptFix(p); if (!f || done(p)) return; (p.fixHist = p.fixHist || []).push(Object.assign({}, base, { field: "y", old: p.raw, new: f.raw })); var o0 = p.raw; p.raw = f.raw; p.y = f.y; any = true;
        if (!(m.pts || []).length) ch.push({ kind: "measure", label: lg.what + " («" + p.x + "»)", old: o0, new: f.raw }); });
      if (any) S.put(lg); });
    S.all("card", function (x) { return x && x.src && srcIs(x.src, se.id, mid) && !x.susp; }).forEach(function (x) {
      if (done(x) || !rel(x, "card", x.q + " " + x.a)) return;
      ["q", "a"].forEach(function (k) { var v = fixVal(x[k], D); if (v != null && v !== x[k]) { (x.fixHist = x.fixHist || []).push(Object.assign({}, base, { field: k, old: x[k], new: v, why: "اصلاح شد ⇐ «" + clip(x[k], 60) + "»" })); ch.push({ kind: "card", label: "کارتِ مرور", old: x[k], new: v }); x[k] = v; } });
      S.put(x);
    });
    try { storyFollow26(se, m, D, base, ch, oldMsg); } catch (e) { console.warn(e); }
    return ch;
  }
  /* ---- دورِ ۲۰ (RO2): نسخه‌ای که خودش در صفحه نوشت (یا پس از پرکردنِ دستیار خودش ویرایش کرد) هرگز بی‌صدا عوض نمی‌شود: یک بار «این‌جا هم عوض شود؟» ---- */
  /* همان واقعیت؟ واژه‌های دو سوِ مقدارِ پیشین در نسخهٔ صفحه (تا دو واژه هر سو) بیشترشان در بندِ پیامِ اصلاح‌شده‌اند — «قیمت آپارتمان خواهرم ۸ میلیارد» با «قیمت خونهٔ بابا ۸ میلیارده» نه */
  /* دورِ ۲۱ (R3c، B·D3 s17 «200 m^2» ⇐ «۲۰۰ مترمربع»، C21-3): همان واقعیت به معنا — واحدها یکسان‌سازی می‌شوند (۲۰۰ مترمربع = 200 m^2 = ۲۰۰ متر مربع) و
     واحدِ ناهم‌خوان («۲۰۰ لیتر» با «۲۰۰ مترمربع») هرگز همان واقعیت نیست؛ واژه‌های دو سوی مقدار (تا دو واژه) بیشترشان در بندِ پیامِ اصلاح‌شده‌اند */
  var UNITS = [["کیلو\\s*متر|کیلومتر|km", "km"], ["m\\s*\\^\\s*2|m²|m2|متر\\s*مربع|مترمربع", "m2"], ["m\\s*\\^\\s*3|m³|m3|متر\\s*مکعب|مترمکعب", "m3"], ["میلی\\s*متر|میلیمتر|mm", "mm"],
    ["سانتی\\s*متر|سانتیمتر|سانت|cm", "cm"], ["میلی\\s*گرم|میلیگرم|mg", "mg"], ["کیلو\\s*گرم|کیلوگرم|کیلو|kg", "kg"], ["لیتر|liter|litre", "lit"], ["دقیقه|min", "min"], ["پوند|lbs?", "lb"], ["درجه", "deg"], ["ساعت", "hr"], ["نفر|همکار|کارمند|آدم|شخص", "ppl"],
    /* دورِ ۲۲ (P3، C22-8 «پیمانه/پیمونه»، bp2 «۱۵۰ میلی‌متر = ۱۵ سانتی‌متر»، s29 «۴۰ متر»): گرم، پیمانه و مترِ تنها هم واحدند (مترِ تنها پس از همهٔ «…متر»ها) */
    ["گرم|gram", "g"], ["پیمانه|پیمونه|cup", "cup"], ["متر|meter|metre", "m"],
    /* دورِ ۲۳ (Q4، بانکِ R23 #93 «هشتصد تومان» = «۸۰۰ تومن»، s37 «؟۴۸۷؟ ریال»): پول هم واحد است — تومان = ۱۰ ریال */
    ["تومان|تومن", "toman"], ["ریال", "rial"],
    /* دورِ ۲۴ (R3، B24·D5 s19 «۱۸ هفته … نه ۱۶؛ عروسی ۱۵ اسفنده»): نقشِ عدد — «هفته/روز» شمارِ روزهاست (هفته = ۷ روز) و عددِ پیش از نامِ ماه «روزِ ماه» است؛
       «۱۶ هفته» هرگز همان «۱۵ اسفند» نیست (پیش‌تر هر دو بی‌واحد بودند و «۱۶» ⇐ «۱۵» پرسیده می‌شد) */
    ["هفته", "wk"], ["روز", "day"],
    /* دورِ ۲۶ (Q2، C25-4/C25-15 pwC1 «باغ ۲ هکتاره … پس ۲۰۰۰۰ متر مربع × ۰٫۰۰۵ متر = ۱۰۰»): هکتار یکای مساحت است (۱ هکتار = ۱۰٬۰۰۰ مترمربع، تعریفِ یکا) */
    ["هکتار", "ha"], ["فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند", "dom"]];
  if (A.E37 && A.E37.unitsInto) A.E37.unitsInto(UNITS);   // engine37 E1 (REBUILD37): the second is a unit of time — owner: a50_engine37.js
  var UNIT_RAW = UNITS.slice();
  /* دورِ ۲۳ (Q4، بانکِ R23 #91 «۱۲ نفرن»): «ـن/ـند» ِ محاوره (= هستند) پس از واحد هم همان واحد است */
  UNITS = UNITS.map(function (u) { return [new RegExp("(^|[^a-zء-ی])(?:" + u[0] + ")(?=ی|ه|ن(?:د)?(?![a-zء-ی])|[^a-zء-ی]|$)", "g"), u[1]]; });
  var FUNC_W = ["با", "تا", "رو", "را", "از", "به", "در", "که", "هم", "یه", "یک", "این", "اون", "آن", "برای", "توی", "تو"];   // واژه‌های دستوری، نه نشانهٔ واقعیت
  var UCAN = { ha: 1, km: 1, m2: 1, m3: 1, mm: 1, cm: 1, kg: 1, lit: 1, min: 1, lb: 1, deg: 1, hr: 1, ppl: 1, g: 1, cup: 1, m: 1, toman: 1, rial: 1, mg: 1, wk: 1, day: 1, dom: 1 };
  /* دورِ ۲۱ (ADDENDUM R3+، A21-4): محاوره ⇄ نوشتار در سنجشِ «همان واقعیت» — خونه/خانه، همون/همان، می‌ارزه/می‌ارزد؛ «ٔ» ِ اضافه */
  function canTok(w) { var x = String(w).replace(/ٔ/g, ""); if (x.length > 3) x = x.replace(/ه$/, ""); x = x.replace(/ون$/, "ان"); if (x.length > 3) x = x.replace(/د$/, ""); return x; }
  function ftoks(t) { return ctoks(ucanon(t)).map(canTok); }
  function ucanon(t) { var x = " " + nz(t).toLowerCase() + " "; UNITS.forEach(function (u) { x = x.replace(u[0], "$1 " + u[1] + " "); }); return x; }
  A.liveUnitCanon = ucanon;
  /* ---- دورِ ۲۲ (P3، DECISIONS_R22): «همان واقعیت» به معنا — مقدار + واحد، عددِ نوشته با واژه، هرگز عددِ تنها ----
     B·D2 bp2 «پنجاه متر مربع» = «۵۰ مترمربع»، «۱۵ سانتی‌متر» = «۱۵۰ میلی‌متر»؛ A22-17 s07 «۹ سانت» = «۹ سانتی‌متر»؛ C22-5 s29 «محیط ۴۰ متر» = «۴۰ متر لبه»؛
     C22-8 «۱ پیمانه» = «۱ پیمونه»؛ D s37 «بر ۴» ≠ «رقمِ اول ۴» (عددِ تنها بی واحد و بی همسایهٔ مشترک هرگز همان واقعیت نیست). */
  var UFAC = { km: ["len", 1000], m: ["len", 1], cm: ["len", 0.01], mm: ["len", 0.001], m2: ["area", 1], ha: ["area", 10000], m3: ["vol", 1], lit: ["vol", 0.001], kg: ["mass", 1], g: ["mass", 0.001], min: ["time", 1], hr: ["time", 60], cup: ["cup", 1], lb: ["lb", 1], deg: ["deg", 1], ppl: ["ppl", 1], toman: ["money", 10], rial: ["money", 1], mg: ["mass", 0.000001], wk: ["days", 7], day: ["days", 1], dom: ["dom", 1] };   // دورِ ۲۳ (Q4، بانکِ R23 #102): «میلی‌گرم» گرم نیست
  if (A.E37 && A.E37.ufacInto) A.E37.ufacInto(UFAC, UCAN);   // engine37 E1: its factor (1 min = 60 s)
  var UNIT_AT = UNIT_RAW.map(function (u) { return [new RegExp("^[\\s]*(?:" + u[0] + ")(?=ی|ه|ن(?:د)?(?![a-zA-Zء-ی])|[\u064B-\u0652\u0654]|[^a-zA-Zء-ی]|$)", "i"), u[1]]; });   // دورِ ۲۶ (Q2): کسرهٔ اضافه («۴ مترِ روی بام») مرزِ واحد است
  function unitAt(t, i) { var x = String(t).slice(i, i + 28).replace(/[‌‏‎]/g, " ").replace(/ي/g, "ی").replace(/ك/g, "ک"); for (var k = 0; k < UNIT_AT.length; k++) { var m = UNIT_AT[k][0].exec(x); if (m) return { u: UNIT_AT[k][1], len: m[0].length }; } return null; }
  var NUMW_V = { "یک": 1, "یه": 1, "دو": 2, "سه": 3, "چهار": 4, "پنج": 5, "شش": 6, "شیش": 6, "هفت": 7, "هشت": 8, "نه": 9, "ده": 10, "یازده": 11, "دوازده": 12, "سیزده": 13, "چهارده": 14, "پانزده": 15, "پونزده": 15,
    "شانزده": 16, "شونزده": 16, "هفده": 17, "هجده": 18, "هیجده": 18, "نوزده": 19, "بیست": 20, "سی": 30, "چهل": 40, "پنجاه": 50, "شصت": 60, "هفتاد": 70, "هشتاد": 80, "نود": 90, "صد": 100, "یکصد": 100, "دویست": 200, "سیصد": 300,
    "چهارصد": 400, "پانصد": 500, "پونصد": 500, "ششصد": 600, "هفتصد": 700, "هشتصد": 800, "نهصد": 900, "هزار": 1000, "نیم": 0.5 };
  /* عددهای یک متن با جایشان، مقدار و واحدِ پس از آن: رقم (فارسی/لاتین، با اعشار) یا واژه («پنجاه»، «صد و پنجاه») — واژهٔ «یه/نه/ده» فقط پیش از واحد یا «تا» عدد است */
  function numOccs(t) {
    var T = String(t == null ? "" : t), out = [], re = /[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?/g, m;
    while ((m = re.exec(T))) { var s = m.index, e = s + m[0].length, pc = T.charAt(s - 1), nc = T.charAt(e);
      /* دورِ ۲۴ (R3، بانکِ R24 #58 «height 160cm»): عددِ چسبیده به واحدِ لاتین («160cm»، «2kg») عدد است با همان واحد؛ عددِ چسبیده به هر واژهٔ لاتینِ دیگر («x2») نه */
      var lu24 = /[A-Za-z]/.test(nc) ? unitAt(T, e) : null; if (lu24 && !/^[A-Za-z]/.test(T.slice(e, e + lu24.len))) lu24 = null;
      if (/[A-Za-z0-9۰-۹٠-٩]/.test(pc) || (/[.٫]/.test(pc) && /[0-9۰-۹٠-٩]/.test(T.charAt(s - 2))) || (/[A-Za-z]/.test(nc) && !lu24)) continue;
      if (pc === "^") continue;   // دورِ ۲۷ (R2، D27-30 arD2 «√(۱۵² + ۸²) = ۱۷»): عددِ پیش از «²/³» خودش عملوندِ توان است (۱۵²)، نه توانِ یکا — فقط «^2» ِ پس از یکا عدد نیست   // دورِ ۲۳ (Q4، B·D3 s17 «200 m^2»): توانِ واحد («^2») عدد نیست — وگرنه «200 m^2» دو عدد بود و جفتِ «۲۰۰ ⇐ ۱۸۰» ساخته نمی‌شد
      var u = unitAt(T, e); out.push({ s: s, e: e, v: parseFloat(nz(m[0]).replace("٫", ".")), u: u ? u.u : "", fa: /[۰-۹٠-٩]/.test(m[0]), sep: /٫/.test(m[0]) ? "٫" : /\./.test(m[0]) ? "." : "", word: false }); }
    var P = tokPos(T), i = 0;
    while (i < P.length) { var w = nz(P[i].t); if (NUMW_V[w] == null) { i++; continue; }
      var j = i, tot = 0, cur = 0, add = function (val) { if (val === 1000) { tot += (cur || 1) * 1000; cur = 0; } else cur += val; }; add(NUMW_V[w]);
      while (j + 2 < P.length && nz(P[j + 1].t) === "و" && NUMW_V[nz(P[j + 2].t)] != null) { j += 2; add(NUMW_V[nz(P[j].t)]); }
      var e2 = P[j].e, u2 = unitAt(T, e2), nx = P[j + 1] ? nz(P[j + 1].t) : "", val2 = tot + cur;
      if (u2 || /^تا(?:ی)?$/.test(nx) || val2 >= 20 || j > i) out.push({ s: P[i].s, e: e2, v: val2, u: u2 ? u2.u : "", fa: true, sep: "", word: true });
      i = j + 1; }
    return out.sort(function (a, b) { return a.s - b.s; });
  }
  A.liveNumOccs = numOccs;
  /* پایلوتِ F8: خانوادهٔ یکای عددهای یک متن (طول، جرم، پول، …) — برای وارسیِ «مقدارِ پیشین و درست هم‌یکا»؛ فقط عددهای یکادار */
  /* زمان (دقیقه/ساعت)، روز/هفته و روزِ تقویم («۱۵ اسفند») یک خانواده‌اند: «۱۶ هفته» ⇐ «عروسی ۱۵ اسفنده» همان کمیت است که با تاریخ گفته شد */
  A.liveUnitFams31 = function (t) { var F = []; try { numOccs(t).forEach(function (o) { var f = o.u ? ufam(o.u) : ""; if (/^(?:time|days|dom)$/.test(f)) f = "time"; if (f && F.indexOf(f) < 0) F.push(f); }); } catch (e) { } return F; };
  function ufam(u) { return u ? (UFAC[u] ? UFAC[u][0] : u) : ""; }
  function ufac(u) { return u && UFAC[u] ? UFAC[u][1] : 1; }
  function veq(a, b) { return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)); }
  function fmtNum(x, o) { var r = +(+x).toPrecision(10), s = String(r); if (/e/.test(s)) s = r.toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
    if (o && o.sep === "٫") s = s.replace(".", "٫"); else if (o && (o.fa || o.word) && !o.sep) s = s.replace(".", "٫");
    return o && (o.fa || o.word) ? s.replace(/\d/g, function (d) { return String.fromCharCode(1776 + +d); }) : s; }
  /* همسایه‌های یک عدد (تا سه واژه هر سو، در همان بند): واژه‌های معنادار و عددها */
  function numCtx(T, oc) {
    var P = tokPos(String(T)), i0 = -1, i1 = -1, w = [], n = [], stop = /[.!؟?؛;\n،,]/;
    P.forEach(function (x, k) { if (x.s < oc.e && oc.s < x.e) { if (i0 < 0) i0 = k; i1 = k; } }); if (i0 < 0) return { w: w, n: n };
    for (var k0 = i0, own0 = false; k0 <= i1; k0++) numOccs(P[k0].t).forEach(function (y) { if (!own0 && veq(y.v, oc.v)) { own0 = true; return; } n.push(y.v); });   // «۲۵×۳۵»: عددِ هم‌واژه همسایه است
    var take = function (k) { var x = P[k], c = ftoks(x.t)[0] || ""; if (!c || UCAN[c] || FUNC_W.indexOf(c) >= 0) return; var nv = numOccs(x.t); if (nv.length) n.push(nv[0].v); else if (c.length >= 2 && !/^\d/.test(c)) w.push(c); };
    for (var k = i0 - 1, g = 0; k >= 0 && g < 3; k--, g++) { if (stop.test(String(T).slice(P[k].e, P[k + 1].s))) break; take(k); }
    for (var k2 = i1 + 1, g2 = 0; k2 < P.length && g2 < 3; k2++, g2++) { if (stop.test(String(T).slice(P[k2 - 1].e, P[k2].s))) break; take(k2); }
    return { w: w, n: n };
  }
  /* جفتِ عددِ پیشین ⇐ تازه از یک تکه: یک عدد در هر سو، یا چند عدد که فقط یکی‌شان فرق دارد (بقیه همسایهٔ عددی‌اند: «۲۵ در ۳۵» ⇐ «۲۵ در ۳۰») */
  function numPair(o, n) {
    var A0 = numOccs(o), B0 = numOccs(n); if (!A0.length || !B0.length) return null;
    if (A0.length === 1 && B0.length === 1) return veq(A0[0].v, B0[0].v) && (A0[0].u || "") === (B0[0].u || "") ? null : { a: A0[0], b: B0[0], nums: [] };
    if (A0.length === B0.length) { var d = A0.map(function (x, i) { return veq(x.v, B0[i].v) ? -1 : i; }).filter(function (i) { return i >= 0; });
      if (d.length === 1) return { a: A0[d[0]], b: B0[d[0]], nums: A0.filter(function (x, i) { return i !== d[0]; }).map(function (x) { return x.v; }) }; }
    return null;
  }
  function numParts0(D) { return (D.parts && D.parts.length ? D.parts.map(function (p) { return { o: p.win || p.o, n: p.winN || p.n, o0: p.o, at29: p.at29 || "", since29: p.since29 || "", cl29: p.cl29 || "", cid31: p.cid31 || "", oth31: !!p.oth31, h33: !!p.h33, from35: p.from35 || "", src35: p.src35 || "" }; }) : [{ o: D.win && D.winN ? D.win : D.o, n: D.win && D.winN ? D.winN : D.n, o0: D.o, cl29: D.cl29 || "" }]); }
  /* دورِ ۳۵ (stale35، A34-33 A s01 p71 «اجاره‌ی الان ۱۸ میلیون نیست، ۱۸ میلیون و ۵۰۰»): «۱۸ میلیون» ⇒ «۱۸ میلیون و ۵۰۰» یک مبلغ است (خوانندهٔ مبلغ، numPair30)، ولی شمارِ رقم‌ها (۱ در برابرِ ۲)
     آن را «اصلاحِ غیرعددی» می‌خواند ⇒ موتورِ کهنگی اصلاً اجرا نشد و «۱۸ × ۱٫۲۲ = ۲۱٫۹۶»، «۲۱۶»، «۶۰ − ۱۸ − ۱۲ = ۳۰» هیچ‌کدام کهنه نشدند. جفتِ مبلغِ خوانده‌شده هم اصلاحِ عددی است. قرنطینه: Q31.S35_AMT. */
  function isNumD(D) { return !!D && numParts0(D).every(function (p) { return !!numPair(p.o, p.n) || (!!multVals(p.o0 || p.o) && !!multVals(p.n)); }); }
  /* (ادامهٔ بالا) راه: جفتِ مبلغ به همان بزرگیِ نوشتهٔ پیشین بازنوشته می‌شود — «۱۸ میلیون» ⇒ «۱۸ میلیون و ۵۰۰» = «۱۸ میلیون» ⇒ «۱۸٫۵ میلیون» (بزرگی از واژهٔ کنارِ همان عدد در نوشتهٔ پیشین؛
     بی واژهٔ بزرگی یا با چند عدد ⇒ دست نمی‌خورد). فقط شکلِ نوشتن، نه معنا: مقدارِ تازه همان مبلغ است. */
  function amt35(D) { try { if (!D || D.parts || (A.Q31 && A.Q31.S35_AMT) || numPair(D.o, D.n)) return D; var O = occs24(String(D.o)).filter(function (x) { return !x.word; }), N = occs24(String(D.n)).filter(function (x) { return !x.word; });
      if (O.length !== 1 || N.length !== 1) return D; var MW = { 1000: "هزار", 1000000: "میلیون", 1000000000: "میلیارد" }, m = 0, w0 = "";
      if (O[0].cmp30) { m = O[0].mag30 || 0; w0 = MW[m] || ""; } else { var w = MAG31.exec(String(D.o).slice(O[0].e)); if (w) { m = magV27(w[1]); w0 = w[1]; } } if (!m || !w0) return D;
      var nv = N[0].v * (N[0].mag30 || (MAG31.exec(String(D.n).slice(N[0].e)) ? magV27(MAG31.exec(String(D.n).slice(N[0].e))[1]) : 1)); if (!isFinite(nv) || veq(nv, O[0].v * m)) return D;
      var f = function (v) { return fmtNum(v, { fa: true }).replace(/\./g, "٫"); }, o2 = (O[0].cmp30 ? f(O[0].v) : String(D.o).slice(O[0].s, O[0].e)) + " " + w0, n2 = f(nv / m) + " " + w0; return numPair(o2, n2) ? Object.assign({}, D, { o: o2, n: n2, amt35: { o: D.o, n: D.n } }) : D; } catch (e) { return D; } }
  A.liveAmt35 = amt35;   // دورِ ۲۳ (Q4، B·D3 s11): «۱۰×۱۰ ⇐ ۸×۸» هم اصلاحِ عددی است (به معنا، نه نوشتار)
  /* عددِ تنها: تکهٔ پیشین فقط یک عدد است (بی واحد، بی همسایه) */
  function loneNumD(D) { return !!D && numParts0(D).every(function (p) { var t = txt(p.o); return /^[\d.٫\/]+$/.test(nz(t)) || (RT_NUMW.indexOf(nz(t)) >= 0); }); }
  /* نسخهٔ v با مقدارِ تازه — فقط عددهایی که همان واقعیت‌اند: هم‌مقدار در همان خانوادهٔ واحد (با تبدیل)، یا بی واحد ولی با همسایهٔ مشترک (واژه یا عدد) با جای همان عدد در پیامِ او */
  var LABEL29L = /(?:گام|مرحله|مرحلهٔ|قدم|ردیف|سطر|بند|شماره|step)[\s‌]*$/i;
  function numCopy(v, D, oldClause) {
    var V = String(v == null ? "" : v); if (!txt(V) || !D) return null; var reps = [], OC = numOccs(oldClause || "");
    numParts0(D).forEach(function (p) {
      var pr = numPair(p.o, p.n); if (!pr) return;
      var cands = OC.filter(function (x) { return veq(x.v, pr.a.v); }), oc = cands.filter(function (x) { return pr.a.u && x.u === pr.a.u; })[0] || cands[0] || null;
      var uo = pr.a.u || (oc && oc.u) || pr.b.u || "", un = pr.b.u || uo, ctx = oc ? numCtx(oldClause, oc) : { w: [], n: [] };
      /* سوی او: همهٔ واژه‌های معنادارِ بندِ پیامش (مثلِ sameFact)؛ سوی نسخه: همسایه‌های نزدیکِ همان عدد */
      ctx.n = ctx.n.concat(pr.nums); ctx.w = ftoks(String(oldClause || "") + " " + p.o).filter(function (w0) { return w0.length >= 2 && !/^\d/.test(w0) && !UCAN[w0] && FUNC_W.indexOf(w0) < 0 && !numOccs(w0).length; });
      if (ufam(un) !== ufam(uo)) return;
      var ob = pr.a.v * ufac(uo), nb = pr.b.v * ufac(un);
      numOccs(V).forEach(function (c) { var ok = false; if (LABEL29L.test(V.slice(Math.max(0, c.s - 12), c.s))) return;   // دورِ ۲۹ (D29-5): شمارهٔ گام برچسب است
        if (c.u && uo) ok = ufam(c.u) === ufam(uo) && veq(c.v * ufac(c.u), ob);
        else if (veq(c.v, pr.a.v)) { var cx = numCtx(V, c), shw = cx.w.filter(function (w0, i, X) { return X.indexOf(w0) === i && ctx.w.indexOf(w0) >= 0; }).length, cw = cx.w.filter(function (w0, i, X) { return X.indexOf(w0) === i; }).length;
          /* بی واحد: همسایهٔ عددیِ مشترک («۲۵ × ۳۵»)، یا بیشترِ واژه‌های همسایه مشترک — «قیمت آپارتمان خواهرم ۸ میلیارد» با «قیمت خونهٔ بابا ۸ میلیارده» نه */
          ok = cx.n.some(function (n0) { return ctx.n.some(function (n1) { return veq(n0, n1); }); }) || (shw >= 1 && (shw * 2 > cw || ctx.w.filter(function (w0, i, X) { return X.indexOf(w0) === i; }).length <= 2)); }
        if (!ok) return; var nv0 = c.u && uo ? nb / ufac(c.u) : pr.b.v;   // بی واحدِ پیشین ⇒ همان عددِ تازه در واحدِ نسخه if (reps.some(function (r) { return r.s < c.e && c.s < r.e; })) return;
        /* همان مقدار در همان واحد ⇒ نوشتنِ خودِ او در پیامِ اصلاح («نیم»)؛ وگرنه عدد در واحد و خطِ نسخهٔ صفحه */
        var rawN = String(p.n).slice(pr.b.s, pr.b.e), useRaw = veq(nv0, pr.b.v) && (!c.u || !uo || ufac(c.u) === ufac(un)) && !(pr.b.word && !c.word) && (pr.b.word || c.word || pr.b.fa === c.fa);   // خطِ رقمِ نسخهٔ خودش (۲۵۰ نه 250)
        reps.push({ s: c.s, e: c.e, t: useRaw ? rawN : fmtNum(nv0, c) }); });
    });
    if (!reps.length) return null; reps.sort(function (a, b) { return b.s - a.s; }); var out = V; reps.forEach(function (r) { out = out.slice(0, r.s) + r.t + out.slice(r.e); });
    return nz(out) !== nz(V) ? out : null;
  }
  /* ---- دورِ ۲۳ (Q4، DECISIONS_R23 «CORRECTIONS»): نقشِ عدد — «همان واقعیت» یعنی همان مقدار در همان نقش ----
     • A23-21 s07 «قدشون بعد از ۳ هفته: ۴، ۹، ۱۳، ۱۶، ۱۷ سانت»: عددهای یک فهرست واحدِ پایانیِ فهرست را دارند و همسایهٔ عددیِ هم‌اند (ویرگولِ میانِ دو عدد مرزِ بند نیست)؛
     • A23-21 s02 «۱.۶ ارتفاع داره» ⇐ «۱۵۰ سانت»: واحدِ مقدارِ پیشین که نگفته بود از واحدِ تازه حدس زده نمی‌شود — نسخه‌ای که همان عدد را با واحد نوشته («ارتفاع بار ۱.۶ متر») واحد را می‌گوید؛
     • B·D3 s17 «بینِ ۱۰ تا ۲۰ مترمکعب»: کرانِ یک بازه همان مقدارِ تنها («مخزن ۲۰ مترمکعبی») نیست؛
     • D23-3 s30 «۸۰۰ کارتن» ≡ «۸۰۰ کارتنه»: نامِ شمرده‌شده پس از عدد (کارتن؛ پس از «تا» واژهٔ بعدی) همسایهٔ نام‌دهنده است؛
     • D23-4 s37 «؟۴۸۷؟»: رقمِ نقاب‌دار بخشی از همان عدد است — «؟» ِ چسبیده به رقم پایانِ جمله نیست، و عددِ نقاب‌دار فقط با عددِ نقاب‌دار هم‌خوان است؛
     • D23-5 s37 «بر ۴ و ۹ رقمِ اول…»: واژه‌های پس از عددی دیگر مالِ همان عدداند، نه همسایهٔ این عدد (پنجرهٔ واژه‌ها در عددِ دیگر می‌ایستد). */
  var MASK_RE = /[؟?](?=[0-9۰-۹٠-٩])|(?<=[0-9۰-۹٠-٩])[؟?](?=[0-9۰-۹٠-٩])|(?<=[؟?][0-9۰-۹٠-٩]+)[؟?]/g;
  function maskQ(t) { return String(t == null ? "" : t).replace(MASK_RE, "#"); }
  A.liveMaskQ = maskQ;
  function isNumTok(w) { return !!w && (numOccs(w).length > 0) && !ctoks(String(w).replace(/[0-9۰-۹٠-٩.٫#]+/g, " ")).filter(function (x) { return !UCAN[ftoks(x)[0]]; }).length; }
  function occX(t) {
    var T0 = String(t == null ? "" : t), T = maskQ(T0), O = numOccs(T), P = tokPos(T), HARD = /[.!؟?؛;\n]/, SOFT = /[،,]/, FW = FUNC_W.concat(["بر", "و", "هر", "حدود", "حدوداً", "حدودا", "تقریباً", "تقریبا", "تقریبن"]);
    O.forEach(function (o) { o.mask = T.charAt(o.s - 1) === "#" || T.charAt(o.e) === "#"; if (o.mask && !o.u) { var u2 = unitAt(T, o.e + (T.charAt(o.e) === "#" ? 1 : 0)); if (u2) o.u = u2.u; }
      var k0 = -1, k1 = -1; P.forEach(function (x, k) { if (x.s < o.e && o.s < x.e) { if (k0 < 0) k0 = k; k1 = k; } }); o.k0 = k0; o.k1 = k1; });
    /* فهرست: «۴، ۹، ۱۳ سانت» / «۲، ۴، ۶، ۸ و ۱۰ ساعت» ⇒ هر عضو واحدِ پایانی را می‌گیرد */
    for (var i = O.length - 2; i >= 0; i--) { var g = T.slice(O[i].e, O[i + 1].s); if (!O[i].u && O[i + 1].u && /^\s*(?:[،,]|و)\s*$/.test(g) && !/^\s*$/.test(g)) { O[i].u = O[i + 1].u; O[i].inh = true; } }
    /* بازه: «۱۰ تا ۲۰»، «۱۰-۲۰»، «بینِ ۱۰ و ۲۰» */
    for (var j = 0; j + 1 < O.length; j++) { var g2 = T.slice(O[j].e, O[j + 1].s), bef = T.slice(Math.max(0, O[j].s - 12), O[j].s);
      if (/^\s*(?:تا|-|–|الی)\s*$/.test(g2) || (/^\s+و\s+$/.test(g2) && /بین[ِ]?\s*$/.test(bef))) { O[j].range = true; O[j + 1].range = true; if (!O[j].u && O[j + 1].u) O[j].u = O[j + 1].u; } }
    var gapStop = function (a, b) { var gp = T.slice(P[a].e, P[b].s); if (HARD.test(gp)) return true; return SOFT.test(gp) && !(isNumTok(P[a].t) && isNumTok(P[b].t)); };
    var MAG = ["هزار", "میلیون", "میلیار", "میلیارد", "صد"];   // دورِ ۲۳ (Q4، R20 #12): بزرگیِ عدد بخشی از خودِ عدد است، نه همسایهٔ گواه
    var canon = function (w) { var c = ftoks(w)[0] || ""; return c && !UCAN[c] && FW.indexOf(c) < 0 && MAG.indexOf(c) < 0 && !/^(?:هزار|میلیون|میلیان|میلیار)/.test(c) && c.length >= 2 && !/^\d/.test(c) && !/^#/.test(c) ? c : ""; };
    O.forEach(function (o) { if (o.k0 < 0) { o.w = []; o.n = []; return; } var w = [], n = [], L = "", R = "";
      for (var k = o.k0 - 1, st = 0; k >= 0 && st < 3; k--) { if (gapStop(k, k + 1)) break; var x = P[k], nv = numOccs(x.t); if (nv.length && isNumTok(x.t)) { n.push(nv[0].v); break; } var c = canon(x.t); if (c) { if (!L) L = c; w.push(c); st++; } }
      for (var k2 = o.k1 + 1, st2 = 0; k2 < P.length && st2 < 3; k2++) { if (gapStop(k2 - 1, k2)) break; var y = P[k2], nv2 = numOccs(y.t); if (nv2.length && isNumTok(y.t)) { n.push(nv2[0].v); break; } var c2 = canon(y.t); if (c2) { if (!R) R = c2; w.push(c2); st2++; } }
      /* نامِ شمرده‌شده: واژهٔ پس از عدد (یا پس از «تا») */
      var nx = P[o.k1 + 1], cn = ""; if (nx && !gapStop(o.k1, o.k1 + 1)) { var t1 = nz(nx.t); if (/^(?:هزار|میلیون|میلیارد|صد)/.test(t1)) cn = "";   // دورِ ۲۳ (Q4، R20 #12): «میلیارد» بزرگیِ عدد است، نه نامِ شمرده‌شده
        else if (/^تا(?:ی|ست)?$/.test(t1)) { var nx2 = P[o.k1 + 2]; if (nx2 && !gapStop(o.k1 + 1, o.k1 + 2) && !isNumTok(nx2.t)) cn = canon(nx2.t); } else if (!isNumTok(nx.t)) cn = canon(nx.t); }
      /* دورِ ۲۴ (R3): بزرگی از خودِ واژه («میلیون/میلیونی/میلیونه») — نه از شکلِ هم‌سان‌شدهٔ محاوره (ftoks «میلیون» را «میلیان» می‌کرد و بزرگی گم می‌شد) */
      var mg0 = nx && !gapStop(o.k1, o.k1 + 1) ? (/^(?:هزار|میلیون|میلیارد|میلیار|صد)/.exec(nz(nx.t)) || [""])[0] : ""; o.mag = mg0.replace(/د$/, "");
      o.w = w; o.n = n; o.L = L; o.R = R; o.cn = cn;
      /* دورِ ۲۴ (R3، D23-5 s37 «رقم اول ۴» ≠ «بخش‌پذیری بر ۴»، بانکِ R24 #60): نقشِ مقسوم‌علیه — «بر» درست پیش از عدد؛ رقم/شمار با مقسوم‌علیه هرگز همان واقعیت نیست */
      var pv = o.k0 > 0 ? P[o.k0 - 1] : null; o.div = !!(pv && nz(pv.t) === "بر" && !HARD.test(T.slice(pv.e, P[o.k0].s))); });
    O.forEach(function (o) { O.forEach(function (o2) { if (o2 !== o && o2.k0 >= 0 && o2.k0 === o.k0) o.n.push(o2.v); }); });   // «۲۵×۳۵»: عددِ هم‌واژه همسایه است
    return O;
  }
  A.liveOccX = occX;
  function uniq(X) { return X.filter(function (x, i) { return X.indexOf(x) === i; }); }
  /* همسایه‌ها گواهِ «همان واقعیت»اند وقتی: عددِ همسایهٔ مشترک، همان نامِ شمرده‌شده، یا بخشِ بزرگی از واژه‌های نزدیکِ نسخه (پنجرهٔ سه‌واژه‌ای تا عددِ دیگر) همان واژه‌های پیرامونِ عددِ او */
  function nbrOK(c, oc, herW) {
    if (oc && c.n.some(function (a) { return oc.n.some(function (b) { return veq(a, b); }); })) return true;
    if (oc && c.cn && c.cn === oc.cn) return true;
    if (oc && c.mag && c.mag === oc.mag && !uniq(c.w).length) return true;   // دورِ ۲۳ (Q4، R20 A·A2): «۸ میلیارد» ِ تنها با همان بزرگی همان مقدار است (نسخه واژهٔ دیگری ندارد که خلافش بگوید)
    /* هم‌ریشه با پسوندِ کوتاه («حقوقم» = «حقوق») همان واژه است — ریشهٔ کوتاه نه («وزنم» ≠ «وزن» ِ «وزن بابام»، R22 #99) */
    var same = function (a, b) { return a === b || (Math.min(a.length, b.length) >= 4 && Math.abs(a.length - b.length) <= 2 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
    var cw = uniq(c.w), hw = oc ? uniq(oc.w) : uniq(herW || []), sh = cw.filter(function (w) { return hw.some(function (y) { return same(w, y); }); }).length;
    /* دورِ ۲۴ (R3): نقشِ هم‌سان گواهِ «همان واقعیت» است — مقسوم‌علیهِ هم‌مقدار («بخش‌پذیری بر ۴» با «باید بر ۴ بخش‌پذیر باشه»، بانکِ R24 #60) یا همان بزرگی
       («وامِ ۲۰۰ میلیونی» با «مبلغِ وام ۲۰۰ میلیون»، بانکِ R24 #68) با دست‌کم دو/یک واژهٔ هم‌سایهٔ مشترک */
    if (oc && c.div && oc.div && sh >= 2) return true;
    if (oc && c.mag && c.mag === oc.mag && (sh + 1) * 2 > cw.length + 1) return true;   // بزرگیِ هم‌سان یک همسایهٔ مشترک است — «قیمت آپارتمان خواهرم ۸ میلیارد» با «قیمت خونهٔ بابا ۸ میلیارده» نه (R20 #12)
    if (!oc) return sh >= 1 && sh * 2 > cw.length;
    return sh >= 1 && (sh * 2 > cw.length || sh * 2 >= hw.length);
  }
  /* «۱۰×۱۰» ⇐ «۸×۸»: یک مقدارِ چندعددی (ضرب/«در») — همان دنباله در نسخه، با جداکنندهٔ خودِ نسخه، وقتی واژهٔ پیرامونش در پیامِ او هست */
  var MULT_RE = /^\s*([0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)((?:\s*(?:×|x|X|\*|در)\s*[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)+)\s*$/;
  function multVals(t) { var m = MULT_RE.exec(nz(t)); if (!m) return null; return (m[1] + m[2]).split(/\s*(?:×|x|X|\*|در)\s*/).map(function (x) { return parseFloat(x.replace("٫", ".")); }); }
  function multCopy(V, po, pn, herW) {
    var A0 = multVals(po), B0 = multVals(pn); if (!A0 || !B0 || A0.length !== B0.length || A0.length < 2) return [];
    var src = A0.map(function (v) { return fzSrc(fmtNum(v)); }).join("\\s*(?:×|x|X|\\*|در)\\s*"), re = new RegExp("(?<![0-9۰-۹٠-٩.٫])" + src + "(?![0-9۰-۹٠-٩]|[.٫][0-9۰-۹٠-٩])", "g"), out = [], m;
    while ((m = re.exec(V))) { var pre = ftoks(V.slice(Math.max(0, m.index - 40), m.index)).slice(-3), post = ftoks(V.slice(m.index + m[0].length, m.index + m[0].length + 40)).slice(0, 3), nb = pre.concat(post).filter(function (w) { return w.length >= 2 && !/^\d/.test(w) && !UCAN[w] && FUNC_W.indexOf(w) < 0; });
      if (!nb.some(function (w) { return (herW || []).indexOf(w) >= 0; })) continue;
      var seps = [], rs = /\s*(?:×|x|X|\*|در)\s*/g, mm; while ((mm = rs.exec(m[0]))) seps.push(mm[0]); var fa0 = /[۰-۹]/.test(m[0]);
      out.push({ s: m.index, e: m.index + m[0].length, t: B0.map(function (v, i) { return fmtNum(v, { fa: fa0 }) + (i < seps.length ? seps[i] : ""); }).join("") }); }
    return out;
  }
  /* دورِ ۲۶ (Q2، A26-34 tA1 «دبیش دقیقه‌ای ۲ لیتره» ⇐ «۱٫۶»؛ «هر درختچه روزی … فکر کنم ۲ لیتر» دست نخورد): هم‌مقدار در همان یکا با نرخِ زمانیِ دیگر کمیتِ دیگری است —
     «لیتر در دقیقه» نسخهٔ «لیتر در روز» نیست. نرخ = واژهٔ زمانیِ بندِ همان عدد («دقیقه‌ای»، «روزی»، «در ماه»، «هر هفته» …؛ بند تا «،» یا پایانِ جمله). هر دو سو نرخ دارند و
     هیچ نرخِ مشترکی ندارند ⇒ همان واقعیت نیست؛ یک سو بی نرخ ⇒ همان سنجهٔ پیشین (صفحه حدس نمی‌زند). */
  var RATE26 = [["min", /دقیقه[‌]?ای|(?:در|هر)[\s‌]+دقیقه/], ["hour", /ساعتی|(?:در|هر)[\s‌]+ساعت/], ["day", /(?:^|[^آ-ی])روزی(?![آ-ی])|روزانه|(?:در|هر)[\s‌]+روز(?![آ-ی])/], ["week", /هفته[‌]?ای|هفتگی|(?:در|هر)[\s‌]+هفته/], ["month", /(?:^|[^آ-ی])ماهی(?![آ-ی])|ماهانه|(?:در|هر)[\s‌]+ماه(?![آ-ی])/], ["year", /(?:^|[^آ-ی])سالی(?![آ-ی])|سالانه|(?:در|هر)[\s‌]+سال(?![آ-ی])/]];
  function rate26(T, o) { T = String(T || ""); var a = o.s, z = o.e; while (a > 0 && !/[.!؟?؛;\n،,]/.test(T.charAt(a - 1))) a--; while (z < T.length && !/[.!؟?؛;\n،,]/.test(T.charAt(z))) z++;
    var cl = T.slice(a, z); return RATE26.filter(function (r) { return r[1].test(cl); }).map(function (r) { return r[0]; }); }
  function rateClash26(V, c, SO, oc) { var r1 = rate26(V, c), r0 = rate26(SO, oc); return r1.length > 0 && r0.length > 0 && !r1.some(function (x) { return r0.indexOf(x) >= 0; }); }
  function numCopy23(v, D, oldClause, oldSent) {
    var V = String(v == null ? "" : v); if (!txt(V) || !D) return null; var reps = [], SO = String(oldSent || oldClause || ""), OX = occX(SO), VX = occX(V);
    var herW = ftoks(String(oldClause || "")).filter(function (w0) { return w0.length >= 2 && !/^\d/.test(w0) && !UCAN[w0] && FUNC_W.indexOf(w0) < 0 && !numOccs(w0).length; });
    numParts0(D).forEach(function (p) {
      var pr = numPair(p.o, p.n);
      if (!pr) { multCopy(V, p.o0 || p.o, p.n, herW.concat(ftoks(SO))).forEach(function (r) { if (!reps.some(function (x) { return x.s < r.e && r.s < x.e; })) reps.push(r); }); return; }
      var cands = OX.filter(function (x) { return veq(x.v, pr.a.v); }), inF = function (x) { return fzHas(SO.slice(Math.max(0, x.s - 30), x.e + 30), p.o0 || p.o); };
      var oc = cands.filter(function (x) { return pr.a.u && x.u === pr.a.u; })[0] || cands.filter(inF)[0] || cands[0] || null;
      var uo = pr.a.u || (oc && oc.u) || "", un = pr.b.u || uo;
      if (uo && un === "m" && (uo === "m2" || uo === "m3") && !pr.b.inh) un = uo;   // دورِ ۲۳ (Q4، بانکِ R23 #94): «۱۸۰ متره» ِ محاوره برای مساحت/حجم همان واحدِ پیشین است
      if (uo && un && ufam(un) !== ufam(uo)) return;
      VX.forEach(function (c) { var ok = false, nv0 = pr.b.v;
        if (foreign31(V, c, D, p)) return;   // دورِ ۳۱ (bind، C205 (1)؛ D31-9 tD3): تکهٔ رقمیِ کمیتِ مرکبِ دیگر («۳ میلیون و ۴۰۰» برای «۲ میلیون و ۴۰۰») کمیتِ دیگر است
        if (oc && (!!oc.range !== !!c.range || !!oc.mask !== !!c.mask || !!oc.div !== !!c.div)) return;   // دورِ ۲۴ (R3، D23-5): نقشِ مقسوم‌علیه
        if (oc && rateClash26(V, c, SO, oc)) return;   // دورِ ۲۶ (Q2): نرخِ دیگر ⇒ کمیتِ دیگر
        if (c.u && uo) { ok = ufam(c.u) === ufam(uo) && veq(c.v * ufac(c.u), pr.a.v * ufac(uo)); nv0 = pr.b.v * ufac(un) / ufac(c.u); }
        else if (c.u && !uo && un && ufam(c.u) === ufam(un) && veq(c.v, pr.a.v)) { ok = nbrOK(c, oc, herW); nv0 = pr.b.v * ufac(un) / ufac(c.u); }
        else if (veq(c.v, pr.a.v) && !(c.u && un && ufam(c.u) !== ufam(un))) { ok = nbrOK(c, oc, herW); nv0 = uo && !c.u ? pr.b.v * ufac(un) / ufac(uo) : pr.b.v; }
        if (!ok || reps.some(function (r) { return r.s < c.e && c.s < r.e; })) return;
        var rawN = String(p.n).slice(pr.b.s, pr.b.e), useRaw = veq(nv0, pr.b.v) && !(pr.b.word && !c.word) && (pr.b.word || c.word || pr.b.fa === c.fa);
        /* دورِ ۲۴ (R3): روزِ ماه با نامِ ماهش یک مقدار است — «۳۰ مهر» ⇐ «۲ آبان» در نسخهٔ او «۲ آبان» می‌شود، نه «۲ مهر» */
        if (c.u === "dom" && pr.b.u === "dom") { var ub = unitAt(String(p.n), pr.b.e), uc = unitAt(V, c.e); if (ub && uc) { reps.push({ s: c.s, e: c.e + uc.len, t: (useRaw ? rawN : fmtNum(nv0, c)) + String(p.n).slice(pr.b.e, pr.b.e + ub.len) }); return; } }
        reps.push({ s: c.s, e: c.e, t: useRaw ? rawN : fmtNum(nv0, c) }); });
    });
    if (!reps.length) return null; reps.sort(function (a, b) { return b.s - a.s; }); var out = V; reps.forEach(function (r) { out = out.slice(0, r.s) + r.t + out.slice(r.e); });
    return nz(out) !== nz(V) ? out : null;
  }
  /* جملهٔ پیامِ او که تکه در آن است (بندها با ویرگول بریده نمی‌شوند — فهرستِ عددها یک جمله است؛ «؟» ِ نقاب مرزِ جمله نیست) */
  function fragSent(text, D) { var T = String(text == null ? "" : text), fr = D && typeof D === "object" ? dOf(D, T) : D, M = maskQ(T), st = 0, re = /[.!؟?؛;\n]+(?=\s|$)/g, m, S0 = [];
    while ((m = re.exec(M))) { S0.push(T.slice(st, m.index)); st = m.index + m[0].length; } S0.push(T.slice(st));
    S0 = S0.map(txt).filter(Boolean); return S0.filter(function (c) { return fzHas(c, fr); })[0] || fragClause(T, D); }
  A.liveFragSent = fragSent;
  A.LIVE_R22_QUARANTINE_Q4 = { numCopy: numCopy, pickAll: function (dat, ev, all) { var u = dat.filter(function (d) { return usesDatum(ev, d.t); }); return !u.length && all ? dat : u; } };   // دورِ ۲۲ (P3): بی نقشِ عدد، واحدِ پیشین از واحدِ تازه، ویرگول مرزِ بند، «؟» پایانِ جمله — قرنطینه (REMOVAL_CANDIDATES)
  numCopy = numCopy23;
  A.liveNumCopy = function (v, D, oldClause, oldSent) { return numCopy23(v, D, oldClause, oldSent); };
  /* قرنطینه (دورِ ۲۲، P3 — REMOVAL_CANDIDATES): قاعده‌های پیشین، دست‌نخورده و بی‌سیم، برای بازگشت/مقایسه */
  A.LIVE_R21_QUARANTINE_P3 = {
    fzReNoDecimal: function (t) { var src = fzSrc(t); return src ? new RegExp("(?<![0-9۰-۹٠-٩A-Za-zء-ی\\u200c])" + src + "(?=(?:ه|ی|ش|ها|ای)?(?![0-9۰-۹٠-٩A-Za-zء-ی]))") : null; },   // «۱» درونِ «۱.۵» را می‌یافت (C22-8)
    sameFactNoNeighbour: function () { return true; },   // عددِ تنها بی همسایه «همان واقعیت» شمرده می‌شد (D s37 «بر ۴»)
    srcPartFirst: function (src, sid, mid) { var p = (src && src.parts || []).filter(function (x) { return x && x.mid === mid && (!x.sess || x.sess === sid); })[0]; return p ? Object.assign({}, src, { mid: p.mid, msg: p.mid, span: p.span, at: p.at || src.at }) : src; }   // فقط نخستین بندِ پیام (C22-6)
  };
  /* دورِ ۲۲ (P3، بانکِ R22 #92 «۷۴ کیلو بود، درسته»): «اصلاحی» که همان مقدار (با واحد) است — هر عددِ تکه همان مقدارِ تازه است — اصلاح نیست */
  A.liveSameVal = function (frag, fix) { var B0 = numOccs(fix), A0 = numOccs(frag); if (B0.length !== 1 || !A0.length) return false; var b0 = B0[0];
    return A0.every(function (a0) { return veq(a0.v * (a0.u && b0.u ? ufac(a0.u) : 1), b0.v * (a0.u && b0.u ? ufac(b0.u) : 1)) && (!a0.u || !b0.u || ufam(a0.u) === ufam(b0.u)); }) && ctoks(String(fix).replace(/[0-9۰-۹.٫]+/g, " ")).every(function (w) { return UCAN[ftoks(w)[0]] || ctoks(frag).some(function (y) { return y.indexOf(w) === 0 || w.indexOf(y) === 0; }); }); };
  /* دورِ ۲۴ (R3، B24·D5 s19، بانکِ R24 #59/#80): نقشِ مقدارِ درست. گزارشِ مدل «۱۶ هفته» ⇐ «عروسی ۱۵ اسفنده» دو نقشِ جدا را جفت می‌کند (شمارِ هفته‌ها / روزِ ماه)؛
     وقتی هیچ عددِ مقدارِ درست هم‌خانوادهٔ مقدارِ پیشین نیست، مقدارِ هم‌نقش از پیامِ خودِ او برداشته می‌شود («از اون روز ۱۸ هفته تا عروسی بود نه ۱۶» ⇒ «۱۸ هفته») —
     فقط وقتی دقیقاً یک عددِ هم‌خانوادهٔ دیگر در پیامش هست؛ وگرنه null (هیچ نسخه‌ای با نقشِ نادرست ساخته نمی‌شود — numCopy خودش خانواده‌ها را جدا می‌کند) */
  function rolePair(old, fix, cur) {
    var A0 = numOccs(old), B0 = numOccs(fix); if (A0.length !== 1 || !A0[0].u || !B0.length) return null; var fo = ufam(A0[0].u);
    if (B0.some(function (b) { return b.u && ufam(b.u) === fo; })) return null;
    if (!B0.some(function (b) { return b.u && ufam(b.u) !== fo; })) return null;
    var CU = String(cur || ""), C0 = numOccs(CU).filter(function (c) { return c.u && ufam(c.u) === fo && !veq(c.v * ufac(c.u), A0[0].v * ufac(A0[0].u)); });
    if (C0.length !== 1) return null; var ua = unitAt(CU, C0[0].e), n = CU.slice(C0[0].s, C0[0].e + (ua ? ua.len : 0)).replace(/\s+$/, "");
    return { o: txt(old), n: txt(n), role: true };
  }
  /* دورِ ۲۴ (R3، A24-9 s04 «۶ متر در ۴ متر» ⇐ مقدارِ درستِ «۷ متر در ۴ متر» با old «۶ متر» ⇒ «۷ متر در ۴ متر در ۴ متر»): وقتی مقدارِ درست دنبالهٔ همان متن را هم دارد
     (پس یا پیش از مقدارِ پیشین، عیناً در پیامِ او)، تکهٔ پیشین تا همان دنباله کش می‌آید — یک بار جایگزین، بی تکرار */
  function growOld24(old, fix, texts) {
    var O = tokz(old), X = tokz(fix); if (!O.length || X.length <= O.length) return null;
    for (var a = 0; a + O.length <= X.length; a++) { var pre = X.slice(0, a).join(" "), post = X.slice(a + O.length).join(" "); if (!pre && !post) continue;
      var cand = txt([pre, txt(old), post].join(" ")); if (texts.some(function (t) { return fzHas(t, cand); }) && !numsSame24(cand, fix)) return { o: cand, n: txt(fix) }; }
    return null;
  }
  function numsSame24(a, b) { var A0 = numOccs(a).map(function (x) { return x.v; }), B0 = numOccs(b).map(function (x) { return x.v; }); return A0.length === B0.length && A0.every(function (v, i) { return veq(v, B0[i]); }); }
  A.liveRolePair = function (old, fix, cur) { try { return rolePair(old, fix, cur); } catch (e) { return null; } };
  /* دورِ ۲۲ (P3، D s34): تکهٔ چندواژه‌ای که در نسخهٔ او با یکی دو واژهٔ میانی آمده («دو تا اسکیس زدم» در «دو تا اسکیس از زمین زدم») — همان بازه با مقدارِ تازه، یک بار */
  function subseqFix(v, D) {
    if (!D || (D.parts || []).length) return null; var F = ctoks(D.o); if (F.length < 3 || !txt(D.n)) return null;
    var V = String(v), P = tokPos(V), stop = /[.!؟?؛;\n،,:]/;
    for (var i = 0; i < P.length; i++) { if (ctoks(P[i].t)[0] !== F[0]) continue; var k = i, j = 1, ok = true;
      while (j < F.length) { var g = 0, hit = -1; for (var q = k + 1; q < P.length && g <= 2; q++, g++) { if (stop.test(V.slice(P[q - 1].e, P[q].s))) break; if (ctoks(P[q].t)[0] === F[j]) { hit = q; break; } } if (hit < 0) { ok = false; break; } k = hit; j++; }
      if (ok) return V.slice(0, P[i].s) + txt(D.n) + V.slice(P[k].e); }
    return null;
  }
  function sameFact(v, D, oldClause) {
    if (!oldClause) return true; var o0 = dOf(D, String(v)), re = fzRe(o0), x = fragClause(String(v), o0), mm = re && (re.exec(x) || re.exec(x.replace(/[ً-ْٰـ]/g, ""))); if (!mm) return true;
    var aftAll = ftoks(x.slice(mm.index + mm[0].length)), bef = ftoks(x.slice(0, mm.index)).slice(-2), aft = aftAll.slice(0, 2), W = bef.concat(aft).filter(function (w) { return !/^\d/.test(w) && FUNC_W.indexOf(w) < 0; }), C = ftoks(oldClause);
    var oc = String(oldClause), m2 = re.exec(oc) || re.exec(oc.replace(/[ً-ْٰـ]/g, ""));
    if (m2 && aftAll.length && UCAN[aftAll[0]]) { var ou = ftoks(oc.slice(m2.index + m2[0].length))[0]; if (ou && UCAN[ou] && ou !== aftAll[0]) return false; }
    if (!W.length) return !/^[\d.٫\/]+$/.test(nz(o0));   // دورِ ۲۲ (P3): عددِ تنها بی همسایه هرگز «همان واقعیت» نیست
    var hitN = W.filter(function (w) { return C.indexOf(w) >= 0; }).length;
    /* بندِ کوتاهِ او («بام ۲۰۰ ـه»): یک واژهٔ مشترکِ معنادار بس است (واحدِ ناهم‌خوان پیش‌تر رد شد) */
    if (C.filter(function (w) { return !/^\d/.test(w) && FUNC_W.indexOf(w) < 0; }).length <= 2) return hitN >= 1;
    return hitN * 2 > W.length;
  }
  /* دورِ ۲۱ (R3c، D·6 s34/s37، C21-3/C21-5, bank #55–#59/#78/#80/#81): نامزدهای «این‌جا هم عوض شود؟» = هر نسخه‌ای که خودش در صفحه نوشت — صورت، فرمِ فهم
     (هر فیلد جدا، با کلیدِ فیلد)، قابِ مسئلهٔ عملی، طرح، متنِ گام و «چه شد؟» ِ نتیجه، وارسیِ 🌱، فیلدهای بازنگری؛ پیش‌نویسِ ثبت‌نشده و جای‌نگهدار هرگز.
     برچسب = نامِ همان فیلد که او می‌بیند (نه شناسه). key = «field:<id>» ِ گزارشِ مدل ⇒ همان فیلد بی سنجشِ واژه‌های دو سو (مدل گفته همان واقعیت است). */
  var CAND_FA = { one: "کلِ مسئله در یک جمله", u: "مجهول", c: "شرط", vague: "مفهومِ مبهم", ignore: "کجا خط می‌کشی", approx: "کدام تقریب بس است", prior: "دانشِ پیشین", measure: "ریاضی‌کردن",
    use: "درس", glance: "در یک نگاه", chkHow: "راهِ وارسی", other: "کجای دیگر به کار می‌آید", worked: "چه خوب کار کرد", arg: "استدلال" };
  var CAND_SIG = { "u.one": "lpOne", "u.u": "lpUnk", "u.c": "lpCond", "prac.vague": "lpPrVague", "prac.ignore": "lpPrLine", "prac.approx": "lpPrApprox", "prac.prior": "lpPrPrior", "prac.measure": "lpPrMeasure", plan: "lpPlan" };
  /* دورِ ۲۳ (Q4): rests ِ گزارشِ مدل نامی را دارد؟ ؛ حدسِ آزموده‌وردشده؟ ؛ جایگزینیِ همان عدد (همان نقش) در متنی که مدل گفت بر این داده است */
  function restsHas(R, nm) { var RS = restsOf(R); return !!RS && RS.some(function (y) { return y === nm || y.indexOf(nm + ":") === 0; }); }
  function gRefuted(g, L) { if (!g) return false; var h = nz(g.hit || ""); return !!g.refuted || g.res === "refuted" || /نادرست|غلط|رد\s*شد|رد\s*است|نخواند/.test(h) || ((L && L.steps) || []).some(function (st) { return st.out && st.out.guess && st.out.guess.rel === "refute"; }); }
  A.liveGuessRefuted = gRefuted;
  function restNum(v, D) {
    var V = String(v || ""), VX = occX(V), reps = [];
    numParts0(D).forEach(function (p) { var pr = numPair(p.o, p.n); if (!pr) return; var am = /[؟?]/.test(p.o0 || p.o);
      VX.forEach(function (c) { if (!veq(c.v, pr.a.v) || c.range || !!c.mask !== am || (c.u && pr.a.u && ufam(c.u) !== ufam(pr.a.u)) || reps.some(function (r) { return r.s < c.e && c.s < r.e; })) return;
        reps.push({ s: c.s, e: c.e, t: String(p.n).slice(pr.b.s, pr.b.e) }); }); });
    if (!reps.length) return null; reps.sort(function (a, b) { return b.s - a.s; }); var out = V; reps.forEach(function (r) { out = out.slice(0, r.s) + r.t + out.slice(r.e); }); return nz(out) !== nz(V) ? out : null;
  }
  A.liveRestNum = restNum;
  function fieldKey(key) { var m = /^field:\s*(.+)$/.exec(String(key || "")); return m ? m[1].trim() : ""; }
  /* دورِ ۲۶ (Q2، A26-34 tA1 حدسِ «فکر کنم ۲ لیتر» ِ «هر درختچه روزی چقدر آب می‌خواد —» در برابرِ «دبیش دقیقه‌ای ۲ لیتره»): متنِ حدسِ گفت‌وگو نرخش را در جملهٔ پیامِ خودش دارد —
     نرخِ دیگر (روزی ≠ دقیقه‌ای) ⇒ کمیتِ دیگری است و پرسیده نمی‌شود؛ پیام پیدا نشد یا نرخی نیست ⇒ همان سنجهٔ پیشین */
  function guessRateOff26(g0, D, oldClause) { try {
    var R0 = RATE26.filter(function (r) { return r[1].test(String(oldClause || "") + " " + numParts0(D).map(function (p) { return p.o; }).join(" ")); }).map(function (r) { return r[0]; }); if (!R0.length || !g0.sess) return false;
    var se = S.get(g0.sess), g = nz(g0.guess), M = se ? umsgs(se).filter(function (m) { return nz(m.text).indexOf(g) >= 0; }) : []; if (!M.length) return false;
    var T = nz(M[0].text), i = T.indexOf(g), a = i; while (a > 0 && !/[.!؟?؛;\n]/.test(T.charAt(a - 1))) a--;
    var r1 = RATE26.filter(function (r) { return r[1].test(T.slice(a, i + g.length)); }).map(function (r) { return r[0]; });
    return r1.length > 0 && !r1.some(function (x) { return R0.indexOf(x) >= 0; }); } catch (e) { return false; } }
  function copyCands(pid, D, oldClause, key, cx) {
    var r = rec(pid); if (!r || !D) return []; var s = solOf(pgOf(pid)), L = live(s), u1 = s.u && s.u[1], out = [], fk = fieldKey(key); cx = cx || {}; var oldSent = cx.sent || "";
    /* دورِ ۲۷ (R2؛ A27-8 s04 ✏️ «پنجشنبه ⇐ شنبه» روی «… شنبه می‌ذارم، نه پنجشنبه …» ⇒ «نه شنبه»): پرسشِ «این‌جا هم عوض شود؟» هرگز برای متنی نیست که مقدارِ پیشین را
       نفی کرده («نه X»، «به‌جای X») — آن متن خودش اصلاح را گفته است و واژهٔ نفی‌شده بازنویسی نمی‌شود (negated27) */
    var cand = function (path, label, obj, key0, page, sig) { var v = obj && obj[key0]; if (!page || typeof v !== "string" || !txt(v) || PH_RE.test(v) || negated27(v, D.o)) return;
      var named = !!fk && (fk === path || fk === sig || fk === path.replace(/^[a-z]+[.:]/, "") || ("lpD_" + path.replace(/^dl:/, "")) === fk);
      /* دورِ ۲۲ (P3): اصلاحِ عددی ⇒ فقط «همان واقعیت به معنا» (numCopy: مقدار + واحد، یا همسایهٔ مشترک) — نه جایگزینیِ نوشتاریِ عددِ تنها («بر ۴»)؛
         اصلاحِ واژه‌ای ⇒ جایگزینیِ کمینه + سنجشِ دو سو، و اگر تکه با یکی دو واژهٔ میانی آمده، همان بازه (subseqFix) */
      var nv = null, numD = isNumD(D);
      if (numD) { nv = numCopy(v, D, oldClause, oldSent); if (nv == null && named) nv = fixVal(v, D);   // مدل فیلد را نام برد ⇒ همان فیلد (حتی عددِ تنها)
        nv = fullCopy26(v, nv, D, oldClause, function (V) { var x = numCopy(V, D, oldClause, oldSent); if (x == null && named) x = fixVal(V, D); return x; }); }   // دورِ ۲۶ (Q2، C11)
      else { nv = fixVal(v, D); if (nv != null && nz(nv) !== nz(v) && !named && !sameFact(v, D, oldClause)) nv = null; if (nv == null || nz(nv) === nz(v)) nv = subseqFix(v, D); }
      if (nv == null || nz(nv) === nz(v)) return;
      out.push({ pid: pid, path: path, field: path, sig: sig || "", label: label, old: v, new: nv, named: named, d: { o: D.o, n: D.n, parts: D.parts || null } }); };
    var pageSrc = function (sr) { return !sr || !!sr.edited; };
    /* دورِ ۳۳ (take33، C33-7 C oC1 p8 «هفته‌ای ۱۵ ساعت … واقعیش ۱۲»): صورتِ 🔭 که از پیامِ **دیگری** ساخته شد و همان واقعیت را دارد («با ۱۵ ساعت در هفته») نه عوض می‌شد، نه پرسیده —
       صورتِ ساخته از گفت‌وگو فقط از راهِ «رکوردِ همان پیام» دنبال می‌شد. یکی بودنِ دو داده معناست، پس صفحه بازنویسی نمی‌کند و فقط همان پرسشِ بستهٔ «این‌جا هم عوض شود؟» را می‌پرسد
       (همان سنجهٔ «همان واقعیت به معنا»، numCopy). اصلاحِ جواب (what = ans) هرگز صورت را نمی‌پرسد (C88). پرچم: Q31.TK33_NOSTMTASK ⇒ رفتارِ پیشین (نپرسیدن). */
    var stOther33 = !(A.Q31 || {}).TK33_NOSTMTASK && !!r.src && !r.src.edited && !!cx.mid && String(r.src.mid || r.srcMid || "") !== String(cx.mid) && !(r.src.parts || []).some(function (p0) { return p0 && p0.mid === cx.mid; }) && cx.what !== "ans";
    cand("stmt", "صورتِ مسئله", r.p, "statement", stOther33 || (r.src ? !!r.src.edited : !(r.sess && (r.srcMid || r.by === "assistant"))), "lpNewS");
    if (u1) {
      ["one", "u", "c"].forEach(function (k) { var sr = u1.src && u1.src[k]; cand("u." + k, "فهمِ مسئله — «" + CAND_FA[k] + "»", u1, k, sr ? !!sr.edited : !(u1.from === "chat" && !u1.srcSet && k !== "c"), CAND_SIG["u." + k]); });
      (u1.dl || []).forEach(function (x, i) { cand("dl:" + (x.id || ""), "داده‌ها — «دادهٔ " + fa(i + 1) + "»", x, "t", pageSrc(x.src), "lpD_" + (x.id || "")); });
      if (u1.prac) ["vague", "ignore", "approx", "prior", "measure"].forEach(function (k) { cand("prac." + k, "مسئلهٔ عملی — «" + CAND_FA[k] + "»", u1.prac, k, true, CAND_SIG["prac." + k]); });
    }
    if (L.plan) cand("plan", "طرح", L.plan, "t", pageSrc(L.plan.src), "lpPlan");
    /* دورِ ۲۲ (P3، C22-5 s29 lpAuxT): مسئلهٔ کمکی و پلِ برگشتش هم نسخهٔ خودِ اوست */
    (L.aux || []).forEach(function (ax, i) { cand("aux:" + i, "مسئلهٔ کمکی " + fa(i + 1), ax, "t", true, "lpAuxT"); cand("auxb:" + i, "مسئلهٔ کمکی " + fa(i + 1) + " — برگشت", ax, "bridge", true, ""); });
    /* دورِ ۲۳ (Q4، D23-9 oD1 «حدودِ ۰٫۳»): حدسی که بر همان داده بنا شد (از پیامِ دیگری) پیرو است — به معنا، یا وقتی مدل گفت حدس بر این داده است (rests: guess) و
       متنِ حدس همان مقدارِ پیشین را دارد؛ همیشه با «این‌جا هم عوض شود؟» (حرفِ خودش است). حدسِ آزموده‌وردشده هرگز (D23-7: نتیجهٔ ردشده بازنویسی نمی‌شود) */
    var g0 = s.g && s.g[1];
    if (g0 && txt(g0.guess) && !g0.withdrawn && !gRefuted(g0, L) && !(cx.mid && (srcIs(g0.src, cx.sid, cx.mid) || g0.mid === cx.mid)) && !guessRateOff26(g0, D, oldClause)) {
      var n0g = out.length; cand("g.guess", "حدس", g0, "guess", true, "lpGuess");
      if (out.length === n0g && restsHas(cx.rests, "guess")) { var ng = restNum(g0.guess, D); ng = fullCopy26(g0.guess, ng, D, oldClause, function (V) { return restNum(V, D); }); if (ng != null) out.push({ pid: pid, path: "g.guess", field: "g.guess", sig: "lpGuess", label: "حدس", old: g0.guess, new: ng, named: true, d: { o: D.o, n: D.n, parts: D.parts || null } }); } }
    L.steps.forEach(function (st, i) { cand("step:" + st.id, "گامِ " + fa(i + 1), st, "text", pageSrc(st.src), "lpStep");
      if (st.out && txt(st.out.what)) cand("out:" + st.id, "گامِ " + fa(i + 1) + " — «چه شد؟»", st.out, "what", st.out.from === "page" || !!st.out.chatPrev || !!st.out.edited, "lpOWhat"); });
    var w = s.will; ((w && w.steps) || []).forEach(function (stp) { cand("will:" + stp.id, "🌱 گامِ کوچک", stp, "step", true, "");
      (stp.checks || []).forEach(function (c, j) { cand("willck:" + stp.id + ":" + j, "🌱 «چه کردی و چه دیدی؟»", c, "what", true, ""); }); });
    var b = s.b && s.b[1];
    if (b && b.done) ["use", "glance", "other", "worked", "arg"].forEach(   /* «راهِ وارسی» شاهدِ حکم است (کارِ انجام‌شده با همان داده) — کنار گذاشتنِ حکم، نه بازنویسیِ آن */function (k) { var sr = b.src && b.src[k]; cand("b." + k, "بازنگری — «" + CAND_FA[k] + "»", b, k, sr ? !!sr.edited : b.from !== "chat", ""); });
    return out;
  }
  var PH_RE = /^\s*(?:مثلاً|مثلا)\s*«/;   // جای‌نگهدارِ فرم، نه نسخهٔ او
  function askCopies(se, list, ctx) {
    var Q = se.copyAsk = se.copyAsk || [], out = [];
    list.forEach(function (c) { if (Q.some(function (q) { return q.pid === c.pid && q.path === c.path && nz(q.old) === nz(c.old); })) return;
      var q = Object.assign({ id: "ca" + (Q.length + 1) + Math.random().toString(36).slice(2, 5), at: nowISO(), state: "open", mid: ctx.mid, frag: clip(ctx.frag || "", 120), fix: clip(ctx.fix || "", 120), key: ctx.key || "", rests: restsOf(ctx.rests) }, c); Q.push(q); out.push(q); });
    if (Q.length > 60) se.copyAsk = Q.slice(-60);
    return out;
  }
  function copyField(pid, path, se) {
    /* دورِ ۲۳ (Q4، A23-30 oA1، D23-9): نسخه‌های سطحِ سشن — خواستهٔ سنجاق‌شده و حدس‌های گفت‌وگو */
    if (!pid && se) { if (path === "sess.pinned") return { owner: se, obj: se, key: "pinned", put: se };
      var sm = /^st:(.+):([a-z]+):(\d+)$/.exec(path); if (sm) { var it26 = ((((se.coach || {}).story || {})[sm[1]] || {}).items || []).filter(function (x) { return x && x.k === sm[2] && String(x.n) === sm[3]; })[0]; return it26 ? { owner: it26, obj: it26, key: "t", put: se, st26: { key: sm[1], k: sm[2], n: sm[3] } } : null; }
      var cg = /^cg:(.+)$/.exec(path); if (cg) { var G0 = ((se.coach || {}).guesses || []).filter(function (g) { return g && g.id === cg[1]; })[0]; return G0 ? { owner: G0, obj: G0, key: "text", put: se, cg: true } : null; } return null; }
    var r = rec(pid); if (!r) return null; var s = solOf(pgOf(pid)), L = live(s), u1 = s.u && s.u[1];
    if (path === "stmt") return { owner: r, obj: r.p, key: "statement", put: r };
    if (/^u\./.test(path) && u1) return { owner: u1, obj: u1, key: path.slice(2) };
    if (/^dl:/.test(path) && u1) { var x = (u1.dl || []).filter(function (y) { return "dl:" + (y.id || "") === path; })[0]; return x ? { owner: u1, obj: x, key: "t", item: x.id || "" } : null; }
    if (path === "plan" && L.plan) return { owner: L.plan, obj: L.plan, key: "t" };
    if (/^step:/.test(path)) { var st = L.steps.filter(function (y) { return "step:" + y.id === path; })[0]; return st ? { owner: st, obj: st, key: "text" } : null; }
    /* دورِ ۲۱ (R3c): نامزدهای تازه */
    if (/^prac\./.test(path) && u1 && u1.prac) return { owner: u1, obj: u1.prac, key: path.slice(5), item: "prac" };
    if (/^out:/.test(path)) { var so = L.steps.filter(function (y) { return "out:" + y.id === path; })[0]; return so && so.out ? { owner: so, obj: so.out, key: "what" } : null; }
    var w = s.will, wm = /^will(ck)?:([^:]+)(?::(\d+))?$/.exec(path);
    if (wm && w) { var stp = (w.steps || []).filter(function (y) { return y.id === wm[2]; })[0]; if (!stp) return null; if (!wm[1]) return { owner: stp, obj: stp, key: "step" }; var ck = (stp.checks || [])[+wm[3]]; return ck ? { owner: stp, obj: ck, key: "what", item: "check" + wm[3] } : null; }
    if (/^b\./.test(path) && s.b && s.b[1]) return { owner: s.b[1], obj: s.b[1], key: path.slice(2) };
    var am = /^aux(b)?:(\d+)$/.exec(path); if (am && (L.aux || [])[+am[2]]) { var ax = L.aux[+am[2]]; return { owner: ax, obj: ax, key: am[1] ? "bridge" : "t" }; }
    if (path === "g.guess" && s.g && s.g[1]) return { owner: s.g[1], obj: s.g[1], key: "guess" };   // دورِ ۲۳ (Q4، D23-9)
    if (path === "planDraft" && txt(L.planDraft)) return { owner: L, obj: L, key: "planDraft" };   // دورِ ۲۳ (Q4، بانکِ R23 #83)
    return null;
  }
  /* پاسخِ او به «این‌جا هم عوض شود؟»: yes ⇒ با تاریخچه عوض می‌شود؛ no ⇒ همان می‌ماند و دیگر پرسیده نمی‌شود (هر دو در پرونده) */
  A.liveCopyAnswer = function (sid, id, yes) {
    var se = S.get(sid); if (!se) return { ok: false }; var q = (se.copyAsk || []).filter(function (x) { return x.id === id; })[0]; if (!q || q.state !== "open") return { ok: false, err: "این پرسش باز نیست" };
    var f = copyField(q.pid, q.path, se), pg = q.pid ? pgOf(q.pid) : null, L = pg ? live(solOf(pg)) : se, at = nowISO(), dep = [];
    q.state = yes ? "yes" : "no"; q.ansAt = at;
    var isDatum = /^(?:stmt|u\.|dl:|prac\.)/.test(q.path);
    if (yes && f && isDatum) stampUses(q.pid);   // دورِ ۲۱ (R3d): عکسِ داده‌ها پیش از تغییر
    if (yes && f && nz(f.obj[f.key]) === nz(q.old)) { var e = { at: at, field: f.key, old: q.old, new: q.new, why: "اصلاح شد ⇐ «" + clip(q.old, 80) + "» (به تأییدِ خودت)", src: q.mid, sess: sid, by: "user", d: "copy:" + q.id }; if (f.item) e.item = f.item;
      (f.owner.fixHist = f.owner.fixHist || []).push(e); f.obj[f.key] = q.new; if (/^dl:/.test(q.path)) f.owner.d = (f.owner.dl || []).map(function (x) { return txt(x.t); }).join(" · "); if (f.put) S.put(f.put);
      /* دورِ ۲۱ (R3d، D·5 s37، bank #74): «بله» به نسخهٔ صفحه همان اصلاحِ داده است ⇒ حکم/حدس/«حل شد» ِ وابسته به آن داده با دلیل کنار می‌روند */
      if (isDatum && q.d) dep = setAsideDeps(q.pid, q.d, { at: at, mid: q.mid, by: "user", key: q.key || "", rests: q.rests, declared: /^(?:dl:|u\.c|prac\.)/.test(q.path) }); }
    /* دورِ ۲۳ (Q4، B·D19 s11 «دومینو روی صفحهٔ ۱۰×۱۰…» پس از «بله» به ۸×۸؛ بانکِ R23 #108): عنوان پیرو صورتی است که خودش تأیید کرد (مگر عنوان را خودش نوشته باشد) */
    if (yes && f && q.path === "stmt" && q.d) { var r0 = rec(q.pid), D0 = { o: q.d.o, n: q.d.n, parts: q.d.parts || null };
      if (r0 && txt(r0.p.title) && !(r0.src && r0.src.tEdited)) { var t0 = r0.p.title, nt0 = isNumD(D0) ? numCopy(t0, D0, q.old) : null; if (nt0 == null) nt0 = fixVal(t0, D0);
        if (nt0 != null && nz(nt0) !== nz(t0)) { (r0.fixHist = r0.fixHist || []).push({ at: at, field: "title", old: t0, new: nt0, why: "پیرو صورتِ مسئله (به تأییدِ خودت)", src: q.mid, sess: sid, by: "user", d: "copy:" + q.id }); r0.p.title = nt0; S.put(r0);
          dep.push({ kind: "stmt", label: "عنوانِ مسئله", old: t0, new: nt0, why: "پیرو صورتِ مسئله (به تأییدِ خودت)" }); } } }
    /* دورِ ۲۳ (Q4، D23-9): حدسی که با «بله» پیروِ دادهٔ درست شد — سرانجامی که بر متنِ پیشینش داوری شده بود با دلیل کنار می‌رود */
    if (yes && f && q.path === "g.guess" && q.d) dep = dep.concat(setAsideDeps(q.pid, q.d, { at: at, mid: q.mid, by: "user", rests: ["guess"] }));
    if (yes && f && f.st26) { try { var id26 = "st23_" + f.st26.key.replace(/[^\w]/g, "_") + "_" + f.st26.k + "_" + f.st26.n, fx26 = function (LG) { var h = false; (LG || []).forEach(function (e) { if (e && e.id === id26 && (e.lines || []).length) { e.lines = A.STORY && A.STORY.relines28 ? A.STORY.relines28(e, q.new, q.old, "اصلاح شد ⇐ «" + clip(q.old, 160) + "» (به تأییدِ خودت)") : [q.new].concat(e.lines.slice(1)).concat(["اصلاح شد ⇐ «" + clip(q.old, 160) + "» (به تأییدِ خودت)"]); h = true; } }); return h; };
        fx26(se.evlog); pidsOf(se).forEach(function (p0) { var pg0 = pgOf(p0); if (pg0 && fx26(live(solOf(pg0)).evlog)) S.put(pg0); }); } catch (e26) { console.warn(e26); } }
    if (yes && f && f.cg) { var C0 = se.coach || {}; if (C0.guess && nz(C0.guess.text) === nz(q.old)) C0.guess.text = q.new;
      if (f.obj.res) { var oR = f.obj.res; f.obj.resRecheck = { at: at, was: oR, by: q.mid || "" }; f.obj.res = ""; dep.push({ kind: "guess", label: "سرانجامِ حدس", old: oR === "confirmed" ? "تأیید شد" : "رد شد", new: "کنار رفت — با مقدارِ درست دوباره آزموده شود", why: "متنِ حدس پیروِ دادهٔ درست شد" }); } }
    /* دورِ ۲۲ (P3، D s38): درسِ بازنگری که با «بله» عوض شد — نسخهٔ درس‌ها و کارتِ «بازسازی» هم همان متنِ کاملِ تازه را می‌گیرند */
    if (yes && f && q.path === "b.use") { var so0 = solOf(pg); (so0.lessons || []).forEach(function (lo) { if (lo && nz(lo.use) === nz(q.old)) { lo.use = q.new; var cd = lo.card && S.get(lo.card); if (cd) { ["a", "back", "answer", "text"].forEach(function (k) { if (typeof cd[k] === "string" && cd[k].indexOf(q.old) >= 0) { (cd.fixHist = cd.fixHist || []).push({ at: at, field: k, old: cd[k], new: cd[k].split(q.old).join(q.new), why: "اصلاح شد ⇐ «" + clip(q.old, 60) + "» (به تأییدِ خودت)", by: "user" }); cd[k] = cd[k].split(q.old).join(q.new); } }); S.put(cd); } } }); }
    (L.copyLog = L.copyLog || []).push({ at: at, label: q.label, old: q.old, new: q.new, yes: !!yes, sess: sid, mid: q.mid, dep: dep.map(function (c) { return { label: c.label, old: c.old, new: c.new, why: c.why }; }) });
    /* دورِ ۲۲ (P3، A22-19 s10): پاسخِ «بله» همان ساختارِ نتیجه را که مدل می‌گیرد به‌روز می‌کند — عوض‌شده‌ها (و کنار رفته‌ها) در changed، پرسشِ جواب‌داده از ask بیرون؛
       دفترِ اصلاح‌های سشن هم یک سطرِ «بله/نه» می‌گیرد تا بلوکِ نوبتِ بعد «changed خالی» نگوید */
    try { var chg = yes && f ? [{ kind: "copy", label: q.label, old: q.old, new: q.new, why: "به تأییدِ خودش («بله»)", pid: q.pid }].concat(dep.map(function (c) { return Object.assign({}, c, { pid: q.pid }); })) : [];
      (se.retracts = se.retracts || []).push({ at: at, mid: q.mid || "", by: "user", copy: true, yes: !!yes, frag: clip(q.old, 300), fix: clip(q.new, 300), changed: chg.map(function (c) { return { kind: c.kind, label: c.label, old: c.old, new: c.new, pid: c.pid || "" }; }), dup: false, ask: [] });
      var N0 = se.coach && se.coach.retNote; if (N0 && N0.res) { N0.res.ask = (N0.res.ask || []).filter(function (x) { return !(x.id === q.id || (x.label === q.label && nz(x.old) === nz(q.old))); });
        chg.forEach(function (c) { N0.res.changed = (N0.res.changed || []).concat([{ rec: c.label, old: clip(String(c.old || ""), 160), "new": clip(String(c.new || ""), 160), why: c.why || "" }]); N0.ch = (N0.ch || []).concat([c.label + ": «" + clip(String(c.new || ""), 60) + "» (اصلاح شد ⇐ «" + clip(String(c.old || ""), 60) + "»)"]); });
        if (!yes) N0.res.note = (N0.res.note ? N0.res.note + " · " : "") + "«" + q.label + "» به خواستِ خودش همان «" + clip(q.old, 60) + "» ماند";
        N0.pend = (N0.pend || []).filter(function (t) { return String(t).indexOf(q.label) < 0; }); N0.shown = ""; N0.same = false; N0.key = "copy:" + q.id; } } catch (e) { console.warn(e); }
    if (pg) S.put(pg); S.put(se); return { ok: true, state: q.state, changed: dep };
  };
  /* دورِ ۲۳ (Q4، A23-30 oA1 «اون مهمونی ۱۲ نفره بود، نه ۱۰»، D23-9 oD1): نامزدهای «این‌جا هم عوض شود؟» در سطحِ سشن — خواستهٔ سنجاق‌شده (به معنا) و حدس‌های گفت‌وگو
     که از پیامِ دیگری آمدند و همان داده را دارند (به معنا، یا rests: guess + همان عدد)؛ حدسِ ردشده هرگز. R = {src (متنِ پیامِ پیشین)، frag، fix، old، cur، mid، rests، key} */
  A.liveSessCopies = function (sid, R) {
    var se = S.get(sid); if (!se || !R || !txt(R.fix)) return []; var srcT = String(R.src || ""), D = txt(R.old) && fzHas(srcT, R.old) ? { o: txt(R.old), n: txt(R.fix) } : coreDiff(R.frag || srcT, R.fix, R.cur || ""); if (!D) return [];
    var asks = askCopies(se, sessCands(se, D, srcT, R), { mid: R.mid || "", frag: R.frag || "", fix: R.fix || "", key: R.key || "", rests: R.rests }); S.put(se); return asks;
  };
  /* دورِ ۲۶ (Q2، U5): متنِ v خودِ دادهٔ اصلاح‌شده را بازمی‌گوید؟ — نه عددی هم‌مقدار که حسابِ مستقلِ خودش را دارد یا بازگفتِ چنان کمیتی است («کابل هم ۱۵ متر») */
  function sameDatum26(v, D, clause, ctxTexts) { try { var RC = (ctxTexts || []).filter(function (t) { return txt(t) && nz(t) !== nz(v); }).map(function (t, i) { return { k: "msg:x" + i, t: String(t), zone: "ctx" }; }).concat([{ k: "x", t: String(v), zone: "role" }]), info = {};
      staleCore25(RC, D, null, { clause: clause || "", info: info, noCtx: true }); return (info.occ || []).some(function (o) { return o.rk === "x" && o.root && o.root.st === "old"; }); } catch (e) { return true; } }
  /* دورِ ۲۶ (Q2): فهرستِ کهنگیِ یک مسئلهٔ گفت‌وگو (بی رکوردِ زنده) — صورتِ گفت‌وگو (داده)، پیام‌های خودش (زمینه)، نتیجه‌ها/برنامه‌ها/ثبت‌های «از گفت‌وگو» (رکورد). فقط سطرِ نتیجه؛ کارتِ صفحه ندارد. */
  A.liveSessStale = function (sid, D, o) { try { o = o || {}; var se = S.get(sid); D = amt35(D);   // دورِ ۳۵ (A34-33)
      /* دورِ ۳۳ (stale33، C33-15 pwC1 p36: «۴۰ + ۱۲ = ۵۲» ِ ۴۰ پیام پیش از «پمپِ برادرم ساعتی ۱۲ …» با رقم بسته شد): ترتیبِ نوشتن (زمانِ هر نوشته) همیشه — نه فقط کنارِ مسئلهٔ زنده (ord31).
         نوشته‌ای که پیش از نخستین پیامِ داده آمد از آن ساخته نشده است؛ این وارسیِ رکورد است (زمان)، نه معنا. قرنطینهٔ راهِ پیشینِ بی‌زمان: Q31.S33_ORD. */
      var ORD33 = !!o.ord31 || !(A.Q31 && A.Q31.S33_ORD);
      /* دورِ ۳۱ (C199): بازه به جای بازه ⇒ دو جفت (پایین، بالا) */
      var ro31 = D && !D.parts ? range31(D.o) : null, rn31 = D && !D.parts ? range31(D.n) : null;
      if (!(ro31 && rn31) && o.old31 && o.fix31) { var ro31b = range31(o.old31), rn31b = range31(o.fix31); if (ro31b && rn31b) { ro31 = ro31b; rn31 = rn31b; } }   // تفاوتِ هسته («۹۰۰ هزار ⇐ ۱ میلیون») بازه را نیمه می‌کرد
      if (ro31 && rn31) { D = { o: D.o, n: D.n, parts: [{ o: ro31.lo.raw, n: rn31.lo.raw }, { o: ro31.hi.raw, n: rn31.hi.raw }].filter(function (p) { return nz(p.o) !== nz(p.n) && (!!numPair30(p.o, p.n) || !!numPair(p.o, p.n)); }) }; if (!D.parts.length) return null; }   // سری که خوانندهٔ مبلغ جفتش را نمی‌خواند («۹۰۰ هزار ⇐ ۱ میلیون») کنار می‌رود — هرگز رقم‌به‌رقم
      if (!se || !D || !(isNumD(D) || (ro31 && rn31 && D.parts && D.parts.every(function (p) { return !!numPair30(p.o, p.n); })))) return null; var C = se.coach || {}, RC = [], add = function (k, lab, t, zone) { if (typeof t === "string" && txt(t)) RC.push({ k: k, lab: lab, t: t, zone: zone }); };
      add("stmt", "صورتِ مسئلهٔ گفت‌وگو", C.stmt, "given"); umsgs(se).forEach(function (m) { add("msg:" + msgId(m), "پیامِ خودت", m.text, "ctx"); if (ORD33 && RC.length && RC[RC.length - 1].k === "msg:" + msgId(m)) { RC[RC.length - 1].at = String(m.at || ""); RC[RC.length - 1].mid = msgId(m); } });
      /* دورِ ۳۱ (C47/C89 در گفت‌وگو): هر نوشته زمانِ نوشتنِ خودش را دارد (نخستین پیامِ خودش که آن متن را دارد) — بی آن ترتیبِ نوشتن در گفت‌وگو بی‌اثر بود و همهٔ داده‌ها با رقم بسته می‌شدند */
      /* (فقط در راهِ تازهٔ ord31 — راهِ پیشینِ سشنِ بی مسئلهٔ زنده بی زمان می‌ماند: رفتارِ پیشین، D26-8 pwD1) */
      var dg31 = function (t) { return nz(t).replace(/[0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?/g, "#"); };
      var at31 = function (t) { if (!ORD33) return ""; var T = nz(t); if (T.length < 4) return ""; var h = umsgs(se).filter(function (m) { var M = nz(m.text); return M.indexOf(T) >= 0 || (T.length >= 12 && T.indexOf(M) >= 0 && M.length >= 12); })[0];
        /* صورتِ گفت‌وگو پس از اصلاح رقم‌هایش عوض شده — همان متن با رقم‌های پوشیده (نخستین پیامی که همان صورت را دارد) */
        if (!h && T.length >= 12) { var TD = dg31(t); h = umsgs(se).filter(function (m) { var MD = dg31(m.text); return MD.indexOf(TD) >= 0 || (MD.length >= 12 && TD.indexOf(MD) >= 0); })[0]; }
        return h && h.at ? String(h.at) : ""; };
      (se.coachEv || []).forEach(function (e, i) { if (e && !e.wd && e.ok && e.how === "res" && e.src20 && txt(e.src20.span)) { var n31 = RC.length; add("res:" + i, "نتیجهٔ گفت‌وگو", e.src20.span, "role"); if (RC.length > n31 && ORD33) RC[RC.length - 1].at = at31(e.src20.span) || String(e.at || ""); } });
      (se.plans || []).forEach(function (q) { if (q && !q.done && txt(q.text)) { var n31 = RC.length; add("splan:" + q.id, "برنامه", q.text, "role"); if (RC.length > n31 && ORD33) RC[RC.length - 1].at = at31(q.text) || String(q.at || ""); } });
      RC.forEach(function (x) { if (x.k === "stmt" && !x.at) x.at = at31(x.t); });
      /* صورتی که اصلاح‌ها بازنویسی‌اش کرده‌اند: زمانِ نخستین متنِ همین صورت (نخستین «اصلاح شد» ِ پیاپیِ پایانِ stmtHist — پیش از آن صورتِ مسئلهٔ دیگری بود) */
      try { var H31 = C.stmtHist || [], k31 = H31.length - 1; while (k31 >= 0 && /^اصلاح شد/.test(String((H31[k31] || {}).note || ""))) k31--; var f31 = H31[k31 + 1];
        if (f31 && txt(f31.old)) RC.forEach(function (x) { if (x.k === "stmt" && !x.at) x.at = at31(f31.old); }); } catch (e31) { }
      RC = RC.filter(function (x) { return x.zone !== "ctx" || !RC.some(function (y) { return y.zone !== "ctx" && nz(y.t) === nz(x.t); }); });
      /* دورِ ۳۱ (C199): مقدارِ تازه بازه است ⇒ هر وابسته با دو سر (و میانه) از همان تابع؛ ثبتِ اصلاح ساخته نمی‌شود */
      var rg31 = o.fix31 && !D.parts && !range31(D.o) ? range31(o.fix31) : null;
      if (rg31) { var itR = rangeItems31(se, D, rg31, RC, { src: o.mid || "", cm: o.cm || "", mAt: o.mAt || "", at: o.cAt || "" }, { clause: fragClause(String(o.src || ""), D37q(D, o.clause)) || String(o.clause || ""), qual30: o.cur30 ? qual30Of(o.cur30) : null });
        if (itR.length) { var U31 = function (X) { return X.filter(function (t, i) { return X.indexOf(t) === i; }); }, oT31 = numParts0(D)[0].o;
          (se.stale26 = se.stale26 || []).push({ at: nowISO(), src: o.mid || "", c29: "", from: { o: oT31, n: rg31.text }, rg31: true, items: itR.map(function (x) { return { k: x.k, lab: x.lab, raw: x.raw, v: x.v, re: null, rg: x.rg, ask: !!x.ask, mag: x.mag || 0, dec30: !!x.dec30 }; }) }); if (se.stale26.length > 20) se.stale26 = se.stale26.slice(-20); S.put(se);
          return { kind: "stale", label: "عددهای حساب‌شده از «" + clip(oT31, 30) + "»", old: U31(itR.map(function (x) { return fmtV30(x); })).join("، "), "new": "کهنه پس از اصلاح — با بازهٔ «" + clip(rg31.text, 40) + "» دوباره حساب شود (" + U31(itR.map(function (x) { return fmtV30(x) + " ⇒ " + fmtRg31(x); })).join("، ") + ")", why: "این عددها در نوشتهٔ خودش حاصلِ حساب از «" + clip(oT31, 30) + "» بودند؛ مقدارِ تازه بازه است" }; } }
      /* دورِ ۲۹ (C89/C142): همان ثبت و همان تابعِ پیشنهاد ِ مسئلهٔ زنده (chain29 + props29) */
      var ch29 = null; try { ch29 = chain29(se, D, { src: o.mid || "", cm: o.cm || "", mAt: o.mAt || "", at: o.cAt || "" }); D = ch29.D; } catch (e29) { ch29 = null; }
      /* دورِ ۳۱ (C47 ترتیبِ نوشتن): در راهِ تازهٔ «گفت‌وگو کنارِ مسئلهٔ زنده» (ord31) همان ord27 ِ مسئلهٔ زنده — نوشته‌ای که پیش از نخستین پیامِ داده آمد از آن ساخته نشده
         (B27·D12 pwB2: جمعِ تهران پیش از «نمرهٔ مادر … ۲»)؛ راهِ پیشینِ سشنِ بی مسئلهٔ زنده دست نخورده است (رفتارِ پیشین) */
      var o27s = null; if (ORD33) { try { var m31 = o.mid ? msgFind(se, o.mid) : null, cm31 = o.cm ? msgFind(se, o.cm) : null; o27s = m31 ? ord27Of(se, m31, D, { cur: cm31 && cm31 !== m31 ? cm31 : null }) : null;
          if (o27s && ch29 && ch29.e && ch29.e.src0 && ch29.e.src0 !== ch29.e.src) { var m0s = msgFind(se, ch29.e.src0); o27s = Object.assign({}, o27s, { preAt: m0s && m0s.at ? String(m0s.at) : "", edit: null }); } } catch (e31) { o27s = null; } }
      var pv35 = []; try { var fO35 = D.parts ? D.parts.map(function (p) { return p.o; }).join("، ") : D.o; pv35 = open35(se, function (x) { return (x.from && x.from.o === fO35) || (ch29 && ch29.prevE && x.c29 === ch29.prevE.id) || (ch29 && ch29.e && x.c29 === ch29.e.id); }, false); } catch (e35) { pv35 = []; }   // دورِ ۳۵ (R34-D-13)
      var items = props29(RC, D, ch29, null, { clause: fragClause(String(o.src || ""), D37q(D, o.clause)) || String(o.clause || ""), qual30: o.cur30 ? qual30Of(o.cur30) : null, ord27: o27s, prev27: pv35 });
     
      if (ch29 && (ch29.prevE || items.length)) { se.stale26h = se.stale26h || []; se.stale26 = (se.stale26 || []).filter(function (x) { if (ch29.prevE && x.c29 === ch29.prevE.id) { se.stale26h.push(Object.assign({ supAt: nowISO() }, x)); return false; }
          x.items = (x.items || []).filter(function (it) { var hit = items.some(function (y) { return y.k === it.k && veq(y.v, it.v); }); if (hit) se.stale26h.push({ supAt: nowISO(), from: x.from, item: it, c29: x.c29 || "" }); return !hit; }); return x.items.length > 0; }); }
      S.put(se); if (!items.length) return null;
      var U = function (X) { return X.filter(function (t, i) { return X.indexOf(t) === i; }); }, sure = items.filter(function (x) { return x.re != null; }), askI = items.filter(function (x) { return x.re == null && !x.blk35; }), bF35 = blkF35(items, sure);
      var oT = D.parts ? D.parts.map(function (p) { return p.o; }).join("، ") : D.o, nT = D.parts ? D.parts.map(function (p) { return p.n; }).join("، ") : D.n;
      var reF = U(uq30(sure).map(function (x) { return fmtV30(x) + " ⇒ " + fmtRe25(x); })), askF = U(askI.map(function (x) { return fmtV30(x); })).filter(function (t) { return !sure.some(function (x) { return fmtV30(x) === t; }); });
      var ent26 = { at: nowISO(), src: o.mid || "", c29: ch29 && ch29.e ? ch29.e.id : "", from: { o: oT, n: nT }, items: items.map(function (x) { return { k: x.k, lab: x.lab, raw: x.raw, v: x.v, re: x.re, ask: !!x.ask, blk35: x.blk35 || false, mag: x.mag || 0, dec30: !!x.dec30 }; }),
        cl31: clip(fragClause(String(o.src || ""), D37q(D, o.clause)) || String(o.clause || ""), 300), D31: D.parts ? null : { o: D.o, n: D.n, cl29: D.cl29 || "" } };
      (se.stale26 = se.stale26 || []).push(ent26); if (se.stale26.length > 20) se.stale26 = se.stale26.slice(-20);
      try { refresh31(se.stale26, ent26, se, function () { return RC; }); } catch (e31) { console.warn(e31); } S.put(se);   // دورِ ۳۱ (C89): پیشنهادهای نشان‌های بازِ دیگر با مقدارِ جاریِ همهٔ داده‌ها
      var lb35 = lab35(ch29, oT);
      return { kind: "stale", label: "عددهای حساب‌شده از «" + clip(lb35, 30) + "»", old: U(items.map(function (x) { return fmtV30(x); })).join("، "),
        "new": "کهنه پس از اصلاح — با «" + clip(nT, 30) + "» دوباره حساب شود" + (reF.length ? " (" + reF.join("، ") + ")" : "") + bF35 + (askF.length ? " — «" + askF.join("، ") + "»: از «" + clip(lb35, 30) + "» حساب شده بود؟ (صفحه رابطه‌اش را نشناخت و عددی پیشنهاد نمی‌کند)" : ""), why: "این عددها در نوشتهٔ خودش حاصلِ حساب از «" + clip(oT, 30) + "» بودند" }; } catch (e) { console.warn(e); return null; } };
  function sessCands(se, D, srcT, R) {
    var sid = se.id, oc0 = fragClause(srcT, D), st0 = fragSent(srcT, D), numD = isNumD(D), out = [];
    var mk = function (path, label, v, alsoRests) { if (!txt(v) || negated27(v, D.o)) return; var nv = numD ? numCopy(v, D, oc0, st0) : null; if (nv == null && !numD) { nv = fixVal(v, D); if (nv != null && !sameFact(v, D, oc0)) nv = null; }
      if (nv == null && alsoRests && numD && restsHas(R.rests, "guess")) nv = restNum(v, D);
      if (numD) nv = fullCopy26(v, nv, D, oc0, function (V) { var x = numCopy(V, D, oc0, st0); if (x == null && alsoRests && restsHas(R.rests, "guess")) x = restNum(V, D); return x; });   // دورِ ۲۶ (Q2، C11؛ C26-35)
      if (nv == null || nz(nv) === nz(v)) return;
      out.push({ pid: "", sid: sid, path: path, field: path, sig: "", label: label, old: v, new: nv, named: false, d: { o: D.o, n: D.n, parts: D.parts || null } }); };
    /* دورِ ۳۳ (take33، B32·D18): خواستهٔ سنجاق‌شده مالِ گزارشِ مدل است (coach_state.goal_update) — صفحه دیگر خودش «این‌جا هم عوض شود؟» برایش نمی‌پرسد (هم‌عددیِ «۵ روز» ِ خواسته با
       «۵ روز از ۷» ِ شمارش معنا بود، نه رکورد). قرنطینه: Q31.TK33_PIN ⇒ راهِ پیشین. */
    if (txt(se.pinned) && (A.Q31 || {}).TK33_PIN) mk("sess.pinned", "خواستهٔ سنجاق‌شدهٔ سشن", se.pinned, false);
    /* دورِ ۲۶ (Q2، U16 oB1 «دو روز ⇒ سه روز»: «چیزی برای عوض کردن نبود» در حالی که «مجهول (از گفت‌وگو): … دو روز …» مانده؛ بانکِ R26 #49): ثبتِ «از گفت‌وگو» که از پیامِ **دیگری** آمده و همان
       واقعیت را دارد پرسیده می‌شود (ثبتِ همان پیام را storyFollow26 خودش تازه می‌کند) */
    var ST26 = (se.coach || {}).story || {}, LB26 = { whole: "کل در یک جمله (از گفت‌وگو)", u: "مجهول (از گفت‌وگو)", c: "شرط (از گفت‌وگو)", d: "داده (از گفت‌وگو)", plan: "طرح (از گفت‌وگو)", step: "گام (از گفت‌وگو)", res: "نتیجه (از گفت‌وگو)" };
    var CX26 = umsgs(se).map(function (m) { return String(m.text || ""); });
    /* دورِ ۳۳ (take33، B32·D18 oB1 p27 «… ۴ روز از ۷ بوده، نه ۵» ⇒ «این‌جا هم عوض شود؟» برای مجهولِ مسئلهٔ **شام**): نامزدِ ثبتِ «از گفت‌وگو» فقط از داستانِ همان مسئله‌ای است که پیامِ
       اصلاح‌شده در آن ثبت شد (کلیدِ داستانِ رکوردهای همان پیام) — وارسیِ رکورد، نه واژه. پیامی که در هیچ داستانی رکورد ندارد ⇒ مثلِ پیش. قرنطینه: Q31.TK33_XPROB. */
    var K33 = Object.keys(ST26).filter(function (key) { return R.mid && ((ST26[key] && ST26[key].items) || []).some(function (it) { return it && it.mid === R.mid; }); });
    Object.keys(ST26).forEach(function (key) { if (K33.length && K33.indexOf(key) < 0 && !(A.Q31 || {}).TK33_XPROB) return; ((ST26[key] && ST26[key].items) || []).forEach(function (it) { if (!it || !LB26[it.k] || !txt(it.t) || (R.mid && it.mid === R.mid) || chain32(it, srcT)) return; if (numD && !sameDatum26(it.t, D, oc0, CX26)) return; mk("st:" + key + ":" + it.k + ":" + it.n, LB26[it.k], it.t, false); }); });
    ((se.coach || {}).guesses || []).forEach(function (g) { if (!g || !txt(g.text) || g.res === "refuted" || g.withdrawn || (R.mid && (g.src === R.mid || (g.src20 && g.src20.msg === R.mid)))) return; mk("cg:" + g.id, "حدسِ «" + clip(g.text, 40) + "»", g.text, true); });
    return out;
  }
  /* دورِ ۲۲ (P3، D s38): پرسشِ «این‌جا هم عوض شود؟» با متنِ کاملِ تازه برای رکوردی که جایگزینیِ درجا خرابش می‌کرد (مربی) */
  A.liveAskCopy = function (sid, pid, c, ctx) { var se = S.get(sid); if (!se || !c || !c.path) return []; var out = askCopies(se, [Object.assign({ pid: pid, field: c.path, named: true, d: null }, c)], ctx || {}); S.put(se); return out; };
  /* دورِ ۲۳ (Q4، بانکِ R23 #83 «تقسیم بر ۰٫۱۶» ِ تایپ‌شده ‖ گفت‌وگو «تقسیم بر ۰٫۲»): طرحی که در گفت‌وگو با عددِ دیگری برای همان گام گفت، نسخهٔ تایپ‌شدهٔ او را بی‌صدا
     عوض نمی‌کند (سهمِ story) و «این‌جا هم عوض شود؟» پرسیده می‌شود — فقط وقتی همان عدد با همسایهٔ مشترک (همان گام) عوض شده است */
  function storyNum(typed, chat) { var TX = occX(typed), CX = occX(chat), reps = [];
    TX.forEach(function (t) { if (CX.some(function (c) { return veq(c.v, t.v); })) return; var c = CX.filter(function (c0) { return !TX.some(function (t0) { return veq(t0.v, c0.v); }) && !!t.u === !!c0.u && (!t.u || ufam(t.u) === ufam(c0.u)) && uniq(t.w).some(function (w) { return c0.w.indexOf(w) >= 0; }); })[0];
      if (c) reps.push({ s: t.s, e: t.e, r: String(chat).slice(c.s, c.e) }); });
    if (!reps.length) return null; reps.sort(function (a, b) { return b.s - a.s; }); var out = String(typed); reps.forEach(function (r) { out = out.slice(0, r.s) + r.r + out.slice(r.e); }); return nz(out) !== nz(typed) ? out : null; }
  A.liveStoryNum = storyNum;
  /* دورِ ۲۷ (R2، B27·D6 و بانکِ R27 #68): بازحسابِ خودش با مقدارِ درست نشانِ «کهنه» ِ گامِ دفتر را برمی‌دارد — وقتی هر عددِ پیشنهادیِ آن گام را خودش پس از اصلاح نوشت
     (بازحساب با مقدارِ پیشین نشان را نگه می‌دارد؛ گامی که عددِ پیشنهادی ندارد فقط با اصلاحِ خودِ گام). نشانِ برداشته در تاریخچهٔ گام می‌ماند (staleHist). */
  /* دورِ ۲۷ب (leftovers؛ C68): پذیرفتنِ پیشنهادِ صفحه خودش اصلاح است. «آره، همون ۴٫۲ درسته» (واژهٔ پذیرش + عددِ پیشنهادیِ دقیقاً یک گامِ کهنه، بی حسابِ تازهٔ خودش):
     متنِ آن گام با جفت‌های همان اصلاح (دادهٔ اصلاح‌شده و عددهای پیشنهادی) تازه می‌شود — فقط اگر حسابِ صفحه (a46) متنِ تازه را درست بخواند (هرگز جایگزینیِ متن در معادله‌ای که
     دیگر برقرار نیست) — با تاریخچه (fixed.was)؛ وابسته‌های همان گام (dep ِ دفتر، زنجیره‌ای) که هنوز نشان ندارند پیشنهادِ C47 ِ خودشان را از مقدارِ پذیرفته می‌گیرند؛ و یک سطر
     می‌گوید چه عوض شد و چه هنوز کهنه است — هیچ چیز بی‌صدا عوض نمی‌شود. دو گامِ هم‌پیشنهاد ⇒ هیچ (پرسشِ مربی)، نه حدس. */
  var ACC27 = /(?:^|[\s،,.!])(?:آره|اره|آری|بله|بلی|درسته|درست\s*است|درست\s*میگی|قبول(?:ه)?|همینه|موافقم|باشه)(?![آ-ی])/, ACCNO27 = /(?:^|[\s،,.!])(?:نه|نخیر|نیست|غلطه|اشتباهه)(?![آ-ی])/;
  /* پیامِ پذیرش: واژهٔ پذیرش، بی نفی، بی حسابِ تازهٔ خودش */
  function acc28(t) { t = String(t || ""); if (!ACC27.test(nz(t)) || ACCNO27.test(nz(t))) return false; try { if (A.STORY && A.STORY.arithChk && A.STORY.arithChk(t).length) return false; } catch (e) { } return numOccs(t).length > 0; }
  function accept27(s) {
    var UU = umsgs(s), u = UU[UU.length - 1]; if (!u) return false; var t = String(u.text || ""), at = String(u.at || "");
    if (!ACC27.test(nz(t)) || ACCNO27.test(nz(t))) return false;
    try { if (A.STORY && A.STORY.arithChk && A.STORY.arithChk(t).length) return false; } catch (e) { }   // حسابِ تازهٔ خودش ⇒ راهِ بازحساب (redoClear27 / ادغامِ دفتر)
    var said = numOccs(t).map(function (o) { return o.v; }); if (!said.length) return false;
    var books = [], hits = [];
    try { (A.liveAll ? A.liveAll() : []).forEach(function (r) { if (r.sess !== s.id && s.lprob !== r.p.id) return; var pg = pgOf(r.p.id), L = live(solOf(pg)); if (L.prior && L.prior.steps) books.push({ P: L.prior, pg: pg }); }); } catch (e) { }
    var T0 = (s.coach && s.coach.story) || {}; Object.keys(T0).forEach(function (k) { if (T0[k] && T0[k].prior && T0[k].prior.steps) books.push({ P: T0[k].prior }); });
    books.forEach(function (b) { b.P.steps.forEach(function (x) { var st = x.stale; if (!st || !Array.isArray(st.nums) || !st.nums.length || String(st.at || "") >= at || st.nums.some(function (q) { return q.re == null; })) return;
      if (st.nums.some(function (q) { return said.some(function (v) { return veq(v, q.re) && !veq(v, q.v); }); })) hits.push({ b: b, x: x }); }); });
    /* دورِ ۲۸ (R2، C87؛ A28-16 pwA2 «آره، همون ۲۰ درسته» ⇒ هیچ: ۲۴ ⇒ ۲۰ هم در گامِ ۱ (حاصل) و هم در گامِ ۲ (عملوند) پیشنهاد بود ⇒ دو «hit» ⇒ رد، و redoClear27 نشان را بی‌صدا برداشت):
       همان کمیت (همان جفتِ v ⇒ re) در چند گام یک پیشنهاد است — خانه‌اش گامی است که آن عدد حاصلِ خودش است (آخرین عددِ متنش)؛ کمیت‌های متفاوت ⇒ «کدام؟» */
    if (hits.length > 1) { var pairOf = function (h) { return h.x.stale.nums.filter(function (q) { return said.some(function (v) { return veq(v, q.re) && !veq(v, q.v); }); }).map(function (q) { return q.v + ">" + q.re; }).sort().join("|"); };
      var P0 = pairOf(hits[0]); if (hits.every(function (h) { return pairOf(h) === P0; })) { var lastOf = function (h) { var O = numOccs(String(h.x.fixed ? h.x.fixed.t : h.x.quote || "")).filter(function (o) { return !o.word; }); return O.length ? O[O.length - 1].v : null; };
        var home = hits.filter(function (h) { var lv = lastOf(h); return lv != null && h.x.stale.nums.some(function (q) { return veq(q.v, lv) && said.some(function (v) { return veq(v, q.re); }); }); });
        if (home.length >= 1) { var seenN = {}; home = home.filter(function (h) { var k = h.x.n + ":" + nz(h.x.fixed ? h.x.fixed.t : h.x.quote); if (seenN[k]) return false; seenN[k] = 1; return true; }); }
        if (home.length === 1) hits = home; } }
    /* C87/C111 (بانکِ R28 #56): عددی که پذیرفت پیشنهادِ کهنه‌ای است که اصلاحِ بعدی جایش را گرفت ⇒ پایهٔ کهنه و مقدارِ جاری‌اش نام برده می‌شود، و پیشنهادِ تازهٔ دقیق — چیزی بازنویسی نمی‌شود */
    if (!hits.length) { var sup28 = null; books.forEach(function (b) { b.P.steps.forEach(function (x) { if (sup28 || !x.stale || !Array.isArray(x.stale.nums)) return; (x.staleHist || []).forEach(function (h) { if (sup28 || !/superseded/.test(String(h.how || "")) || String(h.done || "") >= at) return;
        if ((h.nums || []).some(function (q) { return q.re != null && said.some(function (v) { return veq(v, q.re) && !veq(v, q.v); }); })) sup28 = { x: x, h: h }; }); }); });
      if (sup28) { var cx = sup28.x, nowN = cx.stale.nums.filter(function (q) { return q.re != null; }).map(function (q) { return fmtNum(q.v, { fa: true }) + " ⇒ " + fmtNum(q.re, { fa: true }); });
        s.msgs.push({ role: "sys", at: nowISO(), text: "این پیشنهادِ گامِ " + fa(cx.n) + " روی «" + clip(cx.stale.frag, 30) + "» ِ کهنه ساخته شده بود — الان «" + clip(cx.stale.fix, 30) + "» است؛ صفحه گام را بازنویسی نکرد" + (nowN.length ? ". پیشنهادِ دقیقِ جاری: " + nowN.join("، ") : "") + "." }); return true; } }
    if (hits.length > 1) { s.msgs.push({ role: "sys", at: nowISO(), text: "؟ کدام پیشنهاد را پذیرفتی؟ این عدد در چند گام پیشنهاد شده بود: " + hits.map(function (h) { return "گامِ " + fa(h.x.n); }).join("، ") + " — شمارهٔ گام را بگو." }); return true; }
    if (hits.length !== 1) return false;
    var hh = hits[0], x = hh.x, st = x.stale, cur = x.fixed ? x.fixed.t : x.quote, nt = String(cur || ""), reps = [];
    /* C87: پایهٔ پیشنهاد هنوز جاری است؟ — اگر دادهٔ اصلاح‌شده‌ای که پیشنهاد بر آن بنا شد بعداً دوباره اصلاح شد، گام بازنویسی نمی‌شود و صفحه پایهٔ کهنه را نام می‌برد */
    var later28 = []; hh.b.P.steps.forEach(function (y) { [y.stale].concat(y.staleHist || []).forEach(function (z) { if (z && z.at && String(z.at) > String(st.at || "") && String(z.at) < at && txt(z.frag) && txt(z.fix)) later28.push(z); }); });
    var fixV28 = numOccs(String(st.fix || "")).map(function (o) { return o.v; }), stale28 = later28.filter(function (z) { return numOccs(String(z.frag)).some(function (o) { return fixV28.some(function (v) { return veq(v, o.v); }); }); })[0];
    if (stale28) { s.msgs.push({ role: "sys", at: nowISO(), text: "پیشنهادِ گامِ " + fa(x.n) + " بر «" + clip(st.fix, 30) + "» بنا بود که بعداً «" + clip(stale28.fix, 30) + "» شد — صفحه آن گام را بازنویسی نکرد؛ با «" + clip(stale28.fix, 30) + "» دوباره حساب شود." }); return true; }
    /* دورِ ۳۲ (corr32، C32-12 C s23 p20 «آره، همون ۳٫۷۵» ⇒ «۳۰ ÷ ۸ = ۳٫۷۵» پذیرفته شد، با این‌که همان نوبتِ پیش «۸ ⇒ ۱۰» اصلاح شده بود): پایهٔ پیشنهاد فقط دادهٔ همان
       اصلاح نیست — هر عملوندِ دیگرِ همین گام که اصلاحِ پذیرفته‌شده‌ای (C.retracts، ok) پس از ساختنِ پیشنهاد مقدارِ پیشینش را عوض کرد، پیشنهاد را کهنه می‌کند. وارسی = رکوردِ اصلاح‌ها
       (زمان + مقدارِ پیشین/تازه) و عددهای متنِ همین گام؛ همان سطرِ C87، بی بازنویسی. */
    var ownV32 = numOccs(String(st.frag || "")).map(function (o) { return o.v; }), stepV32 = numOccs(nt).filter(function (o) { return !o.word; }).map(function (o) { return o.v; });
    var later32 = ((s.coach && s.coach.retracts) || []).filter(function (r) { if (!r || !r.ok || !r.at || String(r.at) <= String(st.at || "") || String(r.at) >= at || !txt(r.frag) || !txt(r.fix)) return false;
      var ov = numOccs(String(r.frag)).map(function (o) { return o.v; }), nv = numOccs(String(r.fix)).map(function (o) { return o.v; }); r._o32 = ov.filter(function (v) { return !nv.some(function (w) { return veq(v, w); }); });
      if (r._o32.some(function (v) { return ownV32.some(function (w) { return veq(v, w); }); })) return false;   /* همان اصلاحی که این پیشنهاد را ساخت (بانکِ R27b c68: «۲٫۴ متر در ۱٫۵ متر» ⇒ «۲٫۸») */
      return r._o32.length && r._o32.some(function (v) { return stepV32.some(function (w) { return veq(v, w); }) && !ownV32.some(function (w) { return veq(v, w); }); }); })[0];
    if (later32) { var lf32 = clip(String(later32.fix), 30), lo32 = fmtNum(later32._o32[0], { fa: true }); delete later32._o32;
      s.msgs.push({ role: "sys", at: nowISO(), text: "پیشنهادِ گامِ " + fa(x.n) + " بر «" + lo32 + "» بنا بود که بعداً «" + lf32 + "» شد — صفحه آن گام را بازنویسی نکرد؛ با «" + lf32 + "» دوباره حساب شود." }); return true; }
    ((s.coach && s.coach.retracts) || []).forEach(function (r) { if (r) delete r._o32; });
    var D0 = numOccs(String(st.frag || "")), D1 = numOccs(String(st.fix || "")); if (D0.length === 1 && D1.length === 1 && !veq(D0[0].v, D1[0].v)) reps.push({ v: D0[0].v, re: D1[0].v });
    st.nums.forEach(function (q) { reps.push({ v: q.v, re: q.re }); });
    /* دورِ ۲۸ (R2، C87؛ بانکِ R28 #55 «آره، همون ۷ درسته» برای «۵۴ ÷ ۹ = ۶»): عملوندی که حاصلِ گامِ وابسته‌اش است و آن گام هم با همین اصلاح کهنه است (۵۴ ⇒ ۶۳) با مقدارِ پیشنهادیِ همان گام
       نوشته می‌شود — «۶۳ ÷ ۹ = ۷»، نه «۵۴ ÷ ۹ = ۷» ِ دروغ */
    (x.dep || []).forEach(function (dn) { var y = hh.b.P.steps.filter(function (z) { return z.n === dn; })[0], ys = y && (y.stale || y.stale25);
      /* پیش‌نیازی که خودش همین تازگی پذیرفته/بازنویسی شد (بانکِ R28 #70 «آره، ۱۰٫۸ هم درسته» پس از «۵٫۴»): حاصلِ پیشینش ⇒ حاصلِ تازه‌اش */
      if (!ys && y && y.fixed && txt(y.fixed.was)) { var lo = function (t) { var O = numOccs(String(t || "")).filter(function (o) { return !o.word; }); return O.length ? O[O.length - 1].v : null; }, ov = lo(y.fixed.was), nv0 = lo(y.fixed.t);
        if (ov != null && nv0 != null && !veq(ov, nv0) && !reps.some(function (r) { return veq(r.v, ov); }) && numOccs(nt).some(function (o) { return veq(o.v, ov); })) reps.push({ v: ov, re: nv0 }); return; }
      if (!ys || !Array.isArray(ys.nums)) return;
      ys.nums.forEach(function (q) { if (q.re != null && !reps.some(function (r) { return veq(r.v, q.v); }) && numOccs(nt).some(function (o) { return veq(o.v, q.v); })) reps.push({ v: q.v, re: q.re }); }); });
    var occ = numOccs(nt).filter(function (o) { return !o.word; }), edits = [];
    occ.forEach(function (o) { var r0 = reps.filter(function (r) { return veq(r.v, o.v); })[0]; if (r0) edits.push({ s: o.s, e: o.e, t: fmtNum(r0.re, { fa: o.fa, sep: o.sep }) }); });
    if (!edits.length) return false; edits.sort(function (a, b) { return b.s - a.s; }); edits.forEach(function (e) { nt = nt.slice(0, e.s) + e.t + nt.slice(e.e); });
    var ck = []; try { ck = A.STORY && A.STORY.arithChk ? A.STORY.arithChk(nt) : []; } catch (e) { ck = []; }
    if (ck.some(function (c) { return c.ok === false; })) { s.msgs.push({ role: "sys", at: nowISO(), text: "پیشنهادِ گامِ " + fa(x.n) + " را پذیرفتی، ولی متنِ تازهٔ گام («" + clip(nt, 80) + "») با حسابِ صفحه نمی‌خواند — گام همان ماند و هنوز کهنه است؛ خودت دوباره حسابش کن." }); return true; }   // متنِ تازه با حسابِ صفحه نمی‌خواند ⇒ نشان می‌ماند (C8) — دورِ ۲۸ (C87): نه بی‌صدا
    var was = String(cur || ""); x.fixed = { t: clip(nt, 300), was: clip(was, 300), at: at, by: "her", kind: "accept" };
    (x.staleHist = x.staleHist || []).push(Object.assign({ done: nowISO(), how: "accepted proposal" }, st)); delete x.stale; x.her = "ok"; x.herAt = at;
    /* وابسته‌ها — پیشنهادِ C47 ِ خودشان از مقدارِ پذیرفته (همان موتور، A.livePriorStale)؛ نشانِ موجود دست نمی‌خورد */
    var steps = hh.b.P.steps, depOn = {}; depOn[x.n] = 1; for (var g = true; g;) { g = false; steps.forEach(function (y) { if (!depOn[y.n] && (y.dep || []).some(function (d) { return depOn[d]; })) { depOn[y.n] = 1; g = true; } }); }
    var still = [], newM = [];
    var main = reps[reps.length - 1], EN = null; try { EN = A.livePriorStale({ old: fmtNum(main.v, { fa: true }), fix: fmtNum(main.re, { fa: true }), steps: steps.map(function (y) { return { n: y.n, t: y.fixed ? y.fixed.t : y.quote, dep: y.dep || [] }; }), cur: t }); } catch (e) { EN = null; }
    steps.forEach(function (y) { if (y === x || !depOn[y.n]) return; if (y.stale) { still.push(y); return; } if (y.fixed && y.fixed.at >= at) return;
      y.stale = { frag: fmtNum(main.v, { fa: true }), fix: fmtNum(main.re, { fa: true }), at: at, nums: (EN && EN[y.n]) || [], by: "accept" }; y.her = ""; newM.push(y); still.push(y); });
    var pn = function (y) { return "گامِ " + fa(y.n) + ((y.stale.nums || []).length ? " (" + y.stale.nums.map(function (q) { return q.re == null ? fmtNum(q.v, { fa: true }) + " ⇒ ؟" : fmtNum(q.v, { fa: true }) + " ⇒ " + fmtNum(q.re, { fa: true }); }).join("، ") + ")" : " (بی عدد — دوباره حساب شود)"); };
    s.msgs.push({ role: "sys", at: nowISO(), text: "✓ پیشنهادِ صفحه را پذیرفتی — گامِ " + fa(x.n) + ": «" + clip(nt, 90) + "» (اصلاح شد ⇐ «" + clip(was, 90) + "»)" + (still.length ? "؛ وابسته به آن، هنوز کهنه: " + still.map(pn).join("، ") : "") });
    /* دورِ ۲۸ (C87): همان گام در دفترِ زندهٔ همان مسئله (نشانِ stale25 ِ staleMark) هم با همان متن و تاریخچه تازه می‌شود — دو دفتر یک داستان */
    try { (A.liveAll ? A.liveAll() : []).forEach(function (r) { if (r.sess !== s.id && s.lprob !== r.p.id) return; var pg = pgOf(r.p.id), L = live(solOf(pg)); if (!L.prior || !L.prior.steps || L.prior === hh.b.P) return;
        L.prior.steps.forEach(function (y) { if (y.n !== x.n || nz(y.fixed ? y.fixed.t : y.quote) !== nz(was)) return; y.fixed = { t: x.fixed.t, was: clip(was, 300), at: at, by: "her", kind: "accept" }; if (y.stale25) { (y.staleHist = y.staleHist || []).push(Object.assign({ done: nowISO(), how: "accepted proposal" }, y.stale25)); delete y.stale25; } if (y.stale) delete y.stale; y.her = "ok"; y.herAt = at; S.put(pg); }); }); } catch (e) { console.warn(e); }
    if (hh.b.pg) S.put(hh.b.pg); return true;
  }
  A.liveAccept27 = accept27;
  /* دورِ ۲۸ (R2، C87؛ A28-16 s04 «آره، همون ۲٫۲ درسته» ⇒ هیچ سطری، «۲٫۷۵» کهنه ماند — C68 فقط برای دفترِ کارِ پیشین ساخته شده بود؛ C pwC1 p31 همان): پذیرفتنِ پیشنهادی که صفحه
     در «🕰 کهنه پس از اصلاح» (مسئلهٔ زنده: L.stale24) یا در سطرِ اصلاحِ گفت‌وگو (سشن: s.stale26) نشان داد هم اصلاح است. نوشتهٔ خودش بازنویسی نمی‌شود (پیام‌ها نقلِ اویند)؛
     همان پیشنهاد «پذیرفته» می‌شود (با زمان و پیام — تاریخچه)، از فهرستِ کهنه بیرون می‌رود، و یک سطر می‌گوید چه پذیرفته شد و وابسته‌هایش (پیشنهادهای دقیقِ همان اصلاح) هنوز کهنه‌اند.
     پایهٔ پیشنهاد باید جاری باشد: اگر دادهٔ اصلاح‌شده پس از آن دوباره اصلاح شد، صفحه پایهٔ کهنه را نام می‌برد. دو کمیتِ متفاوت با همان عدد ⇒ «کدام؟». */
  /* دورِ ۳۶ (take36، A35-7): پرسشِ «کدام پیشنهاد؟» ِ خودِ صفحه در نوبتِ پیش باز است (هیچ پیامِ دیگری از او پس از آن نیامده) ⇒ پاسخِ همین پیام با عددهای گزینه‌ها خوانده می‌شود */
  function accAsk36(s, u) { var A36 = s && s.acc36; if (!A36 || !u || String(u.at || "") <= String(A36.at || "")) return null; var UU = umsgs(s), i = UU.indexOf(u); if (i < 1 || String(UU[i - 1].at || "") > String(A36.at || "")) return null; return A36; }
  function accept28(s) {
    var UU = umsgs(s), u = UU[UU.length - 1]; if (!u) return false; var Q36 = A.Q31 || {}, ask36 = Q36.TK36_ACC ? null : accAsk36(s, u); if (!ask36 && !acc28(u.text)) return false; var at = String(u.at || ""), said = numOccs(u.text).map(function (o) { return o.v; }).concat(occs24(u.text).filter(function (o) { return o.cmp30; }).map(function (o) { return o.v; }));   // دورِ ۳۰ (B30·D9): «۸ میلیون و ۶۴۰» یک مبلغ است (۸٫۶۴ میلیون)
    /* دورِ ۳۶ (take36، B35·D1 B nB2 p11 «آره، همون ۶ میلیون و ۶۰۰ درسته» ⇒ «کدام؟» بر «۴۵۰ هزار ⇒ ۶۰۰ هزار»، «۵ میلیون و ۷۰۰ ⇒ ۶ میلیون»، «۶ میلیون و ۱۵۰ ⇒ ۶ میلیون و ۶۰۰»): عددهای درونِ یک مبلغِ
       مرکب («۶» و «۶۰۰» ِ «۶ میلیون و ۶۰۰») عددِ جدای او نیستند — فقط همان مبلغ. خواندنِ عدد است، نه معنا. قرنطینه: Q31.TK36_ACC */
    if (!Q36.TK36_ACC) { var CM36 = occs24(u.text).filter(function (o) { return o.cmp30; }); if (CM36.length) said = numOccs(u.text).filter(function (o) { return !CM36.some(function (c) { return o.s >= c.s && o.e <= c.e; }); }).map(function (o) { return o.v; }).concat(CM36.map(function (o) { return o.v; })); }
    var ents = [];
    try { (A.liveAll ? A.liveAll() : []).forEach(function (r) { if (r.sess !== s.id && s.lprob !== r.p.id) return; var pg = pgOf(r.p.id), L = live(solOf(pg)); (L.stale24 || []).forEach(function (e) { ents.push({ e: e, pg: pg }); }); }); } catch (e0) { }
    (s.stale26 || []).forEach(function (e) { ents.push({ e: e, pg: null }); });
    var hits = []; ents.forEach(function (E) { if (!E.e || String(E.e.at || "") >= at) return; (E.e.items || []).forEach(function (it) { if (!it || it.acc || it.re == null) return; if (said.some(function (v) { return veq(v, it.re) && !veq(v, it.v); })) hits.push({ E: E, it: it }); }); });
    /* دورِ ۲۹ (C87/C111؛ C29-11 pwC1 «آره، همون ۱۲۰ درسته» پس از «۲٫۵ ⇒ ۳ هکتار»): پیشنهادی که اصلاحِ بعدیِ همان داده کنارش گذاشت (تاریخچه) — صفحه پایهٔ کهنه و پیشنهادِ جاری را نام می‌برد، بازنویسی نمی‌کند */
    if (!hits.length) { var H29 = [];
      try { (A.liveAll ? A.liveAll() : []).forEach(function (r) { if (r.sess !== s.id && s.lprob !== r.p.id) return; var L = live(solOf(pgOf(r.p.id))); (L.stale24h || []).forEach(function (h) { (h.items || (h.item ? [h.item] : [])).forEach(function (it) { H29.push({ from: h.from, it: it, c29: h.c29 || "" }); }); }); }); } catch (e29) { }
      (s.stale26h || []).forEach(function (h) { (h.items || (h.item ? [h.item] : [])).forEach(function (it) { H29.push({ from: h.from, it: it, c29: h.c29 || "" }); }); });
      var hh = H29.filter(function (h) { return h.it && h.it.re != null && said.some(function (v) { return veq(v, h.it.re) && !veq(v, h.it.v); }); }).pop(); if (!hh) return false;
      var cur29 = null; ents.forEach(function (E) { (E.e.items || []).forEach(function (it) { if (it && !it.acc && it.k === hh.it.k && veq(it.v, hh.it.v)) cur29 = { it: it, e: E.e }; }); });
      /* دورِ ۳۱ (propagate، C87/C111؛ A s04 p27 «همون ۲ درسته»: «روی «۱۲ میلیارد» ِ کهنه» — ۱۲ میلیارد جاری است؛ پایهٔ کهنه ۶ وارث بود): پایهٔ کهنه مقدارِ پیشینِ همان داده‌ای است که
         اصلاحِ جانشین عوضش کرد (حلقهٔ ثبتِ همان نشانِ جاری)، نه مقدارِ تازهٔ نشانِ کنارگذاشته */
      /* همان داده (نشانِ جاری و نشانِ کنارگذاشته از یک دادهٔ نخست: «۴ نفر») ⇒ رفتارِ پیشین (مقدارِ تازهٔ نشانِ کنارگذاشته: A s04 p24 «روی «۴» ِ کهنه — الان «۶ نفر»») */
      var base31 = null; try { var RR31 = s.corr29 || [], root31 = function (id) { var y = RR31.filter(function (z) { return z.id === id; })[0], g = 0; while (y && y.prev && g++ < 30) { var p0 = RR31.filter(function (z) { return z.id === y.prev; })[0]; if (!p0) break; y = p0; } return y ? y.id : ""; };
        var e31 = cur29 && cur29.e.c29 && hh.c29 && root31(hh.c29) && root31(hh.c29) !== root31(cur29.e.c29) ? RR31.filter(function (z) { return z.id === cur29.e.c29; })[0] : null; if (e31 && txt(e31.o)) base31 = e31.o; } catch (e31b) { base31 = null; }   // دادهٔ دیگر فقط با ریشهٔ زنجیرهٔ ثبت (نه با متن)
      s.msgs.push({ role: "sys", at: nowISO(), text: "این پیشنهاد («" + fmtV30(hh.it) + " ⇒ " + fmtRe25(hh.it) + "») روی «" + clip(base31 || (hh.from && hh.from.n) || "", 30) + "» ِ کهنه ساخته شده بود" + (cur29 ? " — الان «" + clip(cur29.e.from.n, 30) + "» است؛ پیشنهادِ دقیقِ جاری: " + fmtV30(cur29.it) + " ⇒ " + (cur29.it.re == null ? "دوباره حساب شود" : fmtRe25(cur29.it)) : "") + "؛ صفحه چیزی را بازنویسی نکرد." }); S.put(s); return true; }
    var pk = function (it) { return fmtV30(it) + " ⇒ " + fmtRe25(it); }, keys = hits.map(function (h) { return pk(h.it); }).filter(function (k, i, X) { return X.indexOf(k) === i; });
    /* دورِ ۳۶ (take36، A35-7 A s01 p72 «آره، همون ۲۳٫۱۸ درسته؛ سهمش هم حدودِ ۰٫۳۹» ⇒ «کدام؟» بر پنج پیشنهادِ یک اصلاح، «هر دو» برای پنج، و «همه‌شون؛ ۲۳٫۱۸ و ۰٫۳۹» بی‌پاسخ): «کدام؟» از
       منشأ پرسیده می‌شود، نه از رقم — پیشنهادهایی که از یک اصلاح‌اند (همان سطرِ «⟳ کهنه»: همان ثبتِ اصلاح c29، یا همان پیامِ اصلاح و همان جفت) یک فهرستِ پیشنهادند و عددهایی که او
       نام برد همان‌ها را می‌پذیرد؛ رکورد و مقدارِ یکسان («۲۱٫۹۶ میلیون ⇒ ۲۳٫۱۸ میلیون» و «۲۱٫۹۶ ⇒ ۲۳٫۱۸» ِ همان صورت) یک پیشنهاد است. منشأهای گوناگون ⇒ همان «کدام؟» با شمارِ درست، و پاسخِ او به
       همان پرسش با عددهای گزینه‌ها خوانده می‌شود. قرنطینه: Q31.TK36_ACC */
    if (!Q36.TK36_ACC) { var org36 = function (E) { var e = E.e || {}; return e.c29 ? "c:" + e.c29 : "m:" + String(e.src || "") + "|" + nz(e.from && e.from.o) + ">" + nz(e.from && e.from.n); };
      var seen36 = {}; hits = hits.filter(function (h) { var k = org36(h.E) + "|" + String(h.it.k || "") + "|" + h.it.v + ">" + h.it.re; if (seen36[k]) { seen36[k].dup.push(h); return false; } seen36[k] = { h: h, dup: [] }; return true; });
      var dups36 = []; Object.keys(seen36).forEach(function (k) { dups36 = dups36.concat(seen36[k].dup); });
      if (ask36) { var pick36 = hits.filter(function (h) { return ask36.keys.indexOf(pk(h.it)) >= 0; }); if (pick36.length) hits = pick36; }
      keys = hits.map(function (h) { return pk(h.it); }).filter(function (k, i, X) { return X.indexOf(k) === i; });
      var orgs36 = hits.map(function (h) { return org36(h.E); }).filter(function (k, i, X) { return X.indexOf(k) === i; });
      if (orgs36.length > 1 && !ask36) { s.acc36 = { at: nowISO(), mid: msgId(u), keys: keys.slice(0, 8) }; s.msgs.push({ role: "sys", at: nowISO(), text: "؟ کدام پیشنهاد را پذیرفتی؟ «" + keys.join("»، «") + "» — " + (keys.length === 2 ? "هر دو" : "هر " + fa(keys.length) + " تا") + " همین عدد را دارند و از اصلاح‌های جدا آمده‌اند." }); return true; }
      if (s.acc36) delete s.acc36; hits = hits.concat(dups36); }
    else if (keys.length > 1) { s.msgs.push({ role: "sys", at: nowISO(), text: "؟ کدام پیشنهاد را پذیرفتی؟ «" + keys.join("»، «") + "» — هر دو همین عدد را دارند." }); return true; }
    if (!hits.length) return false;
    var E0 = hits.map(function (h) { return h.E; }).sort(function (a, b) { return String(b.e.at).localeCompare(String(a.e.at)); })[0], hits0 = hits.filter(function (h) { return h.E === E0; });
    var nOf = function (t) { return numOccs(String(t || "")).map(function (o) { return o.v; }); }, nB = nOf(E0.e.from && E0.e.from.n);
    /* دورِ ۲۹ (C143/C142؛ C29-10 pwC1 «آره، همون ۶۰ میلیون درسته» رد شد چون «۵» ِ قیمت با «۵ میلی‌متر» یکی گرفته شد): «بعداً اصلاح شد» فقط وقتی اصلاحِ بعدی همان داده است —
       زنجیرهٔ ثبتِ اصلاح‌ها (prev)؛ بی ثبت، همان هم‌رقمی با یکای سازگار */
    var R29 = s.corr29 || [], chainOf = function (id) { var o = [], x = R29.filter(function (z) { return z.id === id; })[0], g = 0; while (x && g++ < 30) { o.push(x.id); x = x.prev ? R29.filter(function (z) { return z.id === x.prev; })[0] : null; } return o; };
    var uOf = function (t) { var O = numOccs(String(t || "")); return O.length ? O[0].u || "" : ""; };
    var later = ents.filter(function (F) { if (F.e === E0.e || !(String(F.e.at || "") > String(E0.e.at || "")) || !(String(F.e.at || "") < at)) return false;
      if (F.e.c29 && E0.e.c29) return chainOf(F.e.c29).indexOf(E0.e.c29) > 0;
      var u1 = uOf(E0.e.from && E0.e.from.n), u2 = uOf(F.e.from && F.e.from.o); if (u1 && u2 && ufam(u1) !== ufam(u2)) return false;
      return nOf(F.e.from && F.e.from.o).some(function (v) { return nB.some(function (w) { return veq(v, w); }); }); })[0];
    if (later) { s.msgs.push({ role: "sys", at: nowISO(), text: "پیشنهادِ «" + keys[0] + "» بر «" + clip(E0.e.from.n, 30) + "» بنا بود که بعداً «" + clip(later.e.from.n, 30) + "» شد — صفحه آن را نپذیرفت؛ با «" + clip(later.e.from.n, 30) + "» دوباره حساب شود." }); return true; }
    var mid = msgId(u); hits.forEach(function (h) { h.it.acc = { at: at, mid: mid, base: E0.e.from ? E0.e.from.n : "" }; });
    ents.forEach(function (E) { if (E.pg && hits.some(function (h) { return h.E === E; })) S.put(E.pg); });
    var still = []; (E0.e.items || []).forEach(function (it) { if (it.acc) return; var k = it.re == null ? fmtV30(it) + " ⇒ ؟" : pk(it); if (still.indexOf(k) < 0) still.push(k); });
    s.msgs.push({ role: "sys", at: nowISO(), text: "✓ پیشنهادِ صفحه را پذیرفتی — «" + (Q36.TK36_ACC ? keys[0] : keys.join("»، «")) + "» (با «" + clip(E0.e.from.n, 30) + "» به‌جای «" + clip(E0.e.from.o, 30) + "»)؛ نوشتهٔ خودت همان می‌ماند و این مقدار پذیرفته ثبت شد" + (still.length ? "؛ وابسته به همان اصلاح، هنوز کهنه: " + still.join("، ") : "") + "." });
    return true;
  }
  A.liveAccept28 = accept28;
  function redoClear27(s) { var nU = umsgs(s), dirty = false, books = [];
    try { if (accept27(s)) dirty = true; else if (accept28(s)) dirty = true; } catch (e) { console.warn(e); }
    try { (A.liveAll ? A.liveAll() : []).forEach(function (r) { if (r.sess !== s.id && s.lprob !== r.p.id) return; var pg = pgOf(r.p.id), L = live(solOf(pg)); if (L.prior && L.prior.steps) books.push({ P: L.prior, pg: pg }); }); } catch (e) { }
    var T = (s.coach && s.coach.story) || {}; Object.keys(T).forEach(function (k) { if (T[k] && T[k].prior && T[k].prior.steps) books.push({ P: T[k].prior }); });
    books.forEach(function (b) { b.P.steps.forEach(function (x) { var st = x.stale; if (!st || !Array.isArray(st.nums) || !st.nums.length || st.nums.some(function (q) { return q.re == null; })) return;
      var later = []; nU.forEach(function (u) { if (String(u.at || "") > String(st.at || "") && !ACCNO27.test(nz(u.text)) && !acc28(u.text)) later = later.concat(numOccs(u.text).map(function (o) { return o.v; })); });   // دورِ ۲۸ (C87): «آره، همون ۲۰ درسته» پذیرفتن است (accept27)، نه بازحسابِ بی‌صدا   // دورِ ۲۷ب (C68): «نه، ۴٫۲ نیست» بازحساب نیست
      if (!st.nums.every(function (q) { return later.some(function (v) { return veq(v, q.re); }); })) return;
      (x.staleHist = x.staleHist || []).push(Object.assign({ done: nowISO(), how: "her redo" }, st)); delete x.stale; if (x.stale25) { x.staleHist.push(Object.assign({ done: nowISO(), how: "her redo" }, x.stale25)); delete x.stale25; } dirty = true; if (b.pg) b.pg._d27 = true; }); });
    /* دورِ ۲۸ (R2، C87/C68): دفترِ زنده دو نشان دارد (stale ِ a45 و stale25 ِ staleMark) — گامی که پس از نشان متنِ تازه گرفت (اصلاحِ خودش، پذیرفتن) نشانِ stale25 ِ کهنه‌تر را با خود نمی‌برد */
    books.forEach(function (b) { if (!b.pg) return; var d28 = false; b.P.steps.forEach(function (x) { if (x.stale25 && x.fixed && String(x.fixed.at || "") >= String(x.stale25.at || "") && !x.stale) { (x.staleHist = x.staleHist || []).push(Object.assign({ done: nowISO(), how: "step rewritten" }, x.stale25)); delete x.stale25; d28 = true; } }); if (d28) { b.pg._d27 = true; dirty = true; } });
    books.forEach(function (b) { if (b.pg && b.pg._d27) { delete b.pg._d27; S.put(b.pg); } });
    return dirty; }
  A.liveRedoClear27 = redoClear27;
  setTimeout(function () { if (!A.ASSIST || !A.ASSIST.afterTurnHooks) return; A.ASSIST.afterTurnHooks.push(function (s) { try { if (s && redoClear27(s)) S.put(s); } catch (e) { console.warn(e); } }); }, 0);
  setTimeout(function () { if (!A.ASSIST || !A.ASSIST.afterTurnHooks) return; A.ASSIST.afterTurnHooks.push(function (s) { try {
    var ST = (s && s.coach && s.coach.story) || {}, dirty = false;
    Object.keys(ST).forEach(function (key) { if (!/^L:/.test(key)) return; var pid = key.slice(2); if (!rec(pid)) return; var L = live(solOf(pgOf(pid)));
      var ty = L.plan && txt(L.plan.t) && (!L.plan.src || L.plan.src.edited) ? { path: "plan", v: L.plan.t } : txt(L.planDraft) && !L.planChat ? { path: "planDraft", v: L.planDraft } : null; if (!ty) return;
      ((ST[key] || {}).items || []).forEach(function (it) { if (!it || it.k !== "plan" || it.cp23) return; it.cp23 = 1; dirty = true; var nv = storyNum(ty.v, it.t); if (nv == null) return;
        askCopies(s, [{ pid: pid, path: ty.path, field: ty.path, sig: "lpPlan", label: "طرح", old: ty.v, new: nv, named: false, d: null }], { mid: it.mid || "", frag: ty.v, fix: it.t }); }); });
    if (dirty) S.put(s); } catch (e) { console.warn(e); } }); }, 0);
  A.liveCopyAsks = function (sid) { var se = S.get(sid); return ((se && se.copyAsk) || []).filter(function (q) { return q.state === "open"; }); };
  /* دورِ ۲۳ (Q4، C23-22 oC1 p18 «بله، دادهٔ ۲ رو هم عوض کن»؛ بانکِ R23 #104/#105/#121): پاسخِ گفت‌وگو به «این‌جا هم عوض شود؟» همان زدنِ دکمه است —
     فقط با نشانهٔ روشن: نامِ همان فیلد، یا «عوض کن/اصلاح کن» وقتی تنها یک پرسش باز است («همه رو» ⇒ همه)؛ «بله» ِ تنها پاسخِ پرسشِ دیگری هم می‌تواند باشد ⇒ هیچ */
  var CA_YES = /(?:^|[\s،,.!])(?:بله|آره|آری|اره|باشه|حتماً|حتما|اوکی|ok|yes)(?![آ-ی])/i, CA_CHG = /(?:عوض|اصلاح|درست)(?:ش|شون)?[\s‌]*(?:کن|کنید|کنین|بکن|بشه|بشن|شه|شود|شوند)(?![آ-ی])/, CA_NO = /(?:عوض|اصلاح)(?:ش|شون)?[\s‌]*نکن|(?:همون|همان)[\s‌]*(?:بمونه|بماند|بمونن|بمانند)|(?:^|[\s،,.!])(?:نه|نخیر)[،,\s]+(?:دست[\s‌]*نزن|نمی[\s‌]*خوام)/;
  function caLabel(q) { var m = /«([^«»]+)»\s*$/.exec(String(q.label || "")); return m ? m[1] : String(q.label || ""); }
  A.liveCopyChat = function (sid, text) {
    var se = S.get(sid); if (!se) return []; var Q = ((se.copyAsk) || []).filter(function (q) { return q.state === "open"; }), t = String(text || "").replace(/«[^»]*»|"[^"]*"/g, function (x) { return x; });
    if (!Q.length || sysTurn(t)) return [];
    /* دورِ ۳۵ (bind35، A34-26 A oA1 p13 «… اگه مدلِ هوشِ مصنوعیِ پشتِ تو عوض بشه یا یه مدلِ ضعیف‌تر بیاد، این روش … هنوز درست کار می‌کنه؟» ⇒ پیشنهادِ نادرستِ صفحه «۱۲ × ۹ ÷ ۲ = ۵۴»
       «به تأییدِ خودش («بله»)» در نتیجه‌اش نشست): «عوض بشه» درونِ بندِ شرطی و پرسشیِ دربارهٔ چیزِ دیگری پاسخِ «این‌جا هم عوض شود؟» نیست. حالا (R3): واژهٔ پذیرش/رد فقط بیرون از
       بندهای فرضی/شرطی (STORY.hypoCut) و بیرون از جمله‌های پرسشی خوانده می‌شود؛ و «عوض کن/بله» ِ بی‌نام (بی نامِ همان فیلد، بی «همه») فقط وقتی پاسخِ همان پرسش است که پیامِ
       بلافاصله پس از آن باشد (پیامِ دیگری از او میانِ پرسش و این پاسخ نیامده). قرنطینه: Q31.BD35_CA ⇒ خوانشِ پیشین. */
    var t0 = t; if (!(A.Q31 || {}).BD35_CA) { try { if (A.STORY && A.STORY.hypoCut) t0 = A.STORY.hypoCut(t0); } catch (e) { } t0 = String(t0).split(/(?<=[.!؟?\n؛])/).filter(function (c) { return !/[؟?]\s*$/.test(c); }).join(" "); }
    var no = CA_NO.test(nz(t0)), yes = !no && (CA_CHG.test(nz(t0)) || CA_YES.test(t0)), chg = CA_CHG.test(nz(t0)); if (!no && !yes) return [];
    var T = " " + ftoks(t).join(" ") + " ", named = Q.filter(function (q) { var lb = ftoks(caLabel(q)).join(" "); return lb && T.indexOf(" " + lb + " ") >= 0; });
    var nextOf35 = function (q) { if ((A.Q31 || {}).BD35_CA) return true; var qa = String(q.at || ""); return !(se.msgs || []).some(function (m) { return m && m.role === "user" && !sysTurn(m.text) && String(m.at || "") > qa && String(m.text || "") !== String(text || ""); }); };
    var pick = named.length ? named : /(?:^|[\s])(?:همه|همه‌?ش|همه‌?شون|همه‌?جا)(?![آ-ی])/.test(nz(t0)) && (chg || no) ? Q : Q.length === 1 && (chg || no) && nextOf35(Q[0]) ? Q : [];
    if (!pick.length) return [];
    /* دورِ ۳۲ (ask32، B32·D11 s19 p16 «اون خواسته‌ی بالای گفت‌وگو رو هم عوض کن، ولی بنویس «۱۹ هفته تا عروسی»»): «عوض کن» با مقدارِ دیگری از خودِ او «بله» به
       پیشنهادِ صفحه («۱۸ …») نیست — پیشنهاد ثبت نمی‌شود و پرسش باز می‌ماند (her32). اگر در همین نوبت گزارشِ اصلاحِ مدل (retract) که صفحه پذیرفت همان عددِ پیشنهاد را
       به عددِ خودِ او برد، پس از نوبت همان پرسش با مقدارِ او جواب می‌گیرد (copyHer32، پایین) — وگرنه باز می‌ماند. فقط وارسی (عددِ او در پیشنهاد نیست)، هیچ معنایی حدس زده نمی‌شود. */
    /* عددِ او فقط وقتی «مقدارِ دیگر» است که با همان واژهٔ پسِ عدد در پیشنهاد آمده باشد («۱۹ هفته» برای «۱۸ هفته …») — «دادهٔ ۲ رو هم عوض کن» شمارهٔ ردیف است، مقدار نیست */
    var NO32 = function (x) { return (nz(x).match(/\d+(?:[.٫]\d+)?/g) || []); }, NU32 = function (x) { var o = [], re = /(\d+(?:[.٫]\d+)?)[\s‌]*([آ-ی]{2,})/g, m; x = nz(x); while ((m = re.exec(x))) o.push({ n: m[1], u: m[2] }); return o; };
    var hold32 = !no ? pick.filter(function (q) { var K = NO32(q.old).concat(NO32(q.new)), U = NU32(q.old).concat(NU32(q.new)).map(function (z) { return z.u; }); return NU32(t).some(function (z) { return K.indexOf(z.n) < 0 && U.indexOf(z.u) >= 0; }); }) : [];
    if (hold32.length) { var se32 = S.get(sid); hold32.forEach(function (q0) { var q = ((se32 && se32.copyAsk) || []).filter(function (x) { return x.id === q0.id; })[0]; if (!q) return; var K = NO32(q.old).concat(NO32(q.new)), U = NU32(q.old).concat(NU32(q.new)).map(function (z) { return z.u; });
        q.her32 = { at: nowISO(), t: clip(text, 300), n: NU32(t).filter(function (z) { return K.indexOf(z.n) < 0 && U.indexOf(z.u) >= 0; }).map(function (z) { return z.n; }) }; }); if (se32) S.put(se32); }
    pick = pick.filter(function (q) { return hold32.indexOf(q) < 0; });
    return pick.map(function (q) { var r = A.liveCopyAnswer(sid, q.id, !no); return { id: q.id, label: q.label, yes: !no, ok: !!(r && r.ok), old: q.old, new: q.new }; });
  };
  /* دورِ ۳۲ (ask32، B32·D11): پاسخِ گفت‌وگو به «این‌جا هم عوض شود؟» سطرِ خودش را می‌گیرد (پیش‌تر بی هیچ سطری به او عوض می‌شد) — حرفِ خودش بازگفته می‌شود (R3) */
  function copyEcho32(did, text) { var L = (did || []).filter(function (d) { return d && d.ok; }); if (!L.length) return "";
    return L.map(function (d) { return d.yes ? "✓ " + d.label + ": «" + clip(d.new, 90) + "» (اصلاح شد ⇐ «" + clip(d.old, 90) + "»)" : "باشه — " + d.label + " همان «" + clip(d.old, 90) + "» ماند"; }).join(" · ") + " — به گفتهٔ خودت: «" + clip(text, 60) + "»."; }
  A.liveCopyEcho32 = copyEcho32;
  /* دورِ ۳۲ (ask32، B32·D11): پس از نوبت — پرسشِ «این‌جا هم عوض شود؟» که او با مقدارِ خودش گفت «عوض کن» (her32)؛ گزارشِ اصلاحِ مدل در همین نوبت (retract با old = عددِ پیشنهاد،
     fix با عددِ خودِ او) که صفحه پذیرفت (coach.retracts ok) ⇒ پیشنهاد با همان یک عدد عوض و با «بله» ِ خودِ او ثبت می‌شود؛ هر چیزِ دیگر ⇒ پرسش باز می‌ماند. */
  function copyHer32(s, o, acts, msg) {
    if (!s || !s.id) return false; var se = S.get(s.id) || s, Q = ((se.copyAsk) || []).filter(function (q) { return q.state === "open" && q.her32 && q.her32.t === clip(String(msg || ""), 300); }); if (!Q.length) return false;
    var NO32 = function (x) { return (nz(x).match(/\d+(?:[.٫]\d+)?/g) || []); }, RX = [];
    (acts || []).forEach(function (a) { if (!a || a.do !== "coach_state") return; [].concat(a.retract || []).forEach(function (x) { if (x && typeof x === "object") RX.push(x); }); });
    var okL = (((s.coach || {}).retracts) || []).filter(function (r) { return r && r.ok && String(r.at || "") >= String(Q[0].her32.at || "").slice(0, 19); });
    var did = [];
    Q.forEach(function (q) { var hit = null;
      RX.forEach(function (x) { if (hit) return; var o0 = NO32(String(x.old || "")), f0 = NO32(String(x.fix || "")), nn = NO32(q.new);
        if (o0.length !== 1 || !f0.length || f0.indexOf(o0[0]) >= 0) return; var nf = f0.filter(function (n) { return q.her32.n.indexOf(n) >= 0; }); if (nf.length !== 1) return;
        if (nn.filter(function (n) { return n === o0[0]; }).length !== 1) return;
        if (!okL.some(function (r) { return NO32(r.fix).indexOf(nf[0]) >= 0; })) return;
        hit = { o: o0[0], n: nf[0] }; });
      if (!hit) return;
      var re = new RegExp("(^|[^0-9۰-۹٫.])(" + [hit.o, String(hit.o).replace(/[0-9]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹"[+c]; })].join("|") + ")(?![0-9۰-۹٫.])"), nw = String(q.new).replace(re, function (m0, a, b) { return a + (/[۰-۹]/.test(b) ? String(hit.n).replace(/[0-9]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹"[+c]; }) : hit.n); });
      if (nw === q.new) return; (q.newHist32 = q.newHist32 || []).push({ at: nowISO(), was: q.new, why: "گزارشِ اصلاحِ همین نوبت (" + hit.o + " ⇒ " + hit.n + ") با عددِ خودِ او" }); q.new = nw; S.put(se);
      var r = A.liveCopyAnswer(s.id, q.id, true); if (r && r.ok) did.push({ ok: true, yes: true, label: q.label, old: q.old, new: nw }); });
    if (!did.length) return false;
    var se2 = S.get(s.id); if (se2 && se2 !== s) { s.copyAsk = se2.copyAsk; s.retracts = se2.retracts; s.pinned = se2.pinned; s.fixHist = se2.fixHist; if (se2.coach) s.coach = se2.coach; }
    (s.msgs = s.msgs || []).push({ role: "sys", at: nowISO(), k32: "copy", text: copyEcho32(did, msg) }); return true;
  }
  A.liveCopyHer32 = copyHer32;
  setTimeout(function () { if (!A.ASSIST || !A.ASSIST.afterTurnHooks) return; A.ASSIST.afterTurnHooks.push(function (s, o, acts, msg) { try { if (copyHer32(s, o, acts, msg)) S.put(s); } catch (e) { console.warn(e); } }); }, 0);
  if (A.ASSIST && typeof A.ASSIST.prompt === "function" && !A.ASSIST.prompt._ca23) { var rawPrompt23 = A.ASSIST.prompt;
    A.ASSIST.prompt = function (s0, msg) { try { if (s0 && s0.id && msg && !sysTurn(msg)) { var did = A.liveCopyChat(s0.id, msg); if (did.length) { var s1 = S.get(s0.id); if (s1 && s1 !== s0) { s0.copyAsk = s1.copyAsk; s0.retracts = s1.retracts; s0.pinned = s1.pinned; s0.fixHist = s1.fixHist; if (s1.coach) s0.coach = s1.coach; }   /* دورِ ۳۲ (ask32، B32·D11): خواستهٔ سنجاق‌شده هم — وگرنه s0 ِ کهنه آن را برمی‌گرداند */
          var ec32 = copyEcho32(did, msg); if (ec32) (s0.msgs = s0.msgs || []).push({ role: "sys", at: nowISO(), k32: "copy", text: ec32 }); } } } catch (e) { console.warn(e); } return rawPrompt23.apply(this, arguments); };
    A.ASSIST.prompt._ca23 = true; }
  /* دورِ ۲۲ (P3، A22-18/D15): سطرِ پرسش بخشِ عوض‌شده را نشان می‌دهد (نه دو سرِ بریدهٔ یکسان) و متنِ کاملِ تازه را */
  /* دورِ ۲۴ (R3، B24·D16 s18، بانکِ R24 #65/#79): هر سطرِ «تغییر» یک سو دارد — «تازه» (اصلاح شد ⇐ «پیشین»)؛ پرسشِ «این‌جا هم عوض شود؟» پیشنهاد است، نه تغییر:
     «تازه» (به‌جای «پیشین») بی پیکان — تا هیچ دو پیکانی در یک پرونده/سطر رو به هم نباشند. پیشین: «پیشین» ⇐ «تازه» (A.LIVE_R23_QUARANTINE_R3.askPart) */
  function chFa(o, n) { return "«" + n + "» (اصلاح شد ⇐ «" + o + "»)"; }
  function askFa(o, n) { return "«" + n + "» به‌جای «" + o + "»"; }
  A.liveChFa = chFa; A.liveAskFa = askFa;
  function askPart(q) { var c = exactCore(String(q.old || ""), String(q.new || "")); return c ? askFa(clip(c.o, 60), clip(c.n, 60)) : askFa(clip(q.old, 60), clip(q.new, 60)); }
  /* قرنطینه (دورِ ۲۳ ⇒ ۲۴، R3 — REMOVAL_CANDIDATES): قالب‌ها و قاعده‌های پیشین، دست‌نخورده و بی‌سیم */
  A.LIVE_R23_QUARANTINE_R3 = { askPart: function (q) { var c = exactCore(String(q.old || ""), String(q.new || "")); return c ? "«" + clip(c.o, 60) + "» ⇐ «" + clip(c.n, 60) + "»" : "«" + clip(q.old, 60) + "» ⇐ «" + clip(q.new, 60) + "»"; },
    noteLine: function (c) { return c.label + (c.old || c.new ? " «" + clip(typeof c.old === "string" ? c.old : "", 50) + "» ⇐ «" + clip(typeof c.new === "string" ? c.new : "", 50) + "»" : ""); },   // سطرِ یادداشت «پیشین» ⇐ «تازه»
    usesFallbackAll: function (dat) { return dat; } };   // شاهدِ بی‌نام ⇒ همهٔ داده‌ها، با بندهای روایتیِ صورت (C23-5)
  A.liveAskPart = askPart;
  function askLine(asks) { return (asks || []).length ? " · در صفحه پرسیده شد «این‌جا هم عوض شود؟» برای " + asks.map(function (q) { return q.label + " (" + askPart(q) + "؛ متنِ تازه: «" + clip(q.new, 220) + "»)"; }).join("، ") + " — تا خودش «بله» نزده، عوض نشده" : ""; }
  function retractNote(ch, o, asks) {
    if (!ch.length) return "از آن تکه رکوردی ساخته نشده بود — چیزی در صفحه ثبت نشده بود که عوض شود." + askLine(asks);
    /* دورِ ۲۴ (R3، B24·D16): همان سوی سطرهای مربی — «تازه» (اصلاح شد ⇐ «پیشین») */
    return "اصلاح شد: " + ch.map(function (c) { return c.label + (c.old || c.new ? ": «" + clip(typeof c.new === "string" ? c.new : "", 50) + "» (اصلاح شد ⇐ «" + clip(typeof c.old === "string" ? c.old : "", 50) + "»)" : ""); }).join("؛ ") + askLine(asks);
  }
  /* ---- دورِ ۲۱ (R3a، DECISIONS_R21؛ D·4 s37، bank #70–#73): یک ساختارِ نتیجه برای a27/a38/a40 ----
     { changed: [{rec, old, new, why, kind, label, pid?}], ask: [{field, label, old, new, id, pid, path}], note: "" } — همان را مربی عیناً به مدل می‌دهد (نوبتِ بعد،
     یا همان نوبتِ ✏️). هیچ تغییر ⇒ note «از آن تکه رکوردی ساخته نشده بود …»؛ رد ⇒ note «ثبت نشد: …»؛ مقدارِ درست نیامد ⇒ ask ِ «مقدارِ درست؟». */
  function strV(v) { return typeof v === "string" ? v : v == null ? "" : v.done ? (v.done === "yes" ? "انجام شد" : v.done) + (v.what ? " — " + v.what : "") : String(v); }
  function shapeRes(res) {
    res.changed = (res.changed || []).map(function (c) { return Object.assign(c, { rec: c.rec || c.label || "", why: c.why || (strV(c.old) || strV(c.new) ? "اصلاح شد ⇐ «" + clip(strV(c.old), 80) + "»" : "") }); });
    res.ask = (res.ask || []).map(function (q) { return Object.assign(q, { field: q.field || q.path || "" }); });
    if (typeof res.note !== "string" || !res.note) res.note = res.ok === false ? "ثبت نشد: " + (res.err || "") : retractNote(res.changed, {}, res.ask);
    return res;
  }
  A.liveRetractShape = shapeRes;
  /* سنجشِ گزارشِ مدل: coach_state.retract {msg: تکهٔ عینیِ پیامِ پیشین، what، fix: عینِ اصلاح از پیامِ کنونی} */
  var SELF_CORR = [/اشتباه\s*(?:گفتم|نوشتم|تایپ\s*کردم|زدم|وارد\s*کردم|فرستادم)/, /غلط\s*(?:گفتم|نوشتم)/, /(?:گفتم|نوشتم)\s+[^.؟!?]{0,40}(?:ولی|اما)\s/, /(?:^|\s)منظورم\s/,
    /اصلاح(?:ش)?\s*(?:کن|کنید|بشه|شود)/, /^\s*\[اصلاح/, /(?:^|\s)درست(?:ش|ه)?\s*(?:اینه|این\s*است|اینست)/, /(?:^|\s)درستش\s/, /تصحیح\s*(?:می\s*کنم|کنم|کن)/, /(?:^|\s)نه\s+[^،,.؛!؟?]{1,40}\s*درسته/, /(?:^|[\s،,])نه[،,]\s*[^.؛!؟?]{1,40}\s*درسته/, /اشتباه\s*بود/, /صحیح\s*(?:آن|اش|ش)\s/];
  /* دورِ ۲۰ (RO4، D·3 «۱۰ صبحه نه ۸»): «X نه Y» که Y در تکهٔ پیامِ پیشینِ خودش است، خودش نشانهٔ اصلاح است (پرسش هرگز) */
  function contrastOld(cur, frag) {
    var x = nz(cur);
    var m = /\S[\s،,]+نه[،,]?\s+([^،,.؛!؟?\n]{1,30})/.exec(x); if (!m) return false;   // «… نه Y» پس از حرفی، نه «نه،» ِ آغازِ پیام
    /* دورِ ۲۲ (P3، D s36): جملهٔ همان «نه Y» پرسش نباشد — «؟» ِ جملهٔ بعدی («پس جوابم عوض میشه؟») اصلاح را پرسش نمی‌کند */
    var sEnd = x.slice(m.index).search(/[.!؟?\n]/); if (sEnd >= 0 && /[؟?]/.test(x.charAt(m.index + sEnd))) return false; if (sEnd < 0 && /[؟?]\s*$/.test(x)) return false;
    var Y = ctoks(m[1]).slice(0, 2), F = ctoks(frag); return Y.length > 0 && Y.some(function (w) { return F.indexOf(w) >= 0; });
  }
  function selfCorr(t) { var x = nz(t); if (/اشتباه\s*نکنم|اشتباه\s*نکرده\s*باشم/.test(x)) x = x.replace(/اشتباه\s*نکنم|اشتباه\s*نکرده\s*باشم/g, " "); return SELF_CORR.some(function (re) { return re.test(x); }) || !!(A.ASSIST && A.ASSIST.CORR_PAIR30 && A.ASSIST.CORR_PAIR30.test(x)); }   // دورِ ۳۰: همان خوانندهٔ قالبِ «فعلِ منفی، N فعلِ مثبت» (a27 CORR_PAIR30)
  A.liveSelfCorr = selfCorr;
  A.liveRetractCheck = function (sid, rt, curText) {
    var se = sid && S.get(sid); if (!se) return { ok: false, err: "سشن نیست" };
    if (!rt || typeof rt !== "object") return { ok: false, err: "گزارشِ اصلاح (coach_state.retract) نیامد — صفحه با الگو چیزی برنمی‌گرداند" };
    var U0 = umsgs(se); if (!U0.length) return { ok: false, err: "پیامی نیست" };
    var ci = U0.length - 1; if (curText != null) { for (var i = U0.length - 1; i >= 0; i--) if (nz(U0[i].text) === nz(curText)) { ci = i; break; } }
    var cur = curText != null ? String(curText) : U0[ci].text, earlier = curText != null && nz(U0[ci].text) !== nz(curText) ? U0.slice() : U0.slice(0, ci);
    var frag = txt(rt.msg), fix = txt(rt.fix);
    /* دورِ ۲۱ (R3a، bank #70): «اون ۳۰ رو اشتباه زدم» بی مقدارِ درست ⇒ یک پرسشِ «مقدارِ درست؟»، نه حدس */
    if (frag && !fix && (selfCorr(cur) || /اشتباه|غلط/.test(nz(cur))) && earlier.some(function (x) { return fzHas(x.text, frag); })) return { ok: false, err: "مقدارِ درست گفته نشد", ask: [{ field: "value", label: "مقدارِ درست", old: frag, new: "" }], note: "مقدارِ درستِ «" + clip(frag, 60) + "» گفته نشد — یک بار از خودش بپرس؛ چیزی عوض نشد." };
    if (!frag || !fix) return { ok: false, err: "msg و fix لازم‌اند" };
    var m = earlier.filter(function (x) { return nz(x.text).indexOf(nz(frag)) >= 0; }).pop(); if (!m) return { ok: false, err: "تکه در هیچ پیامِ پیشینِ خودِ کاربر نیست" };
    if (nz(cur).indexOf(nz(fix)) < 0) return { ok: false, err: "اصلاح در پیامِ کنونیِ کاربر نیست — مقدارِ درست را بپرس" };
    /* دورِ ۲۱ (bank #183): «تأیید» یعنی همهٔ واژه‌های اصلاح، واژه‌به‌واژه، در تکهٔ پیشین هست — «۷۷» در «۷۷٫۵» نیست */
    var Ft0 = tokz(frag).map(nz), Xt0 = tokz(fix).map(nz);
    if (nz(fix) === nz(frag) || (Xt0.length && Xt0.every(function (w) { return Ft0.indexOf(w) >= 0; }))) return { ok: false, err: "اصلاح همان مقدارِ پیشین است (تأیید، نه اصلاح)" };
    var curOwn = String(cur).replace(/«[^»]*»|"[^"]*"|“[^”]*”/g, " ");   // دورِ ۲۱ (bank #87): حرفِ نقل‌شده نشانهٔ اصلاحِ حرفِ خودش نیست
    /* F8-8 (قرنطینه با Q31.F8_8؛ پایلوتِ F8 ِ دورِ ۳۱): selfCorr/contrastOld گزارشِ مدل را رد نمی‌کنند. خاموش ⇒ نشانه فقط وقتی نیست که پرسیده شود: این راه همان تصمیمِ a27
       (retractCheck، همین پیام) را دنبال می‌کند — آن‌جا پذیرفته شد یا خودش به پرسشِ صفحه «بله» گفت (_her31) ⇒ پذیرفته؛ وگرنه پرسش (چیزی عوض نمی‌شود). */
    if (!selfCorr(curOwn) && !contrastOld(curOwn, frag)) { var Q31 = A.Q31 || {};
      if (Q31.F8_8) return { ok: false, err: "پیامِ کنونی نشانهٔ اصلاحِ حرفِ خودش را ندارد" };
      if (!rt._her31) { var cm31 = U0[ci], cid31 = msgId(cm31), RL31 = ((se.coach || {}).retracts || []).filter(function (x) { return x && x.cur === cid31; });
        if (!RL31.some(function (x) { return x.ok; })) return { ok: false, err: "صفحه پیش از عوض کردن از خودش می‌پرسد: «اصلاحِ «" + clip(txt(rt.old) || frag, 40) + "» به «" + clip(fix, 40) + "»؟»", ask31: "confirm", ask: [] }; } }
    return { ok: true, m: m, mid: msgId(m), frag: frag, fix: fix, what: KIND_OF[rt.what] ? rt.what : "", cur: cur };
  };
  /* دورِ ۲۱ (R3a/R4، bank #73/#96): ردِ گزارشِ اصلاح هم یک نتیجه است — در دفترِ اصلاح‌های سشن (برای پرونده و پرامپتِ نوبتِ بعد) و با note ِ ساده */
  function logRefusal(sid, rt, v) {
    var se = S.get(sid); if (!se || !rt) return; var R = se.retracts = se.retracts || [], fr = clip(txt(rt.msg), 160), fx = clip(txt(rt.fix), 160);
    if (R.some(function (x) { return x.refused && x.frag === fr && x.fix === fx && x.err === v.err; })) return;
    R.push({ at: nowISO(), mid: "", by: "model", frag: fr, fix: fx, changed: [], refused: true, err: v.err || "", ask: [] }); if (R.length > 80) se.retracts = R.slice(-80); S.put(se);
  }
  A.liveRetractChat = function (sid, rt, curText) {
    var v = A.liveRetractCheck(sid, rt, curText); if (!v.ok) { logRefusal(sid, rt, v); return shapeRes(Object.assign({ changed: [], ask: v.ask || [] }, v)); }
    return A.retractMsg(sid, v.m, null, { frag: v.frag, fix: v.fix, what: v.what, by: "model", cur: v.cur, key: rt.key || "", rests: rt.rests, corr: curText != null ? clip(curText, 120) : "" });
  };
  A.liveRetractSess = function (sid, rt, curText) {
    var v = A.liveRetractCheck(sid, rt, curText); if (!v.ok) return shapeRes(Object.assign({ changed: [], ask: v.ask || [] }, v));   // ردِ این راه را مربی خودش ثبت می‌کند (coach.retracts)
    var se = S.get(sid), D = idOf31(v.frag, rt.old, v.fix, v.cur) || (txt(rt.old) && msgTexts(v.m).some(function (t) { return fzHas(t, rt.old); }) ? { o: txt(rt.old), n: v.fix } : coreDiff(v.frag, v.fix, v.cur)); if (D) D = trim31(D); if (D && !(D.parts || []).length && D.ctx31 == null && txt(v.frag) && tokz(v.frag).length >= 2) D = Object.assign({}, D, { ctx31: String(v.frag).trim() }); if (!D) return shapeRes({ ok: false, err: "اصلاح فهمیده نشد", changed: [], ask: [] });
    var ch = retractSess(se, v.m, D, { frag: v.frag, fix: v.fix, by: "model", key: rt.key || "", corr: clip(curText || "", 120) });
    if (ch.length) { (se.retracts = se.retracts || []).push({ at: nowISO(), mid: v.mid, by: "model", frag: clip(v.frag, 300), fix: clip(v.fix, 300), changed: ch, dup: false });
      if (!(v.m.corr || []).some(function (x) { return nz(x.frag) === nz(D.o) && nz(x.fix) === nz(D.n); })) (v.m.corr = v.m.corr || []).push({ at: nowISO(), by: "model", frag: clip(D.o, 300), fix: clip(D.n, 300), n: ch.length, pids: [], chat: true });   // دورِ ۲۱ (R3h): نشانِ حباب
      S.put(se); }
    return shapeRes({ ok: true, changed: ch, ask: [], note: retractNote(ch, {}, []) });
  };
  /* دورِ ۲۲ (P3، B·D16 s19 «۷۴٫۵»، D s38 موعدِ «۱۰ صبح»): مربی پیش از نوشتنِ نتیجه، رکوردهای سطحِ سشن (موعد، اندازه‌ها، کارت) را هم با همان اصلاحِ
     سنجیده‌شده برمی‌گرداند — تا نتیجه‌ای که به مدل و به خودش گفته می‌شود با نشانِ حباب و نمودار یکی باشد (نه «چیزی ثبت نشده بود» و سپس تغییر). دوباره‌اعمال بی‌اثر است. */
  A.liveRetractSessApply = function (sid, ref, o) {
    o = o || {}; var se = S.get(sid), m = se && msgFind(se, ref); if (!m) return shapeRes({ ok: false, err: "پیام نیست", changed: [], ask: [] });
    var D = idOf31(o.frag || m.text, o.old, o.fix, o.cur) || (txt(o.old) && txt(o.fix) && msgTexts(m).some(function (t) { return fzHas(t, o.old); }) ? { o: txt(o.old), n: txt(o.fix) } : coreDiff(o.frag || m.text, o.fix, o.cur || "")); if (D) D = trim31(D); if (D && !(D.parts || []).length && D.ctx31 == null && txt(o.frag) && tokz(o.frag).length >= 2) D = Object.assign({}, D, { ctx31: String(o.frag).trim() }); if (!D) return shapeRes({ ok: false, err: "اصلاح فهمیده نشد", changed: [], ask: [] });
    KEPT32 = []; var ch = retractSess(se, m, D, { frag: o.frag || "", fix: o.fix || "", by: "model", key: o.key || "", corr: clip(o.cur || "", 120) }), mid = msgId(m), kp32 = KEPT32; KEPT32 = [];
    if (ch.length) { (se.retracts = se.retracts || []).push({ at: nowISO(), mid: mid, by: "model", frag: clip(o.frag || D.o, 300), fix: clip(o.fix || D.n, 300), changed: ch, dup: false });
      var c0 = (m.corr || []).filter(function (x) { return nz(x.frag) === nz(D.o) && nz(x.fix) === nz(D.n); })[0]; if (c0) c0.n = (c0.n || 0) + ch.length; else (m.corr = m.corr || []).push({ at: nowISO(), by: "model", frag: clip(D.o, 300), fix: clip(D.n, 300), n: ch.length, pids: [], chat: true });
      S.put(se); }
    return shapeRes({ ok: true, changed: ch, ask: [], note: ch.length ? retractNote(ch, {}, []) : "", kept32: kp32 });
  };
  /* بی گزارشِ مدل: فقط نامزدها برای پرسشِ «کدام را اصلاح کنم؟» — هرگز برگرداندن */
  A.liveRetractCands = function (sid) {
    var se = sid && S.get(sid); if (!se) return []; var o = [];
    /* ADDENDUM R3+ (A21-19): پیامِ اصلاح‌کننده (آخرین پیام، یا پیامی که خودش اصلاح است) هرگز نامزدِ «کدام را اصلاح کنم؟» نیست */
    var U0 = umsgs(se), lastM = U0[U0.length - 1];
    U0.filter(function (m) { return m !== lastM && !selfCorr(m.text); }).forEach(function (m) { pidsOf(se).forEach(function (pid) { derivedSlots(pid, se, m).forEach(function (x) { var v = x.kind === "step" ? (x.obj.out && x.obj.out.what) || x.obj.text : x.obj[x.key]; if (txt(v)) o.push({ pid: pid, mid: msgId(m), kind: x.kind, label: x.label, value: clip(v, 80), msg: clip(m.text, 80) }); }); }); });
    return o;
  };
  /* منبعِ یک رکورد برای پرونده: {sess, mid, text, at} */
  A.liveSrcMsg = function (pid, kind, obj) {
    var r = rec(pid); if (!r || !obj) return null;
    /* دورِ ۲۰ (RO2، B·D1): منبعِ مُهرخورده مقدم است؛ «منبع نامعلوم» (srcSet بی src) هرگز به پیامِ پایانی نسبت داده نمی‌شود */
    var own = obj.src && obj.src.mid ? obj.src : obj.src && typeof obj.src === "object" ? (obj.src.one || obj.src.use || obj.src.u || null) : null;
    if (own && own.mid) { var se0 = S.get(own.sess || r.sess), m0 = se0 && msgFind(se0, own.mid); if (m0) return { sess: se0.id, mid: own.mid, text: m0.text, at: m0.at || "", title: se0.title || "", span: own.span || "" }; }
    if (obj.srcSet || r.srcMid === "?" && obj === r.p) return { unknown: true };
    var SE = S.all("achat", function (x) { return x && (x.lprob === pid || r.sess === x.id || (x.lprobLog || []).some(function (e) { return e && e.p === pid; })); });
    var found = null;
    SE.some(function (se) { return umsgs(se).some(function (m) { if (derivedSlots(pid, se, m).some(function (x) { return x.obj === obj || x.owner === obj; })) { found = { sess: se.id, mid: msgId(m), text: m.text, at: m.at || "", title: se.title || "" }; return true; } return false; }); });
    return found;
  };
  A.liveDerived = function (pid, sid, ref) { var se = S.get(sid), m = se && msgFind(se, ref); return m ? derivedSlots(pid, se, m).map(function (x) { return { kind: x.kind, label: x.label, value: x.kind === "step" ? (x.obj.out || {}).what || x.obj.text : x.obj[x.key] }; }) : []; };
  /* دستیار: آنچه صفحه همین حالا برگرداند، یک بار در نوبتِ بعد (تا در یک سطر بگوید؛ و اگر چیزی ثبت نشده بود، ادعای تغییر نکند) */
  if (A.ASSIST && A.ASSIST.promptHooks) A.ASSIST.promptHooks.push(function (s) {
    var R = (s && s.retracts) || []; if (!R.length) return "";
    var U0 = umsgs(s).concat(((s && s.msgs) || []).filter(function (m) { return m && m.role === "user" && sysTurn(m.text); })).map(function (m) { return String(m.at || ""); }).sort(), prev = U0.length >= 2 ? U0[U0.length - 2] : "";
    var fresh = R.filter(function (x) { return String(x.at) > prev; }); if (!fresh.length) return "";
    var QA = ((s && s.copyAsk) || []);
    return "# اصلاحِ پیامِ قبلی — نتیجهٔ صفحه (در یک سطر به کاربر بگو؛ بیش از این ادعا نکن)\n" + fresh.map(function (x) {
      var asks = QA.filter(function (q) { return (x.ask || []).indexOf(q.id) >= 0; });
      return "- «" + clip(x.frag, 80) + "» ⇐ «" + clip(x.fix, 80) + "»: " + (x.refused ? "صفحه نپذیرفت (" + clip(x.err || "", 80) + ") — چیزی عوض نشد؛ یک سطرِ ساده به او بگو." : x.dup ? "پیش‌تر اصلاح شده بود؛ چیزِ تازه‌ای عوض نشد." : x.changed.length ? x.changed.map(function (c) { return c.label + (c.old || c.new ? " «" + clip(typeof c.old === "string" ? c.old : "", 40) + "» ⇐ «" + clip(typeof c.new === "string" ? c.new : "", 40) + "»" : ""); }).join("؛ ") : "از آن تکه هیچ رکوردی ساخته نشده بود — نگو چیزی را عوض کردی.") + askLine(asks);
    }).join("\n");
  });
  if (A.ASSIST && A.ASSIST.promptHooks) A.ASSIST.promptHooks.push(function (s) {
    var N = s && s.lpOpenNote; if (!N || !(N.list || []).length) return ""; var U0 = umsgs(s), last = U0[U0.length - 1], k = last ? msgId(last) + "|" + String(last.text || "").length : "";
    if (N.shown && N.shown !== k) return ""; N.shown = k;
    return "# نتیجهٔ صفحه از نوبتِ پیش\n" + N.list.map(function (x) { return "- " + (x.opened ? "مسئلهٔ زنده باز شد: «" + clip(x.title, 80) + "» (صفحه‌اش جلوی اوست)" : x.dormant ? "مسئلهٔ تازه ثبت شد و کنار ماند: «" + clip(x.title, 80) + "» (باز نشد)" : "مسئلهٔ زنده ثبت شد ولی باز نشد: «" + clip(x.title, 80) + "» (دکمهٔ «باز کن» در گفت‌وگو)"); }).join("\n");
  });
  /* دورِ ۲۰ (RO2): پرسشِ «این‌جا هم عوض شود؟» که هنوز باز است — مدل نباید بگوید عوض شد، و هر نوبت دوباره نپرسد (پرسش روی صفحه می‌ماند) */
  if (A.ASSIST && A.ASSIST.promptHooks) A.ASSIST.promptHooks.push(function (s) {
    var Q = ((s && s.copyAsk) || []).filter(function (q) { return q.state === "open"; }); if (!Q.length) return "";
    return "- زمینه (نه پرسشِ دوم): صفحه از او پرسیده «این‌جا هم عوض شود؟» برای " + Q.map(function (q) { return q.label + " (" + askPart(q) + ")"; }).join("، ") + " — هنوز جواب نداده؛ آن فیلدها همان مقدارِ پیشین‌اند. نگو عوض شد و دوباره نپرس (دکمه‌اش در گفت‌وگو هست).";
  });
  /* نشانِ «اصلاح شد ⇐» برای نماهای ذخیره‌شده */
  function fixNote(owner, field, item) {
    var H = ((owner && owner.fixHist) || []).filter(function (x) { return (!field || x.field === field) && (!item || x.item === item); }); if (!H.length) return null;
    return h("span", { class: "small muted lp-fixnote", dir: "rtl" }, " (" + H.map(function (x) { return x.why || ("اصلاح شد ⇐ «" + clip(x.old, 60) + "»"); }).join("، ") + ")");
  }
  A.liveFixNote = fixNote;

  /* ---------- نما و منو ---------- */
  A.VIEW_META = A.VIEW_META || {};
  A.VIEW_META.lprob = { j: "untie", what: "یک مسئلهٔ حل‌نشدهٔ خودت (تصمیم، پروژه، پرسشِ فکری) در همان تونلِ حل: فهم با فهرستِ داده‌ها، طرح با یک پرسش در هر نوبت، گام‌ها — در تصمیم یا مسئلهٔ عملی با پیش‌بینی و نتیجه در موعد، در مسئلهٔ کامل‌بیان‌شده با وارسی و برهانِ هر گام — و بازنگری.",
    why: "تا روشِ حلِ مسئله روی زندگیِ واقعی‌ات کار کند — داور واقعیت است، نه پاسخِ ذخیره‌شده؛ پیش‌بینی‌هایت کالیبره می‌شوند و درس‌ها برمی‌گردند.", next: [["e_prob", "مسئله‌های من"]] };
  A.SUB_VIEWS = A.SUB_VIEWS || {}; if (!A.SUB_VIEWS.lprob) A.SUB_VIEWS.lprob = "e_prob";

  /* ---------- دستیار: ساختن از حرفِ خودِ کاربر، و پرسشِ یکی‌یکی در مرحلهٔ همین مسئله (فقط وقتی به کار است) ---------- */
  var AS = A.ASSIST;
  if (AS) {
    AS.DO = AS.DO || {};
    /* {"do":"live_new","title":"…","statement":"عینِ حرفِ کاربر","kind":"find|prove|pod"} — فقط صورت؛ فهم، داده‌ها، پیش‌بینی و نتیجه را خودِ کاربر می‌نویسد */
    AS.DO.live_new = function (a) {
      var st = clip(a && a.statement, 1500), ti = clip((a && a.title) || firstSentence(st), 80);
      if (txt(st).length < 10) return "مسئله ثبت نشد: «statement» (عینِ حرفِ کاربر، دست‌کم یک جمله) لازم است";
      var s0 = AS._turnSession, cur0 = typeof AS.cur === "function" ? AS.cur() : null, bp = A.liveSessionPid(s0);
      /* دورِ ۲ (s19): همان مسئله دوباره ساخته نمی‌شود — سشن از پیش به مسئلهٔ بازی با همین صورت بسته است */
      if (bp && (near(st, rec(bp).p.statement) || txt(st) === txt(rec(bp).p.statement))) return "";
      /* G5 (دورِ ۶، s13/s30): بی nat ِ صریحِ مدل ⇒ پیشنهاد (natBy: "guess"، کارتِ فهم پیش‌انتخاب می‌کند و کاربر عوضش می‌کند): حدسِ کد از همین صورت ⇐
         حدسِ نوعِ مدل در گزارشِ وضعِ همین سشن ⇐ ردهٔ مربیِ همین گفت‌وگو (زندگی/عملی/عینی) — گفت‌وگو داورِ مسئله را پیش‌تر شناخته بود */
      var nat0 = NAT[a && a.nat] ? a.nat : "", natBy0 = "assistant";
      if (!nat0) { var C0 = (s0 && s0.coach) || {}, cl0 = C0.cls; nat0 = natGuess(st + " " + ti) || (NAT[C0.natSug] ? C0.natSug : "") || (cl0 === "life" ? "life" : cl0 === "pract" ? "practical" : cl0 === "obj" || cl0 === "prove" ? "objective" : ""); natBy0 = "guess"; }
      var r = create(ti, st, a && a.kind, { by: "assistant", sess: (s0 && s0.id) || "", nat: nat0, natBy: natBy0 });
      /* فقط سشنِ همین نوبت (نه سشنِ کهنه) و به خواستِ خودِ کاربر در همین گفت‌وگو ⇒ عوض شدنِ مسئلهٔ سشن مجاز است */
      if (s0) A.liveBindSession(r.p.id, s0, { force: !!(cur0 && cur0.id === s0.id) });
      /* MT1 (دورِ ۲۰): مسئله‌ای که به خواستِ خودش ساخته شد همان دم باز می‌شود (در پایانِ کنش‌های همین نوبت، تا کلیدهای بعدی جابه‌جا نشوند) — مگر گفته باشد فعلاً نه */
      if (!NOT_NOW.test(ownTx(lastUserText(s0)))) OPEN_AFTER = r.p.id;
      else if (s0) { s0.lpNew = (s0.lpNew || []).filter(function (x) { return x !== r.p.id; }); s0.msgs.push({ role: "sys", at: nowISO(), text: "🔭 مسئله ثبت شد — «" + clip(r.p.title, 70) + "» در «🔭 مسئله‌های من»؛ هر وقت خواستی «باز کن» را بزن.", go: { view: "lprob", arg: r.p.id } }); }
      return "";
    };
    /* ---------- دورِ ۲۰ (RO2، DECISIONS_R20): هر نوشتنِ گفت‌وگو منبع می‌گیرد ----------
       چیزی که کنش‌های یک نوبتِ دستیار ساخت (مسئله، موعد/یادآور، کارت) و رکوردهای مسئله‌ای که در گفت‌وگو بسته شد (صورت، فرمِ فهم، جواب، درس و راهِ وارسی)
       src = {sess, mid, msg, span, key} می‌گیرند — از پیامی که واقعاً از آن آمدند (بیشترین هم‌پوشانی)، نه پیامِ پایانی؛ نبود ⇒ «منبع نامعلوم» (srcSet بی src). */
    var NOT_NOW = /(?:فعلا|فعلاً|الان)\s*(?:نه|نمی\s*خوام|نمیخوام|کار\s*نکنیم)|نمی\s*خوام\s*(?:الان\s*)?(?:کار|حلش|روش)|فقط\s*(?:ببینم|ثبتش)|بعدا\s*(?:حلش|روش|کار)|بعداً\s*(?:حلش|روش|کار)|برای\s*بعد/;
    var WORK_NOW = /(?:همین\s*(?:الان|حالا)|الان|حالا)\s*(?:روش|حلش|بریم|شروع|کار)|(?:بیا|بیاین|بیایید)\s*(?:حلش|روش\s*کار|شروعش|شروع)|روش\s*کار\s*کنیم|حلش\s*کنیم|شروع\s*کنیم|باز(?:ش)?\s*کن\s*(?:تا|که)?\s*(?:حل|کار)/;
    var REQ_REG = /(?:ثبت|یادداشت|اضافه|ذخیره)(?:شون|شان|ش|اش)?\s*(?:کن|بکن|کنید|بکنید|کنیم)|بنویس(?:ش|اش)?(?:\s|$)|بذار(?:ش|اش)?\s*(?:تو|برای|توی)|نگه(?:ش)?\s*دار|بساز(?:ش|اش)?(?:\s|$)|(?:یه|یک)\s*مسئله(?:‌ی|ی)?\s*(?:\S+\s*){0,3}(?:بساز|درست\s*کن|بده|باز\s*کن)|باز(?:ش)?\s*کن|می\s*خوام\s*(?:بعدا|بعداً)?\s*(?:حلش|روش)/;
    function ownTx(t) { return nz(String(t || "").replace(/«[^»]*»|"[^"]*"|“[^”]*”/g, " ")).replace(/[‌]/g, " "); }
    function lastUserText(se) { var U0 = umsgs(se); return U0.length ? U0[U0.length - 1].text : ""; }
    /* دورِ ۲۵ (P6، D25-13 pwD2 p7): خواستهٔ صریح به معنا، بی واژهٔ «ثبت/بساز» — «می‌خوام این رو مثلِ یه مسئلهٔ واقعی جدی پیگیری کنم، نه این‌که فقط یه یادداشت بشه» —
       خواستِ ساختن و کار روی آن است (req + now)، نه «کاربر نخواسته بود». قاعدهٔ پیشین: A.R25_QUARANTINE.liveReqSignals24 */
    var PURSUE25 = /(?:می\s*خوام|می\s*خواهم|دوست\s*دارم|می\s*خواستم)[^.؟?!\n]{0,70}?(?:پیگیری(?:ش)?|دنبال(?:ش)?|پی(?:ش)?)\s*(?:ب?کنم|کنیم|ب?گیرم|برم|بگیریم)|(?:مثل|مثلِ|به\s*عنوان|به\s*عنوانِ|به\s*شکل|به\s*شکلِ|جای|جایِ)\s*(?:یه|یک)\s*مسئله\S{0,2}\s*(?:واقعی|جدی|جدا|مستقل|درست\s*و\s*حسابی)|نه\s*این\s*که\s*فقط\s*(?:یه|یک)?\s*یادداشت|فقط\s*(?:یه|یک)?\s*یادداشت\s*(?:نشه|نشود|نمونه|نماند)|خودش\s*(?:یه|یک)\s*مسئله\S{0,2}\s*(?:جدا\s*)?(?:بشه|باشه|بشود)/;
    A.liveReqSignals = function (t) { var x = ownTx(t), nn = NOT_NOW.test(x), pu = PURSUE25.test(x); return { req: REQ_REG.test(x) || WORK_NOW.test(x) || pu, now: (WORK_NOW.test(x) || pu) && !nn, notNow: nn, pursue: pu }; };
    A.R25_QUARANTINE = Object.assign(A.R25_QUARANTINE || {}, { liveReqSignals24: function (t) { var x = ownTx(t); return { req: REQ_REG.test(x) || WORK_NOW.test(x), now: WORK_NOW.test(x) && !NOT_NOW.test(x), notNow: NOT_NOW.test(x) }; } });
    var OPEN_AFTER = "", ACT = null;
    function stampRec(r, se) {
      if (!r || !r.p || r.src || !se || !txt(r.p.statement)) return false;
      var chatMade = r.sess === se.id && (r.by === "assistant" || (r.origin && (r.origin.type === "chat" || r.origin.via === "chat")));
      if (!chatMade || (r.srcMid && r.srcMid !== "?")) return false;
      var ms = srcOfVal(se, r.p.statement, "stmt"); if (ms) { r.src = ms; r.srcMid = ms.mid; } else r.srcMid = "?";
      S.put(r); return true;
    }
    function stampSess(se) {
      if (!se || se.type !== "achat") return;
      pidsOf(se).forEach(function (pid) {
        var r = rec(pid); if (!r) return; stampRec(r, se);
        var pg = pgOf(pid), so = solOf(pg), L = live(so), u1 = so.u && so.u[1], b = so.b && so.b[1], dirty = false;
        if (u1 && u1.from === "chat" && !u1.srcSet) { u1.src = u1.src || {}; ["one", "u"].forEach(function (k) { if (txt(u1[k]) && !u1.src[k]) { var m = bestMsg(se, u1[k], true); u1.src[k] = m ? mkSrc(se.id, m, k === "one" ? "stmt" : "unknown", u1[k]) : null; } }); u1.srcSet = true; dirty = true; }
        if (L.chat && L.chat.sess === se.id && !L.chat.mid && !L.chat.srcSet && txt(L.chat.solution)) { var mc = bestMsg(se, L.chat.solution, false); if (mc) { L.chat.src = mkSrc(se.id, mc, "ans", L.chat.solution); L.chat.mid = L.chat.src.mid; } L.chat.srcSet = true; dirty = true; }
        if (b && b.done && b.from === "chat" && !b.srcSet) { b.src = b.src || {}; ["use", "glance", "chkHow"].forEach(function (k) { if (txt(b[k]) && !b.src[k]) { var mb = bestMsg(se, b[k], false); b.src[k] = mb ? mkSrc(se.id, mb, k === "use" ? "lesson" : k === "chkHow" ? "check" : "glance", b[k]) : null; } });
          b.srcSet = true; dirty = true;
          (so.lessons || []).forEach(function (lo) { var cd = lo.card && S.get(lo.card); if (cd && !cd.src && b.src.use && nz(lo.use) === nz(b.use)) { cd.src = Object.assign({}, b.src.use, { key: "card" }); S.put(cd); } }); }
        if (dirty) S.put(pg);
      });
    }
    A.liveStampSess = stampSess;
    var rawRun = AS.run;
    if (typeof rawRun === "function" && !rawRun._r20) {
      AS.run = function (actions) {
        var se = AS._turnSession, ts = turnSrc(), seen = {}; ["deadline", "card", "eprob"].forEach(function (t) { S.all(t).forEach(function (x) { seen[x.id] = JSON.stringify([x.date, x.time, x.what]); }); });
        ACT = ts; OPEN_AFTER = "";
        var pr = rawRun.apply(this, arguments);
        var fin = function (res) {
          ACT = null;
          try { var m = se && ts && ts.sess === se.id ? msgFind(se, ts.mid) : null;
            if (se && m) {
              S.all("deadline").forEach(function (x) { var sig = JSON.stringify([x.date, x.time, x.what]); if (!x.src && (!(x.id in seen) || seen[x.id] !== sig)) { x.src = mkSrc(se.id, m, "deadline", dlVal(x)); S.put(x); } });   // دورِ ۲۱ (R3e): span = بندِ خودِ او
              S.all("card").forEach(function (x) { if (!(x.id in seen) && !x.src) { x.src = mkSrc(se.id, m, "card", x.q + " " + x.a); S.put(x); } });
            }
            stampSess(se);
            /* RO3 (دورِ ۲۰، بانک #53): مدل «باز شد» را فقط از نتیجهٔ صفحه در نوبتِ بعد می‌فهمد */
            var made = se ? lives().filter(function (x) { return x.sess === se.id && !(x.id in seen); }) : [];
            if (OPEN_AFTER && rec(OPEN_AFTER)) { var st = A.state || {}, typed = st.view !== "lprob" && typeof AS.lpOnForm === "function" && AS.lpOnForm(); if (!(st.view === "lprob" && st.arg === OPEN_AFTER) && !typed) A.go("lprob", OPEN_AFTER); }
            if (made.length) { var st2 = A.state || {}; se.lpOpenNote = { list: made.map(function (x) { return { pid: x.p.id, title: x.p.title, opened: st2.view === "lprob" && st2.arg === x.p.id, dormant: !!x.dormant }; }), shown: "" }; S.put(se); }
          } catch (e) { console.warn(e); }
          OPEN_AFTER = ""; return res;
        };
        return pr && typeof pr.then === "function" ? pr.then(fin, function (e) { fin(); throw e; }) : fin(pr);
      };
      AS.run._r20 = true;
    }
    /* MT1 (دورِ ۲۰، models class 7): chat_invent فقط به خواستِ خودش (وگرنه پیشنهاد)، و «همین حالا روش کار کنیم» ⇒ live_new ِ باز؛ صدا زدنِ درونیِ chat_solved (مسئلهٔ تازهٔ بازنگری) همان می‌ماند */
    var rawInvent = AS.DO.chat_invent, INV_DEPTH = 0;
    if (typeof rawInvent === "function" && !rawInvent._r20) {
      var rawSolvedI = AS.DO.chat_solved;
      if (typeof rawSolvedI === "function") { AS.DO.chat_solved = function () { INV_DEPTH++; try { return rawSolvedI.apply(this, arguments); } finally { INV_DEPTH--; } }; Object.keys(rawSolvedI).forEach(function (k) { AS.DO.chat_solved[k] = rawSolvedI[k]; }); }
      AS.DO.chat_invent = function (a) {
        if (INV_DEPTH > 0 || (a && (a.solved === true || a.solved === "true"))) return rawInvent.apply(this, arguments);
        /* دورِ ۲۱ (R6/R9، models class 7، D·s31، C21-8, bank #133/#134/#139/#140/#180): یک دروازه برای هر دو سو (اجرا و پیش‌سنجیِ پاسخ) */
        var G = inventGate(a, AS._turnSession);
        /* دورِ ۲۳ (Q7، A23-29): live_new خودش سطرِ «🔭 مسئله ثبت شد…» را گذاشت یا در صفِ پس از نوبت (s.lpNew) نهاد ⇒ سطرِ دومِ «✓ … ساخته شد» نه — یک ساختن، یک سطر */
        if (G.k === "live") { var se23 = AS._turnSession, n23 = se23 ? (se23.msgs || []).length + (se23.lpNew || []).length : 0, rl = AS.DO.live_new({ title: a && a.title, statement: a && a.statement, kind: a && a.kind, nat: a && a.nat }); if (!rl && se23 && (se23.msgs || []).length + (se23.lpNew || []).length > n23) return ""; return rl || "✓ مسئله در «🔭 مسئله‌های من» ساخته شد و صفحه‌اش باز شد — همین حالا با هم رویش کار می‌کنیم."; }
        if (G.k === "keepback") return keepBackNew(G.pid, a, AS._turnSession);
        if (G.k === "backpend") return A.PR.backPendAdd(AS._turnSession, a);
        if (G.k === "wake") { var rw = rec(G.pid), sw = AS._turnSession; if (rw && rw.dormant && !rw.woke) { rw.woke = nowISO(); S.put(rw); } if (sw) { try { A.liveBindSession(G.pid, sw, { force: true }); } catch (e) { } S.put(sw); }
          return "✓ حدسی که در بازنگری ساختی و می‌آزمایی همان مسئلهٔ تازهٔ «" + clip(rw ? rw.p.title : "", 60) + "» است — حالا گفت‌وگو رویش است (رکوردِ دوم ساخته نشد)."; }
        if (G.k === "promote") { var pg24 = pgOf(G.pid), ch24 = ((((solOf(pg24).b || {})[1] || {}).newProbs) || []).filter(function (y) { return y.id === G.id; })[0];
          if (ch24) { ch24.t = clip(txt(a && a.statement) || ch24.t, 600); if (a && a.title) ch24.title = clip(txt(a.title), 80); S.put(pg24); }
          var np24 = A.livePromoteNew(G.pid, G.id); if (np24) { var se24 = AS._turnSession; if (se24) { try { A.liveBindSession(np24, se24, { force: true }); } catch (e) { } S.put(se24); } return "✓ حدسی که در بازنگری ساختی و می‌آزمایی حالا مسئلهٔ زنده است («" + clip((ch24 && ch24.title) || "", 60) + "») — همین حالا رویش کار می‌کنیم."; }
          return AS.DO.live_new({ title: a && a.title, statement: a && a.statement, kind: a && a.kind, nat: a && a.nat }); }
        if (G.k === "refuse") return { info: "🔭 این مسئله را ثبت نکردم، چون نخواسته بودی — اگر می‌خواهی نگهش دارم، بگو «ثبتش کن»." };
        if (G.k === "raw") return rawInvent.apply(this, arguments);
        var se = AS._turnSession, sg = A.liveReqSignals(lastUserText(se)), st0 = txt(a && a.statement);
        /* صورتِ کوتاه/خالی ⇒ همان پیامِ «ثبت نشد» ِ خودش؛ مسئله‌ای که از پیش هست ⇒ فقط پیوند (چیزی ساخته نمی‌شود) — دروازه فقط برای ساختنِ مسئلهٔ تازه */
        var ti0 = nz(a && a.title || ""), from0 = a && a.from, blv = typeof AS.boundLive === "function" ? AS.boundLive(se) : null;
        var dupOf = st0.length >= 10 && lives().some(function (x) { var t = txt(x.p.statement), tt = nz(x.p.title);
          if (nz(t) === nz(st0) || near(st0, t) || overlapN(st0, t) * 5 >= ctoks(st0).length * 4) return true;
          /* هم‌خانواده (فرزندِ همان پدر یا ساختهٔ همین سشن) با عنوانِ نزدیک‌به‌رونوشت — همان «twin» ِ a27: به‌روزرسانی، نه مسئلهٔ تازه */
          var kin = (from0 && x.origin && x.origin.id === from0) || (blv && x.origin && x.origin.id === blv.pid) || (se && (x.sess === se.id || (se.invented || []).indexOf(x.p.id) >= 0));
          return !!kin && ti0.length >= 6 && tt.length >= 6 && (ti0 === tt || ti0.indexOf(tt) >= 0 || tt.indexOf(ti0) >= 0); });
        if (st0.length < 10 || dupOf || !ACT) return rawInvent.apply(this, arguments);
        if (!sg.req) return "ثبت نشد: کاربر نخواسته مسئله ثبت شود — ثبتش را فقط پیشنهاد بده (یک جمله) و اگر خودش خواست، در نوبتِ بعد بساز";
        if (sg.now && AS.DO.live_new) { var n23b = se ? (se.msgs || []).length + (se.lpNew || []).length : 0, r0 = AS.DO.live_new({ title: a && a.title, statement: a && a.statement, kind: a && a.kind, nat: a && a.nat }); if (!r0 && se && (se.msgs || []).length + (se.lpNew || []).length > n23b) return ""; return r0 || "✓ مسئله در «🔭 مسئله‌های من» ساخته شد و صفحه‌اش باز شد — همین حالا با هم رویش کار می‌کنیم."; }
        return rawInvent.apply(this, arguments);
      };
      AS.DO.chat_invent._r20 = true;
    }
    /* دورِ ۲۱ — دروازهٔ chat_invent: raw (کوتاه/تکراری/بیرون از نوبت/مسئلهٔ برای بعد) · live («ثبتش کن» دربارهٔ همان مسئله‌ای که رویش کار می‌کند، یا «همین حالا روش کار کنیم»)
       · keepback (بی خواسته، ولی در بازنگریِ مسئلهٔ همین گفت‌وگو ⇒ مسئلهٔ تازهٔ بازنگری همان‌جا می‌ماند، بی مسئلهٔ زنده) · refuse (بی خواسته: فقط پیشنهاد) */
    var CUR_REF = /(?:همین|این|همون)\s*(?:مسئله|مساله|معما|سوال|سؤال|تصمیم|موضوع|مورد)|(?:^|\s)(?:اینو|اینها|اینا|همینو|همینا|اینم)(?:\s|$)/, OTHER_REF = /(?:یه|یک)\s*(?:مسئله|مساله|معما|سوال|سؤال)(?:\s*ی)?\s*(?:دیگه|دیگر|تازه|جدید)|مسئله(?:\s*ی)?\s*(?:دیگه|دیگر)/;   // متنِ نرمال: نیم‌فاصله ⇒ فاصله
    var TESTS24 = /(?:چک|امتحان|حساب|وارسی|آزمون)(?:ش|شون|اش)?\s*(?:کردم|کردیم)|(?:بذار|بزار|بگذار|می‌?\s*خوام)\s*(?:امتحان|چک|حساب|وارسی)(?:ش)?\s*کنم|تاش(?:و|ون)?\s*(?:رو\s*)?(?:چک|امتحان|حساب)\s*کردم/, OWNCONJ24 = /(?:^|\s)(?:حدس(?:م|ِ?\s*من)|فکر\s*کنم)(?![آ-ی])|(?:خودم|من)\s+[^.!؟?]{0,60}(?:ساختم|درست\s*کردم)/;
    var SEP28 = /(?:^|\s)(?:جدا(?:ست|ئه|یه|ه)?|جداگانه(?:ست|ه)?|یه\s*چیزِ?\s*جدا)(?![آ-ی])|(?:یه|یک)\s*(?:مسئله|مساله|معما|سوال|سؤال)(?:\s*(?:ی|ٔ|‌ی))?\s*(?:دیگه|دیگر)(?![آ-ی])/, WANT28 = /می\s*‌?\s*خوام\s+[^.!؟?]{0,30}(?:حل|کار|درست)\s*(?:کنم|کنیم)|(?:بیا|بریم)\s+[^.!؟?]{0,20}(?:حل|روش)/;
    function herTests24(x, st0) { if (!AS.DO.live_new || !OWNCONJ24.test(x) || !TESTS24.test(x)) return false; var u = ctoks(st0).filter(function (w, i, X) { return X.indexOf(w) === i; }); return u.length >= 3 && overlapN(st0, x) / u.length >= 0.6; }
    function inventGate(a, se) {
      var st0 = txt(a && a.statement), ut = lastUserText(se), sg = A.liveReqSignals(ut), x = ownTx(ut);
      var ti0 = nz(a && a.title || ""), from0 = a && a.from, blv = typeof AS.boundLive === "function" ? AS.boundLive(se) : null;
      var dupOf = st0.length >= 10 && lives().some(function (y) { var t = txt(y.p.statement), tt = nz(y.p.title);
        if (nz(t) === nz(st0) || near(st0, t) || overlapN(st0, t) * 5 >= ctoks(st0).length * 4) return true;
        var kin = (from0 && y.origin && y.origin.id === from0) || (blv && y.origin && y.origin.id === blv.pid) || (se && (y.sess === se.id || (se.invented || []).indexOf(y.p.id) >= 0));
        return !!kin && ti0.length >= 6 && tt.length >= 6 && (ti0 === tt || ti0.indexOf(tt) >= 0 || tt.indexOf(ti0) >= 0); });
      if (st0.length < 10 || dupOf || !ACT) return { k: "raw" };
      var bp = se && se.lprob && rec(se.lprob) ? se.lprob : blv && blv.pid && rec(blv.pid) ? blv.pid : "";
      var inBack = !!bp && (function () { var so = solOf(pgOf(bp)), L = live(so), ph = phaseOf(so); return ph === "b" || ph === "done" || L.state === "solved" || !!(so.b && so.b[1] && so.b[1].done); })();
      /* دورِ ۲۴ (R7، C24-5): حدسی که خودش در بازنگری ساخت و همین حالا می‌آزماید («حدسم اینه که … سه تاشو چک کردم») کارِ زندهٔ اوست ⇒ مسئلهٔ زنده (مربی بی مسئله نمی‌ماند)؛
         (D24-4) یک منبع برای «ثبت شد/نشد»: مسئلهٔ تازهٔ بازنگریِ گفت‌وگو که صفحه نگهش می‌دارد (s.backPend، a41) «رد» نیست — پیش‌سنجیِ پاسخ هم همین را می‌بیند */
      if (!sg.req && herTests24(x, st0)) {
        /* همان فرزندِ بازنگری که پیش‌تر نگه داشته شد (بازگفتِ آن) ⇒ همان یکی زنده می‌شود، نه رکوردِ دوم (E7 ِ دورِ ۴ ⇐ R24 R7) */
        /* فرزندِ خفتهٔ همین بازنگری (مسئلهٔ تازه‌ای که chat_solved با newProb ساخت) با صورتِ هم‌پوشان ⇒ همان یکی بیدار و به گفت‌وگو بسته می‌شود */
        if (inBack) { var kin24 = lives().filter(function (y) { return y.origin && y.origin.id === bp && overlapN(st0, y.p.statement) >= 2; }).sort(function (u, v) { return overlapN(st0, v.p.statement) - overlapN(st0, u.p.statement); })[0];
          if (kin24) return { k: "wake", pid: kin24.p.id }; }
        if (inBack) { var N24 = (((solOf(pgOf(bp)).b || {})[1] || {}).newProbs || []).filter(function (y) { return y && !y.pid; }), best24 = null, bn24 = 0;
          N24.forEach(function (y) { var n = overlapN(st0, y.t); if (n > bn24) { bn24 = n; best24 = y; } });
          if (best24 && bn24 >= 2) return { k: "promote", pid: bp, id: best24.id }; }
        return { k: "live" };
      }
      /* دورِ ۲۸ (story R5، C97؛ B28·D10 oB1 c21 «یه مسئله‌ی دیگه هم دارم که به همین بیداری ربط داره ولی جداست: … می‌خوام اینم حل کنم»): مسئله‌ای که خودش «جدا» یا «یه مسئلهٔ دیگه»
         می‌خواندش رکورد و دفترِ خودش را می‌گیرد («تازه/جدید» ِ بازنگری نه — همان R9 ِ دورِ ۲۱: مسئلهٔ تازهٔ بازنگری در بازنگری می‌ماند) — هرگز یادداشتِ بازنگریِ مسئلهٔ بسته (keepback) یا گامِ دفترِ دیگری نیست؛ «می‌خوام … حل کنم» ⇒ همین حالا زنده */
      if (!sg.req && SEP28.test(x)) return { k: AS.DO.live_new && WANT28.test(x) ? "live" : "raw" };
      if (!sg.req && !inBack && A.PR && A.PR.backPendOk && A.PR.backPendOk(se, a)) return { k: "backpend" };
      if (!sg.req) return inBack ? { k: "keepback", pid: bp } : { k: "refuse" };
      if (sg.notNow || OTHER_REF.test(x)) return { k: "raw" };   // «برای بعد» یا «یه مسئلهٔ دیگه» ⇒ همان نگه‌داشتن برای بعد
      if (sg.now) return { k: "live" };
      /* «ثبتش کن/ثبت کن» دربارهٔ همان مسئله‌ای که رویش کار می‌کند ⇒ مسئلهٔ زندهٔ باز (models class 7) — اشاره («همین مسئله/اینو») یا صورتی که از حرف‌های همین گفت‌وگوست */
      var recent = umsgs(se).slice(-8, -1).map(function (m) { return m.text; }).join(" "), ov = ctoks(st0).length ? overlapN(st0, recent) / ctoks(st0).filter(function (w, i, X) { return X.indexOf(w) === i; }).length : 0;
      if (AS.DO.live_new && !inBack && (CUR_REF.test(x) || ov >= 0.5)) return { k: "live" };
      return { k: "raw" };   // خواستهٔ صریح (در بازنگری هم) ⇒ همان ساختنِ مسئلهٔ تازهٔ خفته
    }
    A.liveInventGate = function (a, sid) { return inventGate(a, sid ? S.get(sid) : AS._turnSession); };
    /* دورِ ۲۱ (R9، D·s31، bank #180/#184/#187/#188/#192/#194): مسئله‌های تازه‌ای که در بازنگری ساخت در خودِ بازنگری می‌مانند (b.newProbs) — بی مسئلهٔ زنده و بی باز شدنِ خودکار */
    function keepBackNew(pid, a, se) {
      var pg = pgOf(pid), so = solOf(pg), B = so.b = so.b || {}, b = B[1] = B[1] || {}, st = txt(a && a.statement), ti = clip(txt(a && a.title) || firstSentence(st), 80);
      if (!st) return "";
      var N = b.newProbs = b.newProbs || [];
      if (N.some(function (x) { return tokz(x.t).map(nz).join(" ") === tokz(st).map(nz).join(" "); }))   /* همان متن (یک عدد فرق ⇒ مسئلهٔ دیگری) */ return { info: "🔭 این مسئلهٔ تازه پیش‌تر در بازنگریِ «" + clip(rec(pid).p.title, 50) + "» مانده بود." };
      N.push({ id: "np" + (N.length + 1), t: clip(st, 600), title: ti, at: nowISO(), src: se ? A.liveSrc(se.id, null, "newprob", st) : null }); S.put(pg);
      return { info: "🔭 در بازنگریِ «" + clip(rec(pid).p.title, 50) + "» نگه داشتم: «" + clip(ti, 60) + "» (مسئلهٔ زنده ساخته نشد؛ هر وقت خواستی از پروندهٔ همان مسئله «باز کن»)." };
    }
    A.liveKeepBackNew = function (pid, st, title, sid) { return keepBackNew(pid, { statement: st, title: title }, sid ? S.get(sid) : null); };
    /* ارتقا به مسئلهٔ زنده فقط با انتخابِ خودش */
    A.livePromoteNew = function (pid, id) {
      var pg = pgOf(pid), so = solOf(pg), b = so.b && so.b[1], x = b && (b.newProbs || []).filter(function (y) { return y.id === id; })[0]; if (!x || x.pid) return x ? x.pid : "";
      var r = create(x.title || firstSentence(x.t), x.t, "", { origin: { type: "lprob", id: pid } }); x.pid = r.p.id; x.promotedAt = nowISO(); L0push(so, r.p.id); S.put(pg); return r.p.id;
    };
    function L0push(so, id) { var L = live(so); L.made = (L.made || []).concat([id]); }

    /* دورِ ۲۱ (R6، N4/C21-8، bank #138/#139): کنشی که صفحه رد می‌کند (chat_invent ِ بی‌خواسته، موعدِ ناخوانا/گذشته) — او فقط یک سطرِ ساده می‌بیند (سطرِ کنش)،
       و پاسخی که آن را «انجام‌شده» گفته بود یک بار بازنویسی می‌شود (همان سازوکارِ بازنویسیِ a26)؛ یادداشتِ خطاب به مدل هرگز به او نشان داده نمی‌شود */
    var CLAIM_KEEP = /(?:ثبت|یادداشت|ذخیره)(?:ش|اش)?\s*(?:کردم|شد|می\s*کنم)|نگه(?:ش)?\s*(?:می\s*دارم|داشتم)|یادت\s*می\s*(?:ندازم|اندازم)|یادآور(?:ی)?\s*(?:گذاشتم|می\s*گذارم|ثبت)|(?:ساختم|اضافه\s*کردم)/;
    function preRefusals(o) {
      var se = AS._turnSession, out = []; if (!o || !Array.isArray(o.actions)) return out;
      o.actions.forEach(function (a) { if (!a || typeof a !== "object") return;
        if (a.do === "chat_invent" && !(a.solved === true || a.solved === "true")) { var was = ACT; if (!ACT) ACT = { pre: true }; try { var G = inventGate(a, se); if (G.k === "refuse") out.push("chat_invent «" + clip(a.title || a.statement, 60) + "» ثبت نمی‌شود: کاربر نخواسته بود مسئله‌ای ثبت شود — فقط یک جمله پیشنهاد بده که اگر خواست بگوید «ثبتش کن»"); } finally { ACT = was; } }
        if (a.do === "deadline") { var why = AS.deadlineRefusal ? AS.deadlineRefusal(a) : ""; if (why) out.push("deadline «" + clip(a.what, 60) + "» ثبت نمی‌شود: " + why + " — از کاربر تاریخِ درست را بپرس و نگو یادآور گذاشتی"); }
      });
      return out;
    }
    var rawCheck = AS.replyCheck;
    if (!AS._r21check) { AS._r21check = true;
      AS.replyCheck = function (o, opts) {
        var w = rawCheck ? rawCheck.apply(this, arguments) : ""; if (w) return w;
        try { var R = preRefusals(o); if (R.length && CLAIM_KEEP.test(nz(String((o && o.reply) || "")).replace(/‌/g, " "))) return "[سامانه: " + R.join(" · ") + ". پاسخت آن را انجام‌شده گفته بود — reply را کوتاه بازنویسی کن (کنش‌ها همان می‌مانند و صفحه خودش یک سطرِ ساده به کاربر نشان می‌دهد).]"; } catch (e) { console.warn(e); }
        return "";
      };
    }
    /* دورِ ۲۱ (R6، N3، bank #137/#145): همان پیوستی که مدل پس از بازخوانی گفت دریافت نکرد دوباره خواسته شد ⇒ صفحه دوباره نمی‌فرستد و به او صادقانه می‌گوید */
    var NOGOT = /(?:دریافت|دستم\s*به|به\s*دستم)\s*(?:ن(?:کردم|رسید|شد))|نرسید|(?:نمی\s*بینم|ندیدم)\s*(?:فایل|پیوست|محتوا)?|(?:فایل|پیوست|محتوا)(?:ی)?\s*(?:را|رو)?\s*(?:ندارم|نیست|خوانده\s*نشد|باز\s*نشد)|خوانده\s*نشد/;
    var rawFix = AS.replyFix;
    if (!AS._r21fix) { AS._r21fix = true;
      AS.replyFix = function (o) {
        var r = rawFix ? rawFix.apply(this, arguments) : undefined;
        try { var s0 = AS._turnSession; if (s0 && o) { var RR = s0.rereadLog = s0.rereadLog || {}, said = NOGOT.test(nz(String(o.reply || "")).replace(/‌/g, " "));
          if (said) Object.keys(RR).forEach(function (id) { if (RR[id] && RR[id].n) RR[id].noGot = true; });
          if (Array.isArray(o.reread) && o.reread.length) { var stop = [];
            o.reread = o.reread.filter(function (id) { var e = RR[id]; if (e && e.noGot) { stop.push(id); return false; } RR[id] = { n: (e ? e.n : 0) + 1, at: nowISO(), noGot: false }; return true; });
            if (stop.length) { var nm = stop.map(function (id) { var f = (s0.files || []).filter(function (y) { return String(y.id) === String(id); })[0]; return f ? f.name : String(id); });
              s0.rereadStop = (s0.rereadStop || []).concat(nm).slice(-10);
              s0.msgs.push({ role: "sys", at: nowISO(), text: "📎 «" + nm.join("»، «") + "» خوانده نشد و صفحه دوباره نمی‌فرستدش — اگر لازم است، همان فایل را دوباره بارگذاری کن یا متنش را این‌جا بچسبان." }); S.put(s0); } } } } catch (e) { console.warn(e); }
        return r;
      };
    }
    /* دورِ ۲۱ (R9 + R3h، B·s19، bank #76/#182/#183/#186/#190/#191/#193/#195): اندازه‌هایی که او از خودش گزارش می‌کند (وزن و مانندش) رکورد می‌شوند —
       روی همان پیام (m.pts، تا نمودارِ زیرِ حباب از رکورد کشیده شود و اصلاح به آن برسد) و در دفترِ سشن (mlog، با تاریخِ همان روز). وزنِ کسِ دیگر، فرض («اگه … بشم»)
       و واحدِ ناهم‌جنس (پوند کنارِ کیلو) هرگز بی‌صدا قاطی نمی‌شوند. */
    var MEAS_OWN = /(?:^|\s)وزن(?:م|\s*من)(?=\s|$|[،,:])/, MEAS_OTHER = /(?:^|\s)وزن(?:ِ)?\s*(?!من)(?:بابا|مامان|پدر|مادر|خواهر|برادر|همسر|شوهر|زن|بچه|دوست|[ء-ی]{2,}(?:م|ش|ت))[ء-ی]*/, MEAS_HYPO = /(?:^|\s)(?:اگه|اگر|فرض\s*کن)(?:\s|$)/;
    var MEAS_PAIR = /(هفته|روز|ماه|جلسه)(?:‌?ی|ِ)?\s*([0-9۰-۹]{1,3})\s*[:：]?\s*([0-9۰-۹]{1,3}(?:[.٫][0-9۰-۹]+)?)(\s*و\s*نیم)?/g;
    function numOf(t, half) { var v = parseFloat(nz(t).replace("٫", ".")); return isNaN(v) ? null : v + (half ? 0.5 : 0); }
    function measParse(t) {
      var x = String(t || ""), z = nz(x); if (MEAS_HYPO.test(z) || (MEAS_OTHER.test(z) && !MEAS_OWN.test(z))) return null;
      var unit = /پوند|lb/.test(z) ? "lb" : "kg", pts = [], mm; MEAS_PAIR.lastIndex = 0;
      while ((mm = MEAS_PAIR.exec(x))) { var y = numOf(mm[3], !!mm[4]); if (y != null) pts.push({ x: mm[1] + " " + nz(mm[2]), y: y, raw: mm[3] + (mm[4] || "") }); }
      if (pts.length >= 2) return { what: /وزن|کیلو|kg|پوند/.test(z) ? "وزن" : "اندازه", unit: unit, pts: pts };
      /* دورِ ۲۲ (P3، B·D16 s19 «وزنم هر دو هفته: ۷۸، ۷۷٫۲، ۷۶٫۵، ۷۵٫۱، ۷۴»): فهرستِ اندازه‌های خودش پس از «:» هم رکورد است — تا اصلاحِ «۷۴٫۵ نه ۷۴» به آن برسد */
      var lm = /(وزن(?:م|\s*من)?|قد(?:م)?|اندازه(?:‌ها)?)([^:：\n]{0,30})[:：]\s*((?:[0-9۰-۹]{1,3}(?:[.٫][0-9۰-۹]+)?\s*[،,]\s*){2,}[0-9۰-۹]{1,3}(?:[.٫][0-9۰-۹]+)?)/.exec(x);
      if (lm) { var per = /هر\s*دو\s*هفته/.test(nz(lm[2])) ? 2 : /هر\s*هفته/.test(nz(lm[2])) ? 1 : 0, L0 = lm[3].split(/\s*[،,]\s*/).filter(Boolean);
        L0.forEach(function (rw, i) { var y2 = numOf(rw, false); if (y2 != null) pts.push({ x: per ? "هفتهٔ " + fa(per * i) : "اندازهٔ " + fa(i + 1), y: y2, raw: rw.trim() }); });
        if (pts.length >= 2) return { what: /وزن/.test(lm[1]) ? "وزن" : "اندازه", unit: unit, pts: pts }; }
      var one = /وزن(?:م|\s*من)\s*(?:امروز|الان|امشب|این\s*هفته)?\s*(?:شد|شده|هست|است|ـه)?\s*([0-9۰-۹]{2,3}(?:[.٫][0-9۰-۹]+)?)(\s*و\s*نیم)?/.exec(z);
      if (one) { var y1 = numOf(one[1], !!one[2]); if (y1 != null) return { what: "وزن", unit: unit, pts: [{ x: A.fdate(A.today()), d: A.today(), y: y1, raw: one[1] + (one[2] || "") }] }; }
      return null;
    }
    A.liveMeasParse = measParse;
    function measBook(se, m) {
      if (!se || !m || m.ptsAt || sysTurn(m.text)) return; m.ptsAt = nowISO(); var P = measParse(m.text); if (!P) return;
      var id = msgId(m), day = String(m.at || nowISO()).slice(0, 10);
      if (P.pts.length >= 2) m.pts = P.pts.map(function (p) { return { x: p.x, y: p.y, raw: p.raw }; });
      var lg = S.all("mlog", function (r) { return r.sess === se.id && r.what === P.what && r.unit === P.unit; })[0] || { id: A.uid("ml"), type: "mlog", sess: se.id, what: P.what, unit: P.unit, pts: [] };
      P.pts.forEach(function (p) { if (lg.pts.some(function (q) { return q.mid === id && q.x === p.x; })) return; lg.pts.push({ x: p.x, y: p.y, raw: p.raw, d: p.d || day, mid: id, src: mkSrc(se.id, m, "measure", p.raw) }); });
      var other = S.all("mlog", function (r) { return r.sess === se.id && r.what === P.what && r.unit !== P.unit; })[0];
      if (other && !lg.mixNoted) { lg.mixNoted = true; se.msgs.push({ role: "sys", at: nowISO(), text: "⚖ این وزن با «" + (P.unit === "lb" ? "پوند" : "کیلو") + "» آمد و دفترِ پیشین با «" + (P.unit === "lb" ? "کیلو" : "پوند") + "» است — جدا نگه داشتم، قاطی نکردم." }); }
      S.put(lg); S.put(se);
    }
    A.liveMeasBook = function (sid, ref) { var se = S.get(sid), m = se && msgFind(se, ref); if (m) measBook(se, m); };
    A.liveMeasLog = function (sid) { return S.all("mlog", function (r) { return r.sess === sid; }); };
    var rawPrompt21 = AS.prompt;
    if (typeof rawPrompt21 === "function" && !rawPrompt21._meas21) {
      AS.prompt = function (s, msg) { try { var U0 = umsgs(s), m = U0[U0.length - 1]; if (m && !m.ptsAt && String(msg) === String(m.text)) measBook(s, m); } catch (e) { console.warn(e); } return rawPrompt21.apply(this, arguments); };
      AS.prompt._meas21 = true; Object.keys(rawPrompt21).forEach(function (k) { if (!(k in AS.prompt)) AS.prompt[k] = rawPrompt21[k]; });
    }
    AS.promptHooks.push(function (s) { var N = s && s.rereadStop; if (!N || !N.length) return ""; var x = N.slice(); s.rereadStop = []; return "- پیوستِ «" + x.join("»، «") + "» خوانده نشد و صفحه دوباره نمی‌فرستدش؛ reread ِ همان را نده — صادقانه بگو و بخواه دوباره بارگذاری‌اش کند."; });
    /* گزارشِ اصلاحِ مدل در سشنی که مسئلهٔ زنده ندارد: رکوردهای سطحِ سشن (موعد، کارت) هم پیرو می‌شوند (یک موتور؛ دوباره‌اعمال بی‌اثر است) */
    var rawCS20 = AS.DO.coach_state;
    if (typeof rawCS20 === "function" && !rawCS20._r20live) {
      AS.DO.coach_state = function (a) {
        var out = rawCS20.apply(this, arguments);
        try { var se = AS._turnSession, rt = a && (a.retract || null); if (se && rt) (Array.isArray(rt) ? rt.slice(0, 3) : [rt]).forEach(function (x) { if (x && typeof x === "object") A.liveRetractSess(se.id, x, lastUserText(se)); }); } catch (e) { console.warn(e); }
        /* دورِ ۳۵ (take35، B34·D4): پایانِ بازهٔ اصلاح پس از پیروِ سشن (نشانِ «⟳ کهنه» ِ 📜 همین‌جا گذاشته می‌شود) */
        try { if (se && rt && AS.stampT1_35) AS.stampT1_35(se); } catch (e) { }
        return out;
      };
      Object.keys(rawCS20).forEach(function (k) { AS.DO.coach_state[k] = rawCS20[k]; }); AS.DO.coach_state._r20live = true;
    }
    if (typeof AS.solvingCtx === "function") {
      /* معلمِ عامِ حل مرحله را از شبیه‌ساز می‌خواند؛ مسئلهٔ زنده قلابِ خودش را دارد (پایین) — دو معلم با دو مرحله هم‌زمان نه */
      var rawCtx = AS.solvingCtx;
      AS.solvingCtx = function (s) { var c = rawCtx.apply(this, arguments); if (c && c.p && c.p.live) return null; var st = A.state || {}; if (st.view === "lprob") return null; return c; };
    }
    /* ---------- دورِ ۱۹ (RN2b، DECISIONS_R19؛ B·D1 s19، C·X2 s22/s23): سطرِ «پیش از حل شد» به نوعِ هر مورد ----------
       پیش‌تر هر موردِ غیرِ کمکی «گامِ شهودیِ ثابت‌نشده» خوانده می‌شد و «مسئلهٔ کمکی حل شد ≠ مسئلهٔ اصلی حل شد» در هر نوبت می‌آمد — حتی برای گامِ رژیم یا
       قرار با سرایدار، بی هیچ مسئلهٔ کمکی. حالا: مسئلهٔ کمکی ⇒ «پلِ برگشت …»، گامِ شهودی ⇒ «گامِ شهودیِ ثابت‌نشده …»، گامِ واقعیِ بی‌نتیجه ⇒ «گامِ واقعیِ باز
       … نتیجه‌اش هنوز گفته نشده» — و گامِ واقعی فقط هنگامِ بستن («✅ حل شد» زده شد یا خودش در پیام گفت حل/تمام شد) یا وقتی همین پیام درباره‌اش است. هشدارِ
       کمکی فقط هنگامِ بستن و فقط وقتی مسئلهٔ کمکیِ باز هست؛ صفحه نمی‌داند آن مسئلهٔ کمکی حل شد یا نه، پس هشدار شرطی است («اگر …»). */
    var CLOSE_MSG = /(?:^|[\s،,.!])(?:حل\s*شد|تموم(?:ه|\s*شد)|تمام\s*(?:شد|است)|بستمش)(?=[\s.!؟?،,]|$)/;
    function closingNow(cl, msg) { return !!cl && (cl.state === "closing" || cl.state === "review" || CLOSE_MSG.test(norm(String(msg || "")))); }
    function aboutStep(msg, t) { var tt = toks(msg); return toks(t).filter(function (w) { return w.length >= 3; }).some(function (w) { return hit(w, tt); }); }
    function gateShown(G, closing, msg) { return (G || []).filter(function (x) { return x.k !== "step" || closing || aboutStep(msg, x.t); }); }
    function gateNames(G, closing, msg, st) { return gateShown(G, closing, msg).some(function (x) { return x.k === "step" && x.t === st.text; }); }
    function gateLine(G, closing, msg) {
      var S0 = gateShown(G, closing, msg); if (!S0.length) return "";
      var hasAux = S0.some(function (x) { return x.k === "aux"; }), hasIntu = S0.some(function (x) { return x.k === "intuitive"; });
      return "- پیش از «حل شد» باز مانده: " + S0.map(function (x) {
        return x.k === "aux" ? "پلِ برگشت از مسئلهٔ کمکیِ «" + clip(x.t, 50) + "» (حلِ آن چطور به حلِ مسئلهٔ اصلی رسید؟)" : x.k === "intuitive" ? "گامِ شهودیِ ثابت‌نشدهٔ «" + clip(x.t, 50) + "» (هنوز برهان ندارد)" : "گامِ واقعیِ بازِ «" + clip(x.t, 50) + "» (نتیجه‌اش هنوز گفته نشده" + (closing ? " — هنگامِ بستن نتیجه‌اش پرسیده می‌شود" : "") + ")";
      }).join("، ") + "." + (closing && hasAux ? " اگر مسئلهٔ کمکی را حل کرده‌ای: مسئلهٔ کمکی حل شد ≠ مسئلهٔ اصلی حل شد." : "") + (closing && hasIntu ? " شهود ≠ برهان: گامِ شهودی یا ثابت می‌شود یا آگاهانه شهودی می‌ماند." : "");
    }
    function gateLineR18(G) {   // قرنطینه (دورِ ۱۹، RN2b): هر موردِ غیرِ کمکی «گامِ شهودیِ ثابت‌نشده» و هشدارِ «مسئلهٔ کمکی حل شد ≠ …» در هر نوبت
      return (G || []).length ? "- پیش از «حل شد» باز مانده: " + G.map(function (x) { return (x.k === "aux" ? "پلِ برگشت از مسئلهٔ کمکیِ «" : "گامِ شهودیِ ثابت‌نشدهٔ «") + clip(x.t, 50) + "»"; }).join("، ") + " — مسئلهٔ کمکی حل شد ≠ مسئلهٔ اصلی حل شد." : "";
    }
    A.LIVE_R19_QUARANTINE = Object.assign(A.LIVE_R19_QUARANTINE || {}, { gateLine: gateLineR18 });
    var RULES = "# مسئلهٔ واقعیِ حل‌نشده («🔭 مسئلهٔ حل‌نشدهٔ خودم»)\n- اگر کاربر مسئلهٔ واقعیِ بازی آورد که پاسخش را نمی‌داند (تصمیم، پروژه، پرسشِ فکری، یا مسئلهٔ ریاضی/معمایی که هنوز حل نکرده) و می‌خواهد حلش کند، با {\"do\":\"live_new\",\"title\":\"…\",\"statement\":\"عینِ حرفِ خودش\",\"nat\":\"life|practical|objective\"} ثبتش کن و او را با {\"do\":\"go\",\"view\":\"lprob\",\"arg\":\"<شناسه>\"} به صفحه‌اش ببر (شناسه را در نوبتِ بعد از «مسئلهٔ زندهٔ این سشن» بخوان) — یا او را به «مسئله‌های بزرگ › 🔭 مسئلهٔ حل‌نشدهٔ خودم» ببر.\n- حلش نکن و تصمیم را جای او نگیر؛ هیچ فیلدِ فهم، داده، پیش‌بینی، نتیجه یا بازنگری را پر نکن (data-own). هر نوبت فقط یک پرسش، از کلی به خاص.";
    /* فقط وقتی خودِ کاربر از یک تصمیم یا مسئلهٔ بازِ زندگی‌اش می‌گوید — نه «فونتِ صفحه ریز است»، نه «کارتِ مرور حل نشده» */
    var LIVE_RE = /نمی[‌\s]?(?:دونم|دانم)\s*(?:چی[‌\s]?کار|چه[‌\s]*کار|کدوم|کدام)\s*(?:کنم|رو|را|بکنم|انتخاب)|(?:باید|می[‌\s]?خوام|می[‌\s]?خواهم)\s*(?:یه|یک)?\s*تصمیم\s*(?:بگیرم|بگیریم)|بین\s+[^.؟?]{2,60}\s+(?:انتخاب\s*کنم|تصمیم\s*بگیرم)|(?:بپذیرم|قبول\s*کنم|برم|بمونم|بمانم)\s*یا\s*(?:نه|نپذیرم|بمونم|بمانم|برم)|مسئله(?:‌ای)?\s+(?:تو|در)\s+زندگی(?:‌ام|م)?|گیر\s*کرده‌?ام\s*(?:سرِ|سر|توی|در)\s*(?:تصمیم|انتخاب|پروژه)|(?:^|\s)[بن][ء-یپچژکگ]{1,12}م\s+یا\s+(?:نه|[بن]?[ء-یپچژکگ]{1,12}م)(?![ء-یپچژکگ])|جا\s*(?:می[‌\s]?شه|می[‌\s]?شود|می[‌\s]?گیره)\s*یا\s*نه|(?:چند|چقدر|چه\s*قدر)\s*(?:تا\s*)?ب[ء-یپچژکگ]{2,12}م(?![ء-یپچژکگ])/;
    AS.promptHooks = AS.promptHooks || [];
    /* E5/E8 (دورِ ۴): گیرِ کاربر در همین نوبت؛ ضرب‌المثلِ خودِ کاربر (s35)؛ سطرهای کتاب برای هر مرحله از پوششِ تور (coverage: A263/B188 پارادوکسِ مخترع،
       A038/B051 به تعریف برگرد، C145/B162/A269 اکتشافی را ناتمام برچسب بزن، C168 قارچ‌ها خوشه‌ای) — فقط در قلاب، پرامپتِ سامانه دست نمی‌خورد */
    var STUCK_L = /گیر\s*(?:کرد|افتاد)|نمی\s*(?:دونم|دانم)|جلو\s*نمی\s*(?:رم|روم|ره)|به\s*جایی\s*نمی|راهی\s*نیست|هیچ\s*کاری\s*نمی|جور\s*نمی\s*(?:شه|شود|ده)|نمی\s*تونم\s*ادامه|نتونستم|نتوانستم|باز\s*(?:هم\s*)?نشد|کم\s*آوردم|از\s*پسش\s*بر\s*نمیام/;
    /* دورِ ۹ (s35x): «گفتن/می‌گن» ِ گزارشِ عادی («گفتن سطل‌ها کمه») ضرب‌المثل نیست — فقط با نشانهٔ صریح (به قول، ضرب‌المثل، مثلِ معروف) یا نقلِ داخلِ گیومه */
    var OWN_PROV = /(?:به\s*قولِ?|ضرب\s*المثل|مثلِ?\s*معروف|(?:می\s*گن|میگن|گفته\s*اند)\s*[«"“])[^.؟?!\n]{3,80}|آب\s*که\s*از\s*سر\s*گذشت[^.؟?!\n]{0,40}|کار\s*از\s*کار\s*گذشت[^.؟?!\n]{0,30}/;
    var BOOK_L = { p: "پارادوکسِ مخترع — گاهی مسئلهٔ کلی‌تر (طرحِ بلندپروازانه‌تر) آسان‌تر است؛ اگر همین را نمی‌توانی، کلی‌ترش را بیازما · به تعریف‌ها برگرد — واژهٔ کلیدیِ مبهم را با تعریفش جایگزین کن؛ عنصرهای تازه از همان می‌آیند.",
      c: "استدلالِ اکتشافی (شهود، قیاس، استقرا) داربست است، نه برهان — هنگامِ اجرا فقط گامِ قطعی را بپذیر و هر گامِ اکتشافی را «ناتمام» برچسب بزن؛ هرگز آن را برهانِ کامل نفروش.",
      b: "قارچ‌ها خوشه‌ای می‌رویند — پس از حل، دنبالِ مسئله‌های همسایه بگرد · استدلالی که فقط اکتشافی بود را «ناتمام» نام ببر، نه «اثبات شد»." };
    /* سشنی که مسئلهٔ زندهٔ باز دارد، قاعدهٔ «بساز» را دوباره نمی‌گیرد (دورِ ۲، s26: قاعده‌ها دوباره تزریق می‌شد و مسئلهٔ تکراری ساخته می‌شد) */
    AS.promptHooks.push(function (s, msg) { if (A.liveSessionPid(s)) return ""; var recent = [String(msg || "")].concat(((s && s.msgs) || []).filter(function (m) { return m.role === "user"; }).slice(-4).map(function (m) { return m.text; })).join(" "); return LIVE_RE.test(recent) ? RULES : ""; });
    AS.promptHooks.push(function (s, msg) {
      var st = A.state || {}, onPage = st.view === "lprob" || (st.view === "e_prob" && rec(st.arg)), bp = A.liveSessionPid(s);
      /* دورِ ۲۵ (P5، B25·D12): پس از «یه مسئلهٔ دیگه هم دارم …» کانونِ نوبت مسئلهٔ تازهٔ گفت‌وگوست — صفحهٔ بازِ مسئلهٔ پیشین بلوکِ «مسئلهٔ زندهٔ این سشن» نمی‌آورد (a45 ST.keepSplit) */
      try { if (onPage && A.STORY && A.STORY.keepSplit && A.STORY.keepSplit(s, st.arg)) onPage = false; } catch (e) { }
      var pid = onPage ? st.arg : bp || (s && s.lprob), r = rec(pid); if (!r) return "";
      var pg = pgOf(pid), so = solOf(pg), ph = storyPh(r, so);   // دورِ ۲۴ (R2): مرحلهٔ بلوک = مرحلهٔ داستان (A.liveStoryPhase)، نه فرم
      if (ph === "done") return "";   // مسئلهٔ بسته‌شده دیگر «مسئلهٔ زندهٔ این سشن» نیست
      /* دورِ ۲ (R1/R2): سشنی که به این مسئله بسته است (ساختنِ آن در همین سشن، یا رفتن به صفحه‌اش) همیشه این بلوک را می‌گیرد — بی شرطِ واژهٔ مشترک.
         فقط سشنِ نابسته‌ای که پیشینه دارد هنوز به «دو واژهٔ مشترک» نیاز دارد. */
      if (!onPage && bp !== pid) { var mt0 = toks(msg), pt = toks([r.p.title, r.p.statement, (uOf(so) || {}).u].join(" ")); if (mt0.filter(function (w) { return hit(w, pt); }).length < 2) return ""; }
      var nat = natOf(so, r), ki = A.liveKindInfo(pid), cl = A.liveClosure(pid), L0 = live(so), u0 = uOf(so) || {};
      var Q = phaseQs(r, so, ph);
      /* دورِ ۳۱ (stage، C209 — B31·D22 aB4 p8): پرسشِ «جواب را در شرط جای‌گذاری کن» پس از وارسیِ خودِ او (حکمِ «وارسی شد» ِ بستن، همین پیام، یا a45 ST.checked209) پاسخ گرفته است */
      var chkAns31 = function (x) { try { var ST31 = A.STORY || {}; if (!(ST31.chkQ209 && ST31.chkQ209(x))) return false; var bb = (so.b && so.b[1]) || {};
        return !!((bb.verdict === "verified" && (bb.chkMsgs || []).length) || (ST31.chkText209 && ST31.chkText209(msg)) || (ST31.checked209 && ST31.checked209({ pid: pid }))); } catch (e) { return false; } };
      var tu = (s && (s.lpTutor = s.lpTutor || {})) || {}, k = pid + "|" + ph, mt = String(msg || "").trim();
      if (mt && !/^\[سامانه/.test(mt) && tu.last !== mt) { tu[k] = tu.last == null || tu.ph !== k ? (tu[k] || 0) : (tu[k] || 0) + 1; tu.last = mt; tu.ph = k; }
      /* پرسشِ پیشنهادی: همان که A.liveCoach می‌دهد (هم‌گام با صفحه؛ پرسشِ پاسخ‌گرفته در صفحه نه) */
      var askedS = ((s && s.msgs) || []).filter(function (m) { return m && m.role === "ai"; }).map(function (m) { return String(m.text || ""); }), askedQ = Q.concat(ph === "u" ? [Q_WHOLE] : []).filter(function (x) { return askedS.some(function (t) { return t.split(/(?<=[؟?])\s+|\n+/).some(function (y) { return /[؟?]/.test(y) && sameQ(y, x); }); }); });
      var stuckNow = STUCK_L.test(norm(msg)), co = A.liveCoach(pid, { asked: askedQ, stuck: stuckNow, turn: { stuck: stuckNow, text: String(msg || "") } }) || {}, qNow = co.q || "", un = unusedOf(so, pg), o = openStep(so);
      var provM = OWN_PROV.exec(String(msg || "")), bookL = BOOK_L[ph] || "";
      var gg = so.g && so.g[1], refT = gg && gg.guess && (gg.hit === "نادرست بود" || guessCons(so).no) ? gg.guess : "";
      /* هماهنگ با مربی (دورِ ۶): سطرِ «حدسِ ردشده — بپرس از ردش چه آموخت» فقط در نخستین نوبت پس از رد (و تکرارِ همان پیام)، نه هر نوبت */
      var refK = refT ? pid + "|" + refT : "", refFirst = false;
      if (refK) { if (tu.refK !== refK) { tu.refK = refK; tu.refMsg = mt; refFirst = true; } else refFirst = tu.refMsg === mt; }
      /* H3 (دورِ ۷، s19): «بپرس از ردش چه آموخت» فقط در روزِ خودِ رد — نه نخستین نوبتی که شش هفته بعد می‌آید */
      var refSt = refT ? L0.steps.filter(function (x) { return x.out && x.out.guess && x.out.guess.rel === "refute"; }).pop() : null, refD = refSt ? refSt.out.d || String(refSt.out.at || "").slice(0, 10) : "";
      if (refD && refD !== A.today()) refFirst = false;
      var pv = provOf(ph === "u" ? "u" : ph === "p" ? "p" : ph === "c" ? (nat === "objective" ? "cobj" : "c") : "b", proofLike(r, so)), rt = ph === "p" && Q.length ? roteState(pg, so, Q) : null;
      var cu = condUsed(so).filter(function (x) { return !x.used; });
      /* دورِ ۱۰ (J1، سویِ بلوکِ زنده): یک پرسش در هر بلوک — پرسشِ نوبت یا پرسشِ «داور؟» (D4؛ مگر کارِ همین نوبت پرسشِ نوبت باشد) است یا سطرِ «فقط یک پرسش»؛
         هر سطرِ دیگرِ همین بلوک که پرسشی پیشنهاد می‌کند (عملی، مکانیکی، ردِ حدس، شرطِ متناقض، پیش‌فرض، ضرب‌المثل، نگاشت) «زمینه (نه پرسشِ دوم)» است و «بپرس» ندارد */
      var kindTurn = !ki.set && !/^turn-/.test(String(co.src || "")), qTurn = !!(Q.length && qNow) && !kindTurn, TQ = kindTurn || qTurn, CTX = "- زمینه (نه پرسشِ دوم): ";
      return ["# مسئلهٔ زندهٔ این سشن (" + pid + "): «" + clip(r.p.title, 80) + "» · مرحله: " + phName(ph, r, so) + " · داور: " + (ki.set ? NAT[nat].fa.split(" — ")[0] : "هنوز انتخاب نشده") + (ki.type !== "find" ? " · نوع: " + (nat !== "objective" ? "فرضیه — درست یا نادرست؟ (داور واقعیت است، نه برهان)" : ki.type === "prove" ? "اثباتی" : "اثبات یا رد کن") : "") + (ki.spatial ? " · فضایی" : "") + " · وضع: " + cl.label,
        /* D4: داورِ انتخاب‌نشده ⇒ قابِ خنثی (اول نوع را بپرس)، نه قابِ «زندگی — هیچ‌کس نمی‌داند» */
        !ki.set && !kindTurn ? CTX + "داورِ این مسئله هنوز انتخاب نشده: پس از پرسشِ این نوبت، نوعش را روشن کن — پاسخش عینی است (ریاضی، اثبات، معما)، مسئلهٔ عملی با کمیت است، یا تصمیم/پرسشِ زندگی. تا آن وقت نه حلش کن، نه دربارهٔ درستیِ چیزی داوری کن؛ فیلدهای صفحه را پر نکن (data-own)."
          : !ki.set ? "- داورِ این مسئله هنوز انتخاب نشده: پیش از هر پرسشِ دیگر بپرس پاسخش عینی است (ریاضی، اثبات، معما)، مسئلهٔ عملی با کمیت است (خرید، ساخت، پول، زمانِ خودش)، یا تصمیم/پرسشِ زندگی — قابِ همهٔ پرسش‌های بعد از همین می‌آید. تا آن وقت نه حلش کن، نه دربارهٔ درستیِ چیزی داوری کن؛ فیلدهای صفحه را پر نکن (data-own)."
          : nat === "objective" ? "- این مسئله پاسخِ عینی دارد (ریاضی، اثبات، معما) ولی کاربر هنوز حلش نکرده: پاسخ یا راه را لو نده و گامی را جای او برندار. داورِ هر گام برهان و وارسیِ خودِ اوست (کارتِ اجرای صفحه همان را از او می‌خواهد)؛ اگر گامی نادرست است، کمک همان پرسشِ این نوبت است، نه گفتنِ جواب. فیلدهای صفحه را پر نکن (data-own)."
          : "- پاسخِ این مسئله را هیچ‌کس نمی‌داند — نه تو نه صفحه. حلش نکن، تصمیم را جای او نگیر، و دربارهٔ درستیِ گام‌ها یا تصمیمش داوری نکن (داور واقعیت و داوریِ خودِ اوست). فیلدهای صفحه را پر نکن (data-own).",
        nat === "practical" ? CTX + "مسئلهٔ عملی: داده‌ها بی‌شمار و نادقیق‌اند — آنچه به کار می‌آید: کدام داده‌ها اثرِ محسوس دارند، کجا خط می‌کشد و کدام تقریب بس است (هر کدام پرسشِ نوبتی دیگر)؛ داده‌ای که با دلیل کنار گذاشته شده رسیدگی‌شده است." : "",
        r.coach ? "- کاربر مربیِ «" + clip(r.coach.who, 30) + "» است، نه حل‌کننده: پرسش‌هایی برای پرسیدن از یادگیرنده پیشنهاد کن (کلی ⇐ خاص)، هرگز پاسخ؛ یک پرسش یا یک ایده در هر پیام." : "",
        rt ? CTX + "کاربر پرسش‌ها را مکانیکی پاسخ داده (" + rt.why + "): «پرسش‌ها را مکانیکی نخوان» را یادآوری کن — پرسشِ این نوبت همان یکی است که با وضعِ همین لحظه می‌خواند." : "",
        Q.length && qNow && kindTurn ? CTX + "پرسشِ بعد از روشن شدنِ داور، از همین فهرست (پلهٔ " + fa((co.rung || 0) + 1) + " از " + fa(Q.length) + "): «" + qNow + "» — نه در همین نوبت." : "",
        qTurn ? "- در این نوبت فقط **یک** پرسش، از همین فهرست و از کلی به خاص (پلهٔ " + fa((co.rung || 0) + 1) + " از " + fa(Q.length) + "؛ پرسش‌هایی که پرسیده یا پاسخ گرفته‌ای دوباره نه)؛ پرسشِ پیشنهادیِ این نوبت: «" + qNow + "». اگر با وضعِ همین لحظه نمی‌خواند، پرسشِ بعدیِ همین فهرست." : "",
        Q.length && co.ladderEnd ? (kindTurn ? CTX : "- ") + "نردبانِ پرسش‌های این مرحله تمام شد: اگر نردبان تمام شد: ایدهٔ کلیدی را جدا کن و فقط گامِ بعد را بگو، سپس «کتاب را ببند و خودت دوباره حل کن»." : "",
        refT && refFirst ? CTX + "حدسی که خودش با آزمون رد کرد: «" + clip(refT, 100) + "» — آن را دوباره پیشنهاد نکن؛ «از ردش چه آموخت و کدام فرضِ پنهان شکست؟» " + (TQ ? "برای پس از پرسشِ این نوبت است" : "نامزدِ پرسشی است که مربی برای همین نوبت برمی‌گزیند (یک پرسش)") + "، اگر خودش به آن نرسید." : "",
        /* E3/E8 (دورِ ۴، s11/s25): فهرست کامل و هر پرسش کامل — پرسشِ پیشنهادیِ هشتم یا پرسشِ بلندِ استقرا دیگر بریده نمی‌شود */
        Q.length > 1 ? "- پرسش‌های همین مرحله (برای همین نوعِ مسئله): " + Q.map(function (x) { return "«" + x + "»" + (chkAns31(x) ? " [در گفت‌وگو پاسخ گرفته — دوباره نپرس]" : ""); }).join(" · ") : "",
        pv ? "- حکمتِ ضرب‌المثل‌ها برای همین مرحله (فقط اگر به کار آمد، همراهِ پرسشی که پشتیبانی می‌کند؛ قاعدهٔ قطعی نیست): «" + pv.t + "» ⇐ «" + pv.q + "»" : "",
        /* E3 (دورِ ۴، s30/s33/s35): «همهٔ داده‌ها؟» پس از وجودِ طرح یا وقتی کاربر گیر کرده — نه در آغازِ طرح‌ریزی که هر داده‌ای هنوز «به‌کارنرفته» است */
        un.length && (ph === "c" || ph === "b" || (ph === "p" && stuckNow)) ? CTX + "داده‌هایی که هنوز در کارِ حل نیامده‌اند (نام بردنش در گفت‌وگو به کار بردن نیست): " + un.map(function (d) { return "«" + clip(d.t, 50) + "»"; }).join("، ") + " — «همهٔ داده‌ها را به کار بردی؟» و پس از آن «از … استفاده کردی؟» (با نامِ یکی) نامزدِ پرسشِ نوبت‌اند وقتی گیر است، نه پرسشی کنارِ پرسشِ این نوبت." : "",
        cu.length && (ph === "c" || ph === "b") && nat === "objective" ? "- بخش‌هایی از شرط که هنوز در هیچ گامی نیامده‌اند: " + cu.map(function (x) { return "«" + clip(x.t, 50) + "»"; }).join("، ") : "",
        (suffNow(so) === "متناقض است" || u0.sat === "no") && ph === "p" ? CTX + "کاربر گفته شرط متناقض است یا برآوردنی نیست: راهِ پیشِ رو شل کردنِ یک بخشِ شرط است (فقط بخشی از شرط را نگه دار) — یا اثباتِ این‌که برآوردنِ هم‌زمانِ بخش‌ها ناممکن است." : "",
        cl.state === "incomplete" ? "- بازنگری ایراد یافت و مسئله ناتمام است (" + cl.label + "): «حل شد» نگو و جشن نگیر؛ کمک کن همان ایراد را خودش درست کند." : gateLine(cl.gate, closingNow(cl, msg), msg),
        /* RN2a (دورِ ۱۹، C·X3 s23): گامی که نتیجه‌اش در گفت‌وگو گزارش و ثبت شد «گامِ باز ِ بی‌نتیجه» نیست — نه «نتیجه را خودش در صفحه ثبت می‌کند»، نه پرسشِ دوباره */
        L0.steps.filter(chatOut).map(function (x) { return CTX + "گامِ «" + clip(x.text, 80) + "» — نتیجه‌اش را خودش در گفت‌وگو گزارش کرد و ثبت شد (از گفت‌وگو: " + lab(DONE, x.out.done) + (x.out.what ? " — «" + clip(x.out.what, 80) + "»" : "") + "): دوباره نپرس و نخواه آن را در صفحه ثبت کند."; }).join("\n"),
        o && !chatOut(o) && !gateNames(cl.gate, closingNow(cl, msg), msg, o) ? "- گامِ واقعیِ باز: «" + clip(o.text, 80) + "» · پیش‌بینی‌اش «" + clip(o.pred, 80) + "» · وارسی " + o.due + " — نتیجه را خودش در صفحه ثبت می‌کند." : "",
        /* G2 (دورِ ۶، s21): یک پرسش در هر بلوک — دادهٔ کنارگذاشته وقتی گیر است خودش پرسشِ نوبت است (stuck-aside)؛ وگرنه فقط زمینه، نه پرسشِ دوم */
        stuckNow && (co.aside || []).length && !/aside/.test(co.src || "") ? "- زمینه (نه پرسشِ دوم): کاربر داده‌ای را پیش‌تر کنار گذاشته بود: " + co.aside.map(function (x) { return "«" + clip(x.t, 50) + "» (دلیلش: «" + clip(x.why, 50) + "»)"; }).join("، ") + " — اگر پرسشِ این نوبت راه نبرد، همین داده نامزدِ بعدی است." : "",
        r.origin && r.origin.type === "lprob" && txt(r.origin.map) ? CTX + "این مسئله با نگاشتِ هم‌ریختیِ خودِ کاربر از مسئلهٔ «" + clip((rec(r.origin.id) || { p: { title: "" } }).p.title, 40) + "» ساخته شد: «" + clip(r.origin.map, 160) + "» — وقتی به گام رسید، هر گام از راهِ همین نگاشت به کدام گامِ حلِ آن برمی‌گردد." : "",
        u0.presup && txt(u0.suffCirc) && (ph === "c" || ph === "b") ? CTX + "پیش‌فرضی که کاربر نگه داشت تا بیازماید: «" + clip(u0.suffCirc, 100) + "» — اگر نتیجه‌ای با آن نخواند، همین نامزدِ پرسشِ نوبتِ بعد است." : "",
        provM ? CTX + "کاربر ضرب‌المثلِ خودش را آورد («" + clip(provM[0], 80) + "»): " + PROV_LIMIT + " — نه تأییدش کن نه ردش؛ «در همین موقعیت درست است یا ضدش، و کدام داده آن را می‌گوید؟» " + (TQ ? "برای پس از پرسشِ این نوبت است." : "نامزدِ پرسشی است که مربی برای همین نوبت برمی‌گزیند (یک پرسش).") : "",
        /* دورِ ۱۲ (L2): سطرهای کتاب (پارادوکسِ مخترع، «به تعریف‌ها برگرد»، …) نامزدند، نه دستوری کنارِ پرسشِ این نوبت */
        bookL ? CTX + "از کتاب برای همین مرحله (فقط اگر به کار آمد؛ پرسشِ این نوبت همان یکی است): " + bookL : "",
        bp === pid ? CTX + "این گفت‌وگو به همین مسئله بسته است؛ مسئلهٔ تازهٔ دیگری که کاربر بیاورد یا جای این را می‌گیرد یا جدا ساخته می‌شود — آن انتخاب کارِ نوبتی است که او مسئلهٔ دیگری بیاورد، نه پرسشی کنارِ پرسشِ این نوبت." : ""].filter(Boolean).join("\n");
    });
  }
})(APP);
