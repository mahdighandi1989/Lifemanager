/* ===== engine37 — the correction / take-back / stale / proposal engine, rebuilt as ONE module (REBUILD37, owner decision 2026-12-26) =====
   Why: rounds 31–36 patched this family id by id inside a27 (retractRun20 / retractCheck / take36 journal), a38 (staleCore25 / pairs25 / proposals)
   and a45 (ledger); each round closed ≈ 20 ids and opened as many in paths not reached before. This module owns the family's DECISIONS, one place
   each (spec: docs/tours/polya-batch1/reports/rebuild37/engine37_spec.md). The old files only call in here at their existing entry points.
   §10.2: meaning comes from the model's report (retract {msg, fix, old, key, what, rests}) or from provenance the page recorded itself
   (the pending closed ask, the refused-correction note, the corrections' journal, the stored derivation of a computed value). The page only
   verifies; it never reads meaning from her words by regex or digit equality.
   Quarantine: APP.Q31.RB37_ENGINE37_OLD (presettable via window.__llaQ31) ⇒ every decision below returns «not mine» and the old path runs
   unchanged (docs/overhaul/REMOVAL_CANDIDATES.md, «engine37»).
   Loaded BEFORE a27/a38 (build.py order) so that a38's load-time unit table can take E1 below; everything else is called at run time. */
(function (A) {
  var E = A.E37 = A.E37 || {};
  var Q = function () { return A.Q31 || (typeof window !== "undefined" && window.__llaQ31) || {}; };
  E.on = function () { return !Q().RB37_ENGINE37_OLD; };
  /* helpers that live inside a27 / a38 closures; each file hands its own in (E.h27 / E.h38) — one definition, not a copy */
  var H = function (k) { return (E.h27 && E.h27[k]) || (E.h38 && E.h38[k]) || null; };
  var nowIso = function () { return new Date().toISOString(); };
  var clip = function (t, n) { t = String(t == null ? "" : t); return t.length > n ? t.slice(0, n - 1) + "…" : t; };
  var txtOf = function (v) { return v == null ? "" : typeof v === "string" ? v : typeof v === "object" ? String(v.text || v.t || v.value || "") : String(v); };

  /* ---------- E1 · units of time (R35-D-10, D dp2 p9–p10) ----------
     «۱۰ ثانیه ⇐ یه دقیقه» was read as 10 ⇒ 1 (the unit table had no second), so 200 m (= 20 m/s × 10 s) was proposed as 20. A second is a unit of
     the same «time» family as the minute (definition of the unit: 1 min = 60 s); with it the pair is converted to ONE unit before any proposal
     (pairs25: q.b = b·fac(b)/fac(a)) ⇒ 200 ⇒ 1200, ½ min ⇒ 600. This is unit arithmetic on the model-reported old/fix, not meaning. */
  E.UNITS_ADD = [["ثانیه|sec", "sec", "min"]];   // [pattern, canonical unit, insert before this canonical unit]
  E.UFAC_ADD = { sec: ["time", 1 / 60] };
  E.unitsInto = function (UNITS) { if (!E.on()) return UNITS;
    E.UNITS_ADD.forEach(function (u) { if (UNITS.some(function (x) { return x[1] === u[1]; })) return; var i = UNITS.map(function (x) { return x[1]; }).indexOf(u[2]); UNITS.splice(i < 0 ? UNITS.length : i, 0, [u[0], u[1]]); });
    return UNITS; };
  E.ufacInto = function (UFAC, UCAN) { if (!E.on()) return; Object.keys(E.UFAC_ADD).forEach(function (k) { if (UFAC && !UFAC[k]) UFAC[k] = E.UFAC_ADD[k]; if (UCAN && !UCAN[k]) UCAN[k] = 1; }); };

  /* ---------- E2 · take-back of a correction that is still only PENDING (A36-4, A s06 p15) ----------
     The page asked «❓ اصلاحِ «۷ تا» به «۸ تا»؟» (corrAsk31, recorded with the id of the message that carried the correction); she never answered.
     Later the model reports retract {msg: a phrase of THAT message, fix: the ask's OLD value}. Provenance says: the value being taken back was never
     written anywhere — the only record of it is the pending ask. So: the ask is withdrawn, nothing in her records changes, one plain line; never a new
     correction of her own line, never stale proposals. Verified: the quote is in the message the ask was recorded from (or is the ask's own quote),
     the fix equals the ask's old value, and the model's old (if sent) equals the ask's fix. */
  function sameV(a, b) { var V = H("vals33"), I = H("inV33"), qn = H("qNorm"); var va = V ? V(a) : [], vb = V ? V(b) : [];
    if (va.length && vb.length && I) return I(va, vb) && I(vb, va); return !!qn && !!qn(a) && qn(a) === qn(b); }
  E.pendTB = function (s, x, um) {
    if (!E.on() || !s || !x || !um) return null; var C = s.coach || {}, P = C.corrAsk31, qn = H("qNorm"), mid = H("msgId19b"), isU = H("isUser"); if (!P || !qn || !mid || !isU) return null;
    if (["open", "unclear"].indexOf(P.state) < 0) return null;
    var frag = txtOf(x.msg || x.span || x.frag).trim(), fix = txtOf(x.fix).trim(), old = txtOf(x.old).trim(), q = qn(frag); if (!q || !fix) return null;
    var M = (s.msgs || []).filter(function (m) { return isU(m) && m !== um && mid(m) === P.cur; })[0];
    var inAsk = (P.items || []).some(function (y) { return y && y.x && qn(txtOf(y.x.msg)).indexOf(q) >= 0; });
    if (!(M && qn(M.text).indexOf(q) >= 0) && !inAsk) return null;
    var it = (P.items || []).filter(function (y) { return y && y.q && sameV(fix, y.q.old) && (!old || sameV(old, y.q.fix)); })[0]; if (!it) return null;
    return { of: P.cur, item: it, line: "↩ اصلاحِ «" + clip(it.q.fix, 40) + "» را پس گرفتی — هنوز ثبت نشده بود (صفحه فقط پرسیده بود «" + clip(P.q, 60) + "»)؛ آن پرسش کنار رفت و «" + clip(it.q.old, 40) + "» همان‌طور که بود ماند. چیزی عوض نشد." };
  };
  /* the effect of E2, on the ask and on its journal rows (same shape ask32's answer leaves: P.state/P.ans, row.ans32) */
  E.pendTBApply = function (s, P37, um) { try { var C = s.coach || {}, P = C.corrAsk31, mid = H("msgId19b"); if (!P) return;
      var A0 = { at: nowIso(), by: mid ? mid(um) : "", t: clip(txtOf(um && um.text), 160), pol: "tb37", line: P37.line, tb37: true };
      P.state = "withdrawn"; P.ans = A0;
      (C.tb37 = C.tb37 || []).push({ at: A0.at, cur: A0.by, of: P.cur, q: P.q, items: JSON.parse(JSON.stringify(P.items || [])) });
      (C.retracts || []).forEach(function (r) { if (r && r.cur === P.cur && r.ask31 === "confirm" && !r.ans32) r.ans32 = A0; });
      if (C.retNote && C.retNote.cur === P.cur) { C.retNote.refused = ["خودش اصلاحِ «" + clip(P37.item.q.fix, 40) + "» را که صفحه فقط پرسیده بود پس گرفت — چیزی عوض نشد"]; C.retNote.shown = ""; C.retNote.ch = []; C.retNote.pend = []; }
    } catch (e) { console.warn(e); } };

  /* E2b · take-back of that withdrawal (A s06 p16 «آره، ۵۰ − ۴۲ = ۸؛ پس همون ۸ درسته»): the model quotes the message that withdrew the ask and
     reports the ask's FIX ⇒ that is her «yes» to the original ask: the ask's own report is applied against the message it was recorded from
     (exactly the path corrAnswer31 takes for «بله»). Verified by the withdrawal row (C.tb37) the page recorded, not by her words. */
  E.unTB = function (s, x, um) {
    if (!E.on() || !s || !x || !um) return null; var C = s.coach || {}, L = C.tb37 || [], qn = H("qNorm"), mid = H("msgId19b"), isU = H("isUser"); if (!L.length || !qn || !mid || !isU) return null;
    var frag = txtOf(x.msg || x.span || x.frag).trim(), fix = txtOf(x.fix).trim(), q = qn(frag); if (!q || !fix) return null;
    var M = (s.msgs || []).filter(function (m) { return isU(m) && m !== um && qn(m.text).indexOf(q) >= 0; }).pop(); if (!M) return null;
    var T = L.filter(function (t) { return t && !t.undone && t.cur === mid(M); }).pop(); if (!T) return null;
    var it = (T.items || []).filter(function (y) { return y && y.q && y.x && sameV(fix, y.q.fix); })[0]; if (!it) return null;
    var um0 = (s.msgs || []).filter(function (m) { return isU(m) && mid(m) === T.of; })[0]; if (!um0) return null;
    return { T: T, x: JSON.parse(JSON.stringify(it.x)), um: um0 };
  };
  E.unTBApply = function (s, U, umCur) { try { var C = s.coach || {}, P = C.corrAsk31, mid = H("msgId19b"); U.T.undone = { at: nowIso(), by: mid ? mid(umCur) : "" };
      if (P && P.cur === U.T.of && P.state === "withdrawn") { P.state = "yes"; P.ans = { at: nowIso(), by: U.T.undone.by, t: clip(txtOf(umCur && umCur.text), 160), pol: "yes", tb37undo: true }; }
    } catch (e) { console.warn(e); } };
  /* her line for a TB37 refusal-shaped result (the a27 «این اصلاح انجام نشد: …» frame is wrong for a take-back that WAS done) */
  E.errLine = function (e) { e = String(e || ""); return /^TB37:/.test(e) ? e.slice(5) : null; };

  /* ---------- E4 · which written number IS the corrected datum (A s06 p16 «۴۲ ⇒ ۴۸», p15 «۵۶ ⇒ ۴۹، ۵۰ ⇒ ۴۳»; W2/W3 family) ----------
     The stale engine took every occurrence equal in digits to the old value as the datum, so «۶ × ۷ = ۴۲» (7 workers per server) became a dependant of
     «۷ تا می‌مونه» (licences left) in the same message. Provenance: the datum's own clause in its source message is recorded (cl29 ⇒ q.cl37, q.src35).
     In that source message an equal bare small count written BEFORE that clause is another quantity («۷ تا سرور داریم، … ۶ × ۷ = ۴۲ …، … ۷ تا
     می‌مونه»); an amount restated before the clause stays the datum; inside or after the clause, and in later messages, the existing matching holds
     («… ۴۸ تا … ۴۸ − ۴۲ = ۶» keeps «۶ ⇒ ۷», r35_stale35 A34-16). */
  E.rootKeep = function (o, r, RC, opt) { try {
      if (!r || r.st !== "old" || !r.q) return r; var q = r.q, rc = RC[o.ri] || {}, t = String(rc.t || ""), cl = String((q.oth31 ? q.cl37 : (opt && opt.clause) || q.cl37) || "").trim();   // the current correction: the clause located from the model's quote; another datum: its recorded clause
      if (!cl) return r; var i = t.indexOf(cl); if (i < 0) return r;   // the clause is not in this text ⇒ not the source message: the existing rule
      if (q.src35 && rc.mid && rc.mid !== q.src35) return r;
      if (o.s >= i) return r;   // inside or after the quoted clause ⇒ the existing rule
      /* written BEFORE the clause: only a bare small count is set apart (equal small integers collide: «۷ تا سرور» ≠ «۷ تا لایسنس»); an amount with a
         magnitude word or a decimal («۱ میلیون و ۱۰۰», restated before her range «از ۹۰۰ هزار تا ۱ میلیون و ۱۰۰», r31 B nB3) keeps the existing rule */
      var after = t.slice(o.e, o.e + 14), mag = /^[\s‌]*(?:و[\s‌]+[0-9۰-۹]|هزار|میلیون|میلیارد)/.test(after);
      return (!mag && Number.isInteger(o.v) && Math.abs(o.v) < 100 && !o.mag30) ? null : r;
    } catch (e) { return r; } };

  /* the clause of her message that the MODEL quoted (D.ctx31 = retract.msg): the corrected occurrence is located by the report, not by the first clause
     that happens to hold the same digits («۷ تا سرور داریم» ≠ «… ۷ تا می‌مونه»). The quote must hold the old value; otherwise the existing rule. */
  E.quoteClause = function (text, D, clauses, fzHas) { try { var t = String(text || ""), q = String(D.ctx31 || "").trim(), o = String(D.o || "").trim();
      if (!t || !q || !fzHas(t, q)) return "";
      if (o && !fzHas(q, o) && !(D.parts || []).some(function (p) { return fzHas(q, p.o); })) return "";
      var CL = clauses(t) || [], first = CL.filter(function (c) { return o && fzHas(c, o); })[0];
      if (first && (fzHas(first, q) || fzHas(q, first))) return "";   // the old rule already picks the quoted clause ⇒ nothing to decide here
      var C = CL.filter(function (c) { return fzHas(c, q); }); return C.length ? C[0] : q;
    } catch (e) { return ""; } };

  /* ---------- E6 · the model's explicit «rests» (B36·D4, B nB2 p8) ----------
     The contract: rests = the results that really rest on this datum; [] = none. The page's own relation reader (liveRestsOn) answered «yes/unknown»
     for «۳۰ تا کارتن لازمه … پس ۴ تا کم میاد» and «۱۲ هزار و ۵۰۰ × ۴ = ۵۰ هزار» after «کارتن ۱۸ ⇒ ۲۰ هزار» — neither holds 18 — and told her they
     «no longer hold». With an explicit [] the page only VERIFIES: a chat result is set aside only when its own text holds the old value and the
     page's reader found a written relation from it («yes»), OR when the stale engine run of the same correction reached a number of that result (its
     own derived list holds a number of the result: «۷.۵ متر مکعب میشه ۷۵۰۰ لیتر» after «۵۰ ⇒ ۶۰ متر مربع», «… ۹ میلیون و ۹۰۰ + … = ۱۲ میلیون و ۷۰۰»
     after «۱٫۵ ⇒ ۱٫۴۴»); otherwise the mark is taken back (E37.restAfter) and nothing is asked. No rests sent ⇒ the existing rule. */
  /* an older quarantine flag of the same result loop (S35_ORDRES: the round-34 order rule) asks for that loop's old path ⇒ E6 stands aside too */
  E.restAfter = function (R, ss, ch, chS) { var V = H("vals33"); var MAG = [1e3, 1e6, 1e9], real = function (L) { return L.filter(function (v) { return MAG.indexOf(v) < 0; }); };   // a bare «هزار/میلیون» read alone is not a number of hers
    var reached = ss && ss.old ? real(V ? V(String(ss.old)) : []) : [];
    (R.e37r || []).forEach(function (e) { var nums = real(V ? V(String((e.src20 && e.src20.span) || "")) : []); var hit = nums.some(function (v) { return reached.some(function (w) { return Math.abs(v - w) < 1e-9 * Math.max(1, Math.abs(v)); }); });
      if (hit || !e.stale || e.stale.by !== R.curId) return; delete e.stale;
      var lab = "نتیجهٔ «", k = String(e.src20.span).replace(/[«»]/g, "").slice(0, 12);
      for (var i = ch.length - 1; i >= 0; i--) { var l = String(ch[i]); if (l.indexOf(lab) === 0 && (l.indexOf("دیگر برقرار نیست") > 0 || l.indexOf("حساب شده بود؟") > 0) && l.indexOf(k) >= 0) ch.splice(i, 1); }
      for (var j = chS.length - 1; j >= 0; j--) { var r = String((chS[j] && chS[j].rec) || ""); if (r.indexOf(lab) === 0 && r.indexOf(k) >= 0) chS.splice(j, 1); } });
    R.e37r = null; };
  E.restHit = function (rests, rel, hasOld) { if (!E.on() || Q().S35_ORDRES || !Array.isArray(rests) || rests.length) return null; return rel === "yes" && !!hasOld; };

  /* ---------- E7 · a class key («ans», «lesson») names a KIND, not a record (B36·D4, B nB1 p4) ----------
     retract {key: "ans", msg: «… ۲ میلیون و ۸۰۰ منهای ۵۰۰ هزار میشه ۲ میلیون و ۵۰۰»} withdrew the mind event of the OTHER, correct result of the same
     message («۹ میلیون و ۹۰۰ + ۲ میلیون و ۸۰۰ = ۱۲ میلیون و ۷۰۰»): every event of that kind in the source message matched the key. A key with no id
     binds to the event whose recorded span holds the quoted part; an event whose span is known NOT to hold it (over(span) === false) stays. */
  E.keyHit = function (RK, ov, span, frag) { if (String(RK || "").indexOf(":") >= 0 || ov === true) return true; if (ov === false) return false;
    var qn = H("qNorm"), a = qn ? qn(span) : "", b = qn ? qn(frag) : ""; if (!a || !b) return true;   // no recorded span / no quote ⇒ the existing rule
    return a.indexOf(b) >= 0 || b.indexOf(a) >= 0; };

  /* ---------- E8 · a correction of the message a 🎯 verdict was judged from (A35-4, A s05 p28) ----------
     take36 (TK36_FCEV) put the correction beside the verdict's evidence only when the evidence quote stood at the very START of the source message;
     round 36's practice_log quoted «جلسهٔ شنبه ۹ آبان …» from «سلام. جلسهٔ شنبه ۹ آبان …» ⇒ «چیزی ثبت نشده بود». Provenance is containment: the
     recorded evidence quote lies in the source message, and the model's quote lies in that evidence (or holds it). */
  E.evIn = function (srcT, jq, q) { srcT = String(srcT || ""); jq = String(jq || ""); q = String(q || ""); if (!srcT || jq.length < 8) return false;
    if (srcT.indexOf(jq.slice(0, Math.min(jq.length, 120))) < 0) return false; return !q || jq.indexOf(q) >= 0 || q.indexOf(jq) >= 0; };

  /* ---------- E10 · a take-back changes the value the ledger's rewritten steps were built on (A36-5, A s01 p74–p75) ----------
     Rent 18 ⇒ 18.5 ⇒ 19, she accepted the page's proposals «۲۳٫۱۸» and «۰٫۳۹» (built on 19), then took both corrections back (19 ⇒ 18). The undo
     restored what the corrections had written, but the two «کارِ پیشینِ تو» steps she had rewritten from 19 kept «✓ درست · همه درست». Provenance: the
     step's own derivation record (der33: «۱۸٫۵ ⇒ ۱۹» at the time she accepted) and her rewrite (fixed.at, the same accept). A step built on the
     taken-back value is stale — ⟳ with the restored value, no number proposed (the page does not recompute an unwritten relation). */
  function vEq(a, b) { var V = H("vals33"), I = H("inV33"); var va = V ? V(a) : [], vb = V ? V(b) : []; return !!(va.length && vb.length && I && I(va, vb) && I(vb, va)); }
  E.tbLedger = function (s, TB) { if (!E.on() || !s || !TB) return ""; var C = s.coach || {}, und = txtOf(TB.old || TB.frag).trim(), rest = txtOf(TB.fix).trim(); if (!und || !rest) return "";
    var at = nowIso(), n = 0, seen = [], P = [];
    var take = function (pr) { if (pr && Array.isArray(pr.steps) && seen.indexOf(pr) < 0) { seen.push(pr); P.push(pr); } };
    Object.keys(C.story || {}).forEach(function (k) { var T = C.story[k] || {}; take(T.prior); (T.items || []).forEach(function (it) { take(it && it.prior); }); });
    P.forEach(function (pr) { var Tset = []; pr.steps.forEach(function (x) { (x.der33 || []).forEach(function (d) { if (d && d.at && vEq(d.fix, und)) Tset.push(String(d.at)); }); });
      if (!Tset.length) return;
      pr.steps.forEach(function (x) { if (!x || x.stale || x.test) return; var L = (x.der33 || [])[(x.der33 || []).length - 1];
        var on = (L && vEq(L.fix, und)) || (x.fixed && Tset.indexOf(String(x.fixed.at || "")) >= 0); if (!on) return;
        x.stale = { frag: clip(und, 60), fix: clip(rest, 60), at: at, nums: [], by: "tb37" }; x.her = ""; n++; }); });
    if (n) { try { if (A.S && A.S.put) A.S.put(s); } catch (e) { } }
    var nD = []; P.forEach(function (pr) { pr.steps.forEach(function (x) { if (x && x.stale && x.stale.by === "tb37" && x.stale.at === at && nD.indexOf(x.n) < 0) nD.push(x.n); }); });   // the same ledger can sit under the story and its item
    var faN = function (k) { return String(k).replace(/[0-9]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[+d]; }); }; n = nD.length;
    return n ? "«کارِ پیشینِ تو»: " + (n === 1 ? "گامِ " + faN(nD[0]) : "گام‌های " + nD.sort(function (a, b) { return a - b; }).map(faN).join("، ")) + " که با «" + clip(und, 30) + "» بازنویسی کرده بودی کهنه شد — با «" + clip(rest, 30) + "» دوباره حساب شود" : ""; };

  /* ---------- E11 · the value the model reports keeps her copula clitic (C36-10 «۱۵ تان», B34·D8 «۲۰ هزار تومنه», «۹ تیکه‌ست») ----------
     The contract asks for «عینِ مقدارِ درست از همین پیامش»; the model copied her verb with it, and the page wrote «۱۵ تان» into the statement. Only the
     written FORM is normalised — a colloquial «is/are» clitic on the last word (ـه، ه، ن، ند، ست، است) after a number, «تا» or a unit/amount word is
     dropped; the value and her own message are untouched. Anything else is left exactly as reported. */
  var STEM11 = /(?:[0-9۰-۹٠-٩]|(?:^|[\s‌])(?:تا|تومن|تومان|ریال|هزار|میلیون|میلیارد|متر|سانت|کیلو|گرم|لیتر|دقیقه|ثانیه|ساعت|روز|هفته|ماه|سال|نفر|تیکه|تکه|عدد|درصد))$/;
  E.fixNorm = function (fix, msg) { if (!E.on() || typeof fix !== "string") return fix; var t = fix.trim(), m = /^(.*?)(?:[\s‌]*ـه|‌?(?:است|ست)|(?<=[0-9۰-۹٠-٩])ه{1,2}|(?<=(?:(?:^|[\s‌])تا|نفر))ن(?:د)?|(?<=(?:تومن|تومان|هزار|میلیون|میلیارد|متر|کیلو|گرم|لیتر|دقیقه|ثانیه|ساعت|نفر|تیکه|تکه))ه)$/.exec(t);
    if (!m || !m[1] || !STEM11.test(m[1].trim())) return fix;
    /* her old value was written with the same clitic («دقیقه‌ای ۲ لیتره» ⇒ «۱٫۶ لیتره», «۱۰ متره» ⇒ «۱۴ متره»): the pair is parallel, nothing to normalise
       (stripping one side only would make «۲ لیتره ⇒ ۱٫۶ لیتر» a different pair and reach her other «۲ لیتر», r26 A26-34) */
    var stem = m[1].trim(), suf = t.slice(m[1].length).replace(/^[\s‌ـ]+/, ""), last = (stem.split(/[\s‌]+/).pop() || "");
    if (msg && suf) { var M = String(msg); if (/^[0-9۰-۹٠-٩.٫]+$/.test(last) ? new RegExp("[0-9۰-۹٠-٩][\\s‌ـ]*" + suf + "(?![آ-ی])").test(M) : M.indexOf(last + suf) >= 0 || M.indexOf(last + "‌" + suf) >= 0) return fix; }
    return stem; };

  /* ---------- E13 · one proposal per number in one turn (R36-D-28 shape; B nB3 p13: «۱۰ میلیون و ۴۰۰ ⇒ ۱۱ میلیون و ۸۵۰» beside «⇒ ۱۲ میلیون و ۱۵۰») ----------
     Two corrections landing in one message each listed the dependants they reached; the list of the FIRST was computed before the second applied, so
     the same number got two values. The later list is computed with every correction of the turn already applied (the current inputs). So a number
     proposed again by a later list of the same turn leaves the earlier list; an earlier list left empty goes. Only this turn's lines are touched. */
  var LIST13 = /^(عددهای حساب‌شده از «[^»]*»: «)([^»]*)(» — کهنه پس از اصلاح — با «[^»]*» دوباره حساب شود \()([^)]*)(\).*)$/;
  E.dedupeCh = function (ch) { if (!E.on() || !Array.isArray(ch) || ch.length < 2) return ch;
    var P = ch.map(function (l) { var m = LIST13.exec(String(l)); if (!m) return null; return { m: m, pairs: m[4].split("، ").map(function (q) { var k = q.split(" ⇒ "); return { raw: q, x: (k[0] || "").trim() }; }) }; });
    var out = []; ch.forEach(function (l, i) { var p = P[i]; if (!p) { out.push(l); return; }
      var later = {}; P.slice(i + 1).forEach(function (q) { if (q) q.pairs.forEach(function (z) { if (z.x) later[z.x] = 1; }); });
      var keep = p.pairs.filter(function (z) { return !later[z.x]; }); if (keep.length === p.pairs.length) { out.push(l); return; } if (!keep.length) return;
      var names = p.m[2].split("، ").filter(function (n) { return !later[n.trim()]; });
      out.push(p.m[1] + names.join("، ") + p.m[3] + keep.map(function (z) { return z.raw; }).join("، ") + p.m[5]); });
    return out; };

  /* ---------- E12 · the current inputs of a recompute come from the SAME problem (engine37b; C36-10, C s23 p17 «۳ ⇒ ۳٫۳۳») ----------
     «۱۲ ⇒ ۱۵ مهمان» recomputed her «۲۴ ÷ ۸ = ۳» with «all current data» (props29 Dall), and the other problem's correction «تخم‌مرغ ۸ ⇒ ۹» replaced
     the cake's «÷ ۸» (30 ÷ 9 = 3.33; right 30 ÷ 8 = 3.75). Provenance: the chat story records which message belongs to which problem
     (story[K].items[].mid). A registered correction whose source message belongs to ANOTHER problem than the current correction's source is not an
     input of this recompute. Unknown problem of either side ⇒ kept (the existing rule). */
  function probKey(se) { var T = (se && se.coach && se.coach.story) || {}, key = {}; Object.keys(T).forEach(function (K) { ((T[K] && T[K].items) || []).forEach(function (it) { if (it && it.mid && !(it.mid in key)) key[it.mid] = K; }); }); return key; }
  E.sameProbList = function (others, e) { try { if (!E.on() || !Array.isArray(others) || !others.length || !e) return others;
      var AS = A.ASSIST || {}, se = AS._turnSession || (AS.cur && AS.cur()), key = probKey(se), m0 = e.src035 || e.src0 || e.src, k0 = m0 ? key[m0] : null; if (!k0) return others;
      return others.filter(function (x) { var m = x && (x.src035 || x.src0 || x.src), k = m ? key[m] : null; return !k || k === k0; });
    } catch (er) { return others; } };

  /* ---------- E14 · the corrected pair follows the model's `old` when it is verified in the quote (engine37b; C s23 p25) ----------
     retract {msg: «هر کیک ۸ تیکه نمیشه، ۱۰ تیکه میشه», old: «۱۰», fix: «۹»}: the page's own diff took the quote's FIRST number (8) as the old value, so
     «۳۰ ÷ ۸ = ۳٫۷۵» was recomputed as 30 ÷ 9 = 3.33. The model's `old` is a reported field and it is present in the quote ⇒ the pair is old ⇒ fix. */
  E.pairOf = function (D21, R) { var dflt = D21 && D21.o ? D21 : { o: R.old || R.frag, n: R.fix }; try { if (!E.on() || !R) return dflt;
      var old = txtOf(R.old).trim(), V = H("vals33"), qn = H("qNorm"); if (!old || !V || !qn) return dflt; var vo = V(old); if (vo.length !== 1) return dflt;
      if (qn(R.frag).indexOf(qn(old)) < 0) return dflt; var vd = V(String(dflt.o || "")); if (vd.some(function (v) { return Math.abs(v - vo[0]) < 1e-9; })) return dflt;
      return { o: old, n: txtOf(R.fix).trim() || dflt.n }; } catch (e) { return dflt; } };

  /* ---------- E9 · a recomputed number only from her written derivation with verified operands (engine37b; C s23, C36-10, C32-7) ----------
     Two shapes of wrong numbers came out of staleCore25:
     (a) a DATUM offered as a result: «۱۰ ⇒ ۱۶» (10 pieces per cake), «۳ ⇒ ۰ / ۴ / ۶» (3 pieces each) — a number of the statement or of her data message
         with no written relation of its own (rel "") that is the current value of a datum on record (a registered correction's new value among this
         recompute's parts) got a value from the guessed one-step relation (class ج). It is that datum, not a dependant ⇒ it leaves the list, unless the
         same number is also a verified dependant elsewhere in the list (her restatement of it).
     (b) a written relation with a STALE operand: «۳۰ ÷ ۸ = ۳٫۷۵» recomputed with the new divisor (⇒ ۳٫۳۳) while «۳۰» is the value of her ledger step 1,
         itself stale since «۱۵ ⇒ ۱۸ مهمان». Provenance: the «کارِ پیشینِ تو» step marks (st37) and the step's own rewrite by accepting a page proposal (acc37).
         In such a page-rewritten step an operand equal to the result of another ledger step that is stale ⇒ the recompute cannot be verified ⇒ no number; the plain «بی پیشنهاد … خودت دوباره حساب کن» line stays. */
  /* (c) her written one-step relation «a op b» recomputed by the page itself: an operand that is the corrected value takes the new value, an operand that is
     a verified dependant in this list takes its proposal, any other operand stays as she wrote it — only when no operand is stale (b). The value is
     offered when the engine had none; when the engine has a different value its value stays (the factor may stand for one of several, r31 nB3). */
  var OP9 = { "×": function (a, b) { return a * b; }, "*": function (a, b) { return a * b; }, "x": function (a, b) { return a * b; }, "÷": function (a, b) { return b ? a / b : NaN; }, "/": function (a, b) { return b ? a / b : NaN; }, "+": function (a, b) { return a + b; }, "−": function (a, b) { return a - b; }, "-": function (a, b) { return a - b; } };
  function rel9(rel) { var m = /^\s*(.+?)\s*([×*x÷\/+−-])\s*(.+?)\s*$/.exec(String(rel || "")); if (!m) return null; var V = H("vals33"), a = V ? V(m[1]) : [], b = V ? V(m[3]) : []; return a.length === 1 && b.length === 1 && OP9[m[2]] ? { a: a[0], b: b[0], f: OP9[m[2]] } : null; }
  /* her written one-step relation ending at the number: «۲۰ متر بر ثانیه، ضربدر ۱۰ میشه ۲۰۰» ⇒ «۲۰ × ۱۰»; res = the number follows a result marker */
  var OPW9 = /([0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)[^0-9۰-۹٠-٩.!؟?\n]{0,28}?(ضرب[\s‌]*در|×|\*|تقسیم[\s‌]*بر|÷|\/|به[\s‌]*علاوه(?:ٔ|‌ی)?|\+|منهای|−)[\s‌]*([0-9۰-۹٠-٩]+(?:[.٫][0-9۰-۹٠-٩]+)?)[^0-9۰-۹٠-٩.!؟?\n]{0,24}?(?:میشه|می[\s‌]*شه|می[\s‌]*شود|=)[\s‌]*$/;
  var OPN9 = function (w) { return /ضرب|×|\*/.test(w) ? "×" : /تقسیم|÷|\//.test(w) ? "÷" : /علاوه|\+/.test(w) ? "+" : "−"; };
  function sent9(T, raw, pos) { var i = pos != null && pos >= 0 && T.substr(pos, String(raw || "").length) === String(raw || "") ? pos : -1;
    if (i < 0) { var re9 = new RegExp("(?<![0-9۰-۹٠-٩.٫])" + String(raw || "").replace(/[.٫]/g, "[.٫]") + "(?![0-9۰-۹٠-٩])"), mm = re9.exec(T); i = mm ? mm.index : -1; } if (i < 0) return null; var pre = T.slice(Math.max(0, i - 90), i), cut = Math.max(pre.lastIndexOf("."), pre.lastIndexOf("؛"), pre.lastIndexOf("\n")); if (cut >= 0) pre = pre.slice(cut + 1);
    var m = OPW9.exec(pre); if (m) return { rel: m[1] + " " + OPN9(m[2]) + " " + m[3], res: true };
    return { rel: "", res: /(?:میشه|می[\s‌]*شه|می[\s‌]*شود|=|≈|یعنی|(?:^|[\s‌،,])پس)(?:[\s‌]+[^0-9۰-۹٠-٩\s‌]{1,12}){0,3}[\s‌]*$/.test(pre) }; }
  E.verifyItems = function (items, RC, all, pairs) { try { if (!E.on() || !Array.isArray(items) || !items.length) return items; var V = H("vals33"); if (!V) return items;
      var eq = function (a, b) { return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)); };
      /* a stale step's value is its WRITTEN result only (after «=، میشه، ≈», or the one number of a text that states a value): a step with no result («… ۱۲ قسط، قسطش رو هنوز حساب نکردم») gives none (engine37c, F37-2) */
      var staleRes = []; (RC || []).forEach(function (rc) { if (!rc || !rc.st37 || !/^prior:/.test(String(rc.k || ""))) return; var t = String(rc.t || ""), R = /(?:=|≈|میشه|می[\s‌]*شه|می[\s‌]*شود)[\s‌]*(?=[0-9۰-۹٠-٩])/g, m, at = -1;
        while ((m = R.exec(t))) at = m.index + m[0].length; var L = at >= 0 ? V(t.slice(at)) : V(t); if (at < 0 && L.length !== 1) return;   // a text with ONE number states that value («آره، همون ۳۰ درسته», C s23 step 1)
        if (L.length) staleRes.push({ k: rc.k, v: L[0] }); });
      var faN9 = function (v) { return String(+(+v).toPrecision(10)).replace(/\./g, "٫").replace(/[0-9]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹"[+d]; }); };
      var verified = items.filter(function (x) { return x && x.re != null && x.rel; });
      var out = items.filter(function (x) { if (!x) return false;
        return true; });
      out.forEach(function (x) { if (x.re == null || !/^prior:/.test(String(x.k || ""))) return; var row = (RC || []).filter(function (rc) { return rc && rc.k === x.k; })[0]; if (!row || !row.acc37) return;   // only a step the page rewrote from an accepted proposal: its operands are the page's own earlier values
        /* operands = the step's WRITTEN relation only (the engine's rel, or her «a op b = X» ending at X), never every number of the text — «با ۱۲ درصد پرت،
           ۲۰ × ۱٫۱۲ = ۲۲٫۴»: the «۱۲» of the prose is no operand (engine37c, F37-2) */
        var w9 = (x.rel || x.rel9) ? null : sent9(String(row.t || ""), x.raw, x.pos != null ? x.pos % 1e6 : null), r9 = rel9(x.rel || x.rel9 || (w9 && w9.rel) || ""); if (!r9) return;
        var dep9 = function (v) { return out.some(function (y) { return y !== x && y.re != null && eq(y.v, v); }); };   // an operand that is itself a dependant of THIS correction is recomputed with it (tD1 «۲۰ ⇒ ۲۲» inside «۲۲٫۴»)
        var hit = null; [r9.a, r9.b].some(function (v) { if (dep9(v)) return false; var r = staleRes.filter(function (q) { return q.k !== x.k && eq(q.v, v); })[0]; if (r) hit = { v: v, n: String(r.k).split(":")[1] }; return !!r; });
        if (hit) { x.re = null; x.ask = false; x.blk35 = "op37"; x.op37 = { v: faN9(hit.v), n: faN9(hit.n) }; x.e37 = "stale-operand"; } });   // (b): the reason she sees names that operand and that step (blkF35)
      /* (a) no written relation known to the engine (rel ""): her own sentence must show one, «a ⟨op⟩ b میشه/= X» ending at X; otherwise no number, and a
         number of the statement / her data that is not a result she wrote is not a dependant at all («هر کیک ۱۰ تیکه میشه», «۳ تیکه می‌خورن») */
      var W9 = function (x) { return x.v * (x.mag || 1); };
      /* a datum ON RECORD: the current value of a registered correction of this recompute (props29 Dall parts: «۸ ⇒ ۱۰ تیکه», «۲ ⇒ ۳ تیکه») — provenance,
         not the absence of a marker word (bank #68 «به هر کی ۴ تا رسید», #59 «سالی ۳۲٫۴ میلیون سود» are her results) */
      var AS9 = A.ASSIST || {}, se9 = AS9._turnSession || (AS9.cur && AS9.cur()), reg9 = [], key9 = probKey(se9);
      try { reg9 = se9 && typeof A.liveCorrReg29 === "function" ? A.liveCorrReg29(se9.id).filter(function (e) { return e && !e.sup && !e.back && e.b != null; }) : []; } catch (eR) { reg9 = []; }
      var isDatum = function (x) { if ((pairs || []).some(function (q) { return q && q.b != null && !q.mult && eq(q.b, x.v); })) return true;
        var row = (RC || []).filter(function (rc) { return rc && rc.k === x.k; })[0], k0 = row && row.mid ? key9[row.mid] : null;
        return reg9.some(function (e) { var m = e.src035 || e.src0 || e.src, k = m ? key9[m] : null; return eq(+e.b, x.v) && (!k0 || !k || k === k0); }); };   // «۲٫۷۵ میلیارد» and «۲۷۵۰ میلیون» are one value
      var restated = function (x) { return verified.some(function (y) { return y !== x && y.rel && (eq(y.v, x.v) || eq(W9(y), W9(x))); }) || items.some(function (y) { return y !== x && y.re != null && eq(W9(y), W9(x)) && y.k !== x.k; }); };
      var REC9 = /^(?:prior:|stmt$|u\.|dl:|msg:)/;   // the session's records; single-text probes (x, res:, src, span …) carry no context and are left alone
      out = out.filter(function (x) { if (x.rel || x.e37 || !REC9.test(String(x.k || ""))) return true; if (restated(x)) return true;
        var row = (RC || []).filter(function (rc) { return rc && rc.k === x.k; })[0], T = String((row && row.t) || ""), w = sent9(T, x.raw, x.pos != null ? x.pos % 1e6 : null);
        if (w && w.rel) { x.rel9 = w.rel; return true; }
        if (w && w.res) return true;   // a result she wrote in words («… = ۵ میلیون و ۷۰۰», «پس روزی حدودِ ۱۳ دقیقه»): the engine's own reading of her chain stays
        if (/^(?:stmt$|u\.|dl:|msg:)/.test(String(x.k || "")) && isDatum(x)) return false;   // the current value of a datum on record («هر کیک ۱۰ تیکه» after «۸ ⇒ ۱۰»), not a result
        return true; });   // a ledger step: the engine's own chain through her other records stays (tD1 «۲۲٫۴ ⇒ ۲۴٫۶۴», pwD1 «۱۷۰۰ ⇒ ۱۳۶۰»)
      out.forEach(function (x) { if (x.e37 || !(x.rel || x.rel9)) return; var r9 = rel9(x.rel9 || x.rel); if (!r9) return;
        var cur = function (v) { var p = (pairs || []).filter(function (q) { return q && q.a != null && q.b != null && eq(q.a, v); })[0]; if (p) return { v: p.b, ch: true };
          var d = out.filter(function (y) { return y !== x && y.re != null && y.rel && eq(y.v, v); })[0]; if (d) return { v: d.re, ch: true }; return { v: v, ch: false }; };
        var row9 = (RC || []).filter(function (rc) { return rc && rc.k === x.k; })[0], depA = function (v) { return out.some(function (y) { return y !== x && y.re != null && eq(y.v, v); }); };
        if (row9 && row9.acc37 && staleRes.some(function (r) { return r.k !== x.k && ((eq(r.v, r9.a) && !depA(r9.a)) || (eq(r.v, r9.b) && !depA(r9.b))); })) return;
        var A1 = cur(r9.a), B1 = cur(r9.b);
        /* (d) a PROPOSED number whose written relation is known and NONE of whose operands is the corrected value or a dependant of this correction ⇒ the
           number does not depend on it: it leaves the list (a number only asked about stays asked) (r31 A_s07 «۱ = ۱۶ − ۱۵» after «۸ ⇒ ۹»; engine37c, F37-3) */
        if (!A1.ch && !B1.ch) { var chg = function (v) { return (pairs || []).some(function (q) { return q && q.a != null && eq(q.a, v); }) || out.some(function (y) { return y !== x && y.re != null && eq(y.v, v); }); };
          /* only plain numbers: an operand with a unit or magnitude («۲۰۰۰۰ متر مربع × ۰٫۰۰۵ متر») may be a corrected value in other units (C_pwC1 «۱۰۰ ⇒ ۲۱۰») */
          var sd = /^\s*(.+?)\s*[×*x÷\/+−-]\s*(.+?)\s*$/.exec(String(x.rel9 || x.rel || "")), bare = sd && !/[A-Za-z\u0600-\u06FF]/.test((sd[1] + sd[2]).replace(/[۰-۹٠-٩٫٬،]/g, ""));
          if (bare && x.re != null && !chg(r9.a) && !chg(r9.b)) x.e37 = "indep"; return; }   
        if (eq(r9.a, r9.b)) return;   /* «۲ + ۲»: which «۲» is the dependant is not on record ⇒ no number (r25 D25-19) */ var v9 = r9.f(A1.v, B1.v); if (!isFinite(v9)) return; v9 = +v9.toPrecision(10);
        if (x.re == null && x.blk35) return;   // the engine already found an operand with no recorded origin (r35_stale35 A34-5 «۱۲۱۶۰») ⇒ stays without a number
        if (x.re == null) { x.re = v9; x.ask = false; x.blk35 = false; x.e37 = "derived"; } else if (!eq(x.re, v9)) x.e37 = "disagree"; });   // the engine's own value stays (r31 nB3 «۴۲ ⇒ ۴۳»: one table of six changed, not the factor)
      out = out.filter(function (x) { return !(x.re == null && !x.rel && /^(?:stmt$|u\.|dl:)/.test(String(x.k || "")) && isDatum(x) && !verified.some(function (y) { return eq(y.v, x.v); })); });   // a datum on record never sits in the list
      out = out.filter(function (x) { return x.e37 !== "indep"; });   // (d)
      if (all && all.same35) out.same35 = all.same35;
      return out; } catch (e) { E.lastErr = String(e && e.stack || e); return items; } };   // a failure here leaves the engine's items as they were; the error is kept for tests

  /* engine37c (F37-2): the line for a number held back because an operand of its written relation is the written result of another stale step */
  E.opLine = function (items, sure, fmt) { try { var seen = {}, L = [];
      (items || []).forEach(function (x) { if (!x || x.re != null || x.blk35 !== "op37" || !x.op37) return; var t = fmt(x); if (seen[t] || (sure || []).some(function (y) { return fmt(y) === t; })) return; seen[t] = 1;
        L.push(" — «" + t + "»: بی پیشنهاد — عددِ «" + x.op37.v + "» در حسابش نتیجهٔ گامِ " + x.op37.n + " است که خودش کهنه شد؛ اول آن گام را دوباره حساب کن، بعد این را"); });
      return L.join(""); } catch (e) { return ""; } };

  /* ---------- E15 · which «کارِ پیشینِ تو» step a report or a result belongs to (engine37b; A36-5 residual, R36-D-17, R36-D-18) ----------
     (a) [tried and withdrawn: blocking a weakly linked RESULT from rewriting a step broke the designed C8 resume binding (r25_prior A25-3, r28_prior
         B28·D9) — R36-D-17/18 stay OPEN; E.sameLabel kept unused for the next attempt] a chat RESULT the model reports («کل: ۲۲ به‌علاوهٔ ۳۳ میشه ۵۵ دقیقه …», «پس 3/7 … گامِ ۴ همون‌طور که نوشتم غلطه») was written into the resume step as
         her own new text with «✓» through a weak word link (soft). Only a strong link (the step's own calculation / its stale value, or the step named in her
         message) rewrites a step; a weakly linked result stays a chat result (a45, x0 = null).
     (b) the model's prior report renumbers its own ONE-step list (n: 1; a full list keeps its numbering, r25_prior A25-3) but NAMES the step («سهم از درآمد با اجارهٔ ۱۸»): when that name contains the name of
         exactly one other ledger step («سهم از درآمد») and not the name of the step its n points to, the name decides. */
  /* her result «⟨label⟩ = value» redoes the step whose own text computes the same «⟨label⟩ = …» (r31 B pwB2 «شیراز = ۷٫۷؛ تهران همون ۶٫۳» for «جمعِ وزنی: شیراز = …») */
  E.sameLabel = function (res, step) { try { var m = /^[\s‌]*([^=،؛:0-9۰-۹٠-٩]{2,24}?)[\s‌]*=/.exec(String(res || "")); if (!m) return false; var lab = m[1].trim(); if (lab.length < 2) return false;
      return new RegExp("(?:^|[\\s‌:،؛])" + lab.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\s‌]*=").test(String(step || "")); } catch (e) { return false; } };
  E.nameStep = function (old, y, x, nz) { try { if (!E.on() || !old || !y || !x || !y.step) return null; var n = function (t) { return (nz ? nz(t) : String(t || "")).replace(/[\s‌]+/g, " ").trim(); };
      var sn = n(y.step), xn = n(x.step || ""); if (!sn || (xn && (sn.indexOf(xn) >= 0 || xn.indexOf(sn) >= 0))) return null;
      var C = (old.steps || []).filter(function (z) { var zn = n((z && z.step) || ""); return z && z !== x && !z.test && zn.length >= 4 && (sn.indexOf(zn) >= 0 || zn.indexOf(sn) >= 0); });
      return C.length === 1 ? C[0] : null; } catch (e) { return null; } };

  /* ---------- E3 · re-send of a refused correction (B36·D5, B nB3 p12–p13) ----------
     fix36b's re-send rule took only refusals whose reason was «quoted from the current message». A refusal because the quote was NOT FOUND in her
     earlier messages is the same situation: the correction itself (fix in her refused message) never landed and the model is told to re-send it with
     an exact quote. The re-send is identified by the refused note the page recorded (same fix, a new quote), and checked against the refused message. */
  var RESEND = /پیامِ فعلی|هیچ پیامِ پیشین|پیدا نشد/;
  E.resendOk = function (reason) { return E.on() && RESEND.test(String(reason || "")); };
})(APP);
