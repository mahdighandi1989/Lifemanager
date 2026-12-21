# Round 32 · Group A — runner hand-back (checkpoint full live tour)

Page: work branch claude/life-program-flow-diagram-q37jvr @ 7da527ce (src = 801d3e07), `build.py --check` in sync, dist built 02:33. Run from file:// (no ports). Repo untouched. Output: round32A/<sid>/ (findings.md UTF-8-checked + DONE, 21/21), round32A/PARTS.md, round32A/defects.md (56 rows), round32A/mail_log.txt (21 e-mails sent), STORYBOARD line «دورِ ۳۲ A». All harness PIDs (round32A/pids.txt) ended; profiles and scratch builds deleted.
Deviations (honest): s01's 78 coach replies were reused verbatim from round 31 (matched by her exact message) — page behaviour compared under identical model reports, but «fresh model replies» NOT RUN for s01. In pA3, pwA1, pwA2, aA1, aA2, aA3, aA4, oA1, tA1 most coach_state/gap/prior actions were the round-31 ones after review, reply text fresh; elsewhere all fresh. Storyboard not republished. One kit turn in s08 (p14) and tA1 (p7) carried my/r31 model report that contributed to the defect (class d noted).

## 1. Result
**PASS 2 / 21** (pwA2, aA3). Highest: S1 1 (s08) · S2 8 (s01, s06, s07, s09, s10, pA2, oA1, tA1) · S3-only 10 (s02, s03, s04, s05, pA1, pA3, pwA1, aA1, aA2, aA4). Round 31: 5 PASS · 9 S3 · 6 S2 · 1 S1.
Defect rows 56: S1 1 · S2 13 · S3 42. New ids A32-1…A32-18 (A32-14 unused): S1 1 · S2 6 · S3 10.

## 2. Round-31 defect table (observed)
| id | verdict | p |
|---|---|---|
| A31-24 (S1) | FIXED | s02 p18 |
| A31-42 (S2) | FIXED | tA1 p7 |
| A31-28 (S2) | FIXED | s04 p26 |
| A30-10 | accept FIXED; label STILL | s04 p27 / p25 |
| A30-11 | take-back FIXED; range CHANGED (closed ask) | s04 p26, s01 p69 / s04 p28, s01 p68 |
| A31-1, 2, 6, 8, 11, 15, 20, 21 | FIXED | s01 p35/p55/p56/p61/p66/p69 |
| A31-29, 32, 34, 36, 38, 41, 44, 45 | FIXED | s05 p18, s07 p11, pA1 p8, aA1 p10, oA1 p5/p21, tA1 |
| A30-23, A26-39 | FIXED | tA1 end / arms |
| A31-5 | CHANGED: closing FIXED, «کارِ گذشته» label REOPENED-BY-QUARANTINE | s01 p53 |
| A31-10, 18, 19, 25 | CHANGED (asks / model-handled) | s01 p61/p66/p68, s02 p19 |
| A31-33 | CHANGED+STILL (hours no longer rewritten; nonsense stale «۱۶ ⇒ ۱۸، ۱ ⇒ ۳») | s07 p12 |
| A31-40 | CHANGED (no repetition) | oA1 p7–12, tA1 p9–10 |
| A31-7, A31-9, A31-16, A30-14 | REOPENED-BY-QUARANTINE | s01 p55/p59/p39; s05 p21, aA4 p7 |
| A31-3, 4, 12, 13, 14, 17 | STILL | s01 p62/p52/p69/p71/p73/end; A31-4 also s04 p8; A31-12 also s02 p8, s03 p15 |
| A31-22, 23, 26, 27, 30, 31, 35, 37, 39 | STILL | s02 p16/p17, s04 p19/p22, s06 p9 & s08 p12, s07 p10, pwA1 p3, aA2 p5, oA1 p6 |
| A30-1 (S2), A30-5, A26-8, A26-9, A23-19, A29-13, A29-22 | STILL | s06 p11, s01 p76, s02 p11, pA1 p3, aA1 p1, s03 p17, pA2 p9 |
| A31-34 nested shape | STILL (coach-facing TQ) | pA3 p10 |

## 3. New regressions (worse than r31, no report names them)
| id | sev | where | what |
|---|---|---|---|
| A32-18 | S2 | s01 p73→end | after «همون ۱۸ میلیون درست بود» the statement stays «… ۱۹ میلیون …» (r31 reverted it); identical model reports |
| A32-8 | S2 | s07 p10 | 17⇒16 marks the measured «۱۱» as computed from 17 «(۱۱ ⇒ ۱۰)» — absent in r31 |
| A32-17 | S3 | s01 p56 | unprompted ask to move bank/notary plan «۱۲ آذر (به‌جای ۱۷ آذر)» after the «افتاد» ask (dates D12?) |
| A32-16 (possible) | S2 | tA1 p7/📜 | refuted guess «دبی ۲ لیتر» rewritten to «… ۱٫۶ لیتره — سرانجام: رد شد»; model retract on a tested guess contributes |
| (A32-9) | S2 | s10 c224 | 🧭 keeps stale «مقصد: هیچ چیدمانی نیست» after the table correction — path not reached in r31 (model fixed), not a code regression |

## 4. F8 arms
| arm | where | verdict |
|---|---|---|
| genuine correction, new wording | s09 p18, s03 p21, pA2 c102 | no longer refused ⇒ closed ask «اصلاحِ … به …؟» — noise when meaning was clear (A32-3); pA1 c155 ask needed (ambiguous) |
| across units | s02 p16 (۲۸۰۰ ⇒ ۲ میلیون و ۸۰۰ هزار) held · s05 p27 (ساعت ⇒ دقیقه) datum unstored ⇒ honest «چیزی ثبت نشده بود» + noise date ask (A32-7) |
| second correction of same datum | s09 p20 **failed** (A32-2 S2: only «داده» updated, statement/form 400) · s04 4⇒5⇒4⇒5⇒6⇒5 held (values exact) |
| take-back of a CHECKED answer | s08 p14 **failed S1** (A32-5: «۹+۴=۱۳» rewritten «۹+۴ = ۱۴» ✗) · s02 c233 (unchecked answer) honest |
| two numbers, not a correction | s09 hypothetical, s06 plan («از ۶ به ۸»)، s05 comparison, s10 plan with «چهارنفره» — all held (no data change, no correction ask) |
| answer to closed ask: yes | s09 c219 held (echo «به گفتهٔ خودت: «آره»») |
| no | pA1 c157 held (echo) · s01 p68 held |
| third value | s03 c341 held (stored 49, no echo; dependent ✗ not re-checked A32-6) |
| ignored | pA2 c103 **failed** (A32-10 S2: read as «نه» via look-alike «۲۰۰», correction lost) |

## 5. Questions to her (page's own closed questions)
| sid | total/needed/noise | noise p |
|---|---|---|
| s01 | 32/30/2 | p56 (A32-17), p72 (A31-13) |
| s02 | 3/2/1 | p8 «از ۱.۶ حساب شده بود؟» |
| s03 | 4/3/1 | p21 |
| s04 | 2/2/0 | — |
| s05 | 9/8/1 | p27 |
| s06 | 1/1/0 | — |
| s07 | 4/3/1 | p7 «شاید بر ۹ بنا بود» |
| s08 | 1/1/0 | — |
| s09 | 3/2/1 | p18 |
| s10 | 4/4/0 | — |
| pA1 | 1/1/0 | — |
| pA2 | 2/1/1 | p10 |
| pA3 | 1/1/0 | — |
| pwA1 | 2/2/0 | — |
| pwA2 | 0/0/0 | — |
| aA1 | 0/0/0 | — |
| aA2 | 1/1/0 | — |
| aA3 | 1/1/0 | — |
| aA4 | 1/1/0 | — |
| oA1 | 7/6/1 | end (A32-15) |
| tA1 | 2/2/0 | — |
| **group A** | **81/72/9** | |

## 6. §10.2 root counts (56 defect rows)
page-decided 28 · other 13 · display 9 · verify-failed 4 · model-missed 2.

## 7. S3-only / clean scenarios (for the independent zero-defect judge)
Clean (PASS): pwA2, aA3. S3-only: s02, s03, s04, s05, pA1, pA3, pwA1, aA1, aA2, aA4 — each findings.md has a turn-by-turn table with verbatim quotes.

## 8. T35–T38 / TAIL / N1–N7 — rows that changed vs r31
- T36: take-back «همون … درست بود» now held (s04 p26, s01 p69); range ⇒ closed ask (s01 p68) / stored without dependents (s04 p28); A31-24 shape held (s02).
- T37: «ماهِ پیش رفتم بانک» no longer closes the plan (label still missing — quarantine); «افتاد سه‌شنبه‌ی هفته‌ی بعد» now asks (s01 p55).
- T38: «الان ۸۰٪» and two % without «که» — REOPENED-BY-QUARANTINE (s01); «X نه» now asks «کدام پیش‌بینی؟».
- TAIL: A30-23 now held (tA1); A26-39 held; A30-1, A23-19, A26-9 still failed.
- N3: take-back held, range ask, A31-42 held. N7: «هیچ‌کدام» attribution held (tA1 p13); A31-3 still (s01).

## 9. PARTS.md «نسبت به دورِ ۳۱»
Better: correction binding of the old ids (S1 s02, S2 tA1/s04), take-back, date asks, 🎯 false «نتیجه معلوم شد», prerequisite return, sheet loop. Worse: new F8 shapes (second correction, take-back of a checked answer S1, ignored closed ask, stale statement after take-back, wrong dependents in s07); quarantine reopened A31-7/A31-9/A31-16/A30-14. Main checkpoint answer: **regressions vs r31 exist (A32-18 S2, A32-8 S2, A32-17 S3; A32-16 possible) ⇒ not regression-free.**
