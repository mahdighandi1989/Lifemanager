/* ===== a50_date37.js — «D37»: one owner for the date / plan / recurring / deadline decisions (Pólya tour, round-37 rebuild, family «date37») =====
   Why (reports/rebuild37/date37_spec.md): rounds 31–36 logged 174 date-family defect instances; each round fixed ids inside a41/a27/a47/a33 and new ones
   appeared in neighbouring paths, because the same decision (which open ask her words answer; when a plan stops being open; what the next occurrence
   of a recurring plan is; what closes a deadline) was taken in several places from her words. This module takes each of those decisions in ONE
   function, from records only (§10.2): a model-reported, verified field, or a provenance link the page already stored. The old call sites stay and
   call in here; their previous behaviour is kept behind one flag, Q31.RB37_DATE37_OLD (set ⇒ every decision below falls back to the old path —
   docs/overhaul/REMOVAL_CANDIDATES.md «Round-37 date37»). Nothing here reads meaning from her words by pattern: word patterns only VERIFY a model
   report (a recurrence quote names the unit the model gave), and the page asks at most one closed question when an irreversible effect is uncertain.

   Decisions (one function each):
     D37.askedLast(askedAt, prevAt, …)  — is an open page question «the previous turn's question»? (asked after her previous message; no counters)
     D37.yesRedateOk(P0, it, day)       — may «آره + ⟨day⟩» move item it of a multi-item ask to that day? (not when the day is a sibling item's asked day)
     D37.filed(s, at, kind, ref) / D37.filedElse(s, at) — provenance: a verified model action filed her message as something else (practice session …)
     D37.keepOpen(q)                    — a plan whose «انجام شد؟» went unanswered stays OPEN (only the conversation stops asking)
     D37.rec.*                          — recurring plans: verify the model's plan.every, anchor, occurrence grid, roll, occurrence done, ask roll, label
     D37.deadlineDone(a, s)             — deadline_done for a deadline that is still an unconfirmed date ask closes that ask (one line)
   Code comments are English (brief); page text stays Persian. */
(function (A) {
  if (!A) return;
  var S = A.S, AS = A.ASSIST, PR = A.PR;
  var Q = function () { return A.Q31 || {}; };
  var D = A.D37 = A.D37 || {};
  D.on = function () { return !Q().RB37_DATE37_OLD; };
  var nowISO = function () { return new Date(A.now ? A.now() : Date.now()).toISOString(); };
  var today = function () { return A.today(); };
  var add = function (d, n) { return A.addDays(d, n); };
  var dg = function (t) { return String(t == null ? "" : t).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); }); };
  var nrm = function (t) { return dg(t).replace(/([آ-ی])ـ+(?=[آ-ی])/g, "$1").replace(/[ً-ْٔ]/g, "").replace(/ۀ/g, "ه").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[‌‎‏]/g, " ").replace(/\s+/g, " ").trim(); };
  var fa = function (n) { return A.fa ? A.fa(n) : String(n); };
  var fdate = function (d) { return d ? (A.fdate ? A.fdate(d) : d) : ""; };
  var real = function (d) { return /^\d{4}-\d\d-\d\d$/.test(String(d || "")); };
  var clip = function (t, n) { t = String(t || ""); return t.length > n ? t.slice(0, n - 1) + "…" : t; };

  /* ---------- Jalali calendar parts (Intl persian calendar; A.epiRevDate converts back) ---------- */
  var JF = null; try { JF = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" }); } catch (e) { JF = null; }
  D.jParts = function (d) { if (!real(d) || !JF) return null; try { var o = {}; JF.formatToParts(new Date(d + "T12:00:00Z")).forEach(function (p) { if (p.type === "year" || p.type === "month" || p.type === "day") o[p.type] = +dg(p.value).replace(/\D/g, ""); }); return o.year ? { y: o.year, m: o.month, d: o.day } : null; } catch (e) { return null; } };
  var jDate = function (y, m, d) { while (m > 12) { m -= 12; y += 1; } var dd = Math.min(d, m <= 6 ? 31 : m <= 11 ? 30 : 29), r = null; try { r = A.epiRevDate ? A.epiRevDate(y + "-" + m + "-" + dd) : null; } catch (e) { r = null; }
    /* Esfand 30 in a non-leap year comes back as 1 Farvardin: clamp one day back */
    if (r && m === 12 && dd === 30) { var K = D.jParts(r); if (K && K.m !== 12) r = add(r, -1); } return r || ""; };
  var dow = function (d) { var p = String(d).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]).getDay(); };

  /* ======================================================================================================
     (1) The previous turn's question — B35·D2 (B nB1 p11): «آره.» to «نصبِ سرامیک … — درست است؟» got «کدام؟» because the prior-work ledger counted as
     «asked in the previous turn» by `turns < 1`, a counter only advanced when her message went through the ledger's own reader (it does not when the
     turn belongs to another problem). The record is when the page put the question: a question is the previous turn's question iff it was put
     after her previous message (or there is no previous message yet). One rule for every kind of page question. */
  D.askedLast = function (askedAt, prevAt) { askedAt = String(askedAt || ""); prevAt = String(prevAt || ""); if (!prevAt) return true; return !!askedAt && askedAt >= prevAt; };

  /* ======================================================================================================
     (2) «آره + ⟨day⟩» in a multi-item ask — R36-D-22 / D31-2 (D aD2 p5): «آره آخر آبان یادم بنداز» to «A — ۲۸ مهر · B — ۳۰ آبان · C — ۳۰ مهر — درست است؟»
     booked B and then moved A and C to ۳۰ آبان with her yes sentence as their text. The old C72 rule («بله، پس‌فردا» to an ask for «فردا» ⇒ that day,
     asked once) is right for a ONE-item ask; in a multi-item ask the named day is the answer to the item asked for that very day, and the other items
     are not re-dated by it. They stay as they were (open question, or «بی‌جواب ماند»). */
  D.yesRedateOk = function (P0, it, day) {
    if (!D.on()) return true; var L = ((P0 && P0.items) || []).filter(function (z) { return z && z !== it; });
    if (!L.length) return true;   // one-item ask: C72 as before
    var hit = L.some(function (z) { if (z.date === day && !z.amb) return true; var O = z.opts || []; return O.indexOf(day) >= 0; });
    return !hit;
  };

  /* R36-D-10 (D s35 p15 «راستی مهلتِ شورایاری رو اشتباه گفتم: ۲۰ آبانه، نه ۱۵ آبان.»): the question moved to ۲۰ آبان «(به‌جای ۱۵ آبان)» but kept the
     text «مهلتش هم ۱۵ آبانه». The model reported this message as a correction (retract key = this message, old/fix): a moved question shows her text with
     that correction applied (the earlier wording stays in z.whatWas). */
  D.relabel = function (s0, t, z) { if (!D.on() || !z || !z.was || z.was === z.date || !s0) return false; var r = (((s0.coach || {}).retracts) || []).slice(-1)[0];
    if (!r || nrm(r.key) !== nrm(t) || !r.fix) return false; var fx = String(r.fix), w = String(z.what || ""), hit = null;
    var esc = function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }, word = function (o) { return new RegExp("(^|[^آ-ی\u200c])" + esc(o) + "(?=(?:ـ?ه|\u200c(?:ست|است|ه|ـه))?(?![آ-ی\u200c]))"); };
    if (word(fx).test(w)) return false;   /* already her corrected words */
    [r.old, r.frag].forEach(function (o) { o = String(o || ""); if (hit || !o || o.length > 24) return; var re = word(o); if (re.test(w)) hit = re; }); if (!hit) return false;
    z.whatWas = w; z.what = w.replace(hit, function (m0, pre) { return pre + fx; }); return true; };
  /* (2b) D31-27 (ruling_date37 §2): coach_state.fcast[].when = her own day words for the outcome; kept only when they are a substring of her message */
  D.whenOk = function (w, ut) { if (!D.on() || w == null) return ""; var x = String(w).trim().replace(/^[«"]+|[»".!،,]+$/g, ""); if (!x || x.length > 60) return ""; return nrm(ut).indexOf(nrm(x)) >= 0 ? x : ""; };
  D.okOlder = function (newest, it) { if (!D.on()) return true; return !(newest && (newest.items || []).some(function (z) { return z && z !== it && !z.amb && !z.free && z.date === it.date; })); };

  /* ======================================================================================================
     (3) Provenance of her message — A36-3 (A s03 p17): «امروز برهانِ پنج نقطه رو بی‌نگاه نوشتم …» was filed by the model as a practice session
     (practice_log, quote verified in her message), and the page still asked «همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟ انجام شد؟» from shared words.
     A verified model action that filed this message as another record is the model's reading of it; the page does not offer a plan for the same
     words (it may still close a plan the model names by id with plan_done). */
  D.filed = function (s, at, kind, ref) { if (!s || !at) return; var C = s.coach = s.coach || {}, F = C.filed37 = (C.filed37 || []).filter(function (x) { return x && x.at >= String(at).slice(0, 4); }).slice(-20);
    if (!F.some(function (x) { return x.at === at && x.kind === kind && x.ref === ref; })) F.push({ at: String(at), kind: kind, ref: String(ref || "") }); };
  D.filedElse = function (s, at) { if (!D.on() || !s || !at) return null; var F = ((s.coach || {}).filed37 || []).filter(function (x) { return x && x.at === String(at); }); return F.length ? F[0] : null; };

  /* ======================================================================================================
     (4) Open-plan lifetime — R36-D-1 (D tD2 p18–25, tD4 p27→28 / p47→48; «هیچی یادم نره»): one unanswered «موعد رسید — انجام شد؟» made the plan
     «expired», which removed it from the open list the coach sees (and from everything that reads planOpen). Unanswered is not done: the plan stays
     open, in the id list and in «امروز»; only the conversation stops asking (q.askOff). It closes by plan_done, by her tap in «امروز», or by her yes. */
  D.keepOpen = function (q) { if (!D.on() || !q) return false; if (!q.askOff) { q.askOff = nowISO(); } return true; };

  /* ======================================================================================================
     (4b) A reported plan with a condition inside — R35-D-11 (D aD2 p5): the model reported «امشب بهش میگم: یه ماه امتحان کنیم، اگه … ول می‌کنم»
     (verbatim in her message, today); the page dropped it because the text contains «اگه». A verified model report is not vetoed by a word: only a
     plan whose commitment itself is conditional stays out: only a condition inside the content after «…:» («امشب بهش میگم: … اگه …») keeps the plan (bank #136 «دومی! اگه با یه سنسور نشه، …» stays out). */
  D.condVeto = function (pt) { var x = nrm(pt), m = /(?:^|[\s،,!؟?.:])(?:اگه|اگر)(?![آ-ی])/.exec(x); if (!m) return false; var c = x.indexOf(":");
    return !(c >= 0 && c < m.index && /[آ-ی]/.test(x.slice(0, c)));   /* the condition sits inside what she will say/do after «…:» ⇒ the commitment itself is not conditional */ };

  /* ======================================================================================================
     (4c) Date-question intake: sentences the records already explain are not new commitments.
     A32-7 (A s05 p28 «یه چیز رو درست بگم: جلسهٔ شنبه یک ساعت و نیم نبود، ۸۰ دقیقه بود»): the model reported this message as the correction of a datum
     about a past meeting (retract key = this message, ok, rkey datum:…); its «شنبه» is that meeting's day, not a plan ⇒ no «… شنبه ۷ آذر — درست است؟».
     A33-3 (A s09 p24 «امروز ۲۰ آذره»): a candidate whose text, without its day words, names no act at all is today's date, not a plan. */
  var DAYN = /(?:امروز|امشب|فردا|پس ?فردا|دیروز|یک ?شنبه|دو ?شنبه|سه ?شنبه|چهار ?شنبه|پنج ?شنبه|شنبه|جمعه|فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند)(?![آ-ی])/g;
  /* the day words of the item are the corrected record's own day (they occur in the record text the model named, r.frag) — a date she states beside
     the correction («… ۱۸ هفته بود نه ۱۶؛ عروسی ۱۵ اسفنده», B s19) is still asked */
  D.corrOfDatum = function (s0, t, what) { if (!D.on() || !s0) return false; var r = (((s0.coach || {}).retracts) || []).slice(-1)[0]; if (!(r && r.ok && !r.edit && nrm(r.key) === nrm(t) && /^datum:/.test(String(r.rkey || "")))) return false;
    var W = nrm(what).match(DAYN) || [], F = nrm(r.frag || ""); return W.length > 0 && W.every(function (w) { return F.indexOf(w) >= 0; }); };
  var DAYW = /(?:^| )(?:امروز|امشب|فردا|پس ?فردا|دیروز|پریروز|همین|یک ?شنبه|دو ?شنبه|سه ?شنبه|چهار ?شنبه|پنج ?شنبه|شنبه|جمعه|فروردین|اردیبهشت|خرداد|تیر|مرداد|شهریور|مهر|آبان|آذر|دی|بهمن|اسفند|[0-9]{1,4}(?:ام|م)?|ه|ـه|است|ست|هست|ه ?ست)(?= |$)/g;
  /* the act of a date-question text: its words without the day words («امتحان میان‌ترم ۲۰ آبانه» ⇒ «امتحان میان‌ترم») */
  D.core = function (what) { var y = " " + nrm(what).replace(/[.!؟?،,:؛]/g, " ") + " "; for (var i = 0; i < 3; i++) y = (" " + y + " ").replace(DAYW, " "); y = y.replace(/([آ-ی]{2,})(?:ه|ـه)(?= |$)/g, function (m0, w) { return /^(?:آبان|آذر|مهر|بهمن|اسفند|خرداد|مرداد|شهریور|فروردین|اردیبهشت)$/.test(w) ? "" : m0; }); for (var j = 0; j < 2; j++) y = (" " + y + " ").replace(DAYW, " "); return y.replace(/\s+/g, " ").trim(); };
  /* B33·D20 / B34·D14 (B dB3 p13 «ببخشید، پیامِ قبلیم نرفته بود: جلسه‌ی … افتاد سه‌شنبه‌ی هفته‌ی بعد، ۱۴ آبان»): the sentence is verbatim an earlier
     message of hers that the page already read (and booked on ۱۲ آبان) ⇒ the same commitment, not a new one; no second «کدام یکی؟» (record: the stored
     message text, not a reading of «ببخشید/نرفته بود»). */
  D.resent = function (s0, at, what) { if (!D.on() || !s0) return false; var w = nrm(what).replace(/[.!؟?]+$/, ""); if (w.length < 16) return false;
    return (s0.msgs || []).some(function (m) { if (!(m && m.role === "user" && String(m.at || "") < String(at || "") && !/^\s*\[/.test(String(m.text || "")))) return false; var x = nrm(m.text); if (x.indexOf(w) >= 0) return true;
      return String(m.text || "").split(/[.!؟?\n]+/).some(function (z) { var e = nrm(z).replace(/^[\s،,]+|[\s،,]+$/g, ""); return e.length >= 24 && e.length >= 0.65 * w.length && w.indexOf(e) >= 0; }); }); };   /* the earlier sentence is (most of) this one — not just the same date phrase (r32 dB2 «سه‌شنبه‌ی هفته‌ی بعد، ۱۰ آذر.») */
  /* R35-D-3 (D s34 p4 «فقط یه اسکیس …، پس‌فردا صبح ۲۰ دقیقه. نه ببخشید، اشتباه گفتم: فردا صبح کلاس دارم»): the model reported this message as the correction
     «فردا ⇐ پس‌فردا» (retract key = this message, ok); a sentence whose only day words are the day she corrects away from is her reason, not a new plan. */
  D.corrOld = function (s0, t, what) { if (!D.on() || !s0) return false; var r = (((s0.coach || {}).retracts) || []).slice(-1)[0]; if (!(r && r.ok && nrm(r.key) === nrm(t) && r.fix)) return false;
    var O = nrm(r.old || r.frag || ""), W = nrm(what).match(DAYN) || [], X = (O.match(DAYN) || []), Fx = nrm(r.fix).match(DAYN) || []; if (!W.length || !X.length || O.length > 24) return false;
    return W.every(function (w) { return X.indexOf(w) >= 0 && Fx.indexOf(w) < 0; }); };
  /* C31-47 (C s22 p22/p24): the correction moved an open date question (asked again «(به‌جای …)» from this very message) — the retract line must not say
     «چیزی برای عوض کردن نبود» (a27 askUser20 asks this) */
  D.movedAsk = function (s) { if (!D.on() || !s) return false; var P = s.datePend, U = (s.msgs || []).filter(function (m) { return m && m.role === "user"; }), u = U[U.length - 1];
    return !!(P && u && String(P.msg || "") === String(u.at || "") && (P.items || []).some(function (z) { return z && z.was && z.was !== z.date; })); };
  D.noAct = function (what) { if (!D.on()) return false; var x = " " + nrm(what).replace(/[.!؟?،,:؛]/g, " ").replace(/([آ-ی]{2,})(?:ه|ـه|ست|است)(?= |$)/g, function (m0, w) { return /^(?:آبان|آذر|مهر|دی|بهمن|اسفند|تیر|خرداد|مرداد|شهریور|فروردین|اردیبهشت)$/.test(w) ? w : m0; }) + " ";
    var y = x; for (var i = 0; i < 3; i++) y = (" " + y + " ").replace(DAYW, " "); return y.replace(/\s+/g, "").length === 0; };

  /* ======================================================================================================
     (5) Recurring plans — R36-D-3, R36-D-4, B36·D3, B36·D2, C36-6, C36-8, «next-session» first occurrence (tD4 p8→p9, s34 p10), R35-REC.
     The model reports coach_state.plan.every {unit: day|week|month, n, quote}; the page verifies the quote is her words and names that unit/n.
     A recurring plan has an ANCHOR (the day of one occurrence: the booked day, or the day of its open date ask, or — only when her rule itself names
     it — the weekday / day of month of the rule) and every occurrence is on the grid anchor + k·period (a month keeps the anchor's Jalali day).
     q.when is always «the next occurrence not yet reported»; q.occ is the history (rolled / done / not done). */
  var R = D.rec = {};
  var NUMW = { "یک": 1, "یه": 1, "دو": 2, "سه": 3, "چهار": 4, "پنج": 5, "شش": 6, "شیش": 6, "هفت": 7, "هشت": 8, "نه": 9, "ده": 10, "پانزده": 15, "پونزده": 15, "بیست": 20, "سی": 30 };
  var WD = { "شنبه": 6, "یکشنبه": 0, "یک شنبه": 0, "دوشنبه": 1, "دو شنبه": 1, "سه شنبه": 2, "سهشنبه": 2, "چهارشنبه": 3, "چهار شنبه": 3, "پنجشنبه": 4, "پنج شنبه": 4, "جمعه": 5 };
  var NW = "[0-9]{1,3}|یک|یه|دو|سه|چهار|پنج|شش|شیش|هفت|هشت|نه|ده|پانزده|پونزده|بیست|سی";
  /* what her recurrence words say (verification only — the decision «this is recurring» is the model's plan.every) */
  R.of = function (quote) {
    var x = " " + nrm(quote) + " ", m;
    /* «یک روز در میان» / «روز در میان» = every 2 days; «یه هفته در میان» = every 2 weeks */
    if (/(?:^| )(?:یک |یه )?روز در میان(?![آ-ی])/.test(x)) return { unit: "day", n: 2 };
    if (/(?:^| )(?:یک |یه )?هفته در میان(?![آ-ی])/.test(x)) return { unit: "week", n: 2 };
    if (/(?:^| )(?:یک |یه )?ماه در میان(?![آ-ی])/.test(x)) return { unit: "month", n: 2 };
    /* «هر ⟨weekday⟩» (weekday names, longest first so «دوشنبه» is not «شنبه») */
    if ((m = /(?:^| )هر ?(یک ?شنبه|دو ?شنبه|سه ?شنبه|چهار ?شنبه|پنج ?شنبه|شنبه|جمعه)(?![آ-ی])/.exec(x))) { var k = m[1].replace(/ /g, ""); var w = { "یکشنبه": 0, "دوشنبه": 1, "سهشنبه": 2, "چهارشنبه": 3, "پنجشنبه": 4, "شنبه": 6, "جمعه": 5 }[k]; return { unit: "week", n: 1, wd: w }; }
    if ((m = new RegExp("(?:^| )هر ?(" + NW + ") ?(?:تا )?(روز|شب|هفته|ماه|برج)(?![آ-ی])").exec(x))) { var n = NUMW[m[1]] || +m[1]; var u = /ماه|برج/.test(m[2]) ? "month" : m[2] === "هفته" ? "week" : "day"; return n >= 1 && n <= 366 ? { unit: u, n: n } : null; }
    if ((m = new RegExp("(?:^| )(" + NW + ") ?(روز|هفته|ماه) ?(?:یه|یک) ?(?:بار|دفعه)(?![آ-ی])").exec(x))) { var n2 = NUMW[m[1]] || +m[1]; return n2 >= 1 && n2 <= 366 ? { unit: m[2] === "ماه" ? "month" : m[2] === "هفته" ? "week" : "day", n: n2 } : null; }
    if (/(?:^| )سر ?(?:ِ ?)?(?:برج|ماه)(?![آ-ی])|(?:^| )اول ?(?:ِ ?)?(?:هر )?ماه(?![آ-ی])/.test(x)) return { unit: "month", n: 1, md: 1 };
    if (/(?:^| )(?:هر ?(?:ماه|برج)|ماهانه|ماهیانه|ماهی|برجی)(?![آ-ی])/.test(x)) return { unit: "month", n: 1 };
    if (/(?:^| )(?:هر ?هفته|هفتگی|هفته ?ای)(?![آ-ی])/.test(x)) return { unit: "week", n: 1 };
    if (/(?:^| )(?:هر ?(?:روز|شب|صبح|ظهر|عصر)|روزانه|روزی|شبی)(?![آ-ی])/.test(x)) return { unit: "day", n: 1 };
    return null;
  };
  R.verify = function (ev, ut, pt) {
    if (!ev || typeof ev !== "object") return null; var q = String(ev.quote || ev.text || "").trim(), u = String(ev.unit || "").toLowerCase(), n = ev.n == null || ev.n === "" ? 1 : +dg(String(ev.n));
    if (!q || ["day", "week", "month"].indexOf(u) < 0 || !(n >= 1)) return null;
    var Qn = nrm(q); if (!Qn || nrm(ut).indexOf(Qn) < 0) return null;   /* her own words, in this message */
    var W = R.of(q); if (!W || W.unit !== u || W.n !== n) return null;
    var o = { unit: u, n: n, quote: clip(q, 60) }; if (W.wd != null) o.wd = W.wd; if (W.md) o.md = W.md; return o;
  };
  /* the occurrence grid */
  var stepDays = function (ev) { return ev.unit === "day" ? (ev.n || 1) : ev.unit === "week" ? 7 * (ev.n || 1) : 0; };
  /* first grid point ≥ from (anchor-aligned) */
  R.atOrAfter = function (ev, from) { if (!ev || !real(from)) return ""; var a = real(ev.anchor) ? ev.anchor : "";
    if (ev.unit !== "month") { var st = stepDays(ev); if (!st) return "";
      if (a) { var k = Math.ceil(A.daysBetween(a, from) / st); if (k < 0) k = 0; var d = add(a, k * st); return d < from ? add(d, st) : d; }
      if (ev.wd != null) { var dd = from, i = 0; while (dow(dd) !== ev.wd && i < 8) { dd = add(dd, 1); i++; } return dd; }
      return from; }
    var J = D.jParts(from); if (!J) return ""; var day = ev.md || (a ? (D.jParts(a) || {}).d : 0);
    if (!day) return "";
    var y = J.y, m = J.m, out = "", guard = 0;
    if (a) { var Ja = D.jParts(a); if (Ja) { var nm = (J.y - Ja.y) * 12 + (J.m - Ja.m); nm = Math.max(0, nm - 1); var n = ev.n || 1; nm = Math.floor(nm / n) * n; y = Ja.y; m = Ja.m + nm; while (m > 12) { m -= 12; y++; } } }
    while (guard++ < 60) { out = jDate(y, m, day); if (out && out >= from) return out; m += a ? (ev.n || 1) : 1; while (m > 12) { m -= 12; y++; } }
    return "";
  };
  /* the occurrence after d; with no anchor yet, d itself is on the grid (the old nextOcc36 contract: d + one period) */
  R.after = function (ev, d) { if (!real(d) || !ev) return ""; var e = real(ev.anchor) || ev.wd != null || ev.md ? ev : Object.assign({}, ev, { anchor: d }); return R.atOrAfter(e, add(d, 1)); };
  /* the anchor: booked day, else the open ask's day for this plan, else nothing (the rule's own weekday/day-of-month is used by atOrAfter) */
  R.anchor = function (q, s) { if (!q || !q.every) return ""; if (real(q.every.anchor)) return q.every.anchor; if (real(q.when)) return q.when; var d = q.whenPend && real(q.whenPend.date) ? q.whenPend.date : "";
    if (!d && s && PR && PR.datePends) { try { (PR.datePends(s) || []).forEach(function (P) { (P.items || []).forEach(function (it) { if (!d && it && it.plan === q.id && real(it.date) && !it.free) d = (it.gone31 && it.gone31.date) || it.date; }); }); } catch (e) { } }
    return d; };
  var sessOf = function (q) { var r = null; try { S.all("achat").forEach(function (x) { if (!r && (x.plans || []).indexOf(q) >= 0) r = x; }); } catch (e) { } return r; };
  /* the passed occurrence(s) roll to the first one not passed — no question. A «next-session» recurring plan with no open ask gets its first
     occurrence from the anchor / the rule's own day (tD4 «سرِ برج» ⇒ ۱ ⟨month⟩, s34 «هر روز» ⇒ today): never «next-session» for a rule that names its day. */
  R.roll = function (q, td) { if (!q || !q.every || q.done) return false; td = td || today(); var w = String(q.when || ""), ev = q.every;
    if (real(w)) { if (w >= td) return false; if (!real(ev.anchor)) ev.anchor = w; var d = R.atOrAfter(ev, td); if (!d || d === w) return false;
      (q.occ = q.occ || []).push({ was: w, now: d, at: nowISO(), by: "roll" }); q.when = d; delete q.askKey; delete q.askAns; delete q.askD; delete q.askSess; delete q.askOff; return true; }
    if (q.whenPend || q.whenAsk) return false;   /* her date question for this plan is still open: the ask itself carries the day */
    var s = sessOf(q), hasAsk = false; try { if (s && PR.datePends) (PR.datePends(s) || []).forEach(function (P) { (P.items || []).forEach(function (it) { if (it && it.plan === q.id) hasAsk = true; }); }); } catch (e) { }
    if (hasAsk) return false;
    if (!(real(ev.anchor) || ev.wd != null || ev.md || ev.unit === "day")) return false;
    var f = R.atOrAfter(ev, td); if (!f) return false; if (!real(ev.anchor)) ev.anchor = f;
    (q.occ = q.occ || []).push({ was: w || "", now: f, at: nowISO(), by: "first" }); q.when = f; q.dateBy = q.dateBy || "rule"; return true; };
  /* one occurrence reported done / not done (verified plan_done) — B36·D3 (aB3 «هر شش ماه»): the occurrence that was due had already been rolled
     by date, and plan_done moved the plan one more period (skipping an occurrence). Now: the reported occurrence is the latest one on or before today
     that has no report yet (a rolled one counts); the plan then rests on the first occurrence after it. C36-8 (aC3 «از اولِ آبان هر ماه»): with the
     date question still open, plan_done used «today» (۴ آذر) as the grid; now the open ask's day is the anchor and the ask is answered by the report. */
  R.done = function (q, ok, at, s) { if (!q || !q.every) return false; s = s || sessOf(q); var td = today(), ev = q.every;
    var an = R.anchor(q, s) || (q.occ || []).map(function (o) { return o && o.was; }).filter(real)[0] || "";
    if (!an) an = R.atOrAfter(ev, td) || td;   /* no day known at all: the rule's own day, else today */
    if (!real(ev.anchor)) ev.anchor = an;
    var done = {}; (q.occ || []).forEach(function (o) { if (o && o.rep && real(o.was)) done[o.was] = 1; });
    /* the reported occurrence: the latest one on or before today with no report yet; none ⇒ the next one (reported early) */
    var g = an, rep = "";
    if (g <= td) { var c = g; while (c && c <= td) { if (!done[c]) rep = c; c = R.after(ev, c); } }
    if (!rep) { var e = R.atOrAfter(ev, add(td, 1)); while (e && done[e]) e = R.after(ev, e); rep = e || td; }
    var next = R.after(ev, rep); while (next && next <= td) next = R.after(ev, next);
    if (!next) return false;
    D.closeAsk(s, q, "occ37");
    (q.occ = q.occ || []).push({ was: rep, now: next, at: nowISO(), by: ok ? "done" : "notdone", msg: at || "", rep: ok ? "done" : "notdone" }); q.when = next; q.done = false; q.state = "open";
    delete q.askKey; delete q.askAns; delete q.askD; delete q.askSess; delete q.askOff; delete q.whenPend; delete q.whenAsk; return true; };
  /* a pending date question of a recurring plan whose day passed: the same question, at the next occurrence (B36·D2 s19 «هر دوشنبه»), also when it
     had already become a «روزش گذشت — انجام شد؟» row; the question line names the rule. */
  R.rollItem = function (s0, it) { if (!it || !it.plan || it.pred) return false; var q = ((s0 && s0.plans) || []).filter(function (y) { return y && y.id === it.plan; })[0]; if (!q || !q.every || q.done) return false;
    var td = today(), g = it.gone31, d0 = g ? g.date : it.amb ? ((it.opts || [])[0] || it.date) : it.date; if (!real(d0)) return false; if (!g && it.free) return false;
    if (d0 >= td && !g) return false;
    if (!real(q.every.anchor)) q.every.anchor = d0; var ev = q.every; var d = R.atOrAfter(ev, td); if (!d || (d === it.date && !g)) return false;
    (q.occ = q.occ || []).push({ was: d0, now: d, at: nowISO(), by: "roll-ask" }); it.date = d; it.amb = false; delete it.opts; it.wd = ""; if (g) { delete it.gone31; delete it.free; delete it.fq; }
    it.rec37 = R.label(q.every); q.whenPend = { date: d, src: (q.whenPend && q.whenPend.src) || "her" }; return true; };
  R.label = function (ev) { if (!ev) return ""; if (ev.unit === "week" && ev.wd != null && (ev.n || 1) === 1) return "🔁 هر " + ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"][ev.wd];
    if (ev.unit === "day" && ev.n === 2) return "🔁 یک روز در میان"; if (ev.unit === "month" && ev.md === 1 && (ev.n || 1) === 1) return "🔁 اولِ هر ماه";
    var u = { day: "روز", week: "هفته", month: "ماه" }[ev.unit] || ""; return "🔁 هر " + (ev.n > 1 ? fa(ev.n) + " " : "") + u; };
  /* the line «امروز» / the coach list show for a recurring plan */
  R.nextText = function (q, iso) { if (!q || !q.every) return ""; if (real(q.when)) return iso ? q.when + "، " + fdate(q.when) : fdate(q.when); var d = q.whenPend && real(q.whenPend.date) ? q.whenPend.date : "";
    return d ? (iso ? d + "، " : "") + fdate(d) + " — روزش هنوز پرسیده است، تأیید نشده" : "روزش هنوز گفته نشده"; };

  /* close the open date question of plan q (answered by a verified record, never deleted: P.answered keeps it) */
  D.closeAsk = function (s, q, why) { if (!s || !q || !PR || !PR.datePends) return 0; var n = 0;
    try { (PR.datePends(s) || []).forEach(function (P) { var keep = []; (P.items || []).forEach(function (it) { if (it && it.plan === q.id && !it.pred) { (P.answered37 = P.answered37 || []).push({ what: it.what, date: it.date, at: nowISO(), by: why }); n++; } else keep.push(it); });
      if (keep.length !== (P.items || []).length) { P.items = keep; if (!keep.length) P.state = "answered"; } }); } catch (e) { }
    return n; };

  /* ======================================================================================================
     (6) deadline_done for a deadline that is only an open date question — B36·D1 (B s14 p13, dB3 p15): the model reported deadline_done (her words
     «… رو دادم»), no deadline record existed yet (its date was never confirmed), so the action was silently ignored and «روزش گذشت — انجام شد؟»
     stayed. The report names the item by its text; the page verifies it names exactly one open date question of this conversation (text contained
     either way) and closes that one with a line; two or none ⇒ nothing, and the model is told. */
  D.deadlineDone = function (a, s) {
    var w = nrm(String((a && (a.what || a.id)) || "")); if (!w || !s || !PR || !PR.datePends) return null; var hits = [];
    (PR.datePends(s) || []).forEach(function (P) { (P.items || []).forEach(function (it) { if (!it || it.pred) return; var x = nrm(it.what), c = D.core(it.what); if (x && (x.indexOf(w) >= 0 || w.indexOf(x) >= 0 || (c.length >= 4 && w.indexOf(c) >= 0))) hits.push({ P: P, it: it }); }); });
    if (hits.length !== 1) return hits.length ? { note: "«" + clip(a.what, 40) + "» به بیش از یک پرسشِ روزِ باز می‌خورد — شناسه یا متنِ دقیقِ همان را بده", quiet: true } : null;
    var h = hits[0]; h.P.items = (h.P.items || []).filter(function (z) { return z !== h.it; }); if (!h.P.items.length) h.P.state = "answered";
    (h.P.answered37 = h.P.answered37 || []).push({ what: h.it.what, date: h.it.date, at: nowISO(), by: "deadline_done" });
    if (h.it.plan) { var q = (s.plans || []).filter(function (y) { return y && y.id === h.it.plan; })[0]; if (q) { delete q.whenPend; delete q.whenAsk; } }
    try { s.msgs.push({ role: "sys", at: nowISO(), text: "✓ «" + clip(h.it.what, 70) + "» — به گفتهٔ خودت انجام شد؛ پرسشِ روزش بسته شد." }); S.put(s); } catch (e) { }
    return "";
  };

  /* ---------- wiring: the old entry points call in here (flag set ⇒ the old function, unchanged) ---------- */
  function wire() {
    PR = A.PR; AS = A.ASSIST; if (!PR || PR._d37) return; PR._d37 = true;
    var O = PR._old36 = { recOf36: PR.recOf36, every36: PR.every36, nextOcc36: PR.nextOcc36, roll36: PR.roll36, occDone36: PR.occDone36, everyLab36: PR.everyLab36, rollItem36: PR.rollItem36 };
    var Q36 = function () { return !!Q().DT36_REC; };
    PR.recOf36 = function (quote) { return D.on() ? R.of(quote) : O.recOf36.apply(this, arguments); };
    PR.every36 = function (ev, ut, pt) { if (!D.on()) return O.every36.apply(this, arguments); if (Q36()) return null; return R.verify(ev, ut, pt); };
    PR.nextOcc36 = function (d, ev) { if (!D.on()) return O.nextOcc36.apply(this, arguments); return R.after(ev, d); };
    PR.roll36 = function (q, td) { if (!D.on()) return O.roll36.apply(this, arguments); if (Q36()) return false; return R.roll(q, td); };
    PR.occDone36 = function (q, ok, at) { if (!D.on()) return O.occDone36.apply(this, arguments); if (Q36()) return false; return R.done(q, ok, at); };
    PR.everyLab36 = function (ev) { if (!D.on()) return O.everyLab36.apply(this, arguments); return R.label(ev); };
    PR.rollItem36 = function (s0, it) { if (!D.on()) return O.rollItem36.apply(this, arguments); if (Q36()) return false; return R.rollItem(s0, it); };
    PR.dueOf37 = function (q, iso) { return R.nextText(q, iso); };
    /* deadline_done: the old action first; when it found no open deadline record, the open date question it names */
    if (AS && AS.DO && AS.DO.deadline_done && !AS.DO.deadline_done._d37) { var dd0 = AS.DO.deadline_done;
      AS.DO.deadline_done = function (a) { var r = dd0.apply(this, arguments); if (!D.on() || !(r && typeof r === "object" && r.quiet)) return r; var s = AS._turnSession || (AS.cur ? AS.cur() : null), r2 = null; try { r2 = D.deadlineDone(a, s); } catch (e) { r2 = null; } return r2 == null ? r : r2; };
      AS.DO.deadline_done._d37 = true; }
    /* practice_log success ⇒ provenance of her message (A36-3) */
    if (AS && AS.DO && AS.DO.practice_log && !AS.DO.practice_log._d37) { var pl0 = AS.DO.practice_log;
      AS.DO.practice_log = function (a) { var r = pl0.apply(this, arguments); try { if (typeof r === "string" && /^✓/.test(r)) { var s = AS._turnSession, M = ((s && s.msgs) || []).filter(function (m) { return m && m.role === "user"; }), u = M[M.length - 1]; if (u) D.filed(s, u.at, "practice", (a && a.prc) || ""); } } catch (e) { } return r; };
      AS.DO.practice_log._d37 = true; }
  }
  wire();
  D.wire = wire;
})(window.APP);
