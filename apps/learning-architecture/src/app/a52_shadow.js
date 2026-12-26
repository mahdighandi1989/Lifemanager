/* ===== ML2 shadow mode (step S3 of docs/decisions/2026-12-23-ml2-design.md §7.2, §9 row S3) — a52_shadow.js =====
   What it is: the first caller of APP.X48 (extractor), APP.V50 (verifier, through EV49) and APP.EV49 (event log and store). Behind
   APP.Q31.ML2_SHADOW, default OFF. With the flag off every entry here returns at once: no snapshot, no context, no transport, no state —
   the page behaves exactly as before.
   With the flag on, after each coach turn of hers (a26 AS.afterTurnHooks; system turns «[…» are skipped by a26 itself):
     1. the OLD engine's records are projected into per-family facts (read only; nothing is written) and compared with the projection
        taken when the turn started (a26 AS.promptHooks, which returns nothing, so the prompt is unchanged) ⇒ what the old engine wrote
        in this turn;
     2. the X48 context is built (her message with its id, her two previous messages, the coach reply, the open records with ids, today);
     3. an extractor output is obtained from a TRANSPORT (below) and goes through X48.call (one retry) and EV49.fromExtract (every V50
        check); a failed extraction is an ExtractFailed record: nothing is booked, the message id is listed as unread in the next context;
     4. the verified events are appended to a SEPARATE shadow log per session and folded with EV49.fold into a shadow state. The shadow
        log and state live in memory only (SH.S); they are never rendered, never written to APP.S, the session, localStorage or a host;
     5. the shadow state's facts of this turn are compared with the old engine's facts of this turn, family by family (ST, STORY, TK,
        DATE, LOOP, STAGE, FC — the switch order of design §7.3), and every difference is appended to APP.ML2_DIFF with its turn,
        family, key, old value, new value and the provenance of each side. The log is bounded (SH.LIMIT) and exported with SH.export().
   Transports, in this order (the first that exists is used):
     SH.transport(ctx, system, user, req)      set by a test in the page
     window.__llaML2Transport(ctx)              exposed by a harness (tour1_r31_fullreplay.js with LLA_ML2_REC): resolves to the recorded
                                                output text, or null/"" for a missing recording (⇒ ExtractFailed)
     window.__llaML2Rec = {outputs:[…]}         an in-page recording (same entry format as the harness file, see SH.recPick)
     the live model (X48.transport)             ONLY with APP.Q31.ML2_LIVE on (default off): the configured model or the host's AI route
   With none of them the extraction fails (ExtractFailed) — nothing is guessed, no network is touched.
   S5 (docs/decisions/2026-12-23-ml2-design.md §6.1, STATE rulings Q2/Q3 of «ml2-s3 DONE»):
     - ONE id space: at the first shadow turn of a session (before the old engine writes anything in it) the shadow log is seeded with
       EV49.fromOpen of the page's own records (live problems, open plans, open deadlines, unsettled forecasts, guesses, the pinned goal), so
       the X48 context lists the PAGE's ids and a recorded output refers to them (SH.pageOpen);
     - the ask queue APP.Q51 runs in the shadow: the turn's candidates (fromExtract + the fold's refusals) go through Q51.turn, at most ONE
       question per turn is the shadow's question, the open questions are in the context with their ids (context.questions,
       last_question), and her answers bind ONLY by answers[].question_id (LOOP facts «answer|<kind>» carry the question id);
     - follow-up turns: an automatic system (SYSMSG) turn of the coach (a26 AS.afterSysTurnHooks) re-compares the whole chain (her message and
       every follow-up) with the same ML2 delta; the earlier entries of that turn are marked superseded (sup), never erased;
     - the old side also projects step reports (live steps closed from the chat), checks (coach.checkRep) and tool-fit replies (pre22 sys);
     - one per-turn record of design §6.1 («ml2rec»: {sid, turn, msg_id, at, model, v, ctx, tries, ok, out, events, dropped, asks, skipped,
       ms, usage}) goes to window.__llaML2Record when a harness exposes it (tour1_r31_fullreplay.js LLA_ML2_RECORD), whatever the transport.
   Display words are not needed here (the diff compares values, not Persian labels); the punctuation trimmed by key() is written as
   escapes, so this file holds no Arabic-script character (tests/test_ml2_shadow.js enforces it). */
(function (A) {
  "use strict";
  var SH = {};
  var str = function (x) { return x == null ? "" : String(x); };
  var own = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
  var copy = function (x) { return x == null ? x : JSON.parse(JSON.stringify(x)); };
  var J = function (x) { return JSON.stringify(x); };
  SH.V = "ml2.shadow.v1";
  SH.FAMILIES = ["ST", "STORY", "TK", "DATE", "LOOP", "STAGE", "FC"];   // design §7.3 order: staleness, story, take-back, dates and plans, loop and asks, stage, forecasts
  SH.LIMIT = { entries: 2000, turns: 1000, val: 300, log: 4000, failed: 200 };
  /* which facts each side projects (exported with the log, so a reader knows an ml2-only entry may be a fact the old side does not project) */
  SH.COVER = {
    ST: { old: "stale marks: session stale26, story items stale31, live problems stale24", ml2: "records with a stale mark (reachability over derive.inputs)" },
    STORY: { old: "coach.story items of her message, by problem", ml2: "problem_id of this turn's events" },
    TK: { old: "coach.retracts (ok) and session retracts; a take-back = undone33 on the target + an undo fact", ml2: "applied Correction events (old_span ⇒ fix_span); an Undo marks its target inactive + an undo fact" },
    DATE: { old: "session plans, deadline records, past acts (evlog pastact)", ml2: "plans, deadlines, past acts of the shadow state" },
    LOOP: { old: "closed questions in the page's new lines (the r33 QRE), practice rhythm (urhythm), coach.ansLog", ml2: "asks of the turn (extract + fold), Rhythm, Sys, Answer events" },
    STAGE: { old: "coachEv result/solved/stuck events, coach.ownLog parts, coach.teach", ml2: "Result, Stuck, Part, Datum, Role, Check, Step events of the turn" },
    FC: { old: "fcast records (q, p, settled)", ml2: "forecasts of the shadow state (q, p, settled)" }
  };
  /* the closed-question shape the r33 replays count (tests/test_tour1_r33_fcast.js QRE), written with escapes */
  var QRE = new RegExp("(?:\u062f\u0631\u0633\u062a \u0627\u0633\u062a[?\u061f]|\u06a9\u062f\u0627\u0645[^\u00ab\u00bb]{0,30}\u061f|\u0627\u0646\u062c\u0627\u0645 \u0634\u062f\u061f|\u062d\u0633\u0627\u0628 \u0645\u06cc\u200c\u0634\u0648\u062f\u061f|\u0639\u0648\u0636 \u0634\u0648\u062f\u061f|\u0631\u062f \u06a9\u0631\u062f\u06cc\u061f|\u0634\u062f \u06cc\u0627 \u0646\u0634\u062f\u061f|\u0686\u0646\u062f \u062f\u0631\u0635\u062f \u0645\u0637\u0645\u0626\u0646\u06cc\u061f)");
  var QUNANS = new RegExp("\u0628\u06cc\u200c\u062c\u0648\u0627\u0628 \u0645\u0627\u0646\u062f");
  var SYSMSG = new RegExp("^\\[\u0633\u0627\u0645\u0627\u0646\u0647");
  var TRIM = /^[\s\u00ab\u00bb"'.,!?\u061f\u060c\u061b:;()\[\]\u2026-]+|[\s\u00ab\u00bb"'.,!?\u061f\u060c\u061b:;()\[\]\u2026-]+$/g;

  SH.on = function () { return !!(A && A.Q31 && A.Q31.ML2_SHADOW); };
  function V5() { return (A && A.V50) || null; }
  function EV() { return (A && A.EV49) || null; }
  function X() { return (A && A.X48) || null; }
  function key(t) { var V = V5(), x = str(t); x = V ? V.norm(x) : x.replace(/\s+/g, " ").trim(); return x.replace(TRIM, ""); }
  function txt(x) { if (!x || typeof x !== "object") return str(x); return str(x.t || x.text || x.line || x.label || x.q || x.title || x.frag || x.quote || (x.from && x.from.o) || ""); }
  function isoOf(x) { x = str(x); return /^\d{4}-\d\d-\d\d$/.test(x) ? x : ""; }
  function clipV(v) { if (v == null) return v; var s = J(v); return s.length > SH.LIMIT.val ? s.slice(0, SH.LIMIT.val) + "\u2026" : v; }
  function herMsgs(s) { return ((s && s.msgs) || []).filter(function (m) { return m && m.role === "user" && !SYSMSG.test(str(m.text).trim()); }); }
  function msgId(m) { var AS = A && A.ASSIST; return AS && AS.msgId ? AS.msgId(m) : (m && m.seq != null ? "u" + m.seq : ""); }

  /* ---------- the diff log (bounded) ---------- */
  var DIFF = { v: "ml2.diff.v1", cover: SH.COVER, entries: [], turns: [], dropped: 0, droppedTurns: 0, seq: 0 };
  if (A) A.ML2_DIFF = DIFF;
  SH.diff = function () { return DIFF; };
  function pushEntry(e) { e.n = ++DIFF.seq; DIFF.entries.push(e); if (DIFF.entries.length > SH.LIMIT.entries) { DIFF.dropped += DIFF.entries.length - SH.LIMIT.entries; DIFF.entries.splice(0, DIFF.entries.length - SH.LIMIT.entries); } }
  function pushTurn(t) { DIFF.turns.push(t); if (DIFF.turns.length > SH.LIMIT.turns) { DIFF.droppedTurns += DIFF.turns.length - SH.LIMIT.turns; DIFF.turns.splice(0, DIFF.turns.length - SH.LIMIT.turns); } }

  /* ---------- the shadow store: per session, memory only ---------- */
  SH.S = {};
  function box(sid) { return SH.S[sid] || (SH.S[sid] = { sid: sid, log: [], trail: [], state: null, turn: 0, failed: [], unread: [], seeded: {}, opened: false, q51: null, lastAsk: null, chain: null, q: null, before: null }); }
  function Q5() { return (A && A.Q51) || null; }
  SH.state = function (sid) { var b = SH.S[sid]; return b ? b.state : null; };
  SH.log = function (sid) { var b = SH.S[sid]; return b ? b.log : null; };

  /* ---------- OLD engine ⇒ facts (read only) ---------- */
  /* a fact: {id (side-local identity, for the turn delta), key (the cross-engine match key), val (compared), prov} */
  function F(L, id, k, val, prov) { L.push({ id: id, key: k, val: val, prov: prov || {} }); }
  function src20(x) { var z = (x && x.src20) || {}; return { msg: str(z.msg || (x && (x.src || x.mid)) || ""), span: str(z.span || "") }; }
  /* a tool-fit entry the old engine settled from her reply: other ⇒ done_other_way, arrived ⇒ fit, declined ⇒ not_fit (waiting entries are not facts) */
  var SYSK = { other: "done_other_way", arrived: "fit", declined: "not_fit" };
  function sysFacts(out, L, src) { (L || []).forEach(function (e) { if (e && own(SYSK, e.state)) F(out.LOOP, "sys:" + src + ":" + str(e.number) + ":" + str(e.id || ""), "sys|" + str(e.number), { kind: SYSK[e.state] }, { src: src + ".sys#" + str(e.number), msg: "", span: str(e.otherQuote || "").slice(0, 200) }); }); }
  function pidOf(pk) { pk = str(pk); var m = /^[lL]:(.+)$/.exec(pk); return m ? m[1] : "chat"; }
  SH.oldFacts = function (s) {
    var out = {}, AP = A || {}; SH.FAMILIES.forEach(function (f) { out[f] = []; });
    if (!s) return out;
    var C = s.coach || {}, S = AP.S, all = function (t) { try { return S && S.all ? S.all(t, function () { return 1; }) : []; } catch (e) { return []; } };
    /* DATE */
    (s.plans || []).forEach(function (p) { if (!p) return; var w = isoOf(p.when) || isoOf(p.date0) || ""; F(out.DATE, "plan:" + p.id, "plan|" + key(p.text), { when: w, state: str(p.state || (p.done ? "done" : "open")) }, { src: "session.plans#" + p.id, msg: src20(p).msg, span: src20(p).span || str(p.text) }); });
    all("deadline").forEach(function (d) { F(out.DATE, "dl:" + d.id, "deadline|" + key(d.what), { date: isoOf(d.date), done: !!d.done }, { src: "deadline#" + d.id, msg: src20(d).msg, span: src20(d).span || str(d.quote || d.what) }); });
    (s.evlog || []).forEach(function (e) { if (!e || e.k !== "pastact") return; (e.lines || []).forEach(function (l, i) { F(out.DATE, "past:" + e.id + ":" + i, "past|" + key(l), {}, { src: "session.evlog#" + e.id, msg: str(e.src && e.src.mid), span: str(l) }); }); });
    /* FC */
    all("fcast").forEach(function (r) { var q = r.q || r.claim || r.text; F(out.FC, "fc:" + r.id, "fcast|" + key(q), { p: r.p == null ? null : Number(r.p), settled: !!r.outcome }, { src: "fcast#" + r.id, msg: str((r.src && (r.src.mid || r.src.msg)) || ""), span: str((r.src && r.src.quote) || q) }); });
    /* TK */
    var RL = C.retracts || [], undoneBy = {};
    RL.forEach(function (r) { if (r && r.undone33 && r.undone33.by) undoneBy[str(r.undone33.by)] = r; });
    RL.forEach(function (r, i) {
      if (!r || !r.ok) return; var tgt = undoneBy[str(r.cur)];
      if (tgt) F(out.TK, "undo:" + str(r.cur) + ":" + i, "undo|" + key(tgt.fix), {}, { src: "coach.retracts[" + i + "]", msg: str(r.cur), span: str(r.key) });
      else F(out.TK, "cret:" + str(r.cur) + ":" + i, "corr|" + key(r.old || r.frag) + "=>" + key(r.fix), { active: !r.undone33 }, { src: "coach.retracts[" + i + "]", msg: str(r.cur), span: str(r.fix) });
    });
    (s.retracts || []).forEach(function (r, i) { if (!r || r.dup) return; F(out.TK, "sret:" + str(r.mid) + ":" + i, "corr|" + key(r.frag) + "=>" + key(r.fix), { active: !r.undone33 }, { src: "session.retracts[" + i + "]", msg: str(r.mid), span: str(r.fix) }); });
    /* ST */
    /* ml2-gaps (ruling 3c): the ✗ of her lines — the old engine's verdict table (coach.arithBad: her line read as not computing; another
       person's line excluded) — so a ✗ of either side shows in the ST diff (a line ✓ on one side and ✗ on the other is an entry) */
    (C.arithBad || []).forEach(function (b) { if (!b || b.other) return; F(out.ST, "bad:" + str(b.seq) + ":" + key(b.expr), "wrong|" + key(str(b.expr) + " = " + str(b.saidT || b.said)), {}, { src: "coach.arithBad#" + str(b.seq), msg: "", span: str(b.expr) + " = " + str(b.saidT || b.said) }); });
    (s.stale26 || []).forEach(function (x, i) { var t = txt(x); F(out.ST, "s26:" + i + ":" + key(t), "stale|" + key(t), {}, { src: "session.stale26[" + i + "]", msg: str(x && (x.mid || x.src)), span: str(t) }); });
    var T = C.story || {}; Object.keys(T).forEach(function (pk) { ((T[pk] && T[pk].items) || []).forEach(function (x) { if (x && x.stale31) F(out.ST, "s31:" + pk + ":" + x.n, "stale|" + key(x.t), {}, { src: "coach.story[" + pk + "]#" + x.n, msg: str(x.mid), span: str(x.t) }); }); });
    try { (AP.liveAll ? AP.liveAll() : []).forEach(function (r) { var pg = S.get("eprog_" + r.p.id), L = ((pg && pg.solve) || {}).live || {}; (L.stale24 || []).forEach(function (x, i) { ((x && x.items && x.items.length) ? x.items : [x]).forEach(function (it, j) { var t = txt(it) || txt(x); F(out.ST, "s24:" + r.p.id + ":" + i + ":" + j + ":" + key(t), "stale|" + key(t), {}, { src: "eprog_" + r.p.id + ".live.stale24[" + i + "]" + (x && x.items ? ".items[" + j + "]" : ""), msg: str(x && (x.mid || x.src)), span: str(t) }); }); }); }); } catch (e) { }
    /* STORY: the facts are taken per message (oldTurn) */
    /* STAGE (identities only; the turn's facts are taken in oldTurn) */
    (s.coachEv || []).forEach(function (e, i) { if (!e || e.wd) return; var k = (e.res || e.how === "res" || e.how === "solved") && e.ok ? "result" : (/stuck|fail/.test(str(e.src) + str(e.how)) || e.stuck) ? "stuck" : ""; if (k) F(out.STAGE, "cev:" + str(e.key), k, {}, { src: "session.coachEv[" + str(e.key).slice(0, 60) + "]", msg: str(e.msg), span: str(e.src20 && e.src20.span) }); });
    (C.ownLog || []).forEach(function (e) { ((e && e.p) || []).forEach(function (p) { F(out.STAGE, "own:" + str(e.key) + ":" + p, "part|" + p, {}, { src: "coach.ownLog", msg: str(e.src), span: "" }); }); });
    if (C.teach) F(out.STAGE, "teach", "role|teacher", {}, { src: "coach.teach", msg: "", span: "" });
    /* LOOP: rhythm on practice records; answers (ansLog); asks are taken from the new page lines (oldTurn) */
    try { Object.keys((S && S.recs) || {}).forEach(function (k) { var r = S.recs[k]; if (r && r.urhythm) F(out.LOOP, "rh:" + k, "rhythm", { every: Number(r.urhythm.every) }, { src: k + ".urhythm", msg: "", span: str(r.urhythm.quote) }); }); } catch (e) { }
    (C.ansLog || []).forEach(function (e, i) { if (e) F(out.LOOP, "ans:" + str(e.key) + ":" + str(e.q), "answer|coach", {}, { src: "coach.ansLog", msg: "", span: str(e.q).slice(0, 120) }); });
    /* S5 (ruling Q3): step reports, checks and tool-fit replies on the old side */
    try { (AP.liveAll ? AP.liveAll() : []).forEach(function (r) { var pg = S.get("eprog_" + r.p.id), L = ((pg && pg.solve) || {}).live || {};
      (L.steps || []).forEach(function (x, i) { var o = x && x.out; if (o && o.from === "chat" && o.mid) F(out.STAGE, "step:" + r.p.id + ":" + str(x.id || i) + ":" + str(o.mid), "step", {}, { src: "eprog_" + r.p.id + ".live.steps#" + str(x.id || i), msg: str(o.mid), span: str(o.what).slice(0, 200) }); });
      sysFacts(out, (L.pre22 || {}).sys, "eprog_" + r.p.id + ".live.pre22"); }); } catch (e) { }
    if (C.checkRep && C.checkRep.key) F(out.STAGE, "chk:" + str(C.checkRep.key), "check", {}, { src: "coach.checkRep", msg: "", span: J(C.checkRep.msgs || []).slice(0, 200) });
    Object.keys(C.pre22 || {}).forEach(function (pk) { sysFacts(out, (C.pre22[pk] || {}).sys, "coach.pre22[" + pk + "]"); });
    return out;
  };
  /* the old engine's facts of ONE turn: the delta of the projection, plus the facts read straight from her message */
  function delta(before, after) {
    var out = {}; SH.FAMILIES.forEach(function (f) {
      var B = {}, Aa = {}; ((before && before[f]) || []).forEach(function (x) { B[x.id] = x; }); ((after && after[f]) || []).forEach(function (x) { Aa[x.id] = x; });
      var L = []; Object.keys(Aa).forEach(function (id) { var a = Aa[id], b = B[id]; if (!b || J(b.val) !== J(a.val)) L.push(a); });
      Object.keys(B).forEach(function (id) { if (!own(Aa, id)) { var b = B[id]; if (b.key.indexOf("wrong|") === 0) return;   /* a ✗ is the verdict at booking: the old table keeping only its last 12 drops nothing she said */
        L.push({ id: id, key: b.key, val: b.key.indexOf("corr|") === 0 || b.key.indexOf("stale|") === 0 ? { active: false } : { gone: true }, prov: b.prov }); } });
      out[f] = L;
    });
    return out;
  }
  SH.delta = delta;
  function oldTurn(s, bx, um) {
    var after = SH.oldFacts(s), d = delta(bx.before ? bx.before.facts : null, after), mid = msgId(um), C = s.coach || {}, T = C.story || {};
    /* STORY: which problems her message's story items went to */
    d.STORY = []; Object.keys(T).forEach(function (pk) { ((T[pk] && T[pk].items) || []).forEach(function (x) { if (x && str(x.mid) === mid) F(d.STORY, "st:" + pk + ":" + x.n, "touch|" + pidOf(pk), {}, { src: "coach.story[" + pk + "]#" + x.n, msg: mid, span: str(x.t) }); }); });
    /* LOOP: the page's closed questions in its new lines of this turn */
    var M = s.msgs || [], i0 = bx.before && bx.before.last ? M.indexOf(bx.before.last) : -1, n = 0;
    M.slice(i0 + 1).forEach(function (m) { if (m && m.role === "sys" && QRE.test(str(m.text)) && !QUNANS.test(str(m.text))) F(d.LOOP, "ask:" + (++n), "ask#" + n, {}, { src: "session.msgs (sys)", msg: mid, span: str(m.text).slice(0, 200) }); });
    /* S5: the page questions her message answered, as the a47 arbiter decided them for this message (kind and provider id) */
    try { var K = A.ARB && A.ARB._cache && A.ARB._cache[s.id], dd = K && K.d; if (dd && str(dd.raw).trim() === str(um.text).trim()) (dd.to || []).forEach(function (q) { F(d.LOOP, "arb:" + mid + ":" + str(q.kind) + ":" + str(q.id), "answer|" + str(q.kind), {}, { src: "a47 ARB.decide", msg: mid, span: str(q.text).slice(0, 160) }); }); } catch (e) { }
    return { facts: d, after: after };
  }

  /* ---------- the X48 context from the page (problems, steps, sheets) and the shadow state (her meaning records) ---------- */
  var WD = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  SH.today = function () {
    var iso = A && A.today ? A.today() : new Date().toISOString().slice(0, 10), G = A && A.AGE, j = G && G.g2j ? G.g2j(iso) : null;
    var d = new Date(iso + "T12:00:00Z");
    return { iso: iso, jalali: j ? j[0] + "-" + String(j[1]).padStart(2, "0") + "-" + String(j[2]).padStart(2, "0") : "", weekday: isNaN(d) ? "" : WD[d.getUTCDay()] };
  };
  SH.open = function (s, st) {
    st = st || {}; var AP = A || {}, o = {}, cur = str(s && s.lprob);
    var live = []; try { live = AP.liveAll ? AP.liveAll() : []; } catch (e) { }
    o.problems = live.map(function (r) { return { id: str(r.p.id), title: str(r.p.title), focused: str(r.p.id) === cur }; });
    (st.problems || []).forEach(function (p) { if (!live.some(function (r) { return str(r.p.id) === p.id; })) o.problems.push({ id: p.id, title: str(p.statement), focused: false }); });
    /* ml2-gaps (contract ml2.x5): a time is day + hour (plans.hour, deadlines.time when set); a datum's / a line's own written span
       (value_span, result_span: the carried scale is read from them), a range-valued datum's pair, a replaced line's replacement, and the
       open held items (her quiet holds with their own words) */
    o.plans = (st.plans || []).filter(function (p) { return p.state === "open"; }).map(function (p) { var x = { id: p.id, text: p.text, when: p.when }; if (p.hour) x.hour = p.hour; return x; });
    o.deadlines = (st.deadlines || []).filter(function (d) { return !d.done && !d.moved; }).map(function (d) { var x = { id: d.id, what: d.what, date: d.date }; if (d.time) x.time = d.time; return x; });
    /* ml2-b5 (APP.Q31.ML2_FCDUE, default off; ML2FC run s20 t7): each open forecast row carries its due day — A11's «after the period» rule
       (a49) reads ctx.open.fcasts[].due, and without it the after-due half could never fire on the live path (only the page seed carried it) */
    var fcDue = !!(A && A.Q31 && A.Q31.ML2_FCDUE) || !!(EV() && EV().FLAGS && EV().FLAGS.ML2_FCDUE === true);
    o.fcasts = (st.fcasts || []).filter(function (f) { return !f.outcome; }).map(function (f) { var x = { id: f.id, text: f.q, p: f.p }; if (fcDue && isoOf(f.due)) x.due = f.due; return x; });
    /* ml2-b8 (APP.Q31.ML2_FCEV2, default off; run-4 tD2 t13): the settled forecasts — id, words, p, its verdict and the message + quote it
       was taken from — so the model can name the verdict she disputes (a fix reopens only that one) */
    if (fl6("ML2_FCEV2")) { var fs8 = (st.fcasts || []).filter(function (f) { return f.outcome && f.judgedBy; }).map(function (f) { return { id: f.id, text: f.q, p: f.p, outcome: str(f.outcome), msg_id: str(f.judgedBy.mid), quote: str(f.judgedBy.quote) }; });
      if (fs8.length) o.fcasts_settled = fs8; }
    o.guesses = (st.guesses || []).map(function (g) { return { id: g.id, text: g.text }; });
    o.data = (st.data || []).map(function (d) { var x = { id: d.id, name: d.name, value: d.value, unit: d.unit, problem_id: d.problem_id }; if (d.value_span) x.value_span = d.value_span; if (d.range) x.range = copy(d.range); return x; });
    o.calcs = (st.calcs || []).map(function (c) { var x = { id: c.id, expr: c.expr, inputs: c.inputs, result: c.result }; if (c.result_span) x.result_span = c.result_span; if (c.replacedBy) x.replaced_by = c.replacedBy; return x; });
    o.held = (st.held || []).filter(function (h) { return !h.resolved; }).map(function (h) { return { id: h.id, field: h.field, span: h.span, options: (h.options || []).slice(), msg_id: h.src_msg }; });
    o.corrections = (st.corrections || []).map(function (c) { var k = { id: c.id, target: c.target && c.target.id, old: c.old, fix: c["new"], msg_id: c.src_msg };
      if (c.new_unit !== undefined) { k.old_unit = str(c.old_unit); k.fix_unit = str(c.new_unit); }   // ml2-b2 (Q2): the old value had no unit of hers
      return k; });
    o.steps = [];
    try { live.forEach(function (r) { var pg = AP.S.get("eprog_" + r.p.id), L = ((pg && pg.solve) || {}).live || {}; (L.steps || []).forEach(function (x, i) { var id = str(x.id || x.eid || ("st" + (i + 1))); o.steps.push({ id: id, problem_id: str(r.p.id), text: str(x.t || x.text || x.title) }); }); }); } catch (e) { }
    (st.steps || []).forEach(function (x) { if (!o.steps.some(function (y) { return y.id === x.id; })) o.steps.push({ id: x.id, problem_id: x.problem_id, text: x.text }); });
    o.prereqs = []; try { (AP.S && AP.S.all ? AP.S.all("prereq", function () { return 1; }) : []).forEach(function (r) { (r.items || []).forEach(function (x) { o.prereqs.push({ id: str(x.eid || r.id), concept: str(x.concept) }); }); }); } catch (e) { }
    var AS = AP.ASSIST; o.sheets = ((AS && AS._sheets) || []).map(function (x) { return { n: x.number, title: str(x.title) }; });
    o.questions = [];   // filled by SH.context from the shadow's Q51 queue (S5)
    var g = (st.coach && st.coach.goal) || str(s && s.pinned); if (g) o.goal = g;
    return o;
  };
  /* S5 (ruling Q2, one id space): the page's OWN records as an X48 open list, with the page's ids — EV49.fromOpen turns it into the seed */
  SH.pageOpen = function (s) {
    var AP = A || {}, S = AP.S, C = (s && s.coach) || {}, o = {}, all = function (t, f) { try { return S && S.all ? S.all(t, f || function () { return 1; }) : []; } catch (e) { return []; } };
    var live = []; try { live = AP.liveAll ? AP.liveAll() : []; } catch (e) { }
    o.problems = live.map(function (r) { return { id: str(r.p.id), title: str(r.p.title) }; });
    o.plans = ((s && s.plans) || []).filter(function (p) { return p && p.id && !p.done && (!p.state || p.state === "open"); }).map(function (p) { return { id: str(p.id), text: str(p.text), when: isoOf(p.when) || isoOf(p.date0) }; });
    o.deadlines = all("deadline", function (d) { return d && !d.done; }).map(function (d) { return { id: str(d.id), what: str(d.what), date: isoOf(d.date), time: str(d.time || "") }; });
    o.fcasts = all("fcast", function (r) { return r && !r.sample && !r.outcome; }).map(function (r) { return { id: str(r.id), text: str(r.q || r.claim || r.text), p: r.p == null ? null : Number(r.p), due: isoOf(r.due) }; });
    o.guesses = (C.guesses || []).filter(function (g) { return g && g.id; }).map(function (g) { return { id: str(g.id), text: str(g.text) }; });
    var goal = str(s && s.pinned); if (goal) o.goal = goal;
    return o;
  };
  /* the text of a shadow question for the extractor's context (English, like the X48 prompt; her span is quoted as she wrote it) */
  SH.QTEXT = {
    round: function (q) { return "page question: is your line \u00ab" + str(q.vars.span) + "\u00bb computed as you meant (" + str(q.vars.why).slice(0, 120) + ")?"; },
    recheck: function (q) { return "page question: the page could not check \u00ab" + str(q.vars.span) + "\u00bb (" + str(q.vars.why).slice(0, 120) + ") \u2014 is it right?"; },
    corr: function (q) { return "page question: the fix \u00ab" + str(q.vars.span) + "\u00bb cannot be applied (" + str(q.vars.why).slice(0, 120) + ") \u2014 what did you mean?"; },
    which: function (q) { return "page question: which reading of \u00ab" + str(q.vars.span) + "\u00bb? options: " + (q.vars.options || []).join(" | "); },
    fcast_p: function (q) { return "page question: which number is your confidence in \u00ab" + str(q.vars.span) + "\u00bb? options: " + (q.vars.options || []).join(" | "); }
  };
  SH.EDIT_RE = /^\[\u0627\u0635\u0644\u0627\u062D\u0650 \u067E\u06CC\u0627\u0645\u0650 \u0642\u0628\u0644\u06CC\]/;   // the page's edit marker (a26 / a27 write it), as escapes
  SH.context = function (s, um, reply, bx) {
    var Q3 = (A && A.Q31) || {}, a4 = Q3.ML2_A4 === true, a10 = Q3.ML2_A10 === true;
    var XX = X(), H = herMsgs(s), i = H.indexOf(um), prev = (i > 0 ? H.slice(Math.max(0, i - 2), i) : []).map(function (m) { var o = { id: msgId(m), text: str(m.text) }; if (a4 && m.at) o.at = str(m.at); return o; });
    /* ml2-b3 (A10 / A4, flags default off): her message opens with the page's edit marker ⇒ it edits her previous message (msg.edit_of) */
    var editOf = (a4 || a10) && SH.EDIT_RE.test(str(um.text)) && prev.length ? prev[prev.length - 1].id : "";
    var op = SH.open(s, bx.state || {}), QQ = Q5();
    if (QQ && bx.q51) { op.questions = QQ.context(bx.q51, SH.QTEXT); if (bx.lastAsk) op.last_question = copy(bx.lastAsk); }
    var mm = { id: msgId(um), text: str(um.text) }; if (editOf) mm.edit_of = editOf;
    return XX.context({ today: SH.today(), msg: mm, prev: prev, reply: str(reply), open: op, unread: bx.unread.slice() });
  };

  /* ---------- transports ---------- */
  /* a recording entry: {msg_id?, text?, out?: <extractor JSON>, raw?: <model text>, fail?: true}; matched by her text (first unused), else by msg id.
     A matched entry's msg_id is rebased on the context's (her ids may shift by one in a replay); the rest of the output is as recorded. */
  SH.recPick = function (rec, used, ctx) {
    var L = (rec && rec.outputs) || [], t = key(ctx.msg.text), hit = -1;
    for (var i = 0; i < L.length && hit < 0; i++) if (!used[i] && L[i] && L[i].text != null && key(L[i].text) === t) hit = i;
    for (var j = 0; j < L.length && hit < 0; j++) if (!used[j] && L[j] && L[j].text == null && str(L[j].msg_id) === ctx.msg.id) hit = j;
    if (hit < 0) return null; used[hit] = true; var e = L[hit];
    var md = { model: str(e.model || ""), by: str(e.by || "") };
    if (e.fail) return Object.assign({ fail: true, i: hit }, md);
    if (e.raw != null) return Object.assign({ text: str(e.raw), i: hit }, md);
    var out = copy(e.out); if (out && typeof out === "object") { if (e.ctx) out = SH.rebase(out, e.ctx, ctx); out.msg_id = ctx.msg.id; }
    return Object.assign({ text: J(out), i: hit }, md);
  };
  /* S5: a recorded output names the ids of the context it was written for (page ids are time-based, so a replay gives other ones). Each
     recorded id is mapped to the id of the SAME record in this context: the same list, the same text after norm() (else the same place in
     the list); her message ids by her text. Only string values equal to a mapped id change; nothing else of the output is touched. */
  var TEXTK = ["title", "text", "what", "name", "concept", "expr", "span"];   // span: a held item (ml2.x5)
  function itemText(x) { for (var i = 0; i < TEXTK.length; i++) if (x && x[TEXTK[i]] != null && str(x[TEXTK[i]])) return key(x[TEXTK[i]]); return ""; }
  SH.idMap = function (recCtx, ctx) {
    var m = {}, ro = (recCtx && recCtx.open) || {}, co = (ctx && ctx.open) || {};
    Object.keys(ro).forEach(function (k) {
      var R = Array.isArray(ro[k]) ? ro[k] : [], C = Array.isArray(co[k]) ? co[k] : [], used = {};
      var idOf = function (x) { return str(x && (x.id != null ? x.id : x.n)); };
      R.forEach(function (x, i) { var rid = idOf(x); if (!rid) return; var t = itemText(x), j = -1;
        for (var a = 0; a < C.length && j < 0; a++) if (!used[a] && idOf(C[a]) === rid) j = a;
        for (var b = 0; b < C.length && j < 0; b++) if (!used[b] && t && itemText(C[b]) === t) j = b;
        if (j < 0 && i < C.length && !used[i] && !t) j = i;
        if (j >= 0) { used[j] = true; if (idOf(C[j]) !== rid) m[rid] = idOf(C[j]); } });
    });
    var rm = [].concat(recCtx && recCtx.prev || [], recCtx && recCtx.msg ? [recCtx.msg] : []), cm = [].concat(ctx && ctx.prev || [], ctx && ctx.msg ? [ctx.msg] : []);
    rm.forEach(function (x) { var y = cm.filter(function (z) { return key(z.text) === key(x.text); })[0]; if (y && str(y.id) !== str(x.id)) m[str(x.id)] = str(y.id); });
    return m;
  };
  SH.rebase = function (out, recCtx, ctx) {
    var m = SH.idMap(recCtx, ctx); if (!Object.keys(m).length) return out;
    var walk = function (v) { if (typeof v === "string") return own(m, v) ? m[v] : v; if (Array.isArray(v)) return v.map(walk); if (v && typeof v === "object") { var o = {}; Object.keys(v).forEach(function (k) { o[k] = walk(v[k]); }); return o; } return v; };
    return walk(out);
  };
  var recUsed = {};
  SH.transportFor = function (ctx) {
    var W = typeof window !== "undefined" ? window : {};
    if (typeof SH.transport === "function") return { name: "test", fn: function (sy, us, rq) { return SH.transport(ctx, sy, us, rq); } };
    if (typeof W.__llaML2Transport === "function") {
      var got = null;   // the harness answers once per extraction; the retry gets the same answer (a recording does not change)
      return { name: "harness", fn: function () { if (!got) got = Promise.resolve(W.__llaML2Transport(copy(ctx))); return got.then(function (t) { if (t == null || t === "") throw new Error("no recorded extractor output for " + ctx.msg.id); return str(t); }); } };
    }
    if (W.__llaML2Rec && typeof W.__llaML2Rec === "object") {
      var pick = SH.recPick(W.__llaML2Rec, recUsed, ctx);
      return { name: "recording", model: pick ? pick.model : "", by: pick ? pick.by : "", fn: function () { if (!pick) return Promise.reject(new Error("no recorded extractor output for " + ctx.msg.id)); if (pick.fail) return Promise.reject(new Error("recorded failure")); return Promise.resolve(pick.text); } };
    }
    if (A && A.Q31 && A.Q31.ML2_LIVE && X()) return { name: "live", fn: X().transport() };
    return { name: "none", fn: function () { return Promise.reject(new Error("no extractor transport (shadow: recording or test transport, or Q31.ML2_LIVE)")); } };
  };

  /* ---------- ML2 facts of the shadow state ---------- */
  SH.ml2Facts = function (state, trail, log) {
    var out = {}; SH.FAMILIES.forEach(function (f) { out[f] = []; });
    if (!state) return out;
    var evOf = {}; (log || []).forEach(function (e) { var p = e.payload || {}; var r = p.rid || p.corr_id; if (r && !own(evOf, r)) evOf[r] = e.id; });
    var pv = function (r, src) { return { src: src, ev: str(evOf[r.id] || r.by || ""), msg: str(r.src_msg || (r.src && r.src.mid) || ""), span: str(r.span || (r.src && r.src.quote) || r.text || r.q || r.what || "") }; };
    (state.plans || []).forEach(function (p) { F(out.DATE, "plan:" + p.id, "plan|" + key(p.text), { when: isoOf(p.when), state: str(p.state) }, pv(p, "shadow.plans#" + p.id)); });
    (state.deadlines || []).forEach(function (d) { F(out.DATE, "dl:" + d.id, "deadline|" + key(d.what), { date: isoOf(d.date), done: !!d.done }, pv(d, "shadow.deadlines#" + d.id)); });
    (state.past || []).forEach(function (p) { F(out.DATE, "past:" + p.id, "past|" + key(p.quote), {}, { src: "shadow.past#" + p.id, ev: p.id, msg: str(p.src && p.src.mid), span: str(p.quote) }); });
    (state.fcasts || []).forEach(function (f) { F(out.FC, "fc:" + f.id, "fcast|" + key(f.q), { p: f.p == null ? null : Number(f.p), settled: !!f.outcome }, pv(f, "shadow.fcasts#" + f.id)); });
    var stOf = {}; (trail || []).forEach(function (t) { stOf[t.ev] = t.status; });
    var byId = {}; (log || []).forEach(function (e) { byId[e.id] = e; });
    (log || []).forEach(function (e) {
      var p = e.payload || {}, t = p.target || {};
      if (e.kind === "Correction" && (stOf[e.id] === "applied" || stOf[e.id] === "undone")) F(out.TK, "corr:" + e.id, "corr|" + key(t.old_span || "") + "=>" + key(p.fix_span || p.fix_value), { active: stOf[e.id] === "applied" }, { src: "shadow.log", ev: e.id, msg: e.src_msg, span: e.span });
      if (e.kind === "Undo" && stOf[e.id] === "applied") { var c = byId[e.supersedes] || {}; F(out.TK, "undo:" + e.id, "undo|" + key(((c.payload || {}).fix_span) || ((c.payload || {}).fix_value)), {}, { src: "shadow.log", ev: e.id, msg: e.src_msg, span: e.span }); }
    });
    ["calcs", "plans", "results", "steps"].forEach(function (v) { (state[v] || []).forEach(function (r) { if (r.stale) F(out.ST, "stale:" + v + ":" + r.id, "stale|" + key(r.span || r.text || r.quote), {}, pv(r, "shadow." + v + "#" + r.id)); }); });
    /* ml2-gaps (ruling 3c): the ✗ of her lines in the store (a line with her result that does not compute, ok:false) */
    (state.calcs || []).forEach(function (c) { if (c.result !== "" && c.result != null && !c.ok && !c.unjudged) F(out.ST, "wrong:" + c.id, "wrong|" + key(c.span), {}, pv(c, "shadow.calcs#" + c.id)); });
    return out;
  };
  /* the turn's own events (STORY, STAGE, LOOP) */
  var ROLE = { unknown: "u", condition: "c", whole: "w" };
  function turnFacts(evs, asks, pids, bound) {
    var out = { STORY: [], STAGE: [], LOOP: [] }, nQ = 0; pids = pids || {};
    (evs || []).forEach(function (e) {
      var pv = { src: "shadow.log", ev: e.id, msg: e.src_msg, span: e.span };
      if (e.problem_id && e.by !== "page") F(out.STORY, "st:" + e.id, "touch|" + (pids[e.problem_id] ? e.problem_id : "chat"), {}, pv);
      if (e.kind === "Result") F(out.STAGE, "r:" + e.id, "result", {}, pv);
      if (e.kind === "Stuck") F(out.STAGE, "s:" + e.id, "stuck", {}, pv);
      if (e.kind === "Part") F(out.STAGE, "p:" + e.id, "part|" + (ROLE[(e.payload || {}).role] || "?"), {}, pv);
      if (e.kind === "Datum") F(out.STAGE, "d:" + e.id, "part|d", {}, pv);
      if (e.kind === "Role" && (e.payload || {}).value === "teacher") F(out.STAGE, "ro:" + e.id, "role|teacher", {}, pv);
      if (e.kind === "Check") F(out.STAGE, "c:" + e.id, "check", {}, pv);
      if (e.kind === "Step") F(out.STAGE, "sp:" + e.id, "step", {}, pv);
      if (e.kind === "Rhythm") F(out.LOOP, "rh:" + e.id, "rhythm", { per: str((e.payload || {}).per), n: Number((e.payload || {}).n || 0) }, pv);
      if (e.kind === "Sys") F(out.LOOP, "sy:" + e.id, "sys|" + str((e.payload || {}).sheet), { kind: str((e.payload || {}).kind) }, pv);
    });
    (asks || []).forEach(function (a) { F(out.LOOP, "ask:" + (++nQ), "ask#" + nQ, {}, { src: "shadow.q51", ev: str(a.ev || ""), msg: str(a.src_msg || (a.effect || {}).src_msg), span: str(a.span || (a.vars || {}).span), kind: str(a.kind), field: str(a.field), question_id: str(a.id || ""), why: str(a.why || (a.vars || {}).why).slice(0, 160) }); });
    /* S5 (ruling Q3): an answer is a fact only when Q51 binds it by its question_id; the key names the question's kind (the a47 kinds) */
    (bound || []).forEach(function (b) { F(out.LOOP, "an:" + b.question_id, "answer|" + b.kind, {}, { src: "shadow.q51", question_id: b.question_id, value: str(b.value), msg: "", span: str(b.span) }); });
    return out;
  }

  /* ---------- the per-family comparison ---------- */
  /* facts with the same key collapse (the last value counts; every provenance is kept, up to 4) */
  function byKey(L) { var o = {}; (L || []).forEach(function (x) { var c = o[x.key]; if (!c) o[x.key] = { key: x.key, val: x.val, prov: [x.prov] }; else { c.val = x.val; if (c.prov.length < 4) c.prov.push(x.prov); } }); return o; }
  SH.compare = function (oldF, ml2F) {
    var out = [];
    SH.FAMILIES.forEach(function (f) {
      var O = byKey(oldF[f]), M = byKey(ml2F[f]), ks = Object.keys(O); Object.keys(M).forEach(function (k) { if (!own(O, k)) ks.push(k); });
      ks.sort().forEach(function (k) {
        var o = O[k], m = M[k];
        if (o && m && J(o.val) === J(m.val)) return;
        out.push({ family: f, key: k, kind: o && m ? "changed" : o ? "only_old" : "only_ml2", old: o ? clipV(o.val) : null, ml2: m ? clipV(m.val) : null,
          prov: { old: o ? o.prov : null, ml2: m ? m.prov : null }, "class": "unclassified" });
      });
    });
    return out;
  };
  /* S5: the facts both engines hold this turn with the same key and value (per family) — the «agree» column of the measurement */
  SH.agree = function (oldF, ml2F) {
    var out = {}; SH.FAMILIES.forEach(function (f) { var O = byKey(oldF[f]), M = byKey(ml2F[f]), n = 0; Object.keys(O).forEach(function (k) { if (own(M, k) && J(O[k].val) === J(M[k].val)) n++; }); out[f] = n; });
    return out;
  };
  function counts(F0) { var o = {}; SH.FAMILIES.forEach(function (f) { o[f] = (F0[f] || []).length; }); return o; }

  /* ---------- the turn ---------- */
  function lastHer(s) { var H = herMsgs(s); return H.length ? H[H.length - 1] : null; }
  function nowAt() { return A && A.nowISO ? A.nowISO() : new Date().toISOString(); }
  function fold(bx) { var r = EV().fold(bx.log, {}); bx.state = r.state; bx.trail = r.trail; return r; }
  /* S5 (ruling Q2): the seed — the page's own records as they stand when the shadow first meets the session, before the old engine writes
     anything in that turn; their ids are the page's ids (EV49.fromOpen keeps them as rid) */
  function openSeed(s, bx) {
    if (bx.opened || !EV()) return; bx.opened = true;
    var o = SH.pageOpen(s), at = nowAt();
    EV().fromOpen(o, { at: at, by: "page", run: "open" }).forEach(function (e) { bx.log.push(e); });
    (o.problems || []).forEach(function (p) { bx.seeded[p.id] = true; });
    if (!bx.q51 && Q5()) bx.q51 = Q5().empty();
    fold(bx);
  }
  SH.seedOf = function (s) { return EV() ? EV().fromOpen(SH.pageOpen(s), { at: "", by: "page", run: "open" }) : []; };
  /* a26 AS.promptHooks: the old engine's projection when her turn starts (returns nothing ⇒ the prompt is unchanged) */
  SH.beforeTurn = function (s, msg) {
    if (!SH.on() || !s || SYSMSG.test(str(msg).trim())) return;
    try { var bx = box(s.id), M = s.msgs || [], um = lastHer(s); if (bx.before && bx.before.um === um) return;   // a rebuilt prompt of the same turn keeps the turn's start
      openSeed(s, bx);
      /* ml2-gaps (3c): a46's own prompt hook runs BEFORE this one and has already written this turn's ✗ (coach.arithBad, seq = this turn);
         the turn's start must not hold them, or the old engine's ✗ of her line never shows in the diff */
      var F0 = SH.oldFacts(s), sq = "bad:" + str(s.seq || 0) + ":"; F0.ST = (F0.ST || []).filter(function (x) { return str(x.id).indexOf(sq) !== 0; });
      bx.before = { facts: F0, last: M.length ? M[M.length - 1] : null, um: um }; } catch (e) { if (typeof console !== "undefined") console.error(e); }
  };
  /* page problems the shadow has not seen yet ⇒ NewProblem events by the page (problem ids are page structure, not her meaning) */
  function seed(bx, at) {
    var EVm = EV(), live = []; try { live = A.liveAll ? A.liveAll() : []; } catch (e) { }
    live.forEach(function (r) { var id = str(r.p.id); if (bx.seeded[id]) return; bx.seeded[id] = true;
      bx.log.push(EVm.event("NewProblem", { id: "ev_pg_" + (bx.log.length + 1), at: at, by: "page", run: "page", payload: { rid: id, statement: str(r.p.title), kind: "", nat: "", own: "her" } })); });
  }
  /* the per-turn record of design §6.1 (ml2rec) ⇒ the harness sink, when one is exposed; the page keeps nothing of it */
  SH.REC_V = "ml2rec.v1";
  function record(rec) { var W = typeof window !== "undefined" ? window : {}; if (typeof W.__llaML2Record !== "function") return; try { W.__llaML2Record(copy(rec)); } catch (e) { } }
  function compareAndLog(bx, s, turn, mid, at, oldF, d, extra) {
    var diffs = SH.compare(oldF, d);
    diffs.forEach(function (e) { e.sid = s.id; e.turn = turn; e.msg_id = mid; e.at = at; if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; }); pushEntry(e); });
    return diffs;
  }
  /* ml2-b5: ONE verified extraction folded into a session's shadow box — the verifier (EV49.fromExtract), the log, the fold, and the ask queue
     (S5: bind her answers by question_id, park the ignored, add this turn's candidates, ask at most one). The live turn (afterTurn) and the
     node replay of recorded turns (tests/ml2_fc_replay.js) call this same function, so a replay runs the page's own code path.
     meta = {at, run, mid}. ⇒ {x (fromExtract), fr (fold), qt (Q51.turn or null), asked: [the question asked this turn]} */
  SH.step = function (bx, ctx, out, meta) {
    meta = meta || {}; var at = str(meta.at), run = str(meta.run), mid = str(meta.mid || (ctx && ctx.msg && ctx.msg.id));
    var x = EV().fromExtract(out, ctx, { at: at, by: "extractor@shadow", run: run, G: A.AGE, log: bx.log, q51: bx.q51 || null });   // ml2-b10 (A13D): the ask queue, read-only (a card's forecast and when it was shown)
    x.events.forEach(function (e) { bx.log.push(e); });
    var fr = fold(bx);
    bx.unread = bx.unread.filter(function (u) { return u !== mid; });
    var QQ = Q5(), qt = null, asked = [];
    /* ml2-b2 (Q4a): only the answers the verifier booked (an Answer event) bind — a held answer (not the question shown right before) never */
    var okQ = {}; x.events.forEach(function (e) { if (e.kind === "Answer") okQ[str((e.payload || {}).question_id)] = true; });
    if (QQ) { qt = QQ.turn(bx.q51 || QQ.empty(), { turn: mid, answers: ((out && out.answers) || []).filter(function (a) { return own(okQ, str(a.question_id)); }), cands: QQ.fromEv(x, fr.state, {}) }); bx.q51 = qt.state; if (qt.ask) { asked = [qt.ask]; bx.lastAsk = { id: qt.ask.id, kind: qt.ask.kind, text: QQ.render(qt.ask, SH.QTEXT) }; } }
    else asked = x.asks;
    /* ml2-b5 (EV49 ML2_FCTOL): a verdict booked as her ruling of a page hit / miss question closes that question (kept, withdrawn with why) */
    if (QQ && bx.q51) x.events.forEach(function (e) { var aq = e.kind === "Verdict" && str((e.payload || {}).answers_q); if (aq) bx.q51 = QQ.close(bx.q51, aq, "settled by her direct verdict (" + e.id + ")"); });
    /* ml2-b10 (EV49 ML2_A13D): a hit / miss card that carries its forecast closes when that forecast is settled (her verdict is its answer) */
    if (QQ && bx.q51 && fl6("ML2_A13D")) x.events.forEach(function (e) { if (e.kind !== "Verdict") return; var fid = str((e.payload || {}).fc_id);
      ((bx.q51 || {}).qs || []).forEach(function (q) { if (q && fid && str((q.vars || {}).fc_id) === fid && /^(wait|open|parked)$/.test(str(q.status))) bx.q51 = QQ.close(bx.q51, q.id, "its forecast " + fid + " is settled by her verdict (" + e.id + ")"); }); });
    return { x: x, fr: fr, qt: qt, asked: asked };
  };
  SH.box = box;
  /* ---------- ml2-b5: the FC switch (runners/ML2B5.md item 8; design §7.1) — APP.Q31.ML2_FC, default OFF, needs ML2_SHADOW ----------
     With it on, the ML2 store is the truth for FC: after each shadow turn the store's forecasts are written to the page's own 🎯 records
     (type fcast, the shape the fold's view already has: q, p, due, src, pHist, outcome «hit / miss» in the page's words, judgedBy), the old
     FC deciders are off through their OLD_FC_* flags (a27 coach_state.fcast, a41 predVerdict / predExplicit / predNews31, a47 settle / rejudge),
     the forecast part of STATE_X is out of the coach prompt (a27), the store's FC question of the turn (Q51, at most one) is shown to her as
     the page's line, and the 🎯 page reads the store (a31: SH.syncFC + SH.heldFC). Words she sees come from a41 (PR.fcNews), never from here.
     Record ids: a forecast seeded from a page record keeps that record's id; a new one gets «fc_ml2_<session>_<her message>_<n>» (her message
     ids are stable across a reload, the shadow's turn counter is not). A verdict she set by hand on the 🎯 page is never undone by the store. */
  var fl6 = function (n) { var E = EV(); return !!(E && E.flagOn ? E.flagOn(n) : A && A.Q31 && A.Q31[n] === true); };
  SH.fcOn = function () { return SH.on() && !!(A && A.Q31 && A.Q31.ML2_FC === true); };
  SH.OUTW = { hit: "\u0634\u062f", miss: "\u0646\u0634\u062f" };   // the page's own 🎯 outcome words (a31), as escapes
  var safeId = function (x) { return str(x).replace(/[^A-Za-z0-9_]/g, "_"); };
  SH.fcRecId = function (sid, f) { var S = A && A.S, r = S && S.get ? S.get(f.id) : null; if (r && r.type === "fcast") return f.id;
    var n = str(f.id).split("#").pop(); return "fc_ml2_" + safeId(sid) + "_" + safeId((f.src && f.src.mid) || "") + "_" + safeId(n); };
  function sentenceOf(s, mid, quote) { var m = ((s && s.msgs) || []).filter(function (x) { return x && x.role === "user" && msgId(x) === mid; })[0], t = str(m && m.text), q = str(quote);
    if (!t || !q) return ""; var seg = t.split(/[.!?\u061F\n]+/).filter(function (x) { return V5() ? V5().spanIn(q, x) : x.indexOf(q) >= 0; })[0]; seg = str(seg).trim();
    return seg && (V5() ? V5().norm(seg) !== V5().norm(q) : seg !== q) ? seg : ""; }
  /* applyFC(s, bx) ⇒ [{kind: book|update|settle|reopen, rec}] the 🎯 records it wrote */
  SH.applyFC = function (s, bx) {
    var S = A && A.S, out = []; if (!SH.fcOn() || !S || !S.put || !bx || !bx.state) return out;
    (bx.state.fcasts || []).forEach(function (f) {
      var id = SH.fcRecId(s && s.id, f), old = S.get ? S.get(id) : null, r = old ? copy(old) : { id: id, type: "fcast", dim: "s_decision", created: str(f.at || nowAt()) };
      r.q = str(f.q); r.p = f.p == null ? null : Number(f.p); r.due = str(f.due);
      /* ml2-b6 (ML2_FCDUE2, run2 tD2 t5 «due: Invalid Date»): only a calendar day is a due — a due the model left «unresolved» (or any other
         non-day) is no day on the row: «no due» (the forecast is booked; the day stays hers to give) */
      if (fl6("ML2_FCDUE2") && !/^\d{4}-\d{2}-\d{2}$/.test(r.due)) r.due = ""; r.src = { chat: str(s && s.id), mid: str(f.src && f.src.mid), quote: str(f.src && f.src.quote) };
      r.by = r.by && r.by !== "ml2" && old ? r.by : "ml2"; r.ml2 = Object.assign({}, r.ml2 || {}, { sid: str(s && s.id), rid: str(f.id) }); r.pHist = copy(f.pHist || []);
      var said = sentenceOf(s, r.src.mid, r.src.quote); if (said) r.said = said;
      if (fl6("ML2_FCSUBJ") && f.subj) r.subj = str(f.subj);   // ml2-b10 (EV49 FCSUBJ): the claim as she reads it (her clause with its subject)
      var kind = !old ? "book" : "";
      var hers = !!(old && old.outcome && !(old.ml2 && (old.ml2.outcome || old.ml2.coach))) || !!(fl6("ML2_FCEV3") && old && old.ml2 && old.ml2.hand);   // ml2-b9 (FCEV3): a verdict she set (or reopened) by hand on the 🎯 page («change the verdict») stays hers   // a verdict she set by hand on the 🎯 page: the store never overwrites it (ml2-b6: one the old coach action set, OLD_FC_COACH, is not hers)
      if (hers) { /* her own verdict stands */ }
      else if (f.outcome) { var w = SH.OUTW[f.outcome] || str(f.outcome); if (r.outcome !== w) kind = kind || (fl6("ML2_FCEV2") && r.outcome && f.reopened && f.reopened.verdict ? "rejudge" : "settle");   /* ml2-b8 (FCEV2): her disputed verdict changed to hers */ r.outcome = w; r.outcomeAt = str(f.outcomeAt); r.judgedBy = { kind: "chat", sess: str(s && s.id), mid: str((f.judgedBy || {}).mid), quote: str((f.judgedBy || {}).quote) }; r.ml2.outcome = true; }
      else if (r.ml2.outcome) { delete r.outcome; delete r.outcomeAt; delete r.judgedBy; r.ml2.outcome = false; kind = kind || "reopen"; }   // only a verdict the store wrote is reopened
      else if (r.ml2.coach && f.reopened) { delete r.outcome; delete r.outcomeAt; delete r.judgedBy; r.ml2.coach = false; kind = kind || "reopen"; }   // ml2-b6: a coach-set verdict the store reopened (FCEV)
      if (f.reopened) r.reopened = copy(f.reopened); if (f.outcomeHist) r.outcomeHist = copy(f.outcomeHist);
      /* ml2-b9 (ML2_FCEV3, ruling_b8 nB1): her objection held against the outcome on record — the row shows it as disputed (the 🎯 page; her
         own «change the verdict» there decides); the news line once per new objection */
      if (fl6("ML2_FCEV3")) { if (f.disputed && !hers) { if (J(r.disputed || null) !== J(f.disputed)) kind = kind || "dispute"; r.disputed = copy(f.disputed); } else if (!f.disputed && r.disputed && !hers) delete r.disputed; }
      if (old && !kind && (old.p !== r.p || old.due !== r.due)) kind = "update";
      if (J(r) !== J(old)) { S.put(r); if (kind) out.push({ kind: kind, rec: copy(r) }); }
    });
    return out;
  };
  /* the 🎯 page reads the store: every session's store in memory is written through first (a reload re-seeds the store from these records) */
  SH.syncFC = function () { if (!SH.fcOn()) return 0; var n = 0, S = A && A.S;
    Object.keys(SH.S).forEach(function (sid) { var b = SH.S[sid]; if (!b || !b.state) return; var s = S && S.get ? S.get(sid) : null; n += SH.applyFC(s || { id: sid, msgs: [] }, b).length; });
    return n; };
  /* her forecast words the store HOLDS (an uncertain forecast, FCOMIT / FCKEEP): shown on the 🎯 page as «held, not booked» */
  SH.heldFC = function () { if (!SH.fcOn()) return []; var L = [];
    Object.keys(SH.S).forEach(function (sid) { var b = SH.S[sid]; ((b && b.state && b.state.held) || []).forEach(function (h) { if (h && h.field === "fcast" && !h.resolved) L.push({ sid: sid, id: h.id, span: str(h.span), msg: str(h.src_msg), at: str(h.at) }); }); });
    return L; };
  /* the store's FC question of this turn and the 🎯 news of what it wrote ⇒ the page's lines in her chat (a41 PR.fcNews holds the words) */
  SH.fcLines = function (s, wrote, ask, held, heldV) {
    var PR = A && A.PR; if (!SH.fcOn() || !s || !PR || typeof PR.fcNews !== "function") return 0; var n = 0;
    (wrote || []).forEach(function (w) { if (PR.fcNews(s, w.kind, w.rec)) n++; });
    (held || []).forEach(function (h) { if (fl6("ML2_FCREAD2") && ask && str(ask.field) === "fcast" && str((ask.vars || {}).span) === str(h.span)) return;   // ml2-b6: the question about the same words says it
      if (PR.fcNews(s, "held", h)) n++; });
    /* ml2-b10 (EV49 ML2_FCHELDV): a verdict she stated that the page holds with no card ⇒ ONE plain line: held, and why */
    (heldV || []).forEach(function (h) { if (fl6("ML2_FCHELDV") && PR.fcNews(s, "heldv", h)) n++; });
    if (ask && /^fcast/.test(str(ask.field)) && PR.fcNews(s, "ask", { kind: ask.kind, field: ask.field, span: str((ask.vars || {}).span), options: (ask.vars || {}).options || [], id: ask.id })) n++;
    return n;
  };
  /* a26 AS.afterTurnHooks: after all of this turn's actions ran */
  SH.afterTurn = function (s, o) {
    if (!SH.on() || !s || !X() || !EV()) return;
    var bx, um, old, ctx, turn, at, mid, chainBefore;
    try {
      bx = box(s.id); um = lastHer(s); if (!um) return;
      openSeed(s, bx);
      chainBefore = bx.before; old = oldTurn(s, bx, um); bx.before = null;
      turn = ++bx.turn; at = str(um.at || nowAt()); mid = msgId(um);
      if (!bx.state) fold(bx);
      if (!bx.q51 && Q5()) bx.q51 = Q5().empty();
      ctx = SH.context(s, um, o && o.reply, bx);
    } catch (e) { if (typeof console !== "undefined") console.error(e); return; }
    var tr = SH.transportFor(ctx), run = "t" + turn, chain = { turn: turn, mid: mid, at: at, before: chainBefore, um: um, d: null, n: 0 };
    bx.chain = chain;
    var job = function () {
      var before = SH.ml2Facts(bx.state, bx.trail, bx.log), t0 = Date.now();
      return X().call(ctx, { transport: tr.fn }).then(function (r) {
        var rec = { sid: s.id, turn: turn, msg_id: mid, at: at, transport: tr.name, ok: !!r.ok, tries: (r.tries || []).length };
        var R = { v: SH.REC_V, sid: s.id, turn: turn, msg_id: mid, at: at, model: str(tr.model || tr.name), by: str(tr.by || ""), xv: str((X().schema && A.ML2_SCHEMA && A.ML2_SCHEMA.v) || ""), ctx: ctx,
          tries: copy(r.tries || []), ok: !!r.ok, out: r.ok ? copy(r.out) : null, events: [], dropped: [], asks: [], skipped: [], ask: null, bound: [], unbound: [], ms: Date.now() - t0, usage: null };
        if (!r.ok) {
          bx.failed.push({ kind: "ExtractFailed", msg_id: mid, turn: turn, at: at, reason: str(r.error).slice(0, 300) }); if (bx.failed.length > SH.LIMIT.failed) bx.failed.shift();
          if (bx.unread.indexOf(mid) < 0) bx.unread.push(mid); if (bx.unread.length > 8) bx.unread.shift();
          rec.failed = str(r.error).slice(0, 300); rec.old = counts(old.facts); rec.ml2 = null; pushTurn(rec);
          pushEntry({ sid: s.id, turn: turn, msg_id: mid, at: at, family: "*", key: "ExtractFailed", kind: "extract_failed", old: rec.old, ml2: null, prov: { old: null, ml2: { reason: rec.failed, transport: tr.name } }, "class": "unclassified" });
          R.failed = { kind: "ExtractFailed", msg_id: mid, reason: str(r.error).slice(0, 300) }; record(R);
          return;
        }
        seed(bx, at);
        var st1 = SH.step(bx, ctx, r.out, { at: at, run: run, mid: mid }), x = st1.x, fr = st1.fr, qt = st1.qt, asked = st1.asked, QQ = Q5();
        if (SH.fcOn()) { try { var wr = SH.applyFC(s, bx), hd = x.events.filter(function (e) { return e.kind === "Hold" && str((e.payload || {}).field) === "fcast"; }).map(function (e) { return { span: e.span, msg: e.src_msg }; });
          if (SH.fcLines(s, wr, asked[0], hd, x.heldV) && A.S && A.S.put) { A.S.put(s); if (A.ASSIST && A.ASSIST.paint) A.ASSIST.paint(); } } catch (eFC) { if (typeof console !== "undefined") console.error(eFC); } }
        if (bx.log.length > SH.LIMIT.log) rec.logFull = true;
        var after = SH.ml2Facts(fr.state, fr.trail, bx.log), d = delta(before, after), tf = turnFacts(x.events, asked, bx.seeded, qt ? qt.bound : []);
        d.STORY = tf.STORY; d.STAGE = tf.STAGE; d.LOOP = tf.LOOP; chain.d = d;
        var diffs = compareAndLog(bx, s, turn, mid, at, old.facts, d);
        rec.events = x.events.length; rec.dropped = x.dropped.length; rec.skipped = x.skipped.length; rec.asks = x.asks.length; rec.asked = asked.length;
        rec.old = counts(old.facts); rec.ml2 = counts(d); rec.agree = SH.agree(old.facts, d); rec.diff = {}; SH.FAMILIES.forEach(function (f) { rec.diff[f] = diffs.filter(function (e) { return e.family === f; }).length; });
        rec.drops = x.dropped.slice(0, 6).map(function (q) { return q.field + ": " + str(q.reason).slice(0, 120); });
        pushTurn(rec);
        R.events = copy(x.events); R.dropped = copy(x.dropped); R.asks = copy(x.asks); R.skipped = copy(x.skipped);
        if (qt) { R.ask = copy(qt.ask); R.bound = copy(qt.bound); R.unbound = copy(qt.unbound); }
        record(R);
      });
    };
    bx.q = (bx.q || Promise.resolve()).then(job).catch(function (e) { if (typeof console !== "undefined") console.error(e); });
  };
  /* S5 (ruling Q3): an automatic system (SYSMSG) follow-up turn of the coach (a26 AS.afterSysTurnHooks). Her message was read once; the old
     engine may still write in the follow-up (the coach's reply runs actions). The whole chain — her message and every follow-up so far —
     is compared again with the same ML2 delta; the turn's earlier entries are marked superseded (sup = the follow-up number), not erased. */
  SH.afterSysTurn = function (s, o, acts, msg) {
    if (!SH.on() || !s || !EV()) return;
    var bx, ch, old;
    try { bx = SH.S[s.id]; ch = bx && bx.chain; if (!ch || !ch.um || lastHer(s) !== ch.um) return;
      old = oldTurn(s, { before: ch.before }, ch.um); ch.n++; } catch (e) { if (typeof console !== "undefined") console.error(e); return; }
    var n = ch.n, sysT = str(msg).slice(0, 160);
    bx.q = (bx.q || Promise.resolve()).then(function () {
      var rec = { sid: s.id, turn: ch.turn, msg_id: ch.mid, at: ch.at, followup: n, sys: sysT, old: counts(old.facts) };
      if (!ch.d) { rec.ml2 = null; rec.note = "the extraction of this turn failed: nothing to compare"; pushTurn(rec); return; }
      DIFF.entries.forEach(function (e) { if (e.sid === s.id && e.turn === ch.turn && e.family !== "*" && !e.sup) e.sup = n; });
      var diffs = compareAndLog(bx, s, ch.turn, ch.mid, ch.at, old.facts, ch.d, { followup: n });
      rec.ml2 = counts(ch.d); rec.agree = SH.agree(old.facts, ch.d); rec.diff = {}; SH.FAMILIES.forEach(function (f) { rec.diff[f] = diffs.filter(function (e) { return e.family === f; }).length; });
      pushTurn(rec);
    }).catch(function (e) { if (typeof console !== "undefined") console.error(e); });
  };
  /* every pending shadow job is done (tests and harnesses wait on this; the page never does) */
  SH.idle = function () { return Promise.all(Object.keys(SH.S).map(function (k) { return SH.S[k].q || Promise.resolve(); })).then(function () { return true; }); };

  /* ---------- export / import (the harness keeps the shadow across page reloads; nothing is persisted by the page) ---------- */
  SH.exportDiff = function () { return copy({ v: DIFF.v, cover: DIFF.cover, entries: DIFF.entries, turns: DIFF.turns, dropped: DIFF.dropped, droppedTurns: DIFF.droppedTurns, seq: DIFF.seq, limit: SH.LIMIT }); };
  SH.export = function () {
    var ss = {}; Object.keys(SH.S).forEach(function (k) { var b = SH.S[k]; ss[k] = { log: b.log, turn: b.turn, failed: b.failed, unread: b.unread, seeded: b.seeded, opened: !!b.opened, q51: b.q51, lastAsk: b.lastAsk }; });
    return copy({ v: SH.V, sessions: ss, diff: SH.exportDiff(), recUsed: recUsed });
  };
  SH.import = function (x) {
    if (!x || x.v !== SH.V) return false;
    Object.keys(x.sessions || {}).forEach(function (k) { var b = box(k), y = x.sessions[k]; b.log = copy(y.log || []); b.turn = +y.turn || 0; b.failed = copy(y.failed || []); b.unread = copy(y.unread || []); b.seeded = copy(y.seeded || {}); b.opened = !!y.opened; b.q51 = copy(y.q51 || null); b.lastAsk = copy(y.lastAsk || null); b.state = null; if (EV()) fold(b); });
    var d = x.diff || {}; DIFF.entries = copy(d.entries || []); DIFF.turns = copy(d.turns || []); DIFF.dropped = +d.dropped || 0; DIFF.droppedTurns = +d.droppedTurns || 0; DIFF.seq = +d.seq || 0;
    recUsed = copy(x.recUsed || {}); return true;
  };
  SH.reset = function () { SH.S = {}; DIFF.entries = []; DIFF.turns = []; DIFF.dropped = 0; DIFF.droppedTurns = 0; DIFF.seq = 0; recUsed = {}; };

  /* ---------- wiring: three hooks a26 calls; all return at once with the flag off ---------- */
  var AS = A && A.ASSIST;
  if (AS) {
    AS.promptHooks = AS.promptHooks || []; AS.promptHooks.push(function (s, msg) { SH.beforeTurn(s, msg); });
    AS.afterTurnHooks = AS.afterTurnHooks || []; AS.afterTurnHooks.push(function (s, o) { SH.afterTurn(s, o); });
    AS.afterSysTurnHooks = AS.afterSysTurnHooks || []; AS.afterSysTurnHooks.push(function (s, o, acts, msg) { SH.afterSysTurn(s, o, acts, msg); });
  }
  if (A) A.SH52 = SH;
  if (typeof module === "object" && module && module.exports) module.exports = SH;
})(typeof APP !== "undefined" ? APP : null);
