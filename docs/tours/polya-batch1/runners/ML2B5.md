# ML2B5 — fix the FC defects of the live mini-tour and build the switch (worker brief)

Coordinator decision 2026-12-25 from reports/ml2fc/run.md + ruling.md (read both fully, and kit/ml2fc/SCENARIOS.md v3 @ ml2fc-design 4a888432,
runners/ML2FC_TOUR.md, runners/ML2B4.md). Branch `ml2-b5` from `ml2fc-run` b5bf8567 (= ml2-b4 + run kit); worktree
/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b5. Push only it, after every step. Flags OFF by default, every change two-sided, red-first with look-alikes.
Principle (owner): the page only verifies and asks; meaning comes from the model. Never lower the bar. No conventional numbers.

Work (each a red test from the recorded live turn in kit/ml2fc/run/, then the fix):
1. A11 after-due dead: a52_shadow.js:180 ctx.open.fcasts rows lack `due` (page-seed path line 204 has it). Carry `due`; reds s20 t7, dB2 t5, oC1 t4ب.
2. Settling from non-outcomes: a question («پس درست درومد دیگه؟», s01 t11), an unsure «فکر کنم …» (tD2 t9), a «شد» before the due on a forecast
   whose period is still open (dB2 t3b). Decide where the guard belongs from the design (model-contract field the page verifies, e.g. the
   verdict must quote an outcome span that is not a question/hedge — the page checks the quote, it does not interpret meaning). A miss/hit
   that is unsure ⇒ held (reversible), never settled.
3. Calendar/verifier: FCKEEP must take the page's calendar day instead of dropping a due that differs (oA1 t3 01-19/01-20); «هفتهٔ دیگه»
   (oA1 t4) and «این ماه» in the Persian calendar (s32 t1) — follow the existing DATE readers, do not invent windows; claim span too short
   (oA1 t4, pwC2 t3 need-map).
4. No page question when the coach's reply already asks (oA1 t2, dB3 t6) — find why the rule missed twice.
5. Tolerance rule refused her explicit «۲۴ دقیقه هم یعنی شد» (dB3 t9): her own explicit ruling of the tolerance is an outcome, accept it.
6. Omitted second (two-reading) forecast and omitted verdicts (s20 t2, s32 t1, oA1 t8, oC1 t4ب; f28_160): the page cannot invent them;
   find the prompt/contract cause; when the model omits a stated forecast, the page must at least hold it as uncertain / ask once (A3-style), never silently drop.
7. TK36_FCEV equivalent (take36 re-judges a settled 🎯 when the quoted message is corrected): the ML2 path needs it before OLD_FC* can go
   off (x7 fcasts_settled gap; tD2 t11). Read take36's code on merge36 (origin merge36) — do not merge it; implement the ML2 side.
8. Build the switch: APP.Q31.ML2_FC (store is the truth for FC), OLD_FC* flags to turn the old FC deciders off, STATE_X FC part removed
   under the flag, 🎯 renderer reading the store. Off by default; with it off the page is byte-identical to today (prove with the full replay).
9. Replay all 121 recorded live turns (kit/ml2fc/run) with the switch on: every defect turn fixed, 0 unexplained, ml2rec 0 bad, question
   count per scenario not above BASE. Do NOT run the live tour — the coordinator schedules the re-run with a separate labeller.
Gates: tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, tests/tour1_r31_fullreplay.js unchanged with flags off, build.py + --check,
docs gate 14 (`S/venv/bin/python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`).
Docs: next free ML2 numbers after ml2-b4's (WORKLOG/PROGRESS/HANDBOOK §12, renumbered at merge), AUDIT_LOG, experiences merge.
Resume card reports/ml2fc/ml2b5.md pushed after every step. Real gemini only if needed for a probe (gemini-3.5-flash via proxy; scripts send
`proxy-injects-the-key`; never read/echo/write the key); real tokens only. Commits `type(scope): summary`, no trailers. Never force-push.
No owner e-mail. Kill only your own PIDs (TERM then KILL). Check df first (floor 3 GB; merge36 dumps share the disk).
Hand-back: per item FIXED/OPEN with red→green evidence, replay table, flags, gates.
