# round 34 · group B · hand-back (RUNNER34)

Page: work branch claude/life-program-flow-diagram-q37jvr @37a8f2d9 (= a94f8a8b + docs/tours only; src identical), `build.py --check` in sync, dist not rebuilt. Repo untouched (no edit/commit/push). Ports 9350–9399; one browser at a time; own PIDs only (`round34B/pids.txt`), all dead; every profile deleted. 34/34 DONE, each ended {"exit":true}. 35 e-mails (34 scenario + 2 corrections; see §12).

## 1 · Result
- **PASS 5 / 34** (strict): aB1, aB2f, aB3x, aB3y, tB1x. (r33: 7 — pwB3 and s13 now FAIL: B25·D24 STILL; B34·D3 NEW REGRESSION.)
- Highest per scenario: PASS 5 · S3 19 · S2 10 · S1 0.
- Instances: S1 0 · S2 12 · S3 78 (r33: S2 15 · S3 80). Distinct ids: S2 11 · S3 57.
- Stop rule (>20 PASS): **not met**.

## 2 · Length buckets (coach turns = model calls)
| bucket | scen. | PASS | turns | defects | per turn |
|---|---|---|---|---|---|
| ≤9 | 11 | 4 | 57 | 14 | 0.246 |
| 10–14 | 10 | 1 | 121 | 25 | 0.207 |
| ≥15 | 13 | 0 | 265 | 51 | 0.192 |

## 3 · Fresh replies — 443 / 443 (none copied from ai/rN.txt)
aB2f 1 · aB3x 2 · aB3y 3 · pwB3 3 · s20 5 · s15 6 · s16 6 · s11 6 · s13 7 · s12 9 · aB1 9 · aB4 10 · tB1x 10 · tB1y 10 · bp1 12 · s17 13 · aB2 13 · pwB1 13 · bp2 13 · tB1 13 · s14 14 · s18 15 · aB3 15 · pwB2 15 · nB2 16 · nB3 17 · dB1 17 · s19 18 · bp3 18 · tB1z 19 · nB1 21 · dB2 22 · dB3 29 · oB1 43.

## 4 · Field audit (34 × fields.tsv, 546 rows)
Totals: sent 434 · verified 412 (no 17) · effect-ok 491 (no 51).
| field | rows | sent | verified/no | effect-ok/no |
|---|---|---|---|---|
| result | 64 | 63 | 58/2 | 59/3 |
| plan | 60 | 51 | 50/5 | 53/7 |
| retract | 37 | 34 | 32/2 | 24/13 |
| fcast | 26 | 22 | 20/2 | 19/7 |
| check | 24 | 24 | 24/0 | 23/1 |
| past | 23 | 22 | 20/2 | 21/2 |
| guess / prior | 21 / 21 | 21 / 21 | 21/0 · 21/0 | 21/0 · 21/0 |
| chat_solved | 20 | 20 | 20/0 | 19/1 |
| fcast_verdict | 16 | 16 | 15/1 | 15/1 |
| live_new · plan_done · register | 15 · 15 · 15 | 15 · 14 · 13 | all verified | 15/0 · 14/1 · 14/1 |
| guess_res | 14 | 14 | 12/0 | 12/0 |
| goal_update | 6 | 4 | 2/1 | 5/1 |
| deadline | 6 | 5 | 5/0 | 4/2 |
| sys_done | 3 | 3 | 2/1 | 2/1 |
| others (prereq, prereq_res, gap, sys_fit, start_practice, practice_log, go, birth, pinned, taste, second-opinion, list_*, chat_invent, chat_lookback, bestQ, step, defer, highlight) | 61 | 60 | 56/1 | 57/4 |
| «-» (turns needing no field) | 86 | 0 | — | 82/4 |

## 5 · r33 defects (75 open ids)
| id | verdict (sid p) |
|---|---|
| B31·D6 | STILL (REOPENED-BY-QUARANTINE T5) s20 post |
| B32·D1 | STILL bp2, s15 |
| B31·D5 | STILL aB3, s16 |
| B31·D3 | STILL aB4, s12 |
| B29·D15 | STILL bp1, s12 |
| B32·D2 | STILL s12 |
| B33·D1 | NOT REACHED s14 |
| B33·D2 | **FIXED** s14 |
| B31·D13 | STILL s17 |
| B27·D6 | STILL pwB1, s17 |
| B25·D24 | STILL aB3, bp1, pwB2, pwB3, s17 · CHANGED aB4 |
| B28·D15 | **FIXED** s18 |
| B33·D3 | STILL s18 · REGRESSION-here nB3 p13 |
| B32·D12 | CHANGED s19 (S2) |
| B31·D15, B27·D4, B33·D5 | STILL s19 |
| B33·D4 | **FIXED** s19 |
| B33·D6 | **FIXED** s19, nB1 |
| B24·D15, B32·D7 | STILL bp1 |
| B32·D8 | **FIXED** bp1 |
| B27·D7 | WITHDRAWN ⇒ B32·D13 (↪ move-buttons) aB2, bp1 |
| B31·D19, B31·D17, B26·D12 | STILL bp2 |
| B32·D9 | **FIXED** bp2 |
| B32·D10 | STILL bp3 |
| B31·D9 | STILL s11 |
| B32·D13 | STILL s11 · **FIXED** aB3 (0) · re-booked display s12, s14, nB1, nB2, nB3, oB1, aB2, bp1 |
| B24·D18, B33·D8 | STILL aB2 |
| B32·D3, B32·D5 | STILL aB3 |
| B33·D9 | **FIXED** aB3 |
| B31·D22 | **FIXED** aB4 |
| B32·D6 | NOT REACHED aB4 |
| B31·D27, B32·D15 | STILL pwB1 |
| B31·D29, B32·D16 | STILL pwB2 |
| B33·D10 | **FIXED** pwB2 |
| B28·D9, B29·D7, B32·D21 | STILL nB1 |
| B33·D12 | **FIXED** dB1 p13, nB1 p16 · STILL dB3 p5 |
| B33·D11 | NOT REPRODUCED nB1 · B33·D13 NOT REACHED nB1 |
| B31·D42 | **FIXED** nB2 p7 |
| B31·D41 | STILL nB3 c26 (🧭 bar) · WITHDRAWN nB1/nB2 (↪ only) |
| B31·D38 | STILL nB2 p8, nB3 p9 |
| B33·D16 | STILL nB2 p1 |
| B33·D14 | NOT REACHED nB2 |
| B33·D15 | **FIXED** nB2 p16 |
| B31·D37 | **FIXED** nB3 p14 |
| B33·D17 | STILL nB3 p13 (+ nB1 p6 shape) |
| B33·D7 | CHANGED ⇒ B34·D11 nB3 · STILL bp2 |
| B33·D19 | **FIXED** dB1, dB3 |
| B33·D18 | STILL dB1 p13 (root now verify-failed) |
| B31·D45 | STILL dB1 post · **FIXED** dB3 p24 |
| B32·D24 | CHANGED ⇒ B34·D13 dB2 |
| B31·D43 | STILL dB2 p11 |
| B31·D44 | **FIXED** dB2 post |
| B33·D20 | NOT REACHED dB3 (kit message lost) |
| B32·D18 | CHANGED (worse, S2) oB1 p27 |
| B32·D19 | **FIXED** oB1 post |
| B31·D32 | **FIXED** oB1 p37 |
| B31·D34, B31·D35 | STILL oB1 |
| B27·D14 | **REOPENED** oB1 p36 |
| B33·D21 | NOT REPRODUCED oB1 p26 |
| B32·D17 | STILL tB1 |
| U59 | STILL tB1, tB1y |
| B31·D30 (S2), B31·D31 | STILL tB1z |
Totals: FIXED 16 ids fully + 3 partly · CHANGED 6 · REOPENED 1 · NOT REACHED/REPRODUCED 8 · WITHDRAWN 2 · rest STILL.

## 6 · NEW REGRESSIONS
| id | sev | sid p | what | root | function |
|---|---|---|---|---|---|
| B34·D3 | S3 | s13 | goal_update text with ؟ refused ⇒ noise ask, pin empty | verify-failed | a27 goalOk33 ؟-guard |
| B34·D5 | S3 | s19 | «نیم کیلو» not to step note; page says nothing recorded | page-decided | provenance binding |
| B34·D9 | S2 | nB3 p11 | calc row «با ۳۵۰ ⇒ ۸٬۷۵۰» uses stale 25 guests next to correct 9,800 | verify-failed | stale33 calc-row recompute |
| B34·D11 | S2 | nB3 post | 🧭 «حل به نتیجه رسید» for an unsolved problem | page-decided | 🧭 «مانده» from result presence |
| B34·D12 | S3 | dB1 p14 | «آزمون رو امروز گرفتم» ⇒ «همان «تا جمعه برگه‌ها…» بود؟ انجام شد؟» | page-decided | past→plan matcher |
| B34·D13 | S3 | dB2 p4 | «مطمئنم … حدودِ ۶٫۵» no 🎯, no «چند درصد؟» | page-decided | vague-confidence reader |
| B34·D14 | S2 | dB2 p13–post, dB3 p15–post | «همون سه‌شنبه ۱۰ آذر/۱۲ آبان» + plan.same/when never recorded; Today keeps the ask | page-decided | ✏️/date-ask ⇄ plan reader |
| B27·D14 | S3 | oB1 p36 | REOPENED: «فقط بپرس منظورت کدام است» on a meta-question | page-decided | problem-name matcher |
| B32·D18 | S2 | oB1 p27 | worse: goal draft «پنج روز» rewritten to «۴» + 2 copy asks | page-decided | correction propagation |
Other new ids (not regressions): B34·D1 s15, D2 s16, D4 s14, D6 s11, D7 aB3, D8 nB2, D10 nB3, D15 dB2, D16 oB1 (sys_done ignored), D17 oB1 (focus), D18 oB1 (chat-problem title).

## 7 · Arms
| arm | result |
|---|---|
| F8: 2nd/3rd correction same datum | HELD nB2, nB3, s19 (label B31·D38) |
| F8: «آره، همون X» on stale number | HELD nB2 p9, nB3 p10 |
| F8: back to previous value / range / percent | HELD / HELD (B31·D37 FIXED) / FAILED (B33·D17 nB3, nB1) |
| F8: others' calcs; «نه، اولی درسته»; her own wrong claim | HELD |
| F8: ✏️ one day of multi-task msg; ✏️ 2nd on same datum; ✏️ to today | HELD dB3/dB1; HELD dB1; FAILED dB2 (B31·D43) |
| F8: third-value reply («همون سه‌شنبه …») | FAILED dB2, dB3 (B34·D14) |
| F8: «زنگ زدم» 2 candidates; «آره، هر دو» | HELD dB2; HELD dB3 |
| (a) fcast own % | HELD s19, aB3, nB2, nB1, dB1, dB2, dB3, oB1 — except silent drops B33·D18 (dB1), B33·D12 (dB3) |
| (b) only her own % | HELD s19, nB1, dB1, dB2 |
| (c) fcast_verdict by her quote | HELD s19, aB3, nB2, nB1 (after model slip), dB1, dB2, dB3, oB1 |
| (d) past, no ask | HELD s20, s16, s18, s19, aB2, aB3, s13, pwB1, tB1*, nB1, dB1, dB3 — FAILED s15 (B34·D1), s16 display (B34·D2) |
| (e) «X افتاد ⟨day⟩» / «نه، …» + new plan | HELD nB1 p10, dB1 p4, dB3, oB1 p39 |
| (f) past with unbooked plan of same act | HELD dB3 p24 · FAILED dB1 (B31·D45 + B34·D12) |
| (g) new % for open 🎯 via {id,p} | HELD s19, nB1 p16, dB1 p13 |
| (h) share-of-outcome % | HELD nB2 p13 |
| (i) goal change / number in goal | HELD s19 · FAILED s13 (B34·D3); oB1: datum correction changed the goal draft (B32·D18) |
| (j) plan_done sent ⇒ no ask / not sent ⇒ one ask | (j)-a HELD s13, s19, aB3, aB4, pwB2, nB1, dB1, dB2, dB3, oB1 · (j)-b aB3 p14 noise (B34·D7) |
| (k) take-back restores exactly | PARTIAL s14 (B34·D4), nB3 p12 (B34·D10) |
| (l) rewritten step then 2nd correction | HELD s17 |

## 8 · Watch list
- «انجام شد؟»: needed 2 (s19 Today, dB3 Today — the latter shows stale «۱۲ یا ۱۴» from B34·D14) · noise 3 (aB3 p14 B34·D7, dB1 p14 B34·D12, dB1 Today B31·D45). Correctly absent: s13, s19, pwB2, dB3 p24.
- D_tD1 (cross-story copy ask): n/a for B; B's copy asks still appear (s18 B33·D3, nB3 p13, oB1 p27 ×2) — all noise.
- A_s01 / D_pwD1 («⟳ کهنه» on prior-work steps): n/a ids; B shape: correct marks nB1 p6/p8, nB3 p9–p13; stale mark not lifted after take-back s14 (B34·D4).
- B33·D18: STILL dB1 p13 — coach sent the 🎯 this time; page dropped it silently.
- stale33 ids for B: B31·D37 **FIXED** (nB3 p14).
- A32-2 residual (statement garble on correction): B34·D8 nB2 p8 («… کدوم ۲۰ هزار تومنه»), B34·D10 nB3 p12 («۲۷،»).

## 9 · Questions (page closed asks)
Group r34 **98 / needed 87 / noise 11** (r33: 101 / 91 / 10).
Changed vs r33: aB3 4/3/1 (3/3/0) · dB1 15/13/2 (14/13/1) · dB2 9/8/1 (11/10/1; two needed asks missing: B34·D13, B34·D14) · dB3 15/15/0 (18/16/2) · nB1 3/3/0 (4/4/0) · nB3 1/0/1 (0/0/0) · pwB2 5/5/0 (6/5/1) · s13 3/2/1 (2/2/0). All other scenarios equal to r33 (per-scenario lines in each findings.md).

## 10 · §10.2 roots and page functions (90 instances)
Roots: page-decided 53 · display 25 · verify-failed 12 · model-missed 0 · other 0.
Functions: 📜 dossier rows/order/ledger/move-button labels 26 · stale/retract/take-back engine 18 · naming/labels/register/display 11 · date/plan reader 10 · 🧭 stage bar/status 9 · 🎯 fcast reader 6 · copy/closed asks (A.ARB) 4 · ؟/» guards & sys_done 3 · arith reader 2 · sheets/territory 1.

## 11 · C204 (c)
- Clean (5): aB1, aB2f, aB3x, aB3y, tB1x.
- S3-only (19): aB2, aB3, aB4, bp1, bp3, dB1, nB2, pwB2, pwB3, s12, s13, s14, s15, s16, s17, s18, s20, tB1, tB1y.
- With S2 (10): bp2, dB2, dB3, nB1, nB3, oB1, pwB1, s11, s19, tB1z.

## 12 · Notes for the coordinator
- Reclassification (end of round, applied uniformly to all group-B findings): «↪ این سطر مالِ مسئلهٔ … است» rows are move-buttons (`a40_dossier.js` dossierMove27 / `lp-dmv`; same as round31D D31-23), not page claims. Bookings that rested only on them (B27·D7 aB2 [was S2], bp1; B31·D41 nB1, nB2) are withdrawn and re-booked as **B32·D13 (S3, display: button worded as a declarative, repeated under the problem's own rows)** in s11, s12, s14, aB2, bp1, nB1, nB2, nB3, oB1. No PASS/FAIL changed. Two correction mails sent (1a2a4c86df1347e6, 1a2a4c9fa723329b). Override if the bar should treat them otherwise.
- Kit timing edge: in this build a ✏️ save triggers its own coach reply; a kit «say» sent at that moment was lost (dB2 c15, dB3 c15). Not booked as a page defect.
- Model slips (not page defects, listed in each findings.md): early «ثبت کردم», role "coach" (s15/s16), hint leaks (s14, pwB1), duplicate questions with the page (s14, pwB2, dB3 ×2), malformed deadline (dB2 ⇒ triggered B34·D15), fcast_verdict res "yes" (nB1 p17), focus slip (oB1 p35).
- Outputs: `round34B/<sid>/{findings.md,fields.tsv,DONE}` ×34 (UTF-8 checked), `round34B/PARTS.md` («نسبت به دورِ ۳۳»), `round34B/defects.md`, this file. `round34B/STATE.md` resume card updated.
