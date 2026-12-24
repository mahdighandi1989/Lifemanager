# ML2B1 — first ML2 builder after the real-model arm (worker brief)

Coordinator decision 2026-12-24 07:15Z. Branch `ml2-b1` from `ml2-gem` cc9a35da; worktree `/tmp/claude-0/s/967059300564/scratchpad/wt_ml2b1`.
Push only this branch. Everything stays behind APP.Q31 flags, OFF by default; no page behaviour changes with flags off.
Counts within the cap of 3 workers (bind35 has handed back).

Read first: `apps/learning-architecture/AGENTS.md`, `docs/decisions/2026-12-23-ml2-design.md` (§6, §8), `reports/fix35/ml2rec35_handback.md`
(gap table G2…G15), the ml2-gem real-arm entry (WORKLOG 213) and `tests/ml2_eval/recorded/gemini-3.5-flash/_score.json`.

Work, each item red-first (a test that fails on ml2-gem, passes after), never changing the bar in either direction:
1. G15: a fix to a datum carries the datum's scale («متری ۱۶۰ هزار» → «۱۷۰» means 170 000). Store the right value or ask; never store 170.
2. G10/G11: a retract/fix with a unit («۲۵ متر بر ثانیه», «۱.۶ … ۱۵۰ سانت») keeps the unit; `replaces` stores her new value+unit; no no-op retract.
3. G14: «۲ و ۴ دهم» is a numeral reading (2.4); the checked line is marked, not dropped.
4. Scorer: judge span equivalence (same meaning span, boundary words like «که/را/هم» differ) — red-first examples of equal and NOT-equal
   spans; recompute P/R/item-exact on the recorded 120 and report both old and new numbers side by side.
5. Verifier: goal_update.text may use only words from her span (+ function words); go07/go11 kinds are caught.
6. Prompt examples for the over-produced fields (new_problems, others, parts.whole) and the missed ones (parts.conditions, cause, results,
   uncertain, defer) — examples are generic, never copied from eval cases.
7. Contract (bind35 ruling 2, design only + red-first tests, flag-off): a `prob` field saying which problem each report/datum belongs to,
   and per-item provenance stored at write time, so the page never decides it by word overlap (A34-28, R34-D-15).
8. Then run the real arm on the full 986 eval cases and the 465 recorded r34 turns: `tests/ml2_real_arm.js --model gemini-3.5-flash`,
   resumable, sensible --rpm. Real token numbers only. Key: never read/echo/write it; scripts send the dummy `proxy-injects-the-key`.
   Re-read every "irreversible harmful" item one by one and classify (span-boundary / real meaning error / disputed label).

Gates: all `tests/test_ml2_*.js` NO ERRORS, `node tests/ml2_rec.js check` 0 bad, build.py + `--check` in sync, docs gate 14 passed.
Docs (ML2 line): WORKLOG 214, PROGRESS 211, HANDBOOK §12 149 (+more in order), AUDIT_LOG, experiences merge if a lesson.
Resume card `docs/tours/polya-batch1/reports/fix35/ml2b1.md` refreshed + pushed after every step.
Commits `type(scope): summary`, no trailers. Never force-push. Check `df` before big runs; delete only your own dumps. No owner e-mail in files.
Hand-back: per-item status, old vs new scores, harmful items read, tokens, open questions.
