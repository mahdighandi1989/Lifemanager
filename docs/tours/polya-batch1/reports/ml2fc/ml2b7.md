# RESUME card — ML2B7 builder (run-3 FC root causes), branch `ml2-b7`
- Brief: docs/tours/polya-batch1/runners/ML2B7.md (claude/life-program-flow-diagram-q37jvr 6219c035). Base: ml2fc-run3 436222f4.
- Worktree: S/wt_ml2b7 (S = /tmp/claude-0/s/967059300564/scratchpad). Never build in the main checkout.
- Sealed run-3 labels copied unchanged from origin/ml2fc-label3 ea8d9aa3 into kit/ml2fc/run3/labels/.

## Steps
| # | step | status |
|---|---|---|
| 0 | worktree, labels, card | DONE |
| 1 | FCTOL2 reads her tolerance whatever the model verdict (pwC2 t16) | code: ML2_FCTOL3 (replay: g2 hit, no card) — tests TODO |
| 2 | A13 late answer naming the parked card's forecast settles + closes (tD2 t16) | code: ML2_A13B (replay: m4 miss, card closed) — tests TODO |
| 3 | FCASK2 same question = the row's claim/choice (pwC2 t12) | code: ML2_FCASK3 (V50.asksSame3). Run-3 t12: the model gave NO item at all (fcast_verdict [], uncertain []) ⇒ FCMISS never ran; probe TODO |
| 4 | FCMISS: no LaTeX numbers, no re-fire while a card for it is open, no raw LaTeX in quotes (s31 t10/t11) | code: ML2_FCMISS2 (V50.clauses2, cardOn7, a41 plain quote) — tests TODO |
| 5 | one singular verdict, two open rows ⇒ bind the named row or one which-card (s31 t13) | code: ML2_FCBIND (one which-forecast card) — probe t13/t14 TODO |
| 6 | hedged «شد» before due with the coach saying it stays open ⇒ no card (dB2 t4) | code: ML2_FCHOLD — tests TODO |
| 7 | FCHELD completion claim = her clause for this forecast only (s20 t3) | code: ML2_FCHELD2 (V50.cutOthers) — tests TODO |
| 8 | replay run1+2+3, probe, full replay, gates, docs | TODO |

## Next step
Code dc7a2096. Next: red-first tests test_ml2_b7.js (+ page test), real-model probe (ml2b7_tools/probe.js → kit/ml2fc/probe_b7), table, full replay, gates, docs.
