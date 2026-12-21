# Round 32 fixers (common brief) — corr32 · ask32 · dates32

Base: the work branch head given in your launch prompt (contains integrate31 + F8 pilot). Your own worktree; commit small, one concern each;
do NOT push, do NOT touch main. Read first: `CLAUDE.md`, `apps/learning-architecture/AGENTS.md`, `docs/tours/polya-batch1/STATE.md`
(«⚑ OWNER DECISIONS 2026-12-20» and the round-32 lines at the end), roadmap §10.2, `reports/fix31/audit_s10_2.md`,
`decisions/RULINGS_S10_2.md`, `reports/fix31/pilot_f8.md`, `experiences/model-reports-state-page-validates.md`.

## The one rule (§10.2, binding — the reason four rounds were flat)
Meaning is judged by the MODEL (its `coach_state` / action reports). The PAGE only verifies a report against its own records (quotes
present, numbers/units/arith consistent, ids exist) and, when the check fails or two readings stay possible, ASKS her one short closed
question routed through `A.ARB`. A word/digit pattern may suggest or ask; it never decides-and-stores and never vetoes a verified model
report. If a defect seems to need a new pattern that decides, STOP on that defect and write a ruling request in your report instead.
A quarantine is a flag in `APP.Q31` (runtime-read, presettable via `window.__llaQ31`, recorded in REMOVAL_CANDIDATES), never a deletion.

## Evidence
Round-32 runs: `T = /tmp/claude-0/s/967059300564/scratchpad/tour1_polya`, `T/round32{A,B,C,D}/<sid>/` (findings.md, ai/, ctl/, p*.json),
hand-backs `T/reports/round32{A,B,C,D}_handback.md`, defect lists `T/round32X/defects.md` (also checkpointed in
`docs/tours/polya-batch1/findings/round32X/`). Read only the scenarios and ids your list names.

## Proof (filter, not verdict — the verdict is the next live tour)
1. Pack every round-32 scenario your ids live in as a frozen fixture with `apps/learning-architecture/tests/r31_pack.js` (or a copy adapted
   for round 32) into `apps/learning-architecture/tests/fixtures/r32_tour/<X>_<sid>.json` (+ `.ref.json.gz`) — one file per scenario, NO
   shared index file (other fixers pack other scenarios in parallel). If a scenario is already packed by another fixer it will be identical.
2. For each id: a page-level replay test from that fixture that fails before and passes after, plus a look-alike that must keep working.
   Tests of quarantined behaviour become two-sided (flag on ⇒ pass, off ⇒ named checks fail), never deleted.
3. Before merging nothing: run every r31/r32 test you touched, `test_tour1_r31_bind_oracle.js` (373/373 must hold), r17_coach,
   `test_tour1_r31_f8_pilot.js`, and the cheap whole-tour replay `tests/tour1_r31_fullreplay.js dump|diff` (BASE = your base head, NEW =
   yours): every changed run classified intended / side effect / unexplained (unexplained must be 0 or listed). At most 2 browser jobs at
   once, `LLA_BROWSER_TIMEOUT=3600`. Run `python apps/learning-architecture/build.py` after every src change and BEFORE any page test.
4. Count the page's closed questions to her in your replays before → after (owner wants this): the change must not add noise questions.

## Rules
Edit only `src/` (+ tests, fixtures, docs). Nothing added to a26 `AS.SYS`. Docs: WORKLOG entry (number = next after your base's last; the
coordinator renumbers at merge), PROGRESS row citing it, HANDBOOK §12 row, AUDIT_LOG line at the end (dated), experiences `## Update`
(merge, don't replace). Docs gate: `/tmp/claude-0/s/967059300564/scratchpad/venv/bin/python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`.
No hard-coded calendar dates in tests; no symlinks; no e-mail addresses; no model identifiers. Commit trailers exactly:
`Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` / `Claude-Session: https://claude.ai/code/session_01LTrqtGrkuTiy1ttSUpLVCd`.
Never pkill by name; kill only PIDs you started. Keep a «▶ RESUME» section at the top of `docs/tours/polya-batch1/reports/fix32/<name>.md`
current after every step and commit it (zero-backtrack: a stop at any moment resumes without a step back).

## Hand-back (short, structured)
Head commit; per id: FIXED (test name) / NOT FIXED (why) / RULING NEEDED; quarantine flags added; numbers before→after (bind_oracle,
tests, replay changed runs by class, closed-question count); unexplained replay changes; open ruling requests.
