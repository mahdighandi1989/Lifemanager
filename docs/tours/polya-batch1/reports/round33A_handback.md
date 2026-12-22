# Round 33 · Group A — runner hand-back (checkpoint full live tour after corr32/ask32/dates32)

Page: work branch `claude/life-program-flow-diagram-q37jvr` @ 0c99526e (077569a4 + STATE.md only; page source identical), `build.py --check` «in sync», dist built 10:57 (not rebuilt). Run from file:// (no ports used). Repo untouched. Output: `round33A/<sid>/` (findings.md UTF-8-checked + DONE, 21/21), `round33A/PARTS.md`, `round33A/defects.md` (53 rows), `round33A/mail_log.txt` (21 e-mails «🧭 پولیا · دورِ ۳۳ · …» sent to <owner-email>). All harness PIDs (round33A/pids.txt) ended; profiles and scratch builds deleted. STORYBOARD_LINKS.md not edited (RUNNER33: write only under round33A/ + this file).
Deviations: tA1 tie-arm note order differs from r32 (page asked the tie from build3 + lag note, no separate tie note); s01/s10 skipped the kit's mid-file `{"exit":true}` (r32 harness-restart points); several coach-side class-d slips (duplicate question with the page, over-help, wrong `what`/`rests`/ids) are named in the findings and never counted as page defects.

## 1. Result
**PASS 4 / 21** (pA3, pwA2, aA3, aA4). Highest: **S1 1** (s09) · **S2 9** (s01, s02, s04, s06, s07, s08, s10, pwA1, oA1) · **S3-only 7** (s03, s05, pA1, pA2, aA1, aA2, tA1). Round 32: 2 PASS · 10 S3 · 8 S2 · 1 S1.
Defect rows 53: S1 1 · S2 13 · S3 39. New ids A33-1…A33-27 (A33-19, A33-21, A33-25 unused).

## 2. Fresh replies (LIVE MEANS LIVE)
| sid | fresh/total | sid | fresh/total | sid | fresh/total |
|---|---|---|---|---|---|
| s01 | 79/79 | s08 | 15/15 | pwA1 | 18/18 |
| s02 | 23/23 | s09 | 33/33 | pwA2 | 8/8 |
| s03 | 24/24 | s10 | 16/16 | aA1 | 10/10 |
| s04 | 27/27 | pA1 | 13/13 | aA2 | 14/14 |
| s05 | 28/28 | pA2 | 15/15 | aA3 | 9/9 |
| s06 | 13/13 | pA3 | 13/13 | aA4 | 10/10 |
| s07 | 12/12 | tA1 | 19/19 (incl. 3 consult replies) | oA1 | 31/31 |
| **group A** | **430/430, 0 reused** (checked by `round33A/tools/fresh.py` against r31+r32 replies; reply-copy tools removed, `keep/` disabled) | | | | |

## 3. Round-32 defect table (observed)
| id | verdict | p |
|---|---|---|
| A32-5 (S1) | FIXED | s08 p14 (her line kept) |
| A32-18 | FIXED | s01 p73 |
| A32-17 | FIXED | s01 p54 |
| A32-15 | FIXED | oA1 p29 (Today) |
| A32-3 | FIXED (value fix) / STILL (phrase fix) | s03 p22, pA2 p11 / s09 p19 |
| A32-16 | FIXED (model gave guess_res) | tA1 p8 |
| A32-8 | CHANGED (claim ⇒ ask) | s07 p10/p12 |
| A32-9 | CHANGED (destination fixed; stale guess «درست بود») | s10 c224 |
| A32-11 | CHANGED ⇒ A33-22 S2 (what=said) | pwA1 p10 |
| A32-6 | CHANGED (line now stale-marked) | s03 p22–p23 |
| A32-1, A32-2, A32-7, A32-12 | STILL | s09 p20/p21, s05 p27, aA2 p6 |
| A32-4 | STILL (s02 p8); FIXED rep (s07 p7) | |
| A32-10, A32-13 | NOT REACHED (no ask to ignore; not probed) | pA2, oA1 |
| A31-7, A31-9, A31-5 label, A31-16, A30-14 (×2), A30-5, A31-12 (s02), A26-8, A31-4 (s04) | FIXED | s01 p55/p58/p53/p39, s05 p21, aA4 p8, s01 p76, s02 p8/p11, s04 p8 |
| A31-3, A31-12 (s01,s03), A31-14, A31-17, A31-22, A31-23, A31-26, A31-27, A31-30, A31-31, A31-33, A31-35, A31-39, A31-4 (s01), A30-1, A30-10 label, A30-11 range, A29-22, A26-9, A23-19 | STILL | see defects.md |
| A31-13, A31-34 nested, A31-37 | NOT REACHED | s01 p71, pA3, aA2 |

## 4. New regressions (worse than r32, no report names them)
| id | sev | where | what |
|---|---|---|---|
| A33-16 | S2 | s04 p24–p25 | stale-operand proposal «۲٫۷۵ میلیارد ⇒ ۳ میلیارد» (12÷4) while heirs are 6, then 5 (right: 2, 2.4); one line gets two contradictory proposals; r32 gave ⇒2/⇒2.4 (caveat: my coach_state also reported «همون ۲٫۲/۲٫۷۵ درسته» as results) |
| (A33-2) | S1 | s09 p16→c231 | not a regression (BigInt in `arithRe` since r25/26) but first observed: after a ✗ contest every save throws; reload lost 9 turns, her 🎯 and two corrections — needs a fixer before main |

## 5. F8 arms
| arm | where | verdict |
|---|---|---|
| genuine correction, new wording | s03 p22 «بی‌حواس نوشتم», pA2 p11 «سرانگشتی گفتم», s09 p19 «سرسری گفته بودم» | held w/o ask (value fix); s09 ask + garble with phrase fix (A32-3, A33-1) |
| across units | s02 p8 (m⇒cm) held; s02 p16 toman (what=fact) honest no-op; s05 p27 h⇒min honest no-op + noise date ask (A32-7) | partly |
| second correction of same datum | s03 p23, s04 (۴⇒۵⇒۴⇒۵⇒۶⇒۵; ۱۱⇒۱۲⇒range), s01 p70 held · s09 p21 **failed** (A32-2) | mixed |
| take-back of a CHECKED answer | s08 p14: her line kept (A32-5 FIXED) but other problem un-solved (A33-9) + statement rewritten (A33-11); p15 take-back of take-back incomplete (A33-12) · s02 p20/p22 (unchecked) A33-6/A33-8 | failed (S2) |
| two numbers, not a correction | s09 p18, s04 p15, s05 p28, s06 p13 | held |
| closed ask — yes | s09 p20 | held (garble A33-1) |
| — no | pA1 p13, s01 p68 | held (echo) |
| — third value | **NOT RUN**: no closed ask arose where a third value fits (s03 p23 now a direct 2nd correction) | — |
| — ignored | **NOT RUN**: pA2 no longer asks (A32-10 shape gone) | — |

## 6. NEW-FIELD arms (a)–(f)
| arm | where | verdict |
|---|---|---|
| (a) forecast with % ⇒ 🎯 from coach_state.fcast, verbatim + % | s05 p15/p21, s09 p23, aA3 p7, aA4 p8, oA1 p14/p21, s01 p19/p55/p58/p59 | **held** (two outcomes ⇒ two 🎯; reason/condition/«الان»/discount never in text) |
| (b) question/hypothetical/present with % ⇒ nothing | s09 p22, s04 p15, s05 p3/p20, s01 p56/p57 | **held** |
| (c) settle open 🎯 via fcast_verdict id ⇒ «⇐ شد/نشد» | s05 p17/p18/p26, aA3 p8, aA4 p9, oA1 p15/p22 | **held** (s05 p26 extra «بی‌جواب ماند» line A33-18); s09 NOT REACHED (🎯 lost by A33-2) |
| (d) past act + time word ⇒ «📜 کارِ گذشته — ⟨when⟩», once | s09 p23, s04 p9 (×2), s01 p39/p44/p53 | **held**, no duplicate, no ask |
| (e) «X افتاد ⟨day⟩» with model plan ⇒ no «(به‌جای …)» | s02 p22, s01 p54 | **held**; old booking stays in «امروز» (A33-7, A33-26) |
| (f) «ماهِ پیش رفتم ⟨act⟩» with UNBOOKED plan of same act | s01 p53 (bank plan was *booked*) | **NOT REACHED** in the unbooked shape; booked plan was not closed (doneFromHer28 not observed) |

## 7. Watch list
| item | p | observed |
|---|---|---|
| C32-2 «ثابت کردم» read as a check | s03 p24, aA2 p1, s03 p2 | model reported no check ⇒ page recorded none; model won (correctly) |
| B32·D18 pinned-goal ask | oA1 p6–p7 | NOT REACHED (pinned held no changed number) |
| staleness family (C32-5/7/17, A32-8, R32-D-4) | s04 p24–p25, s02 p20, s08 p14, s03 p22, s07 p12, oA1 p6, pA2 p13 | A32-8 CHANGED (ask); new shapes A33-6/10/15/16/17/20; A31-33/A31-39 STILL |
| A32-2 | s09 p21, p26 | STILL |
| units & scale (R32-D-3/10 shapes) | s09 p28–p29, s02 p16, s05 p27 | bare «۲۰» read as «۲۰ هزار» (coach-facing, A33-5); unit corrections honest no-ops |
| «۱۲ آبانه» as a date | — | NOT REACHED (no such sentence in group A) |
| garbled «… بود نه ۱۶» in pinned goal | — | NOT REACHED; similar statement garble A33-1 (s09 p20) |

## 8. Questions (page's own closed questions)
| sid | total/needed/noise | noise p |
|---|---|---|
| s01 | 29/28/1 | p28 |
| s02 | 4/3/1 | p8 ① |
| s03 | 4/3/1 | p22 |
| s04 | 4/4/0 | — |
| s05 | 10/9/1 | p27 |
| s06 | 1/1/0 | — |
| s07 | 4/3/1 | p12 |
| s08 | 2/0/2 | p14 ×2 |
| s09 | 5/3/2 | p19, p25 |
| s10 | 5/5/0 | — |
| pA1 | 1/1/0 | — |
| pA2, pA3, pwA1, pwA2, aA1, aA2 | 0/0/0 each | — |
| aA3, aA4, tA1 | 1/1/0 each | — |
| oA1 | 6/5/1 | p6 (copy «۵۴») |
| **group A** | **78/68/10** | **vs round 32: 81/72/9** (−3 total; noise +1 from new take-back/staleness shapes) |

## 9. §10.2 root counts (53 rows)
page-decided 27 · other 14 · display 8 · verify-failed 2 · model-missed 2.

## 10. S3-only / clean scenarios (for the independent zero-defect judge, C204 c)
Clean: pA3, pwA2, aA3, aA4. S3-only: s03, s05, pA1, pA2, aA1, aA2, tA1. Each findings.md has a turn table with verbatim quotes of her line and the page line.

## 11. PARTS.md «نسبت به دورِ ۳۲» (summary)
Better: A32-5 S1 gone; fcast/past fields work in every live use (A31-7/9/5/16, A30-14 fixed); closed correction asks gone when the fix is a value; date shapes A32-15/17, A30-5 fixed; A32-18 fixed. Worse: A33-16 (staleness proposal regression, S2). Newly seen: A33-2 S1 (save failure after an arithmetic contest — data loss on reload). Checkpoint answer: **not regression-free; main should wait for A33-2 and A33-16.**
