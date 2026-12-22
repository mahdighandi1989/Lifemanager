# Round 33 · Group C · runner hand-back

Page: work branch at 0c99526e (page source = 077569a4, `build.py --check` in sync, dist not rebuilt). Nothing in the repo was edited, committed or pushed. Outputs: T/round33C/<sid>/findings.md (+DONE, mail.html), T/round33C/defects.md, T/round33C/PARTS.md, T/round33C/FRESH.md. No own PIDs alive; profiles deleted. One e-mail per scenario sent to <owner-email> (21 mails).

## 1. PASS / total
**4 / 21 PASS** (s24, s27, s28, pC2) · 3 PARTIAL, S3-only (s26, tC1, s22) · 14 FAIL (pC3 FAIL on S3 only).

## 2. Severity counts (defect rows in defects.md)
S1 = 1 (C33-15) · S2 = 27 · S3 = 36.

## 3. Fresh replies (every reply written fresh for this round's prompt)
| sid | fresh/total | result |
|---|---|---|
| s24 | 2/2 | PASS |
| s27 | 4/4 | PASS |
| s28 | 6/6 | PASS |
| s21 | 4/4 | FAIL (C33-1 S2) |
| s26 | 4/4 | PARTIAL |
| aC4 | 8/8 | FAIL |
| aC2 | 11/11 | FAIL |
| pC1 | 14/14 | FAIL |
| pC2 | 13/13 | PASS |
| pC3 | 16/16 | FAIL (S3) |
| s29 | 15/15 | FAIL (C33-3) |
| tC1 | 22/22 | PARTIAL |
| tC1t | 19/19 | FAIL (C33-5) |
| s25 | 26/26 | FAIL |
| oC1 | 25/25 | FAIL (C33-7) |
| s22 | 27/27 | PARTIAL |
| aC1 | 39/39 | FAIL (C31-18) |
| pwC2 | 45/45 | FAIL (C33-10, C33-11 regressions) |
| pwC1 | 42/42 | FAIL (C33-15 S1 regression) |
| aC3 | 57/57 | FAIL (C30-16 reopened) |
| s23 | 45/45 | FAIL |
| **total** | **444/444** | |
Redos from my own runner mistakes, all re-run and never patched: s28, s21, aC4, tC1, s29 (kit c19 rewritten for the new 1-row data form), aC1 (bad `diag`).

## 4. r32 defect table
| id | status | where |
|---|---|---|
| C22-11 | STILL | s26 s57 |
| C22-5 | STILL | s22 s129 |
| C25-15 | STILL | s23 s216 |
| C25-8 | STILL (form 1) / FIXED (form 2) | s23 p4 / p14 |
| C26-30 | STILL | aC4 s45 |
| C26-33 | STILL | pC1 s13–s15 |
| C27-19 | not observable (pwC2 dossier snapshot cut at 3000 chars) | pwC2 s94 |
| C28-14 | STILL | pwC1 p28 |
| C28-21 | STILL | aC1 s12 |
| C28-22 | STILL | pC3 s30 |
| C28-4 | STILL | s29 p13 |
| C28-5 | STILL | pwC2 s94 |
| C28-7 | STILL | pC3 p14 |
| C29-10 | STILL | pwC1 p33 |
| C29-12 | STILL | pwC1 p32 |
| C29-13 | STILL (same CHANGED state as r32) | s23 p19 |
| C29-14 | STILL | s23 p15 |
| C29-18 | STILL | s29 p11 |
| C30-15 | STILL | pwC1 p33 |
| C30-16 | STILL in pwC1; REOPENED in aC3 (r32 PASS there) | pwC1 p40; aC3 p45 |
| C30-20 | CHANGED (see C31-39) | pwC2 p36 |
| C30-4 | STILL | s23 p21 |
| C30-9 | CHANGED ⇒ C33-15 (S1) | pwC1 p36 |
| C31-10 | NOT REACHED | pC3 |
| C31-14 | CHANGED (rules block dropped for space instead of truncated) | oC1 p22 |
| C31-16 | STILL | oC1 s61 |
| C31-17 | FIXED | aC1 p9 |
| C31-18 | STILL | aC1 s75/s80 |
| C31-19 | STILL | aC3 p14 |
| C31-2 | STILL | s21 s78 |
| C31-22 | FIXED (with "new datum" reading) | aC3 p51 |
| C31-23 | FIXED | aC3 p53 |
| C31-25 | FIXED | aC3 p31 |
| C31-26 | FIXED | aC3 p38 |
| C31-27 | FIXED | aC3 p41/s114 |
| C31-28 | STILL | s29 s51; s23 s68/s98 |
| C31-29 | NOT REACHED | s23 |
| C31-31 | STILL | pwC1 p24 |
| C31-32 | STILL | pwC1 p42; aC3 p54 |
| C31-34 | not observable (snapshot cut) | pwC1 |
| C31-37 | CHANGED (FIXED in s22 p15, STILL in pwC2 p6) | s22 / pwC2 |
| C31-39 | CHANGED (first of two items dropped; no due date) | pwC2 p36 |
| C31-4 | STILL | aC4 p5; aC2 s11; aC3 p6 |
| C31-40 | FIXED | pwC2 p40 |
| C31-41 | FIXED | pwC2 p44 |
| C31-43 | STILL | s29 s138 |
| C31-44 | STILL | s25 p12 |
| C31-45 | STILL | s25 p19/p23/p25 |
| C31-46 | CHANGED | s25 |
| C31-47 | STILL (S3 line) | s22 s142/s167 |
| C31-48 | FIXED | s22 s173 |
| C31-49 | STILL | s22 p8 |
| C31-5 | STILL | aC2 p7–p10 |
| C31-7 | STILL | aC4 p8 |
| C31-8 | STILL | pC1 s43 |
| C32-1 | STILL | s26 s7 |
| C32-10 | NOT REACHED (the model sent no deadline) | s23 p41 |
| C32-11 | FIXED | s23 p32 |
| C32-12 | FIXED | s23 p20 |
| C32-13 | FIXED | s22 p25 |
| C32-16 | FIXED (T5) | pwC1 p20 |
| C32-17 | STILL | pwC1 p32 |
| C32-18 | FIXED | aC3 p38 |
| C32-19 | FIXED | aC3 p42 |
| C32-2 | STILL | aC2 p1 |
| C32-3 | FIXED | tC1 |
| C32-5 | STILL | s23 p19, p24–p26, p29, p44 |
| C32-6 | not observed | s23 |
| C32-7 | STILL | s23 s194 |
| C32-8 | FIXED | s23 p33 |
| C32-9 | CHANGED ⇒ C33-19 | s23 p38 |

## 5. NEW REGRESSIONS (block main)
| id | S | sid/p | what | root |
|---|---|---|---|---|
| **C33-15** | **S1** | pwC1 p36/s83, s109 | She corrected her brother's pump flow (12 ⇒ 9 m³/h). The page then rewrote step 3 of her own checked prior work from «… ⇒ ۱۲ پنل» to «… ⇒ ۹ پنل» without any «آره», labelled it «به دستِ خودش» and showed it as «✓ درست». It also proposed «۵۲ ⇒ ۴۹», treating the 12 m head loss as the 12 m³/h flow (a number match across units). In r32 the same turn only gave «چیزی نبود» plus ⟳ (C30-9, S3). | page-decided |
| C33-10 | S2 | pwC2 p28/s48, p36 | When `coach_state.fcast` held two items from one message, only the last was booked. The first was dropped with no notice to the user or to the model, twice. In r32 both forecasts were booked. | verify-failed |
| C33-11 | S2 | pwC2 p29/s50 | The model sent no `fcast_verdict`. The page itself marked the only open 🎯 (dice) as «شد» from «درست درومد», which was about the marbles, before any dice result. In r32 «۱۱ بار» got «شد یا نشد؟». | page-decided |
| C30-16 (aC3) | S2 | aC3 p45 | Taking back the truck-fare correction gave «چیزی برای عوض کردن نبود» and the stale mark stayed. In r32 this turn passed. It depends on the retract's shape: `fix` was the bare value and `rests:["result"]` this round. | verify-failed |

Other new defects that are not regressions: C33-1 (s21: «حل شد» on an illegal move; the kit's solution is illegal and the real key is 1.Qd7), C33-3, C33-5, C33-7, C33-12, C33-20 (S2); C33-2, C33-4, C33-6, C33-8, C33-9, C33-13, C33-17, C33-18, C33-19 (S3). All are in defects.md.

## 6. F8 arms (group C)
| arm | where | result |
|---|---|---|
| genuine correction, new wording | s23 p29 · pwC1 p10/p24 · oC1 p8 · s29 p8 | PARTIAL (applied; wrong proposals C32-5/7) · PASS · FAIL-S2 C33-7 · FAIL-S2 C33-3 |
| across units / scale | pwC1 p36 · s23 p35 (h⇐min) · s23 p32 (thousand⇐million) | **FAIL-S1 C33-15** · PASS · PASS |
| second correction of same datum | pwC1 p32/p33 · s23 p21/p24/p44 | FAIL-S2 (C32-17, C29-10) · PARTIAL (C32-5) |
| take-back of CHECKED answer | s23 p38 (51⇒52) · pwC1 p20 (objection) | FAIL-S2 C33-20 (mind ledger «+ با مقدارِ درست») · PASS |
| take-back of a correction | pwC1 p40 · aC3 p45 · s23 p26 | FAIL-S2 · FAIL-S2 · PASS (applied; wrong proposal) |
| two-number non-correction | s23 p39–p41 · aC3 p51 | PASS · PASS |
| closed question: yes / no / third value / ignored | s23 p30, oC1 p21 / s23 p43 / s23 p33 / s23 p36, aC3 p55 | PASS / PASS / PASS (C32-8 FIXED) / PASS; oC1 p19 «بله، دادهٔ ۲» to two open asks ⇒ nothing (C33-8, S3) |

## 7. NEW-FIELD arms
- **(a) forecast with percent ⇒ 🎯 from `fcast` verbatim:** PASS (pwC2 p3, p32, p38, p40; «شاید ۴۰٪» now booked, so C31-40 is FIXED). FAIL when one message has two forecasts (C33-10).
- **(b) question or hypothetical with percent ⇒ nothing booked:** PASS. pwC2 p42 is the new step c80 «اگه احتمالِ قبول شدنم ۶۰ درصد باشه، می‌ارزه …؟». Also pwC2 p35/p37/p39/p41, s22 p19 (percentages on hypotheses about the past) and aC1 p18.
- **(c) settling an open 🎯 via `fcast_verdict` ⇒ «⇐ شد/نشد»:** PASS (pwC2 p4; p43 two verdicts in one turn; p44 «بارون نه», so C31-41 is FIXED). The page also settles on its own, wrongly, without a verdict (C33-11).
- **(d) past act with a time word ⇒ «کارِ گذشته — ⟨when⟩» from `coach_state.past`, once:** PASS ×13 (aC4, s29, oC1 ×2, s22 ×2, aC3 ×5, among others). One S3: C33-2 (aC4), where the same turn also asked a date.
- **(e) «X افتاد ⟨day⟩» with a new plan from the model ⇒ no «(به‌جای …)» ask:** PASS (aC3 p42: only «سه‌شنبه ۱۷ آذر — درست است؟»; C32-19 FIXED).
- **(f) «ماهِ پیش رفتم ⟨act⟩» with an unbooked plan:** side effect seen. In 📜 the unbooked plan «شنبه می‌رم بانک» was closed as «سرانجام: انجام شد» (doneFromHer28, a page decision) with no line in the chat. The past line itself is correct (C31-27 FIXED). This is C33-17 (S3: closed without telling her).

## 8. Watch list
- C32-2 (aC2): STILL. b1 is pre-marked «پاسخ گرفته»; the model reported ans []; who wins was not tested because she checked it the next turn (ruling: model wins).
- B32·D18 pinned-goal ask (s29): asked, and not needed. The model had re-emitted pinned with 44 and the page took it.
- Staleness family C32-5/7/17: all STILL (s23, pwC1). C32-9 CHANGED ⇒ C33-19.
- A32-2 (record chosen only by its source message): same root as C33-7 (oC1). A32-8 and R32-D-4: not reached by group-C kits.
- Units/scale R32-D-3/10: money scales correct (aC1, aC3, s23). The prompt's dual reading «۴ میلیون و ۱ هزار و ۱۰۰ …» (aC3 p25) is still awkward (S3). Cross-unit number matching ⇒ C33-15 (S1).
- «۱۲ آبانه» as date: not in group-C kits this round.
- Garbled «… بود نه ۱۶» in the pinned goal: not seen. A similar garble appeared in the statement: «… ۲۵ در ۳۰هه» (C33-18).

## 9. Questions (page's closed questions: total / needed / noise)
| sid | r33 | r32 |
|---|---|---|
| s24 | 0/0/0 | 0/0/0 |
| s27 | 1/1/0 | 1/1/0 |
| s28 | 2/2/0 | 2/2/0 |
| s21 | 2/2/0 | 2/2/0 |
| s26 | 4/3/1 | 4/3/1 |
| aC4 | 2/1/1 | 2/1/1 |
| aC2 | 1/1/0 | 1/1/0 |
| pC1 | 2/2/0 | 2/2/0 |
| pC2 | 2/2/0 | 2/2/0 |
| pC3 | 2/2/0 | 2/2/0 |
| s29 | 7/4/3 | 5/4/1 |
| tC1 | 2/2/0 | 5/4/1 |
| tC1t | 3/3/0 | 4/3/1 |
| s25 | 3/3/0 | 1/1/0 |
| oC1 | 4/4/0 | 5/5/0 |
| s22 | 9/9/0 | 7/7/0 |
| aC1 | 0/0/0 | 0/0/0 |
| pwC2 | 6/6/0 | 6/6/0 |
| pwC1 | 2/1/1 | 1/0/1 |
| aC3 | 21/20/1 | 22/18/4 |
| s23 | 10/5/5 | 11/5/6 |
| **group** | **85/73/12** | **85/69/16** |
Needed questions that never came: «عید» (aC3, C31-19) and «کدام شنبه؟» (s22, C31-49). The coach also repeated a question the page was asking in the same turn 4 times (C33-13: pwC2 s71, aC3 s70/s81/s87).

## 10. §10.2 root counts (64 defect rows)
page-decided 34 · other 14 · display 9 · verify-failed 7 · model-missed 0. My own runner slips (bad `diag`, nested `prereq.learned`, a quote from an older message) were caught, either redone or shown only in the prompt, and are not counted as page defects.

## 11. C204 (c)
- Clean: s24, s27, s28, pC2.
- S3-only: s26, tC1, s22, pC3.
- Every other scenario has S2 or S1.

## 12. PARTS «نسبت به دورِ ۳۲» (full table in T/round33C/PARTS.md)
- **Better:** dates and booking without consent (C32-13, C31-25, C31-26/C32-18, C32-19, C31-48); F8 closed questions (C32-8, C32-11); stale-base «آره» (C32-12); C31-17, C31-23, C31-27, C31-40, C31-41, C32-16 (T5), C32-3. New `past` field works.
- **Worse:** prior-work book rewritten silently through a cross-unit number match (C33-15, S1); multi-item `fcast` and self-settling 🎯 (C33-10, C33-11); take-back of a correction now also fails in aC3.
- **Same:** recompute proposals (C32-5/7, C29-14, C32-17, C28-14, C29-10), focus and dossier misplacement (C31-18, C31-43, C31-45, plus new C33-12), C31-4, C31-19, C31-28, C31-32.
- Questions 85/73/12 against 85/69/16: less noise, more needed.
