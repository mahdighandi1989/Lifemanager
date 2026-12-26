// ml2 step S5 (docs/decisions/2026-12-23-ml2-design.md §7.2): the CLASS of every shadow diff entry (APP.ML2_DIFF) of a recorded replay.
//  Classes (§7.2, the C206 classes of the whole-tour diff):
//    intended     the new path differs ON PURPOSE: the design (or a recorded ruling) replaces that old decision — the rule names which
//    side-effect  a consequence that is not a different decision about her words: the two sides project different concepts, cover
//                 different records, or name one record with keys of a different extent; OR an unintended consequence of the new
//                 path — then it carries `harm` and must be fixed before its family switches (as C206 side effects were removed)
//    environment  the replay's own inputs: a missing / failed recording, a superseded entry, or the RECORDED OUTPUT itself missing
//                 something her message says (`harm: "model-miss: …"` — the model side, measured by the scorer, not the page logic)
//    unexplained  no rule found the cause — counted, never hidden (§7.4 gate: 0 before a family switches)
//  Every entry gets `rule` and `why`. The rules read only the entry, the turn's ml2rec record (her message, the X48 context, the output,
//  the events), the fold of the recorded events (the store's trail: applied / refused) and the other entries of the same turn. A manual
//  table tests/fixtures/ml2rec/<run>/CLASS.json, keyed «<her message, first 40 chars>|<family>|<kind>|<key>», overrides a rule only with a
//  written reason. Nothing here is page code: the page never classifies anything.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const CLASSES = ['intended', 'side-effect', 'environment', 'unexplained'];
const str = (x) => x == null ? '' : String(x);
const J = (x) => JSON.stringify(x);
const normT = (t) => str(t).normalize('NFC').replace(/[\u064a]/g, '\u06cc').replace(/[\u0643]/g, '\u06a9').replace(/[\u06f0-\u06f9]/g, d => String(d.charCodeAt(0) - 0x06f0)).replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
  .replace(/\u066b/g, '.').replace(/[\u200c\u200d\u0640\u064b-\u065f]/g, '').replace(/=>/g, ' ').replace(/[«»"'،,!?\u061f\u061b:;()\[\]\u2026]/g, ' ').replace(/\s+/g, ' ').trim();
const nums = (t) => (normT(t).match(/\d+(?:\.\d+)?/g) || []).map(Number);
const words = (t) => normT(t).replace(/[.]/g, ' ').split(' ').filter(w => w.length > 1);
const wEq = (a, b) => a === b || (a.length >= 3 && b.length >= 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0));
function similar(a, b, wordsOnly) {
  const na = nums(a), nb = nums(b); if (!wordsOnly && na.length && nb.length && na.some(x => nb.indexOf(x) >= 0)) return true;
  const A = words(a), B = words(b); if (!A.length || !B.length) return false;
  const inter = A.filter(w => B.some(v => wEq(w, v))).length; return inter / Math.min(A.length, B.length) >= 0.5;
}
const overlap = (a, b) => { const x = normT(a), y = normT(b); return !!x && !!y && (x.indexOf(y) >= 0 || y.indexOf(x) >= 0 || similar(a, b)); };
const pref = (k) => str(k).split('|')[0];
const rest = (k) => str(k).slice(pref(k).length + 1);
const fixPart = (k) => { const r = rest(k), i = r.indexOf('=>'); return i >= 0 ? r.slice(i + 2) : r; };
const P = (e, side) => ((e.prov || {})[side] || [])[0] || {};
const ARB_GONE = { prior: 1, settle: 1, recheck: 1, rejudge: 1, goal: 1, done: 1 };
const ARB_SURVIVES = { round: 1, fit: 1, date: 1, diag: 1, corr: 1 };
const R_ = (cls, why, harm) => harm ? { class: cls, why, harm } : { class: cls, why };

/* the rules, in order; each returns null or {class, why, harm?} */
const RULES = [
  { id: 'SUP', test: (e) => e.sup ? R_('environment', 'superseded by follow-up ' + e.sup + ' of the same turn (the whole chain was compared again; the later entry counts)') : null },
  { id: 'EXTRACT-FAILED', test: (e) => e.kind === 'extract_failed' ? R_('environment', 'no recorded extractor output reached this turn (ExtractFailed): nothing is booked; the recording, not the page, is missing') : null },
  { id: 'PAIR', test: (e) => e.pair && e.pairSame ? R_('side-effect', 'the same record on both sides (paired with ' + e.pair + '): her span and the page\'s own text name it to a different extent; the values agree') : null },
  { id: 'PAIR-PROJ', test: (e) => e.pair && e.pairProj ? R_('side-effect', 'the same record on both sides (paired with ' + e.pair + '); the old projection has no ' + e.pairProj + ' for it (session plans keep their day in the date records), the new one does') : null },

  /* ---------- STORY ---------- */
  { id: 'STORY-SPLIT', test: (e, c) => e.family === 'STORY' && e.kind === 'only_ml2' && rest(e.key) === 'chat' && c.shadowPid(e)
      ? R_('side-effect', 'her problem statement is booked as the shadow\'s own problem (' + c.shadowPid(e) + '); the coach creates the page\'s live problem with its own id (live_new is a coach action — id-referencing only from S8′), so one problem has two ids until then') : null },
  { id: 'STORY-BYID', test: (e, c) => e.family === 'STORY' && e.kind === 'only_ml2' && rest(e.key) !== 'chat' && c.sameTurn(e, x => x.family === 'STORY' && x.kind === 'only_old' && (rest(x.key) === 'chat' || rest(x.key) !== rest(e.key)))
      ? R_('intended', 'problem_ref names, by id from the context, the problem her message works on' + (c.focused(e, rest(e.key)) ? ' (the focused one)' : ' (a listed problem she names, not the focused one)') + '; the old engine filed it elsewhere (story assignment by overlap, design §5.2 sameProblem / frames26 — replaced by problem_ref)') : null },
  { id: 'STORY-BYID-OLD', test: (e, c) => e.family === 'STORY' && e.kind === 'only_old' && c.sameTurn(e, x => x.family === 'STORY' && x.kind === 'only_ml2' && rest(x.key) !== rest(e.key))
      ? R_('intended', 'the other half of STORY-BYID / STORY-SPLIT: where the old engine filed the message that the new path assigns by id') : null },
  { id: 'STORY-COVER', test: (e, c) => e.family === 'STORY' && e.kind === 'only_ml2' && rest(e.key) !== 'chat'
      ? R_('side-effect', 'the old story ledger records items only for her data / claim lines; the new path tags every record of the turn (a correction, a plan, a register…) with its problem — same problem, wider coverage') : null },
  { id: 'STORY-NONE', test: (e, c) => e.family === 'STORY' && e.kind === 'only_old' && rest(e.key) !== 'chat' && c.out(e) && c.out(e).problem_ref === 'none' && c.events(e).length > 0 && !c.modelMiss(e)
      ? R_('intended', 'the extractor reads this message as about no problem (her side calculation / aside; problem_ref none); the old engine filed it under the focused problem by default') : null },
  { id: 'STORY-NOEVENT', test: (e, c) => e.family === 'STORY' && e.kind === 'only_old' && c.out(e) && c.events(e).filter(v => v.problem_id).length === 0 && (c.out(e).problem_ref === rest(e.key) || c.out(e).problem_ref === 'none' || rest(e.key) === 'chat') && !c.modelMiss(e)
      ? R_('side-effect', 'the new path read the same message (problem_ref ' + (c.out(e) || {}).problem_ref + ') and booked no problem-bound record from it, so it has no story fact for the turn; the old ledger keeps the line itself') : null },
  { id: 'STORY-DUP', test: (e, c) => e.family === 'STORY' && e.kind === 'only_old' && rest(e.key) === 'chat' && c.events(e).some(v => v.problem_id && v.problem_id.indexOf('#') < 0)
      ? R_('side-effect', 'the old engine filed the line twice — under the live problem (that fact agrees with the new path) and in the session chat ledger; the chat copy has no counterpart') : null },
  { id: 'STORY-MISS', test: (e, c) => e.family === 'STORY' && e.kind === 'only_old' && c.modelMiss(e)
      ? R_('environment', 'the recorded output left problem_ref «none» on a message about ' + rest(e.key) + ' (her words continue that problem)', 'model-miss: problem_ref omitted') : null },

  /* ---------- LOOP ---------- */
  { id: 'ARB-GONE', test: (e) => e.family === 'LOOP' && e.kind === 'only_old' && /^answer\|/.test(e.key) && ARB_GONE[rest(e.key)]
      ? R_('intended', 'the a47 provider «' + rest(e.key) + '» disappears under ML2 (Q51.ARB_MAP: its question existed only because the page guessed what her words meant); answers bind only by question_id') : null },
  { id: 'ARB-NARROWED', test: (e, c) => e.family === 'LOOP' && e.kind === 'only_old' && /^answer\|/.test(e.key) && ARB_SURVIVES[rest(e.key)] && !c.shadowAsked(e, rest(e.key))
      ? R_('intended', 'the a47 arbiter bound her message to its «' + rest(e.key) + '» question by word matching; the shadow asked no such question (Q51.ARB_MAP: ' + rest(e.key) + ' is narrowed — a day inside the calendar grammar (ruling Q1), a correct rounding (R1), a fix the store applies ask nothing), so nothing binds') : null },
  { id: 'COACH-Q', test: (e) => e.family === 'LOOP' && /^answer\|coach$/.test(e.key) ? R_('side-effect', 'coach.ansLog: her answer to the COACH\'s own question; the page ask queue (Q51) holds page questions only, so the new path has no counterpart (out of ML2 scope, design §2)') : null },
  { id: 'ASK-DATE', test: (e) => e.family === 'LOOP' && e.kind === 'only_old' && /^ask#/.test(e.key) && /^\u{1F4C5}/u.test(str(P(e, 'old').span))
      ? R_('intended', 'the old engine\'s 📅 date question (' + str(P(e, 'old').span).slice(0, 90) + '); under ML2 a day inside the calendar grammar is computed by the page and booked without a question (STATE ruling Q1; Q51.ARB_MAP date narrowed, done gone) — fewer closed questions to her (FIX33 rule)') : null },
  { id: 'ASK-ML2', test: (e) => e.family === 'LOOP' && e.kind === 'only_ml2' && /^ask#/.test(e.key)
      ? R_('intended', 'the shadow\'s one question of the turn (' + str(P(e, 'ml2').kind) + ' / ' + str(P(e, 'ml2').field) + ': ' + str(P(e, 'ml2').why).slice(0, 100) + ')') : null },
  { id: 'RHYTHM-PROJ', test: (e) => e.family === 'LOOP' && e.key === 'rhythm' && e.kind !== 'only_ml2'
      ? R_('side-effect', 'the old side projects the practice record\'s urhythm (written when the coach opens a practice file, whatever she said this turn); the new path projects only a rhythm she states in the message') : null },

  /* ---------- STAGE ---------- */
  /* ml2-gaps (STATE ruling 6 of «ml2-s5 DONE»): the STAGE gate compares ROUTING (the 🧭 stage), never the coach's progress event — such an
     entry is outside the gate's count (gate: 'outside'; tally.outside), still listed and classified */
  { id: 'COACHEV-STAGE', test: (e) => e.family === 'STAGE' && e.kind === 'only_old' && e.key === 'result' && /coachEv/.test(str(P(e, 'old').src))
      ? Object.assign(R_('side-effect', 'session.coachEv «chatok» is the coach\'s report that the message advanced a stage — a stage-progress event, not her stated result and not a routing decision; the new path books those lines as calcs / checks and derives the stage from the records (design §5.2 A.ROUTE.model). Outside the STAGE gate (§7.4: the gate compares routing — the 🧭 stage — not this projection)'), { gate: 'outside' }) : null },
  { id: 'OWNLOG-PART', test: (e) => e.family === 'STAGE' && e.kind === 'only_old' && /^part\|/.test(e.key) && /ownLog/.test(str(P(e, 'old').src))
      ? R_('intended', 'coach.ownLog: the part of the problem the COACH reported she stated; the new path books a part only from her own span (parts / data, every span checked) — the coach\'s reading is no longer the record (design §3, STMT)') : null },
  { id: 'ML2-PART', test: (e, c) => e.family === 'STAGE' && e.kind === 'only_ml2' && /^part\|/.test(e.key) && c.spanOk(e)
      ? R_('intended', 'the new path books the part from her exact words (span verified); the old engine books stated parts only when the coach reports them (ownLog)') : null },
  { id: 'ML2-STAGE-REC', test: (e, c) => e.family === 'STAGE' && e.kind === 'only_ml2' && /^(stuck|check|step|result|role\|teacher)$/.test(e.key) && c.spanOk(e)
      ? R_('intended', 'a STAGE record read from her exact words (span verified: «' + str(P(e, 'ml2').span).slice(0, 60) + '»); the old engine reaches it only through the coach\'s report or its own patterns (ARB.stuck, chkMsgsOk, stepCls), which did not fire this turn') : null },
  { id: 'CHECKREP', test: (e) => e.family === 'STAGE' && e.key === 'check' && /checkRep/.test(str(P(e, 'old').src))
      ? R_('side-effect', 'coach.checkRep is the coach\'s list of check messages, re-keyed whenever it reports again; the projection sees a changed record, not another reading') : null },

  /* ---------- TK ---------- */
  { id: 'TK-REFUSED', test: (e, c) => e.family === 'TK' && e.kind === 'only_old' && c.refusedFix(e)
      ? R_('side-effect', 'her fix «' + fixPart(e.key).slice(0, 50) + '» reached the store as a Correction and was REFUSED (' + c.refusedFix(e) + ') with no question; the old engine applied it', 'gap: ' + c.refusedFix(e) + ' — the store drops her fix silently') : null },
  { id: 'TK-SAME-FIX', test: (e, c) => e.family === 'TK' && e.kind === 'only_old' && c.sameFix(e)
      ? R_('side-effect', 'the same correction, the same value reached (' + c.sameFix(e) + '); the old engine keeps it under another fragment / in a second ledger (coach.retracts and session.retracts) or as an undo-of-undo') : null },
  { id: 'TK-SAME-FIX-ML2', test: (e, c) => e.family === 'TK' && e.kind === 'only_ml2' && c.sameTurn(e, x => x.family === 'TK' && x.kind === 'only_old' && similar(fixPart(x.key), fixPart(e.key)))
      ? R_('side-effect', 'the other half of TK-SAME-FIX: the new path\'s key for the same correction') : null },
  { id: 'TK-SAID', test: (e, c) => e.family === 'TK' && e.kind === 'only_ml2' && /^corr\|/.test(e.key) && /^(said|lesson|goal|field)$/.test(c.corrKind(e))
      ? R_('intended', 'her correction of something she SAID (kind ' + c.corrKind(e) + ', no record id): the new path books it as one Correction with her spans; the old engine records only the corrections its patterns place on a known record') : null },
  { id: 'TK-ML2', test: (e, c) => e.family === 'TK' && e.kind === 'only_ml2' && /^(corr|undo)\|/.test(e.key) && c.spanOk(e)
      ? R_('intended', 'retract[] by target id, spans verified (design §3.3: retractCheck / retractApply replaced); the old engine read this correction differently or not at all this turn') : null },

  /* ---------- ST ---------- */
  /* ml2-gaps2 (STATE ruling Q1 of «ml2-gaps DONE»): a line keeps the verdict of the values she had when she wrote it (derive.vals); when an
     input's value now is not that value (her take-back of the correction she wrote it under), the line is stale — not ✗ */
  { id: 'ST-STALE-WROTE', test: (e, c) => e.family === 'ST' && e.kind === 'only_ml2' && /^stale\|/.test(e.key) && c.wroteStale(e)
      ? R_('intended', 'her line was written on ' + c.wroteStale(e) + '; a take-back since changed that input, so the line keeps its write-time verdict and is stale (inputs changed), never re-judged ✗ (ruling Q1, derive.vals)') : null },
  { id: 'ST-REACH', test: (e) => e.family === 'ST' && e.kind === 'only_ml2' && /^stale\|/.test(e.key)
      ? R_('intended', 'staleness is reachability over derive.inputs from the corrected value (design §3.3); the old engine finds dependents by digit relations (staleCore25) and has no mark under this key') : null },
  { id: 'ST-OLD-VALUE', test: (e, c) => e.family === 'ST' && e.kind === 'only_old' && /^stale\|/.test(e.key) && c.oldValueLine(e)
      ? R_('intended', 'the old engine marks the corrected value\'s OWN line stale (' + rest(e.key).slice(0, 40) + ': a value she replaced, ' + c.oldValueLine(e) + '); under ML2 that value is superseded by the Correction, and only what is computed from it is stale') : null },

  /* ---------- DATE / FC ---------- */
  /* ml2-b8 (ruling_run4 minor item; run-4 tD2 t3, oA1 t3, s20 t3, s31 t4): a forecast she HELD (context.open.held, field fcast: her sentence
     with no confidence, or a percent of two readings) completed by her number in the next message — the turn's Forecast names that hold
     (held_id) and books her held words; the old engine makes no row from a bare number */
  { id: 'FC-HELD', test: (e, c) => e.family === 'FC' && e.kind === 'only_ml2' && /^fcast\|/.test(e.key) && c.heldDone(e)
      ? R_('intended', 'her held forecast ' + c.heldDone(e) + ' is completed by her confidence in this message (held_id, contract ml2.x5 / FCOMIT + FCHELD): the store books her own held words with that p; the old engine books no row from a bare number (ruling_run2: not a defect)') : null },
  { id: 'DATE-FIX', test: (e, c) => (e.family === 'DATE' || e.family === 'FC') && e.kind === 'only_ml2' && c.touchedBy(e)
      ? R_('intended', 'her ' + c.touchedBy(e) + ' of this record by its id (the day / state checked by the page calendar); the old engine moved it at another turn (after its date question) or not at all') : null },
  { id: 'DATE-ML2', test: (e, c) => (e.family === 'DATE' || e.family === 'FC') && e.kind === 'only_ml2' && c.spanOk(e)
      ? R_('intended', 'a plan / deadline / past act / forecast the extractor reads from her exact words, its day checked by the page calendar; the old engine (PR.herDates / pastAct32 / predExplicit) did not book it this turn') : null },
  { id: 'DATE-READ-OTHER', test: (e, c) => (e.family === 'DATE' || e.family === 'FC') && e.kind === 'only_old' && c.readAs(e)
      ? R_('intended', 'the old engine booked «' + str(P(e, 'old').span).slice(0, 50) + '» as a ' + pref(e.key) + '; the extractor reads the same words as ' + c.readAs(e) + ' (contract rulings: a «must by» is a deadline; a rule of conduct is a lesson; a story told as background / regret is narration; rhythm alone when the repeated thing is practice; in-solution checks are not past acts)') : null },
  { id: 'DATE-CONFIRM', test: (e, c) => e.family === 'DATE' && e.kind === 'only_old' && (c.sameTurn(e, x => x.family === 'LOOP' && x.kind === 'only_old' && /^answer\|(date|done)$/.test(x.key)) || c.prevAsk(e))
      ? R_('intended', 'the old engine moves the record when she answers its date / done question (a word-matched «آره»); the new path asked nothing (the day inside the grammar was booked when she said it)') : null },
  { id: 'PLAN-REPEAT', test: (e, c) => e.family === 'DATE' && e.kind === 'only_old' && /^plan\|/.test(e.key) && c.repeatPlan(e)
      ? R_('intended', 'one occurrence of a repeating plan («هفته‌ای سه بار») closes nothing (contract x3 plan_done ruling); the old engine changed the plan on her report of one session') : null },
  /* ml2-gaps (ruling 2, contract ml2.x5): a quiet hold is kept with its own words; the completing plan of a later message names it by held_id */
  { id: 'UNCERTAIN-HOLD', test: (e, c) => e.family === 'DATE' && e.kind === 'only_old' && c.heldUncertain(e)
      ? (c.heldResolved(e) ? R_('intended', 'the extractor held the plan as uncertain (two readings of its day): nothing guessed, no page question (a quiet hold, contract ml2.x2); the hold kept her own words, and her later message ' + c.heldResolved(e) + ' gave the day — the plan was booked then from the held item (held_id, ml2.x5); the old engine booked it at once with no day')
        : R_('side-effect', 'the extractor held the plan as uncertain (two readings of its day) — nothing booked, no page question; no later message completes the held item (held_id), so the new path never books it', 'gap: an uncertain plan resolved by her next message is never booked')) : null },
  /* ml2-gaps (ruling 3c): the ✗ of her lines is projected into the ST diff on both sides (old: coach.arithBad; new: calcs with ok:false) */
  { id: 'ST-WRONG-BOTH', test: (e, c) => e.family === 'ST' && /^wrong\|/.test(e.key) && (e.kind === 'only_old' || e.kind === 'only_ml2') && c.sameTurn(e, x => x.family === 'ST' && /^wrong\|/.test(x.key) && x.kind !== e.kind && nums(rest(x.key)).some(n => nums(rest(e.key)).indexOf(n) >= 0))
      ? R_('side-effect', 'the same ✗ of her line on both sides: the old engine keys it by its own reading of the expression, the new path by her span (the numbers agree)') : null },
  /* found by the ✗ projection (ml2-gaps): a take-back folds the log WITHOUT the correction (design §3.3, exact restore by construction), so a
     line she wrote WHILE the corrected value stood is re-judged on the old value — ✗ although her arithmetic was right when written */
  { id: 'ST-WRONG-UNDO', test: (e, c) => e.family === 'ST' && /^wrong\|/.test(e.key) && e.kind === 'only_ml2' && c.undoRejudged(e)
      ? R_('side-effect', 'her line «' + str(P(e, 'ml2').span).slice(0, 70) + '» was written while the correction ' + c.undoRejudged(e) + ' stood (it computes on that value); her take-back folds the log without it, so the line is now judged on the old value (✗) instead of going stale', 'gap: a take-back re-judges the lines written while the corrected value stood (✗ instead of stale)') : null },
  { id: 'ST-WRONG-ML2', test: (e, c) => e.family === 'ST' && /^wrong\|/.test(e.key) && e.kind === 'only_ml2' && c.calcRec(e) && !c.calcRec(e).ok
      ? R_('intended', 'her line «' + str(P(e, 'ml2').span).slice(0, 70) + '» does not compute: the page\'s exact arithmetic over its inputs as her message stands there gives ' + c.calcRec(e).value + ', her number is ' + (c.calcRec(e).said || c.calcRec(e).result) + ' (no reading of it, the carried scale of her operands included, is that value, nor its rounding at her last digit) — kept with her numbers (✗); the old engine marked no ✗ on it') : null },
  { id: 'ST-WRONG-OLD', test: (e, c) => e.family === 'ST' && /^wrong\|/.test(e.key) && e.kind === 'only_old' && c.okLineOf(e)
      ? R_('intended', 'the old engine\'s ✗ on «' + rest(e.key).slice(0, 60) + '»; the new path checks the same line ✓ — ' + c.okLineOf(e)) : null },
  { id: 'CHANGED', test: (e) => e.kind === 'changed' ? R_('side-effect', 'the same key on both sides with another value (the record exists on both)') : null },
];

/* ---------- the store's trail (EV49.fold over the recorded events, per session, up to each turn) ---------- */
function ev49() {
  const c = { console }; vm.createContext(c); c.APP = {}; const SRC = path.join(__dirname, '..', 'src', 'app');
  for (const f of ['a50_verify.js', 'a49_events.js']) vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), c, { filename: f });
  return c.APP.EV49;
}
let EVC = null; function ev49c() { return EVC || (EVC = ev49()); }
function trails(recs) {
  const EV = ev49c(), by = {}, out = {}; (recs || []).forEach(r => { (by[r.sid] = by[r.sid] || []).push(r); });
  Object.keys(by).forEach(sid => { const L = by[sid].sort((a, b) => a.turn - b.turn), log = [];
    L.forEach(r => { (r.events || []).forEach(e => log.push(e)); const f = EV.fold(log.slice(), {}); out[sid + '|' + r.turn] = { trail: f.trail, log: log.slice() }; }); });
  return out;
}
/* the turn context the rules read */
function ctxFor(entries, recs) {
  const recOf = {}; (recs || []).forEach(r => { recOf[r.sid + '|' + r.msg_id + '|' + r.turn] = r; });
  const T = trails(recs);
  const rec = (e) => recOf[e.sid + '|' + e.msg_id + '|' + e.turn] || null;
  const tr = (e) => T[e.sid + '|' + e.turn] || { trail: [], log: [] };
  const same = {}; entries.forEach(e => { const k = e.sid + '|' + e.turn; (same[k] = same[k] || []).push(e); });
  const evOf = (e) => { const ev = P(e, 'ml2').ev; return (tr(e).log || []).filter(v => v.id === ev)[0] || null; };
  const out = (e) => (rec(e) || {}).out || null;
  const prevRec = (e) => { const L = (recs || []).filter(r => r.sid === e.sid && r.turn < e.turn).sort((a, b) => b.turn - a.turn); return L[0] || null; };
  const C = {
    rec, out, events: (e) => (rec(e) || {}).events || [],
    sameTurn: (e, f) => (same[e.sid + '|' + e.turn] || []).some(x => x !== e && !x.sup && f(x)),
    focused: (e, pid) => { const r = rec(e); return !!(r && ((r.ctx.open || {}).problems || []).some(p => p.id === pid && p.focused)); },
    shadowPid: (e) => { const x = evOf(e); return x && str(x.problem_id).indexOf('#') >= 0 ? x.problem_id : ''; },
    shadowAsked: (e, kind) => { const r = rec(e); return !!(r && r.ask && r.ask.kind === kind); },
    spanOk: (e) => { const r = rec(e), sp = str(P(e, 'ml2').span); if (!r) return false; if (!sp) return true; return normT(r.ctx.msg.text).indexOf(normT(sp)) >= 0; },
    corrKind: (e) => { const x = evOf(e); return x && x.payload && x.payload.target ? x.payload.target.kind : ''; },
    /* a Correction of this turn that the store refused (its reason) */
    refusedFix: (e) => { const t = tr(e), ids = C.events(e).filter(v => v.kind === 'Correction').map(v => v.id); const x = (t.trail || []).filter(s => ids.indexOf(s.ev) >= 0 && s.status === 'refused')[0]; return x ? str(x.reason) : ''; },
    /* an applied Correction / Undo of this turn whose fix agrees with the old key's fix part */
    sameFix: (e) => { const t = tr(e), fx = fixPart(e.key); let hit = '';
      C.events(e).forEach(v => { if (hit || (v.kind !== 'Correction' && v.kind !== 'Undo')) return; const st = (t.trail || []).filter(s => s.ev === v.id)[0]; if (st && st.status === 'refused') return;
        const p = v.payload || {}; const f = str(p.fix_span) + ' ' + str(p.fix_value); if (similar(fx, f) || (nums(fx).length && nums(f).some(n => nums(fx).indexOf(n) >= 0))) hit = v.kind + ' ' + str(p.corr_id) + ' «' + str(p.fix_span) + '»'; });
      return hit; },
    /* the old stale line is a value she replaced: one of its numbers is the old (or a taken-back) value of a Correction so far */
    oldValueLine: (e) => { const t = tr(e), N = nums(rest(e.key)); if (!N.length) return ''; let hit = '';
      (t.log || []).forEach(v => { if (hit || (v.kind !== 'Correction' && v.kind !== 'Undo')) return; const p = v.payload || {}, tg = p.target || {};
        const vals = nums(str(tg.old_span)).concat(nums(p.fix_span || ''), nums(str(p.fix_value))); if (N.some(n => vals.indexOf(n) >= 0)) hit = v.kind + ' ' + str(p.corr_id); });
      if (!hit) { const old = (t.trail || []).filter(s => s.kind === 'Correction'); if (old.length && N.length) { /* a Correction's old value read from the store */ } }
      return hit; },
    /* which of her records this turn touches it: a Correction, a close or a verdict by id */
    touchedBy: (e) => { const ev = C.events(e); const kinds = { Correction: 'correction', PlanDone: 'closing report', DeadlineDone: 'closing report', Verdict: 'settling report', ForecastUpdate: 'new confidence', Undo: 'take-back' };
      const k = ev.filter(v => kinds[v.kind])[0]; return k ? kinds[k.kind] : ''; },
    /* the extractor read the old record's words as another field */
    readAs: (e) => { const o = out(e) || {}, sp = str(P(e, 'old').span).replace(/^«|»$/g, ''); if (!sp) return '';
      const L = [['deadlines', 'a deadline'], ['lesson', 'her lesson'], ['rhythm', 'a practice rhythm'], ['check', 'a check of her work'], ['guess', 'a guess'], ['fcast', 'a forecast']];
      for (const [f, what] of L) { const v = o[f]; const items = Array.isArray(v) ? v : v ? [v] : []; if (items.some(x => x && x.span && overlap(x.span, sp))) return what; }
      const oth = (o.others || []).filter(x => overlap(x.span, sp))[0]; if (oth) return 'others[] ' + oth.kind;
      return ''; },
    prevAsk: (e) => { const p = prevRec(e); if (!p) return false; return (same[e.sid + '|' + p.turn] || []).some(x => x.family === 'LOOP' && x.kind === 'only_old' && /^ask#/.test(x.key) && /^\u{1F4C5}/u.test(str(P(x, 'old').span))); },
    repeatPlan: (e) => { const t = tr(e); return (t.log || []).some(v => v.kind === 'Plan' && v.payload && v.payload.repeat && +v.payload.repeat.n > 1 && overlap(str(v.payload.text), rest(e.key))); },
    /* ml2-b8: the held item (field fcast) this turn's Forecast completes, its words the entry's key */
    heldDone: (e) => { const r = rec(e); if (!r) return ''; const H = ((r.ctx || {}).open || {}).held || []; let hit = '';
      C.events(e).forEach(v => { if (hit || v.kind !== 'Forecast' || !v.payload || !v.payload.held_id) return; const h = H.filter(x => x && x.id === v.payload.held_id && x.field === 'fcast')[0];
        if (h && (overlap(str(v.payload.q), rest(e.key)) || overlap(str(h.span), rest(e.key)))) hit = h.id + ' «' + normT(h.span).slice(0, 50) + '» (' + str(h.msg_id) + ', p ' + str(v.payload.p) + ' from ' + str(v.payload.p_msg || r.msg_id) + ')'; });
      return hit; },
    heldUncertain: (e) => { const recsS = (recs || []).filter(r => r.sid === e.sid && r.turn <= e.turn);
      return recsS.some(r => ((r.out || {}).uncertain || []).some(u => u.field === 'plans' && overlap(u.span, rest(e.key)))); },
    /* ml2-gaps: a later record of the session books a Plan / Deadline that completes the held item (held_id) whose span is this plan's words */
    heldResolved: (e) => { const recsS = (recs || []).filter(r => r.sid === e.sid && r.turn >= e.turn); let hit = '';
      recsS.forEach(r => { if (hit) return; (r.events || []).forEach(v => { if (!hit && (v.kind === 'Plan' || v.kind === 'Deadline') && v.payload && v.payload.held_id && overlap(str(v.span), rest(e.key))) hit = r.msg_id + ' «' + normT(r.ctx.msg.text).slice(0, 40) + '»'; }); });
      return hit; },
    /* the store's record of the ✗ line (the fold up to this turn) */
    calcRec: (e) => { const t = tr(e), id = str(P(e, 'ml2').src).replace(/^shadow\.calcs#/, ''); if (!id) return null; const f = ev49c().fold((t.log || []).slice(), {}); return (f.state.calcs || []).filter(x => x.id === id)[0] || null; },
    /* ml2-gaps2: the stale line's write-time input values (derive.vals) differ from the values now — «input = then ⇒ now» */
    wroteStale: (e) => { const t = tr(e), L = t.log || [], id = str(P(e, 'ml2').src).replace(/^shadow\.calcs#/, ''); const ce = L.filter(v => v.kind === 'Calc' && v.payload && v.payload.rid === id)[0];
      if (!ce || !ce.derive || !Array.isArray(ce.derive.vals)) return ''; const f = ev49c().fold(L.slice(), {}), x = (f.state.calcs || []).filter(y => y.id === id)[0];
      if (!x || !x.stale || x.stale.by !== '') return ''; return x.stale.frag + ' (now ' + x.stale.fix + ')'; },
    /* an Undo of this turn takes back a Correction of an input of the ✗ line, and that Correction came before the line in the log */
    undoRejudged: (e) => { const t = tr(e), L = t.log || [], id = str(P(e, 'ml2').src).replace(/^shadow\.calcs#/, ''); const ci = L.findIndex(v => v.kind === 'Calc' && v.payload && v.payload.rid === id); if (ci < 0) return '';
      const ins = (L[ci].derive || {}).inputs || []; let hit = '';
      C.events(e).forEach(u => { if (hit || u.kind !== 'Undo') return; const k = L.findIndex(v => v.id === u.supersedes); const kc = L[k]; if (k >= 0 && k < ci && kc.kind === 'Correction' && ins.indexOf(((kc.payload || {}).target || {}).id) >= 0) hit = str((kc.payload || {}).corr_id); });
      return hit; },
    /* a line of this turn the store checks ✓ whose numbers are the old ✗ line's (her result among them) */
    okLineOf: (e) => { const t = tr(e), N = nums(rest(e.key)); if (!N.length) return ''; const f = ev49c().fold((t.log || []).slice(), {}); const r = rec(e); const mid = r ? r.msg_id : '';
      /* ml2-gaps2: or her result as she WROTE it — the numbers of the old key's right-hand side («… = 1 میلیون و 300») are those of the line's result_span */
      const rhs = nums(String(rest(e.key)).split('=').pop()), wrote = (x) => { const W = nums(str(x.result_span)); return W.length > 0 && J(W) === J(rhs); };
      const L = (f.state.calcs || []).filter(x => x.src_msg === mid && x.ok && x.result !== '' && (N.indexOf(Number(x.said || x.result)) >= 0 || N.indexOf(Number(x.result)) >= 0 || wrote(x)))[0];
      return L ? 'the store\'s line «' + str(L.span).slice(0, 60) + '» = ' + L.value + (L.said ? ' (her «' + L.said + '» under the scale ' + L.carried + ' carried from her operands)' : '') + (L.exact ? ', exact' : ', her correct rounding') : ''; },
    /* the recorded output left problem_ref none on a message the old engine filed under a live problem that her words continue */
    modelMiss: (e) => { const r = rec(e); return !!(r && MODEL_MISS[(normT(r.ctx.msg.text).slice(0, 40)) + '|' + e.family]); },
  };
  return C;
}
/* recorded-output misses found by reading her message against the context (the replay shows them; the outputs stay as recorded) */
const MODEL_MISS = {};
function loadMisses() { try { const M = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'ml2rec', 'MODEL_MISS.json'), 'utf8')); (M.entries || []).forEach(x => { MODEL_MISS[normT(x.msg).slice(0, 40) + '|' + x.family] = x; }); } catch (e) { } }
loadMisses();
/* pairing: only_old ⇄ only_ml2 of one turn and family, same key kind, similar text */
function pairUp(entries) {
  const by = {}; entries.forEach(e => { if (e.sup || (e.kind !== 'only_old' && e.kind !== 'only_ml2')) return; const k = e.sid + '|' + e.turn + '|' + e.family + '|' + pref(e.key); (by[k] = by[k] || []).push(e); });
  Object.values(by).forEach(L => {
    const O = L.filter(e => e.kind === 'only_old'), M = L.filter(e => e.kind === 'only_ml2');
    /* stale marks never pair: the old engine marks the corrected datum's line, the new path the calc lines computed from it — different records */
    O.forEach(o => { if (o.pair || /^(touch|answer|ask#\d+|result|stuck|check|step|rhythm|stale)$/.test(pref(o.key)) || rest(o.key) === '') return;
      /* a shared number pairs corrections (their values); a stale mark, a plan, a deadline or a past act pairs only by its words */
      const wo = pref(o.key) !== 'corr' && pref(o.key) !== 'undo';
      const m = M.filter(x => !x.pair && rest(x.key) !== '' && similar(rest(o.key), rest(x.key), wo))[0]; if (!m) return;
      o.pair = 'n' + m.n; m.pair = 'n' + o.n;
      const a = o.old || {}, b = m.ml2 || {};
      if (J(a) === J(b)) { o.pairSame = m.pairSame = true; return; }
      const miss = Object.keys(b).filter(k => J(a[k]) !== J(b[k]) && (a[k] === '' || a[k] == null));
      const diff = Object.keys(Object.assign({}, a, b)).filter(k => J(a[k]) !== J(b[k]));
      if (diff.length && diff.every(k => miss.indexOf(k) >= 0)) { o.pairProj = m.pairProj = 'value for ' + miss.join(', '); return; }
      o.pairDiff = m.pairDiff = diff.join(',');
    });
  });
}
const keyText = (t) => normT(t).slice(0, 40);
function manualTable(run) { const f = path.join(__dirname, 'fixtures', 'ml2rec', String(run).replace(/[\\/]/g, '_'), 'CLASS.json'); try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return null; } }
/* classifyLog(diff, {run, recs}) — fills class / rule / why (and harm) on every entry, in place; returns the diff */
function classifyLog(diff, opt) {
  opt = opt || {}; const E = (diff && diff.entries) || [], c = ctxFor(E, opt.recs), M = (manualTable(opt.run) || {}).entries || {};
  E.forEach(e => { delete e.pair; delete e.pairSame; delete e.pairProj; delete e.pairDiff; delete e.harm; delete e.gate; }); pairUp(E);
  E.forEach(e => {
    const r = c.rec(e), mk = (r ? keyText(r.ctx.msg.text) : '?') + '|' + e.family + '|' + e.kind + '|' + e.key;
    if (M[mk]) { e.class = M[mk].class; e.rule = 'MANUAL'; e.why = M[mk].why; if (M[mk].harm) e.harm = M[mk].harm; return; }
    for (const R of RULES) { let x = null; try { x = R.test(e, c); } catch (er) { x = null; } if (x) { e.class = x.class; e.rule = R.id; e.why = x.why; if (x.harm) e.harm = x.harm; if (x.gate) e.gate = x.gate; return; } }
    e.class = 'unexplained'; e.rule = ''; e.why = 'no rule found the cause';
  });
  diff.classified = { v: 'ml2.classify.v1', rules: RULES.map(r => r.id), manual: Object.keys(M).length };
  return diff;
}
/* per family: agree (from the turn records), only_old, only_ml2, changed (live entries only) and the class counts */
function tally(diff) {
  const F = ['ST', 'STORY', 'TK', 'DATE', 'LOOP', 'STAGE', 'FC'], T = {}; F.forEach(f => { T[f] = { agree: 0, only_old: 0, only_ml2: 0, changed: 0, paired: 0 }; });
  const last = {}; ((diff && diff.turns) || []).forEach(t => { if (t.agree) last[t.sid + '|' + t.turn] = t; });
  Object.values(last).forEach(t => F.forEach(f => { T[f].agree += +(t.agree[f] || 0); }));
  const C = {}; CLASSES.forEach(k => { C[k] = 0; }); C.unclassified = 0; const H = {}; let harm = 0;
  ((diff && diff.entries) || []).forEach(e => { if (e.class && C[e.class] != null) C[e.class]++; else C.unclassified++;
    if (e.harm) { harm++; const k = e.harm.split(':')[0]; H[k] = (H[k] || 0) + 1; }
    if (e.sup || e.family === '*') return; const t = T[e.family]; if (!t) return; t[e.kind] = (t[e.kind] || 0) + 1; if (e.pair) t.paired++; if (e.gate === 'outside') t.outside = (t.outside || 0) + 1; });
  return { families: T, classes: C, harm, harmBy: H };
}
module.exports = { classifyLog, tally, CLASSES, RULES, normT, similar };
