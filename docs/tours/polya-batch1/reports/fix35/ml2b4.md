# ml2b4 — RESUME card (fourth ML2 builder: FC pilot readiness + the ST «unjudged» rule)

Brief: `docs/tours/polya-batch1/runners/ML2B4.md` (binding). Branch `ml2-b4` (from `ml2-b3` 94d02da2), worktree `S/wt_ml2b4`
(S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b4/`. Readiness analysis: `reports/fix35/ml2_readiness.md` (scripts `S/ml2ready/`).
Every new rule sits behind its own flag (EV49.FLAGS / APP.Q31), OFF by default, two-sided tested.

## Plan
1 A11 partial outcome mid-period ⇒ no verdict (held; no question when the coach's reply asks) · 2 A13 one close / verdict per target beside
an answer; the second close refused (fold + page) · 3 the 5 unbooked forecasts (fcd03 ×2, fcd05 ×2, f29_183) read; silent drops fixed ·
4 ST: a calc with an unresolved input shows «·», never ✗; read the 6 model misreads + 2 wrong ✓ · 5 real runs 1 and 2 (986 + 465 each);
per-family table, FC verdict · 6 if READY: runners/ML2FC_TOUR.md (spec only) · gates, docs, hand-back.

## Steps
1. DONE — read the brief, readiness.md, ml2b3 hand-back, AGENTS.md, design §4.1 / §7.
2. RUNNING — real runs (the extractor prompt and schema are not touched by this builder, so the model calls do not depend on the
   verifier code; they are scored offline with the final code): `S/b4/runs.sh` ⇒ recorded/gemini-3.5-flash.r34b4a, .b4a, then .r34b4b,
   .b4b (log `S/b4/runs.log`; resumable: re-run the script, recorded ids are skipped).
3. IN PROGRESS — code items 1–4.

## Next step
Code A11 / A13 / FC holds / ST unjudged with red-first tests `tests/test_ml2_b4.js`.
