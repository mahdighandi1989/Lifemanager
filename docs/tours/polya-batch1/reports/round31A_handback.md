# Round 31 · Group A — runner hand-back

Page: main 8bcbcf9c (dist at /home/user/Lifemanager/apps/learning-architecture/dist; run from file://, no ports used). Repo untouched (no edit/commit/push).
Output: round31A/<sid>/findings.md + DONE (21/21), round31A/PARTS.md («نسبت به دورِ ۳۰»), round31A/defects.md, round31A/mail_log.txt (21 e-mails), STORYBOARD_LINKS.md line «دورِ ۳۱ A».
Kit: round-28–30 kits lost ⇒ control scripts rebuilt from round27A + scenarios.json + DECISIONS_R30 + fix30 reports. Every inserted step is in `<sid>/rebuilt.log`. For tA1, routine notes came from `tools/note.py` and scratch bundles from `tools/mkpage.py`, both copied from round31B/tools; the scratch bundles were deleted after DONE.

## 1. Per-scenario RESULT
| sid | RESULT | highest | defects (p<N>, family) |
|---|---|---|---|
| s01 | FAIL | S2 | A31-1…A31-21 (F6/prior/F8/F4/surface; p22–p76); A30-5 STILL p76; A30-11 STILL p68; A30-7 CHANGED p65 |
| s02 | FAIL | **S1** | **A31-24 S1 (F8 new) p17**: a datum correction rewrote her correct sum line with the new value and ✗; A31-22, A31-23, A31-25 S3; A26-8 STILL p11; A31-12 rep |
| s03 | FAIL | S3 | A31-12 (F8) p17; A29-13 STILL p17 |
| s04 | FAIL | S2 | A31-28 S2 (F8: take-back proposals built on old price 11) p27; A30-10 CHANGED+STILL p25/p27; A30-11 STILL p26/p28; A31-26, A31-27 S3 |
| s05 | FAIL | S3 | A31-29 S3 (F4); A30-14 CHANGED p21 |
| s06 | FAIL | S2 | A30-1 STILL S2 (surface) p11; A31-30 S3 (F2); c17 NOT RUN (kit form absent in replay) |
| s07 | FAIL | S2 | A31-33 S2 (= A30-16 STILL, F8) p12; A31-32 S2 (F6: past 30 Aban ⇒ asked 1406); A31-31 S3 |
| s08 | FAIL | S3 | A31-30 rep S3 p13 |
| s09 | PASS | — | — |
| s10 | PASS | — | — |
| pA1 | FAIL | S3 | A26-9 CHANGED S3 p3; A31-34 S3 p9 |
| pA2 | FAIL | S3 | A29-22 STILL S3 |
| pA3 | PASS | — | — |
| pwA1 | FAIL | S3 | A31-35 S3 (prior) p3→p8 |
| pwA2 | PASS | — | — |
| aA1 | FAIL | S3 | A23-19 STILL (story); A31-36 S3 (F2/F15) p10 |
| aA2 | FAIL | S3 | A31-37 S3 (story) p5→p6; A26-25 NOT REACHED |
| aA3 | PASS | — | — |
| aA4 | FAIL | S3 | A30-14-shape S3 (🎯 text) |
| oA1 | FAIL | S2 | A31-39 S2 (F8 repeat) p6; A31-40 S3 (F8 C202) p7–p16; A31-41 S3 (F4) p22; A31-38 S3 p5; A31-3 rep p9 |
| tA1 | FAIL | S2 | **A31-42 S2 (F8 repeat, regression vs r27)** p8→p10; A31-40 rep p10–p13; A26-39 STILL; A30-23 STILL; A31-44; A31-45 (S3) |

Totals: 5 PASS · 9 S3-only · 6 S2 · 1 S1. Round 30 A had 1 PASS · 0 S1 · ≈14 S2.
New ids A31-1…A31-45 (44 ids; A31-43 unused): 1 S1 · 18 S2 · 25 S3 (full list in round31A/defects.md).

### «ارتقای لازم» (from the findings)
1. **Correction binding (F8, the top family):** a correction «X نیست Y» / «۱٫۶ شد، نه ۲» must bind to the quantity named in the quoted phrase, never to another occurrence of the same digit (A31-15, A31-33, A31-39, A31-42). Only that quantity's real dependents should go stale (tA1: «۱۳ دقیقه», not «۲۴، ۲۶٫۵»), and a guess not built on it must not reopen. It must never rewrite her line and then judge it (A31-24, S1).
2. Take-back «همون … درست بود» and ranges (A30-11, A31-20, A31-19, A31-28).
3. C202: park the re-check question once she has re-checked in the correcting message itself (A31-40).
4. Dates: «ماهِ پیش رفتم» must not close a future plan (A31-5), and «افتاد <future day>» must be read (C203, A31-6). A bare «آره» to a date ask must not become «تأییدِ تو ✓» on the ledger (A31-2).
5. 🎯: «الان X٪» is an update, not a forecast due today (A31-7). Two percents without «که» should give two 🎯 (A31-9).
6. Loop: close the sheet, or note it, when its step was met or made moot (A30-23). ⚠️ lines should say what came (A26-39). No raw ids in her lines (A31-44). Do not attribute «هیچ‌کدام» she never said (A31-45).

## 2. Round-30 defect table (observed this round, C201)
| id | verdict | where |
|---|---|---|
| A30-1 | STILL (S2) | s06 p11 |
| A30-2 | FIXED | s06 p9 |
| A30-3 | FIXED | s01 p24, p43 |
| A30-4 | FIXED | s01 p48–p49 |
| A30-5 | STILL | s01 p76 |
| A30-6 | FIXED | s01 p44 (the «ماهِ پیش» shape fails ⇒ A31-5) |
| A30-7 | CHANGED | s01 p65: the compound value is now read, but its dependent was not staled and another number was rewritten (A31-14/15) |
| A30-8 | FIXED | s03 p17 |
| A30-9 | FIXED | s03 p17/p19, pA1 p12, pwA2 p5/p8 |
| A30-10 | CHANGED + STILL | s04 p25, p27 |
| A30-11 | STILL | s01 p68, s04 p26/p28 |
| A30-12 | not recorded in findings (history arrows) | — |
| A30-13 | FIXED | s05 p20 |
| A30-14 | CHANGED | s05 p21 (point FIXED, data clause STILL); aA4 same shape |
| A30-15 | FIXED | s05 |
| A30-16 | STILL (= A31-33) | s07 p12 |
| A30-17 | FIXED | s07 p12 |
| A30-18 | FIXED | s08 p14 |
| A30-19 | FIXED | s09 p16 |
| A30-20 | not recorded in findings | — |
| A30-21 | FIXED | pwA1 p18 |
| A30-22 | FIXED | pwA2 p2, pwA1 p4 |
| A30-23 | STILL | tA1 p15→end (sheet #102 `open`) |
| A30-24 | FIXED | s04 p22 |
Older ids seen: A29-1 FIXED (s06, s08) · A29-2 FIXED (s02, pA2) · A29-4, A29-24 FIXED (pA3) · A29-13 STILL (s03) · A29-14/15 FIXED (s04) · A29-16, A28-23 FIXED (s05) · A29-17 FIXED (s07) · A29-18 FIXED (s08) · A29-21 FIXED, A29-22 STILL (pA2; FIXED in s09) · A29-23 FIXED (aA1) · A26-8 STILL (s02 p11) · A26-29, A26-30 FIXED (aA4) · A23-8 FIXED (s10) · A23-19 STILL (aA1) · A26-9 CHANGED (pA1) · A26-34 regressed ⇒ A31-42 (tA1) · A26-39 STILL (tA1) · B30·D3 FIXED (tA1 p15).
NOT REACHED: A26-25 (aA2), A29-19 (s08), A25-21 (s09), A26-19 (pA3), A29-27 (oA1), A25-17 (tA1), A28-30 (aA1), A23-24/A27-14 (s07).

## 3. Arms T1–T38
| arm | where | verdict |
|---|---|---|
| T1 tie | tA1 build3 | held (asks naming both, no arrival) |
| T2 piece after close | tA1 p18 | held (#103 with its own today row) |
| T3 «= N واحد» | s01 p16, s02, s08 | held |
| T4 | pwA1 p17 | held |
| T5 | pwA1, s03 p2, s09 | held |
| T6 «جمعهٔ بعد»/«باشه» | s01 p16, p18 | held |
| T7/T31 chain correction | s01 p69–p70 | held (exact proposals with 19) |
| T8 two 🎯 | s05 | held |
| T9 look-alike numbers | s01 p70, s07 p10 | held |
| T10 fractions/rounding | s02 p12–p14, s03 p17, s08 | held |
| T11 correction + question | tA1 p8 | correction recorded (not «پرسش بود»), but bound to the wrong «۲» ⇒ failed (A31-42) |
| T12 open with one step | s06 p6, pA2 p8, pwA1 p18, s02 p10 | held |
| T13 move a misfiled 📜 line | — | NOT RUN (no misfiled line arose; s08 had one problem) |
| T14 accept a proposal | s01 p71–p72, s04 p20/p27 | partly (A31-13; s04 p27 failed) |
| T15 scale ambiguity | s01 (T36 own scale) | partly; ambiguous-scale ask NOT RUN |
| T16/T26 dates | s01 p25–p27, p50 | held |
| T17 idioms | s01 p28–p36 | held |
| T18 confidence ⇒ % | s05 p23 | held |
| T19/T24 other people's work | pA2 p9, s09, s03 p20 | held |
| T20 | s03 p2 | held |
| T21 | s02 p15 | held |
| T22/T35 remainders | s06, s02 p18 | held |
| T23/T30 move with dependants | pwA1 | held |
| T25 | s02 p20, s04 | partly |
| T27 | s05 | held |
| T28 | s03 p20, s06 | held |
| T29 | s03 p20, s09 | held |
| T32 system question | s01 p75 held · s06 p11 failed (A30-1) | failed |
| T33 | s05 | held |
| T34/T37 two calls | s01 p39–p54 | held («زنگ زدم» with two calls ⇒ which?) |
| T35 remainders | s01 p61–p64, s06, s02 | held except A31-11 (judged against another sentence's calc; «۳۰» said, exact 38.04) and A31-21 («۶۰۰ میلیون کم دارم» filed as data) |
| T36 correction reader | s01 p65–p74, s04 | «۲ میلیون و ۴۰۰ نیست، ۲ میلیون و ۷۰۰» held; chain 18⇒19 held (23.18, ≈0.39, 30⇒29); C200 failed (A31-18); range failed (A31-19); take-back failed (A31-20, s04) |
| T37 past vs future | s01 | «شنبه نه، یکشنبه»+«آره» held; «ماهِ پیش رفتم بانک» failed (A31-5); «افتاد سه‌شنبه‌ی هفته‌ی بعد» failed (A31-6, C203) |
| T38 now vs forecast | s01 p55–p60, s05 | «فکر کنم الان …» no 🎯 held; «… بوده/شده» + % no 🎯 held; two % with «که» held, without «که» failed (A31-9); «الان ۸۰٪» failed (A31-7); «X نه» failed (A31-10) |

## 4. TAIL arms (C177, group A ids)
| TAIL id | verdict | p<N> |
|---|---|---|
| A30-2 | held | s06 p9 |
| A30-9 (یکی/هیچی half) | held | pA1 p12, pwA2 p5/p8 |
| A30-9 (s03 mod half) | held | s03 p17 |
| A23-8 (C183) | held | s10 end (🧭 «مقصد: حل شد ✓») |
| A23-19 | failed | aA1 |
| A26-9 (C184) | failed (CHANGED: «یا»-join fixed, «مجهول» in a proof problem STILL) | pA1 p3 |
| A26-29 | held | aA4 p6 |
| A29-19 | not reachable | s08 (one problem) |
| A30-18 | held | s08 p14 |
| A30-19 | held | s09 p16 |
| A30-21 | held | pwA1 p18 |
| A30-22 | held | pwA2 p2 |
| A25-21 | not reachable | s09 |
| A26-30 | held | aA4 «امروز» |
| A26-19 | not reachable | pA3 |
| A26-25 (C185) | not reachable | aA2 |
| A30-1 | failed | s06 p11 |
| B30·D3 (shape) | held | tA1 p15 |
| U59 (= A30-23) | failed | tA1 end |

## 5. Corpus live (C178, verbatim sentences)
| family | sentences said live | held | failed / partly | open (recorded) |
|---|---|---|---|---|
| F2 | 040–063, 072, 074, 079 (≈29; s06, s08, s03, pA1, pwA2, aA1, s10, oA1, s01, s02, pA2) | most | F2-042, F2-047, F2-051 «نسنجیده» where ✓ was expected (A31-30); F2-073 no ✓ | — |
| F6 | 001–036 (s01), 108–110 (s10), 116 (s07), 118, 119 (s03) | 001–030 mostly held; F6-008, F6-025 now held (failed in r30) | F6-021 partly (A31-16); F6-034 failed (A30-5); F6-006 held but A31-2; F6-019 held but A31-1 | F6-031, F6-036 recorded (never a wrong value or a silent booking) |
| F8 | 058–076 (s04, s02, s07, s01) | 058–066, 075, 076 | F8-067/068/069 failed, F8-070 range failed (s04); F8-071 partly (A31-24 S1); F8-072 partly (A31-25); F8-073 failed (A31-22); F8-074 failed (A31-33) | — |

## 6. N1–N7 («not done» lists)
| arm | verdict |
|---|---|
| N1 F2-034 | not reachable in A (C-group sentence); older-message summarisation: NOT RUN (not checked) |
| N2 second problem «یه … دیگه هم دارم» | held (pwA1 p18); single-calc opening ⇒ «کارِ پیشین» held (s06 p6, pA2 p8); «مثلاً …» not reached |
| N3 correction | failed: take-back (s01 p68, s04 p26/p28), range (s01 p67–p74, s04 F8-070), A30-7 CHANGED (s01 p65); plus A31-42 (tA1) |
| N4 story | A26-29 held (aA4); A23-19 failed (aA1); A29-19 not reachable (s08); F15 held (s03 p17); other ids belong to B/C/D |
| N5 forecast | two 🎯 from one clause: held with «که» (s05), failed without (s01, A31-9); the rest not in A |
| N6 dates | F6-053 failed (s01 p54, A31-6); F6-040/046 not in A |
| N7 surface | «هیچ‌کدام» take-back before close held (tA1 p15); after close not reachable; but «نه، اینم نیست» was recorded as «هیچ‌کدام» (A31-45); register guard A31-3 (s01, oA1); C26-33 and C186 not reachable; B30·D1 not in A |

## 7. Unit-only claims
| claim | group A | verdict |
|---|---|---|
| story C183 (A s10) | s10 | held: 🧭 «اکنون: مقصد — حل شد · مانده: هیچ — به مقصد رسیدی · مقصد: حل شد ✓» (`out/route_end.png`) |
| C26-40, D27-29, C28-21, D26-36, s28 prior ask | other groups | not in A |

## 8. Prior-work, arithmetic, 🎯 and date-ask, chat⇄page
- **Prior work (📒):**
  - Second problem: pwA1 held.
  - Move with dependants and one undo: pwA1 held (C124/C172).
  - Correct step fixes: pwA2 held.
  - Defects: A31-2 S2 (bare «آره» ⇒ «تأییدِ تو ✓»), A31-35 S3.
- **Arithmetic:** every number was verified exactly in each findings «حساب» section. One S1: s02 A31-24 (her correct line was rewritten, then marked ✗). No wrong work got ✓. tA1: all ten of her calculations are correct. The page checked the two written equations ✓ and left the prose lines unchecked (—). Its proposals 19.2 / 21.7 are correct arithmetic built on the wrong dependency.
- **🎯 / date ask:**
  - Held: s05 two 🎯 at once, confirm and due dates. s01: «کدام روز؟», «سه‌شنبه ۱۷ یا جمعه ۲۰ — کدام یکی؟» and «شنبه نه، یکشنبه».
  - Failed: A31-1, A31-4, A31-5, A31-6, A31-7, A31-9, A31-10, A31-32, A31-38, A31-41.
- **chat⇄page:** the page's system lines and the coach reply agree in every scenario. Exceptions:
  - tA1 p10: the page's ✓ correction listed wrong stale numbers, and the coach (me) told her not to accept them.
  - oA1 / tA1: the parked re-check question repeated.

## 9. Owner bank (A share: 1–10, 42–44, 54–56, 64–65, 82–86, 98–103)
- **Exist:** 2, 3/43, 4/10, 5, 7, 42, 44, 54, 55, 84, 85, 98, 101, 102, 103.
- **Partial:**
  - 1 (corrections: A31-24, A31-39, A31-42)
  - 6 (one browser = one user)
  - 9 (sheets announce, but A26-39 / A30-23)
  - 65, 83 (A30-23), 86, 99
- **Missing:** 64 (s04 p27), 100.
- **Rest:** not touched in A this round (8 exists in pwA1 🧭; 82 in s06).

## 10. Routing
No routing defect was recorded in any A scenario. tA1 has the full table: 19 turns, lla_coach 16, learning_architecture (referral advisor) 3, all correct. Model-side mistakes (class d) are named in each findings file:
- Two-question replies, which the guard rewrote.
- s10: an inexact retract fix, re-tested with ✏️.
- pwA1: a wrong prior quote.
- oA1: rests ["guess"].
- tA1: said:u on the parts list.

## 11. PARTS.md
round31A/PARTS.md: a five-way table across 14 parts, with «نسبت به دورِ ۳۰».
- **Better:** remainders, prior work, 📜, 🧭, the loop (B30·D3), date asks.
- **Worse:** correction binding (S1 s02, S2 tA1 regression vs r27).
- **New C202 shape:** fails.

## 12. New owner-like questions (from this round)
- «اگه به پیشنهادِ "۲۴ ⇒ ۱۹٫۲ — درست است؟" آره بگم، عددِ درستم با عددِ غلط عوض می‌شه؟ صفحه از کجا می‌فهمه کدوم "۲" رو اصلاح کردم؟»
- «برگه‌ای که نیازش برآورده شد چرا هنوز تو صفِ روتین بازه — روتین روش وقت نمی‌ذاره؟»
- «این چند تا ⚠️ که عیناً یکی‌ان، هر کدوم جوابِ کدوم یادداشت بود؟»
- «من گفتم "اینم نیست"، چرا نوشته "هیچ‌کدام"؟»

## 13. Time
- Runner session: 14:13 → 18:10 (about 4 h).
- tA1 was run twice. Run 1 (archived as round31A/tA1_run1, profile deleted) passed the sheet arms without routine notes, so it was re-run from scratch, not patched. A31-42 reproduced identically in both runs.
- All harness PIDs recorded in round31A/pids.txt are stopped; all profiles of DONE scenarios are deleted.

## Not done / open
- **Storyboard:** the group-A storyboard artifact was not republished in this session; the round-31 A line points to the given URL.
- **Not in findings:** A30-12 and A30-20 have no observed verdict.
- **NOT RUN arms:** T13, T15 ambiguous-scale ask, s06 c17.
