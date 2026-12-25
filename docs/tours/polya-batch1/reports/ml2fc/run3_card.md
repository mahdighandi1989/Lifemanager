# ML2FC run 3 — RESUME card (runner, brief runners/ML2FC_RUN3.md)

Page `ml2-b6` b6df8e7a, built in S/wt_ml2fc_run3 (in sync). Branch `ml2fc-run3`. Run dirs S/ml2fc_run3/<sid>; blind transcripts S/ml2fc3/blind/<sid>.json
(copy in kit/ml2fc/run3/blind/). Flags = run 2's 14 + ML2_FCASK2, FCREAD2, FCHELD, FCTOL2, FCONE, FCMISS, FCDUE2 (OLD_FC_COACH off).
Replay: tools/refeed4.py (her steps from run 2; run-2 coach prose reused only after a hand check against the page — every prompt whose
FC context differs or whose run-2 reply speaks of forecasts pauses; `ok.sh` = still true, `fr.sh` = fresh reply; every coach fcast_verdict removed).
Phase: **1 (run + blind transcripts; NO scoring)**.

| sid | status | calls / tokens (real) | fresh coach replies | notes |
|---|---|---|---|---|
| s01 | done | 14 / 86 289 | p4 (one 60% for the count-2 sentence) | tries 1–3 thrown away (harness: last coach prompt left pending / a false reused reply), 30 calls / 182 701 tokens |
| pwC2 | done | 19 / 128240 | p5, p16 (the coach's «ثبت شد» dropped: no coach action any more) | 19 calls (3 X48 retries) |
| tD2 | done | 17 / 96709 | p6 (broken char repaired), p12, p16, p17 | 17 prompts (run 2: 18 — no go-action follow-up) |
| oA1 | done | 10 / 59885 | none (all run-2 prose still true) | coach_state.fcast removed (no-op under ML2_FC) |
| dB2 | done | 10 / 58840 | p9 (the coach's «ثبت می‌شود» dropped) | - |
| s20 | done | 9 / 56032 | none (all run-2 prose still true) | try1 cut at t8 by a session shutdown (harness killed) — redone from scratch, 8 calls / 43968 tokens thrown away |
| s31 | done | 15 / 98180 | none (all run-2 prose still true; p11 = run 2's hand reply to the page's follow-up call) | - |
| s28 | done | 9 / 56859 | none | - |
| s32 | done | 9 / 57768 | none | - |
| oC1 | done | 5 / 23352 | none | - |
| dB3 | done | 9 / 52110 | p9 (the coach's «ثبت می‌شوند» dropped) | - |
| nB1 | done | 4 / 19964 | none | - |

**Next step:** PHASE 1 DONE — wait for the coordinator's seal hash of ml2fc-label3; then phase 2 (score).
