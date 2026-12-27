# ML2FC run 6 — RESUME card (runner, brief runners/ML2FC_RUN6.md)

Page `ml2-b10` 1f3b015d, built in S/wt_ml2fc_run6 (build.py; tree in sync). Branch `ml2fc-run6`. S = /tmp/claude-0/s/967059300564/scratchpad.
Run dirs S/ml2fc_run6/<sid>; tools S/ml2fc_run6/tools (copy in kit/ml2fc/run6/tools); blind transcripts S/ml2fc6/blind/<sid>.json (copy in kit/ml2fc/run6/blind/).
Flags = the 36-flag run-6 set of reports/ml2fc/ml2b10_handback.md (run 5's 33 + ML2_A13D, ML2_FCHELDV, ML2_FCSUBJ; OLD_FC_COACH off). NODE_USE_ENV_PROXY=1.
Replay: tools/refeed6.py (her steps from run 5 = S/ml2fc_run5/<sid>/ctl, s31 t10/t11 resend kept; run-5 coach prose reused only when the FC-visible
prompt context equals run 5's, else PAUSE ⇒ `ok.sh SID` (still true, reuse) or `fr.sh SID 'reply' 'why'` (fresh coach reply, logged in new_replies.md);
every coach fcast_verdict removed). Per scenario: `bash tools/run1.sh SID` then `bash tools/fin.sh SID 'fresh' 'notes' 'next'` (pushes).
A half-done scenario is re-run from scratch (move its dir to SID_tryN, keep its gem_usage for the token count), never patched.
Phase: **1 DONE** — all 12 run, outputs saved, 12 code-blind transcripts in S/ml2fc6/blind/ (copy kit/ml2fc/run6/blind/). Not scored. Phase 2 waits for the coordinator's seal hash of `ml2fc-label6`.
Phase 1 real tokens (usageMetadata, gem_usage.jsonl): **129 calls / 844 009 tokens** (prompt 496 857, out 76 597, thoughts 270 555; cached 111 447); 0 non-200; no discarded tries (scored = all). All 12 harnesses stopped (own PIDs in S/ml2fc_run6/pids.txt).
Fresh coach replies: 1 (s31 p14). Gaps recorded in new_replies.md: pwC2 t12→t13 (as run 5), tD2 t11→t12 (NEW: the cost card re-asked after t11), s31 t13→t14 (as run 5, two candidates now).

| sid | status | calls / tokens (real) | fresh coach replies | notes |
|---|---|---|---|---|
| s01 | done | 13 / 85563 | none (p14 hand-checked: only the t12 verdict quote span differs; run-5 prose still true) | page lines = run 5 except the claim span has no trailing period (t3/t8/t9) and the t12 verdict quote span is shorter «پیش‌بینیم درست بود» (model); no new page question |
| pwC2 | done | 19 / 138428 | none (p3, p6, p12, p16 hand-checked: only the claim / quote span differs; run-5 prose still true) | page lines = run 5 except the claim span now starts «پیش‌بینی می‌کنم …» on the PPV and ۵۰۰ rows (t2/t5/t11/t16) and the t15/t16 quote spans are longer (model); t12 card «۵۴۳ شد. — شد یا نشد؟» as run 5 (GAP t13 kept as recorded); no new page question |
| tD2 | done | 17 / 104906 | none (p12 hand-checked: run-5 prose still true beside the new re-ask) | t11 NEW: after her «نه ببخشید، همون درسته، شد؛ … ثبت‌نام شد» the page books مدرسه شد AND asks the cost card again «❓ 🎯 «هزینه رو جمع زدم: ۴۳ میلیون شد» — شد یا نشد؟» (run 5: no t11 question) — GAP t11→t12 recorded; otherwise page lines = run 5 except trailing periods in claim / quote spans (t2/t3/t10/t12/t13, model); end store = run 5 (all six settled, 3 شد / 3 نشد) |
| oA1 | done | 10 / 65603 | none (p3, p10 hand-checked: only the claim / quote span differs; run-5 prose still true) | page lines = run 5 except the salary claim span now starts «فکر می‌کنم …» (t2/t8) and the t8 quote span of the offer verdict is shorter (model); no new page question; end store = run 5 |
| dB2 | done | 10 / 61157 | none (p3, p10 hand-checked: only the writing-row claim span differs; run-5 prose still true) | t2 claim span of the writing row is «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه» again (as run 4; run 5 «حدودِ ۶٫۵ بشه»), also in the t9 verdict line (model); otherwise page lines = run 5; no new page question; end store = run 5 |
| s20 | done | 9 / 61982 | none (FC-visible context = run 5 at every prompt) | page lines = run 5 (cmp: no difference) |
| s31 | done | 15 / 101732 | p14 (run 4's p14 prose: only the 70 % row named open — the n=100 row is now booked); p13 hand-checked reuse | t12 NEW (A13D): the n=100 row is booked «⇐ شد — به گفتهٔ خودت: «شد»» from her tolerance answer (run 5: held silently, no line — the run-5 defect); t13 FCBIND which-card now lists two rows (65 %, 70 %), not three; t14 65 % hit; end: 70 % row open (GAP t13→t14 recorded); otherwise page lines = run 5 |
| s28 | done | 9 / 56732 | none (FC-visible context = run 5 at every prompt) | page lines = run 5 (cmp: no difference) |
| s32 | done | 9 / 61574 | none (p2, p8, p9 hand-checked: only claim / quote spans differ; run-5 prose still true) | page lines = run 5 except the sales claim span now starts «فکر می‌کنم …» (t1/t8) and the t5/t7 quote spans (model); t1 two-readings card as run 5; no new page question; end store = run 5 |
| oC1 | done | 5 / 27732 | none (p5 hand-checked: only the t4 quote span differs; run-5 prose still true) | t4 verdict quote span shorter «فقط همون فصلِ ۴۰ صفحه‌ای» (model); otherwise page lines = run 5; no new page question |
| dB3 | done | 9 / 54846 | none (p3 hand-checked: only the mock-test claim span differs; run-5 prose still true) | page lines = run 5 except the mock-test claim span now starts «فکر می‌کنم …» (t2/t9) and no trailing period in the t9 quote span (model); no new page question; end store = run 5 |
| nB1 | done | 4 / 23754 | none (FC-visible context = run 5 at every prompt) | page lines = run 5 (cmp: no difference; t4 FCEV3 held-objection line as run 5) |

**Next step:** phase 2 — on the coordinator's seal hash of ml2fc-label6: fetch the sealed labels read-only, score per ML2FC_TOUR §4 + ruling_b5 (+addendum), run2, run3, run4, b8, run5; two need maps; write reports/ml2fc/run6.md + run6_card.md; report PASS / deep PASS vs run 5 (11/12, 6/7); loop guard: 12/12 and 7/7 with 0 defects or the FC line stops.
