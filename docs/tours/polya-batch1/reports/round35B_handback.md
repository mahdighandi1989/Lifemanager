# round 35 · group B · hand-back (RUNNER35)

Page: work branch claude/life-program-flow-diagram-q37jvr @26bac33d (= 682d62c7 + docs only), `build.py --check` in sync; dist was stale and was rebuilt before the run (dist is gitignored; git status clean). Repo untouched (no edit/commit/push). Ports 9350–9399; one browser at a time; own PIDs only (`round35B/pids.txt`), all dead at the end; every profile deleted (incl. void/probe dirs). E-mails: 35 sent (34 + one replacement for a void nB1 run), ids in `round35B/sent.txt`.

## 1 · Result
- **PASS 7 / 34** (strict): aB1, aB2f, aB3x, aB3y, s13, s18, tB1x. (r34: 5 — s13 and s18 now PASS: B34·D3 and B33·D3 fixed.)
- Highest per scenario: PASS 7 · S3 20 · S2 7 · S1 0.
- Instances: S1 0 · S2 9 · S3 70 (r34: S2 12 · S3 78). Distinct ids: S2 9 · S3 53.
- **Stop rule (>26 PASS): not met.**

## 2 · Length buckets (coach turns)
| bucket | scen. | PASS | turns | defects | per turn |
|---|---|---|---|---|---|
| ≤9 | 12 | 5 | 65 | 11 | 0.169 (r34 0.246) |
| 10–14 | 9 | 1 | 108 | 22 | 0.204 (r34 0.207) |
| ≥15 | 13 | 1 | 258 | 46 | 0.178 (r34 0.192) |

## 3 · Fresh replies — 443 / 443 (none copied from ai/rN.txt)
aB2f 1 · aB3x 2 · aB3y 3 · pwB3 3 · s20 5 · s15 6 · s16 6 · s11 6 · s13 8 · s12 9 · aB1 9 · aB4 10 · tB1y 10 · tB1x 11 · bp1 12 · bp2 12 · tB1 12 · s17 13 · pwB1 13 · aB2 14 · s14 14 · aB3 15 · pwB2 15 · bp3 15 · s18 16 · tB1z 16 · nB3 17 · nB2 18 · dB1 18 · s19 18 · nB1 21 · dB2 23 · dB3 30 · oB1 42.
(dB1 and nB1 were re-run on the r34 calendar; their counts are the valid runs. In the re-runs, turns identical to the void run reused this round's own fresh replies — never r34's — with only `when` dates shifted.)

## 4 · Field audit (34 × fields.tsv, 517 rows)
Totals: sent 427 · verified 418 (no 7) · effect-ok 474 (no 42). (r34: 546 / 434 / 412 (17) / 491 (51).)
| field | rows | sent | verified/no | effect-ok/no |
|---|---|---|---|---|
| result | 56 | 56 | 56/0 | 54/2 |
| plan | 51 | 51 | 51/0 | 46/5 |
| retract | 34 | 34 | 33/1 | 20/14 |
| fcast | 23 | 20 | 18/2 | 18/5 |
| register / guess / past | 21 each | 21 | 21/0 · 21/0 · 19/2 | 21/0 · 21/0 · 19/2 |
| check / chat_solved | 20 / 20 | 20 / 20 | all | 19/1 · 19/1 |
| prior | 17 | 17 | 17/0 | 17/0 |
| fcast_verdict · live_new · plan_done · guess_res | 16 · 15 · 15 · 14 | all | all | all |
| sys_done | 3 | 3 | 2/1 | 1/2 |
| gap · sys_fit · practice_log | 6 · 5 · 3 | all | 5/1 · 5/0 · 3/0 | 5/1 · 4/1 · 2/1 |
| prob (arm m, not in contract) | 2 | 2 | — | 0/1 |
| others (taste, birth, deadline, prereq, prereq_res, start_practice, second-opinion, bestQ, go, pinned, goal_update, title, outside, list_*, chat_invent, defer, step, highlight) | 51 | 49 | 49/0 | 49/2 |
| «-» (turns needing no field) | 85 | 0 | — | 81/4 |

## 5 · r34 defects
| id | verdict (sid p) |
|---|---|
| **B34·D9** (must) | **FIXED** nB3 p11 |
| **B34·D11** (must) | **STILL** nB3 post (S2) |
| **B34·D14** (must) | **FIXED** dB2 p11/p15 · **CHANGED S2⇒S3** dB3 (booked 12 آبان; resend's ask stays in Today) |
| B34·D1 | STILL s15 |
| B34·D2 | NOT REPRODUCED s16 |
| B34·D3 | **FIXED** s13 p4 |
| B34·D4 | **FIXED** s14 p9 |
| B34·D5 | STILL s19 |
| B34·D6 | NOT REPRODUCED s11 |
| B34·D7 | **FIXED** aB3 p14 |
| B34·D8 | STILL nB2 p8, nB1 p8 |
| B34·D10 | STILL nB3 p12 |
| B34·D12 | NOT REPRODUCED dB1 (plan_done sent) |
| B34·D13 | STILL dB2 p4 |
| B34·D15 | NOT REPRODUCED dB2 (dated deadline) |
| B34·D16 · D17 · D18 | STILL oB1 |
| B31·D6 | STILL (REOPENED-BY-QUARANTINE T5) s20 |
| B32·D1 | STILL s15, bp2 |
| B31·D5 | STILL s16 (📜; 🧭 better), aB3 |
| B31·D3 | STILL s12, aB4 |
| B29·D15 | STILL s12, bp1 |
| B32·D2 | STILL s12 |
| B31·D13, B27·D6 | STILL s17 (B27·D6 also pwB1 → CHANGED/gone) |
| B25·D24 | STILL pwB3, s17, aB3, bp1, pwB2 |
| B33·D3 | **FIXED** s18 p8 · STILL nB3 p13 |
| B32·D12 | CHANGED S2⇒S3 s19 |
| B33·D5, B31·D15, B27·D4 | STILL s19 |
| B31·D9 (S2) | STILL s11 |
| B32·D13 | STILL (display) s11, s14, aB2, bp1, nB1, nB2, nB3 |
| B33·D8, B24·D18 | STILL aB2 |
| B32·D3, B32·D5 | STILL aB3 |
| B31·D27 (S2), B32·D15 | STILL pwB1 |
| B32·D16, B31·D29 | STILL pwB2 |
| B29·D15, B32·D7, B24·D15 | STILL bp1 |
| B31·D19 (S2), B31·D17, B33·D7, B26·D12 | STILL bp2 |
| B32·D10 | STILL bp3 |
| B32·D17, U59 | STILL tB1 (U59 also tB1y) |
| B31·D30 (S2), B31·D31 | STILL tB1z |
| B31·D38 | **FIXED** nB2 p8, nB3 p9 |
| B33·D16 | STILL nB2 p1 |
| B33·D17 | STILL nB3 p13, nB1 p6 |
| B31·D41 | CHANGED nB3 c18 (🧭 bar of «چیدمان» cites the other problem) |
| B28·D9 (S2), B29·D7, B32·D21 | STILL nB1 |
| B33·D18 | STILL dB1 p13 |
| B31·D45 | NOT REPRODUCED dB1 |
| B31·D43 | STILL dB2 p10 |
| B33·D12 | NOT REPRODUCED dB3 p5 (verbatim quote) |
| B33·D20 | STILL dB3 p13 (reached this round) |
| B32·D18 (S2) | STILL oB1 p26 (wake goal «پنج⇒۴» and dinner goal «۵⇒۴ شب»; r34 also changed the dinner goal, unlisted there) |
| B31·D34, B31·D35, B27·D14 | STILL oB1 |
| B33·D21 | **REOPENED** oB1 p26 (regression) |
Totals: FIXED 9 ids (+B34·D14 in dB2) · CHANGED 4 · NOT REPRODUCED 7 · REOPENED 1 · rest STILL.

## 6 · NEW REGRESSIONS (block main)
| id | sev | sid p | what | root | function |
|---|---|---|---|---|---|
| **B35·D2** | S2 | nB1 p11 | «آره.» to «نصبِ سرامیک — شنبه ۳۰ آبان — درست است؟» in a message that also states another dated plan ⇒ «📅 پرسشِ تاریخ بی‌جواب ماند و چیزی ثبت نشد»; r34 booked it from the same message. Reproduced 3× (wrong calendar with/without `prob`, r34 calendar). | page-decided | a41_practice.js date-answer reader (`first && R.yes && (R.yesDates… \|\| (R.generic && !other.length))`, usedYes35) |
| **B33·D21** | S3 | oB1 p26 | «اون رو فعلاً ثبت نکن» (about the Shiraz offer) ⇒ «باشد — تاریخی ثبت نشد.» closes the dinner-test date ask (r34: NOT REPRODUCED) | page-decided | date-ask negative reader |
Other new ids (not regressions): **B35·D1** (S3, nB2 p11/p12, arm o: one value accepted twice ⇒ two «؟ کدام پیشنهاد را پذیرفتی؟» listing three proposals, «هر دو همین عدد را دارند»; accept28 matcher) · **B35·D3** (S2, nB1 p16: verbatim 🎯 quote «احتمالش ۵۰ درصده که کاشی‌ها بشکنن یکی‌دوتا» silently dropped; probe nB1p shows the short quote registers; same function family as B33·D18).

## 7 · Arms
| arm | result |
|---|---|
| F8: 2nd/3rd correction; «آره، همون X» on stale; back to previous; range; percent | HELD nB2, nB3, nB1 · percent FAILED (B33·D17) |
| F8: ✏️ one day of multi-task; ✏️ to past day; ✏️ to today | HELD dB3/dB1 · HELD dB1 · FAILED dB2 (B31·D43) |
| F8: third-value reply («همون سه‌شنبه …») | HELD dB2 · PARTIAL dB3 (booked; stale ask kept) |
| F8: «زنگ زدم» 2 candidates; «آره، هر دو»; resend | HELD dB2, dB3 · resend FAILED dB3 (B33·D20) |
| (a) own % | HELD widely — silent drops B33·D18 (dB1), B35·D3 (nB1) |
| (b) only her own % | HELD s19, nB1, dB1, dB2, oB1 |
| (c) verdict by her quote (incl. reversal) | HELD s19, aB3, nB1, nB2, dB1–dB3, oB1 |
| (d) past, no ask | HELD (s16, s18, s19, aB2, aB3, s13, pwB1, tB1*, nB1, dB1, dB3, oB1) — FAILED s15 (B34·D1) |
| (e) «X نه، Y» / new plan | HELD dB1 p4, dB3, oB1 p38, nB1 |
| (f) past with unbooked plan | HELD dB1 (B34·D12/B31·D45 not reproduced), dB3 |
| (g) new % for open 🎯 via {id,p} | HELD s19, nB1, dB1, dB2 |
| (h) share-of-outcome % | HELD nB2, nB1 |
| (i) goal change | HELD s13 (B34·D3 FIXED), s19 · oB1 goal drafts corrupted (B32·D18) |
| (j) plan_done ⇒ no ask | (j)-a HELD s13, s19, aB3, aB4, pwB2, dB1–dB3, oB1 · (j)-b aB3 FIXED |
| (k)/(p) take-back restores exactly | HELD s14 · PARTIAL nB3 (statement «۲۷،», B34·D10) |
| (l) rewritten step then 2nd correction proposes no number | NOT REACHED in strict form (no der33 step in group-B kits); nearest s17 HELD (proposal correct) |
| (m) `prob` files turn under right problem | NOT IN CONTRACT / FAILED: sent nB1(void) p10, nB2 p14, oB1 p34 — ignored; oB1 result still filed under dinner (B34·D17) |
| (n) unconfirmable take-back refused, plain reason, no closed ask | FAILED pwB2 p7 (no closed ask, but message «چیزی ثبت نشده بود» contradicts the record «رد ⇒ پس گرفته شد») |
| (o) same value accepted twice shown once | FAILED nB2 (B35·D1) |

## 8 · Watch list
- W1–W3: mostly A/C; in B none of the merge35_filter shapes reappeared.
- R35-REC (recurring plans): daily promises (dB2 pl4/pl7, oB1, nB2) render in «امروز» as one undated «قولِ بی‌تاریخ — چطور پیش رفت؟» row each; no duplicates, no false «انجام شد؟».
- dB3: «همون سه‌شنبه ۱۲ آبانه» now keeps pl3 at 12 آبان (B34·D14 S2 gone); residual S3: resend ask «۱۲ یا ۱۴ — گذشت — انجام شد؟» stays in Today.
- «انجام شد؟»: noise only dB3 Today (above); correctly absent aB3 p14, dB1 p14/Today, s13, s19, pwB2.
- copy asks («این‌جا هم عوض شود؟»): nB3 p13 (B33·D3), oB1 p26 (B32·D18) — noise; s18 gone.
- stale marks: s14 lifted on take-back (fixed); nB1/nB3 correct.
- B33·D18 / B35·D3: fcastOk32 still drops some 🎯 silently with no honest line.
- statement garble on correction: B34·D8 (nB2 «تومنه», nB1 «۴۸۰ هزاره»), B34·D10 (nB3 «۲۷،»).

## 9 · Questions (page closed asks)
Group r35 **94 / needed 85 / noise 8** (r34: 98 / 87 / 11).
Changed vs r34: aB3 3/3/0 (4/3/1) · dB1 12/12/0 (15/13/2) · dB2 10/9/1 (9/8/1; the 10/17 آذر mismatch ask now reached) · dB3 16/14/2 (15/15/0; resend re-ask + stale Today ask) · nB2 3/0/3 (1/0/1; B35·D1) · oB1 4/3/1 (5/3/2) · s13 2/2/0 (3/2/1) · s18 0/0/0 (1/0/1). Counting differences (not behaviour): bp1, s12, s15, s16, s17 now count one needed ask each that r34 did not list; tB1z 0 here vs 6/5/1 in r34 (r34 counted form-gate prompts as asks).

## 10 · §10.2 roots and page functions (79 instances)
Roots: page-decided 50 · display 20 · verify-failed 9 · model-missed 0 · other 0.
Functions: 📜 dossier rows/order/ledger/move-button labels 25 · stale/retract/take-back/provenance engine 19 · date/plan reader 11 · naming/labels/register 6 · 🧭 stage bar/status 5 · 🎯 fcast reader 3 · sheets/territory 3 · guards & sys_done 2 · focus/problem matcher 2 · copy/accept asks 2 · arith reader 1.
(copy/accept = B33·D3 nB3 + B35·D1 nB2; sum 79.)

## 11 · C204 (c)
- Clean (7): aB1, aB2f, aB3x, aB3y, s13, s18, tB1x.
- S3-only (20): aB2, aB3, aB4, bp1, bp3, dB1, dB2, dB3, nB2, pwB2, pwB3, s12, s14, s15, s16, s17, s19, s20, tB1, tB1y.
- With S2 (7): bp2, nB1, nB3, oB1, pwB1, s11, tB1z.

## 12 · Notes for the coordinator
- **Calendar slip (mine, corrected):** r34 kept special calendars for dB1/dB2 (start 2026-11-23) and nB1 (start 2026-11-16); r35's run.py recomputed `base.txt` for all. dB1 (aborted at p12) and nB1 (finished, mailed) ran on the wrong calendar; both were re-run from c1 on the r34 calendar (dB1 base −31, nB1 base −38, dB2 pre-set −31). The void dirs are `round35B/dB1_cal`, `nB1_cal`, `nB1_try1` (kept as evidence, profiles deleted); the void nB1 mail is superseded by a replacement mail (both ids in sent.txt). Every other sid starts 2026-10-25 like r34 (checked against round34B base files).
- **Probe nB1p** (r1–r15 of nB1 replayed, p16 with r34's short 🎯 text) isolates B35·D3; evidence in `round35B/probes/`.
- Model slips (not page defects, in each findings.md): early «ثبت می‌کنم»; duplicate asks with the page (dB2 p8, dB3 p25–26); unverified «در توانِ این صفحه نیست» (oB1 p18); low-confidence gap 0.7 (oB1 p23, page refused honestly and the coach corrected itself); non-verbatim past quote (dB3 p9); missed two ✗ in nB1 p8 until p9; missing title/pinned in some early scenarios.
- Outputs: `round35B/<sid>/{findings.md,fields.tsv,DONE}` ×34 (UTF-8 checked), `round35B/PARTS.md` («نسبت به دورِ ۳۴»), `round35B/defects.md`, `round35B/STATE.md`, this file.
