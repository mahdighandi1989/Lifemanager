/* ===== ML2 ask queue: the page's closed questions to her (step S4 of docs/decisions/2026-12-23-ml2-design.md §3.4) — a51_ask.js =====
   What it is: pure functions (no DOM, no storage, no clock) attached as APP.Q51. A queue state goes in, a new queue state comes out; the
   input is never changed. It replaces A.ARB's word matching (a47) for the ML2 path:
     - at most ONE question per turn (a turn = her message id); the other candidates wait, they are never dropped;
     - priority = an irreversible effect first, then age (the turn it was born), then arrival order;
     - every question has a question_id; her answer comes back ONLY as an extractor answers[] item {question_id, value} — this module
       takes no text at all, so no word of hers can ever be read as an answer;
     - one reply answers at most one question (ask32): when a reply names two, only the one asked last binds, the other stays parked;
     - a question she did not answer in the next turn is PARKED (never read as «no»); it stays answerable by its id; unpark() puts it
       back in line; close() withdraws it with a reason (kept, never erased);
     - an uncertain[] on a reversible field never becomes a question (the S0 quiet-hold rule, APP.EV49.asks): only the asking fields
       (EV49.ASK_FIELDS) and a forecast with two readings of her number (kind fcast_p) do;
     - the text of a question comes from a renderer table the caller passes in (render, context), so this file holds no Persian.
   Producers: fromEv() turns EV49's own asks (fromExtract asks + the fold's refusals of this turn) into candidates; fromArb() is the adapter
   that maps the current a47 ARB providers to producer descriptions (ARB_MAP: the same kind and the same closed options; behind
   APP.Q31.ML2, default off — off ⇒ nothing is produced and the ARB is never read). Six providers disappear under ML2: their question only
   existed because the page was guessing what her words meant (ARB_MAP[kind].why).
   Nothing calls this module yet; the page behaves exactly as before. tests/test_ml2_ask.js is its contract. */
(function (A) {
  "use strict";
  var Q = {};

  Q.KINDS = ["round", "prior", "fit", "date", "settle", "diag", "recheck", "corr", "rejudge", "goal", "done", "fcast_p", "which"];
  Q.VALUES = ["yes", "no", "value", "skip"];
  /* the closed options of each kind (a subset of answers[].value); the ARB kinds keep the answers their consumers read today */
  var OPTIONS = {
    round: ["yes", "no", "value", "skip"], prior: ["yes", "no", "skip"], fit: ["yes", "no", "value", "skip"], date: ["yes", "no", "value", "skip"],
    settle: ["yes", "no", "skip"], diag: ["value", "skip"], recheck: ["yes", "no", "skip"], corr: ["yes", "no", "value", "skip"],
    rejudge: ["yes", "no", "skip"], goal: ["yes", "no", "skip"], done: ["yes", "no", "skip"], fcast_p: ["value", "skip"], which: ["value", "skip"] };
  var LIVE = ["wait", "open", "parked"];

  /* The a47 providers (A.ARB.provide) ⇒ ML2 question producers. survives: the question stays a page question under ML2, with the same kind
     and the same closed options; otherwise it disappears (the extractor states the meaning by id, the verifier checks it, and only a failed
     check, an uncertain[] on an asking field or a second-opinion disagreement asks). src = the provider; born = where the question is made. */
  Q.ARB_MAP = {
    round: { survives: true, as: "round", field: "calc", options: OPTIONS.round, src: "a47_answer.js:79", born: "a46_arith.js:1677",
      why: "narrowed by ruling R1: a correct rounding at her last written digit is accepted with no question; a wrong line asks once only when it feeds a result or a verdict (EV49). The m2 «which reading» and the «did you compute it this way» forms disappear: the extractor states expr and the reading, the verifier checks membership" },
    prior: { survives: false, as: "", field: "steps", options: OPTIONS.prior, src: "a47_answer.js:88", born: "a45_story.js:1062",
      why: "the page read her earlier work into steps by its own patterns and asked whether its verdicts were right; under ML2 the steps come by step_id from the extractor and a verdict on her arithmetic is the verifier's computation, so there is nothing of the page's reading left to confirm" },
    fit: { survives: true, as: "fit", field: "sys", options: OPTIONS.fit, src: "a47_answer.js:98", born: "a44_route.js:1317",
      why: "a tool built for her sheet has arrived and only she can say whether it serves her step (several candidates: she names one); her answer closes the step's wait and the sheet, which the routine reads — the question is about the world, not about the meaning of her words" },
    date: { survives: true, as: "date", field: "deadlines", options: OPTIONS.date, src: "a47_answer.js:108", born: "a41_practice.js:4599",
      why: "narrowed: a day inside the closed calendar grammar is computed by the page (V50.whenCheck) and needs no confirmation; only a when.span outside the grammar gets ONE closed question after the DATE switch (STATE ruling Q1)" },
    settle: { survives: false, as: "", field: "fcast_verdict", options: OPTIONS.settle, src: "a47_answer.js:116", born: "a41_practice.js:2793",
      why: "the page guessed which forecast her report settles (a tie) or whether her number counts as the forecast's outcome; under ML2 fcast_verdict names fc_id, a tie is uncertain[fcast_verdict] ⇒ which, and settling is irreversible ⇒ second opinion" },
    diag: { survives: true, as: "diag", field: "prereq", options: OPTIONS.diag, src: "a47_answer.js:128", born: "a44_route.js:542",
      why: "a diagnostic question about a prerequisite concept: a real question about her knowledge, asked by the coach; the queue keeps its id so her answer binds by answers[] (value / skip), not by the concept's words" },
    recheck: { survives: false, as: "", field: "retract", options: OPTIONS.recheck, src: "a47_answer.js:141", born: "a27_tour.js:5680",
      why: "after a correction the page asked whether to recheck with the corrected value because it found the dependents by matching digits; under ML2 what depends on a corrected value is reachability over derive.inputs (EV49.staleIds), marked without asking. (EV49's own kind «recheck» is a different question: a failed check on an irreversible item)" },
    corr: { survives: true, as: "corr", field: "retract", options: OPTIONS.corr, src: "a47_answer.js:148", born: "a27_tour.js:5084",
      why: "narrowed: the pattern-triggered «fix ⟨old⟩ to ⟨new⟩?» disappears (the extractor reports retract with spans and the target id); a fix the store cannot apply (incommensurable units, a value that does not follow from the inputs, two units in one fix) still asks once (EV49 fold refusal)" },
    rejudge: { survives: false, as: "", field: "fcast_verdict", options: OPTIONS.rejudge, src: "a47_answer.js:167", born: "a41_practice.js:3108",
      why: "the page suspected by its patterns that she contradicted a recorded verdict and asked to flip it; under ML2 a re-judgement is her retract on the forecast by id, irreversible ⇒ second opinion, a disagreement asks" },
    goal: { survives: false, as: "", field: "goal_update", options: OPTIONS.goal, src: "a47_answer.js:175", born: "a27_tour.js:3617",
      why: "the page read a goal change from her words and asked to confirm it; under ML2 goal_update is the extractor's statement, verified (every number from her span or the open goal), irreversible ⇒ second opinion; a failed check asks (EV49 recheck)" },
    done: { survives: false, as: "", field: "plan_done", options: OPTIONS.done, src: "a47_answer.js:182", born: "a41_practice.js:4208",
      why: "the page matched her words to a recorded plan and asked whether it was that one and done; under ML2 plan_done names plan_id, two fitting plans are uncertain[plan_done] ⇒ which" } };

  /* ---------- helpers ---------- */
  var str = function (x) { return x == null ? "" : String(x); };
  var copy = function (x) { return x == null ? x : JSON.parse(JSON.stringify(x)); };
  var has = function (L, x) { return L.indexOf(x) >= 0; };
  function EV() {
    if (A && A.EV49) return A.EV49;
    if (typeof require === "function") { try { return require("./a49_events.js"); } catch (e) { /* not under node */ } }
    return null;
  }
  function irrevFields() { var E = EV(); return E && E.IRREVERSIBLE ? E.IRREVERSIBLE : ["retract", "plan_done", "deadline_done", "fcast_verdict", "goal_update", "answers"]; }
  function asksField(field, options, page8) {
    var E = EV(); if (E && E.asks) return E.asks(page8 ? { field: field, options: options || [], page8: true } : { field: field, options: options || [] });   // ml2-b8: page8 = the page's own FCUPD card
    var AF = irrevFields().concat(["problem_ref", "calc"]); return has(AF, field) || (field === "fcast" && (options || []).length >= 2);
  }

  /* ---------- the queue ---------- */
  Q.empty = function () { return { v: "q51.1", n: 0, seq: 0, askSeq: 0, qs: [], turns: {} }; };
  function turnOf(s, t) { t = str(t); if (!Object.prototype.hasOwnProperty.call(s.turns, t)) { s.n++; s.turns[t] = { n: s.n, asked: "" }; } return s.turns[t]; }
  function find(s, id) { for (var i = 0; i < s.qs.length; i++) if (s.qs[i].id === id) return s.qs[i]; return null; }
  function lastAsk(q) { return q.asked.length ? q.asked[q.asked.length - 1].k : -1; }

  /* candidate(o) ⇒ a normalized producer description, or null. o = {kind, field, key, effect, vars, src}. The options and the
     irreversibility follow from the kind and the field alone (a producer cannot widen them). */
  function judge(o) {
    if (!o || typeof o !== "object") return { c: null, reason: "not a candidate" };
    var kind = str(o.kind), field = str(o.field), vars = copy(o.vars || {});
    if (!has(Q.KINDS, kind)) return { c: null, reason: "unknown kind " + kind };
    if (!str(o.key)) return { c: null, reason: "no key (the producer's identity)" };
    if (kind === "which") {
      if (!asksField(field, vars.options, vars.page8 === true)) return { c: null, reason: "quiet hold: an uncertain " + field + " asks nothing (the coach may ask)" };
      if (field === "fcast") kind = "fcast_p";
    }
    return { c: { kind: kind, field: field, key: str(o.key), options: OPTIONS[kind].slice(), irreversible: has(irrevFields(), field), effect: copy(o.effect || null), vars: vars, src: str(o.src) }, reason: "" };
  }
  Q.candidate = function (o) { return judge(o).c; };
  /* ml2-b3 (ruling Q1): a kind's closed options, for the verifier (EV49 reads whether a kind admits a value) */
  Q.optionsOf = function (kind) { return Object.prototype.hasOwnProperty.call(OPTIONS, str(kind)) ? OPTIONS[str(kind)].slice() : null; };
  Q.priority = function (a, b) { return (b.irreversible ? 1 : 0) - (a.irreversible ? 1 : 0) || a.born - b.born || a.seq - b.seq; };

  /* add(state, cands, turn) ⇒ {state, added: [ids], refused: [{key, reason}]} — the same key is queued once, ever */
  Q.add = function (st, cands, turn) {
    var s = copy(st), t = turnOf(s, turn), added = [], refused = [];
    (cands || []).forEach(function (o) {
      var j = judge(o); if (!j.c) { refused.push({ key: str(o && o.key), reason: j.reason }); return; }
      var old = null; s.qs.forEach(function (q) { if (q.key === j.c.key) old = q; });
      if (old) { refused.push({ key: j.c.key, reason: has(LIVE, old.status) ? "already queued as " + old.id : "already " + old.status + " as " + old.id }); return; }
      s.seq++;
      var q = Object.assign(j.c, { id: "q_" + j.c.kind + "_" + s.seq, seq: s.seq, born: t.n, bornTurn: str(turn), status: "wait", asked: [], parked: [], answer: null, why: "" });
      s.qs.push(q); added.push(q.id);
    });
    return { state: s, added: added, refused: refused };
  };

  /* pick(state, turn) ⇒ {state, ask} — at most one question per turn: the first waiting one by priority */
  Q.pick = function (st, turn) {
    var s = copy(st), t = turnOf(s, turn);
    if (t.asked) return { state: s, ask: null };
    var W = s.qs.filter(function (q) { return q.status === "wait"; }).sort(Q.priority); if (!W.length) return { state: s, ask: null };
    var q = W[0]; s.askSeq++; q.status = "open"; q.asked.push({ turn: str(turn), n: t.n, k: s.askSeq }); t.asked = q.id;
    return { state: s, ask: copy(q) };
  };

  /* bind(state, answers, turn) ⇒ {state, bound, unbound} — ONLY answers[] {question_id, value, value_span, span}; at most one per reply */
  Q.bind = function (st, answers, turn) {
    var s = copy(st), bound = [], unbound = [], valid = [], seen = {};
    turnOf(s, turn);
    (answers || []).forEach(function (a) {
      var id = str(a && a.question_id), q = find(s, id), why = "";
      if (!q) why = "unknown question_id " + id;
      else if (!has(["open", "parked"], q.status)) why = "not open (" + q.status + ")";
      else if (q.asked.some(function (x) { return x.turn === str(turn); })) why = "asked in this same turn: the message it came from is not its answer";
      else if (!has(Q.VALUES, str(a.value)) || !has(q.options, str(a.value))) why = "value " + str(a.value) + " is outside the question's closed options";
      else if (seen[id]) why = "duplicate answer to the same question";
      if (why) { unbound.push({ answer: copy(a), reason: why }); return; }
      seen[id] = true; valid.push({ a: a, q: q });
    });
    var win = null; valid.forEach(function (v) { if (!win || lastAsk(v.q) > lastAsk(win.q)) win = v; });
    valid.forEach(function (v) {
      if (v !== win) { unbound.push({ answer: copy(v.a), reason: "one reply answers at most one question (ask32): " + win.q.id + " was asked last" }); return; }
      var q = v.q, a = v.a; q.status = "done"; q.answer = { value: str(a.value), value_span: str(a.value_span), span: str(a.span), turn: str(turn) };
      bound.push({ question_id: q.id, kind: q.kind, field: q.field, value: q.answer.value, value_span: q.answer.value_span, span: q.answer.span, effect: copy(q.effect) });
    });
    return { state: s, bound: bound, unbound: unbound };
  };

  /* park(state, turn) ⇒ {state, parked: [ids]} — an open question from an earlier turn that this turn did not answer */
  Q.park = function (st, turn) {
    var s = copy(st), parked = []; turnOf(s, turn);
    s.qs.forEach(function (q) { if (q.status === "open" && !q.asked.some(function (x) { return x.turn === str(turn); })) { q.status = "parked"; q.parked.push(str(turn)); parked.push(q.id); } });
    return { state: s, parked: parked };
  };

  /* turn(state, {turn, answers, cands}) ⇒ bind her answers, park the ignored, add this turn's candidates, ask at most one */
  Q.turn = function (st, o) {
    o = o || {}; var t = str(o.turn);
    var b = Q.bind(st, o.answers || [], t), p = Q.park(b.state, t), a = Q.add(p.state, o.cands || [], t), k = Q.pick(a.state, t);
    return { state: k.state, ask: k.ask, bound: b.bound, unbound: b.unbound, parked: p.parked, added: a.added, refused: a.refused };
  };

  Q.unpark = function (st, id) { var s = copy(st), q = find(s, str(id)); if (q && q.status === "parked") q.status = "wait"; return s; };
  Q.close = function (st, id, why) { var s = copy(st), q = find(s, str(id)); if (q && has(LIVE, q.status)) { q.status = "withdrawn"; q.why = str(why); } return s; };
  Q.open = function (st) {
    return ((st && st.qs) || []).filter(function (q) { return q.status === "open" || q.status === "parked"; })
      .map(function (q) { return { id: q.id, kind: q.kind, field: q.field, options: q.options.slice(), vars: copy(q.vars), status: q.status }; });
  };
  /* the answerable questions for the extractor's context.questions {id, kind, text, options} */
  Q.context = function (st, table) { return Q.open(st).map(function (q) { return { id: q.id, kind: q.kind, text: Q.render(q, table), options: q.options, status: q.status }; }); };
  /* render(q, table): table[kind] = a function(q) or a template with {name} filled from q.vars; nothing found ⇒ "" (never invented) */
  Q.render = function (q, table) {
    var e = q && table ? table[q.kind] : null, v = (q && q.vars) || {};
    if (typeof e === "function") { try { return str(e(copy(q))); } catch (er) { return ""; } }
    if (typeof e !== "string") return "";
    return e.replace(/\{([a-z_]+)\}/g, function (m, k) { var x = v[k]; return x == null ? "" : Array.isArray(x) ? x.map(str).join(" · ") : str(x); });
  };
  Q.stats = function (st) {
    var o = { wait: 0, open: 0, parked: 0, done: 0, withdrawn: 0, asked: 0 };
    ((st && st.qs) || []).forEach(function (q) { o[q.status] = (o[q.status] || 0) + 1; o.asked += q.asked.length; });
    return o;
  };

  /* ---------- producers ---------- */
  /* fromEv(x, state, meta): EV49.fromExtract's asks (which / recheck / round) and the fold's refusals of THIS turn (corr) ⇒ candidates */
  Q.fromEv = function (x, st, meta) {
    var out = [], evs = {}; ((x && x.events) || []).forEach(function (e) { evs[e.id] = true; });
    ((x && x.asks) || []).forEach(function (a) {
      var kind = a.kind === "which" && a.field === "fcast" ? "fcast_p" : str(a.kind);
      out.push({ kind: kind, field: str(a.field), key: [str(a.src_msg), kind, str(a.field), str(a.i)].join("|"), src: "ev49",
        vars: Object.assign({ span: str(a.span), options: (a.options || []).slice(), why: str(a.why) }, a.page8 === true ? { page8: true } : {}, a.fc_id ? { fc_id: str(a.fc_id) } : {}), effect: Object.assign({ field: str(a.field), i: str(a.i), src_msg: str(a.src_msg), why: str(a.why) }, a.fc_id ? { fc_id: str(a.fc_id) } : {}) });   // ml2-b10 (EV49 ML2_A13D): a hit / miss card carries the forecast it is about
    });
    ((st && st.asks) || []).forEach(function (a) {
      if (!evs[a.ev]) return;   // an older refusal is already in the queue from its own turn
      /* ml2-b5 (EV49 ML2_FCEV): a verdict the fold reopened asks ONE closed hit / miss question about that forecast (kind which, its own field) */
      if (a.kind === "which") { out.push({ kind: "which", field: str(a.field), key: [str(a.src_msg), "which", str(a.field), str(a.ev), str(a.target)].join("|"), src: "ev49.fold",
        vars: { span: str(a.span), options: (a.options || []).slice(), target: str(a.target), why: str(a.why) }, effect: { field: str(a.field), ev: str(a.ev), target: str(a.target), src_msg: str(a.src_msg), why: str(a.why) } }); return; }
      out.push({ kind: "corr", field: "retract", key: [str(a.src_msg), "corr", str(a.ev)].join("|"), src: "ev49.fold",
        vars: { span: str(a.span), target: str(a.target), why: str(a.why) }, effect: { field: "retract", ev: str(a.ev), target: str(a.target), src_msg: str(a.src_msg), why: str(a.why) } });
    });
    return out;
  };
  Q.on = function (app) { app = app || A; return !!(app && app.Q31 && app.Q31.ML2); };
  /* fromArb(app, s, msg) ⇒ {cands, gone}: the pending a47 questions as producer descriptions (surviving kinds only); behind APP.Q31.ML2 */
  Q.fromArb = function (app, s, msg) {
    app = app || A; var cands = [], gone = [];
    if (!Q.on(app) || !app.ARB || typeof app.ARB.pending !== "function") return { cands: cands, gone: gone };
    var P = []; try { P = app.ARB.pending(s, msg) || []; } catch (e) { return { cands: [], gone: [] }; }
    P.forEach(function (q) {
      var m = q && Q.ARB_MAP[q.kind]; if (!m) return;
      if (!m.survives) { gone.push({ kind: str(q.kind), id: str(q.id) }); return; }
      cands.push({ kind: m.as, field: m.field, key: "arb:" + q.kind + ":" + str(q.id), src: "arb", vars: { text: str(q.text), last: !!q.last }, effect: { arb: str(q.kind), id: str(q.id) } });
    });
    cands.forEach(function (c) { c.options = OPTIONS[c.kind].slice(); });
    return { cands: cands, gone: gone };
  };

  if (A) A.Q51 = Q;
  if (typeof module === "object" && module && module.exports) module.exports = Q;
})(typeof APP !== "undefined" ? APP : null);
