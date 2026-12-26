# RESUME card — ML2B8 builder (run-4 FC root causes), branch `ml2-b8`
- Brief: docs/tours/polya-batch1/runners/ML2B8.md (claude/life-program-flow-diagram-q37jvr b751da75). Base: ml2fc-run4 81225f1c (= ml2-b7 + run-4 kit).
- Worktree: S/wt_ml2b8 (S = /tmp/claude-0/s/967059300564/scratchpad). Never build in the main checkout.
- Sealed run-4 labels copied unchanged from origin/ml2fc-label4 a73b726c into kit/ml2fc/run4/labels/.
- Base build pinned at S/b8/basepin/learning-architecture.html (built at 81225f1c, in sync; sha1 59d55cac… = the ml2-b7 final pin).

## Steps
| # | step | status |
|---|---|---|
| 0 | worktree, labels, base pin, card | DONE |
| 1 | FCEV2: reopen only the named verdict; her fix verdict taken, no re-ask, no second card (tD2 t13/t14) | code+test (recorded t13: one card, t14 none; her verdict via context.open.fcasts_settled — needs the probe) |
| 2 | FCUPD: a new forecast that restates an open row / is a math step of that turn ⇒ update or ONE which-card (s31 t8) | code+test (recorded t8 ⇒ a1 p70 in place) |
| 3 | FCREAD3: a percent inside a guess item gets the two-readings check; «آخرِ ماه» due kept at t3 (s32 t1/t3) | code+test (t1 card, t3 due 2027-01-20) |
| 4 | classifier rule for a held forecast completed by her number next turn (tD2 t3, oA1 t3, s20 t3, s31 t4) | FC-HELD: run 4 0 unexplained (base 4), run 3 0 (base 5), run 2 3 (base 8) |
| 5 | real-model probes ≥3 samples per root-cause turn | DONE: 26 samples / 27 calls / 187 107 tok, 26 PASS (probe_b8, ml2b8_samples.json); look-alike tD2 t16 found A13B span-width ⇒ ML2_A13C |
| 6 | replay table runs 1–4, changes, validate, full replay flags off, gates, docs | table run4 b8p 10 q, ✗q 0, ✗miss 0, 29/1/0 a2; changes 4 (0 unexplained); validate 514/0; ml2_rec 0 bad; docs DONE (WORKLOG 221, PROGRESS 218, HANDBOOK 156, AUDIT, design, experiences); docs gate 14; node tests + b8/b7/b6_page + fcswitch NO ERRORS; coachctx 48 (vs base) / shadow 76 / replay 88 NO ERRORS; full replay flags off: 112 runs, 0 changed in 109, 16 order flips in 3 runs, base-vs-new re-dump 0 (det.md) — DONE |

## Next step
DONE — hand-back `reports/ml2fc/ml2b8_handback.md` delivered to the coordinator. Next (coordinator): rule on the nB1 n1 flip (hand-back «Known limits»), then run 5 live with fresh blind labels (ruling_run4 loop guard: beat 9 total / 5 deep).
