# ML2B4 — FC pilot readiness + the ST «unjudged» rule (worker brief)

Coordinator decision 2026-12-24 ~13:05Z from reports/fix35/ml2_readiness.md (independent read-only analysis; read it fully) and ml2b3_handback.md.
Branch `ml2-b4` from `ml2-b3` 94d02da2; worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b4. Push only it. Flags OFF by default, two-sided.

Decisions (binding):
- Order: FC is the pilot switch (smallest, only family within reach); then ST, TK, DATE, STORY, LOOP, STAGE (departs from design §7.3 —
  record why in the design). READY bar accepted: 0 real irreversible errors on TWO consecutive real-model runs, both label sets, and the
  rule-of-three case count from readiness.md.
- Ruled labels are PRIMARY from this run (current labels kept as quarantined «pre35» overlay, shown beside for this one cycle).
Work, each red-first with look-alikes:
1. A11: a partial outcome inside a forecast's period that may still be open books NO verdict (held; no new question if the coach asks). un13.
2. A13: beside a which-answer, one close/verdict per target; verify on the page that a second close is refused (pwC2 t26, pl120, dB2/dB3 t9).
3. The 5 unbooked stated forecasts (fcd03 ×2, fcd05 ×2, f29_183): read each; a silent drop is a defect ⇒ held as uncertain at least.
4. ST page rule: a calc with an unresolved input (input datum dropped by the verifier) shows «·» (not judged), never ✗ (14/20 r34, 2/3 eval).
   Then read the other 6 model arithmetic misreads and the 2 wrong ✓ (tD1 t11, t23) and classify.
5. Run 1 + run 2 of the real model (gemini-3.5-flash, via proxy, scripts send `proxy-injects-the-key`; never read/echo/write the key) on
   986 + 465 with the final code; per-family table as in readiness.md; FC verdict READY/NEAR/NOT with the exact reasons. Real tokens only.
6. If FC is READY: write the FC live mini-tour spec (12 scenarios, 6 deep, real model as extractor, zero FC defects, no rise in closed
   questions) as runners/ML2FC_TOUR.md — do NOT run it (the coordinator schedules it after the round-35 tour).
Gates: all tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check, docs gate 14. Docs ML2 line WORKLOG 217, PROGRESS 214,
HANDBOOK §12 152 (+ in order), AUDIT_LOG, experiences merge. Resume card reports/fix35/ml2b4.md pushed after every step.
Commits `type(scope): summary`, no trailers. Never force-push. No owner e-mail. Check df before big runs (merge35 dumps share the disk).
