# ML2FC run 4 — RESUME card (runner, brief runners/ML2FC_RUN4.md)

Page `ml2-b7` 3cfcfd66, built in S/wt_ml2fc_run4 (in sync). Branch `ml2fc-run4`. Run dirs S/ml2fc_run4/<sid>; blind transcripts S/ml2fc4/blind/<sid>.json
(copy in kit/ml2fc/run4/blind/). Flags = run 3's 21 + ML2_FCTOL3, A13B, FCASK3, FCMISS2, FCBIND, FCHOLD, FCHELD2 (OLD_FC_COACH off).
Replay: tools/refeed4.py (her steps from run 3, s31 t10/t11 resend kept; run-3 coach prose reused only after a hand check against the page — every
prompt whose FC context differs or whose run-3 reply speaks of forecasts pauses; `ok.sh` = still true, `fr.sh` = fresh reply; every coach fcast_verdict removed).
Her text is never changed; a page question her recorded next turn does not answer is recorded as a gap in new_replies.md.
Phase: **2 DONE (scored against the sealed labels ml2fc-label4 a73b726c; report reports/ml2fc/run4.md)**. Phase 1: 130 real calls / 810 621 tokens (0 non-200, no discarded tries).

| sid | status | calls / tokens (real) | fresh coach replies | notes |
|---|---|---|---|---|
| s01 | done | 13 / 86073 | none (all run-3 prose still true; p14 hand-checked: only the quote span of the t12 verdict line differs) | page lines = run 3 except the t12 verdict quote span (model); no new page question |
| pwC2 | done | 18 / 122193 | none (p13, p16 hand-checked, run-3 prose still true) | t12 NEW card «۵۴۳ شد. — شد یا نشد؟» (her t13 does not answer it: GAP recorded); t16 now books g2 hit (run 3: which-card); t15 quote span differs (model) |
| tD2 | done | 18 / 106138 | p14, p17 (page reopened باربری + تخلیه); p15 hand-checked reuse | t13 NEW: the model gave a retract of msg u12 (run 3: none) ⇒ the page reopened BOTH verdicts of u12 (باربری, تخلیه) + card باربری; t14 card تخلیه; her t14/t15 do not answer (GAPs recorded); t16 hm cost miss booked (A13B/FCTOL3; run 3: none); end: باربری, تخلیه open |
| oA1 | done | 10 / 63260 | none (all run-3 prose still true) | page lines = run 3 |
| dB2 | done | 10 / 58094 | none (p5, p7 hand-checked, run-3 prose still true) | t4 which-card gone (FCHOLD); t6 quote span differs (model); t8 card as run 3 |
| s20 | done | 9 / 57545 | none (p3, p4, p9 hand-checked, run-3 prose still true) | t2 the ⏳ hold line is gone (card kept); t3/t8 claim = her own clause only (FCHELD2) |
| s31 | done | 16 / 107256 | p14 (the page asked the which-card at t13, booked nothing for the 70 % row) | t8 NEW row «اگه k≥5 … می‌شکنمش» 70 % (model: a new fcast, run 3: same-row update); t10 card quote plain (FCMISS2); t11 no second card; t13 FCBIND which-card (3 candidates); t14 fch1 hit; the 70 % proof row and the t8 row stay open (GAP) |
| s28 | done | 9 / 57315 | none (all run-3 prose still true) | page lines = run 3 |
| s32 | done | 9 / 53774 | none (p2, p4, p8, p9 hand-checked, run-3 prose still true) | t1 NO share/confidence card (model: the 30 % clause came as a guess item, so FCOMIT had nothing to hold; her t2 answers an unasked card — kept); t3 row = «سهمِ تبلیغات به ۳۰ درصد می‌رسه» no due (run 3: the t1 clause, due 30 Dey); t7 quote span |
| oC1 | done | 5 / 25611 | none (p5 hand-checked, run-3 prose still true) | t4 quote span differs (model); otherwise = run 3 |
| dB3 | done | 9 / 52918 | none (all run-3 prose still true) | page lines = run 3 (see cmp) |
| nB1 | done | 4 / 20444 | none (all run-3 prose still true) | t3 quote span (trailing period); otherwise = run 3 |

**Next step:** none for this runner — hand back done. Result: NOT READY, 9 PASS / 3 FAIL; **deep PASS 5 / 7 (s01, pwC2, oA1, dB2, s20)** (run 3: 7/12, deep 2/7) ⇒ the loop guard is not triggered. Defects: tD2 t13 (an objection to باربری reopens BOTH verdicts of her t12 message incl. the undisputed تخلیه, and re-asks her «نشد»), t14 (second FCEV card on an unlisted turn); s31 t8 (bare «۷۰ درصد» update booked as a NEW row whose claim is her math step); s32 t1 (required two-readings card missing: the model filed the clause as a guess). Questions NEW 11 / BASE 13 (required 8 / 9 asked; forbidden 0; unlisted tD2 t14 + s31 t13 FCBIND card scored from the rows). ml2rec 122 / 0 bad; classifier 0 unexplained after hand check (4 FCHELD completions). Calibration 30 right / 2 open / 0 wrong (+3 outside the hand count). Tokens 130 calls / 810 621 (scored = all). 4 root causes in run4.md.
