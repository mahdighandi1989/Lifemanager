# دورِ ۳۱ · گروهِ C — گزارشِ بازگشت (round31C)

All 21 group-C scenarios ran on main 8bcbcf9c (dist already built; nothing in the repo was edited, committed or pushed). Every run has `round31C/<sid>/findings.md` (UTF-8 checked), `DONE`, `mail.sent` (one e-mail per scenario to the owner's own address, subject «🧭 پولیا · دورِ ۳۱ · <sid> · … · ✅/⚠️», Persian RTL HTML with the group-C storyboard link). Browser profiles deleted after each scenario (ai/ kept); scratch page copies deleted; no recorded PID is alive. Outputs: `round31C/PARTS.md`, `round31C/defects.md` (C31-1 … C31-49; C31-20 unused), «دورِ ۳۱ C» line in `STORYBOARD_LINKS.md`. The round-28–30 kits were lost: control scripts were rebuilt from round27C + scenarios.json + DECISIONS_R30 + fix30 reports; every rebuilt segment is marked «rebuilt» in its findings (s29's sketch.png was redrawn: same three lines + circle).

## Per scenario
| sid | RESULT | defects (p, sev, family) | ارتقای لازم |
|---|---|---|---|
| s21 | PARTIAL | C31-2 📜 S3 new | 📜 statement line keeps every symbol |
| s22 | FAIL | C31-47 p23/p25 S2 F6 · C31-48 today/📜 S2 F6 · C31-49 p8 S3 F6 · C22-5 STILL | weekday fix on an open date ask; unanswered asks keep their date |
| s23 | FAIL | C25-8, C25-15, C29-13, C29-14, C30-2, C30-4 STILL (S2 F8) · C31-28 p8 S3 new · C31-29 p17 S3 F8 | proposals from every current datum; «چند روز» rhythm |
| s24 | PARTIAL | C31-1 p2 S2 F11 | focus by the sentence's own problem |
| s25 | FAIL | C31-44 p13/p18 S2 F1 · C31-45 p19/p23 S2 F11 (C26-1) · C31-46 p12 S2 new | ✗ when no reading fits; C99 for «ثبته؟ کجا؟»; mind events only from solving |
| s26 | PARTIAL | C22-11 STILL (TAIL failed) S3 | — |
| s27 | PASS | — (C26-39 FIXED) | — |
| s28 | PARTIAL | C31-3 📜 S3 new | conclusion ≠ datum |
| s29 | FAIL | C31-43 📜 S2 F11 · C31-42 📜 S3 F17 · C31-28 repeat · C28-4, C29-18 STILL S3 | focus; a√b; «همون X» rechecks X only |
| aC1 | FAIL | C31-17 p8 S3 F8 · C31-18 p12–p38 S2 F11 · C28-21 STILL | later-day lines under their own problem |
| aC2 | FAIL | C31-4 p3–p5 S2 F11 · C31-5 p8–p10 S2 F11 | chat-proved problem closes; invented problem gets its work |
| aC3 | FAIL | C31-19 p14 S3 F6 · C31-21 p45 S3 F8 · C31-22 p51 S2 F8 · C31-23 p53 S2 F8 · C31-24 p56 S3 F6 · C31-25 p31 S2 F6 · C31-26 p38 S2 F6 · C31-27 p41 S3 F6 | C198/C199/C200; one day answers one act |
| aC4 | FAIL | C31-6 p2 S3 new · C31-7 p9 S2 F6 · C26-30 STILL | past act ≠ date ask |
| oC1 | PARTIAL | C31-13 p2 S3 · C31-14 p23 S3 F13 · C31-15 p23 S3 · C31-16 p28 S3 | 📜 keeps list lines |
| pC1 | FAIL | C26-33 STILL S2 · C31-8 📜 S3 F17 | prior ledger to the live 📜 |
| pC2 | PARTIAL | C31-9 p4 S3 | stuck report ≠ diagnostic answer |
| pC3 | FAIL | C28-7, C28-22 STILL · C31-10 s36 S3 | look-back option quoting |
| pwC1 | FAIL | C31-30 day2/p5–p7 S2 loop · C31-31 p26/p34 S3 F8 · C31-32 p45 S2 F8 · C31-33 p42 S3 new · C31-34 📜 S3 F17 · C28-14, C29-10, C29-12, C30-9, C30-15, C30-16 STILL | dependency from every rewritten step; «which 5» by datum key; C160, C200; C20 for every sheet |
| pwC2 | FAIL | C31-35 p4 S3 · C31-36 p24 S2 F8 · C31-37 p6 S3 · C31-38 p32 S2 F4 · C31-39 p37 S2 F4 · C31-40 p41 S2 F4 · C31-41 p44 S3 F4 · C30-20, C25-15, C27-19, C28-5 STILL | one 🎯 per percent with its weekday; «پس شد»/«X نه» answer the ask |
| tC1 | FAIL | **C31-11 day4/p16 S1 loop** · C31-12 p18–p19 S2 loop | unrelated tool never «arrived» |
| tC1t | FAIL | C31-11 repeat · C27-28 STILL | — |

Totals: 1 PASS · 6 PARTIAL · 14 FAIL. One S1 (C31-11).

## Round-30 defects (observed this round, C201)
| id | verdict | where |
|---|---|---|
| C30-1 | FIXED | s21/s24 📜 (TAIL held) |
| C30-2, C30-4 | STILL | s23 p19, p21 |
| C30-5 | FIXED | s23 p24 |
| C30-7 (S1) | FIXED | aC1 p23, p28 |
| C30-9 | STILL (CHANGED: truck sum now proposed; tank record text-only, history «۵۰۰: ⇐ ۲۰۰:») | pwC1 p39–p42 |
| C30-10 | FIXED | aC3 p37 |
| C30-13 | FIXED | aC3 p46–p47 |
| C30-14 | CHANGED ⇒ C31-26 | aC3 p38 |
| C30-15 | STILL | pwC1 p36 |
| C30-16 | STILL | pwC1 p43 (and aC3 p45 shape, C31-21) |
| C30-20 | STILL | pwC2 p37 |
| C30-6 | STILL in another form (C31-33 history arrow scramble) | pwC1 📜 |
| C30-11 | held (brother's tank stayed its own chat record, not merged into the ledger) | pwC1 p38–p40 |
| C30-17, C30-18, C30-19, C30-8, C30-3, C30-12 | NOT REACHED (shape did not occur) | — |

Older ids observed: FIXED C26-1 (s21), C26-14 (s25, s29), C26-18, C26-23/24, C26-31, C26-32, C26-39, C26-40, C27-3, C27-5, C27-6, C27-11, C27-13, C27-18, C27-20, C27-22, C27-24, C27-25, C27-26, C28-8, C28-21 (pC3, tC1), C29-1..4, C29-6, C29-16, C29-21, C30-1; STILL C22-5, C22-11, C25-8, C25-15, C26-1 (s25), C26-30, C26-33, C27-19, C27-28, C28-4, C28-5, C28-7, C28-14, C28-21 (aC1), C28-22, C29-10, C29-12, C29-13, C29-14, C29-18; NOT REACHED C29-11, C29-15, C28-3, C28-19.

## Arms T1–T38
| arm | scenario/turn | result |
|---|---|---|
| T1 tie ⇒ ask both | tC1t day6 / p17 | not reachable (C31-11) / FAIL (C27-28) |
| T2 piece after close | pC2 p14–p15 | PASS |
| T3 a×b, perimeter, «؟ گرد» | pwC1 p24–p25 | PASS |
| T4 third report merged | pwC1 p23 | PASS |
| T5 objection withdrawn | pwC1 p22 | PASS |
| T6 «جمعهٔ بعد»/«باشه» | pwC2 p20–p23; oC1 | PASS |
| T7 small correction | oC1 | PASS |
| T8 two open 🎯 | pwC2 p29–p31 | PASS |
| T9 coincidental number | s29 p11; s23 | PASS |
| T10 division three ways | s25 p20 | PASS |
| T11 correction + question | pwC1 p26 | PASS (no «۱۵ ⇒ ۱۷») |
| T12 opening with a step / not mid-chat | pC1, pC2, s28 / aC1 | PASS |
| T13 📜 move + undo | s24 | PASS |
| T14 accept / wrong / negation | pwC1 p33–p34 / p32; oC1 | PASS |
| T15 roots, scale | s29 p13 ✓✗, p12 a√b FAIL; aC3 PASS; s25 p18 «۲/۵» FAIL | PARTIAL |
| T16 two asks + yes, ✏️ booked day | aC3 p17–p22 | PASS |
| T17 سرِ برج/آخرِ سال/عید | aC3 p14, p56 | PARTIAL (C31-19, C31-24) |
| T18 confidence phrasings | pwC2 p33–p42 | PASS except two percents (C30-20) |
| T19 other's work + accept | aC1 p12–p13 | PASS |
| T20 conditional / empty ask | aC1 p19–p20 | PASS |
| T21 «N میلیون و M» | aC3 p25–p27; pwC1 p41 | PASS |
| T22 remainders | aC1 p23–p26 | PASS |
| T23 move with dependants + undo | s23 | PASS (C29-16 FIXED) |
| T24 attribution | aC1 p12–p17; s25 p21 | PASS |
| T25 two corrections / stale-base accept | pwC1 p35–p37 | FAIL / not reached |
| T26 dates (✏️ past day, «زنگ زدم», «ماهِ دیگه», «حدودِ ۱۵ دی») | aC3 PASS; s22 p26 ✏️ past day PARTIAL | PARTIAL |
| T27 forecast weekday / «حدودِ N» / «۶۰» | pwC2 p37 FAIL / p31–p32 FAIL / p35 PASS | PARTIAL |
| T28 📜 clause by clause | aC1 | PASS |
| T29 attribution unit reader | aC1 p18 | PASS |
| T30 move | s23 | PASS |
| T31 chained corrections | pwC1 p31–p36 | FAIL (C29-10, C29-12, C28-14) |
| T32 «قاعده‌اش کجاست؟» | oC1 p23 | PARTIAL (C31-14) |
| T33 forecast vs data percent | pwC2 p38 PASS; p41 «شاید ۴۰٪» FAIL; p37 two 🎯 FAIL | PARTIAL |
| T34 dates one judge | aC3 p20–p34 | PASS except C31-25 |
| T35 remainders | aC1 p22–p38 | PASS (verdicts); 📜 placement C31-18 |
| T36 correction reader | aC3 p45–p55 (all FAIL: C31-21..23, C199, C200); pwC1 p42 PARTIAL, p43 FAIL, p45 FAIL | FAIL |
| T37 past vs future acts | aC3 p39–p42 | PASS except «ماهِ پیش رفتم بانک» 📜 (C31-27) |
| T38 now vs forecast | pwC2 p37–p44 | PARTIAL: update/«الان»/«بوده» PASS; two percents, «X نه» FAIL |

## TAIL (C177)
| tail id | result | where |
|---|---|---|
| C22-11 | failed | s26 |
| C26-1 | held s21 / failed s25 | s25 p19 |
| C26-18 | held | pC1, tC1, tC1t |
| C26-23/24 | held | aC2 |
| C26-30 | failed | aC4 |
| C26-33 | failed | pC1 |
| C26-39 | held | s27 |
| C26-40 | held | s28 |
| C27-3 | held | s28 |
| C28-21 | held pC3/tC1; failed aC1 | aC1 sys line |
| C30-1 | held | s24/s21 |

## Corpus live (C178; verbatim sentences)
| family | count | held | failed | where |
|---|---|---|---|---|
| F2 | 10 (F2-013…021, F2-022) | 10 | 0 | aC1, s29 p15 |
| F6 | 14 (F6-093…105, F6-131) | 10 | 4 (F6-094, F6-101, F6-102, F6-131) | aC3, s22 p23/p25 |
| F8 | 22 (F8-001…012, F8-013…020, F8-082, F8-083) | 9 (F8-013, 014, 082 + s23 F8-005, 006, 007, 009, 011, 012) | 13 (incl. F8-015, 016, 017, 018, 020, 083; F8-019 half) | s23, pwC1 |
Details per sentence: s23/findings.md (F8-001…012), pwC1/findings.md «پیکرهٔ زنده», aC1 and aC3 findings.

## N1–N7 (fixers' «not done» as arms)
| N | item | result |
|---|---|---|
| N1 | long arithmetic blocks keep every fact | held (pwC1 p16, p24; s25 p21) |
| N2 | second problem split (C30-11 record half); «مثلاً …» never a ledger | held (pwC1 brother's tank; s29 «مثلاً ۱×۱۹» judged as the one example) |
| N3 | take-back (C30-16) / ranges / pwC1 chat-only sums / s23 chain / C30-15 | failed / not reachable (s25) + failed (aC3 C199) / half (truck sum proposed, tank not) / failed / failed |
| N4 | C22-11, C26-30, F11 ids, C30-8 | failed, failed, failed (C31-1, 4, 5, 18, 43, 45), not reachable |
| N5 | «درمیاد» future verb; two 🎯 from one clause; C28-19 | held (pwC2 p29); failed (pwC2 p37); not reachable |
| N6 | F6-053 (C203); deadline link by date; F6-040/046 🎯 confirm | held (aC3 p42); failed (s22 C31-48); held (pwC2 p33, p35) |
| N7 | C26-33; C186 concept answer; «هیچ‌کدام» take-back | failed (pC1); failed (pC2 C31-9); not reachable |

## Unit-only claims (round-30 fixers)
| claim | result |
|---|---|
| C26-40 (story, s28) | held |
| C28-21 (surface, tC1) | held in tC1 and pC3; failed in aC1 (sys line ««…»») |
| prior s28 «# کارِ پیشینِ تو» ask | held (T12 fires) |
| C183 (A), D27-29 (B), D26-36 (D) | not in group C |

## 📜 line-match, prior work, arithmetic, 🎯, date asks, chat⇄page
- 📜: every scenario has a «📜 تطبیق» table. Missing/wrong lines: C31-2, C31-3, C31-8, C31-16, C31-18, C31-27, C31-33, C31-34, C31-42, C31-43, C27-19, C30-9 (tank ✓ kept after 12 ⇒ 9).
- Prior work: pwC1 (4 ⇒ 6 ⇒ 8 steps; objection and withdrawal), pwC2 (4 steps), s29, pC1, s28 — verdicts and resume correct; the ledger never learns from later corrections (C28-14) and does not reach the live 📜 in pC1 (C31-8).
- Arithmetic: verified exactly in every scenario (tables in findings). No correct work ✗ and no wrong work ✓ this round. Silent wrong work: «۲/۵» twice (s25, C31-44); a√b unjudged (s29).
- 🎯: pwC2 table (6 forecasts, 3 judged, Brier 0.28 = (0.64+0.16+0.04)/3 ✓); missing 🎯: «بالای ۱۸» (C30-20), «شاید ۴۰٪» (C31-40).
- Date asks: aC3, aC4, s22, pwC2 tables; wrong: C31-7, C31-19, C31-24, C31-25, C31-26, C31-39, C31-47, C31-48, C31-49.
- Chat⇄page: replies matched the page's own result blocks; the post-check over-read true sentences (C31-6, C31-35) and the register guard fired without «شما» (C31-15, s22 p27); view questions got fill instructions (C31-37: pwC2 p6, s22 p15).

## Owner bank (C)
| # | result |
|---|---|
| 21 | tC1 half; pwC1 «نیست» ⇒ sheet #102 |
| 22 | tC1 broken (C31-11); pwC1 rule exists, failed in practice (C31-30) |
| 23 | exists (oC1, pwC2) |
| 24 | oC1 exists; pwC1 partial (C28-14) |
| 25 | partial (aC2 C31-5; s25 C31-45) |
| 26 | exists (child sees no adult puzzle) |
| 27 | oC1 exists; pwC1 partial (no page warning) |
| 28 | partial (oC1 + sheet; pwC1 sources only) |
| 29 | «نیست» + sheet (aC3, pwC2) |
| 30 | partial (pwC2: one record now; no merge rule) |
| 31 | exists (pwC1) |
| 48 | exists (s28) |
| 49 | exists (oC1, pwC2) |
| 50 | exists (s29); partial (s23) |
| 60 | no (s25) |
| 61 | exists (aC1, s25) |
| 68 | no (pwC2: the «>18» 🎯 was never made) |
| 69 | partial (s22: no year jump, no past-day ask) |
| 92 | no (s23, pwC1) |
| 93 | half (s23), no (pwC1), exists (s29) |
| 94, 95 | exist (aC3) |
| 96 | no (pwC2) |
| 97 | exists (aC1) |
| 111 | exists (aC1) |
| 112 | no (s23) |
| 113 | no (pwC1; aC3 C31-21) |
| 114 | no (pwC1 p36) |
| 115 | exists (pwC2) |
| 116 | no (pwC2) |
| 117 | half (oC1 C31-16) |

## Routing
Every turn of all 21 scenarios went to the right role (lla_coach; lla_assistant for views and ✏️; the referral consultant before every sheet). No misroute.

## PARTS.md «نسبت به دورِ ۳۰» (summary; full table in round31C/PARTS.md)
Arithmetic better (C27-22, C27-25, C30-7 fixed; «۲/۵» and a√b holes). Prior ledger same/better. Correction engine same: still the largest S2 source (C28-14, C29-10, C30-9, C30-15, C30-16, C200, C198, C199). Dates same (two round-30 fixes held, new failures). 🎯 better on phrasings, same on two percents. Focus/one-record same (F11 ×6). Sheet loop worse (S1 C31-11, C31-30). Practice rhythm worse than round 27 (C31-28). Mind card: new defect (C31-46). Routing PASS.

## New owner-like questions
- «وقتی جمله‌م رو با "پس شد" تموم کردم، چرا گفت پرسش بی‌جواب موند؟»
- «مهلتِ گزارشم رو اصلاح کردم؛ چرا هنوز پنجشنبه رو ازم می‌پرسه؟»
- «یه پشیمونیِ روزمره گفتم؛ چرا کارنامهٔ ذهنم "فهم −" خورد؟»
- «پرسیدم الگوم ثبته یا نه — چرا خودِ سؤالم مسئله شد؟»
- «گفتم شاید ۴۰٪ همکارم زنگ بزنه؛ چرا پیش‌بینی نشد؟»
- «اصلاحِ ۲٪ رو زدم؛ چرا شمارهٔ فهرستم عوض شد نه درصد؟»

## My modelling errors (class d)
Gap confidence 0.7 (pwC1 p5); literal «\n» in two replies (qa tool); attach with empty k (s29 p3); «تو» for an elderly user (s25 p1); invalid view «lprobs» (s25 p19); earlier rounds' items listed in each findings.

## Time
Round 31 C ran across this session and the one before compaction (21 scenarios, 432 model turns in total, counted from the ai/p*.json prompts).
