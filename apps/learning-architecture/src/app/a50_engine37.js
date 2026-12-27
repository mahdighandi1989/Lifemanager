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

  /* ---------- E3 · re-send of a refused correction (B36·D5, B nB3 p12–p13) ----------
     fix36b's re-send rule took only refusals whose reason was «quoted from the current message». A refusal because the quote was NOT FOUND in her
     earlier messages is the same situation: the correction itself (fix in her refused message) never landed and the model is told to re-send it with
     an exact quote. The re-send is identified by the refused note the page recorded (same fix, a new quote), and checked against the refused message. */
  var RESEND = /پیامِ فعلی|هیچ پیامِ پیشین|پیدا نشد/;
  E.resendOk = function (reason) { return E.on() && RESEND.test(String(reason || "")); };
})(APP);
