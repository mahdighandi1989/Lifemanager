/* ===== ML2 extractor (step S0 of docs/decisions/2026-12-23-ml2-design.md §3.1, §9 row S0) — a48_extract.js =====
   What it is: the skeleton of the second, small model call that reads the meaning of HER latest message into the strict extractor schema
   (contract ml2.x6 since ml2-b2, ml2.x5 since ml2-gaps, ml2.x4 since S6, ml2.x3 since S4, tests/ml2_eval/schema.json; build.py inlines it as APP.ML2_SCHEMA = {v, json, gemini}). Behind APP.Q31.ML2, default OFF:
   with the flag off nothing here runs — the module only defines functions, X.run() returns null without calling anything, and no caller
   exists yet (shadow mode is S3). So the page behaves exactly as before.
     - context(input)   pure: the extractor's context (today, her message and two previous ones, the coach reply, the open records with ids)
     - prompt(ctx, o)   pure: a compact system part (field list with one-line definitions from the schema, the rules, the open ids) + the
                        context as JSON in the user part; optional labelled examples (o.examples) are the S5 harness's business
     - validate(out)    pure: the output against the inlined JSON schema (types, required, enums, no extra keys, the contract version)
     - parse(raw, ctx)  pure: model text ⇒ {ok, out, error}; a fenced or prefixed JSON object is accepted, anything else is malformed
     - call(ctx, o)     the model call with ONE retry on malformed output (the parse error appended); a second failure ⇒ {ok:false} and an
                        ExtractFailed record for the caller — nothing is booked, nothing is guessed (design §6)
     - extract(ctx, o)  call + APP.EV49.fromExtract (which runs every APP.V50 check) ⇒ {events, dropped, asks, skipped}; nothing is applied
     - run(input, o)    the entry for S3: null when the flag is off
   The transport is injectable (o.transport(system, user, req) ⇒ Promise<text>); the default one uses the configured product model with
   responseMimeType + responseSchema (Gemini), a single forced tool (Anthropic) or passes the schema to the host (A.HOST.ai). a1_base.js
   (A.callAI) is not changed. This file holds no Persian text (the prompt is in English; her words are copied verbatim by the model). */
(function (A) {
  "use strict";
  var X = {};
  var str = function (x) { return x == null ? "" : String(x); };
  var own = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
  var copy = function (x) { return x == null ? x : JSON.parse(JSON.stringify(x)); };
  X.LIMIT = { problems: 8, plans: 8, deadlines: 8, fcasts: 8, guesses: 6, data: 24, calcs: 16, corrections: 8, steps: 12, prereqs: 8, sheets: 6, questions: 4, held: 4 };
  /* held (contract ml2.x5, ml2-gaps ruling 2): her quiet holds kept with their own words — {id, field, span, options, msg_id} */
  X.OPEN_KEYS = ["problems", "plans", "deadlines", "fcasts", "guesses", "data", "calcs", "corrections", "steps", "prereqs", "sheets", "questions", "held"];

  function schema() {
    var S = (A && A.ML2_SCHEMA) || X.SCHEMA;   // X.SCHEMA: set by a caller outside the page (node tests load the generated chunk instead)
    if (!S || !S.json || !S.gemini) throw new Error("a48: the extractor schema (APP.ML2_SCHEMA, emitted by build.py) is missing");
    return S;
  }
  X.schema = schema;
  X.on = function () { return !!(A && A.Q31 && A.Q31.ML2); };

  /* ---------- the context (design §3.1): typed, with ids; the last N of each open list ---------- */
  function flag8(n) { var F = (A && A.EV49 && A.EV49.FLAGS) || {}, Q = (A && A.Q31) || {}; return Q[n] === true || F[n] === true; }
  X.context = function (input) {
    input = input || {};
    var today = input.today || {}, msg = input.msg || {}, open = input.open || {}, o = {};
    X.OPEN_KEYS.forEach(function (k) { var L = Array.isArray(open[k]) ? open[k] : []; o[k] = copy(L.slice(Math.max(0, L.length - (X.LIMIT[k] || 8)))); });
    if (open.goal != null && open.goal !== "") o.goal = copy(open.goal);
    if (open.last_question) o.last_question = copy(open.last_question);
    /* ml2-b8 (ML2_FCEV2, default off): the forecasts already settled, so a verdict she disputes can be named by its id (run-4 tD2 t13) */
    if (flag8("ML2_FCEV2") && Array.isArray(open.fcasts_settled) && open.fcasts_settled.length) o.fcasts_settled = copy(open.fcasts_settled.slice(-6));
    var ctx = { today: { iso: str(today.iso), jalali: str(today.jalali), weekday: str(today.weekday) }, msg: { id: str(msg.id), text: str(msg.text) },
      prev: (input.prev || []).slice(-2).map(function (p) { var q = { id: str(p.id), text: str(p.text) }; if (p.at) q.at = str(p.at); return q; }), reply: str(input.reply), open: o };
    if (msg.edit_of) ctx.msg.edit_of = str(msg.edit_of);   // ml2-b3 (A10 / A4): her message is an explicit edit of that message — only when the caller sets it (APP.Q31.ML2_A10 / ML2_A4, default off)
    if (input.unread && input.unread.length) ctx.unread = input.unread.map(str);   // message ids an earlier extraction failed to read (§6)
    return ctx;
  };

  /* ---------- the prompt: compact; the field list comes from the schema itself (one line per field) ---------- */
  function firstSentence(d) { d = str(d).replace(/\s+/g, " ").trim(); var i = d.search(/\. [A-Z(«]/); return i > 0 ? d.slice(0, i + 1) : d; }
  X.fieldLines = function () {
    var J = schema().json, out = [];
    Object.keys(J.properties).forEach(function (k) { if (k === "v" || k === "msg_id") return; out.push("- " + k + ": " + firstSentence(J.properties[k].description || (J.properties[k].items || {}).description || "")); });
    return out;
  };
  /* ml2-b1 (item 6, WORKLOG 213 decision 4): where the first real-model run over-produced (new_problems, others, parts.whole) and where it
     missed (parts.conditions, cause, results, uncertain, defer), one boundary line per field with GENERIC examples — invented English
     sentences, never an eval case (tests/test_ml2_extract.js checks none of them is, or contains, an eval message). Every line restates
     the schema's own definition at its boundary; none adds a rule the schema does not state. */
  X.GUIDE = [
    "- new_problems: only a problem she brings to work on (a question to answer, a claim to prove, a decision to make). NOT a narrowing of today's work on an open problem ('this afternoon I only want part (b)' is a plan), NOT a request for a text or a table (defer), NOT a step, a tried case or a result inside the problem being worked.",
    "- parts.whole: ONLY when she herself presents one line as the whole problem ('in one line, the whole question: ...'). A problem she simply states is new_problems.statement_span; parts.whole stays \"\".",
    "- parts.conditions: each constraint she states, one span each. 'three boxes, together they weigh 12 kg and none is over 5 kg' => conditions ['together they weigh 12 kg', 'none is over 5 kg']; 'a timetable where no two classes overlap and Friday stays free' => two conditions.",
    "- others: only a look-alike that a booking field could wrongly take: someone else's date / number / plan / forecast ('my cousin flies to Rome on Monday'), a hypothetical ('if I lived closer I would run every morning'), a quoted rule or saying, the wording of a problem nobody works on, a past story told as background. NOT a feeling, a joke, a greeting, a compliment, a side question or a fact about herself that no field would book: those leave others empty.",
    "- cause: kind=knot when she says she has the concept, the data or the method yet sees no way, or cannot see WHY a step holds ('I understand vectors, I just can't see which ones to add here'; 'every fact is on my desk and I still can't choose a school'); kind=skill when she knows the method and slipped ('I know long division, I simply dropped a digit'). The span is the whole clause that says it.",
    "- results: also a partial result, a special case she checked ('for 4 and 6 it holds'), or a relation she derived ('when the width doubles the area doubles too'). The span is her whole result clause, its verb included ('so y turns out 12'). Not a claim she has not checked (guess).",
    "- uncertain: a hedge as the answer to an open closed question ('kind of') => {field: answers, options: [yes, no]}; a confidence with no number ('I'm pretty confident the bank approves the loan') => {field: fcast, options: ['(no number: how sure, in percent?)']} and no fcast item; a value she gives two ways ('the hall was 8 or 9 metres, not sure') => {field: data, options: the readings}.",
    "- problem_ref of an item: the message's unless the item is about another listed problem.",
    "- answers: only to context.open.last_question (never a parked one); a yes to the coach's reply is no answer; a bare 'yes' to 'which day?' => uncertain.",
    "- fcast_verdict: approx_span = the forecast's sign of approximation ('about 50'); approximate, no tolerance, another outcome number ('53') => uncertain, no verdict.",
    "- plan_done: one plan only when her words tell it apart ('I made the call', two call plans => uncertain).",
    "- retract: taking back her FINAL answer is target.kind ans (msg_id of that answer), never said.",
    "- defer: a request of hers for something the coach should produce or keep (a letter, a comparison table, a study timetable, a reading list, a reminder for Sunday) that context.reply does not deliver; an empty reply does not deliver it. ask_span = the request itself."
  ];
  /* ml2-b5 (runners/ML2B5.md items 2 and 6): boundary lines added only behind their own flag (APP.Q31 / EV49.FLAGS, default off), so the
     prompt is unchanged with the flags off. FCSURE: a verdict is an outcome she STATES (ML2FC run s01 t11, tD2 t9, dB2 3b); FCOMIT: no stated
     confidence is left out, and a bounded forecast is the model's own hit / miss (s20 t2, s32 t1, oA1 t8 — the old line about an approximate
     forecast was read as «any other number ⇒ no verdict») */
  X.GUIDE_B5 = {
    ML2_FCSURE: [
      "- fcast_verdict: only an outcome she STATES. An outcome she asks about ('so it came true, didn't it?'), or hedges ('I think it failed', 'it seems not installed', 'no text yet, so probably not') => uncertain {field: fcast_verdict, options: [hit, miss]}, no verdict.",
      "- fcast_verdict of a forecast of several parts ('both papers by the end of the month'): before its due (context.fcasts[].due) a part done settles nothing and a bare 'yes it came true' is no verdict; after its due, her stated fact that a part is not done ('the second one goes next week', 'only that one chapter') is a miss — the verdict's span is that fact, and a question she adds ('so it came true, didn't it?') does not make it uncertain."
    ],
    ML2_FCOMIT: [
      "- fcast: every confidence she states in this message is an item — a new fcast, an fcast_update, or an uncertain[fcast] when it may be a share; two forecasts in one message => two items; never leave one out. Her own forecast with a percent is never others[] (not narration, not an aside).",
      "- a HELD forecast (context.held, field fcast) that this message completes with her confidence ('I mean 60 percent probability') => retract {mode: fix, target: {kind: fcast, id: the held id, msg_id, old_span: the held span}, fix_span: her confidence words}; no new fcast item for it.",
      "- fcast_verdict: a BOUNDED forecast ('at least 20 percent more', 'above 6.5', 'by Friday') is settled by you: an outcome inside the bound is a hit, outside a miss. Only an APPROXIMATE forecast ('about 50') with another number and no tolerance of hers is uncertain."
    ],
    /* ml2-b6 (runners/ML2B6.md items 3, 7, 8): the same boundary-line pattern, each behind its own flag */
    ML2_FCHELD: [
      "- retract of a HELD forecast: fix_value is her confidence only. When she says what the held percent means without giving her confidence ('I mean the share: 30 percent of sales … how sure? I don't know'), fix_value is \"\" and nothing completes the held forecast."
    ],
    ML2_FCONE: [
      "- fcast: ONE sentence with ONE confidence that names a count ('both tasks by Friday: get the deposit back, and get the loan pre-approval. 60 percent') is ONE forecast — its span is that whole sentence, the count with it; never one item per part."
    ],
    ML2_FCMISS: [
      "- fcast_verdict: when she reports outcomes, every open forecast (context.open.fcasts) whose result her message gives gets an item — a verdict, or uncertain {field: fcast_verdict, options: [hit, miss]} when the number is near an approximate forecast ('writing 6' against 'about 6.5'); never leave one out."
    ],
    /* ml2-b7 (runners/ML2B7.md items 3 and 5): the same boundary-line pattern, each behind its own flag */
    ML2_FCMISS2: [
      "- fcast_verdict: a number she reaches at the end of her working and reports as the result ('so n >= 543. 543 it is.') is an outcome of an open approximate forecast of that quantity ('the sample needed is about 500') even when no word of the forecast is repeated — uncertain {field: fcast_verdict, span: her result words, options: [hit, miss]}; never leave it out."
    ],
    ML2_FCBIND: [
      "- fcast_verdict: ONE verdict of hers that does not say which forecast ('my forecast came true') with several open forecasts it may be about => no fcast_verdict item; uncertain {field: fcast_verdict, span: her words, options: the fc ids it may be}. Only words that name the count ('both came true') or name the forecast settle it."
    ],
    /* ml2-b8 (runners/ML2B8.md items 1 and 2): the same boundary-line pattern, each behind its own flag */
    ML2_FCEV2: [
      "- a verdict she DISPUTES (context.open.fcasts_settled lists the forecasts already settled, each with the message msg_id its verdict was taken from and the quote): retract {mode: fix, target: {kind: said, msg_id: that message, old_span: the words of that message the verdict was taken from}, fix_span: her words, rests: [verdict]}, and when she says how it really came out ('no, it failed — two boxes never arrived') ALSO fcast_verdict {fc_id: that settled forecast's id, outcome: her outcome, span: her outcome words}. Only the forecast she names: another forecast settled from the same message that she does not dispute gets nothing. fix_value is a number field: \"\" here."
    ],
    ML2_FCUPD: [
      "- fcast_update: a bare new confidence ('70 percent.') said after a step of her working, while an open forecast she just re-rated is the one her work is on, is fcast_update of that forecast (its id), never a new fcast. A step, a derivation or a partial result of her working ('if k >= 5 then 2(k-2) > k, so I split it') is results / steps — never the claim of a fcast."
    ]
  };
  function guideB5() { var out = [], F = (A && A.EV49 && A.EV49.FLAGS) || {}, Q = (A && A.Q31) || {};
    Object.keys(X.GUIDE_B5).forEach(function (k) { if (Q[k] === true || F[k] === true) out = out.concat(X.GUIDE_B5[k]); }); return out; }
  X.idLines = function (ctx) {
    var o = (ctx && ctx.open) || {}, out = [];
    X.OPEN_KEYS.forEach(function (k) { var ids = (o[k] || []).map(function (x) { return str(x.id != null ? x.id : x.n); }).filter(Boolean); if (ids.length) out.push(k + ": " + ids.join(", ")); });
    if (Array.isArray(o.fcasts_settled) && o.fcasts_settled.length) out.push("fcasts_settled (fcast_verdict only, a verdict she disputes): " + o.fcasts_settled.map(function (x) { return str(x.id); }).join(", "));   // ml2-b8 (FCEV2)
    return out;
  };
  X.prompt = function (ctx, opts) {
    opts = opts || {}; var S = schema();
    var sys = [
      "You read ONE message of hers (context.msg) and report its meaning as one JSON object of the schema " + S.v + ". You do not coach and you do not judge.",
      "Rules: every field is required; empty means you looked and found none ([] / \"\" / null / \"none\" as declared). Every span is an EXACT substring of the message it belongs to (her current message unless a msg_id names another) — no paraphrase, no ellipsis. Refer to records only by the ids listed below, or by local ids of this output (n1, c1, new:1). A calc states its inputs and result; the page evaluates it. Rounding only with her own sign of approximation (approx_span). Two readings that stay possible ⇒ uncertain[] and nothing booked for that field. Never invent a number, a day or an id.",
      "v = \"" + S.v + "\"; msg_id = context.msg.id.",
      "Fields:"
    ].concat(X.fieldLines(), ["Boundaries (generic examples; her messages are in her own language):"], X.GUIDE, guideB5());
    var ids = X.idLines(ctx); sys.push(ids.length ? "Open ids you may reference:\n" + ids.join("\n") : "Open ids you may reference: none");
    (opts.examples || []).forEach(function (ex, i) { sys.push("Example " + (i + 1) + ": message " + JSON.stringify(ex.msg) + " ⇒ " + JSON.stringify(ex.expect)); });
    var user = "CONTEXT:\n" + JSON.stringify(ctx);
    if (opts.error) user += "\n\nYOUR PREVIOUS ANSWER WAS REJECTED: " + str(opts.error) + "\nAnswer again with ONE JSON object of the schema, nothing else.";
    return { system: sys.join("\n"), user: user };
  };

  /* ---------- validation against the inlined JSON schema (no $ref: build.py inlined them) ---------- */
  function typeOk(t, v) {
    if (t === "null") return v === null; if (t === "integer") return typeof v === "number" && Math.floor(v) === v; if (t === "number") return typeof v === "number";
    if (t === "array") return Array.isArray(v); if (t === "object") return v !== null && typeof v === "object" && !Array.isArray(v); return typeof v === t;
  }
  function check(s, v, at, errs) {
    if (errs.length > 20) return;
    if (s.type) { var ts = [].concat(s.type); if (!ts.some(function (t) { return typeOk(t, v); })) { errs.push(at + ": expected " + ts.join("|")); return; } }
    if (own(s, "const") && v !== s.const) errs.push(at + ": must be " + JSON.stringify(s.const));
    if (s.enum && s.enum.indexOf(v) < 0) errs.push(at + ": not one of " + JSON.stringify(s.enum));
    if (typeof v === "string" && s.pattern && !new RegExp(s.pattern, "u").test(v)) errs.push(at + ": does not match " + s.pattern);
    if (typeof v === "string" && s.maxLength && v.length > s.maxLength) errs.push(at + ": longer than " + s.maxLength);
    if (typeof v === "number" && ((own(s, "minimum") && v < s.minimum) || (own(s, "maximum") && v > s.maximum))) errs.push(at + ": out of range");
    if (Array.isArray(v)) { if (s.maxItems && v.length > s.maxItems) errs.push(at + ": more than " + s.maxItems + " items"); if (s.items) v.forEach(function (x, i) { check(s.items, x, at + "[" + i + "]", errs); }); }
    if (v && typeof v === "object" && !Array.isArray(v) && s.properties) {
      (s.required || []).forEach(function (k) { if (!own(v, k)) errs.push(at + ": missing " + k); });
      Object.keys(v).forEach(function (k) { if (!own(s.properties, k)) errs.push(at + ": extra key " + k); else check(s.properties[k], v[k], at + "." + k, errs); });
    }
  }
  X.validate = function (out, ctx) {
    var errs = []; check(schema().json, out, "$", errs);
    if (!errs.length && ctx && ctx.msg && out.msg_id !== ctx.msg.id) errs.push("$.msg_id: must be " + ctx.msg.id);
    return errs;
  };
  /* the Gemini wire form of an enum with an empty value (build.py ml2_gemini: Gemini refuses "" in an enum ⇒ nullable, without "") ⇒ the
     contract's "" — only where the JSON schema's enum holds "" and its type does not admit null; nothing else is touched */
  function fromWire(s, v) {
    if (!s) return v;
    if (v === null && s.enum && s.enum.indexOf("") >= 0 && [].concat(s.type || []).indexOf("null") < 0) return "";
    if (Array.isArray(v) && s.items) return v.map(function (x) { return fromWire(s.items, x); });
    if (v && typeof v === "object" && !Array.isArray(v) && s.properties) { var o = {}; Object.keys(v).forEach(function (k) { o[k] = own(s.properties, k) ? fromWire(s.properties[k], v[k]) : v[k]; }); return o; }
    return v;
  }
  X.fromWire = function (out) { return fromWire(schema().json, out); };
  X.parse = function (raw, ctx) {
    var t = str(raw).trim(), m = /^```(?:json)?\s*([\s\S]*?)\s*```$/.exec(t); if (m) t = m[1];
    if (t.charAt(0) !== "{") { var a = t.indexOf("{"), b = t.lastIndexOf("}"); if (a >= 0 && b > a) t = t.slice(a, b + 1); }
    var out; try { out = JSON.parse(t); } catch (e) { return { ok: false, out: null, error: "not JSON: " + e.message }; }
    out = X.fromWire(out);
    var errs = X.validate(out, ctx);
    return errs.length ? { ok: false, out: out, error: errs.slice(0, 8).join("; ") } : { ok: true, out: out, error: "" };
  };

  /* ---------- the call: one retry on malformed output ---------- */
  X.call = function (ctx, opts) {
    opts = opts || {}; var send = opts.transport || X.transport(opts), tries = [];
    function once(err) {
      var p = X.prompt(ctx, { examples: opts.examples, error: err }), req = X.request(opts);
      return Promise.resolve().then(function () { return send(p.system, p.user, req); }).then(function (raw) { var r = X.parse(raw, ctx); tries.push({ raw: str(raw), error: r.error }); return r; },
        function (e) { var r = { ok: false, out: null, error: "transport: " + str(e && e.message || e), transport: true }; tries.push({ raw: "", error: r.error }); return r; });
    }
    return once("").then(function (r1) {
      if (r1.ok) return { ok: true, out: r1.out, tries: tries };
      return once(r1.error).then(function (r2) {
        if (r2.ok) return { ok: true, out: r2.out, tries: tries };
        return { ok: false, out: null, tries: tries, error: r2.error, failed: { kind: "ExtractFailed", msg_id: str(ctx && ctx.msg && ctx.msg.id), reason: r2.error } };
      });
    });
  };
  /* call + the store's verified conversion (APP.EV49.fromExtract runs the APP.V50 checks); nothing is applied — the caller folds */
  X.extract = function (ctx, opts) {
    opts = opts || {};
    return X.call(ctx, opts).then(function (r) {
      if (!r.ok) return { ok: false, failed: r.failed, tries: r.tries, events: [], dropped: [], asks: [], skipped: [] };
      var EV = (A && A.EV49) || (typeof require === "function" ? require("./a49_events.js") : null);
      var x = EV.fromExtract(r.out, ctx, opts.meta || {});
      return { ok: true, out: r.out, tries: r.tries, events: x.events, dropped: x.dropped, asks: x.asks, skipped: x.skipped };
    });
  };
  X.run = function (input, opts) {
    if (!X.on()) return null;   // flag off: nothing runs
    return X.extract(X.context(input), opts);
  };

  /* ---------- the request shape and the default transport (the configured product model; never called with the flag off) ---------- */
  X.request = function (opts) {
    opts = opts || {}; var S = schema();
    return { responseMimeType: "application/json", responseSchema: S.gemini, jsonSchema: S.json, toolName: "ml2_extract", temperature: opts.temperature == null ? 0.2 : opts.temperature };
  };
  X.transport = function () {
    return function (system, user, req) {
      if (A && A.HOST && A.HOST.ai) return A.HOST.ai(system, user, { responseMimeType: req.responseMimeType, responseSchema: req.responseSchema, jsonSchema: req.jsonSchema });
      var st = (A && A.S && A.S.settings && A.S.settings().ai) || {};
      if (typeof fetch !== "function" || !st.key) return Promise.reject(new Error("no model key"));
      if (st.provider === "anthropic") {
        return fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "content-type": "application/json", "x-api-key": st.key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
          body: JSON.stringify({ model: st.model, max_tokens: 4096, temperature: req.temperature, system: system, messages: [{ role: "user", content: user }],
            tools: [{ name: req.toolName, description: "the meaning of her message", input_schema: req.jsonSchema }], tool_choice: { type: "tool", name: req.toolName } }) })
          .then(function (r) { return r.json(); }).then(function (d) { if (d.error) throw new Error(d.error.message); var u = (d.content || []).filter(function (c) { return c.type === "tool_use"; })[0]; return u ? JSON.stringify(u.input) : ""; });
      }
      return fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(st.model) + ":generateContent?key=" + encodeURIComponent(st.key), { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig: { temperature: req.temperature, maxOutputTokens: 4096, responseMimeType: req.responseMimeType, responseSchema: req.responseSchema } }) })
        .then(function (r) { return r.json(); }).then(function (d) { if (d.error) throw new Error(d.error.message); var c = d.candidates && d.candidates[0]; return c && c.content ? c.content.parts.map(function (x) { return x.text || ""; }).join("") : ""; });
    };
  };

  if (A) A.X48 = X;
  if (typeof module === "object" && module && module.exports) module.exports = X;
})(typeof APP !== "undefined" ? APP : null);
