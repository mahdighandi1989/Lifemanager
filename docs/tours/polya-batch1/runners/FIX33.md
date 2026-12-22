# Round 33 fixers (common brief) — fcast33 · stale33 · take33

Base: the work branch head given in your launch prompt (contains the round-32 fixers dates32/ask32/corr32 and the A33-2 BigInt fix). Your own worktree; commit small, one concern each;
do NOT push, do NOT touch main. Read first: `CLAUDE.md`, `apps/learning-architecture/AGENTS.md`, `docs/tours/polya-batch1/STATE.md`
(«⚑ OWNER DECISIONS 2026-12-20» and the round-33 lines at the end, above all «ROUND 33 COMPLETE» and the 2026-12-22 method decision), roadmap §10.2, `reports/fix31/audit_s10_2.md`,
`decisions/RULINGS_S10_2.md`, `reports/fix31/pilot_f8.md`, `experiences/model-reports-state-page-validates.md`, `reports/fix32/*.md` (how the r32 fixers did it — `coach_state.fcast`/`past` is the pattern).

## The one rule (§10.2, binding — the reason four rounds were flat)
Meaning is judged by the MODEL (its `coach_state` / action reports). The PAGE only verifies a report against its own records (quotes
present, numbers/units/arith consistent, ids exist) and, when the check fails or two readings stay possible, ASKS her one short closed
question routed through `A.ARB`. A word/digit pattern may suggest or ask; it never decides-and-stores and never vetoes a verified model
report. If a defect seems to need a new pattern that decides, STOP on that defect and write a ruling request in your report instead.
A quarantine is a flag in `APP.Q31` (runtime-read, presettable via `window.__llaQ31`, recorded in REMOVAL_CANDIDATES), never a deletion.

## What is different this cycle (2026-12-22 decision — read twice)
Round 33 was the first fully LIVE round (fresh 1810/1810): PASS 20/112, and about 20 new regressions again. Per-id patching made the page's
own meaning logic bigger, and each patch opened a new edge. **This cycle you fix a FAMILY at its root, not ids one by one:** find the page
path that DECIDES meaning in your family; move that decision to a model report (an existing `coach_state` field, or ONE new field named in
your list, added to the coach prompt contract in the same commit); the page keeps only the verification (quotes present in her message,
numbers/units/derivation consistent) plus one closed question when the check fails. Quarantine the old deciding path behind an `APP.Q31`
flag. Your list's ids are the TEST CASES of the family, not the scope: done = the family's deciding path is gone (flagged off), not
«each id green». The page must still never lose or rewrite her data silently. Stop rule: if the next live tour does not raise PASS above 20,
the owner is told and the work stops — so do not trade a real fix for a green replay.

## Ownership (three fixers in parallel on shared files — avoid overlap)
- **fcast33** owns the 🎯 booking/settling paths (a41 predictions, `fcastOk32`, any page auto-verdict of 🎯, the fcast parts of the prompt).
- **stale33** owns the staleness engine and recompute proposals (⟳ کهنه, «X ⇒ Y» proposals, «computed from» relations, any rewrite of
  her own line caused by a changed datum, the 🧭/ledger stale marks).
- **take33** owns take-back/retract/correction-chain handling (a27 retract paths, a38 storyFollow26, solved/verdict withdrawal after a
  take-back, doneFromHer28) and the new `coach_state.goal_update` field. When a take-back must clear or set stale marks, take33 calls
  stale33's engine through its existing entry point and does not re-implement it; if that entry point is missing, write it in your report.
If you must touch another owner's function, keep the edit minimal and name it in your hand-back; the coordinator merges.

## Evidence
Round-33 runs: `T = /tmp/claude-0/s/967059300564/scratchpad/tour1_polya`, `T/round33{A,B,C,D}/<sid>/` (findings.md, ai/, ctl/, p*.json),
hand-backs `T/reports/round33{A,B,C,D}_handback.md` (also `docs/tours/polya-batch1/reports/`), defect lists `T/round33X/defects.md` (also
checkpointed in `docs/tours/polya-batch1/findings/round33X/`). Round-32 runs (`T/round32X`) only where an id is older. Read only the scenarios and ids your list names.

## Proof (filter, not verdict — the verdict is the next live tour)
1. Pack every round-33 scenario your ids live in as a frozen fixture with `apps/learning-architecture/tests/r31_pack.js` or `r32_pack.js` (or a copy adapted
   for round 33) into `apps/learning-architecture/tests/fixtures/r33_tour/<X>_<sid>.json` (+ `.ref.json.gz`) — one file per scenario, NO
   shared index file (other fixers pack other scenarios in parallel). If a scenario is already packed by another fixer it will be identical.
2. For each id: a page-level replay test from that fixture that fails before and passes after, plus a look-alike that must keep working.
   Tests of quarantined behaviour become two-sided (flag on ⇒ pass, off ⇒ named checks fail), never deleted.
3. Before merging nothing: run every r31/r32/r33 test you touched, `test_tour1_r33_bigint.js`, `test_tour1_r31_bind_oracle.js` (373/373 must hold), r17_coach,
   `test_tour1_r31_f8_pilot.js`, and the cheap whole-tour replay `tests/tour1_r31_fullreplay.js dump|diff` (BASE = a dump of your base head made by you, NEW =
   yours): every changed run classified intended / side effect / unexplained (unexplained must be 0 or listed). At most 2 browser jobs at
   once, `LLA_BROWSER_TIMEOUT=3600`. Run `python apps/learning-architecture/build.py` after every src change and BEFORE any page test.
4. Count the page's closed questions to her in your replays before → after (owner wants this): the change must not add noise questions.

## Rules
Edit only `src/` (+ tests, fixtures, docs). Nothing added to a26 `AS.SYS`. Docs: WORKLOG entry (number = next after your base's last; the
coordinator renumbers at merge), PROGRESS row citing it, HANDBOOK §12 row, AUDIT_LOG line at the end (dated), experiences `## Update`
(merge, don't replace). Docs gate: `/tmp/claude-0/s/967059300564/scratchpad/venv/bin/python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`.
No hard-coded calendar dates in tests; no symlinks; no e-mail addresses; no model identifiers. Commit trailers exactly:
`Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` / `Claude-Session: https://claude.ai/code/session_01LTrqtGrkuTiy1ttSUpLVCd`.
Never pkill by name; kill only PIDs you started. Keep a «▶ RESUME» section at the top of `docs/tours/polya-batch1/reports/fix33/<name>.md`
current after every step and commit it (zero-backtrack: a stop at any moment resumes without a step back).

## Hand-back (short, structured)
Head commit; per id: FIXED (test name) / NOT FIXED (why) / RULING NEEDED; quarantine flags added; numbers before→after (bind_oracle,
tests, replay changed runs by class, closed-question count); unexplained replay changes; open ruling requests.

## Lists (ids = test cases of the family; read each in its findings)
- **fcast33** — new model-report rule: the page books a 🎯 only from `coach_state.fcast` items whose text is in her message and whose % is
  HER number for HER confidence (not a share like «۷۰ درصد کارتن‌ها»); a % update of an existing 🎯 is a model report naming its id (extend
  `fcast` with `id`), verified, never rejected by length; settling only from `fcast_verdict` ids verified against her words. The page's own
  🎯 reading and auto-verdict go behind a flag. Ids: B33·D12 (nB1, dB1, dB3), B33·D19 (dB1, dB3), R33-D-13 (D tD2 p11), C33-10 (pwC2 p28,
  p36), C33-11 (pwC2 p29), A33-18 (A s05 p26).
- **stale33** — new rule: a value is stale only if the record's stored derivation says it was computed from the changed value (store the
  derivation when the page or the model records a computed value; with no stored derivation ⇒ no stale mark, at most one closed question);
  a recompute proposal uses the CURRENT inputs of that derivation; the page never rewrites her own line without her «آره». Number matching
  across values/units is quarantined. Ids: **C33-15 S1** (C pwC1 p36), R33-D-14/15/5/11/3/12/17 (D tD3, pwD1, tD1, s36), A33-16/6/10/15/17/20
  (A s04, s02, …), C32-5/7/17 (C s23, pwC1), A32-8, A31-33/39, R32-D-2 (D oD1).
- **take33** — new model field `coach_state.goal_update {text}` (B32·D18: the pinned goal changes only from it, verified against her words);
  doneFromHer28 closes a plan only on a model `plan_done`, else one closed question (B31·D45, C33-17); take-back of a checked answer or of a
  correction restores exactly the prior state, stale marks via stale33's engine. Ids: A33-9/11/12 (A s08), C30-16 (C aC3 p45), C33-20 (C s23
  p38), B31·D37 (B nB3), B33·D1 (B s14), A32-2 / C33-7 (A s09 p21, C oC1), B32·D18 (B s19, oB1, C s29).
