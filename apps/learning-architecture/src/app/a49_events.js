/* ===== ML2 event log and store (step S2 of docs/decisions/2026-12-23-ml2-design.md §3.3) — a49_events.js =====
   What it is: pure functions (no DOM, no storage, no clock, no state of its own) attached as APP.EV49. Nothing calls them yet (shadow mode
   is S3), so the page behaves exactly as before.
     - event shape  every verified item of the extractor becomes ONE event {id, kind, at, src_msg, span, problem_id, by, run, payload,
                    derive, supersedes}: provenance = the message and her exact span; derivation = derive {inputs, result, expr} on a Calc
                    and on every record that cites one, and problem_id on every event (the story).
     - fromExtract  verified extractor output -> events, using APP.V50 (spans, ids, numeral readings, units, calc, calendar); a failed check
                    drops the item with its reason, and asks ONE closed question only when the item carried an irreversible effect.
     - fold         the log -> the record views the page has today (data with corr rows, calcs, steps, plans, deadlines, forecasts, guesses,
                    promises, past acts, problems, the coach's singletons, the story), plus a trail that keeps every correction and take-back.
     - staleness    reachability over derive.inputs: a record is stale when an input changed after the record was derived, or an input is
                    stale. No digit is ever compared to find what is stale.
     - take-back    an Undo event; the fold replays the log WITHOUT the event it supersedes (an Undo of an Undo brings it back), so the
                    restore is exact by construction.
     - no no-op row a correction whose new value equals the old one (after an exact unit conversion), or whose new value is empty, is
                    refused at fold time and produces no row; a first value (no old one) is booked without a row.
     - units        commensurable units only through APP.V50.unitRatio (toman/rial, day/week, month/year, metre/centimetre …); an
                    incommensurable pair (day/month, dollar/toman) is refused with one closed question, never converted by convention.
   Contract ml2.x2 (S0): a Part event per stated unknown / condition / whole; uncertain[] asks only for EV.ASK_FIELDS (else a quiet hold),
   and while problem_ref is uncertain the problem-bound items without a problem of their own are held; calc.replaces re-derives an open calc; retract.fix_expr
   fixes a derivation and retract.when a day; deadlines.replaces marks the old deadline moved; deadline_done.how = done | cancelled.
   Contract ml2.x4 (S6): «feeds a result» is id-based (results[].calc_id; the value comparison survives only for the old shape, marked for
   removal); a Result carries calc_id; a DeadlineDone carries outcome (her words on how the exam / deadline went) onto the closed row.
   ST prep (ml2-stprep, STATE ruling Q3): a Result whose calc_id names a calc carries derive {inputs:[calc_id], result}, so her stated result
   built on a calc goes stale with that calc (reachability) and comes back on a take-back.
   Contract ml2.x3 (S4): ruling R1 — her number that is the correct rounding at her last written digit is booked exact:false, rounded:true,
   with no question (her sign of approximation is kept as evidence, approx_span); a wrong line keeps her numbers (ok:false) and goes to the
   ask queue ONLY when it feeds a result or a verdict of the same message (EV.feeds). Ruling R2 — a plan or deadline close is ONE record:
   the closed row carries the day she gives (plan_done.when / deadline_done.when, checked by the page calendar) and no Past is booked
   beside it (the extractor's contract says so; EV.fromExtract refuses a Past whose span is the span of a close of the same message).
   Display words (the outcome of a forecast, the «corrected ⇐» note) are not in this file: a caller passes them in opts.display, so the
   module holds no Persian text at all (tests/test_ml2_store.js enforces it). */
(function (A) {
  "use strict";
  var EV = {};

  var KINDS = ["Datum", "Calc", "Plan", "PlanDone", "Deadline", "DeadlineDone", "Past", "Forecast", "ForecastUpdate", "Verdict", "Guess", "GuessRes",
    "Correction", "Undo", "GoalUpdate", "Register", "Age", "Role", "Defer", "Taste", "BestQ", "Lesson", "Answer", "Prereq", "Cause", "Learned", "Sys",
    "Rhythm", "Step", "Check", "Stuck", "Result", "NewProblem", "Part", "Hold"];   // Part: a stated unknown / condition / whole (S0, contract ml2.x2); Hold: a quiet hold kept with its own words (ml2.x5)
  var KSET = {}; KINDS.forEach(function (k) { KSET[k] = true; });
  EV.KINDS = KINDS.slice();
  /* irreversible effects (design §3.1): a dropped item of these fields asks one closed question */
  EV.IRREVERSIBLE = ["retract", "plan_done", "deadline_done", "fcast_verdict", "goal_update", "answers"];
  /* ml2-b2 (ruling Q4a): the ids of the page questions shown right before her message — last_question when it is still open; without a
     last_question the listed questions; a parked question (she let it pass) never */
  EV.shownQuestions = function (ctx) {
    var O = (ctx && ctx.open) || {}, L = Array.isArray(O.questions) ? O.questions : [], lq = O.last_question, o = {};
    L.forEach(function (q) { if (!q || q.status === "parked") return; if (lq && lq.id != null && String(q.id) !== String(lq.id)) return; o[String(q.id)] = true; });
    return o;
  };
  /* ml2-b10 (ML2_A13D): the open forecast a hit / miss card on her words is about — the ONE open forecast with a number of its own (not its p)
     that her words give another number for (some number of it has no equal among her numbers), else the ONE of those her words name (a
     number of it, or a word of 4 letters or more of it, one beginning the other); "" when none is told apart */
  EV.cardFc = function (V, span, open) {
    var sr = V.readings(span), sw = V.words(span).filter(function (w) { return w.length >= 4; });
    var same = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
    var nums = function (r) { var p = r.p == null ? NaN : Number(r.p); return V.readings(String(r.text || r.q || "")).filter(function (x) { return !(isFinite(p) && (V.numEq(x, p) || V.numEq(x, p / 100))); }); };
    if (!sr.length) return "";
    var C = (open || []).filter(function (r) { var fn = r && r.id != null ? nums(r) : []; return fn.length && fn.some(function (F) { return !sr.some(function (x) { return V.numEq(x, F); }); }); });
    if (C.length === 1) return String(C[0].id);
    var N = C.filter(function (r) { var ft = String(r.text || r.q || ""); return nums(r).some(function (F) { return sr.some(function (x) { return V.numEq(x, F); }); }) || V.words(ft).some(function (w) { return w.length >= 4 && sw.some(function (x) { return same(w, x); }); }); });
    return N.length === 1 ? String(N[0].id) : "";
  };
  /* ml2-b10 (ML2_FCSUBJ): span widened to the start of her clause (V50.clauses2) that holds it exactly, when the words before it in that clause
     hold a word of 3 letters or more (a particle names nothing) and none of the `others` words (another item's span / confidence) ⇒ an exact
     substring of text; span itself otherwise */
  EV.subjWiden = function (V, text, span, others) {
    var t = String(text || ""), sp = String(span || ""); if (!sp) return sp;
    var cl = V.clauses2(t).filter(function (c) { return c.indexOf(sp) > 0; }); if (cl.length !== 1) return sp;
    var c = cl[0], k = c.indexOf(sp), pre = c.slice(0, k);
    if (!V.words(pre).some(function (w) { return w.length >= 3 && /\p{L}/u.test(w); })) return sp;
    if ((others || []).some(function (o) { o = String(o || ""); return o && (V.spanIn(o, pre) || (pre.trim() && V.spanIn(pre.trim(), o))); })) return sp;
    var wide = c.slice(0, k + sp.length).trim(); return t.indexOf(wide) >= 0 ? wide : sp;
  };
  /* uncertain[] (contract ml2.x2): nothing is booked for an uncertain field; the page asks ONE closed question only when the reading feeds an
     irreversible effect — the irreversible fields, problem_ref (which problem's lines a later fix rewrites), calc (edges drive rewrites) and a
     forecast with two readings of a number she wrote (share vs confidence). Every other field is a quiet hold (the coach may ask in its reply). */
  EV.ASK_FIELDS = EV.IRREVERSIBLE.concat(["problem_ref", "calc"]);
  EV.asks = function (u) { return !!u && (EV.ASK_FIELDS.indexOf(u.field) >= 0 || (u.field === "fcast" && (u.options || []).length >= 2) || (u.field === "fcast_update" && u.page8 === true && (u.options || []).length >= 2 && flagOn("ML2_FCUPD"))); };   // ml2-b8 (FCUPD): the page's own «which forecast is this confidence for?» is a closed question (never the model's uncertain update)
  /* problem-bound fields: when problem_ref is uncertain, their items without a problem of their own wait for her answer */
  EV.PROBLEM_BOUND = ["parts.data", "parts", "calc", "results", "check", "guess"];
  /* ml2-b3 (ruling Q5): the report items that carry their own problem_ref since ml2.x6 are held too while the message's problem is
     uncertain — only an item on the MESSAGE's problem (problem_ref "" or absent); an item naming a listed problem, or "none" (no problem),
     is not waiting for the «which problem» answer */
  EV.PROBLEM_BOUND_X6 = ["steps", "stuck", "past", "fcast", "best_q", "lesson", "prereq", "cause", "learned"];
  /* ml2-b3 (ruling Q1): the kinds of page question whose closed options admit a VALUE (the ask queue's own table), and the kinds
     whose value has a type the page can read in her words: a day (the calendar grammar) or a number (the numeral grammar); every kind listed
     admits a value in the ask queue's own table (a49 does not call the queue: the shadow is its only caller) */
  EV.VALUE_TYPED = { date: "day", round: "number", fcast_p: "number", corr: "number" };
  /* ml2-b3: the coordinator's contract rulings on the reviewer's ambiguities, each behind its own flag, OFF by default (APP.Q31.<name>, or
     EV.FLAGS.<name> under node):
       ML2_A10  an explicit message edit (context.msg.edit_of, set by the shadow from the page's edit marker) of her final answer IS the
                take-back plus the new answer: booked as kind ans with no closed question (Q4d's refusal stays for a take-back in chat);
       ML2_A2   a number that names WHICH item the goal is about (after an item word of the units table's «label» list) is no go13
                parameter: the goal text takes her words only;
       ML2_A4   a day word inside an edit resolves against the edited message's time (context.prev[].at); a bare weekday said on that
                same weekday (today / seven days on) ⇒ nothing booked for it and ONE closed «which?» question */
  /* ml2-b4 (coordinator brief ML2B4: the FC pilot and the ST «unjudged» rule), each behind its own flag, OFF by default:
       ML2_A11     a PART of a forecast reported (V50.shares: «half of it», «one of them»; the forecast's own words name a count of two or
                   more) while the forecast's period may still be open
                   (no due before today in its context row) settles nothing: the verdict is held, ONE closed hit / miss question —
                   none when the coach's reply already asks; after its period, a part met is a miss (a hit is refused: one question);
       ML2_A13     one close / verdict per target in one output: a second plan_done / deadline_done of the same id, or a second
                   fcast_verdict of the same forecast, is no second record (skipped, no question); beside an answer to the page
                   question shown right before, the direct item stays the record (a bound answer applies nothing in the store) and
                   the fold refuses any later second close of the same target; a direct close whose words are this output's answer
                   to a question NOT shown right before (held by Q4a) is held with that answer;
       ML2_FCKEEP  a forecast she states is never silently lost: an uncertain forecast holds only the forecast items it overlaps
                   (not every forecast of the message) — the uncertain one itself stays a quiet hold (no rise in closed questions:
                   the coach may ask) — and a due the model calls «unresolved»
                   that the page's calendar reads as exactly one day is booked on that day (the page's reading), any other due the
                   page cannot confirm is dropped ALONE (the forecast is booked with no day); a confidence
                   with no claim words of hers (an empty fcast span) is no wordless forecast — a quiet hold (she answered the coach);
                   a fix of a forecast that names no forecast id (her objection to a settled verdict) is held as uncertain the same way;
       ML2_STU     a calc judged on an input that has no value in the store (her datum was dropped by the verifier, or never
                   booked) is UNJUDGED (calc.unjudged) — the coach block shows «·», never ✗, and the shadow counts no wrong line */
  /* ml2-b5 (coordinator brief ML2B5: the FC defects of the ML2FC live mini-tour, reports/ml2fc/run.md), each behind its own flag, OFF by default:
       ML2_FCDUE   the shadow's context rows of open forecasts carry their due (a52 SH.open) — A11's after-due half reads it (s20 t7);
       ML2_FCSURE  a verdict is only an outcome she STATES: a verdict whose words she asks (a question mark in its span or right after it,
                   V50.askedIn) settles nothing — held, ONE hit / miss question unless the coach's reply asks (s01 t11); a HIT on a forecast
                   whose words name a count of two or more, while its period is open (its due is today or later), whose words name nothing
                   of that forecast (no word of it, none of its numbers, not its p) is a quiet hold (dB2 3b: nothing is lost before the due);
                   the extractor is told the same (its boundary lines: an asked or hedged outcome ⇒ uncertain[fcast_verdict]; tD2 t9);
       ML2_FCCAL   a forecast's due: a day the page's calendar reads as exactly ONE day is booked on that day even when the model wrote
                   another (oA1 t3), and a period due («this week / month / year», «next week») is read the way the page's DATE readers
                   read it (V50.periodDue: oA1 t4, s32 t1, dB2 t1);
       ML2_FCASK   an uncertain[] forecast item (fcast / fcast_verdict / fcast_update) asks no page question when the coach's reply already
                   asks — the rule A11, FCKEEP and Q3 follow; the uncertain path never consulted it (oA1 t2, dB3 t6);
       ML2_FCTOL   her verdict on an approximate forecast with another number IS her ruling of the tolerance when that number is the one a
                   page hit / miss question asked her about (dB3 t9): booked, and that question is closed by it;
       ML2_FCOMIT  a percent she wrote in a message where she states forecasts, that no item of the output reads, is never silently lost: held
                   as an uncertain forecast (a Hold, so the next contexts list it) — a quiet hold, no page question (s20 t2, s32 t1); the
                   extractor is told that every stated confidence is an item, and that a bounded forecast is the model's own hit / miss
                   (oA1 t8);
       ML2_FCEV    a fix of her words that a settled forecast's verdict was taken from (its judgedBy quote, same message) reopens that
                   verdict — the take36 TK36_FCEV equivalent on the ML2 path (tD2 t11): the forecast is open again with its history, ONE
                   hit / miss question; a take-back of that fix restores the verdict (the fold without it). Also when the fix's rests name
                   «verdict» for a forecast settled from that message. */
  /* ml2-b6 (coordinator brief ML2B6: the root causes of the ML2FC run 2, reports/ml2fc/run2.md), each behind its own flag, OFF by default:
       ML2_FCASK2  «the coach's reply already asks» means it asks THE SAME question: a question sentence of the reply that holds one of her
                   item's numbers, or a quote of her item's words (or of the named forecast's words) inside that question — V50.asksSame;
                   any other question mark asks something else (pwC2 t12 «why 3 events?», tD2 t10 the loan) — the uncertain path (FCASK) and
                   the held percent (FCREAD2) consult it;
       ML2_FCREAD2 a percent held by FCOMIT beside her stated forecasts (a share or her confidence?) is ONE closed two-readings question
                   when the coach does not ask the same (s20 t2, s32 t1) — not only the ⏳ notice;
       ML2_FCHELD  a held forecast is held with her SENTENCE (the one that holds the model's span: s31 t3, where the span is only her
                   confidence words ⇒ her whole forecast sentence, its due with it); its completion takes her p only from the model's own fix_value (a reading of her fix words) —
                   a share she names with no confidence (s32 t2, fix_value "") completes nothing; and when the held percent IS the p she
                   gives, the claim is the held words without that percent (oA1 j3, s20 z3: the reading she ruled out is not the claim);
       ML2_FCTOL2  her verdict on an approximate forecast that carries her own tolerance: a number t of her verdict words with the outcome o
                   (the number of her verdict words or of her message right before nearest the forecast's number F) such that the model's
                   verdict is exactly |o − F| ≤ t (t absolute, or t percent of F when the percent follows t), t < |F| and t < |o| — her
                   explicit tolerance is her ruling, booked (pwC2 t5 «up to 2 percentage points of difference», t16 «up to 10 percent of difference»); a number that fits no
                   such reading is refused as before (one question);
       ML2_FCONE   several fcast items that share ONE confidence (the same p_span, written once in her message) inside ONE sentence of hers
                   whose words name a count equal to the number of items («both tasks …: A, and B. 60 percent», s01 t4) are ONE forecast: her
                   sentence is the claim (the count with it — A11 / FCSURE then see a part);
       ML2_FCMISS  in a message where she reports outcomes (a verdict item, certain or not), an open forecast — no due, or its due today or
                   before — whose words (a word of 4 letters or more, one stem beginning the other) are in a clause of hers that holds a number,
                   which no item of the output names or reads, is never silently lost: held, ONE hit / miss question unless the coach asks the
                   same (dB2 t8 «writing 6» against «about 6.5»);
       ML2_FCDUE2  (a52 applyFC) only a calendar day is written as a 🎯 row's due — «unresolved» is «no due» (tD2 t5 «Invalid Date»).
     And under the switch (APP.Q31.ML2_FC) the coach's own fcast_verdict action (a41) changes no record (one decider); OLD_FC_COACH brings it back.
     ml2-b7 (runners/ML2B7.md — the run-3 root causes; every flag default OFF, each alone; the page verifies and asks, the meaning is the model's):
       ML2_FCTOL3  her verdict words that carry her own tolerance settle the forecast even when the model reports the verdict uncertain
                   (pwC2 t16 «543 means hit for me, up to 10 percent off»): ONE open forecast her message names (its number or a word of it),
                   t her tolerance (relative when the percent follows it in her words, else absolute), o her outcome (EV.tolReading's pool),
                   the verdict |o − F| ≤ lim — booked as her ruling, a page hit / miss card on that number closed; any other shape asks as before.
       ML2_A13B    a direct verdict whose words answer a page card that is not the one shown right before (A13's hold) is booked, and closes
                   that card, when her words name the verdict's forecast (its number or a word of it) and share a number or a word with the
                   card's quote (tD2 t16 «about the cost: 43 means miss for me, my cap was 40» on the parked «43 million» card); any
                   direct verdict that gives again the number a live hit / miss card quotes closes that card (pwC2 t16 of the probe).
       ML2_FCASK3  «the coach already asks the same» (FCASK2) for a verdict reads only the forecast's claim and her outcome on it: a number of
                   the coach's question counts when it is the row's number or her number nearest to it; a quote, when it is the row's words or
                   her words whose numbers are such numbers (pwC2 t12 «why "3 events"?» is another question) — V50.asksSame3.
       ML2_FCMISS2 FCMISS reads her clauses with no cut inside a number or a $…$ formula (V50.clauses2), needs a forecast with a number of its
                   own (the b6 check, lost in a comment), and asks nothing while an open / parked page card quotes the same words of hers —
                   nor does an uncertain verdict of a resent message (s31 t10 / t11); the card's quote shows no raw formula (a41).
       ML2_FCBIND  one verdict span the model binds to several open forecasts, with no count of that many in her words, binds the ONE row her
                   span names (a number or a word of it), else none: ONE «which forecast?» card (s31 t13 «my forecast came true»).
       ML2_FCHOLD  an uncertain verdict on forecasts whose period is still open (a due today or later) asks nothing when the coach's reply quotes
                   the words of that forecast (it speaks of the same row: «the forecast was about "both"», dB2 t4) — a quiet hold.
       ML2_FCHELD2 a held forecast's sentence and its completed claim drop the clauses that hold another forecast item of the same message
                   (s20 t2 / t3: «…, and 70 % sure I'm invited to an interview») — V50.cutOthers.
     ml2-b8 (runners/ML2B8.md — the run-4 root causes, ruling_run4; every flag default OFF, each alone; the page verifies and asks):
       ML2_FCEV2   a fix of one clause of a message reopens only the verdict it is about (the model's new verdict item on a settled forecast —
                   context.open.fcasts_settled lists them —, else the verdict whose quote her old_span holds, else the one her fix words
                   name); her new verdict read by the model IS the verdict: booked, no card; a verdict she did not dispute stands (tD2 t13/t14).
                   With no new verdict of the model the reopened one asks ONE hit / miss card, as before.
       ML2_FCUPD   a new forecast whose claim is a step of her working in the same output, or that restates an open forecast, is no new row:
                   her confidence updates that row (the restated one, the one open, or the one her previous message re-rated); none told
                   apart ⇒ ONE «which forecast?» card (s31 t8).
       ML2_FCREAD3 a percent that only a guess item holds is still a percent no item reads as her confidence — held + the two-readings card
                   (FCOMIT / FCREAD2, s32 t1); a new forecast that states again a held percent completes that hold, the held words' due
                   kept when the claim has none (s32 t3 «by the end of the month»).
       ML2_A13C    (found by the probe of a look-alike) A13B reads her SENTENCE that holds the verdict span when the span alone names nothing
                   of the forecast (tD2 t16 sample «43 means miss for me» of «about the cost: … my cap was 40»).
     ml2-b9 (runners/ML2B9.md, ruling_b8 — default OFF; the page verifies, the meaning is the model's):
       ML2_FCEV3   an objection that contradicts the outcome already on record is HELD, not booked (nB1 t4 «I don't accept that verdict; it
                   came true — one of the boxes was broken, otherwise 22 would have been enough» against «23 boxes went»). The row's
                   recorded numbers: its claim's numbers (not its p) and the outcome numbers of her clauses that settled it (a clause of the
                   settling message that names the forecast — a word of 4 letters or more of its claim — or holds the verdict words; not its
                   p), written on the row when it is settled (Verdict payload nums9 ⇒ row.outcomeNums). When FCEV2 would book her new verdict
                   and it differs from the recorded one while those numbers stand — her fix (the model's reading: a fix_value, or her fix
                   words in place of recorded words that hold an outcome number) gives the outcome no other number — the old verdict stays,
                   the row is marked disputed (her verdict, her words, the numbers), no card; the 🎯 page shows it and her own «change the verdict»
                   there decides (reversible); the coach's context names it. A row with no recorded numbers (no number in its claim, none in
                   the clauses it was settled from, or settled before this flag) ⇒ FCEV2 as is (tD2 t13 «it failed»).
     ml2-b10 (runners/ML2B10.md, ruling_run5 — every flag default OFF, each alone; the page verifies and asks, the meaning is the model's):
       ML2_A13D    a hit / miss card made from an uncertain verdict carries the forecast it is about (the card's fc_id): the ONE open forecast
                   with a number of its own that her words give another number for (not every number of it given equal), else the ONE of
                   those her words name (a number or a word of 4 letters or more of it); none told apart ⇒ no fc_id (as before). A13 then
                   SETTLES a direct verdict whose words are this output's answer to that card although the card is parked, when (a) the card
                   is the only open page question and the last one shown, and every message of hers since it was shown is the same text
                   again or booked nothing (nothing changed between: s31 t11, the script's resend); (b) the verdict is about the card's own
                   forecast; (c) the answer agrees (not «no» / «skip»). Booked, the card closes. Her words that fit the card but name
                   ANOTHER forecast (F5) and a resend that changed something stay held as before.
       ML2_FCHELDV a verdict she stated in plain words that the page holds (A13: the answer to a card not shown right before) is never
                   silent: the shadow reports it (x.heldV {fc_id, span, why}) and the page shows ONE plain line that it is held and why.
       ML2_FCSUBJ  a forecast claim span that starts inside her clause (her clause, V50.clauses2, has words before the span) is shown
                   widened to the clause start (row.subj) wherever she or the coach reads the row — the subject she named («writing» of «my
                   writing, I think, about 6.5») is not lost; the words of another item of this output (another forecast's span or
                   confidence, this forecast's own confidence or due) are never taken; the verified span stays the claim (row.q). */
  EV.FLAGS = { ML2_A10: false, ML2_A2: false, ML2_A4: false, ML2_A11: false, ML2_A13: false, ML2_FCKEEP: false, ML2_STU: false,
    ML2_FCDUE: false, ML2_FCSURE: false, ML2_FCCAL: false, ML2_FCASK: false, ML2_FCTOL: false, ML2_FCOMIT: false, ML2_FCEV: false, ML2_FC: false,
    ML2_FCASK2: false, ML2_FCREAD2: false, ML2_FCHELD: false, ML2_FCTOL2: false, ML2_FCONE: false, ML2_FCMISS: false, ML2_FCDUE2: false,
    ML2_FCTOL3: false, ML2_A13B: false, ML2_FCASK3: false, ML2_FCMISS2: false, ML2_FCBIND: false, ML2_FCHOLD: false, ML2_FCHELD2: false,
    ML2_FCEV2: false, ML2_FCUPD: false, ML2_FCREAD3: false, ML2_A13C: false, ML2_FCEV3: false,
    ML2_A13D: false, ML2_FCHELDV: false, ML2_FCSUBJ: false };
  function flagOn(n) { return EV.FLAGS[n] === true || !!(A && A.Q31 && A.Q31[n] === true); }
  EV.flagOn = flagOn;
  /* contract ml2.x5 (ml2-gaps, STATE ruling 2 of «ml2-s5 DONE»): a quiet hold of these fields is KEPT as a Hold event with its own src_msg and
     span (context.open.held); the completing item of a later message names it by held_id */
  EV.HOLDABLE = ["plans", "deadlines"];

  var ID_RE = /^[A-Za-z][\w:.#-]*$/;
  var own = function (o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); };
  var str = function (x) { return x == null ? "" : String(x); };
  var num = function (x) { return x === "" || x == null ? NaN : Number(x); };
  var clean = function (v) { return isFinite(v) ? Number(Number(v).toPrecision(12)) : v; };
  var fmt = function (v) { return typeof v === "number" && isFinite(v) ? String(clean(v)) : ""; };
  var copy = function (x) { return x == null ? x : JSON.parse(JSON.stringify(x)); };
  var J = function (x) { return JSON.stringify(x); };
  function V5() {
    if (A && A.V50) return A.V50;
    if (typeof require === "function") { try { return require("./a50_verify.js"); } catch (e) { /* not under node */ } }
    throw new Error("a49: the store needs the verifier (APP.V50)");
  }

  /* ---------- the event ---------- */
  EV.event = function (kind, o) {
    if (!KSET[kind]) throw new Error("a49: unknown event kind " + kind);
    o = o || {};
    var ev = { id: str(o.id), kind: kind, at: str(o.at), src_msg: str(o.src_msg), span: str(o.span), problem_id: str(o.problem_id), by: str(o.by), run: str(o.run),
      payload: copy(o.payload || {}), derive: o.derive ? copy(o.derive) : null, supersedes: o.supersedes ? str(o.supersedes) : null };
    if (o.prob_from) ev.prob_from = str(o.prob_from);   // ml2-b1 item 7: how the event's problem was named — "item" (its own problem_ref), "message" (the message default), "none"
    return ev;
  };
  EV.check = function (e) {
    var errs = [];
    if (!e || typeof e !== "object") return ["not an object"];
    if (!KSET[e.kind]) errs.push("unknown kind " + e.kind);
    if (!ID_RE.test(str(e.id))) errs.push("bad id " + e.id);
    if (!e.at) errs.push("no at");
    if (!e.payload || typeof e.payload !== "object" || Array.isArray(e.payload)) errs.push("payload must be an object");
    var d = e.derive;
    if (d != null) { if (typeof d !== "object" || !Array.isArray(d.inputs) || typeof d.expr !== "string" || typeof d.result !== "string") errs.push("derive must be {inputs[], result, expr}");
      else if (d.vals !== undefined && !(Array.isArray(d.vals) && d.vals.length === d.inputs.length && d.vals.every(function (x) { return typeof x === "string"; }))) errs.push("derive.vals must be one string per input"); }
    if (e.kind === "Calc" && d == null) errs.push("a Calc carries derive");
    if (e.kind === "Undo" && !e.supersedes) errs.push("an Undo supersedes an event");
    if (e.supersedes != null && e.kind !== "Undo" && e.kind !== "Correction") errs.push("only a Correction or an Undo supersedes");
    return errs;
  };

  /* ---------- the context's open records -> baseline events (the page's records as they stand; used by the eval replay and S3) ---------- */
  EV.fromOpen = function (open, meta) {
    open = open || {}; meta = meta || {};
    var out = [], n = 0, run = str(meta.run || "open");
    function push(kind, o) { out.push(EV.event(kind, Object.assign({ id: "ev_" + run + "_" + (++n), at: meta.at, by: meta.by || "page", run: run }, o))); }
    var L = function (k) { return Array.isArray(open[k]) ? open[k] : []; };
    L("problems").forEach(function (p) { push("NewProblem", { payload: { rid: str(p.id), statement: str(p.title), kind: "", nat: "", own: "her" } }); });
    var corrOf = {}; L("corrections").forEach(function (c) { if (c && c.datum) (corrOf[c.datum] = corrOf[c.datum] || []).push(c); });
    L("data").forEach(function (d) {
      var cs = corrOf[d.id] || [], base = cs.length ? str(cs[0].old) : str(d.value);
      var pd = { rid: str(d.id), name: str(d.name), value: base, unit: str(d.unit), value_span: str(d.value_span || ""), replaces: "" };
      if (!cs.length && d.range && d.range.lo !== "" && d.range.lo != null) { pd.value = ""; pd.range = { lo: str(d.range.lo), hi: str(d.range.hi) }; }   // a range-valued datum (ml2.x5)
      push("Datum", { problem_id: str(d.problem_id), payload: pd });
    });
    L("corrections").forEach(function (c) {
      push("Correction", { src_msg: str(c.msg_id), payload: { corr_id: str(c.id), mode: "fix", target: { kind: "datum", id: str(c.datum), msg_id: "", old_span: "" }, fix_span: "", fix_value: str(c.fix), rests: [] } });
    });
    L("calcs").forEach(function (c) {
      var ins = (c.inputs || []).map(str);
      push("Calc", { problem_id: str(c.problem_id), payload: { rid: str(c.id), expr: str(c.expr), inputs: ins, result: str(c.result), result_span: str(c.result_span || ""), approx: !!c.approx }, derive: { inputs: ins, result: str(c.result), expr: str(c.expr) } });
    });
    var dv = function (x) { return Array.isArray(x.inputs) ? { inputs: x.inputs.map(str), result: "", expr: "" } : null; };
    L("plans").forEach(function (p) { push("Plan", { problem_id: str(p.problem_id), payload: { rid: str(p.id), text: str(p.text), when: { span: "", hour: "", iso: str(p.when) }, repeat: { per: "", n: 0 }, same_as: "", on_guess: "", step_id: "" }, derive: dv(p) }); });
    // an open result: its own inputs list, else (ST prep, ruling Q3) the calc it names by calc_id
    L("results").forEach(function (r) { var d = dv(r) || (r.calc_id ? { inputs: [str(r.calc_id)], result: str(r.value), expr: "" } : null);
      push("Result", { problem_id: str(r.problem_id), payload: { rid: str(r.id), kind: "final", value: str(r.value), step: "", text: str(r.text), calc_id: str(r.calc_id || "") }, derive: d }); });
    L("steps").forEach(function (s) { push("Step", { problem_id: str(s.problem_id), payload: { step_id: str(s.id), text: str(s.text), done: "" }, derive: dv(s) }); });
    L("guesses").forEach(function (g) { push("Guess", { problem_id: str(g.problem_id), payload: { rid: str(g.id), text: str(g.text) } }); });
    L("fcasts").forEach(function (f) { push("Forecast", { payload: { rid: str(f.id), q: str(f.text || f.q), p: f.p == null ? null : Number(f.p), due: { span: "", hour: "", iso: str(f.due) } } }); });
    L("deadlines").forEach(function (d) { push("Deadline", { problem_id: str(d.problem_id), payload: { rid: str(d.id), what: str(d.what), when: { span: "", hour: str(d.time), iso: str(d.date) } } }); });
    if (open.goal && (typeof open.goal === "string" || open.goal.text)) push("GoalUpdate", { payload: { text: str(open.goal.text || open.goal) } });
    return out;
  };

  /* ---------- verified extractor output -> events ---------- */
  /* where a V50 error points: "$.plans[0].span …", "data[1].replaces …", "$.register.span …" ⇒ field#index (index "" for an object field) */
  function errKey(e) {
    var s = str(e).replace(/^\$\.?/, ""), pm = /^parts\.(unknown|conditions|whole)(?:\[([^\]]+)\])?/.exec(s); if (pm) return "parts." + pm[1] + "#" + (pm[2] || "");   // ml2.x6: a part is {span, problem_ref}
    var m = /^([a-z_]+)(\.data)?(?:\[([^\]]+)\])?/.exec(s);
    if (!m) return "";
    var f = m[2] || m[1] === "data" ? "parts.data" : m[1];
    return f + "#" + (m[3] || "");
  }
  /* feeds(out, calcId): does a (wrong) calc line of this message feed a result or a verdict of the same message? (ruling R1)
     — a verdict: the message settles a forecast or a guess (fcast_verdict / guess_res), which is irreversible and may rest on her arithmetic;
     — a result: a results[] item names, by results[].calc_id (contract ml2.x4, STATE ruling (2) of 2026-12-23), this calc or a calc computed
       from it in this message (reachability over this output's inputs). The page never compares numbers to decide it.
     FALLBACK, MARKED FOR REMOVAL (REMOVAL_CANDIDATES «EV49.feeds number fallback»): an item of the OLD shape (ml2.x3 and before: no calc_id
     key at all) is still matched by value, as at S4, so an old recorded output keeps its verdict. A ml2.x4 item with calc_id "" feeds nothing.
     SWITCHED OFF by default since S5 (STATE ruling Q4 of «ml2-s6 DONE»): the recorded set is ml2.x4 (tests/fixtures/ml2rec, every output
     validated); the code stays, true brings the S4 behaviour back for an old recording. */
  EV.FEEDS_NUMBER_FALLBACK = false;
  EV.feeds = function (out, calcId) {
    out = out || {}; if ((out.fcast_verdict || []).length || (out.guess_res || []).length) return true;
    var C = out.calc || [], down = {}, grew = true; down[str(calcId)] = true;
    while (grew) { grew = false; C.forEach(function (c) { if (!own(down, c.id) && (c.inputs || []).some(function (i) { return own(down, i); })) { down[c.id] = true; grew = true; } }); }
    var R = out.results || [];
    if (R.some(function (r) { return own(r, "calc_id") && own(down, str(r.calc_id)) && str(r.calc_id) !== ""; })) return true;
    if (!EV.FEEDS_NUMBER_FALLBACK) return false;
    var V = V5(), vs = C.filter(function (c) { return own(down, c.id) && c.result !== "" && c.result != null; }).map(function (c) { return num(c.result); });
    return R.some(function (r) { return !own(r, "calc_id") && r.value !== "" && r.value != null && vs.some(function (x) { return V.numEq(x, num(r.value)); }); });
  };

  /* the number a fix gives a record of unit `unit`: her fix_value, converted by an EXACT ratio when her fix_span names another commensurable
     unit (V50.unitRatio). null = several units, incommensurable units, or not a number (the fold refuses those with its own reason) */
  EV.fixNum = function (V, fixSpan, fixValue, unit) {
    var us = [], seen = {}; V.unitsIn(fixSpan || "").forEach(function (u) { if (!seen[u.key]) { seen[u.key] = true; us.push(u); } });
    if (us.length > 1) return null;
    var nv = num(fixValue), u = unit;
    if (us.length && unit) { var r = V.unitRatio(us[0].key, unit); if (r == null) return null; nv = clean(nv * r); }
    else if (us.length) u = us[0].key;
    return isFinite(nv) ? { v: nv, unit: u } : null;
  };

  /* ml2-b6 (ML2_FCTOL2): a tolerance reading of her verdict words — t a number of her verdict words (not p), o the outcome: the number nearest
     the forecast's number F among her verdict words and her message right before (t itself excluded), with t < |F| and t < |o|; t absolute in
     F's units, or t percent of F when the percent follows t in her words. ⇒ {t, rel, o, F, lim} for the first reading under which the model's
     verdict is exactly what her tolerance gives (hit ⇔ |o − F| ≤ lim), else null. Numerals and the percent unit only */
  EV.tolReading = function (V, span, on, fn, outcome, prevText) {
    if (outcome !== "hit" && outcome !== "miss") return null;
    var pcts = V.percents(span).map(function (x) { return x.v; }), pool = (on || []).concat(V.readings(prevText || "")), hit = null;
    (on || []).forEach(function (t) { if (hit || !(t > 0)) return;
      (fn || []).forEach(function (F) { if (hit || !(t < Math.abs(F))) return;
        var os = pool.filter(function (x) { return !V.numEq(x, t); }); if (!os.length) return;
        var o = os.reduce(function (a, b) { return Math.abs(b - F) < Math.abs(a - F) ? b : a; }); if (!(t < Math.abs(o))) return;
        var rds = [{ rel: false, lim: t }]; if (pcts.some(function (x) { return V.numEq(x, t); })) rds.push({ rel: true, lim: t / 100 * Math.abs(F) });
        rds.forEach(function (rd) { if (hit) return; var h = Math.abs(o - F) <= rd.lim + 1e-9; if ((outcome === "hit") === h) hit = { t: t, rel: rd.rel, o: o, F: F, lim: clean(rd.lim) }; }); }); });
    return hit;
  };
  /* ml2-b9 (ML2_FCEV3): the outcome numbers of her message for a forecast — the numbers (numerals and number words, V50.readings) of her
     clauses (V50.clauses2) that name the forecast (a word of 4 letters or more of its claim, one stem beginning the other) or hold the
     verdict words; never the forecast's own p. No word list: the claim's own words and her verdict words pick the clauses */
  EV.outcomeNums = function (V, claim, p, text, vspan) {
    var pp = p == null || p === "" ? NaN : Number(p), cw = V.words(str(claim)).filter(function (w) { return w.length >= 4; }), out = [];
    var stem = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
    var vs = str(vspan), cl = typeof V.clauses2 === "function" ? V.clauses2(str(text)) : V.clauses(str(text));
    cl.forEach(function (c) { var named = V.words(c).some(function (w) { return w.length >= 4 && cw.some(function (y) { return stem(w, y); }); }) || (!!vs && (V.spanIn(c, vs) || V.spanIn(vs, c)));
      if (!named) return; V.readings(c).forEach(function (y) { if (isFinite(pp) && V.numEq(y, pp)) return; if (!out.some(function (z) { return V.numEq(z, y); })) out.push(y); }); });
    return out;
  };
  /* fromExtract(out, ctx, meta) ⇒ {events, dropped:[{field, i, reason}], asks:[…], skipped:[…]}.
     meta = {at, by, run, G (a43's calendar; default APP.AGE), log (the current log: an undo is checked against its replay)} */
  EV.fromExtract = function (out, ctx, meta) {
    var V = V5(); out = out || {}; ctx = ctx || {}; meta = meta || {};
    var run = str(meta.run || "x"), at = str(meta.at), by = str(meta.by || "extractor"), msg = (ctx.msg || {}), mid = str(msg.id || out.msg_id), text = str(msg.text);
    var today = (ctx.today && ctx.today.iso) || "", G = meta.G || (A && A.AGE) || null;
    var events = [], dropped = [], asks = [], skipped = [], rebound = [], n = 0, bad = {}, holds = [], heldV = [];   // ml2-b10 (ML2_FCHELDV): the verdicts she stated that the page holds with no card
    /* ml2-b6 (ML2_FCREAD2, run-1 s32 t3 of the probe): her answer again to the page's FC question she already answered (context.open.last_question,
       no longer in context.open.questions) binds nothing and asks nothing — that question is closed; no «recheck» card on top of it */
    var lq6 = (ctx.open || {}).last_question || null, closedA6 = {};
    var fcQ6 = !!lq6 && flagOn("ML2_FCREAD2") && (str(lq6.kind) === "fcast_p" || (str(lq6.kind) === "which" && /hit/.test(str(lq6.text)) && /miss/.test(str(lq6.text)))) && !((ctx.open || {}).questions || []).some(function (q) { return q && str(q.id) === str(lq6.id); });
    V.checkSpans(out, ctx).concat(V.checkIds(out, ctx)).forEach(function (e) { var k = errKey(e);
      if (fcQ6 && /^answers#/.test(k) && /not in context\.open\.questions/.test(str(e)) && (out.answers || [])[Number(k.split("#")[1])] && str(out.answers[Number(k.split("#")[1])].question_id) === str(lq6.id)) { closedA6[k.split("#")[1]] = true; return; }
      if (k && !own(bad, k)) bad[k] = e; });
    /* ml2-b8 (ML2_FCEV2, run-4 tD2 t13): her new verdict on a forecast ALREADY settled (context.open.fcasts_settled: the page lists them so
       the model can name the one she disputes) — the model's own fcast_verdict item by that id, her words exact. It goes with her fix of the
       message the verdict was taken from (the retract of this output that targets that message): the fold reopens THAT verdict only and books
       hers. With no such retract, a verdict that differs from the recorded one is her objection itself: a fix of those words is built from
       the recorded quote (the words the verdict was taken from, verified when it was settled). The same verdict again changes nothing */
    var set8 = {}, nv8i = {}, att8 = {}, syn8 = [];
    if (flagOn("ML2_FCEV2")) { ((ctx.open || {}).fcasts_settled || []).forEach(function (x) { if (x && x.id != null) set8[str(x.id)] = x; });
      var openIds8 = {}; ((ctx.open || {}).fcasts || []).forEach(function (x) { if (x && x.id != null) openIds8[str(x.id)] = true; });
      (out.fcast_verdict || []).forEach(function (f, i) { var id = str(f && f.fc_id); if (!id || !own(set8, id) || own(openIds8, id)) return;
        var sp = str(f.span); if (!sp || !V.spanIn(sp, text) || (f.outcome !== "hit" && f.outcome !== "miss")) return;
        Object.keys(bad).forEach(function (k) { if (k === "fcast_verdict#" + i && /fc_id not in context\.open\.fcasts/.test(str(bad[k]))) delete bad[k]; });
        if (own(bad, "fcast_verdict#" + i)) return;
        var s0 = set8[id], ri = -1; (out.retract || []).forEach(function (r, j) { if (ri < 0 && r && r.mode === "fix" && str((r.target || {}).msg_id) === str(s0.msg_id)) ri = j; });
        nv8i[i] = { ri: ri, same: str(s0.outcome) === str(f.outcome) };
        if (ri >= 0) (att8[ri] = att8[ri] || []).push({ fc_id: id, outcome: str(f.outcome), span: sp });
        else if (str(s0.outcome) !== str(f.outcome)) syn8.push({ i: i, fc_id: id, outcome: str(f.outcome), span: sp, s0: s0 }); }); }
    /* ml2-b6 (FCASK2): the words of the forecast an uncertain item names (its target id in context.open.fcasts), "" when it names none */
    /* ml2-b6 (FCHELD): an uncertain forecast is held with the sentence of hers that holds its span (s31 t3: the model's span «almost sure»
       is her confidence words; her forecast and its due «by Saturday evening» are the rest of that sentence) */
    var heldSentence = function (u) { var se = V.sentenceOf(text, str(u.span)), uw = V.words(str(u.span));
      /* ml2-b7 (ML2_FCHELD2, s20 t2): the clauses of her sentence that hold another forecast item of this output (its words or its confidence
         words) are that forecast's, not this one's */
      if (flagOn("ML2_FCHELD2") && se) { var oth7 = []; (out.fcast || []).forEach(function (f) { if (f) { oth7.push(str(f.span)); oth7.push(str(f.p_span)); } });
        (out.uncertain || []).forEach(function (x) { if (x && x !== u && x.field === "fcast") oth7.push(str(x.span)); });
        var se7 = V.cutOthers(se, str(u.span), oth7); if (se7 !== se) { skipped.push({ field: "fcast", i: "held", reason: "FCHELD2: «" + se + "» holds another forecast of this message — its sentence for this one is «" + se7 + "»" }); se = se7; } }
      if (!se || !V.spanIn(se, text) || !V.words(se).some(function (w) { return w.length >= 3 && uw.indexOf(w) < 0; })) return u;   // only when her sentence says more than the span (a word of 3 letters or more; a particle names nothing)
      skipped.push({ field: "fcast", i: "held", reason: "FCHELD: the held forecast «" + str(u.span) + "» is kept with her sentence «" + se + "»" }); return Object.assign({}, u, { span: se }); };
    var uRow = function (u) { var id = str(u && u.target && (u.target.id || u.target.fc_id)) || str(u && u.fc_id); if (!id) return ""; var r0 = ((ctx.open || {}).fcasts || []).filter(function (x) { return x && str(x.id) === id; })[0]; return r0 ? str(r0.text || r0.q) : ""; };
    /* ml2-b7: the open forecasts an uncertain verdict may be about — its target, else the options that are open forecast ids, else every open one */
    var openFc = ((ctx.open || {}).fcasts || []).filter(function (x) { return x && x.id != null; });
    var uRows = function (u) { var r = uRow(u); if (r) return [r]; var ids = (u.options || []).map(str), byO = openFc.filter(function (x) { return ids.indexOf(str(x.id)) >= 0; });
      return (byO.length ? byO : openFc).map(function (x) { return str(x.text || x.q); }); };
    var uRowRecs = function (u) { var id = str(u && u.target && (u.target.id || u.target.fc_id)) || str(u && u.fc_id); if (id) return openFc.filter(function (x) { return str(x.id) === id; });
      var ids = (u.options || []).map(str); return openFc.filter(function (x) { return ids.indexOf(str(x.id)) >= 0; }); };
    /* ml2-b7 (ML2_FCMISS2, s31 t11): an open / parked page card already quotes these words of hers ⇒ that card stands, no second one */
    var cardOn7 = function (sp) { sp = str(sp); if (!sp) return ""; var hit = ""; ((ctx.open || {}).questions || []).forEach(function (q) { if (hit || !q || !(str(q.status) === "open" || str(q.status) === "parked")) return;
      var qq = V.quoteIn(str(q.text)); if (qq && (V.spanIn(qq, sp) || V.spanIn(sp, qq))) hit = str(q.id); }); return hit; };
    var isoDay = function (d) { d = str(d); return d.length === 10 && d.charAt(4) === "-" && d.charAt(7) === "-"; };
    /* ml2-b7 (ML2_FCHOLD, dB2 t4): the coach's reply quotes the words of a forecast this uncertain verdict may be about, and every forecast it
       quotes has its period still open (a calendar due today or later) ⇒ the coach speaks of that row; nothing is lost by waiting — a quiet hold */
    var coachHolds7 = function (u) { var R = uRowRecs(u); if (!R.length || !today) return false; var t = str(ctx.reply), qre = /\u00ab([^\u00bb]+)\u00bb/g, qm, Q = [];
      while ((qm = qre.exec(t))) Q.push(qm[1]);
      var wordIn = function (q, x) { var nq = V.norm(q).replace(/[^\p{L}\p{N}]+/gu, " ").trim(), nx = " " + V.norm(x).replace(/[^\p{L}\p{N}]+/gu, " ") + " "; return nq.length >= 2 && nx.indexOf(" " + nq + " ") >= 0; };
      var named = R.filter(function (r) { return Q.some(function (q) { return wordIn(q, str(r.text || r.q)); }); });
      return named.length > 0 && named.every(function (r) { return isoDay(r.due) && str(r.due) >= today; }); };
    /* ml2-b7 (ML2_FCTOL3, pwC2 t16): an uncertain verdict whose words carry her own tolerance — ONE open forecast with a number that her
       message names (a number of it, or a word of 4 letters or more of it), and ONE tolerance reading (relative when the percent follows t in
       her words, else absolute; EV.tolReading's t / o / F) ⇒ {fc_id, outcome, tol} — her ruling */
    var tol3 = [];
    var tolUnc7 = function (u) { var sp = str(u.span); if (!sp || !V.spanIn(sp, text)) return null;
      var tw = V.words(text).filter(function (w) { return w.length >= 4; }), tr = V.readings(text);
      var same = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
      var R = uRowRecs(u); if (!R.length) R = openFc;
      R = R.filter(function (r) { var ft = str(r.text || r.q), fn = V.readings(ft); if (!fn.length) return false;
        return fn.some(function (F) { return tr.some(function (x) { return V.numEq(x, F); }); }) || V.words(ft).some(function (w) { return w.length >= 4 && tw.some(function (x) { return same(w, x); }); }); });
      if (R.length !== 1) return null;
      var r0 = R[0], ft0 = str(r0.text || r0.q), fn0 = V.readings(ft0), pp = r0.p == null ? NaN : Number(r0.p);
      /* t is the bare number of ONE numeral of her verdict words (never a unit reading of it: «74.6 percent» is no tolerance 0.746, «43
         million» no tolerance 43); o is a numeral of her OTHER verdict words (the span without that numeral; her earlier message is not read here) */
      var toks = V.numerals(sp);
      var pcts = V.percents(sp).map(function (x) { return x.v; }), res = {}, nres = 0;
      toks.forEach(function (tk) { var rest = sp.slice(0, tk.at) + " " + sp.slice(tk.at + tk.raw.length), pool = V.hasNumeral(rest) ? V.readings(rest) : [];   // o: a numeral of her other verdict words (a unit word alone is no outcome)
        V.readings(tk.raw).forEach(function (t) { if (!(t > 0) || (isFinite(pp) && (V.numEq(t, pp) || V.numEq(t, pp / 100)))) return;
          var rel = pcts.some(function (x) { return V.numEq(x, t); });
          fn0.forEach(function (F) { if (!(t < Math.abs(F))) return; var os = pool.filter(function (x) { return !V.numEq(x, t) && !(isFinite(pp) && (V.numEq(x, pp) || V.numEq(x, pp / 100))); }); if (!os.length) return;
            var o = os.reduce(function (a, b) { return Math.abs(b - F) < Math.abs(a - F) ? b : a; }); if (!(t < Math.abs(o))) return;
            var lim = rel ? t / 100 * Math.abs(F) : t, oc = Math.abs(o - F) <= lim + 1e-9 ? "hit" : "miss";
            if (!own(res, oc)) { res[oc] = { t: t, rel: rel, o: o, F: F, lim: clean(lim) }; nres++; } }); }); });
      if (nres !== 1) return null; var oc1 = Object.keys(res)[0];
      return { fc_id: str(r0.id), outcome: oc1, tol: res[oc1], span: sp, on: V.readings(sp), row: ft0 }; };
    var unc = {}; (out.uncertain || []).forEach(function (u, ui) {
      var f = u.field === "data" ? "parts.data" : u.field; unc[f] = true; if (f === "parts") unc["parts.data"] = true;
      if (EV.asks(u) && u.field === "fcast_verdict" && flagOn("ML2_FCTOL3")) { var t7 = tolUnc7(u);
        if (t7) { tol3.push(t7); skipped.push({ field: "fcast_verdict", i: "u" + ui, reason: "FCTOL3: «" + t7.span + "» carries her tolerance " + t7.tol.t + (t7.tol.rel ? " percent" : "") + " for «" + t7.row + "» — |" + t7.tol.o + " − " + t7.tol.F + "| " + (t7.outcome === "hit" ? "≤" : ">") + " " + t7.tol.lim + ": her ruling, booked (the model reported it uncertain)" }); return; } }
      if (EV.asks(u) && /^fcast/.test(str(u.field)) && flagOn("ML2_FCMISS2") && cardOn7(u.span)) { skipped.push({ field: u.field, i: "u" + ui, reason: "FCMISS2: the page card " + cardOn7(u.span) + " already quotes «" + str(u.span) + "» — it stands, no second card" }); return; }
      if (EV.asks(u) && u.field === "fcast_verdict" && flagOn("ML2_FCHOLD") && coachHolds7(u)) { skipped.push({ field: u.field, i: "u" + ui, reason: "FCHOLD: uncertain verdict «" + str(u.span) + "» on a forecast whose period is still open, and the coach's reply speaks of that forecast (it quotes its words) — a quiet hold, no page question" }); return; }
      if (EV.asks(u) && flagOn("ML2_FCASK") && /^fcast/.test(str(u.field)) && (flagOn("ML2_FCASK2") ? (flagOn("ML2_FCASK3") && u.field === "fcast_verdict" ? V.asksSame3(str(ctx.reply), str(u.span), uRows(u), uRow(u)) : V.asksSame(str(ctx.reply), str(u.span), uRow(u))) : V.asks(str(ctx.reply)))) skipped.push({ field: u.field, i: "u" + ui, reason: "FCASK: uncertain " + u.field + " held — the coach's reply already asks, no page question" });
      else if (EV.asks(u)) { var op7 = (u.options || []).slice();
        /* ml2-b7 (ML2_FCBIND): a «which forecast?» verdict names its candidates by fc id — the card shows her forecasts' own words, never an id */
        if (flagOn("ML2_FCBIND") && u.field === "fcast_verdict" && op7.length >= 2 && op7.every(function (o) { return openFc.some(function (x) { return str(x.id) === str(o); }); })) op7 = op7.map(function (o) { return V.fcText(ctx, o); });
        var fc10 = flagOn("ML2_A13D") && u.field === "fcast_verdict" && op7.join("|") === "hit|miss" ? EV.cardFc(V, str(u.span), openFc) : "";
        if (fc10) skipped.push({ field: u.field, i: "u" + ui, reason: "A13D: the hit / miss card on «" + str(u.span) + "» is about «" + V.fcText(ctx, fc10) + "» (" + fc10 + ")" });
        asks.push(Object.assign({ kind: "which", field: u.field, span: str(u.span), options: op7, src_msg: mid, why: "the extractor reports two readings" }, fc10 ? { fc_id: fc10 } : {})); }
      else if (u.field === "fcast" && flagOn("ML2_FCKEEP")) {   // ml2-b4: held as uncertain (a quiet hold, the coach may ask) — and ONLY this item (uncHolds)
        skipped.push({ field: "fcast", i: "u" + ui, reason: "uncertain forecast held (FCKEEP; i = its uncertain[] index): nothing booked for it, no page question (the coach may ask); the other forecasts of the message are booked" });
      } else { skipped.push({ field: u.field, reason: "uncertain: a quiet hold — nothing booked, no page question (the coach may ask)" + (EV.HOLDABLE.indexOf(u.field) >= 0 && u.span ? "; kept as a held item" : "") });
        if (EV.HOLDABLE.indexOf(u.field) >= 0 && u.span && !own(bad, "uncertain#")) holds.push(u); }
      if (u.field === "fcast" && flagOn("ML2_FCOMIT") && u.span && !own(bad, "uncertain#")) holds.push(flagOn("ML2_FCHELD") ? heldSentence(u) : u);   // ml2-b5: an uncertain forecast is kept with its words (context.held); ml2-b6 FCHELD: with her sentence
    });
    var defPid = unc.problem_ref ? "" : pref(out.problem_ref);
    function pref(x) { x = str(x); return !x || x === "none" ? "" : x.indexOf("new:") === 0 ? run + "#" + x : x; }
    function lid(x) { x = str(x); return own(localIds, x) ? run + "#" + x : x; }
    var localIds = {}; ((out.parts || {}).data || []).forEach(function (d) { localIds[d.id] = true; }); (out.calc || []).forEach(function (c) { localIds[c.id] = true; });
    function push(kind, o, pr) {
      var own1 = !(pr === undefined || str(pr) === ""), pid1 = own1 ? pref(pr) : defPid;
      events.push(EV.event(kind, Object.assign({ id: "ev_" + run + "_" + (++n), at: at, src_msg: mid, by: by, run: run, problem_id: pid1, prob_from: pid1 === "" ? "none" : own1 ? "item" : "message" }, o)));   // an item's own problem_ref overrides the message default; "none" = no problem
    }
    function drop(field, i, reason, x) {
      dropped.push({ field: field, i: i, reason: reason });
      // a forecast told with its outcome (ml2.x5) carries a verdict, which is irreversible
      if (/^A4: /.test(str(reason))) return;   // ML2_A4: its own «which?» question is already queued
      if (EV.IRREVERSIBLE.indexOf(field) >= 0 || (field === "fcast" && x && x.outcome && x.outcome.verdict)) asks.push({ kind: "recheck", field: field, i: i, span: "", src_msg: mid, why: reason });
    }
    /* each(field, list, fn): skip a field the extractor marked uncertain; drop an item a V50 check failed; fn returns a reason to drop, or "" */
    function held(field, x) { return !!unc.problem_ref && ((EV.PROBLEM_BOUND.indexOf(field) >= 0 && pref(x && x.problem_ref) === "") || (EV.PROBLEM_BOUND_X6.indexOf(field) >= 0 && str(x && x.problem_ref) === "")); }
    /* ml2-b4 (FCKEEP): an uncertain forecast holds the forecast items its span overlaps, not every forecast of the message */
    var uncSpans = {}; (out.uncertain || []).forEach(function (u) { (uncSpans[u.field] = uncSpans[u.field] || []).push(str(u.span)); });
    function uncHolds(field, x) {
      /* ml2-b6 (ML2_FCMISS, dB2 t8 of the probe): an uncertain verdict («writing 6» of «about 6.5») holds only the verdicts its span overlaps — her
         clear verdict on another forecast in the same message («the listening one came true») is booked */
      if (!((field === "fcast" && flagOn("ML2_FCKEEP")) || (field === "fcast_verdict" && flagOn("ML2_FCMISS")))) return true;
      var L = uncSpans[field] || [], sp = str(x && x.span); if (!sp || L.some(function (u) { return !u; })) return true;
      return L.some(function (u) { return V.spanIn(u, sp) || V.spanIn(sp, u); });
    }
    function each(field, list, fn) {
      if (unc[field] && (list || []).every(function (x) { return uncHolds(field, x); })) { if ((list || []).length) skipped.push({ field: field, reason: "uncertain: nothing booked" }); return; }
      if (unc[field]) list = (list || []).map(function (x, i) { if (!uncHolds(field, x)) return x; skipped.push({ field: field, i: i, reason: "uncertain: nothing booked (FCKEEP: this item overlaps the uncertain span)" }); return null; });
      (list || []).forEach(function (x, i) {
        if (x === null) return;
        if (held(field, x)) { skipped.push({ field: field, i: i, reason: "held: waits for the «which problem» answer" }); return; }
        var b = bad[field + "#" + i] || bad[field + "#"]; if (b) { drop(field, i, b, x); return; } var r = fn(x, i); if (r) drop(field, i, r, x);
      });
    }
    function one(field, x, nonEmpty, fn) { if (!nonEmpty) return; if (unc[field]) { skipped.push({ field: field, reason: "uncertain" }); return; }
      if (held(field, x)) { skipped.push({ field: field, reason: "held: waits for the «which problem» answer" }); return; } var b = bad[field + "#"]; if (b) { drop(field, "", b); return; } var r = fn(x); if (r) drop(field, "", r); }
    /* ML2_A4: the day a day word of this message counts from — the edited message's own day inside an edit (its at), else today */
    var editOf = str(msg.edit_of), base = today;
    if (flagOn("ML2_A4") && editOf) (ctx.prev || []).forEach(function (pm) { var d0 = pm && str(pm.id) === editOf ? str(pm.at).slice(0, 10) : ""; if (d0.length === 10 && d0.charAt(4) === "-" && d0.charAt(7) === "-") base = d0; });
    function whenOk(w, field, i) {
      if (!w || !w.span) return "";
      if (!G) return "no calendar (a43) to check «when»";
      if (flagOn("ML2_A4")) { var sw = V.sameWeekday ? V.sameWeekday(w.span, base, G) : null;
        if (sw) { if (field) asks.push({ kind: "which", field: str(field), i: i, span: str(w.span), options: sw.slice(), src_msg: mid, why: "A4: a weekday said on that same weekday — today or seven days on" }); return "A4: «" + w.span + "» is " + sw.join("|") + " (said on that weekday): uncertain"; } }
      var r = V.whenCheck(w, base, G); if (!r.ok) return "when «" + w.span + "» is " + (r.isos || []).join("|") + " by the page's calendar, not " + w.iso;
      if (w.hour && !V.hourIn(w.hour, text)) return "hour " + w.hour + " is not in her message";
      return "";
    }
    function whenOf(w) { w = w || {}; var r = w.span && G ? V.whenCheck(w, today, G) : { by: "none" }; return { span: str(w.span), hour: str(w.hour), iso: str(w.iso), by: r.by || "none" }; }
    /* writing order (ml2-gaps, ruling 3a): where a span of hers starts in her message (-1 = not found) */
    var NT = V.norm(text); function posOf(sp) { var x = V.norm(sp); return x ? NT.indexOf(x) : -1; }
    var evPos = {};
    /* a held item of the context (ml2.x5): the completing item keeps the held item's message as its source */
    function heldOf(id) { var o = null; ((ctx.open || {}).held || []).forEach(function (h) { if (h && str(h.id) === str(id)) o = h; }); return o; }

    one("register", out.register, out.register && out.register.value !== "none", function (x) { push("Register", { span: x.span, payload: { value: x.value } }); return ""; });
    one("age", out.age, out.age && out.age.years !== null && out.age.years !== undefined, function (x) { if (!V.hasReading(x.span, x.years)) return "age " + x.years + " is not a reading of its span"; push("Age", { span: x.span, payload: { years: x.years } }); return ""; });
    one("role", out.role, out.role && out.role.value, function (x) { push("Role", { span: x.span, payload: { value: x.value } }); return ""; });
    each("new_problems", out.new_problems, function (p) { push("NewProblem", { span: p.statement_span, payload: { rid: run + "#" + p.key, statement: p.statement_span, kind: p.kind, nat: p.nat, own: p.own } }, p.key); return ""; });
    var dims = {}; ((ctx.open || {}).data || []).forEach(function (d) { dims[d.id] = V.unitDim(d.unit || ""); });
    var vals = {}; ((ctx.open || {}).data || []).forEach(function (d) { vals[d.id] = num(d.value); }); ((ctx.open || {}).calcs || []).forEach(function (c) { vals[c.id] = num(c.result); });
    ((ctx.open || {}).calcs || []).forEach(function (c) { var k = 0, r = c.replaced_by; while (r && own(vals, r) && k++ < 16) { vals[c.id] = vals[r]; r = (((ctx.open || {}).calcs || []).filter(function (y) { return y.id === r; })[0] || {}).replaced_by; } });   // ruling 4: a replaced line's value is the live line's
    var openData = {}; ((ctx.open || {}).data || []).forEach(function (d) { openData[d.id] = d; });
    /* ml2-b1 (G15): a fix of a datum written under a scale word carries that scale (ruling 3b, now for a fix): her bare «170» for the datum
       «160 thousand» reads 170 000. scaleFix(id, span, value, oldSpan) ⇒ null (no carried scale, or her fix has a scale of its own: the usual
       rules), {v} (the value to store), or {why} (two readings stay possible: nothing is stored — the caller drops the item, a retract asks).
       The bare reading is read under the scale only when her words show it: the old number she restates bare equals the datum under it */
    function scaleFix(id, span, value, oldSpan) {
      var d = openData[id]; if (!d || !d.value_span || value === "" || value == null || !isFinite(num(value))) return null;
      var S = V.carried(d.value_span, d.value); if (!S.length) return null;
      var CR = V.carryReadings(span, S); if (!CR.length) return null;
      var n = num(value); if (CR.some(function (x) { return V.numEq(x, n); })) return { v: n };
      if (!V.hasReading(span, value)) return null;
      var os = str(oldSpan), k = null; if (os) S.forEach(function (sc) { if (k == null && V.carryReadings(os, [sc]).some(function (x) { return V.numEq(x, num(d.value)); })) k = sc; });
      if (k != null) return { v: clean(n * k) };
      return { why: "«" + str(span) + "» for «" + str(d.value_span) + "»: " + fmt(n) + " or " + S.map(function (sc) { return fmt(clean(n * sc)); }).join(" or ") + " — the scale is not in her words" };
    }
    var retractOf = {}; (out.retract || []).forEach(function (r) { var t = r.target || {}; if (r.mode === "fix" && t.kind === "datum" && t.id && !own(retractOf, t.id)) retractOf[t.id] = r; });
    each("parts.data", (out.parts || {}).data, function (d) {
      var dsc = d.replaces ? scaleFix(d.replaces, d.value_span, d.value, retractOf[d.replaces] && retractOf[d.replaces].target.old_span) : null;
      if (dsc && dsc.why) return "value of a replacing datum: " + dsc.why;
      if (dsc) d = Object.assign({}, d, { value: fmt(dsc.v) });
      else if (d.value !== "" && !V.hasReading(d.value_span, d.value)) return "value " + d.value + " is not a reading of «" + d.value_span + "»";
      if (d.value_span && !V.spanIn(d.value_span, d.span)) return "value_span is not inside span";
      if (!V.unitIn(d.unit, d.span)) return "unit «" + d.unit + "» is not in her span";
      dims[d.id] = V.unitDim(d.unit || ""); vals[d.id] = num(d.value);
      /* ml2-b1 (G11): a datum that replaces one which a retract of the same message also fixes is the SAME correction — the retract applies it
         (with her fix's unit and scale, or asks); the Datum keeps the link only (no second, no-op fix) */
      var dp = { rid: run + "#" + d.id, name: str(d.name), value: str(d.value), unit: str(d.unit), value_span: str(d.value_span), replaces: str(d.replaces) };
      if (d.replaces && own(retractOf, d.replaces) && !unc.retract) dp.fixed_by = "retract";
      push("Datum", { span: d.span, payload: dp }, d.problem_ref);
      return "";
    });
    /* ruling 3a: the same-message fixes of a datum or a calc value, in her writing order — a line is checked on the values her message has
       given by the time she writes it (a fix written before it applies, one written after does not) */
    var fixes = [];
    if (!unc.retract) (out.retract || []).forEach(function (r, i) {
      var t = r.target || {}; if (r.mode !== "fix" || bad["retract#" + i] || bad["retract#"] || (t.kind !== "datum" && t.kind !== "calc") || !t.id) return;
      var fr = r.fix_range || {}, isR = str(fr.lo) !== "" || str(fr.hi) !== "", v = NaN;
      var fsc = t.kind === "datum" && !isR ? scaleFix(t.id, r.fix_span, r.fix_value, t.old_span) : null;
      if (isR) v = NaN;   // a range has no single value: a line on it cannot be checked on one
      else if (fsc) { if (fsc.why) return; v = fsc.v; }
      else if (r.fix_value !== "" && r.fix_value != null && V.hasReading(r.fix_span, r.fix_value)) { var cv = EV.fixNum(V, r.fix_span, r.fix_value, t.kind === "datum" && openData[t.id] ? str(openData[t.id].unit) : ""); if (!cv) return; v = cv.v; }
      else return;
      fixes.push({ pos: posOf(r.span), id: str(t.id), v: v });
    });
    function valAt(id, p) { var v = vals[id]; fixes.forEach(function (f) { if (f.id === id && f.pos >= 0 && p >= 0 && f.pos < p) v = f.v; }); return v; }
    /* ruling 3b: the scales her operands carry as she wrote them (V50.carried over the operand's written span) */
    var spans = {}; ((ctx.open || {}).data || []).forEach(function (d) { spans[d.id] = str(d.value_span); }); ((ctx.open || {}).calcs || []).forEach(function (c) { spans[c.id] = str(c.result_span); });
    ((out.parts || {}).data || []).forEach(function (d) { spans[d.id] = str(d.value_span); });
    function scalesOf(ins) { var o = []; (ins || []).forEach(function (id) { if (id.indexOf("lit:") === 0 || !spans[id]) return; V.carried(spans[id], vals[id]).forEach(function (S) { if (o.indexOf(S) < 0) o.push(S); }); }); return o.sort(function (a, b) { return a - b; }); }
    each("calc", out.calc, function (c) {
      var pc = posOf(c.span), ins = (c.inputs || []).map(lid), v = (c.inputs || []).map(function (id) { return id.indexOf("lit:") === 0 ? Number(id.slice(4)) : valAt(id, pc); });
      try { V.evalExpr(c.expr, v.map(function (x) { return isFinite(x) ? x : 0; })); } catch (e) { return "expr: " + e.message; }
      var dc = V.dimCheck(c.expr, (c.inputs || []).map(function (id) { return dims[id] || ""; })); if (!dc.ok) return "units mixed in a sum: " + dc.conflicts.join(", ");
      var CR = c.result !== "" && c.result_span ? V.carryReadings(c.result_span, scalesOf(c.inputs)) : [];
      if (c.result !== "" && c.result_span && !V.hasReading(c.result_span, c.result) && !CR.some(function (x) { return V.numEq(x, num(c.result)); })) return "result " + c.result + " is not a reading of «" + c.result_span + "»";
      /* the rounding step reads her VERIFIED sign of approximation (ap), never the model's flag alone (ml2-gaps2, coordinator ruling on Q1) */
      var ap = V.approxOk(c, out, ctx), cc = V.calcCheck(Object.assign({}, c, { approx: ap }), v), res = str(c.result), said = "", carried = 0;
      // 3b: her bare number is ✓ when its reading under a scale her operands carry is EXACT; the STORED value is that reading
      if (c.result !== "" && isFinite(cc.value) && !(cc.ok && cc.exact)) { var hit = CR.filter(function (x) { return V.numEq(x, cc.value); })[0];
        /* ruling Q2 (ml2-gaps2): or its correct rounding under that carried scale (R1: half of her last non-zero digit's place × the scale) */
        if (hit == null && !cc.ok) hit = V.carryRound(c.result_span, scalesOf(c.inputs), cc.value);
        if (hit != null && !V.numEq(hit, num(c.result))) { said = res; res = fmt(clean(hit)); carried = clean(hit / num(c.result)); cc = V.calcCheck({ expr: c.expr, result: res, result_span: str(c.result_span), approx: ap }, v); } }
      vals[c.id] = res !== "" ? num(res) : cc.value; spans[c.id] = str(c.result_span);
      var pl = { rid: run + "#" + c.id, expr: c.expr, inputs: ins, result: res, result_span: str(c.result_span), approx: ap, approx_span: ap ? str(c.approx_span) : "", replaces: str(c.replaces) };
      if (said) { pl.said = said; pl.carried = carried; }
      /* ml2-gaps2 (STATE ruling Q1 of «ml2-gaps DONE»): the line is judged on the input values she HAD when she wrote it — derive.vals keeps
         them (one per input, "" = no value then); the fold judges the line on these, and a later change of an input makes it stale, never ✗ */
      push("Calc", { span: c.span, payload: pl, derive: { inputs: ins, result: res, expr: c.expr, vals: v.map(function (x) { return isFinite(x) ? fmt(clean(x)) : ""; }) } }, c.problem_ref); evPos[events[events.length - 1].id] = pc;
      // R1: a correct rounding at her last digit is ok (exact:false, no question). A wrong line keeps her numbers (ok:false); it asks ONE
      // closed question only when it feeds a result or a verdict of this message — otherwise the ✗ stays on her line and nothing is asked
      if (c.result !== "" && !cc.ok && v.every(function (x) { return isFinite(x); })) {
        if (EV.feeds(out, c.id)) asks.push({ kind: "round", field: "calc", i: String(c.id), span: str(c.span), src_msg: mid, why: cc.reason });
        else skipped.push({ field: "calc", i: String(c.id), reason: "a wrong line kept with her numbers (ok:false); it feeds no result or verdict, so no question: " + cc.reason });
      }
      return "";
    });
    each("results", out.results, function (r, i) {
      if (r.value !== "" && !V.hasReading(r.span, r.value)) return "result value is not a reading of its span";
      // ST prep (STATE ruling Q3 of «ml2-s6 DONE»): a result that IS the value of one of her calcs is derived from it — her stated result goes
      // stale when an input of that calc is corrected, by reachability over this edge (never by digits); a take-back restores it
      var cid = r.calc_id ? lid(r.calc_id) : "";
      push("Result", { span: r.span, payload: { rid: run + "#r" + (i + 1), kind: r.kind, value: str(r.value), step: str(r.step), text: str(r.span), calc_id: cid },
        derive: cid ? { inputs: [cid], result: str(r.value), expr: "" } : null }, r.problem_ref); return "";
    });
    each("steps", out.steps, function (s) { push("Step", { span: s.span, payload: { step_id: s.step_id, done: s.done, text: "" } }, s.problem_ref); return ""; });   // ml2.x6: every report item names its problem
    each("check", out.check, function (c) { push("Check", { span: c.span, payload: {} }, c.problem_ref); return ""; });
    one("stuck", out.stuck, out.stuck && out.stuck.value === true, function (x) { push("Stuck", { span: x.span, payload: { value: true } }, x.problem_ref); return ""; });
    /* ml2.x5 (ruling 2): an item with held_id completes a held item — it is booked with the HELD item's message as its source (its words are
       that message's, checked by V50 against the held span); its when is her new message's (when_msg) */
    function heldSrc(x) { if (!x || !x.held_id) return null; var h = heldOf(x.held_id); return h ? { src_msg: str(h.msg_id), held_id: str(h.id) } : null; }
    each("plans", out.plans, function (p, i) {
      var w = whenOk(p.when, "plans", i); if (w) return w;
      var hs = heldSrc(p), pl = { rid: run + "#pl" + (i + 1), text: str(p.what_span || p.span), when: whenOf(p.when), repeat: copy(p.repeat || { per: "", n: 0 }), same_as: str(p.same_as), on_guess: str(p.on_guess), step_id: str(p.step_id) };
      if (hs) { pl.held_id = hs.held_id; pl.when_msg = mid; }
      push("Plan", Object.assign({ span: p.span, payload: pl }, hs ? { src_msg: hs.src_msg } : {}), p.problem_ref);
      return "";
    });
    var closed = [];   // R2: the spans of this message's verified closes (a past item for the same words would be a second row)
    function closeWhen(w, field, i) { var r = whenOk(w, field, i); if (r) return r; var iso = str(w && w.iso); return iso && !/^[a-z]/.test(iso) && today && iso > today ? "a close dated after today" : ""; }
    /* ml2-b2 (ruling Q4c): a close names ONE record by id; when her words fit another open record she could be closing (an open plan or an
       open deadline) at least as well (V50.namesApart: no word of hers tells the named one from it), the page does not take the model's pick —
       nothing is closed (a hold) and ONE «which?» question. A record this output closes by another item is no rival */
    var openClosable = ((ctx.open || {}).plans || []).filter(function (x) { return x && x.id; }).map(function (x) { return { id: str(x.id), text: str(x.text) }; })
      .concat(((ctx.open || {}).deadlines || []).filter(function (x) { return x && x.id; }).map(function (x) { return { id: str(x.id), text: str(x.what || x.text) }; }));
    var closedIds = []; (out.plan_done || []).forEach(function (q) { closedIds.push(str(q.plan_id)); }); (out.deadline_done || []).forEach(function (q) { closedIds.push(str(q.deadline_id)); });
    function fitsTwo(field, i, span, id) {
      var me = openClosable.filter(function (x) { return x.id === str(id); })[0]; if (!me || openClosable.length < 2) return false;
      var others = closedIds.filter(function (x, k) { return x === str(id) ? false : true; });
      var riv = V.namesApart(span, me.text, openClosable.filter(function (x) { return x !== me && others.indexOf(x.id) < 0; }).map(function (x) { return x.text; }));
      if (!riv.length) return false;
      skipped.push({ field: field, i: i, reason: "held (Q4c): «" + str(span) + "» fits " + (riv.length + 1) + " open records — nothing closed, never picked" });
      asks.push({ kind: "which", field: field, i: String(i), span: str(span), options: [me.text].concat(riv), src_msg: mid, why: "her words fit more than one open record" });
      return true;
    }
    /* ml2-b4 (ML2_A13): one close / verdict per target in one output — the first item is the record, a second one of the same id books
       nothing (no question: the target is closed by the first) */
    var closeSeen = {}, shown13 = EV.shownQuestions(ctx);
    /* ml2-b4 (ML2_A13, r34 tD2 t15 of run b4a): a direct close / verdict whose words ARE an answer of this output to a page question that is
       NOT the one shown right before (Q4a holds that answer) is the same act as that held answer — held with it, never booked around it */
    function answerHeld(field, i, span) {
      var hit = null; (out.answers || []).forEach(function (a) { if (hit || !a || own(shown13, str(a.question_id))) return;
        var sa = str(a.span), sv = str(a.value_span), sp = str(span);
        if (sp && ((sa && (V.spanIn(sa, sp) || V.spanIn(sp, sa))) || (sv && V.spanIn(sp, sv)))) hit = a; });
      if (!hit) return false;
      /* ml2-b10 (ML2_A13D, run-5 s31 t12): her verdict + her answer to the parked card about the SAME forecast, nothing changed since the card */
      var d10 = field === "fcast_verdict" && flagOn("ML2_A13D") && fvIt7 ? a13dOk(fvIt7, hit) : "";
      if (d10) { a13q[i] = str(hit.question_id); skipped.push({ field: field, i: i, reason: "A13D: these words answer " + str(hit.question_id) + " (parked) — " + d10 + " — her verdict, booked; the card closes" }); return false; }
      /* ml2-b7 (ML2_A13B, tD2 t16): a VERDICT whose words name its forecast (a number of it, or a word of 4 letters or more of it) and share a
         number or such a word with the quote of the card it answers is her direct verdict on that card's forecast — booked, the card closed */
      if (field === "fcast_verdict" && flagOn("ML2_A13B") && fvIt7 && a13bOk(fvIt7, hit)) { a13q[i] = str(hit.question_id);
        skipped.push({ field: field, i: i, reason: "A13B: these words answer " + str(hit.question_id) + " (not the card shown right before) and name the forecast «" + V.fcText(ctx, fvIt7.fc_id) + "» of that card — her direct verdict, booked; the card closes" }); return false; }
      skipped.push({ field: field, i: i, reason: "A13: these words are the answer to " + str(hit.question_id) + ", which is not the page question shown right before (held, Q4a) — the close is held with it" });
      if (field === "fcast_verdict" && fvIt7 && flagOn("ML2_FCHELDV")) heldV.push({ fc_id: str(fvIt7.fc_id), q: V.fcText(ctx, fvIt7.fc_id), span: str(span), outcome: str(fvIt7.outcome), why: "a13" });   // ml2-b10: never silent
      return true;
    }
    var a13q = {}, fvIt7 = null;
    var same7 = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
    var names7 = function (sp, ft) { var sr = V.readings(sp), sw = V.words(sp).filter(function (w) { return w.length >= 4; });
      return V.readings(ft).some(function (F) { return sr.some(function (x) { return V.numEq(x, F); }); }) || V.words(ft).some(function (w) { return w.length >= 4 && sw.some(function (x) { return same7(w, x); }); }); };
    function a13bOk(f, a) { var sp = str(f.span), ft = V.fcText(ctx, f.fc_id); if (!sp || !ft) return false;
      /* ml2-b8 (ML2_A13C, the real-model probe of run-4 tD2 t16): the model may give her verdict as a narrow span («43 means miss for me») of
         a sentence that names the forecast («about the cost: 43 means miss for me, my cap was 40») — her SENTENCE that holds the span names it */
      if (!names7(sp, ft)) { var se8 = flagOn("ML2_A13C") ? V.sentenceOf(text, sp) : ""; if (!se8 || !V.spanIn(sp, se8) || !names7(se8, ft)) return false; }
      var q = ((ctx.open || {}).questions || []).filter(function (x) { return x && str(x.id) === str(a.question_id); })[0], qq = q ? V.quoteIn(str(q.text)) : "";
      if (!qq) return false; var qr = V.readings(qq), qw = V.words(qq).filter(function (w) { return w.length >= 4; });
      return V.readings(sp).some(function (x) { return qr.some(function (y) { return V.numEq(x, y); }); }) || V.words(sp).some(function (w) { return w.length >= 4 && qw.some(function (x) { return same7(w, x); }); }); }
    /* ml2-b10 (ML2_A13D): ⇒ why (non-empty) when the held answer's card (a) is the only open page question and the last one shown, and every
       message of hers since it was shown is the same text again or booked nothing; (b) carries the verdict's own forecast; (c) is not refused */
    function a13dOk(f, a) {
      var Q10 = meta.q51 || null, qid = str(a.question_id), q = Q10 && Q10.qs ? Q10.qs.filter(function (x) { return x && str(x.id) === qid; })[0] : null; if (!q) return "";
      var cf = str((q.vars || {}).fc_id); if (!cf || cf !== str(f.fc_id)) return "";
      var vv = str(a.value); if (vv === "no" || vv === "skip") return "";
      var OQ = ((ctx.open || {}).questions || []).filter(function (x) { return x && (str(x.status) === "open" || str(x.status) === "parked"); }), lq = (ctx.open || {}).last_question;
      if (OQ.length !== 1 || str(OQ[0].id) !== qid || !lq || str(lq.id) !== qid) return "";
      var ak = q.asked || [], at = ak.length ? str(ak[ak.length - 1].turn) : "", P = ctx.prev || [], k = -1; P.forEach(function (m, j) { if (m && str(m.id) === at) k = j; });
      if (k < 0 || k === P.length - 1) return "";
      var src = V.norm(str(P[k].text)), mids = P.slice(k + 1);
      var still = mids.every(function (m) { return V.norm(str(m.text)) === src || !(meta.log || []).some(function (e) { return e && str(e.src_msg) === str(m.id); }); });
      if (!still) return "";
      return "the only open card, nothing changed since it was shown (" + mids.map(function (m) { return str(m.id); }).join(", ") + "), and it is about the verdict's own forecast «" + V.fcText(ctx, cf) + "»"; }
    function secondClose(field, i, id, span) {
      if (!flagOn("ML2_A13")) return false;
      if (answerHeld(field, i, span)) return true;
      var k = field + "|" + str(id); if (!str(id)) return false;
      if (!own(closeSeen, k)) { closeSeen[k] = i; return false; }
      skipped.push({ field: field, i: i, reason: "A13: a second close of " + str(id) + " in one output (item " + closeSeen[k] + " is the record) — nothing booked, no question" }); return true;
    }
    each("plan_done", out.plan_done, function (p, i) {
      if (secondClose("plan_done", i, p.plan_id, p.span)) return "";
      if (fitsTwo("plan_done", i, p.span, p.plan_id)) return "";
      var w = closeWhen(p.when, "plan_done", i); if (w) return w;
      push("PlanDone", { span: p.span, payload: { plan_id: p.plan_id, done: p.done !== false, when: whenOf(p.when) } }); closed.push(str(p.span)); return "";
    });
    each("deadlines", out.deadlines, function (d, i) {
      var w = whenOk(d.when, "deadlines", i); if (w) return w;
      var hs = heldSrc(d), pd = { rid: run + "#dl" + (i + 1), what: str(d.what_span || d.span), when: whenOf(d.when), replaces: str(d.replaces) };
      if (hs) { pd.held_id = hs.held_id; pd.when_msg = mid; }
      push("Deadline", Object.assign({ span: d.span, payload: pd }, hs ? { src_msg: hs.src_msg } : {}), d.problem_ref); return "";
    });
    each("deadline_done", out.deadline_done, function (d, i) {
      if (secondClose("deadline_done", i, d.deadline_id, d.span)) return "";
      if (fitsTwo("deadline_done", i, d.span, d.deadline_id)) return "";
      var w = closeWhen(d.when, "deadline_done", i); if (w) return w;
      push("DeadlineDone", { span: d.span, payload: { deadline_id: d.deadline_id, how: d.how === "cancelled" ? "cancelled" : "done", when: whenOf(d.when), outcome: str(d.outcome && d.outcome.span) } }); closed.push(str(d.span)); return "";
    });
    each("past", out.past, function (p) {
      if (p.span && closed.some(function (c) { return c && (V.spanIn(p.span, c) || V.spanIn(c, p.span)); })) return "R2: the close of an open plan / deadline in this message is the record; a past item for the same words would be a second row";
      var w = whenOk(p.when); if (w) return w;
      var piso = str(p.when && p.when.iso); if (piso && !/^[a-z]/.test(piso) && today && piso > today) return "a past act after today";
      push("Past", { span: p.span, payload: { when: whenOf(p.when) } }, p.problem_ref); return "";
    });
    /* ml2-b6 (ML2_FCONE, s01 t4): items that share ONE confidence (the same p_span and p, the p_span written once in her message) inside ONE
       sentence of hers whose words name a count equal to their number are ONE forecast — her sentence is its claim (the model's own spans,
       the page's count of punctuation, numerals and occurrences) */
    var fcList = out.fcast;
    if (flagOn("ML2_FCONE") && (out.fcast || []).length >= 2) { var grp = {}, nt0 = V.norm(text);
      (out.fcast || []).forEach(function (f, i) { var ps = str(f && f.p_span); if (!ps || !str(f.span) || (f.outcome && str(f.outcome.verdict))) return; (grp[ps + "|" + str(f.p)] = grp[ps + "|" + str(f.p)] || []).push(i); });
      var merged = {}, repl = {};
      Object.keys(grp).forEach(function (k) { var ix = grp[k]; if (ix.length < 2) return; var f0 = out.fcast[ix[0]], np = V.norm(str(f0.p_span));
        if (nt0.split(np).length - 1 !== 1 || ix.some(function (j) { return own(bad, "fcast#" + j) || own(bad, "fcast#"); })) return;
        var se = V.sentences(text).filter(function (x) { return ix.every(function (j) { return V.spanIn(str(out.fcast[j].span), x); }); })[0]; if (!se) return;
        var claim = V.sentenceOf(text, str(out.fcast[ix[0]].span)); if (!V.spanIn(claim, se) && !V.spanIn(se, claim)) return;
        if (!V.readings(claim).some(function (v) { return v === ix.length; })) return;
        var dues = ix.map(function (j) { var d = out.fcast[j].due || {}; return str(d.span) + "|" + str(d.iso); }); if (dues.some(function (d) { return d !== dues[0]; })) return;
        repl[ix[0]] = Object.assign({}, f0, { span: claim }); ix.slice(1).forEach(function (j) { merged[j] = ix[0]; });
        skipped.push({ field: "fcast", i: ix.join("+"), reason: "FCONE: one sentence, one confidence «" + str(f0.p_span) + "», a count of " + ix.length + " — ONE forecast «" + claim + "» (the model gave " + ix.length + " items)" }); });
      if (Object.keys(repl).length) fcList = (out.fcast || []).map(function (f, i) { return own(merged, i) ? null : own(repl, i) ? repl[i] : f; });
    }
    each("fcast", fcList, function (f, i) {
      if (!V.pOk(f.p, f.p_span, f.span)) return "p " + f.p + " is not a confidence reading outside the outcome";
      /* ml2-b4 (FCKEEP, r34 dB1 t13 / pwC2 t29): a confidence with NO claim words of hers in this message («65 percent» answering the coach) is no
         wordless forecast — held as uncertain (quiet: no page question, the coach asked for it); completing an earlier claim needs fcast.held_id (x7) */
      if (flagOn("ML2_FCKEEP") && !str(f.span)) {
        skipped.push({ field: "fcast", i: i, reason: "FCKEEP: a confidence «" + str(f.p_span) + "» with no claim of hers in this message — no wordless forecast; held as uncertain (a quiet hold: she answered the coach, who has it)" });
        return ""; }
      /* ml2-b5 (ML2_FCCAL): a period due is read as the page's DATE readers read it (V50.periodDue); a day the calendar reads as ONE day is
         booked on that day whatever the model wrote (oA1 t3: the model 2027-01-19, the page 2027-01-20 — the due is no longer dropped) */
      var calBy = "";
      if (flagOn("ML2_FCCAL") && f.due && f.due.span && G) { var pd = V.periodDue(f.due.span, base, G);
        if (pd) { if (str(f.due.iso) !== pd) skipped.push({ field: "fcast", i: i, reason: "FCCAL: due «" + f.due.span + "» read by the page's calendar as " + pd + " (the model said " + str(f.due.iso) + ")" }); f = Object.assign({}, f, { due: Object.assign({}, f.due, { iso: pd }) }); calBy = "page"; }
        else { var rc = V.whenCheck(f.due, base, G); if (rc.inGrammar && !rc.ok && (rc.isos || []).length === 1) { skipped.push({ field: "fcast", i: i, reason: "FCCAL: due «" + f.due.span + "» is " + rc.isos[0] + " by the page's calendar (the model said " + str(f.due.iso) + ") — the page's day is booked" }); f = Object.assign({}, f, { due: Object.assign({}, f.due, { iso: rc.isos[0] }) }); calBy = "page"; } } }
      /* ml2-b4 (FCKEEP, f29_183): «unresolved» is no competing day — when the page's calendar reads her due as exactly one day, that day is booked */
      if (flagOn("ML2_FCKEEP") && f.due && f.due.span && str(f.due.iso) === "unresolved" && G) { var rr = V.whenCheck(f.due, base, G);
        if (rr.inGrammar && !rr.ok && (rr.isos || []).length === 1) { f = Object.assign({}, f, { due: Object.assign({}, f.due, { iso: rr.isos[0] }) }); skipped.push({ field: "fcast", i: i, reason: "due «" + f.due.span + "» read by the page's calendar as " + rr.isos[0] + " (the model said unresolved)" }); } }
      var w = whenOk(f.due, "fcast", i);
      /* ml2-b4 (FCKEEP, r34 dB3 t3 of run b4b): a due the page cannot confirm costs the DUE, never her forecast — booked with no day (the claim
         and her p are hers; the due is the reversible part), the refused day logged */
      if (w && flagOn("ML2_FCKEEP") && !/^A4: /.test(w)) { skipped.push({ field: "fcast", i: i, reason: "FCKEEP: the due is not booked (" + w + "); the forecast is" }); f = Object.assign({}, f, { due: { span: "", hour: "", iso: "" } }); w = ""; }
      if (w) return w;
      /* ml2.x5 (ruling 5): a forecast told together with its outcome — booked settled at once; the outcome span is checked like every span */
      var oc = f.outcome || {}; if (!!str(oc.span) !== !!str(oc.verdict)) return "an outcome needs both her words and a verdict (outcome.span / outcome.verdict)";
      /* ml2-b8 (ML2_FCUPD, run-4 s31 t8 «aha: if $k\ge5$, $2(k-2)=2k-4>k$. so I split it. 70 percent.»): a new forecast whose claim is a step
         of her working in this same output (its span and a results / calc / steps / check span of the output inside one another), or that
         restates an open forecast (its words and that row's inside one another), is no new forecast: her confidence goes to that row in
         place — the restated row, else the ONE open row, else the one open row her previous message re-rated or booked (the store's log);
         none told apart ⇒ nothing booked, ONE «which forecast?» card. The same p again changes nothing */
      if (flagOn("ML2_FCUPD") && str(f.span)) { var sp8 = str(f.span), io8 = function (a) { a = str(a); return !!a && (V.spanIn(a, sp8) || V.spanIn(sp8, a)); };
        var work8 = []; ["results", "calc", "steps", "check"].forEach(function (k) { (Array.isArray(out[k]) ? out[k] : []).forEach(function (y) { if (y && io8(y.span)) work8.push(k); }); });
        var rest8 = openFc.filter(function (x) { return io8(x.text || x.q); });
        if (work8.length || rest8.length) { var tg8 = rest8.length === 1 ? rest8[0] : null, how8 = rest8.length === 1 ? "it restates" : "";
          if (!tg8 && !rest8.length && openFc.length === 1) { tg8 = openFc[0]; how8 = "the one open forecast"; }
          if (!tg8 && !rest8.length) { var pv8 = (ctx.prev || []).length ? str(ctx.prev[ctx.prev.length - 1].id) : "", ids8 = [];
            (meta.log || []).forEach(function (e) { var pl = e && e.payload || {}; if (!pv8 || !e) return; var id = e.kind === "ForecastUpdate" && str(e.src_msg) === pv8 ? str(pl.fc_id) : e.kind === "Forecast" && (str(e.src_msg) === pv8 || str(pl.p_msg) === pv8) ? str(pl.rid) : "";
              if (id && ids8.indexOf(id) < 0) ids8.push(id); });
            var pr8 = openFc.filter(function (x) { return ids8.indexOf(str(x.id)) >= 0; }); if (pr8.length === 1) { tg8 = pr8[0]; how8 = "her previous message re-rated it"; } }
          var why8 = "«" + sp8 + "» " + (work8.length ? "is a step of her working in this message (" + work8.join(", ") + ")" : "restates an open forecast");
          if (!tg8) { var cs8 = (rest8.length ? rest8 : openFc).map(function (x) { return str(x.text || x.q); });
            skipped.push({ field: "fcast", i: i, reason: "FCUPD: " + why8 + " — no new forecast; which row her " + str(f.p_span) + " is for is not told apart: nothing booked, ONE card" });
            if (cs8.length >= 2) asks.push({ kind: "which", field: "fcast_update", i: i, span: str(f.p_span) || sp8, options: cs8, src_msg: mid, page8: true, why: "FCUPD: a confidence with no claim of its own — which forecast?" });
            return ""; }
          if (tg8.p != null && V.numEq(Number(tg8.p), Number(f.p))) { skipped.push({ field: "fcast", i: i, reason: "FCUPD: " + why8 + " — her " + str(f.p_span) + " is the p «" + str(tg8.text || tg8.q) + "» already has: nothing changes" }); return ""; }
          skipped.push({ field: "fcast", i: i, reason: "FCUPD: " + why8 + " — no new forecast; her " + str(f.p_span) + " updates «" + str(tg8.text || tg8.q) + "» (" + str(tg8.id) + ", " + how8 + ") in place" });
          push("ForecastUpdate", { span: str(f.p_span), payload: { fc_id: str(tg8.id), p: f.p, p_span: str(f.p_span) } }); return ""; } }
      var pf = { rid: run + "#fc" + (i + 1), q: str(f.span), p: f.p, p_span: str(f.p_span), due: whenOf(f.due) };
      /* ml2-b10 (ML2_FCSUBJ, run-5 dB2 t2 «حدودِ ۶٫۵ بشه» of «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه»): a claim span that starts inside her clause is
         widened to the clause start for what she reads (row.subj: the 🎯 lines, the coach's 🎯 context) — never over another item's words
         (another forecast's span or confidence, this one's confidence or due); the verified span stays the claim (row.q) */
      if (flagOn("ML2_FCSUBJ")) { var oth10 = [str(f.p_span), str((f.due || {}).span)]; (out.fcast || []).forEach(function (x) { if (x && x !== f) { oth10.push(str(x.span)); oth10.push(str(x.p_span)); } });
        var w10 = EV.subjWiden(V, text, str(f.span), oth10);
        if (w10 !== pf.q) { skipped.push({ field: "fcast", i: i, reason: "FCSUBJ: the claim «" + pf.q + "» starts inside her clause — shown as «" + w10 + "» (the verified span stays the claim)" }); pf.subj = w10; } }
      if (calBy && pf.due.iso) pf.due.by = calBy;
      /* ml2-b8 (ML2_FCREAD3, run-4 s32 t3 «50 percent sure the ads' share reaches 30 percent»): a new forecast that states again a HELD percent
         (context.held, field fcast: its percent is a number of this claim, not her p, and a word of 4 letters or more of the held words is one
         of its words) completes that hold — the hold resolves, and a claim with no due of its own keeps the one day the page's calendar reads in
         the held words (her «by the end of the month») */
      if (flagOn("ML2_FCREAD3")) { var hs8 = ((ctx.open || {}).held || []).filter(function (h) { if (!h || str(h.field) !== "fcast") return false; var hp = V.percents(str(h.span)).map(function (x) { return x.v; });
          var on = hp.filter(function (v) { return V.hasReading(str(f.span), v) && !V.numEq(v, Number(f.p)); }); if (!on.length) return false;
          var hw = V.words(str(h.span)).filter(function (w) { return w.length >= 4 && !V.unitDim(w); }), fw = V.words(str(f.span));
          return hw.some(function (w) { return fw.some(function (x) { return x === w || (x.length >= 4 && (x.indexOf(w) === 0 || w.indexOf(x) === 0)); }); }); });
        if (hs8.length === 1) { var h8 = hs8[0]; pf.held_id = str(h8.id);
          if (!pf.due.iso && G) { var rh8 = V.calReadings(str(h8.span), base, G), ish8 = (rh8.isos || []).filter(function (d) { return !base || d >= base; });
            if (rh8.inGrammar && ish8.length === 1) pf.due = { span: "", hour: "", iso: ish8[0], by: "page" }; }
          skipped.push({ field: "fcast", i: i, reason: "FCREAD3: «" + str(f.span) + "» states again the held «" + str(h8.span) + "» (" + str(h8.id) + ") — it completes that hold" + (pf.due.iso ? ", due " + pf.due.iso : "") }); } }
      if (oc.verdict) pf.outcome = { span: str(oc.span), verdict: str(oc.verdict) };
      push("Forecast", { span: f.span, payload: pf }, f.problem_ref); return "";
    });
    /* ml2-b5 (ML2_FCOMIT, s20 t2 / s32 t1 — the f28_160 class): in a message where she states forecasts (an fcast item, or an uncertain one),
       a percent she wrote that NO booking item of the output reads (no span or p_span of any field but others[] holds that number — the model
       filed both run cases as others[] «narration» / «aside») is never silently lost: held
       as an uncertain forecast with its own segment of her message (a Hold, so the next contexts list it in held) — a quiet hold, no page
       question (no rise in closed questions; the coach may ask). The page reads only numerals, the percent sign / word and punctuation */
    if (flagOn("ML2_FCOMIT") && ((out.fcast || []).length || (out.uncertain || []).some(function (u) { return u && u.field === "fcast"; }))) {
      /* the strings of every booking field (others[] is no booking: a look-alike the model set aside is still a percent no item books) */
      /* ml2-b8 (ML2_FCREAD3, run-4 s32 t1): a guess (F12: no forecast, no confidence) reads no percent as her confidence either — a percent
         that only a guess item holds is still a percent no booking item reads (the model filed «and 30 percent by the end of the month from
         ads» as a guess: the two-readings check must not go silent) */
      var noRead8 = flagOn("ML2_FCREAD3") ? { others: 1, guess: 1 } : { others: 1 };
      var strsO = []; (function walk(v) { if (typeof v === "string") { if (v && V.spanIn(v, text)) strsO.push(v); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") Object.keys(v).forEach(function (k) { if (!own(noRead8, k)) walk(v[k]); }); })(out);
      var seenO = {};
      V.percents(text).forEach(function (pc) {
        if (strsO.some(function (x) { return V.hasReading(x, pc.v); }) || seenO[pc.seg]) return; seenO[pc.seg] = true;
        skipped.push({ field: "fcast", i: "omit", reason: "FCOMIT: «" + pc.seg + "» holds a percent (" + pc.v + ") that no item of this output reads — held as an uncertain forecast (a share or a confidence?); a quiet hold, kept with her words" });
        if (!own(bad, "uncertain#")) holds.push({ field: "fcast", span: pc.seg, options: ["confidence", "share"] });
        /* ml2-b6 (ML2_FCREAD2, s20 t2 / s32 t1): the two readings are hers to choose — ONE closed question unless the coach asks the same */
        if (flagOn("ML2_FCREAD2")) { if (V.asksSame(str(ctx.reply), pc.seg, "")) skipped.push({ field: "fcast", i: "omit", reason: "FCREAD2: the coach's reply already asks about «" + pc.seg + "» — no page question" });
          else asks.push({ kind: "which", field: "fcast", span: pc.seg, options: ["confidence", "share"], src_msg: mid, why: "FCREAD2: «" + pc.seg + "» — is " + pc.v + " percent her confidence, or the share the forecast is about? (held)" }); }
      });
    }
    each("fcast_update", out.fcast_update, function (f) { if (!V.pIn(f.p, f.p_span)) return "p is not a reading of p_span"; push("ForecastUpdate", { span: f.p_span, payload: { fc_id: f.fc_id, p: f.p, p_span: str(f.p_span) } }); return ""; });
    /* ml2-b2 (ruling Q4b, C120): an APPROXIMATE forecast (approx_span: the forecast's own sign of approximation, checked inside its text by
       V50.checkSpans) whose words give no tolerance cannot be settled by an outcome number that is not its number («about 50» against «53»)
       is neither hit nor miss by its words. No verdict is booked; settling is irreversible ⇒ ONE closed question. Her confidence restated
       («that 70 percent forecast of mine») is the forecast's p, not an outcome number. An exact or bounded forecast is compared by the model as before */
    var fcOf = {}; ((ctx.open || {}).fcasts || []).forEach(function (x) { if (x && x.id != null) fcOf[str(x.id)] = x; });
    var replyAsks0 = V.asks(str(ctx.reply));
    /* ml2-b5 (ML2_FCTOL): the open / parked page hit / miss question (kind which on a forecast verdict) whose quoted span holds one of these numbers */
    function tolQ(nums) { var hit = "";
      ((ctx.open || {}).questions || []).forEach(function (q) { if (hit || !q || str(q.kind) !== "which" || !(str(q.status) === "open" || str(q.status) === "parked")) return;
        var t = str(q.text), a = t.indexOf("\u00ab"), b = t.indexOf("\u00bb", a + 1); if (a < 0 || b < 0 || !/hit/.test(t) || !/miss/.test(t)) return;
        var rq = V.readings(t.slice(a + 1, b)); if (nums.some(function (x) { return rq.some(function (y) { return V.numEq(x, y); }); })) hit = str(q.id); });
      return hit; }
    /* ml2-b7 (ML2_FCTOL3): her tolerance rulings read from uncertain verdicts (see tolUnc7) — booked; a page hit / miss card on her number closes */
    tol3.forEach(function (t7) { var aq = flagOn("ML2_FCTOL") ? tolQ(t7.on) : ""; push("Verdict", { span: t7.span, payload: Object.assign({ fc_id: t7.fc_id, outcome: t7.outcome, tol: { t: t7.tol.t, rel: t7.tol.rel, o: t7.tol.o } }, aq ? { answers_q: aq } : {}) }); });
    /* ml2-b7 (ML2_FCBIND, s31 t13): ONE verdict span bound to several open forecasts — her words name no count of that many ⇒ the ONE row her
       span names (a number or a word of 4 letters or more of it) is the verdict's; none or several ⇒ nothing settled, ONE «which forecast?» card */
    var fvList = out.fcast_verdict;
    if (flagOn("ML2_FCBIND") && (out.fcast_verdict || []).length >= 2) { var gb = {};
      (out.fcast_verdict || []).forEach(function (f, i) { if (f && str(f.span) && str(f.fc_id)) (gb[V.norm(str(f.span))] = gb[V.norm(str(f.span))] || []).push(i); });
      var drop7 = {};
      Object.keys(gb).forEach(function (k) { var ix = gb[k], ids = ix.map(function (j) { return str(out.fcast_verdict[j].fc_id); }).filter(function (x, n, a) { return a.indexOf(x) === n; });
        if (ids.length < 2) return; var sp = str(out.fcast_verdict[ix[0]].span);
        if (V.readings(sp).some(function (v) { return v === ids.length; })) return;   // her words name the count («both came true»)
        var nm = ix.filter(function (j) { return names7(sp, V.fcText(ctx, out.fcast_verdict[j].fc_id)); });
        var nmIds = nm.map(function (j) { return str(out.fcast_verdict[j].fc_id); }).filter(function (x, n, a) { return a.indexOf(x) === n; });
        if (nmIds.length === 1) { ix.forEach(function (j) { if (str(out.fcast_verdict[j].fc_id) !== nmIds[0]) drop7[j] = true; });
          skipped.push({ field: "fcast_verdict", i: ix.join("+"), reason: "FCBIND: one verdict «" + sp + "» on " + ids.length + " forecasts — her words name only " + nmIds[0] + "; the others are not settled" }); return; }
        ix.forEach(function (j) { drop7[j] = true; });
        skipped.push({ field: "fcast_verdict", i: ix.join("+"), reason: "FCBIND: one verdict «" + sp + "» on " + ids.length + " open forecasts and her words name " + (nmIds.length ? "several" : "none") + " of them — nothing settled, ONE which-forecast question" });
        asks.push({ kind: "which", field: "fcast_verdict", i: ix.join("+"), span: sp, options: ids.map(function (x) { return V.fcText(ctx, x); }), src_msg: mid, why: "FCBIND: one verdict, several open forecasts (held)" }); });
      if (Object.keys(drop7).length) fvList = (out.fcast_verdict || []).map(function (f, i) { return own(drop7, i) ? null : f; });
    }
    each("fcast_verdict", fvList, function (f, i) {
      if (!f.span) return "a settle needs her words";
      if (own(nv8i, i)) { skipped.push({ field: "fcast_verdict", i: i, reason: "FCEV2: her verdict «" + str(f.span) + "» on the settled «" + str(set8[str(f.fc_id)].text) + "» — " + (nv8i[i].ri >= 0 ? "it goes with her fix retract#" + nv8i[i].ri + " (that verdict alone reopens, hers is booked)" : nv8i[i].same ? "the same verdict as recorded: nothing changes" : "it differs from the recorded verdict: her fix of those words reopens it, hers is booked") }); return ""; }
      fvIt7 = f;
      if (secondClose("fcast_verdict", i, f.fc_id, f.span)) return "";
      /* ml2-b4 (ML2_A11, un13): a PART of the forecast reported (V50.shares) settles nothing while its period may still be open — no due
         before today in its context row (a forecast without a due may still be open). Held: ONE closed hit / miss question, none when the
         coach's reply already asks. After the period, a part met is a miss: a hit on a part is refused (irreversible ⇒ one question) */
      if (flagOn("ML2_A11")) { var sh = V.shares(f.span), ftx = V.fcText(ctx, f.fc_id);
        /* ml2-b6 (ML2_FCONE): her words name one listed part of a forecast that names its count (s01 t7 «the pre-approval came» of «both tasks: the
           deposit, and the pre-approval») — a part, as a share word is */
        if (!sh.length && flagOn("ML2_FCONE")) { var pn6 = V.partNamed(f.span, ftx); if (pn6.length) sh = pn6; }
        /* only a forecast whose own words name a whole of several parts (a count of two or more: «both», «5 shelves») can be met in part —
           a share word about something else («one of them said his team halved» beside «their report is stable», r34 oA1 t13) is no part of it */
        if (sh.length && V.readings(ftx).some(function (v) { return v >= 2 && v === Math.floor(v); })) { var fr0 = fcOf[str(f.fc_id)] || {}, due0 = str(fr0.due), over = due0.length === 10 && due0.charAt(4) === "-" && due0.charAt(7) === "-" && !!today && due0 < today;
          if (!over) { skipped.push({ field: "fcast_verdict", i: i, reason: "A11: «" + sh.join(" ") + "» is a part of «" + V.fcText(ctx, f.fc_id) + "» and its period may still be open — held, nothing settled" + (replyAsks0 ? "; the coach's reply already asks — no page question" : "") });
            if (!replyAsks0) asks.push({ kind: "which", field: "fcast_verdict", i: i, span: str(f.span), options: ["hit", "miss"], src_msg: mid, why: "A11: a part of the forecast while its period may be open (held)" });
            return ""; }
          if (str(f.outcome) === "hit") return "A11: «" + sh.join(" ") + "» is only a part of «" + V.fcText(ctx, f.fc_id) + "» after its period — a part met is a miss, not a hit";
        } }
      /* ml2-b5 (ML2_FCSURE): a verdict is an outcome she STATES. (1) Words she ASKS («so it came out right, didn't it?» — a question mark in the
         span or right after it, V50.askedIn: punctuation only) settle nothing: held, ONE hit / miss question unless the coach's reply asks.
         (2) A HIT on a forecast whose words name a count of two or more, while its period is still open (its due is today or later), whose
         words name nothing of that forecast (no word of it — V50.namesApart's word rule —, none of its numbers, not its p) is a quiet hold:
         before the due nothing is lost by waiting, and the coach is in the conversation (dB2 3b «yes it came true!») */
      if (flagOn("ML2_FCSURE")) {
        if (V.askedIn(f.span, text)) { skipped.push({ field: "fcast_verdict", i: i, reason: "FCSURE: her words «" + str(f.span) + "» ask, they state no outcome — held, nothing settled" + (replyAsks0 ? "; the coach's reply already asks — no page question" : "") });
          if (!replyAsks0) asks.push({ kind: "which", field: "fcast_verdict", i: i, span: str(f.span), options: ["hit", "miss"], src_msg: mid, why: "FCSURE: a verdict from her question (held)" });
          return ""; }
        if (str(f.outcome) === "hit") { var ftS = V.fcText(ctx, f.fc_id), cntS = V.readings(ftS).filter(function (v) { return v >= 2 && v === Math.floor(v); });
          var frS = fcOf[str(f.fc_id)] || {}, dueS = str(frS.due), isoS = dueS.length === 10 && dueS.charAt(4) === "-" && dueS.charAt(7) === "-", openS = isoS && !!today && dueS >= today;
          var pS = frS.p == null ? NaN : Number(frS.p), rdS = V.readings(f.span);
          var namesS = rdS.some(function (v) { return V.readings(ftS).some(function (y) { return V.numEq(v, y); }) || (isFinite(pS) && (V.numEq(v, pS) || V.numEq(v, pS / 100))); }) || V.words(f.span).some(function (w) { return w.length >= 3 && V.words(ftS).some(function (x) { return x === w || (w.length >= 4 && x.length >= 4 && (x.indexOf(w) === 0 || w.indexOf(x) === 0)); }); });
          if (cntS.length && openS && !namesS) { skipped.push({ field: "fcast_verdict", i: i, reason: "FCSURE: a hit «" + str(f.span) + "» that names nothing of «" + ftS + "» (a whole of several parts) while its period may still be open — a quiet hold, nothing settled" });
            if (flagOn("ML2_FCHELDV")) heldV.push({ fc_id: str(f.fc_id), q: ftS, span: str(f.span), outcome: "hit", why: "part", due: dueS });   // ml2-b10: never silent
            return ""; } }
      }
      if (str(f.approx_span)) {
        var fc = fcOf[str(f.fc_id)] || {}, ft = V.fcText(ctx, f.fc_id), pp = fc.p == null ? NaN : Number(fc.p), fn = V.readings(ft);
        var on = V.readings(f.span).filter(function (x) { return !(isFinite(pp) && (V.numEq(x, pp) || V.numEq(x, pp / 100))); });
        if (fn.length && on.length && !on.some(function (x) { return fn.some(function (y) { return V.numEq(x, y); }); })) {
          /* ml2-b5 (ML2_FCTOL, dB3 t9 «that 24 minutes also means it came true»): the number of her verdict is the one a page hit / miss question
             (open or parked) asked her about — her verdict IS the ruling that question asked for: booked, and the question is closed by it */
          var tq = flagOn("ML2_FCTOL") ? tolQ(on) : null;
          /* ml2-b6 (ML2_FCTOL2, pwC2 t5 / t16): her verdict words carry her own tolerance — booked as her ruling (EV.tolReading) */
          var tr6 = !tq && flagOn("ML2_FCTOL2") ? EV.tolReading(V, f.span, on, fn, str(f.outcome), (ctx.prev || []).length ? str(ctx.prev[ctx.prev.length - 1].text) : "") : null;
          if (tr6) { skipped.push({ field: "fcast_verdict", i: i, reason: "FCTOL2: her verdict «" + f.span + "» carries her tolerance " + tr6.t + (tr6.rel ? " percent" : "") + " — |" + tr6.o + " − " + tr6.F + "| " + (str(f.outcome) === "hit" ? "≤" : ">") + " " + tr6.lim + ": her ruling, booked" });
            push("Verdict", { span: f.span, payload: Object.assign({ fc_id: f.fc_id, outcome: f.outcome, tol: { t: tr6.t, rel: tr6.rel, o: tr6.o } }, own(a13q, i) ? { answers_q: a13q[i] } : {}) }); return ""; }
          if (!tq) return "her outcome «" + f.span + "» for the approximate forecast «" + ft + "» («" + f.approx_span + "»): no tolerance in its words — hit or miss?";
          skipped.push({ field: "fcast_verdict", i: i, reason: "FCTOL: her verdict «" + f.span + "» rules on the number the page asked her about (" + tq + ") — booked, that question closed" });
          push("Verdict", { span: f.span, payload: { fc_id: f.fc_id, outcome: f.outcome, answers_q: tq } }); return "";
        }
      }
      /* ml2-b7 (ML2_A13B, pwC2 t16 of the probe «about that 500: 543 means hit for me»): her direct verdict on a forecast whose number she gives
         again in the words of a live page hit / miss card («543 it is.») is her answer to that card too — the card closes (tolQ: by its number) */
      var aq7 = own(a13q, i) ? a13q[i] : (flagOn("ML2_A13B") ? tolQ(V.readings(f.span).filter(function (x) { var pr = (fcOf[str(f.fc_id)] || {}).p; return !(pr != null && (V.numEq(x, Number(pr)) || V.numEq(x, Number(pr) / 100))); })) : "");
      if (aq7 && !own(a13q, i)) skipped.push({ field: "fcast_verdict", i: i, reason: "A13B: her verdict gives the number of the page card " + aq7 + " — that card closes with it" });
      push("Verdict", { span: f.span, payload: Object.assign({ fc_id: f.fc_id, outcome: f.outcome }, aq7 ? { answers_q: aq7 } : {}) }); return ""; });
    /* ml2-b6 (ML2_FCMISS, dB2 t8 «writing 6» against «about 6.5» — the model gave no item): she reports outcomes in this message (a verdict
       item, certain or not); an open forecast whose period is over or has no due, that no item names (by id) and whose words are in a clause of
       hers holding a number that no item's words read, is never silently lost — held, ONE hit / miss question unless the coach asks the same */
    if (flagOn("ML2_FCMISS") && ((out.fcast_verdict || []).length || (out.uncertain || []).some(function (u) { return u && u.field === "fcast_verdict"; }))) {
      var named6 = {}, spans6 = [];
      (function walk(v, k) { if (typeof v === "string") { if (/(^|_)(fc_id|id)$/.test(k || "") && v) named6[v] = true; if (k === "span" || /_span$/.test(k || "")) { if (v) spans6.push(v); } }
        else if (Array.isArray(v)) v.forEach(function (y) { walk(y, k); }); else if (v && typeof v === "object") Object.keys(v).forEach(function (kk) { walk(v[kk], kk); }); })
        ({ fcast: out.fcast, fcast_verdict: out.fcast_verdict, fcast_update: out.fcast_update, uncertain: (out.uncertain || []).filter(function (u) { return u && /^fcast/.test(str(u.field)); }), retract: (out.retract || []).filter(function (r) { return r && r.target && r.target.kind === "fcast"; }) }, "");   // the forecast items only: a datum that books her number reads no forecast
      var same6 = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); }, asked6 = false;
      ((ctx.open || {}).fcasts || []).forEach(function (r0) {
        if (asked6 || !r0 || own(named6, str(r0.id))) return; var d0 = str(r0.due), iso0 = d0.length === 10 && d0.charAt(4) === "-" && d0.charAt(7) === "-"; if (iso0 && today && d0 > today) return;
        var W = V.words(str(r0.text || r0.q)).filter(function (w) { return w.length >= 4 && !V.unitDim(w); });   // a unit word of the unit table («percent») names no forecast
        if (flagOn("ML2_FCMISS2") && (!W.length || !V.hasNumeral(str(r0.text || r0.q)))) return;   // ml2-b7: a forecast with a number of its own (the b6 check had slipped into the comment above)
        (flagOn("ML2_FCMISS2") ? V.clauses2(text) : V.clauses(text)).forEach(function (cl) { if (asked6 || !V.hasNumeral(cl)) return;   // her clause holds a numeral (a digit, not a share word); ml2-b7: no cut inside a number or a formula
          if (spans6.some(function (sp) { return V.spanIn(cl, sp) || V.spanIn(sp, cl); })) return;
          if (!V.words(cl).some(function (w) { return w.length >= 4 && !V.unitDim(w) && W.some(function (x) { return same6(w, x); }); })) return;
          asked6 = true;
          if (flagOn("ML2_FCMISS2") && cardOn7(cl)) { skipped.push({ field: "fcast_verdict", i: "miss", reason: "FCMISS2: «" + cl + "» — the page card " + cardOn7(cl) + " already quotes these words; it stands, no second card" }); return; }
          if (flagOn("ML2_FCASK3") ? V.asksSame3(str(ctx.reply), cl, [str(r0.text || r0.q)], str(r0.text || r0.q)) : V.asksSame(str(ctx.reply), cl, str(r0.text || r0.q))) { skipped.push({ field: "fcast_verdict", i: "miss", reason: "FCMISS: «" + cl + "» reports on «" + str(r0.text || r0.q) + "» and no item reads it — held; the coach's reply asks the same, no page question" }); return; }
          skipped.push({ field: "fcast_verdict", i: "miss", reason: "FCMISS: «" + cl + "» reports on «" + str(r0.text || r0.q) + "» (" + str(r0.id) + ") and no item reads it — held, nothing settled, ONE hit / miss question" });
          asks.push({ kind: "which", field: "fcast_verdict", i: "miss", span: cl, options: ["hit", "miss"], src_msg: mid, why: "FCMISS: an outcome of an open forecast no item reads (held)" }); }); });
    }
    each("guess", out.guess, function (g, i) { push("Guess", { span: g.span, payload: { rid: run + "#g" + (i + 1), text: str(g.span) } }, g.problem_ref); return ""; });
    each("guess_res", out.guess_res, function (g) { push("GuessRes", { span: g.span, payload: { guess_id: g.guess_id, res: g.res } }); return ""; });
    var st0 = null; function stateNow() { if (!st0) st0 = meta.log ? EV.fold(meta.log, {}) : null; return st0; }
    /* ml2-b2 (ruling Q4d): a take-back of her FINAL answer is kind ans (it reopens the solved state), never a said-text fix — decided by the
       store (her answer's recorded words and the old span inside one another, or the whole message of her final Result taken back with no
       old span), never by her words; another sentence of that message (an objection, a remark) stays a said fix */
    function finalIn(t) { var f = stateNow(); if (!f) return null; var hit = null;
      (f.state.results || []).forEach(function (r) { if (hit || str(r.kind) !== "final") return; var sp = str(r.span || r.text);
        var inEach = !!sp && !!t.old_span && (V.spanIn(sp, t.old_span) || V.spanIn(t.old_span, sp)), sameMsg = !!t.msg_id && str(r.src_msg) === str(t.msg_id);
        if (inEach || (sameMsg && !str(t.old_span)) || t.any) hit = r; });   // the words taken back ARE her answer's (other words of that message are not)
      return hit; }
    /* ml2-b3 (ruling Q3): a retract that names NEITHER a target the page can find (no id for a record kind; neither msg_id nor old_span
       for a message kind) NOR anything to apply (no value, span, range, derivation, day or rests) can only be refused by the fold — it is
       held as an uncertain retract instead: the ask queue decides (one «which?» question), and no page question when the coach's reply
       already asks one (her reply then answers the coach). Kind ans is the page's own reading (ruling Q2'): it is not held when the store
       holds her final answer. */
    var MSG_KINDS = { said: 1, ans: 1, field: 1, goal: 1, lesson: 1 }, replyAsks = V.asks(str(ctx.reply));
    function emptyRetract(r) {
      var tg = r.target || {}, fr = r.fix_range || {}, w = r.when || {};
      var noTarget = own(MSG_KINDS, tg.kind) ? !str(tg.msg_id) && !str(tg.old_span) && !str(tg.id) && !(tg.kind === "ans" && finalIn({ msg_id: "", old_span: "", any: true })) : !str(tg.id);
      var noFix = r.mode === "fix" && str(r.fix_value) === "" && str(r.fix_span) === "" && str(fr.lo) === "" && str(fr.hi) === "" && !str(r.fix_expr) && !str(w.span) && !(r.rests || []).length;
      return noTarget && noFix;
    }
    /* ml2-b5 (ML2_FCOMIT, s20 t3 of the probe): the extractor names a HELD forecast item (context.held, field fcast) as the target of her fix
       and her fix gives the confidence («I mean 60 percent probability») — the held claim is completed: ONE Forecast with the held item's words
       (verified when it was held, in its own message) and her new p (one percent reading of her fix, inside this message); the hold resolves.
       The model's own statement, the page's verification — the x7 held_id the schema does not have yet, on the retract it does have */
    var retr = out.retract;
    if (flagOn("ML2_FCOMIT")) retr = (out.retract || []).map(function (r, i) { var tg = (r && r.target) || {}, hf = tg.kind === "fcast" && str(tg.id) ? heldOf(tg.id) : null;
      if (!hf || str(hf.field) !== "fcast") return r;
      var fs0 = str(r.fix_span), ps = fs0 && V.spanIn(fs0, text) ? V.readings(fs0).filter(function (v) { return v > 0 && v <= 100 && v === Math.floor(v); }) : [];
      var pu = ps.filter(function (v, k) { return ps.indexOf(v) === k; });
      /* ml2-b6 (ML2_FCHELD, s32 t2 «I mean the share: 30 percent of sales … how sure? I don't know»): her p is the model's own fix_value (a reading
         of her fix words), never any percent of them — a fix with no confidence value completes nothing: the hold stays, quietly (the coach asks) */
      if (flagOn("ML2_FCHELD")) { var fv6 = str(r.fix_value) === "" ? NaN : Number(r.fix_value);
        if (!isFinite(fv6)) { skipped.push({ field: "retract", i: i, reason: "FCHELD: her fix «" + fs0 + "» of the held forecast «" + str(hf.span) + "» gives no confidence (the model's fix_value is empty) — the hold stays, nothing booked, no page question" }); return null; }
        pu = pu.filter(function (v) { return V.numEq(v, fv6); }); }
      if (pu.length !== 1) { dropped.push({ field: "retract", i: i, reason: "FCOMIT: a fix of the held forecast «" + str(hf.span) + "» needs ONE confidence of hers in its words (" + (fs0 ? "«" + fs0 + "» reads " + J(pu) : "no fix words") + ")" }); return null; }
      /* its due: her fix's own when (checked by the calendar like every when), else the one day the page's calendar reads in the held words */
      var dh = { span: "", hour: "", iso: "" }, rw = r.when || {};
      if (str(rw.span) && G && !whenOk(rw)) dh = whenOf(rw);
      else if (G) { var rh = V.calReadings(str(hf.span), base, G), ish = (rh.isos || []).filter(function (d) { return !flagOn("ML2_FCHELD") || !base || d >= base; });   // ml2-b6 (FCHELD): a forecast's due is not a day already past (s31 «by Saturday evening»)
        if (rh.inGrammar && ish.length === 1) dh = { span: "", hour: "", iso: ish[0], by: "page" }; }
      /* ml2-b6 (ML2_FCHELD, oA1 j3 / s20 z3): the held percent IS the confidence she now gives ⇒ the claim is the held words without it (the
         reading she ruled out is not her claim); the source quote stays the held words */
      var q6 = str(hf.span);
      /* ml2-b7 (ML2_FCHELD2, s20 t3): a held sentence that still holds another open forecast's words (held before this flag) — the clauses of
         that forecast leave the claim; the clause of her confidence (its percent segment) stays */
      if (flagOn("ML2_FCHELD2")) { var seg7 = (V.percents(q6).filter(function (x) { return V.numEq(x.v, pu[0]); })[0] || {}).seg || "", oth7b = ((ctx.open || {}).fcasts || []).map(function (x) { return str(x && (x.text || x.q)); });
        var c7 = seg7 ? V.cutOthers(q6, seg7, oth7b) : q6; if (c7 !== q6) { skipped.push({ field: "retract", i: i, reason: "FCHELD2: «" + q6 + "» holds another open forecast — the claim keeps «" + c7 + "»" }); q6 = c7; } }
      if (flagOn("ML2_FCHELD")) { var dp6 = V.dropPercent(q6, pu[0]); if (dp6) { q6 = dp6; skipped.push({ field: "retract", i: i, reason: "FCHELD: «" + str(hf.span) + "» — its " + pu[0] + " percent is her confidence; the claim is «" + dp6 + "»" }); } }
      push("Forecast", { span: str(hf.span), src_msg: str(hf.msg_id), payload: { rid: run + "#fch" + (i + 1), q: q6, p: pu[0], p_span: fs0, p_msg: mid, due: dh, held_id: str(hf.id) } });
      skipped.push({ field: "retract", i: i, reason: "FCOMIT: her fix «" + fs0 + "» completes the held forecast «" + str(hf.span) + "» (" + str(hf.id) + ") — booked with p " + pu[0] });
      return null; });
    each("retract", retr, function (r, i) {
      var tg = r.target || {};
      if (emptyRetract(r)) {
        skipped.push({ field: "retract", i: i, reason: "held as uncertain (Q3): it names neither a target nor a fix" + (replyAsks ? "; the coach's reply already asks — no page question" : "") });
        if (!replyAsks) asks.push({ kind: "which", field: "retract", i: i, span: str(r.span), options: [], src_msg: mid, why: "a take-back that names neither what nor how (held as uncertain)" });
        return "";
      }
      /* ml2-b4 (FCKEEP, r34 tD2 t14): a fix of a FORECAST that names no forecast id — her objection to a settled verdict (a settled forecast is not
         in context.open, so it cannot be named) — is held as uncertain: ONE «which?» question, none when the coach's reply asks; the fold
         would refuse it with a correction question about an «unknown fcast» */
      if (flagOn("ML2_FCKEEP") && tg.kind === "fcast" && !str(tg.id)) {
        skipped.push({ field: "retract", i: i, reason: "FCKEEP: a forecast fix that names no forecast — held as uncertain" + (replyAsks ? "; the coach's reply already asks — no page question" : "") });
        if (!replyAsks) asks.push({ kind: "which", field: "retract", i: i, span: str(r.span), options: [], src_msg: mid, why: "a forecast fix that names no forecast (held as uncertain)" });
        return "";
      }
      var a10 = false;
      if (tg.kind === "said") {
        var fa = finalIn(tg);
        /* ML2_A10: inside an explicit message edit, the said fix of her final answer is the take-back plus the new answer — kind ans, no question */
        if (fa && flagOn("ML2_A10") && editOf) a10 = true;
        else if (fa) return "the target is her final answer (" + str(fa.id) + " «" + str(fa.span || fa.text) + "», store) — a take-back of an answer is kind ans, not said";
      }
      var rsc = r.mode === "fix" && (r.target || {}).kind === "datum" ? scaleFix(r.target.id, r.fix_span, r.fix_value, r.target.old_span) : null;   // ml2-b1 (G15)
      if (rsc && rsc.why) return "the fix's scale: " + rsc.why;
      if (!rsc && r.fix_value !== "" && !V.hasReading(r.fix_span, r.fix_value)) return "fix_value " + r.fix_value + " is not a reading of «" + r.fix_span + "»";
      /* ml2.x5 (ruling 1): a fix whose new value is a RANGE — its two ends, each her number (V50.rangeOk); fix_value is "" then */
      var fr = r.fix_range || {}, isR = str(fr.lo) !== "" || str(fr.hi) !== "";
      if (isR && (r.mode !== "fix" || str(r.fix_value) !== "" || !V.rangeOk(r.fix_span, fr.lo, fr.hi))) return "fix_range " + str(fr.lo) + ".." + str(fr.hi) + " is not her range «" + r.fix_span + "»";
      if (r.mode === "undo") {
        var f = stateNow(); if (!f) return "an undo needs the current log";
        var hit = null; (meta.log || []).forEach(function (e) { if (e.kind === "Correction" && e.payload && e.payload.corr_id === r.target.id) hit = e; });
        if (!hit || !f.trail.some(function (t) { return t.ev === hit.id && t.status === "applied"; })) return "no applied correction " + r.target.id + " to take back";
        if (r.fix_value !== "") {
          var tgt = hit.payload.target || {}, back = EV.fold(meta.log.filter(function (e) { return e.id !== hit.id; }), {}).state, rec = null;
          (back.data || []).concat(back.calcs || []).forEach(function (x) { if (x.id === tgt.id) rec = x; });
          var got = rec ? num(rec.value !== undefined && tgt.kind === "datum" ? rec.value : rec.result) : NaN;
          if (!isFinite(got) || !V.numEq(got, num(r.fix_value))) return "the take-back gives " + (rec ? (tgt.kind === "datum" ? rec.value : rec.result) : "nothing") + ", she says " + r.fix_value;
        }
        push("Undo", { span: r.span, supersedes: hit.id, payload: { corr_id: str(r.target.id), fix_span: str(r.fix_span), fix_value: str(r.fix_value) } });
        return "";
      }
      if (r.when && r.when.span) { var ww = whenOk(r.when, "retract", i); if (ww) return ww; }
      if (r.fix_expr) { try { V.evalExpr(r.fix_expr, []); } catch (e2) { if (!/has no value/.test(e2.message)) return "fix_expr: " + e2.message; } }
      var pk = { corr_id: run + "#k" + (i + 1), mode: "fix", target: a10 ? Object.assign(copy(r.target), { kind: "ans", edit: true }) : copy(r.target), fix_span: str(r.fix_span), fix_value: str(r.fix_value), fix_expr: str(r.fix_expr),
        when: r.when && r.when.span ? whenOf(r.when) : null, rests: (r.rests || []).slice() };
      if (isR) pk.fix_range = { lo: str(fr.lo), hi: str(fr.hi) };
      if (rsc) { pk.said = str(r.fix_value); pk.fix_value = fmt(rsc.v); }   // the stored value carries the datum's scale; her number is kept as said
      if (own(att8, i)) pk.verdicts = att8[i].map(copy);   // ml2-b8 (FCEV2): her new verdict(s) on the settled forecast(s) of that message
      push("Correction", { span: r.span, payload: pk }); evPos[events[events.length - 1].id] = posOf(r.span);
      return "";
    });
    /* ml2-b8 (ML2_FCEV2): her new verdict on a settled forecast with no fix item of hers — the fix of the recorded words is built here */
    syn8.forEach(function (y, k) { var s0 = y.s0;
      push("Correction", { span: y.span, payload: { corr_id: run + "#kv" + (k + 1), mode: "fix", target: { kind: "said", id: "", msg_id: str(s0.msg_id), old_span: str(s0.quote) }, fix_span: y.span, fix_value: "", fix_expr: "", when: null, rests: ["verdict"],
        verdicts: [{ fc_id: y.fc_id, outcome: y.outcome, span: y.span }], by8: "verdict" } });
      skipped.push({ field: "fcast_verdict", i: y.i, reason: "FCEV2: a fix of «" + str(s0.quote) + "» (" + str(s0.msg_id) + ") built from her new verdict «" + y.span + "» on «" + str(s0.text) + "»" }); });
    one("goal_update", out.goal_update, out.goal_update && out.goal_update.text, function (g) {
      var og = (ctx.open || {}).goal, ogt = og ? str(og.text || og) : "";
      var bad2 = V.readings(g.text).filter(function (x) { return !V.hasReading(g.span, x) && !(ogt && V.hasReading(ogt, x)); }); if (bad2.length) return "a number of the goal is neither in her span nor in the open goal: " + bad2.join(",");
      var gw = V.goalWordsOk(g.text, g.span, ogt, { a2: flagOn("ML2_A2") }); if (gw) return "goal text: " + gw;   // ml2-b1 item 5
      push("GoalUpdate", { span: g.span, payload: { text: g.text } }); return "";
    });
    each("defer", out.defer, function (d) { push("Defer", { span: d.ask_span, src_msg: d.msg_id, payload: { msg_id: d.msg_id, ask: str(d.ask_span) } }); return ""; });
    one("taste", out.taste, out.taste && out.taste.value, function (x) { push("Taste", { span: x.span, payload: { value: x.value } }); return ""; });
    one("best_q", out.best_q, out.best_q && out.best_q.span, function (x) { push("BestQ", { span: x.span, payload: {} }, x.problem_ref); return ""; });
    one("lesson", out.lesson, out.lesson && out.lesson.span, function (x) { push("Lesson", { span: x.span, payload: {} }, x.problem_ref); return ""; });
    /* ml2-b2 (ruling Q4a; the R3 rule bind35 put on the page side): an answer binds ONLY to the page question shown right before her message —
       context.open.last_question when it is still open (a question she let pass is parked); a context without last_question lists the
       questions shown, and a parked one is not. Any other question_id is held: nothing bound, no page question (the coach may ask) */
    var shownQ = EV.shownQuestions(ctx);
    /* ml2-b3 (ruling Q1): a yes / skip on a page question whose kind admits a VALUE is refused when her words carry a value of the question's
       own type (a day by the calendar grammar, a number by the numeral grammar):
         - yes: its value_span reads as such a value and is not the value the question itself proposes (not inside the question's text) —
           she stated the value («no, it stays Thursday»), so the value is bound instead (value_span inside her span);
         - skip: her message carries such a value — bound as the value when the skip's own value_span reads as one, else held (a value in
           her message may answer another question; nothing is bound, the question is not parked).
       A kind whose value has no type the page reads (fit, which, diag: free text) and a context without the calendar keep the rule out. */
    var openQ = {}; (((ctx.open || {}).questions) || []).forEach(function (q) { if (q && q.id != null) openQ[str(q.id)] = q; });
    function admitsValue(kind) { return own(EV.VALUE_TYPED, kind); }   // the kinds listed admit a value in the ask queue's closed options (tests/test_ml2_b3.js checks it)
    function typedIn(type, x) { x = str(x); if (!x) return false;
      if (type === "number") return V.readings(x).length > 0;
      if (type === "day") { if (!G || !today) return false; try { return !!V.calReadings(x, today, G).inGrammar; } catch (e) { return false; } }
      return false; }
    function valueAnswer(a, i) {
      var q = openQ[str(a.question_id)], v = str(a.value); if (!q || (v !== "yes" && v !== "skip")) return null;
      var type = EV.VALUE_TYPED[str(q.kind)]; if (!type || !admitsValue(str(q.kind))) return null;
      var vs = str(a.value_span), vsTyped = typedIn(type, vs) && V.spanIn(vs, a.span || vs);
      if (v === "yes") { if (!vsTyped || V.spanIn(vs, str(q.text))) return null; return { to: "value", why: "her yes carries the value «" + vs + "» (a " + type + " the question does not propose)" }; }
      if (!typedIn(type, text)) return null;
      return vsTyped ? { to: "value", why: "her skip carries the value «" + vs + "»" } : { to: "held", why: "her message carries a " + type + ", the skip's own words do not" };
    }
    each("answers", out.answers, function (a, i) {
      if (own(closedA6, String(i))) { skipped.push({ field: "answers", i: i, reason: "FCREAD2: " + str(a.question_id) + " was answered already (closed) — nothing bound, no question" }); return ""; }
      if (!own(shownQ, str(a.question_id))) { skipped.push({ field: "answers", i: i, reason: "held (Q4a, R3): " + str(a.question_id) + " is not the page question shown right before her message — nothing bound" }); return ""; }
      var va = valueAnswer(a, i);
      if (va && va.to === "held") { skipped.push({ field: "answers", i: i, reason: "held (Q1): a " + str(a.value) + " refused — " + va.why + "; nothing bound" }); return ""; }
      if (va) { dropped.push({ field: "answers", i: i, reason: "refused (Q1): a " + str(a.value) + " on a value question — " + va.why + "; bound as the value", rebound: "value" });
        rebound.push({ field: "answers", i: i, from: str(a.value), to: "value", value_span: str(a.value_span) });
        push("Answer", { span: a.span, payload: { question_id: a.question_id, value: "value", value_span: str(a.value_span), rebound_from: str(a.value) } }); return ""; }
      if (a.value === "value" && a.value_span && !V.spanIn(a.value_span, a.span)) return "value_span is not inside span"; push("Answer", { span: a.span, payload: { question_id: a.question_id, value: a.value, value_span: str(a.value_span) } }); return ""; });
    each("prereq", out.prereq, function (p) { push("Prereq", { span: p.span, payload: { concept: p.concept, step_id: str(p.step_id), parent: str(p.parent) } }, p.problem_ref); return ""; });
    one("cause", out.cause, out.cause && out.cause.kind, function (x) { push("Cause", { span: x.span, payload: { kind: x.kind } }, x.problem_ref); return ""; });
    each("learned", out.learned, function (l) { push("Learned", { span: l.span, payload: { concept: l.concept } }, l.problem_ref); return ""; });
    each("sys", out.sys, function (s) { push("Sys", { span: s.span, payload: { sheet: s.sheet, kind: s.kind } }); return ""; });
    one("rhythm", out.rhythm, out.rhythm && out.rhythm.per, function (x) { if (x.n && !V.hasReading(x.span, x.n)) return "n is not a reading of the span"; push("Rhythm", { span: x.span, payload: { per: x.per, n: x.n } }); return ""; });
    // the stated parts of her problem (S0: the Part kind) — the message's problem; held with the rest while problem_ref is uncertain
    /* ml2.x6: a part is {span, problem_ref} (its own problem; a recorded x5 bare span is read as its span, on the message's problem) */
    var P0 = out.parts || {}, partItems = [], pSp = function (x) { return typeof x === "string" ? x : str(x && x.span); }, pPr = function (x) { return x && typeof x === "object" ? x.problem_ref : undefined; };
    (P0.unknown || []).forEach(function (x, k) { partItems.push({ role: "unknown", span: pSp(x), problem_ref: pPr(x), bad: bad["parts.unknown#" + k] || bad["parts.unknown#"] }); });
    (P0.conditions || []).forEach(function (x, k) { partItems.push({ role: "condition", span: pSp(x), problem_ref: pPr(x), bad: bad["parts.conditions#" + k] || bad["parts.conditions#"] }); });
    if (pSp(P0.whole)) partItems.push({ role: "whole", span: pSp(P0.whole), problem_ref: pPr(P0.whole), bad: bad["parts.whole#"] });
    each("parts", partItems, function (x, i) { if (x.bad) return x.bad; if (!x.span) return "an empty part"; push("Part", { span: x.span, payload: { rid: run + "#pt" + (i + 1), role: x.role, text: x.span } }, x.problem_ref); return ""; });
    holds.forEach(function (u, k) { push("Hold", { span: str(u.span), payload: { rid: run + "#h" + (k + 1), field: str(u.field), options: (u.options || []).map(str) } }, "none"); });
    /* ruling 3a: the log follows her writing order — a Correction whose span comes before a Calc's span in her message is moved before it */
    events.filter(function (e) { return e.kind === "Correction" && evPos[e.id] >= 0; }).forEach(function (cr) {
      var at0 = events.indexOf(cr), ci = -1;
      for (var q = 0; q < events.length && ci < 0; q++) if (events[q].kind === "Calc" && evPos[events[q].id] > evPos[cr.id]) ci = q;
      if (ci >= 0 && ci < at0) { events.splice(at0, 1); events.splice(ci, 0, cr); }
    });
    /* ml2-b9 (ML2_FCEV3): a verdict carries the outcome numbers of her clauses that settled it — the row keeps them (row.outcomeNums) */
    if (flagOn("ML2_FCEV3")) events.forEach(function (e) { if (e.kind !== "Verdict" || !e.payload) return; var fid = str(e.payload.fc_id), row = null;
      ((ctx.open || {}).fcasts || []).forEach(function (x) { if (x && str(x.id) === fid) row = x; });
      var nn = EV.outcomeNums(V, row ? str(row.text) : V.fcText(ctx, fid), row ? row.p : null, text, e.span); if (nn.length) e.payload.nums9 = nn; });
    var res = { events: events, dropped: dropped, asks: asks, skipped: skipped }; if (rebound.length) res.rebound = rebound; if (heldV.length) res.heldV = heldV;   // ml2-b3 (Q1): the answers the page bound as a value instead of her yes / skip
    return res;
  };

  /* ---------- take-back ---------- */
  function takeable(e) { return !!e && (e.kind === "Correction" || e.kind === "Undo" || ((e.kind === "Datum" || e.kind === "Calc") && e.payload && e.payload.replaces)); }
  EV.takeBack = function (log, evId, meta) {
    meta = meta || {}; var t = null; (log || []).forEach(function (e) { if (e.id === evId) t = e; });
    if (!takeable(t)) throw new Error("a49: nothing to take back: " + evId);
    var run = str(meta.run || "tb");
    return log.concat([EV.event("Undo", { id: "ev_" + run + "_u" + log.length, at: meta.at, src_msg: meta.src_msg, span: meta.span, by: meta.by || "her", run: run, problem_id: t.problem_id,
      supersedes: evId, payload: { corr_id: str(t.payload && t.payload.corr_id), fix_span: "", fix_value: "" } })]);
  };
  EV.without = function (log, ids) { var o = {}; (ids || []).forEach(function (x) { o[x] = true; }); return (log || []).filter(function (e) { return !o[e.id]; }); };
  /* which events count: an Undo is active unless an active later Undo supersedes it; what an active Undo supersedes is not replayed */
  function undoneSet(log, idx, trail) {
    var undone = {};
    for (var i = log.length - 1; i >= 0; i--) {
      var e = log[i]; if (!e || e.kind !== "Undo" || undone[e.id]) continue;
      var t = e.supersedes, j = own(idx, t) ? idx[t] : -1;
      if (j >= 0 && j < i && takeable(log[j])) undone[t] = true;
    }
    return undone;
  }
  EV.active = function (log) {
    var idx = {}; (log || []).forEach(function (e, i) { if (!own(idx, e.id)) idx[e.id] = i; });
    var u = undoneSet(log || [], idx), o = {}; (log || []).forEach(function (e) { if (e.kind !== "Undo" && !u[e.id]) o[e.id] = true; }); return o;
  };

  /* ---------- the fold ---------- */
  var VIEW_KEYS = ["problems", "parts", "data", "calcs", "results", "steps", "plans", "deadlines", "fcasts", "guesses", "held"];
  EV.fold = function (log, opts) {
    var V = V5(); log = log || []; opts = opts || {};
    var disp = opts.display || {}, outWord = function (o) { return disp.outcome && own(disp.outcome, o) ? disp.outcome[o] : o; };
    var noteOf = typeof disp.corrNote === "function" ? disp.corrNote : null;
    var trail = [], idx = {};
    log.forEach(function (e, i) { if (own(idx, e.id)) trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "duplicate id" }); else idx[e.id] = i; });
    var undone = undoneSet(log, idx);
    var M = {}, ORDER = {}; VIEW_KEYS.forEach(function (k) { M[k] = {}; ORDER[k] = []; });
    var st = { promises: [], past: [], said: [], rejected: [], corrections: [], asks: [], story: {}, reopened: [],
      coach: { register: "", age: null, role: "", goal: "", taste: "", best_q: "", lesson: "", stuck: false, cause: "", rhythm: null, prereqs: [], learned: [], sys: [], answers: [], checks: [] } };
    var ver = {}, der = {}, cause = {}, inputsOf = {}, wrote = {};   // wrote: a line's input values when she wrote it (derive.vals, ruling Q1)
    function writeVals(e) { var w = e.derive && e.derive.vals; return Array.isArray(w) && w.length === (e.derive.inputs || []).length ? w.map(str) : null; }   // ver: when the record's value last changed (what its dependents compare); der: when it was (re)derived
    function rec(view, id) { return own(M[view], id) ? M[view][id] : null; }
    /* ml2-b1 item 7 (bind35 ruling 2, A34-28 / R34-D-15): per-record PROVENANCE fixed at write time — the problem the record was booked
       under, how that problem was named (prob_from), the event and her message. Set once, when the record is first written; a later fix,
       re-value or take-back never moves it. EV.ofProblem reads it: «which records belong to problem P» is an id lookup, never word overlap */
    var PROV = {}, curE = null;
    function put(view, id, r) { if (!own(M[view], id)) { ORDER[view].push(id); if (curE && !own(PROV, id)) PROV[id] = { view: view, problem_id: str(r && r.problem_id), from: str(curE.prob_from || ""), ev: curE.id, msg: str(curE.src_msg), at: str(curE.at) }; } M[view][id] = r; }
    function node(id, inputs, i) { inputsOf[id] = (inputs || []).slice(); ver[id] = i; der[id] = i; }
    /* bump: her value of the record changed at i (it is re-derived there too, unless keepDer: a replaced line keeps its own derivation) */
    function bump(id, i, e, old, nw, keepDer) { if (own(ver, id) && i > ver[id]) { ver[id] = i; if (!keepDer) der[id] = i; cause[id] = { seq: i, at: e.at, frag: str(old), fix: str(nw), by: e.id }; } }
    function story(e) { if (e.problem_id) (st.story[e.problem_id] = st.story[e.problem_id] || []).push(e.id); }
    function valOf(id, depth) {
      if (id.indexOf("lit:") === 0) return Number(id.slice(4));
      var d = rec("data", id); if (d) return num(d.value);
      var c = rec("calcs", id); if (c) { if (c.replacedBy && rec("calcs", c.replacedBy) && (depth || 0) < 16) return valOf(c.replacedBy, (depth || 0) + 1);   // a replaced line: the live line's value (ruling 4)
        return c.result !== "" ? num(c.result) : num(c.value); }
      return NaN;
    }
    function valStr(d) { return d && d.range ? str(d.range.lo) + ".." + str(d.range.hi) : str(d && d.value); }
    function row(e, old, nw, extra) { var r = Object.assign({ at: e.at, old: str(old), "new": str(nw), by: e.id, src_msg: e.src_msg }, extra || {}); if (noteOf) r.note = noteOf(str(old)); return r; }
    function refuse(e, why, ask, target) {
      trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: why, target: str(target) });
      if (ask) st.asks.push({ kind: "corr", ev: e.id, target: str(target), span: e.span, src_msg: e.src_msg, why: why });
    }
    /* ml2-b5 (ML2_FCEV — the take36 TK36_FCEV equivalent on the ML2 path, tD2 t11): her fix of words in a message that a SETTLED forecast's
       verdict was taken from (judgedBy: the same message, and the fixed words and the verdict's words inside one another), or a fix whose rests
       name «verdict» for a forecast settled from that message, reopens that verdict: the forecast is open again (its outcome kept in
       outcomeHist, reopened = {by, old, fix}) and ONE closed hit / miss question asks her. Provenance is the quote recorded on the forecast,
       never a word list. The fold is a pure replay, so a take-back of the fix (the fold without it) restores the verdict exactly */
    /* ml2-b9 (ML2_FCEV3): {F, O} when the row's recorded numbers stand against her objection — the claim has a number (not its p), the
       settling clauses recorded one, and her fix gives the outcome no other number (the model's fix_value; her fix words when the words
       she fixes hold a recorded outcome number); else null (FCEV2 as is) */
    function held9(x, p) {
      var ps = [x.p].concat((x.pHist || []).map(function (h) { return h && h.p; })).filter(function (y) { return y != null && y !== "" && isFinite(Number(y)); }).map(Number);
      var notP = function (y) { return !ps.some(function (q) { return V.numEq(y, q); }); };
      var F = V.readings(str(x.q)).filter(notP), O = (x.outcomeNums || []).map(Number).filter(function (y) { return isFinite(y) && notP(y); });
      if (!F.length || !O.length) return null;
      var inO = function (y) { return O.some(function (o) { return V.numEq(o, y); }); }, t = p.target || {}, N = [];
      if (str(p.fix_value) !== "") N = N.concat(V.readings(str(p.fix_value)).length ? V.readings(str(p.fix_value)) : [num(p.fix_value)]);
      if (V.readings(str(t.old_span)).some(inO)) N = N.concat(V.readings(str(p.fix_span)));
      if (N.filter(function (y) { return isFinite(y) && notP(y) && !inO(y); }).length) return null;
      return { F: F, O: O };
    }
    function fcEv(e, t, p, nw) {
      if (!flagOn("ML2_FCEV") || !t.msg_id) return;
      var old2 = str(t.old_span), rv = (p.rests || []).indexOf("verdict") >= 0;
      /* ml2-b8 (ML2_FCEV2, run-4 tD2 t13 «I don't accept the movers verdict; it failed — two boxes never came»): a fix of ONE clause of a
         message reopens only the verdict(s) her fix is about — the model's own new verdict item(s) for a settled forecast (p.verdicts, set by
         fromExtract), else the verdict whose quote her old_span holds, else the one(s) her fix words name (a number or a word of 4 letters or
         more of its claim); only when none is told apart, every verdict of that message (the b5 rule). Her new verdict, read by the model,
         IS the verdict — booked, no card. A reopened verdict with no new verdict of the model asks ONE hit / miss card, as before (the page
         reads no outcome from her words: run-1 tD2 t11 «no sorry, that one is right, it came true» keeps its card) */
      var ev2 = flagOn("ML2_FCEV2"), nv8 = {}; (p.verdicts || []).forEach(function (v) { if (v && str(v.fc_id)) nv8[str(v.fc_id)] = v; });
      var C8 = [];
      ORDER.fcasts.forEach(function (id) { var x = M.fcasts[id], jb = x && x.judgedBy; if (!x || !x.outcome || !jb || str(jb.mid) !== str(t.msg_id)) return;
        var q = str(jb.quote), over = !!q && !!old2 && (V.spanIn(old2, q) || V.spanIn(q, old2)); if (!over && !rv && !(ev2 && own(nv8, id))) return;
        C8.push({ id: id, x: x, q: q, over: over }); });
      if (ev2 && C8.length > 1) { var by8 = C8.filter(function (c) { return own(nv8, c.id); });
        if (!by8.length) by8 = C8.filter(function (c) { return c.over; });
        if (!by8.length) { var sp8 = str(e.span) + " " + str(p.fix_span), sr8 = V.readings(sp8), sw8 = V.words(sp8).filter(function (w) { return w.length >= 4; });
          var st8 = function (a, b) { return a === b || (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
          by8 = C8.filter(function (c) { var ft = str(c.x.q); return V.readings(ft).some(function (F) { return sr8.some(function (y) { return V.numEq(y, F); }); }) || V.words(ft).some(function (w) { return w.length >= 4 && sw8.some(function (y) { return st8(w, y); }); }); }); }
        if (by8.length) { C8.filter(function (c) { return by8.indexOf(c) < 0; }).forEach(function (c) { trail.push({ ev: e.id, kind: e.kind, status: "applied", target: c.id, reason: "FCEV2: her fix is about another verdict of that message — this one («" + str(c.x.q) + "») stands" }); }); C8 = by8; } }
      C8.forEach(function (c) { var id = c.id, x = c.x, jb = x.judgedBy, q = c.q, over = c.over, v8 = ev2 ? nv8[id] : null;
        /* ml2-b9 (ML2_FCEV3, ruling_b8): her new verdict against the outcome numbers on record — held, the old verdict stays, marked disputed */
        if (v8 && flagOn("ML2_FCEV3") && (v8.outcome === "hit" || v8.outcome === "miss") && x.outcome !== outWord(v8.outcome)) { var h9 = held9(x, p);
          if (h9) { x.disputed = { verdict: str(v8.outcome), span: str(v8.span), mid: str(e.src_msg), at: e.at, by: e.id, claim: h9.F, outcome: h9.O, kept: str(x.outcome) };
            trail.push({ ev: e.id, kind: e.kind, status: "applied", target: id, reason: "FCEV3: her verdict «" + str(v8.span) + "» (" + v8.outcome + ") against the outcome on record (" + h9.O.join(", ") + " for «" + str(x.q) + "», " + h9.F.join(", ") + ") — held: «" + str(x.outcome) + "» stays, marked disputed, no card" }); return; } }
        (x.outcomeHist = x.outcomeHist || []).push({ outcome: x.outcome, at: x.outcomeAt, judgedBy: copy(jb), by: e.id, why: over ? "her words it was settled from were fixed" : v8 ? "her new verdict names it" : "her fix's rests name the verdict" });
        x.reopened = { by: e.id, at: e.at, old: old2, fix: str(nw), from: over ? "quote" : v8 ? "verdict" : "rests" };
        delete x.outcome; delete x.outcomeAt; delete x.judgedBy;
        if (v8 && (v8.outcome === "hit" || v8.outcome === "miss")) { x.outcome = outWord(v8.outcome); x.outcomeAt = e.at; x.judgedBy = { kind: "chat", mid: e.src_msg, quote: str(v8.span) }; x.reopened.verdict = str(v8.outcome);
          trail.push({ ev: e.id, kind: e.kind, status: "applied", target: id, reason: "FCEV2: her new verdict «" + str(v8.span) + "» ⇒ " + v8.outcome + " (no card)" }); return; }
        st.asks.push({ kind: "which", field: "fcast_verdict", ev: e.id, target: id, span: str(x.q), options: ["hit", "miss"], src_msg: e.src_msg, why: "FCEV: the verdict of «" + str(x.q) + "» was taken from her words «" + q + "», which she fixed — hit or miss?" });
      });
    }
    function applied(e, target, note) { trail.push({ ev: e.id, kind: e.kind, status: "applied", target: str(target), reason: note || "" }); story(e); }
    /* ml2.x5 (ruling 2): the completing item names the held item; the hold is resolved by it (kept, never erased) */
    function resolveHeld(hid, rid, e, x) { var h = rec("held", hid); x.held = str(hid); if (h && !h.resolved) h.resolved = { by: str(rid), at: e.at, ev: e.id, msg: str((e.payload || {}).when_msg || e.src_msg) }; }
    function corrList(e, p, t, old, nw, extra) { st.corrections.push(Object.assign({ id: str(p.corr_id), target: { kind: str(t.kind), id: str(t.id), msg_id: str(t.msg_id) }, old: str(old), "new": str(nw), at: e.at, by: e.id, src_msg: e.src_msg }, extra || {})); }

    /* a value fix of a datum (also a datum that `replaces` another): units through V50, no-op refused, a first value booked without a row */
    function fixDatum(e, i, p, t, d) {
      var fr = p.fix_range || null, isR = !!(fr && (str(fr.lo) !== "" || str(fr.hi) !== ""));
      if (!isR && (p.fix_value === "" || p.fix_value == null)) return refuse(e, "no-op: the fix has no value", false, t.id);
      var us = [], seen = {}; V.unitsIn(p.fix_span || "").forEach(function (u) { if (!seen[u.key]) { seen[u.key] = true; us.push(u); } });
      if (!us.length && p.fix_unit) { var fu = V.unitInfo(p.fix_unit); if (fu) us.push(fu); else if (!d.unit) us.push({ key: str(p.fix_unit) }); else if (V.norm(p.fix_unit) !== V.norm(d.unit)) return refuse(e, "incommensurable units: " + str(p.fix_unit) + " / " + d.unit, true, t.id); }
      if (us.length > 1) return refuse(e, "several units in the fix: " + us.map(function (u) { return u.key; }).join(", "), true, t.id);
      var ratio = 1, unit = d.unit, u0 = str(d.unit);
      /* ml2-b2 (ruling Q2, A_s02): a datum written without a unit keeps none for its OLD value — no unit is inferred for it (never «1.6 m»);
         the row shows the old value as she wrote it and the new one with her unit, so the two never read as sharing a unit */
      var uRow = function (x) { return !u0 && unit ? Object.assign(x, { old_unit: "", new_unit: str(unit) }) : x; };
      if (us.length && d.unit) { var r = V.unitRatio(us[0].key, d.unit); if (r == null) return refuse(e, "incommensurable units: " + us[0].key + " / " + d.unit, true, t.id); ratio = r; }
      else if (us.length) unit = us[0].key;
      /* ruling 1 (ml2-gaps): the fold compares the FULL value — a range is its pair; a fix that changes any end is never a no-op */
      if (isR) {
        var lo = clean(num(fr.lo) * ratio), hi = clean(num(fr.hi) * ratio); if (!isFinite(lo) || !isFinite(hi)) return refuse(e, "the range is not a pair of numbers", true, t.id);
        if (d.range && V.numEq(num(d.range.lo), lo) && V.numEq(num(d.range.hi), hi)) return refuse(e, "no-op: the fix equals the current range", false, t.id);
        var oldR = valStr(d); d.value = ""; d.range = { lo: fmt(lo), hi: fmt(hi) }; d.unit = unit; if (p.fix_span) d.value_span = str(p.fix_span);
        if (oldR === "") { bump(t.id, i, e, oldR, valStr(d)); return applied(e, t.id, "first value (no row)"); }
        d.corr.push(row(e, oldR, valStr(d), uRow({ span: str(p.fix_span) }))); corrList(e, p, t, oldR, valStr(d), uRow({})); bump(t.id, i, e, oldR, valStr(d)); return applied(e, t.id);
      }
      var nv = clean(num(p.fix_value) * ratio);
      if (!isFinite(nv)) return refuse(e, "the fix is not a number", true, t.id);
      var cur = d.range ? NaN : num(d.value);
      if (isFinite(cur) && V.numEq(cur, nv)) return refuse(e, "no-op: the fix equals the current value", false, t.id);
      /* the record's written span follows her fix (3b: the carried scale of the value is read from the words she wrote for it) */
      var old = valStr(d); d.value = fmt(nv); d.unit = unit; delete d.range; if (p.fix_span) d.value_span = str(p.fix_span);
      if (old === "") { bump(t.id, i, e, old, d.value); return applied(e, t.id, "first value (no row)"); }
      d.corr.push(row(e, old, d.value, uRow({ span: str(p.fix_span) }))); corrList(e, p, t, old, d.value, uRow({})); bump(t.id, i, e, old, d.value); applied(e, t.id);
    }
    /* a text fix of a record: her old span ⇒ her new span (whole spans; the record's text is rewritten only where the old span stands in it) */
    function fixText(e, i, p, t, r, key) {
      var nw = str(p.fix_span);
      if (!nw) {
        if ((p.rests || []).length) { r.rejected = { at: e.at, by: e.id, span: e.span, rests: p.rests.slice() }; st.rejected.push({ kind: str(t.kind), id: str(t.id), msg_id: str(t.msg_id), old: str(t.old_span), at: e.at, by: e.id, rests: p.rests.slice() }); bump(t.id, i, e, t.old_span, ""); return applied(e, t.id, "rejected by her words"); }
        return refuse(e, "no-op: the fix is empty", false, t.id);
      }
      var old = str(t.old_span) || str(r[key]);
      if (!old) return refuse(e, "no old text to correct", true, t.id);
      if (V.norm(old) === V.norm(nw)) return refuse(e, "no-op: the fix equals the old text", false, t.id);
      var txt = str(r[key]);
      if (t.old_span && txt.indexOf(t.old_span) >= 0) r[key] = txt.replace(t.old_span, nw);
      else if (t.old_span && V.norm(txt).indexOf(V.norm(t.old_span)) >= 0) r[key] = V.norm(txt).replace(V.norm(t.old_span), nw);
      if (key === "text" && r.kind_ === "step") r.fixed = { t: nw, was: old, at: e.at, by: "her", kind: "corr" };
      r.corr.push(row(e, old, nw, { span: str(p.fix_span) })); corrList(e, p, t, old, nw); bump(t.id, i, e, old, nw); applied(e, t.id);
    }
    function correction(e, i) {
      var p = e.payload || {}, t = p.target || {};
      if (p.mode !== "fix") return refuse(e, "mode " + p.mode + " is not a fix", true, t.id);
      var k = t.kind, r;
      if (k === "datum") { r = rec("data", t.id); if (!r) return refuse(e, "unknown datum " + t.id, true, t.id); return fixDatum(e, i, p, t, r); }
      if (k === "calc" && p.fix_expr) {   // a fix of the derivation (ml2.x2): the new expr over the calc's own inputs; her new result, or the computed one
        r = rec("calcs", t.id); if (!r) return refuse(e, "unknown calc " + t.id, true, t.id);
        var vx = r.inputs.map(valOf), cx;
        try { cx = clean(V.evalExpr(p.fix_expr, vx)); } catch (er) { return refuse(e, "fix_expr: " + er.message, true, t.id); }
        var res = p.fix_value === "" || p.fix_value == null ? fmt(cx) : fmt(num(p.fix_value));
        var ck = V.calcCheck({ expr: p.fix_expr, result: res, result_span: str(p.fix_span), approx: false }, vx);
        if (!ck.ok) return refuse(e, "the new derivation does not give her value: " + ck.reason, true, t.id);
        if (p.fix_expr.replace(/ /g, "") === str(r.expr).replace(/ /g, "") && r.result !== "" && V.numEq(num(r.result), num(res))) return refuse(e, "no-op: the same derivation", false, t.id);
        var oldE = r.expr, oldR = r.result; r.expr = p.fix_expr; r.result = res; r.value = fmt(cx); r.ok = true; r.exact = V.numEq(cx, num(res)); r.rounded = !r.exact;
        r.corr.push(row(e, oldR, res, { span: str(p.fix_span), expr: { old: oldE, "new": p.fix_expr } })); corrList(e, p, t, oldR, res); bump(t.id, i, e, oldR, res); return applied(e, t.id);
      }
      if (k === "calc") {
        r = rec("calcs", t.id); if (!r) return refuse(e, "unknown calc " + t.id, true, t.id);
        if (p.fix_value === "" || p.fix_value == null) return refuse(e, "no-op: the fix has no value", false, t.id);
        var nv = num(p.fix_value); if (r.result !== "" && V.numEq(num(r.result), nv)) return refuse(e, "no-op: the fix equals the current result", false, t.id);
        var cc = V.calcCheck({ expr: r.expr, result: fmt(nv), result_span: str(p.fix_span), approx: r.approx }, r.inputs.map(valOf));
        if (!cc.ok) return refuse(e, "the fix does not follow from its inputs: " + cc.reason, true, t.id);
        var old = r.result; r.result = fmt(nv); r.value = fmt(cc.value); r.ok = true; r.exact = V.numEq(cc.value, nv); r.rounded = !r.exact;
        if (old === "") { bump(t.id, i, e, old, r.result); return applied(e, t.id, "first value (no row)"); }
        r.corr.push(row(e, old, r.result, { span: str(p.fix_span) })); corrList(e, p, t, old, r.result); bump(t.id, i, e, old, r.result); return applied(e, t.id);
      }
      var TD = { plan: ["plans", "when", "hour"], deadline: ["deadlines", "date", "time"], fcast: ["fcasts", "due", ""] };
      if (p.when && (p.when.iso || (p.when.hour && TD[k] && TD[k][2])) && own(TD, k)) {   // a fix of the day or the time (ml2.x2 retract.when); the text stays
        r = rec(TD[k][0], t.id); if (!r) return refuse(e, "unknown " + k + " " + t.id, true, t.id);
        /* ruling 1 (ml2-gaps): a time is day + hour — the same day with another hour is a fix of the time, never a no-op */
        var hk = TD[k][2], od = str(r[TD[k][1]]), nd = str(p.when.iso) || od, oh = hk ? str(r[hk]) : "", nh = hk ? str(p.when.hour) : "";
        var sameDay = od === nd, sameHour = !nh || nh === oh;
        if (sameDay && sameHour) return refuse(e, "no-op: the same day" + (nh ? " and hour" : ""), false, t.id);
        if (p.when.by && p.when.by !== "none" && !sameDay) r.whenBy = p.when.by;
        if (!sameDay) { r[TD[k][1]] = nd; if (nh) r[hk] = nh;
          r.corr.push(row(e, od, nd, Object.assign({ span: str(p.when.span), field: TD[k][1] }, nh && !sameHour ? { hour: { old: oh, "new": nh } } : {}))); corrList(e, p, t, od, nd); bump(t.id, i, e, od, nd); return applied(e, t.id); }
        r[hk] = nh; r.corr.push(row(e, oh, nh, { span: str(p.when.span), field: hk })); corrList(e, p, t, oh, nh); bump(t.id, i, e, oh, nh); return applied(e, t.id);
      }
      var TV = { plan: ["plans", "text"], guess: ["guesses", "text"], step: ["steps", "text"], deadline: ["deadlines", "what"], fcast: ["fcasts", "q"] };
      if (own(TV, k)) { r = rec(TV[k][0], t.id); if (!r) return refuse(e, "unknown " + k + " " + t.id, true, t.id); return fixText(e, i, p, t, r, TV[k][1]); }
      if ((k === "goal" || k === "lesson") && st.coach[k]) {
        var box = { text: st.coach[k], corr: [] }, n0 = trail.length; fixText(e, i, p, t, box, "text");
        if (trail.length > n0 && trail[trail.length - 1].status === "applied") st.coach[k] = box.text; return;
      }
      if (k === "said" || k === "ans" || k === "field" || ((k === "goal" || k === "lesson") && t.msg_id)) {   // a fix of her words in a message (a goal or lesson not yet booked lives there)
        var nw = str(p.fix_span), old2 = str(t.old_span);
        /* ml2-b3 (ruling Q2'): a take-back of her answer (kind ans) REOPENS the solved state — derived here from the store, whatever rests
           the model gave: her final answer it names (the words taken back and the answer's recorded words inside one another, or her
           answer's message; else the one live final answer) is marked retracted, st.reopened keeps the row, EV.solved reads it. With no
           new words it is her rejection («my answer was wrong»), booked with rests ⊇ solved (rests_by "page" when the model gave none). */
        if (k === "ans") {
          var fin = null, live = ORDER.results.map(function (id) { return M.results[id]; }).filter(function (x) { return x && str(x.kind) === "final" && !x.retracted; });
          live.forEach(function (x) { if (fin) return; var sp = str(x.span || x.text);
            if ((sp && old2 && (V.spanIn(sp, old2) || V.spanIn(old2, sp))) || (t.msg_id && str(x.src_msg) === str(t.msg_id)) || (t.id && str(x.id) === str(t.id))) fin = x; });
          if (!fin && live.length === 1 && !old2 && !t.msg_id && !t.id) fin = live[0];
          var rs = (p.rests || []).slice(), rby = rs.indexOf("solved") >= 0 ? "her" : "page"; if (rs.indexOf("solved") < 0) rs.push("solved");
          var oldW = old2 || str(fin && (fin.span || fin.text));
          if (!nw) st.rejected.push({ kind: k, id: str(t.id), msg_id: str(t.msg_id), old: oldW, at: e.at, by: e.id, rests: rs, rests_by: rby });
          else {
            if (!oldW) return refuse(e, "no old span to correct", true, t.msg_id);
            if (V.norm(oldW) === V.norm(nw)) return refuse(e, "no-op: the fix equals the old span", false, t.msg_id);
            st.said.push({ kind: k, id: str(t.id), msg_id: str(t.msg_id), old: oldW, "new": nw, at: e.at, by: e.id, rests: rs, rests_by: rby }); corrList(e, p, t, oldW, nw);
          }
          if (fin) fin.retracted = { at: e.at, by: e.id, span: e.span, msg: e.src_msg };
          st.reopened.push({ result: fin ? str(fin.id) : "", problem_id: fin ? str(fin.problem_id) : str(e.problem_id), msg_id: str(t.msg_id), old: oldW, at: e.at, by: e.id, src_msg: e.src_msg, from: fin ? "store" : "model" });
          return applied(e, fin ? fin.id : t.msg_id, nw ? "her answer rewritten; the solved state reopens" : "her answer taken back; the solved state reopens");
        }
        if (!nw) { if ((p.rests || []).length) { st.rejected.push({ kind: k, id: str(t.id), msg_id: str(t.msg_id), old: old2, at: e.at, by: e.id, rests: p.rests.slice() }); fcEv(e, t, p, ""); return applied(e, t.msg_id, "rejected by her words"); } return refuse(e, "no-op: the fix is empty", false, t.msg_id); }
        if (!old2) return refuse(e, "no old span to correct", true, t.msg_id);
        if (V.norm(old2) === V.norm(nw)) return refuse(e, "no-op: the fix equals the old span", false, t.msg_id);
        st.said.push({ kind: k, id: str(t.id), msg_id: str(t.msg_id), old: old2, "new": nw, at: e.at, by: e.id, rests: (p.rests || []).slice() });
        corrList(e, p, t, old2, nw); fcEv(e, t, p, nw); return applied(e, t.msg_id);
      }
      return refuse(e, "unsupported target kind " + k, true, t.id);
    }

    log.forEach(function (e, i) {
      if (idx[e.id] !== i) return; curE = e;
      if (e.kind === "Undo") { var j = own(idx, e.supersedes) ? idx[e.supersedes] : -1, okU = j >= 0 && j < i && takeable(log[j]);
        trail.push({ ev: e.id, kind: "Undo", status: !okU ? "refused" : undone[e.id] ? "undone" : "applied", target: str(e.supersedes), reason: okU ? "" : "nothing to take back" }); return; }
      if (undone[e.id]) { trail.push({ ev: e.id, kind: e.kind, status: "undone", target: str((e.payload && (e.payload.target || {}).id) || (e.payload && e.payload.rid) || "") }); return; }
      var errs = EV.check(e); if (errs.length) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "malformed: " + errs.join("; ") }); return; }
      var p = e.payload, x;
      switch (e.kind) {
        case "NewProblem": put("problems", p.rid, { id: p.rid, statement: str(p.statement), kind: str(p.kind), nat: str(p.nat), own: str(p.own || "her"), at: e.at, src_msg: e.src_msg }); break;
        case "Datum":
          /* ml2-b1 (G10): the fix carries the replacing datum's own unit (her value_span alone names none); a retract of the same message owns the fix (G11) */
          if (p.replaces && rec("data", p.replaces) && p.fixed_by !== "retract") { fixDatum(e, i, { fix_value: p.value, fix_span: p.value_span || e.span, fix_unit: str(p.unit), corr_id: p.rid, rests: [] }, { kind: "datum", id: p.replaces, msg_id: "", old_span: "" }, rec("data", p.replaces)); }
          x = rec("data", p.rid);
          if (x) { var o0 = x.value; x.value = str(p.value); x.unit = str(p.unit); bump(p.rid, i, e, o0, x.value); }
          else { x = { id: p.rid, name: str(p.name), value: str(p.value), unit: str(p.unit), problem_id: e.problem_id, span: e.span, src_msg: e.src_msg, at: e.at, corr: [] };
            if (p.value_span) x.value_span = str(p.value_span); if (p.range && str(p.range.lo) !== "") { x.value = ""; x.range = { lo: str(p.range.lo), hi: str(p.range.hi) }; }
            put("data", p.rid, x); node(p.rid, [], i); }
          if (p.replaces) M.data[p.rid].replaces = str(p.replaces);
          break;
        case "Calc":
          /* ruling Q1 (ml2-gaps2): judged on the values she HAD (derive.vals); an input with no value then, or an event without vals (an open
             record, an older recording), is judged on its value now */
          var ins = (e.derive.inputs || []).map(str), wv = writeVals(e), iv = ins.map(function (I, k) { return wv && wv[k] !== "" ? num(wv[k]) : valOf(I); }), cc = V.calcCheck({ expr: e.derive.expr, result: str(p.result), result_span: str(p.result_span), approx: !!p.approx }, iv);
          if (p.replaces) {   // she re-derives an open calc (ml2.x2): what was computed from the old line is stale
            /* ruling 4 (ml2-gaps): the replaced line is NOT rewritten — it keeps its own expr, inputs, result and verdict, marked replacedBy;
               its dependents go stale (its value changed for them: ver, not der) and their re-value follows the live line */
            var oc = rec("calcs", p.replaces);
            if (oc && !oc.replacedBy && !(str(oc.expr).replace(/ /g, "") === str(e.derive.expr).replace(/ /g, "") && J(oc.inputs) === J(ins) && oc.result !== "" && V.numEq(num(oc.result), num(p.result)))) {
              oc.replacedBy = p.rid; oc.replaced = { by: p.rid, at: e.at, ev: e.id }; bump(p.replaces, i, e, oc.result, str(p.result), true);
            }
          }
          x = { id: p.rid, expr: e.derive.expr, inputs: ins, result: str(p.result), value: cc.value == null ? "" : fmt(cc.value), ok: !!cc.ok, exact: str(p.result) === "" ? !!cc.ok : cc.value != null && V.numEq(cc.value, num(p.result)), rounded: !!cc.rounded, approx: !!p.approx, problem_id: e.problem_id, span: e.span, src_msg: e.src_msg, at: e.at, corr: [] };
          if (p.result_span) x.result_span = str(p.result_span); if (p.said) { x.said = str(p.said); x.carried = Number(p.carried); }   // 3b: her written number and the scale carried from her operands
          /* ml2-b4 (ML2_STU): judged on an input with no value in the store (her datum dropped by the verifier, or never booked) ⇒ unjudged, never ✗ */
          if (flagOn("ML2_STU") && !cc.ok && iv.some(function (v) { return !isFinite(v); })) { x.unjudged = true; x.missing = ins.filter(function (I, k) { return !isFinite(iv[k]); }); }
          put("calcs", p.rid, x); node(p.rid, ins, i); if (wv) wrote[p.rid] = { vals: wv, i: i, at: e.at }; break;
        case "Plan":
          if (p.same_as && rec("plans", p.same_as)) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "the same plan said again (" + p.same_as + ")", target: p.same_as }); return; }
          var w = p.when || {}; x = { id: p.rid, text: str(p.text), when: str(w.iso), at: e.at, d: str(e.at).slice(0, 10), done: false, state: "open", problem_id: e.problem_id, src_msg: e.src_msg, corr: [] };
          if (w.hour) x.hour = str(w.hour); if (w.by && w.by !== "none") x.whenBy = w.by;
          if (p.on_guess) x.onGuess = str(p.on_guess); if (p.step_id) x.step = { id: str(p.step_id) }; if (p.repeat && p.repeat.per) x.repeat = copy(p.repeat);
          if (e.derive) x.inputs = e.derive.inputs.slice();
          if (p.held_id) resolveHeld(p.held_id, p.rid, e, x);
          put("plans", p.rid, x); if (e.derive) node(p.rid, e.derive.inputs, i); break;
        case "PlanDone":
          x = rec("plans", p.plan_id); if (!x || x.state !== "open") { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "no open plan " + p.plan_id, target: p.plan_id }); return; }
          x.done = true; x.state = p.done === false ? "notdone" : "done"; x.doneAt = e.at; if (p.when && p.when.iso) { x.doneDay = str(p.when.iso); if (p.when.by && p.when.by !== "none") x.doneBy = p.when.by; } break;
        case "Deadline":
          var wd = p.when || {}; x = { id: p.rid, type: "deadline", what: str(p.what), date: str(wd.iso), done: false, problem_id: e.problem_id, src_msg: e.src_msg, corr: [] }; if (wd.hour) x.time = str(wd.hour);
          if (p.replaces) { var od2 = rec("deadlines", p.replaces); if (od2 && !od2.done && !od2.moved) { od2.moved = { to: p.rid, date: x.date, at: e.at, by: e.id }; x.movedFrom = p.replaces; } }   // a moved deadline: the old row stays, marked moved
          if (p.held_id) resolveHeld(p.held_id, p.rid, e, x);
          put("deadlines", p.rid, x); break;
        case "DeadlineDone":
          x = rec("deadlines", p.deadline_id); if (!x || x.done) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "no open deadline " + p.deadline_id, target: p.deadline_id }); return; }
          x.done = true; x.doneAt = e.at; x.how = p.how === "cancelled" ? "cancelled" : "done"; if (p.outcome) x.outcome = str(p.outcome); if (p.when && p.when.iso) { x.doneDay = str(p.when.iso); if (p.when.by && p.when.by !== "none") x.doneBy = p.when.by; } break;
        case "Past": st.past.push({ id: e.id, k: "pastact", at: e.at, day: str((p.when || {}).iso), quote: e.span, src: { mid: e.src_msg }, by: "her" }); break;
        case "Forecast":
          x = { id: p.rid, type: "fcast", q: str(p.q), p: p.p == null ? null : Number(p.p), due: str((p.due || {}).iso), src: { mid: e.src_msg, quote: e.span }, by: "chat", pHist: [], corr: [] };
          if (p.outcome && p.outcome.verdict) { x.outcome = outWord(p.outcome.verdict); x.outcomeAt = e.at; x.judgedBy = { kind: "chat", mid: e.src_msg, quote: str(p.outcome.span) }; }   // ml2.x5: told with its outcome ⇒ settled at once
          if (p.held_id) { resolveHeld(p.held_id, p.rid, e, x); if (p.p_msg) x.pMsg = str(p.p_msg); }   // ml2-b5 (FCOMIT): a held forecast completed by her confidence
          if (p.subj) x.subj = str(p.subj);   // ml2-b10 (FCSUBJ): her clause as she reads the row
          put("fcasts", p.rid, x); break;
        case "ForecastUpdate":
          x = rec("fcasts", p.fc_id); if (!x || x.outcome) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "no open forecast " + p.fc_id, target: p.fc_id }); return; }
          if (x.p === Number(p.p)) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "no-op: the same confidence", target: p.fc_id }); return; }
          x.pHist.push({ p: x.p, at: e.at, by: e.id }); x.p = Number(p.p); break;
        case "Verdict":
          x = rec("fcasts", p.fc_id); if (!x || x.outcome) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "no open forecast " + p.fc_id, target: p.fc_id }); return; }
          x.outcome = outWord(p.outcome); x.outcomeAt = e.at; x.judgedBy = { kind: "chat", mid: e.src_msg, quote: e.span };
          if (Array.isArray(p.nums9) && p.nums9.length) x.outcomeNums = p.nums9.slice(); else delete x.outcomeNums;   // ml2-b9 (FCEV3): the outcome numbers on record
          break;
        case "Guess": put("guesses", p.rid, { id: p.rid, text: str(p.text), at: e.at, problem_id: e.problem_id, src_msg: e.src_msg, corr: [] }); break;
        case "GuessRes":
          x = rec("guesses", p.guess_id); if (!x) { trail.push({ ev: e.id, kind: e.kind, status: "refused", reason: "no guess " + p.guess_id, target: p.guess_id }); return; }
          x.res = str(p.res); x.resAt = e.at; break;
        case "Step":
          x = rec("steps", p.step_id);
          if (!x) { x = { id: str(p.step_id), problem_id: e.problem_id, text: str(p.text), done: str(p.done), quote: p.text ? "" : e.span, at: e.at, src_msg: e.src_msg, corr: [], kind_: "step" }; if (e.derive) x.dep = e.derive.inputs.slice(); put("steps", x.id, x); if (e.derive) node(x.id, e.derive.inputs, i); }
          else { x.done = str(p.done); x.quote = e.span; x.reportAt = e.at; }
          break;
        case "Result":
          x = { id: p.rid, kind: str(p.kind), value: str(p.value), text: str(p.text), step: str(p.step), problem_id: e.problem_id, span: e.span, src_msg: e.src_msg, at: e.at, corr: [] };
          if (p.calc_id) x.calc_id = str(p.calc_id);
          if (e.derive) x.inputs = e.derive.inputs.slice(); put("results", p.rid, x); if (e.derive) node(p.rid, e.derive.inputs, i); break;
        case "Correction": correction(e, i); return;
        case "GoalUpdate": st.coach.goal = str(p.text); break;
        case "Register": st.coach.register = str(p.value); break;
        case "Age": st.coach.age = p.years == null ? null : Number(p.years); break;
        case "Role": st.coach.role = str(p.value); break;
        case "Taste": st.coach.taste = p.value === "text" ? e.span : str(p.value); break;
        case "BestQ": st.coach.best_q = e.span; break;
        case "Lesson": st.coach.lesson = e.span; break;
        case "Stuck": st.coach.stuck = !!p.value; break;
        case "Cause": st.coach.cause = str(p.kind); break;
        case "Rhythm": st.coach.rhythm = { per: str(p.per), n: Number(p.n || 0), span: e.span }; break;
        case "Defer": st.promises.push({ id: e.id, ask: str(p.ask), at: e.at, done: false, by: "model", mid: str(p.msg_id) }); break;
        case "Answer": st.coach.answers.push({ question_id: str(p.question_id), value: str(p.value), value_span: str(p.value_span), at: e.at, mid: e.src_msg }); break;
        case "Prereq": st.coach.prereqs.push({ concept: str(p.concept), step_id: str(p.step_id), parent: str(p.parent), span: e.span, at: e.at }); break;
        case "Learned": st.coach.learned.push({ concept: str(p.concept), span: e.span, at: e.at }); break;
        case "Sys": st.coach.sys.push({ sheet: p.sheet, kind: str(p.kind), span: e.span, at: e.at }); break;
        case "Check": st.coach.checks.push({ span: e.span, problem_id: e.problem_id, at: e.at }); break;
        case "Part": put("parts", p.rid, { id: p.rid, role: str(p.role), text: str(p.text), problem_id: e.problem_id, span: e.span, src_msg: e.src_msg, at: e.at }); break;
        case "Hold": put("held", p.rid, { id: p.rid, field: str(p.field), span: e.span, options: (p.options || []).map(str), src_msg: e.src_msg, at: e.at, resolved: null }); break;
      }
      applied(e, p.rid || p.plan_id || p.deadline_id || p.fc_id || p.guess_id || p.step_id || "");
    });

    /* staleness: an input changed after the record was (re)derived, or an input is stale — reachability over derive.inputs */
    var memo = {}, busy = {};
    function staleOf(id) {
      if (own(memo, id)) return memo[id];
      if (!own(inputsOf, id) || busy[id]) return null;
      busy[id] = true; var best = null, W = own(wrote, id) && der[id] === wrote[id].i ? wrote[id] : null;
      inputsOf[id].forEach(function (I, k) {
        if (I.indexOf("lit:") === 0 || !own(ver, I)) return;
        var c = ver[I] > (own(der, id) ? der[id] : ver[id]) ? (cause[I] || { seq: ver[I], at: "", frag: "", fix: "", by: "" }) : null, s = staleOf(I);
        /* ruling Q1 (ml2-gaps2): the value she had for this input when she wrote the line is not its value now (a take-back of the correction
           she wrote it under) ⇒ stale: its inputs changed. Compared on the same record only — never a digit relation between records */
        if (!c && W && W.vals[k] !== "") { var now = valOf(I), then = num(W.vals[k]);
          if (!(isFinite(now) && V.numEq(now, then))) c = changedBy(I, then, now, W); }
        [c, s].forEach(function (z) { if (z && (!best || z.seq > best.seq)) best = z; });
      });
      busy[id] = false; memo[id] = best; return best;
    }
    /* the mark of a write-time change: her value then ⇒ the value now, at the line's own time. It names no event: in the log WITHOUT a
       taken-back correction there is none, and «take-back = fold without it» (P1) must hold exactly — the same fold over the same events */
    function changedBy(I, then, now, W) { return { seq: W.i, at: W.at, frag: fmt(then), fix: isFinite(now) ? fmt(now) : "", by: "" }; }
    var reMemo = {};
    function cur(I, depth) { if (I.indexOf("lit:") === 0) return Number(I.slice(4)); var c = rec("calcs", I);
      if (c && c.replacedBy && rec("calcs", c.replacedBy) && (depth || 0) < 16) return cur(c.replacedBy, (depth || 0) + 1);   // ruling 4: the live line
      if (c && staleOf(I)) return reOf(I); return valOf(I); }
    function reOf(id) {
      if (own(reMemo, id)) return reMemo[id]; reMemo[id] = null;
      var c = rec("calcs", id); if (!c) return null;
      try { reMemo[id] = clean(V.evalExpr(c.expr, c.inputs.map(cur))); } catch (er) { reMemo[id] = null; }
      return reMemo[id];
    }
    ["calcs", "plans", "results", "steps"].forEach(function (view) {
      ORDER[view].forEach(function (id) {
        var s = staleOf(id); if (!s) return; var r = M[view][id];
        var nums = []; if (view === "calcs") { var v0 = r.result !== "" ? num(r.result) : num(r.value); nums.push({ v: isFinite(v0) ? v0 : null, re: reOf(id) }); }
        r.stale = { frag: s.frag, fix: s.fix, at: s.at, nums: nums, by: s.by };
      });
    });

    var state = {};
    VIEW_KEYS.forEach(function (k) { state[k] = ORDER[k].map(function (id) { var r = copy(M[k][id]); delete r.kind_; return r; }); });
    ["promises", "past", "said", "rejected", "corrections", "asks", "story", "coach"].forEach(function (k) { state[k] = copy(st[k]); });
    if (st.reopened.length) state.reopened = copy(st.reopened);   // ml2-b3 (Q2'): only when a take-back of her answer happened (older folds keep their exact shape)
    state.prov = copy(PROV);
    return { state: state, trail: trail };
  };
  /* ml2-b1 item 7: the records booked under problem pid at write time, in writing order ⇒ [{view, id, rec, prov}] (pure; a record whose
     problem was not named — prob_from "none" — belongs to no problem). Nothing in the page reads it yet: the a45 📜 import keeps its own
     reading until the STORY switch (design §4.1 «ml2.x6 proposal») */
  EV.ofProblem = function (state, pid) {
    var P = (state && state.prov) || {}, out = []; pid = str(pid); if (!pid) return out;
    VIEW_KEYS.forEach(function (v) { ((state && state[v]) || []).forEach(function (r) { var pv = P[r.id]; if (pv && pv.view === v && pv.problem_id === pid) out.push({ view: v, id: r.id, rec: r, prov: pv }); }); });
    return out.sort(function (a, b) { return a.prov.at < b.prov.at ? -1 : a.prov.at > b.prov.at ? 1 : 0; });
  };
  EV.state = function (log, opts) { return EV.fold(log, opts).state; };
  /* ml2-b3 (ruling Q2'): the solved state, derived from the store — the problems with a live final answer (a final Result not taken back).
     A take-back of her answer (kind ans) reopens it with no rests needed from the model; an Undo of that take-back closes it again (the fold
     replays without it) */
  EV.solved = function (state) {
    var o = {}; ((state && state.results) || []).forEach(function (r) { if (r && str(r.kind) === "final" && !r.retracted) o[str(r.problem_id) || "-"] = str(r.id); });
    return o;
  };

  /* ---------- the derivation graph and reachability ---------- */
  EV.graph = function (state) {
    var out = [];
    ["calcs", "plans", "results", "steps"].forEach(function (k) { ((state && state[k]) || []).forEach(function (r) { var ins = r.inputs || r.dep; if (Array.isArray(ins)) out.push({ id: r.id, inputs: ins.filter(function (x) { return str(x).indexOf("lit:") !== 0; }) }); }); });
    return out;
  };
  /* the ids reachable from the seeds over the edges input -> record (the seeds themselves excluded), sorted */
  EV.reach = function (nodes, seeds) {
    var seen = {}, S0 = {}; (seeds || []).forEach(function (s) { seen[s] = true; S0[s] = true; });
    var grew = true; while (grew) { grew = false; (nodes || []).forEach(function (n) { if (!seen[n.id] && n.inputs.some(function (i) { return seen[i]; })) { seen[n.id] = true; grew = true; } }); }
    return Object.keys(seen).filter(function (k) { return !S0[k]; }).sort();
  };
  EV.staleIds = function (state) {
    var o = []; ["calcs", "plans", "results", "steps"].forEach(function (k) { ((state && state[k]) || []).forEach(function (r) { if (r.stale) o.push(r.id); }); });
    return o.sort();
  };

  if (A) A.EV49 = EV;
  if (typeof module === "object" && module && module.exports) module.exports = EV;
})(typeof APP !== "undefined" ? APP : null);
