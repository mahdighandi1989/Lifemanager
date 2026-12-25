# RESUME card — ML2B6 builder (run-2 FC root causes), branch `ml2-b6`
- Brief: docs/tours/polya-batch1/runners/ML2B6.md (claude/life-program-flow-diagram-q37jvr daf9c757). Base: ml2fc-run2 9d303629.
- Worktree: S/wt_ml2b6 (S = /tmp/claude-0/s/967059300564/scratchpad). Never build in the main checkout.
- Sealed run-2 labels copied from origin/ml2fc-label2 96682915 into kit/ml2fc/run2/labels/ (unchanged).

## Steps
| # | step | status |
|---|---|---|
| 0 | worktree, labels, card | DONE |
| 1 | FCASK same-question | FIXED code+test (ML2_FCASK2, V50.asksSame) |
| 2 | ambiguous percent ⇒ two-readings question | FIXED code+test (ML2_FCREAD2; a41 read2 line, a52 no ⏳ twice) |
| 3 | held completion: claim from her forecast sentence; a named share is not p | FIXED code+test (ML2_FCHELD: hold sentence, fix_value p, claim w/o p percent, due ≥ today) |
| 4 | her explicit tolerance after a coach ask | FIXED code+test (ML2_FCTOL2, EV49.tolReading) |
| 5 | coach fcast_verdict behind OLD_FC_* | FIXED code+page test (a41 under ML2_FC; OLD_FC_COACH; ml2.coach reopenable) |
| 6 | unresolved due never written | FIXED code+page test (ML2_FCDUE2 in applyFC) |
| 7 | one sentence/one confidence/«هر دو» ⇒ one forecast | FIXED code+test (ML2_FCONE + V50.partNamed for A11) |
| 8 | omitted near-number verdict | FIXED (ML2_FCMISS page hold + card; prompt line: probe dB2 t8 gives uncertain «رایتینگ ۶»; uncertain verdict holds only its overlap) |
| 9 | replay run1 + run2, probe, full replay, gates, docs | replay+probe DONE (run2 b6p 32/0/0, 0 ✗q, 0 miss; run1 31/1/0); docs written (WORKLOG 219, PROGRESS 216, HANDBOOK §12 154, AUDIT_LOG, design §4.1, REMOVAL row, experiences); full replay RUNNING (S/b6/fr, tool ml2b6_tools/fullreplay.sh, base S/wt_b6base); then build.py + gates |

## Commits
- 18f47452 code · 10528b3d tests (test_ml2_b6.js 55 green / 23 red on base src; test_ml2_b6_page.js 13 green)

## Next step
Wait for the full replay (resume: rerun fullreplay.sh — finished batches are skipped); then build.py (docs changed: bundle out of sync until then) + --check, page tests (fcswitch, shadow, coachctx, replay, b6_page), docs gate 14, hand-back ml2b6_handback.md.
