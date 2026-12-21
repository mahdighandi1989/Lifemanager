# Round 32 · Group D · hand-back (checkpoint live tour)

Page: work branch claude/life-program-flow-diagram-q37jvr @7da527ce (src = 801d3e07); `build.py --check` in sync; dist newer than all src. Repo untouched. Output: T/round32D/ (36 × findings.md + DONE, PARTS.md, defects.md, notes.md, STATE.md).
Method (honest): steps = round-31 kit (specs) «from r31 kit» + new F8 turns/pauses «new» (tools/mkf8.py). Model replies: the round-31 reply was reused only when the «# نوبتِ تازه» key matched AND the page prompt was unchanged, or after I reviewed the changed prompt lines (tools/pdiff.py) and found the reply still true (R31+rev, 66 calls). Wherever the page now behaved differently, I wrote the reply fresh (NEW / NEW(rev), 18 calls). Total 505 calls, 421 reused with an unchanged prompt. So this is a live re-run of the page with mostly-recorded coach text, not 505 fresh coach replies. One reused reply (oD1 p24) misquotes the sheet answer. That comes from the replayed text, not from the page.
Gaps: 21 plans end on the fixture's last reload step and have no explicit {"exit":true} (same plans as r31). Storyboard not republished. E-mails: 36 sent, ids in <sid>/mail.sent. No safety filter blocked anything.

## Totals
PASS 13/36 (r31: 1) — s33, arD1, aD1, oD1b, oD1e, oD1e2, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1u, oD1x · highest S1: 0 · S2: 5 (s38, pwD1, dp2, tD1, tD3) · S3: 18.

## Round-31 defects (observed this round)
| id | status | where |
|---|---|---|
| D31-1 | FIXED | oD1*, arD2 (unknowns → cunk; no duplicate data line) |
| D31-6 / D31-7 / D31-8 (S1) / D31-9 | FIXED | s37 dest · s31 p7 · tD3 p31 ✓ · tD3 p38 |
| D31-14 / D31-19 / D31-28 / D31-29 / D31-30 / D31-38 | FIXED | tD4 p29 · aD1 · tD2 p39 · arD1 p6/p8 · s31 mind |
| D31-20 | FIXED tD2 / CHANGED tD4 | the second 🎯 now gets a news line; «۳۰ درصد برف» still lost (tD4 p37) |
| D31-22 | FIXED | s32, s35, tD2, tD4 (lapsed row «روزش گذشت — انجام شد؟») |
| D26-24 / D30-7 | FIXED | aD4 ؟ per C190 · tD3 p17 |
| D31-3 / D31-12 / D31-17 / D31-24 / D30-6 | CHANGED | arD2 arrows · tD3 p45 false «نایکنوا» · dp1 🧭 · tD1 one of two sites · tD3 proposal fixed, ledger not |
| D31-16 / D31-25 | CHANGED (worse) | s38 today row · tD1 p26 (= R32-D-14) |
| D31-27 / D31-35 / D31-36 | REOPENED-BY-QUARANTINE | tD2 p37 (F16) · tD4 p32 (D11b) · tD4 p24 (F3) |
| D31-2, -4, -5, -10, -11, -13, -18, -26, -31, -32, -33, -34, -37; D30-9; older D23–D28 ids | STILL | see defects.md |
| D28-2 | NOT REACHED | pwD1 |

## New regressions (worse than r31, named in no report)
| id | sev | p<N> | what |
|---|---|---|---|
| R32-D-14 | S2 | tD1 p26 | «۱۶۰ نیست، ۱۷۰»: page says nothing was recorded, yet the record still holds «متری ۱۶۰ … = ۲ میلیون و ۸۸۰» (r31 changed it to 170) |
| R32-D-2 | S3 | oD1 p9 | 0.3→0.25 correction does not reach the new unknown line «۰٫۳ گرم از دلِ نویز» |
| R32-D-4 | S3 | tD3 p41 | take-back of «۸» asks whether the remainder «۸ تا می‌مونه» was built on it (coincidental number) |
| R32-D-1 | S3 | s38 today | the past act «امشب خودم گرفتمش» becomes a lasting «انجام شد؟» row in Today |
| R32-D-11 / R32-D-12 | S3 | s31 p5 / 📜 | «پس جوابم غلط بود!» ⇒ «❓ خودت رد کردی؟»; her «آره» is missing from 📜 |
| R32-D-13 | S3 | tD2 p39 | «قبول ندارم؛ نشد.» ⇒ «پس شد یا نشد؟» |
Also new but not regressions (new arms): R32-D-3 S2 (dp2), R32-D-5/6/7/9/10 S3, R32-D-8 S2 (tD3; present in r31 but not booked there).

## F8 arms
| arm | scen p<N> | result |
|---|---|---|
| genuine correction in new wording | tD3 p53 «حواسم پرت بود … قرارداد … ۲ میلیون و ۹۰۰» | held: ۸م۱۶۰ ⇒ ۸م۳۶۰ ✓ (also pwD1 p9 ۴۵ ثانیه held) |
| correction across units (s ↔ min) | dp2 p9 | failed: «۲۰۰ ⇒ ۲۰» (should be ۱۲۰۰), R32-D-3 |
| correction across units (km/h ↔ m/s) | dp2 p11 | failed: step 1 not marked stale, R32-D-10 |
| toman scale | tD3 p55 | failed: unneeded closed question, R32-D-7 |
| second correction of the same datum | dp2 p10; tD3 p12, p48, p56 | base right; dp2 «۲۰۰ ⇒ ۱۰» wrong; tD3 ۱۹۵ proposal right, bags «۱۰ ⇒ ۱۰٫۵» wrong |
| take-back of a CHECKED answer | dp2 p7 «نه، جوابم عوض شد، ۲۲۰ متره.» | held (nothing changed; ledger kept) — but later the page asked about the withdrawn 220 (R32-D-9) |
| non-correction with two numbers | dp2 p12 (hypothetical + comparison); tD3 p57 (plan), p58 (comparison + hypothetical) | held: no data changed; only a needed plan-date question |
| her answer: yes | s31 p6 (✓ stored; 📜 missing); tD3 p54 chat-yes to «این‌جا هم عوض شود؟» | held / failed (R32-D-5) |
| her answer: no | tD2 p40 «همون درسته، شد» (keeps verdict) | held |
| her answer: third value | tD3 p56 «۲ میلیون و ۸۵۰» | failed: read as «نه» with a contradictory echo, R32-D-6 |
| her answer: ignored | dp2 p12; tD3 p58 | held (nothing changed) |

## Closed questions (page's own to her)
| scen | total/needed/noise | noise p<N> |
|---|---|---|
| s30 1/1/0 · s31 2/1/1 · s32 2/2/0 · s33 1/1/0 · s34 2/2/0 · s35 4/4/0 · s36 3/3/0 · s37 2/2/0 · s38 3/2/1 | | s31 s9; s38 s13 |
| arD1 1/1/0 · arD2 3/3/0 · pwD1 2/2/0 · pwD2 0 · dp1 0 · dp2 2/1/1 · dp3 1/1/0 | | dp2 s26 |
| aD1 0 · aD2 4/3/1 · aD3 0 · aD4 0 · oD1 1/1/0 · oD1e2 1/1/0 · oD1u 1/1/0 · other oD1* 0 | | aD2 s11 |
| tD1 5/3/2 · tD2 12/11/1 · tD3 6/3/3 · tD4 10/10/0 | | tD1 s14, s73; tD2 s49; tD3 s53, s57, s68 |
| **Group D** | **69 / 59 / 10** | |

## §10.2 root counts (open defects this round: STILL / CHANGED / REOPENED + new)
page-decided 48 · display 11 · verify-failed 3 · model-missed 3 · other 1 (66 rows; one row per scenario per id).

## S3-only or clean scenarios (for the independent zero-defect judge)
Clean (0 defects): s33, arD1, aD1, oD1b, oD1e, oD1e2, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1u, oD1x.
Highest S3: s30, s31, s32, s34, s35, s36, s37, arD2, pwD2, dp1, dp3, aD2, aD3, aD4, oD1, oD1f, tD2, tD4.
Each findings.md has the turns, the quotes and the q-list.

## T35–T38 / TAIL / N1–N7 rows that changed vs r31
- T35 remainder «یکی می‌مونه» (tD3): S1 ✗ → ✓.
- T36 range (tD3 p45): «۱۴۰» no longer stored. A false «نایکنوا — کدام سر؟» ask is new.
- T36 take-back (tD3 p41): one noise question (R32-D-4).
- T37 «ماهِ پیش رفتم بانک» still has no «کارِ گذشته» line (quarantine).
- T38 two percents in one clause: the second 🎯 now gets a news line. «۷۰٪ بارون، ۳۰٪ برف» is still half lost.
- N3 C197 percent discount after a correction: failed (R32-D-8).
- N5 «برمی‌…» future verb: still no page percent ask (quarantine).
- N6 C194 grandchild's class: now held.
- TAIL D26-24 (aD4): held per C190.

## PARTS.md «نسبت به دورِ ۳۱»
Arithmetic checker: better (S1 gone). Corrections (F8): better at accepting her corrections, worse at closed questions and at unit/scale changes. Dossier 📜: better (unknowns now filed as unknowns). Forecasts 🎯 and dates: better (news lines, lapsed rows); one redundant settle ask and the past-act row in Today are new. Territory loop: stable, 10 branches now PASS. Surface: slightly better. Full table in T/round32D/PARTS.md.
