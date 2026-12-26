# ML2FC run 5 — RESUME card (runner, brief runners/ML2FC_RUN5.md)

Page `ml2-b9` da9ceb1c, built in S/wt_ml2fc_run5 (in sync). Branch `ml2fc-run5`. Run dirs S/ml2fc_run5/<sid>; blind transcripts S/ml2fc5/blind/<sid>.json
(copy in kit/ml2fc/run5/blind/). Flags = the 33-flag run-5 set of reports/ml2fc/ml2b9_handback.md (run 4's 28 + ML2_FCEV2, FCUPD, FCREAD3, A13C, FCEV3; OLD_FC_COACH off).
Replay: tools/refeed5.py (her steps from run 4, s31 t10/t11 resend kept; run-4 coach prose reused only after a hand check against the page — every
prompt whose FC context differs pauses; `ok.sh` = still true, `fr.sh` = fresh reply; every coach fcast_verdict removed).
Her text is never changed; a page question her recorded next turn does not answer is recorded as a gap in new_replies.md.
Phase: **2 DONE (scored against the sealed labels ml2fc-label5 2e598e84; report reports/ml2fc/run5.md)**. Phase 1: 127 real calls / 825 917 tokens (prompt 487 536, out 73 172, thoughts 265 209; cached 86 077); 0 non-200, no discarded tries (the first s01 start crashed on a harness path bug before any call — 0 calls).

| sid | status | calls / tokens (real) | fresh coach replies | notes |
|---|---|---|---|---|
| s01 | done | 13 / 85820 | none (p14 hand-checked: only the quote span of the t12 verdict line differs; run-4 prose still true) | page lines = run 4 except a trailing period in the claim span (t3/t8/t9) and the t12 verdict quote span (model); no new page question |
| pwC2 | done | 18 / 126472 | none (FC-visible context = run 4 at every prompt) | page lines = run 4 except the t15 verdict quote span (trailing period, model); t12 card «۵۴۳ شد. — شد یا نشد؟» as run 4 (GAP t13 recorded again) |
| tD2 | done | 17 / 103908 | p14, p17 (page now books باربری نشد at t13 and keeps تخلیه; all six settled); p11, p15 hand-checked reuse | t13 FCEV2: باربری ⇐ نشد by her own words (run 4: both verdicts of u12 reopened + card); t14 no second card (run 4: تخلیه card); t10 card quote span «۴۳ میلیون شد»; t16 quote span; end: all six settled (3 شد / 3 نشد), none open, no dispute |
| oA1 | done | 10 / 65228 | none (FC-visible context = run 4 at every prompt) | page lines = run 4 except the t8 verdict quote span (trailing period, model) |
| dB2 | done | 10 / 63070 | none (p3, p7, p10 hand-checked, run-4 prose still true) | t2 claim span of the writing row now «حدودِ ۶٫۵ بشه» (model; run 4 named رایتینگم) — also in t9 verdict line; t6 quote span (model); otherwise = run 4 |
| s20 | done | 9 / 59881 | none (FC-visible context = run 4 at every prompt) | page lines = run 4 (cmp: no difference) |
| s31 | done | 14 / 94236 | p14 (the n=100 row also left open); p9, p13 hand-checked reuse | t8 FCUPD: «۷۰ درصد» now a same-row update of the 70 % proof row (run 4: a NEW row with her math step); t12 NEW: the model also answered q_which_1 «شد» ⇒ A13 held verdict + answer (card not right before, her t11 resend between) ⇒ the n=100 row NOT booked, no page line (run 4: booked شد); t13 FCBIND which-card (65 %, 70 %, n=100); t14 65 % hit; end: 70 % and n=100 open (GAP) |
| s28 | done | 9 / 59692 | none (FC-visible context = run 4 at every prompt) | page lines = run 4 (cmp: no difference) |
| s32 | done | 9 / 59352 | none (p2, p4, p8, p9 hand-checked, run-4 prose still true) | t1 NEW: the two-readings card «… — اطمینانِ خودت … یا اندازه … (سهم)؟» is asked (run 4: missing — the defect); her t2 answers it; t3 row = her t1 clause «و ۳۰ درصد تا آخرِ ماه از تبلیغات میاد» 50 % due 30 Dey (run 4: «سهمِ تبلیغات به ۳۰ درصد می‌رسه» no due); t7/t8 quote spans (model) |
| oC1 | done | 5 / 29216 | none (p5 hand-checked, run-4 prose still true) | t4 verdict quote span differs (model); otherwise = run 4 |
| dB3 | done | 9 / 54987 | none (FC-visible context = run 4 at every prompt) | page lines = run 4 except a trailing period in the t9 quote span (model) |
| nB1 | done | 4 / 24055 | none (FC-visible context = run 4 at every prompt) | t4 NEW (FCEV3): her objection «… شد …» against the recorded ۲۳ vs ۲۲ is HELD — one line «🎯 اعتراضت … شنیده شد ولی داوری «نشد» ماند …» (run 4: no page line, the model gave no items) |

**Next step:** none for this runner — hand back done. Result: NOT READY, **11 PASS / 1 FAIL; deep PASS 6 / 7** (s01, pwC2, tD2, oA1, dB2, s20) (run 4: 9/12, deep 5/7) ⇒ the loop guard is not triggered. Defect: s31 t12 (her answer to the t10 card and the model's direct verdict on the n=100 row held silently by A13 — not booked, no line; the t13 which-card then lists that row; a1, a2 end open). Fixed since run 4: tD2 t13/t14, s31 t8, s32 t1; nB1 t4 FCEV3 hold live. Questions NEW 10 / BASE 13 (required 9 / 9; forbidden 0; unlisted s31 t13 FCBIND card scored from the rows). dB2 t2 claim span scored: not a defect (minor). ml2rec 122 / 0 bad; classifier 72 / 72 intended, 0 unexplained. Calibration 30 right / 2 open / 0 wrong (+2 outside). Tokens 127 calls / 825 917 (scored = all). 1 root cause in run5.md.
