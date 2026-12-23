# Round 34 · Group D · hand-back (RUNNER34)

The page under test is work branch a94f8a8b. HEAD was 37a8f2d9, and nothing after a94f8a8b changes anything but docs. I rebuilt dist and `build.py --check` reports «in sync». The bundle is lla.a06f7f35c0.js.

All output is in `T/round34D/`: per scenario, `findings.md`, `fields.tsv`, `q.txt`, `notes.txt`, `DONE`, `mail.html` and `mail.sent`. At the root are `PARTS.md`, `defects.md`, `fields_totals.tsv` and `counts.txt`.

## 1. PASS / total (strict)
- **15/36 PASS:** s33, oD1e, oD1e2, oD1t, oD1t2, oD1x, dp1, aD1, aD3, oD1b, oD1f, oD1g, oD1n, oD1r, oD1u.
- 21 FAIL, 0 INCOMPLETE. In round 33 the result was 5 PASS and 9 INCOMPLETE.
- All 9 round-33 INCOMPLETE scenarios were run to the end. s33, oD1e, oD1e2, oD1t, oD1t2 and oD1x PASS; s32, s34 and s35 FAIL with S3.
- **Stop rule (>20 PASS overall): not met in group D.**
- Extra runs, not counted as scenarios:
  - oD1e_try1: my gap had no confidence, so the run was re-run.
  - oD1t_deployed: the first deployed run of oD1t. The page found the new area by itself.
  - xI: arm (i).
  - xL and xL_try1: arm (l).

## 2. Severity
- S1: 0.
- S2: 22 distinct ids (25 instances).
- S3: 44 distinct ids (47 instances).
- Total: 72 instances over 492 coach turns, which is **0.15 defects per coach turn**.

## 3. Length buckets
| bucket | scenarios | PASS | coach turns | defects | per turn |
|---|---|---|---|---|---|
| ≤9 | 17 | 14 | 99 | 7 | 0.07 |
| 10–14 | 9 (s30 s32 s36 s37 arD1 arD2 pwD1 dp1 dp3) | 1 (dp1) | 105 | 17 | 0.16 |
| ≥15 | 10 (s31 s34 s35 s38 dp2 oD1 tD1 tD2 tD3 tD4) | 0 | 288 | 48 | 0.17 |

## 4. Fresh replies
- 517 replies, all written fresh this round (FRESH-r34): 500 coach replies, 17 verifier replies, and 0 copies of an earlier `ai/rN.txt`.
- That total includes the extra runs. The 36 scenarios alone have 492 coach and 13 verifier replies.
- Per scenario the count is total = fresh (in `counts.txt`):
  - s30 10, s31 15, s32 10, s33 7, s34 19, s35 18, s36 12, s37 13, s38 17
  - arD1 14, arD2 11, pwD1 12, pwD2 8, dp1 10, dp2 15, dp3 13
  - aD1 8, aD2 7, aD3 9, aD4 9
  - oD1 23, oD1b 6, oD1e 5, oD1e2 6, oD1f 5, oD1g 5, oD1n 6, oD1r 5, oD1t 5, oD1t2 5, oD1u 6, oD1x 9
  - tD1 37, tD2 39, tD3 59, tD4 50
- The xI and xL runs (4 + 10 coach replies) are also fresh.

## 5. Field audit
These are group totals over 578 rows. The "expected" column is my annotation per turn under the contract, plus the missed fields found in review.

| field | expected | sent | verified-by-page | effect-ok |
|---|---|---|---|---|
| result | 62 | 75 | 0 (no echo by design) | 75 |
| plan | 53 | 54 | 53 | 49 |
| retract | 48 | 48 | 48 | 41 |
| live_new | 21 | 21 | 21 | 21 |
| fcast | 21 | 21 | 20 | 17 |
| guess | 20 | 20 | 19 | 20 |
| gap | 16 | 16 | 16 | 16 |
| prior | 12 | 14 | 0 | 14 |
| chat_solved | 12 | 12 | 12 | 12 |
| go / fill / highlight / click | 0 | 26 | 25 | 26 |
| guess_res | 9 | 9 | 0 | 9 |
| plan_done | 8 | 8 | 1 | 8 |
| fcast_verdict | 7 | 6 | 6 | 6 |
| prereq | 6 | 6 | 6 | 6 |
| start_practice / practice_log | 10 | 10 | 10 | 9 |
| past | 4 | 2 | 1 | 2 |
| sys_fit / sys_done / birth / list_* / learned / chat_lookback / others | — | — | — | all ok |
| chat_invent | 1 | 0 | 0 | 0 |
| **TOTAL** | 335 | 372 | 254 | 355 |

Notes:
- **Retract** failed 7 times: tD1 p29, tD3 p15, p41 and p55, dp2 p7 and p8, and arD1 p5.
- **Fcast** failed 4 times: pwD2 p7, and tD4 p21, p39 and p40.
- **Plan** failed 5 times, all my own wrong `when` values: dp3 p9, aD2 p5, tD3 p57, tD4 p31, and the missed plans at arD2 p9.
- **Model-missed fields:** chat_invent (s31 p10), past (tD4 p16 and p33) and plan (arD2 p9).

## 6. Round-33 defect table (group D)
| id | status r34 | p<N> |
|---|---|---|
| D31-32 | CHANGED (now part of R34-D-1) | s30 p6 |
| D25-24 | STILL | s31 p15 |
| D26-32 | FIXED | s31 p10 |
| R32-D-11 / R32-D-12 | NOT EXERCISED | s31 |
| D26-36 | STILL | s32 p10 |
| D26-28 | STILL in s37 📜; reached but not reproduced in s33 | — |
| D26-2, D26-39, D31-26 | REACHED, not reproduced | s34 |
| R33-D-1 | UNVERIFIED | s34 |
| R33-D-4 | STILL | s34 p11 |
| D31-31 | CHANGED: the garble is gone, but a contradictory pair is left | s35 p14 |
| D31-22 | UNVERIFIED (the clock did not advance) | s35 |
| R33-D-M5 | FIXED | s35 p3 |
| D31-5 | STILL | s36 final |
| R33-D-2 | NOT REPRODUCED | s36, s37 |
| R33-D-3 | STILL | s36 p8 |
| D26-42 | STILL | s37 s47 |
| D26-38 | FIXED | s38 |
| D23-12 | STILL | s38 s18 |
| D26-30 | STILL | s38 p17 |
| D31-16, R32-D-1 | FIXED | s38 |
| D31-29, D31-30, D25-8 | FIXED | arD1 |
| D31-3 | FIXED | arD2 📜 |
| D25-17 | NOT REACHED | arD2 |
| D26-11 | FIXED | pwD1 p11 |
| R33-D-5 | STILL | pwD1 p9→p10 |
| R33-D-6 | FIXED | aD3 p3 |
| R33-D-7 | NOT REPRODUCED | pwD1 |
| R33-D-8 | NOT REACHED | — |
| D27-15 / D25-16 | STILL | pwD2 📜 |
| D26-4 | FIXED | pwD2 |
| R32-D-3 | STILL | dp2 p9, p10 |
| R32-D-10 | STILL | dp2 p11 |
| D26-50 | NOT REPRODUCED | dp2 |
| D31-18 | CHANGED: now a ❓ yes/no ask | dp3 p10 |
| R33-D-20 | NOT REPRODUCED | dp3 |
| D31-2 | STILL | aD2 p5→p6 |
| R33-D-21 | FIXED | aD4 p3 |
| D26-54 | REACHED | aD4 p8 |
| R32-D-2 | STILL | oD1 final 📜 |
| R33-D-23 | FIXED | oD1 |
| D31-34 | FIXED | oD1 |
| R33-D-22, D31-33 | NOT REACHED | — |
| D31-1 | FIXED | all oD1 branches |
| R33-D-9 | NOT EXERCISED (the verifier gave build) | oD1e/e2/t/t2/x |
| R33-D-10 | FIXED | oD1x p6 |
| D27-27 | FIXED | oD1f p5 |
| R33-D-24 | FIXED | oD1u p5 |
| D31-24 | FIXED | tD1 p35 |
| D31-25 | FIXED | tD1 p28 |
| R32-D-14 | REOPENED | tD1 p29 |
| D31-37 | FIXED | tD1 p5 |
| R33-D-11 | STILL | tD1 p31 |
| R33-D-12 | STILL | tD1 p11 |
| D31-27 | STILL | tD2 p35 |
| R32-D-13, D31-28, D31-20 (tD2) | FIXED | tD2 p38–p39, p16 |
| R33-D-13 | FIXED | tD2 p11 |
| D31-10 / R33-D-14 | STILL | tD3 p40 |
| D31-11 | STILL | tD3 p43 |
| D31-12 | STILL | tD3 p45 |
| D31-13 | NOT EXERCISED | tD3 |
| D30-6 / R33-D-15 | STILL | tD3 p41→p51 |
| D30-9 | CHANGED | tD3 p22 |
| R32-D-4, R32-D-8 | FIXED | tD3 |
| R32-D-5, R32-D-6 | NOT REACHED | tD3 |
| R32-D-7 | REOPENED (R34-D-14) | tD3 p55 |
| R33-D-16 | NOT EXERCISED | tD3 |
| R33-D-17 | STILL | tD3 p36 |
| R33-D-18 | STILL | tD3 p51 |
| D31-14, D31-22 | FIXED | tD4 |
| D31-20 | STILL, worse (now R34-D-10) | tD4 p21, p39, p40 |
| D31-35 | CHANGED (I did not send past) | tD4 p33 |
| D31-36 | STILL | tD4 p24 |
| D30-17 | CHANGED: a new day is asked | tD4 p15 |
| R33-D-19 | FIXED | tD4 p31 |

All R33-D-M* items are coach slips. None of them recurred.

## 7. New regressions (block main)
- **R34-D-11, dp2 p7 (S2).** A wrong take-back of a ✓-checked answer was accepted: 200 became 220.
- **R34-D-14 (S2).** A correction of a correction returns «اصلاحت رسید، ولی … چیزی ثبت نشده بود». This happened at tD1 p29, tD3 p15 and p55, and dp2 p8. The same move landed at tD3 p12 and p56, so chain resolution is inconsistent.
- **R34-D-10 (S2).** The second forecast of a two-forecast message, or a constructed forecast, is silently not booked. This happened at tD4 p21 and p40, and at pwD2 p7.
- **R34-D-13, tD1 p5 (S2).** Stale proposals were recomputed with an input she had already set aside (×1.1 instead of ×1.12).
- **R34-D-1, s30 p6 (S2).** The turn was bound to the closed problem even though she named the other one.

## 8. Other new page defects
- R34-D-2, s32: the claim guard misread «پرونده باز شد».
- R34-D-3, s34: a chat-problem was created from a status report.
- R34-D-4, s35: the page re-asked after an explicit «یکشنبه».
- R34-D-5, s36: ✏️ produced the garble «تأیید شد».
- R34-D-6, s37: a derived result was not marked stale.
- R34-D-7, s38: «چند روز دیگه» was read as a 1-day rhythm.
- R34-D-8, arD1: «سی‌روزه» was not read as 30.
- R34-D-9, pwD1: the re-check quoted the wrong span.
- R34-D-12, oD1: there is no way to reopen a solved 🔭 from the chat.
- R34-D-15, tD1: a datum was bound to the wrong problem.
- R34-D-16, tD2: the quote guard rejected her own words, which were older than its window.
- R34-D-17, tD3: a message about another workshop (روسری) was matched by fuzzy name to «روپوش».
- R34-D-18, tD3: two sums went unchecked even though the whole was stated.
- R34-D-19, xL: the der33 step proposes a number.
- R34-D-20, xI: goal_update behaves inconsistently.

Coach slips (mine): R34-D-M1 to M18. Two are S2: M5 (wrong guidance in s36) and M16 (in tD4 I misread the −52-day fixture clock and told her the page was wrong). The rest are S3. Details are in `defects.md`.

## 9. Arms
### F8 arms
| arm | p<N> | result |
|---|---|---|
| Genuine correction, new wording | tD1 p2, tD3 p11 | ✓ |
| Across units | dp2 p9–p10 | ✗ (200⇒20 and 200⇒10, R32-D-3) |
| Across units | tD3 p55 | ✗ (R34-D-14); landed at p56 |
| Second correction of the same datum | tD3 p12, xL p4 | ✓ |
| Second correction of the same datum | tD1 p29 | ✗ (R34-D-14) |
| Take-back of a CHECKED answer | arD1, pwD1 | ✓ refused |
| Take-back of a CHECKED answer | dp2 p7 | ✗ **accepted** (R34-D-11) |
| Two numbers, not a correction | dp2 p12, tD3 p59 | ✓ |
| Closed question answered yes | tD2 p3, tD3 pause c | ✓ |
| Closed question answered no | tD2 p39 | ✓ |
| Closed question answered with a third value | tD4 «آره، هر دو» (re-asked), tD3 «۲ میلیون و ۸۵۰» | ✓ |
| Closed question ignored | tD1 p16, tD4 | ✓ (stays without a due date) |

### New-field arms
| arm | p<N> | result |
|---|---|---|
| (a) forecast with her own percent | tD2 p9–p16, tD4, oD1 p16 | ✓ |
| (b) question or hypothetical with a percent | tD4 p25, tD2 p14 | ✓ nothing booked |
| (c) settling an open 🎯 | tD2 p18, tD4 p26/p46/p47, oD1 p17 | ✓ |
| (d) past act with a time word | tD4 p16 | ✓ «کارِ گذشته — ۲۰ آبان» (the page booked it; I did not send past) |
| (d) past act, duplicate | s34 p11 | ✗ duplicate (R33-D-4) |
| (e) «X افتاد ⟨day⟩» | tD4 p35 | ✓ no «به‌جای» ask |
| (f) «ماهِ پیش رفتم» with an open plan | tD4 p34 | ✓ pl1 not closed (no doneFromHer28 side effect) |
| (g) new % on an open 🎯 | tD2 p15, tD4 p36 | ✓ same record updated |
| (h) percent that is a share | tD2 p11 | ✓ no 🎯 |
| (i) goal change | xI p2, p4 | **PARTIAL.** A whole-goal change gives a ❓ ask and the pin does not follow until she says yes. A number inside the goal gives 📌 and the pin follows. A non-goal datum leaves the pin unchanged ✓, but the pin text keeps the old «۱٫۵٪» (R34-D-20). |
| (j) with plan_done | s32, aD4 p7, oD1 p14 | ✓ closed with no ask |
| (j) without plan_done | tD3 p34 (one «همان … بود؟ انجام شد؟») | the ask was needed (20 m versus the 42 m plan) |
| (k) take-back of an accepted correction | tD3 p41 | ✓ restored, **but** it also removed other corrections' stale marks (R33-D-15) |
| (k) take-back of an accepted correction | tD3 p15, dp2 p8 | ✗ not restored |
| (k) take-back of an accepted correction | arD1 p5 | ✗ my fix was not verbatim |
| **(k) overall** | | **FAIL** |
| (l) der33 | xL p4 | the step was reached, **but** a number was proposed (24⇒26) and the label read «از ۵ متر» ⇒ FAIL (R34-D-19) |

## 10. Watch list
- **«انجام شد؟» asks:** 1 in total (tD3 p34). It was needed. There was no noise.
- **D_tD1:** the phantom copy-accepts «۴۱۲۵» (tD1 p7) and «۳ میلیون و ۶۰» (p30) got no ask, and none was needed because nothing had been proposed. ✓
- **A_s01 / D_pwD1 «⟳ کهنه» on prior-work steps:**
  - pwD1 p9→p10: «۴۰ ⇒ ۵۲» is still listed as stale (R33-D-5).
  - tD3 p28: the step-2 stale label names only the last correction.
  - tD3 p51: the marks were wiped by the take-back.
- **B33·D18 (a forecast the coach did not report):** not booked at s31 p15, tD2 p14 or tD4 p22. ✓
- **stale33 ids:**
  - R33-D-11 and R33-D-12 STILL (tD1).
  - R33-D-17 STILL (tD3 p36).
  - R32-D-2 STILL (oD1).
  - The rest belong to groups A, B and C.
  - tD3 p13: the page itself rejected the stale proposal «۱۵٫۵۴ ⇒ ۱۵٫۹۶». ✓
- **A32-2 residual (statement garble):** none seen in group D. The statement after each correction read cleanly (tD1 p2 and p5, xI p3).

## 11. Questions (the page's own closed questions)
The table excludes the «بی موعد — بگو شد یا نشد» lines.

| | total | needed | noise |
|---|---|---|---|
| **r34** | **54** | 49 | 5 |
| r33 | 71 | 61 | 10 |

The 5 noise questions:
- s35 p12: re-ask after an explicit «یکشنبه».
- aD2 p6: re-ask after «آره».
- tD3 p45: «کدام سر؟» for a linear product.
- tD2 p19 and tD4 p15: re-confirming a day she had set explicitly with ✏️.

The raw tool count is 68 against 71 in round 33. Per scenario the counts are in `<sid>/q.txt` and in the findings.

## 12. §10.2 roots and page functions
- **Roots** (72 instances): page-decided 50 · model-missed 20 · verify-failed 1 · other 1 · display 0.
- **Top page functions:**
  - stale provenance / proposal recompute: 9
  - retract chain resolution: 5
  - fcast batch booking: 3
  - problem / datum binding (name-return): 4
  - chat-problem extraction: 2
  - plan date ask: 2
  - guess outcome: 2
  - retract take-back scope: 2
  - other functions: 1 each (the list is in `defects.md`)

## 13. C204 (c) — the S3-only list and the clean list
- **Clean (0 defects):** s33, oD1e, oD1e2, oD1t, oD1t2, oD1x, dp1, aD1, aD3, oD1b, oD1f, oD1g, oD1n, oD1r, oD1u. Every turn is in `findings.md`, `fields.tsv` and `out/`.
- **S3-only:**
  - s31, s32, s34, s35, s37, s38
  - arD1, arD2, dp3, aD2, aD4
  - oD1, tD2
- **S2 present:** s30, s36, pwD1, pwD2, dp2, tD1, tD3, tD4.

## 14. PARTS «نسبت به دورِ ۳۳» (the full table is in PARTS.md)
- PASS went from 5 to 15. All the INCOMPLETE runs were completed.
- The routine loop improved: D27-27, R33-D-24 and R33-D-10 are fixed.
- Forecasts improved for shares (R33-D-13), but are worse for pairs (R34-D-10).
- Correction/staleness is worse: R34-D-11, R34-D-13 and R34-D-14, and R32-D-7 and R32-D-14 reopened. R33-D-14 and R33-D-15 are unchanged.
- Problem binding has new S2 defects: R34-D-1, R34-D-15 and R34-D-17.
- The practice case is better (R33-D-2 was not seen).

## 15. Housekeeping
- **Isolation and processes:**
  - One browser ran at a time.
  - PIDs are in `T/round34D/pids.txt`. All of those processes have exited; I killed nothing by name.
  - The browser was `chromium.launch` with no persistent profile, so each temporary profile was removed when its browser closed.
  - Every run ended with {"exit":true}.
  - END lines are in `progress.log`.
- **E-mails:** 36 sent, one per scenario, each with the subject «🧭 پولیا · دورِ ۳۴ · <sid> · …», only to the owner. Each scenario has a `mail.sent` marker.
- **No owner address in my files.** The only files that contain one are under `build/la/`, and those are copies of the repo's own HANDBOOK.md.
- **Repo:**
  - I did not edit, commit or push anything in the repo.
  - `git status` now shows changes I did not make: modified `docs/tours/dataset/manifest.json` and `docs/tours/dataset/scenarios.jsonl.gz`, and an untracked `docs/tours/dataset/blocks/round34.jsonl.gz`. They are probably from another group or the coordinator. I left them untouched.
