/* ===== a52_dossier37.js — «DS37»: one owner for the 📜 dossier rows, their labels, the binding of a record to its problem/tool, and the 🧭 stage bar
   (Pólya tour, round-37 rebuild, family «dossier37»; spec: docs/tours/polya-batch1/reports/rebuild37/dossier37_spec.md).
   Why: rounds 31–36 logged the dossier family's defects in a38/a40/a44/a45/a27 call sites (row says «اصلاح شد» for a correction that never landed,
   a calculation labelled «شرط», values cut to «میلیون.» ⇐ «هزار.», «↪ این سطر مالِ مسئلهٔ …» under every own row, a model `prob` that the
   verifier resolved to a different problem than the prompt showed, a chat problem made from her system question that a verified `prob` could not
   remove, 🧭 «مقصد» = her meta-question …). Each of those decisions now lives in ONE function here, from records only (§10.2): a model-reported,
   verified field, or a provenance link the page already stored. The old call sites stay and call in here; their previous behaviour is kept behind
   one flag, Q31.RB37_DOSSIER37_OLD (set ⇒ every decision below falls back to the old path — docs/overhaul/REMOVAL_CANDIDATES.md «Round-37 dossier37»).
   Nothing here reads meaning from her words by pattern; number patterns only VERIFY (a calculation the page's own arithmetic checker finds, a
   quantity's own digits). Code comments are English (brief); page text stays Persian.

   Decisions (one function each):
     DS37.livedPk(se, pk)             — which live problem a chat-problem id «c:N» names: the SAME rule the prompt list used (a45 lived26), never a
                                        looser one (oA1: the prompt showed c:0 as the handshake chat problem, the verifier mapped it to the job problem)
     DS37.bornOfMsg(C, npk, um)       — was chat problem npk created from this very message (its record is at/after the message)? (C31-45)
     DS37.ownLab(lab, oldText)         — label of a corrected own-line row: her calculation (the page's checker finds one) ⇒ «حسابِ تو»
     DS37.qtyPair(o0, n0, oo, nn, pos) — the shown pair of a correction row is a whole quantity, never a bare magnitude/punctuation token;
                                         dossier37d: grown at the changed place (pos, DS37.diffPos), not the first match; not one quantity ⇒ no pair
     DS37.fullOf / DS37.fixHead        — dossier37e: a 📜 row head with a bare-unit side («میلیون» ⇐ «هزار») is grown at the change, or shows no pair
     DS37.retHead(st, head, pair)      — head of a 📜 correction row: «اصلاح شد» only for a correction that changed something
     DS37.herQuote(s, q)               — is a quoted piece of a page line her own words? (then the «شما» register pass leaves it) (B36·D7)
     DS37.destOf(se, E)                — 🧭 «مقصد» of the session's first chat problem: the model's pinned goal before the page's question-sentence pick (B36·D8)
     DS37.planList(all, win)           — the coach's open-plan id list keeps every open plan (C34-16; dossier37c R36-D-43)
     DS37.planDue(q, whenFa)           — dossier37c: a 📜 plan row's day from date37's dueOf37, else her open ask's day (not confirmed), else the record (A34-8, C35-1)
     DS37.NAMED_FA                     — the page's word match of a problem name is stated as a word match, never as «she named a problem» (B27·D14)
     DS37.NODAY_FA                     — a 📜 plan row without a recorded day says so, never «موعد: جلسهٔ بعد» (A34-8, C35-1)
     DS37.chatOpen(s) / chatListed / chatTitle — the 🧭 chat bar and a «↪» chat destination exist only while the prompt list still shows that chat problem (B29·D15, B34·D18)
     DS37.doneByTool(e)                — a waiting step done right after her take-back of «نه» in a tool tie is not «از راهِ دیگری» (C36-5)
     DS37.ownerAt(se, at)              — the live problem of a message from records (verified prob, else the pkLog key the prompt list resolves) (A34-28)
     DS37.forHer(t)                    — a routine's quoted text in her view names areas by their Persian name, never by internal id (A34-30)
     DS37.livePk(s, pid) / keyOwner    — a registered live problem binds to the chat problem whose statement it is; a message's owner is the chat key it was filed under (B28·D9)
     DS37.stripFor(st, id)             — the 🧭 strip of a live problem's own view is that problem's (B29·D15)
     DS37.toolPick / toolOfAsk         — ruling 3: the model's `tool` in sys_fit / sys_done binds one of the tools the page showed; missing ⇒ the old ask
     DS37.newProb / itemProb / PROB_FA — rulings 1–2: prob "new" (model's title + her quote) and per-item prob; contract text for «# گزارشِ وضع»
     DS37.MV_SUMMARY                   — the «↪» move offer of a 📜 row: one folded question per row, never a claim under her own rows
*/
(function (A) {
  if (!A) return;
  var Q = function () { return A.Q31 || {}; };
  var DS = A.DS37 = A.DS37 || {};
  DS.on = function () { return !Q().RB37_DOSSIER37_OLD; };
  var txt = function (t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim(); };
  var dg = function (t) { return String(t == null ? "" : t).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); }); };
  var hasD = function (t) { return /[0-9۰-۹٠-٩]/.test(String(t || "")); };
  var nq = function (t) { return dg(t).replace(/[\u200c\s]+/g, " ").replace(/[«»"']/g, "").trim(); };
  var clip = function (t, n) { t = String(t || ""); return t.length > n ? t.slice(0, n - 1) + "…" : t; };

  /* ---------- (1) chat-problem id ⇒ live problem: the prompt's own rule ---------- */
  DS.livedPk = function (se, pk) {
    var ST = A.STORY || {};
    if (ST.lived26) { try { return ST.lived26(se, pk) || ""; } catch (e) { } }
    return ST.livedPk ? ST.livedPk(se, pk) : "";
  };

  /* ---------- (2) chat problem born from this message (provenance: its first pkLog record / creation time is at or after the message) ---------- */
  /* the key «c:N» can be reused by a later chat problem (C s25: c:1 lived into the 1·2·3 problem, then her system question got c:1 again) — the record's
     own creation time is the provenance, not the first use of the key */
  DS.bornOfMsg = function (C, npk, um) {
    var at = String((um && um.at) || ""), o = ((C && C.probs26) || {})[npk]; if (!at || !o) return false;
    return String(o.at || "") >= at;
  };

  /* ---------- (3) label of a corrected own line ---------- */
  /* the corrected value is the RESULT of her calculation in that line ⇒ «حسابِ تو»: either the page's arithmetic checker parsed it as the said result, or the page's own
     record of that message is a calculation / result (story item k calc|res of the same message) whose final number is the corrected value. An operand / datum keeps
     the model-reported part label («داده به حرفِ خودت»: «۱۱ میلیارد تقسیم بر ۴ نفر …» ⇒ ۴ is not the final number). */
  var lastNum = function (t) { var m = dg(t).match(/\d+(?:[.٫]\d+)?/g); return m ? parseFloat(m[m.length - 1].replace("٫", ".")) : null; };
  DS.ownLab = function (lab, oldText, oldVal, s, srcId) {
    if (!DS.on()) return lab; var t = txt(oldText), v = (dg(oldVal).match(/\d+(?:[.٫]\d+)?/) || [""])[0].replace("٫", "."); if (!t || !v) return lab;
    var ck = []; try { ck = A.STORY && A.STORY.arithChk ? A.STORY.arithChk(t, t) || [] : []; } catch (e) { ck = []; }
    if (ck.some(function (c) { return c && c.said != null && parseFloat(dg(c.said)) === parseFloat(v); })) return "حسابِ تو";
    var T = (s && s.coach && s.coach.story) || {}, hit = false, ov = nq(oldVal);
    var resPart = function (t) { var x = nq(t), i = Math.max(x.lastIndexOf("="), x.search(/(?:میشه|می ?شه|میشود)(?!.*(?:=|میشه|می ?شه))/)); return i >= 0 ? x.slice(i) : ""; };
    if (srcId) Object.keys(T).forEach(function (k) { ((T[k] && T[k].items) || []).forEach(function (x) { if (!x || x.mid !== srcId || (x.k !== "calc" && x.k !== "res")) return;
      var rp = resPart(x.t); if (rp ? rp.indexOf(ov) >= 0 : lastNum(x.t) === parseFloat(v)) hit = true; }); });
    return hit ? "حسابِ تو" : lab;
  };

  /* ---------- (4) whole quantity for a correction pair ---------- */
  var NUMW = /^(?:[0-9۰-۹٠-٩][0-9۰-۹٠-٩.,٫٬]*|و|هزار|میلیون|میلیارد|ممیز|نیم|ربع)$/;
  var stripP = function (t) { return String(t || "").replace(/^[\s.،,؛!؟?«»]+|[\s.،,؛!؟?«»]+$/g, ""); };
  /* grow(T, tok, rng): the quantity around tok in T, with its span. dossier37d (F37-1, A_s01 r31 t243 «… ۱۸ میلیون × ۱۲ = ۲۱۶ هزار» ⇒ «… = ۲۱۶ میلیون»):
     with rng = [start, end] (the changed region of T, the page's own diff) the occurrence of tok at that region is grown — never simply the first one
     (the first «میلیون» was «۱۸ میلیون»); no occurrence there ⇒ nothing. Without rng: the first occurrence (the earlier behaviour). */
  function growAt(T, tok, rng) {
    var s = String(T || ""), k = stripP(tok); if (!k) return null;
    var i = -1;
    if (rng) { for (var j = s.indexOf(k); j >= 0; j = s.indexOf(k, j + 1)) { if (j <= rng[1] && j + k.length >= rng[0]) { i = j; break; } } }
    else i = s.indexOf(k);
    if (i < 0) return null;
    var tks = function (str, off) { var out = [], re = /\S+/g, m; while ((m = re.exec(str))) out.push({ w: m[0], at: off + m.index }); return out; };
    var L = tks(s.slice(0, i), 0), R = tks(s.slice(i + k.length), i + k.length), pre = [], post = [], st = i, en = i + k.length;
    for (var a = L.length - 1; a >= 0 && pre.length < 5; a--) { var w = stripP(L[a].w); if (!w || !NUMW.test(w) || w !== L[a].w.replace(/[«»]/g, "")) { if (w && NUMW.test(w)) { pre.unshift({ w: w, at: L[a].at }); } break; } pre.unshift({ w: w, at: L[a].at }); }
    for (var b = 0; b < R.length && post.length < 4; b++) { var v = stripP(R[b].w); if (!v || !NUMW.test(v)) break; post.push({ w: v, e: R[b].at + R[b].w.length }); if (v !== R[b].w) break; }
    while (pre.length && pre[0].w === "و") pre.shift(); while (post.length && post[post.length - 1].w === "و") post.pop();
    if (pre.length) st = pre[0].at; if (post.length) en = post[post.length - 1].e;
    var out = pre.map(function (x) { return x.w; }).concat([k]).concat(post.map(function (x) { return x.w; })).join(" ");
    return hasD(out) ? { t: out, s: st, e: en } : null;
  }
  function grow(T, tok) { var g = growAt(T, tok, null); return g ? g.t : ""; }
  /* the changed region of an old/new pair of the same line: common prefix P and suffix S (chars) */
  DS.diffPos = function (o0, n0) {
    var o = String(o0 || ""), n = String(n0 || ""), P = 0, S = 0, m = Math.min(o.length, n.length);
    while (P < m && o.charAt(P) === n.charAt(P)) P++;
    while (S < m - P && o.charAt(o.length - 1 - S) === n.charAt(n.length - 1 - S)) S++;
    return { kind: "diff", P: P, S: S, lo: o.length, ln: n.length, o: [P, o.length - S], n: [P, n.length - S] };
  };
  /* the two grown sides are one quantity: each span edge is either the same place of the common text on both sides, or inside the changed region on both */
  var sameQty = function (pos, ga, gb) {
    var inO = function (x) { return x > pos.P && x < pos.lo - pos.S; }, inN = function (x) { return x > pos.P && x < pos.ln - pos.S; };
    var map = function (x) { return x <= pos.P ? x : x + (pos.ln - pos.lo); };
    var edge = function (x, y) { return inO(x) ? inN(y) : !inN(y) && map(x) === y; };
    return edge(ga.s, gb.s) && edge(ga.e, gb.e);
  };
  /* a bare magnitude/punctuation token grows to its quantity («میلیون.» ⇒ «۲۱۶ میلیون»); a quantity cut inside a composite grows to the whole composite
     («۸ میلیون» in «… = ۸ میلیون و ۶۸۰ مونده» ⇒ «۸ میلیون و ۶۸۰») — on both sides, or not at all.
     dossier37d (F37-1): pos = where the change is (DS37.diffPos for an old/new pair of one line — a38 note(); the fragment's place in her message — a27).
     With pos both sides grow there; a diff pair whose grown sides are not one quantity ⇒ { o: "", n: "", none: true } — the row shows no pair. */
  DS.qtyPair = function (o0, n0, oo, nn, pos) {
    if (!DS.on()) return null;
    var a = stripP(oo), b = stripP(nn);
    if (pos) { var GA = growAt(o0, a, pos.o || null), GB = growAt(n0, b, pos.n || null);
      if (GA && GB && (GA.t !== a || GB.t !== b)) { if (pos.kind === "diff" && !sameQty(pos, GA, GB)) return { o: "", n: "", none: true }; return { o: GA.t, n: GB.t }; }
      var ga0 = grow(o0, a), gb0 = grow(n0, b);
      if (ga0 && gb0 && (ga0 !== a || gb0 !== b)) return pos.kind === "diff" ? { o: "", n: "", none: true } : { o: ga0, n: gb0 };   /* diff: only a first-match growth existed, not at the change ⇒ no pair; her fragment's place unknown to grow ⇒ the earlier pair */
      if (hasD(a) && hasD(b)) return a !== oo || b !== nn ? { o: a, n: b } : null;
      return null; }
    var ga = grow(o0, a), gb = grow(n0, b);
    if (ga && gb && (ga !== a || gb !== b)) return { o: ga, n: gb };
    if (hasD(a) && hasD(b)) return a !== oo || b !== nn ? { o: a, n: b } : null;
    return null;
  };

  /* ---------- (4b) dossier37e: the head pair of a 📜 correction row is a whole quantity too ----------
     r28 bank B181: her ✏️ «… = ۴۸ هزار» ⇒ «… = ۴۸ میلیون»; the row head was «میلیون» (اصلاح شد ⇐ «هزار») — a bare unit, no number (the A36-2 shape).
     DS37.fullOf(m, o): the two whole texts of the corrected message, recorded on the retract when it is made (✏️: old/new text; a chat correction: her message
     and the same message with her fragment replaced at its place). DS37.fixHead(hd, full): a head pair with a bare-unit side is grown at the change
     (qtyPair with diffPos — the F37-1 rule): one whole quantity on both sides, or no pair at all (the label «اصلاح» only). Whole heads are untouched. */
  var MAGW = /^(?:هزار|میلیون|میلیارد|تومن|تومان|ریال|درصد|٪|%)$/;
  var bareU = function (t) { var x = stripP(t); return !!x && !hasD(x) && x.split(/\s+/).every(function (w) { return MAGW.test(stripP(w)); }); };
  DS.bareU = bareU;
  DS.fullOf = function (mText, frag, fix, full) {
    if (!DS.on()) return null;
    if (full && full.old != null && full.new != null) return { o: String(full.old), n: String(full.new) };
    var t = String(mText || ""), f = String(frag || ""); if (!t || !f) return null; var i = t.indexOf(f); if (i < 0 || t.indexOf(f, i + 1) >= 0) return null;   /* her fragment at one place only */
    return { o: t, n: t.slice(0, i) + String(fix || "") + t.slice(i + f.length) };
  };
  DS.fixHead = function (hd, full) {
    if (!DS.on() || typeof hd !== "string") return hd;
    var m = /«([^«»]*)» \(اصلاح شد ⇐ «([^«»]*)»\)/.exec(hd), bj = false; if (!m) { m = /«([^«»]*)» به‌جای «([^«»]*)»/.exec(hd); bj = !!m; } if (!m) return hd;
    var nn = m[1], oo = m[2]; if (!bareU(nn) && !bareU(oo)) return hd;
    var q = null; try { q = full && full.o != null ? DS.qtyPair(full.o, full.n, oo, nn, DS.diffPos(full.o, full.n)) : null; } catch (e) { q = null; }
    if (q && q.o && q.n && hasD(q.o) && hasD(q.n) && !bareU(q.o) && !bareU(q.n)) return hd.replace(m[0], bj ? "«" + q.n + "» به‌جای «" + q.o + "»" : "«" + q.n + "» (اصلاح شد ⇐ «" + q.o + "»)");
    return hd.replace(m[0], "اصلاح");
  };

  /* ---------- (5) head of a 📜 correction row ---------- */
  /* st: "landed" (something changed) | "asked" (the page asked her; nothing changed until her answer) | "refused" | "none" */
  DS.retHead = function (st, head, pair) {
    if (!DS.on() || st === "landed") return head;
    var o = pair && pair.o, n = pair && pair.n;
    var core = o || n ? "«" + clip(n || "", 80) + "» به‌جای «" + clip(o || "", 80) + "»" : String(head || "اصلاح").replace(/\s*\(اصلاح شد ⇐ «/, " به‌جای «").replace(/»\)\s*$/, "»");
    return core + (st === "asked" ? " — پیشنهادِ اصلاح (هنوز عوض نشد)" : st === "refused" ? " — اصلاح نشد" : " — چیزی عوض نشد");
  };

  /* the pair a not-landed row shows: the page's own ask names the exact pair («اصلاحِ «۰٫۷ متر» به «۰٫۰۷ متر»؟»); else the reported fragment/fix */
  DS.askPair = function (err, fr, fx) {
    var m = /«([^«»]{1,80})»\s*به\s*«([^«»]{1,80})»/.exec(String(err || ""));
    if (m) return { o: m[1], n: m[2] };
    return { o: clip(txt(fr), 80), n: clip(txt(fx), 80) };
  };

  /* ---------- (7) her own words inside a page line (provenance: a verbatim piece of one of her messages in this session) ---------- */
  DS.herQuote = function (s, q) {
    var k = nq(q).replace(/…$/, "").trim(); if (k.length < 6 || !s) return false;
    return ((s.msgs || []).some(function (m) { return m && m.role === "user" && nq(m.text).indexOf(k) >= 0; }));
  };

  /* ---------- (8) 🧭 destination of the session's chat problem: the model's pinned goal (reply.pinned ⇒ s.pinned, goal_update verified) before the page's own
     pick of a question sentence of her statement — but only for the session's first chat problem (the pin is the session's goal), and only after an unknown
     the model reported with an explicit marker (a45 iu26). Owner bank R23 B·D2 keeps «the problem's question» when there is no pinned goal. ---------- */
  DS.destOf = function (se, E) {
    if (!DS.on()) return null;
    var C = (se && se.coach) || {}, pk = String(C.pk || "c:0"), first = !Object.keys(C.probs26 || {}).some(function (k) { return /^c:\d+$/.test(k) && k !== pk && String((C.probs26[k] || {}).at || "") < String(((C.probs26 || {})[pk] || {}).at || "~"); });
    var p = txt(se && se.pinned); return p && first ? { t: p, u: false } : null;
  };

  /* ---------- (9) the coach's plan-id list: the 10-item window, plus every open recurring plan (model-verified plan.every ⇒ q.every). A recurring plan
     stays open by design; outside the window the model could never name it in plan_done / plan.same (C aC3: monthly pl1 dropped from p39 on). ---------- */
  /* dossier37c (R36-D-43 D tD4 p15/p18: pl2 / pl3, confirmed and not yet due, left the list once newer plans filled the window): every open plan stays —
     the window only orders the old path; the caller sorts by the plans' own order */
  DS.planList = function (all, win) {
    var out = (win || []).slice(); (all || []).forEach(function (x) { if (x && x.p && out.indexOf(x) < 0) out.push(x); });
    return out;
  };
  /* dossier37c (A34-8, C35-1): a 📜 plan row's «موعد»: date37's own text for the plan (APP.PR.dueOf37 — recurring plans), else the day her open date
     question holds (q.whenPend, the page's own record) marked as not confirmed, else the record's own day / the undated label */
  DS.planDue = function (q, whenFa) {
    var t = ""; try { t = A.PR && A.PR.dueOf37 ? A.PR.dueOf37(q) || "" : ""; } catch (e) { t = ""; } if (t) return t;
    var d = q && q.when === "next-session" && q.whenPend && /^\d{4}-\d\d-\d\d$/.test(String(q.whenPend.date || "")) ? q.whenPend.date : "";
    if (d) return (A.fdate ? A.fdate(d) : d) + " — روزش پرسیده شد، هنوز تأیید نشده";
    return whenFa(q && q.when);
  };

  /* ---------- (10) what the page may say about its word match of a problem name: only what it knows — some words of her message match more than one
     problem; it never claims «او مسئله‌ای را نام برد» (B27·D14 oB1 p37: a question about the page itself named no problem) ---------- */
  DS.NAMED_FA = "چند واژهٔ پیامش به بیش از یک مسئلهٔ این گفت‌وگو می‌خورد و صفحه از واژه‌ها نمی‌داند دربارهٔ کدام است — شاید هیچ‌کدام را نام نبرده (مثلاً پرسشی دربارهٔ خودِ صفحه است)";

  /* ---------- (11) a 📜 plan row whose record has no day (when = "next-session") ---------- */
  DS.NODAY_FA = "روزی برایش ثبت نشده — پیگیری در جلسهٔ بعد";

  /* ---------- (12) is the session's current chat problem still a chat problem? — the prompt list's own answer (a45 probs26: kind "chat") ---------- */
  DS.chatListed = function (s, pk) {
    var P = []; try { P = A.STORY && A.STORY.probs26 ? A.STORY.probs26(s) : []; } catch (e) { return true; }
    return P.some(function (x) { return x && x.kind === "chat" && x.id === pk; });
  };
  DS.chatTitle = function (s, pk) {
    var P = []; try { P = A.STORY && A.STORY.probs26 ? A.STORY.probs26(s) : []; } catch (e) { return ""; }
    var x = P.filter(function (y) { return y && y.kind === "chat" && y.id === pk; })[0]; return x ? String(x.title || "") : "";
  };
  DS.chatOpen = function (s) {
    var C = (s && s.coach) || {}, pk = String(C.pk || ""); if (!/^c:\d+$/.test(pk)) return true;
    return DS.chatListed(s, pk);
  };

  /* ---------- (13) a waiting step done right after she took back her «نه» in a tool tie: done with one of the arrived tools (C36-5) ---------- */
  DS.doneByTool = function (e) {
    if (!DS.on() || !e || e.state !== "wait" || !e.ask || !((e.ask.alt || []).length || (e.ask.alts || []).length)) return false;
    /* the take-back re-asks «کدام؟» (a44 takeBack ⇒ askFit pushes an ask check after the undo): the last check that is not that re-ask is the take-back */
    var K = (e.checks || []).filter(function (c) { return c && !c.ask; }), C0 = K[K.length - 1]; return !!(C0 && C0.undo);
  };
  DS.TOOLDONE_FA = "با یکی از ابزارهایی که آمد برداشته شد (کدام‌یک را نگفتی)";
  DS.TOOL_FA = "؛ اگر میانِ چند ابزارِ آمده یکی را گفت («همون بود» پس از «نه»، یا کار را با یکی از آن‌ها کرد)، در sys_fit یا sys_done بده \"tool\":\"نامِ همان ابزار، عیناً از فهرستی که همین پرامپت نشان داد\" — نبودِ آن ⇒ صفحه می‌پرسد کدام";
  DS.toolDoneFa = function (fa) { return fa ? "با ابزارِ «" + clip(fa, 70) + "» برداشته شد" : DS.TOOLDONE_FA; };
  /* ruling 3 (dossier37b): the model's optional `tool` in sys_fit / sys_done — verified as one of the tools the page itself put to her (exact name, normalised) */
  var nmT = function (t) { return nq(t).replace(/[:：،,.()«»\-–—]/g, " ").replace(/\s+/g, " ").trim(); };
  DS.toolPick = function (cands, name) {
    if (!DS.on() || !name) return null; var k = nmT(name); if (k.length < 3) return null;
    var hit = (cands || []).filter(function (c) { return c && c.fa && nmT(c.fa) === k; }); return hit.length === 1 ? hit[0] : null;
  };
  DS.toolOfAsk = function (e, name) {
    if (!DS.on() || !name || !e || !e.ask) return ""; var k = nmT(name);
    var L = [e.ask.fa].concat(e.ask.alt || []).concat((e.ask.alts || []).map(function (x) { return x && x.fa; })).filter(Boolean);
    var hit = L.filter(function (x) { return nmT(x) === k; }); return hit.length ? hit[0] : "";
  };

  /* ---------- (14) the live problem a message at time `at` belongs to, from records only: its verified prob, else the chat key of that moment (pkLog) as the
     prompt list resolves it (l:pid ⇒ pid; c:N lived ⇒ that pid). "" = not recorded (the caller keeps its old path). ---------- */
  DS.ownerAt = function (se, at) {
    var a = String(at || ""), C = (se && se.coach) || {}; if (!a || !DS.on()) return "";
    var r = null; try { r = A.STORY && A.STORY.probAt36 ? A.STORY.probAt36(se, a) : null; } catch (e) { r = null; }
    if (r) return r.pid || (r.pk ? DS.livedPk(se, r.pk) : "") || "";
    var pk = ""; (C.pkLog || []).forEach(function (x) { if (x && String(x.at || "") <= a) pk = String(x.pk || ""); });
    var m = /^l:(.+)$/.exec(pk); if (m) return m[1];
    return /^c:\d+$/.test(pk) ? DS.keyPid(se, pk) : "";
  };

  /* ---------- (15) a routine's text quoted in her view: an internal territory id becomes the area's own Persian name (SYS_TERR), never the id ---------- */
  var terrFa = function (id) { var T = (typeof window !== "undefined" && window.SYS_TERR) || null, out = ""; if (!T) return "";
    try { (T.systems || []).forEach(function (S0) { if (S0.id === id) out = out || S0.fa || ""; (S0.groups || []).forEach(function (G) { if (G.id === id) out = out || G.fa || ""; (G.areas || []).forEach(function (a) { if (a.id === id) out = out || a.fa || ""; }); }); }); } catch (e) { }
    return out; };
  DS.forHer = function (t) {
    if (!DS.on()) return t;
    return String(t == null ? "" : t).replace(/\b([a-z]{1,4}_[a-z][a-z_]{2,40})\b/g, function (m, id) { var f = terrFa(id); return f ? "«" + f + "»" : "(یک حوزهٔ قلمرو)"; });
  };

  /* ---------- (16) which chat problem a newly registered live problem is: the chat problem whose stored statement contains the live statement verbatim (unique) ---------- */
  /* only when the CURRENT key's own statement does not hold this live statement (nB1: two live_new in one turn, both landed on the shelves key) — the current
     key keeps its claim otherwise (B s12: an opening with two puzzles holds both statements; the current key is the right one) */
  DS.livePk = function (s, pid) {
    if (!DS.on()) return ""; var r = A.liveRec ? A.liveRec(pid) : null, st = r && r.p ? nq(r.p.statement || "").replace(/[.!؟?]+$/, "") : ""; if (st.length < 12) return "";
    var C = (s && s.coach) || {}, P = C.probs26 || {}, cur = String(C.pk || "c:0"), has = function (k) { var x = k === cur && !P[k] ? C.stmt : (P[k] || {}).stmt; return nq(x || "").indexOf(st) >= 0; };
    if (has(cur)) return "";
    /* and only when the current key is visibly another problem's: a live problem registered from this same message (same turn) whose statement IS in the current
       key's statement (nB1 «هر دو تا مسئله رو … جدا ثبت کن»). A lone registration keeps the old binding (r31 B s12: an opening with several puzzles holds every
       statement — choosing by containment would import another puzzle's talk). */
    var curSt = nq((P[cur] || {}).stmt || C.stmt || ""), acts = []; try { acts = A.STORY && A.STORY.turnActs37 ? A.STORY.turnActs37() : []; } catch (e) { acts = []; }
    var sib = acts.some(function (x) { if (!x || x.do !== "live_new") return false; var t = nq(x.statement || "").replace(/[.!؟?]+$/, ""); return t.length >= 12 && t !== st && curSt.indexOf(t) >= 0; });
    if (!sib) return "";
    var hit = Object.keys(P).filter(function (k) { return /^c:\d+$/.test(k) && k !== cur && has(k); });
    return hit.length === 1 ? hit[0] : "";
  };
  /* ---------- (17) owner of a message by the chat key it was filed under (pkLog at that moment), only when that key lived into a live problem (lived26) ---------- */
  /* the live problem a chat key names for ownership: the prompt's rule (lived26), and only when that key is claimed by ONE registration (r31 B aB2: odd and even
     sums both imported c:0 — the key names neither; the old path decides) */
  DS.keyPid = function (se, pk) {
    var pid = DS.livedPk(se, pk); if (!pid) return "";
    var claim = 0; try { A.S.all("eprog", function (g) { var J = g && g.solve && g.solve.live && g.solve.live.chatImp; return !!(J && J.sess === (se && se.id) && J.pk === pk); }).forEach(function () { claim++; }); } catch (e) { claim = 0; }
    return claim > 1 ? "" : pid;
  };
  DS.keyOwner = function (se, at) {
    var a = String(at || ""), C = (se && se.coach) || {}, pk = ""; if (!a || !DS.on()) return "";
    (C.pkLog || []).forEach(function (x) { if (x && String(x.at || "") <= a) pk = String(x.pk || ""); });
    var pid = /^c:\d+$/.test(pk) ? DS.keyPid(se, pk) : ""; if (!pid) return "";
    /* the key and that problem's own registration record must agree: the message lies inside its import window (a45 chatImp from/to; a problem registered
       as «not this conversation's problem» starts its window at registration — bank R27 #223) */
    var pg = A.S && A.S.get ? A.S.get("eprog_" + pid) : null, I = pg && pg.solve && pg.solve.live && pg.solve.live.chatImp;
    return I && a >= String(I.from || "") && a <= String(I.to || "~") ? pid : "";
  };

  /* ---------- (18) the 🧭 strip on a view whose subject is one live problem ---------- */
  /* never another problem's bar on a live problem's own view; no bar is invented where there was none (bank R22 #59: a solved live problem has no bar) */
  DS.stripFor = function (st, id) {
    var v = String((st && st.view) || ""), arg = st && st.arg; if (!DS.on() || !id || !arg || (v !== "dossier" && v !== "lprob") || !(A.liveRec && A.liveRec(arg)) || arg === id) return id;
    return "";
  };

  /* ---------- (19) dossier37b rulings 1–2 (coordinator 2026-12-27, reports/rebuild37/ruling_dossier37.md) ---------- */
  /* ruling 1: prob "new" — verified only with the model's own title for it and a quote of her words in THIS message */
  DS.newProb = function (a, um) {
    if (!DS.on() || !a || !um) return null; var N = a.new_prob || a.newProb || null; if (!N || typeof N !== "object") return null;
    var t = txt(N.title), q = txt(N.quote || N.text); if (t.length < 3 || q.length < 8) return null;
    return nq(um.text).indexOf(nq(q).replace(/…$/, "")) >= 0 ? { title: t, quote: q } : null;
  };
  /* ruling 2: the item's own prob — coach_state.probs {kind: id} by the said kind, or the item object's own prob (plan/step/result {…, prob}) */
  var KIND = { res: ["result"], plan: ["plan"], d: ["d", "data"], calc: ["calc", "d"], u: ["u"], c: ["c"], step: ["step"], whole: ["whole"], lb: ["lesson", "check"], tried: ["tried", "d"], other: ["other"] };
  DS.itemProb = function (a, k) {
    if (!DS.on() || !a) return ""; var P = a.probs && typeof a.probs === "object" ? a.probs : {}, ks = KIND[k] || [k];
    for (var i = 0; i < ks.length; i++) { var v = P[ks[i]]; if (v != null && txt(v)) return txt(v); }
    var o = k === "plan" ? a.plan : k === "step" ? a.step : k === "res" ? a.result : null;
    return o && typeof o === "object" && txt(o.prob) ? txt(o.prob) : "";
  };
  DS.PROB_FA = "؛ probs {\"result|plan|calc|check|d|step\":\"شناسه\"} = وقتی یک پیامش تکه‌های دو مسئله را دارد، شناسهٔ همان مسئله برای هر تکه جدا (همان فهرستِ شناسه‌ها؛ prob ِ نوبت برای بقیهٔ تکه‌ها) — و اگر نتیجه یا حساب فقط تکه‌ای از پیامش است، result را عینِ همان تکه بده؛ prob \"new\" با new_prob {\"title\":\"نامِ کوتاهِ مسئله\",\"quote\":\"عینِ جملهٔ صورتش از همین پیام\"} = وقتی همین پیامش مسئلهٔ تازه‌ای می‌آورد که در فهرست نیست (صفحه آن را فقط با همین نام و همین نقل باز می‌کند)";

  /* ---------- (6) «↪» move offer: folded, an action — never «این سطر مالِ مسئلهٔ … است» under her own row ---------- */
  DS.MV_SUMMARY = "↪ این سطر مالِ مسئلهٔ دیگری است؟";
})(typeof APP !== "undefined" ? APP : null);
