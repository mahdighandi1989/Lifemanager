# Round 36 · group C · runner hand-back (vs round 35)

Page: work branch `claude/life-program-flow-diagram-q37jvr`, code ceb2d851 (HEAD c05dacb9 adds docs only; `git diff ceb2d851 HEAD -- apps frontend app` empty), `build.py --check` in sync, dist as built 2026-12-26 03:00 (bundle lla.3d7ac27037.js), no ML2 flags, repo not edited/committed/pushed. Kit: round-35 group C her side (21 sids; s21 = kit/latest/C/s21), every step «from r35 kit», no «new» steps. 21/21 DONE, 21 e-mails sent («🧭 پولیا · دورِ ۳۶ · …»), findings.md + fields.tsv per scenario. Folder: T/round36C (SUM.tsv, defects.md, PARTS.md, PROGRESS.md, */findings.md, */fields.tsv).

## 1. PASS / total (strict)
**3 / 21 PASS** (s24, s21, tC1t) · 10 PARTIAL, S3-only (s27, s28, s26, aC2, pC2, pC3, s29, tC1, s25, s22; s28 is my slip only) · 8 FAIL on S2 (aC4, pC1, oC1, aC1, pwC2, aC3, pwC1, s23).
vs round 35: 6 / 21. Lost: s27 (C36-1, a prompt gap that existed in r35 but was not seen), s28 (C36-2, my slip), tC1 (C36-5, page; path differs). Gained to PARTIAL: aC2, s29 (S2s fixed).
**Group C contributes 3 PASS to the >26 stop rule.**

## 2. Severity
S1 0 (r35 0) · S2 15 rows (r35 17) · S3 47 rows (r35 53) · 62 rows. New ids C36-1 … C36-11 (C36-2, C36-3, C36-7, C36-9 = my slips).

## 3. Length buckets, defects per coach turn
| bucket | scenarios | PASS | coach turns | defect rows | defects/turn | r35 |
|---|---|---|---|---|---|---|
| ≤9 | 6 (s24 s27 s28 s21 s26 aC4) | 2 | 28 | 7 | 0.250 | 4 PASS, 0.207 |
| 10–14 | 3 (aC2 pC1 pC2) | 0 | 39 | 8 | 0.205 | 0, 0.250 |
| ≥15 | 12 | 1 (tC1t) | 373 | 47 | 0.126 | 2, 0.151 |
| all | 21 | 3 | 440 | 62 | 0.141 | 6, 0.160 |
(pC1 is 13 turns this round ⇒ 10–14.)

## 4. Fresh replies
**440 / 440 fresh** (no ai/rN.txt copied from r35; rewrites written fresh). Per scenario: s24 2/2 · s27 4/4 · s28 6/6 · s21 4/4 · s26 4/4 · aC4 8/8 · aC2 12/12 · pC1 13/13 · pC2 14/14 · pC3 16/16 · s29 15/15 · tC1 20/20 · tC1t 19/19 · s25 24/24 · oC1 25/25 · s22 26/26 · aC1 39/39 · pwC2 43/43 · aC3 60/60 · pwC1 40/40 · s23 46/46. s23 was re-run from scratch once: my first p2 rewrite went out empty (tool slip) and she saw two questions; the spoiled run is in round36C/trash_s23a and is not counted.

## 5. Field audit (fields.tsv; exp/sent/page-applied/correct, register excluded)
check 8/8/8/8 · chat_solved 0/7/1/1 · deadline_done 1/1/1/1 · defer 1/1/1/1 · fcast 8/8/8/8 · fcast_verdict 6/6/6/5 · gap 2/9/9/9 · goal_update 2/2/2/1 · guess 19/18/18/17 · guess_res 12/12/12/12 · live_new 3/3/3/3 · past 15/15/15/14 · plan 34/34/34/28 · plan_done 6/6/6/6 · practice_log 2/5/5/5 · prereq 11/11/11/11 · prereq_res 19/19/19/18 · prior 24/24/24/22 · prob 7/15/11/8 · result 26/29/26/26 · retract 50/50/49/33 · start_practice 2/3/1/1 · step 3/3/3/3 · sys_done 3/3/3/2 · sys_fit 5/5/5/4 · chat_invent/chat_lookback/list_add/list_update sent 3/3/3/1 (exp column not filled) — total 269/307/281/247 (r35 243/254/222/211). Gaps: retract 33/49 correct (C28-14, C29-10, C31-31, C34-15, C34-18, C36-9, C36-10, C32-7); plan 28/34 (C34-13, C36-6, C36-8); prob 8/11 (C31-45 s25).

## 6. Round-35 defect ids of group C
| id | status | where |
|---|---|---|
| **C35-9** (must) | **FIXED** | aC3 p41 («ماهِ پیش رفتم بانک» ⇒ «📜 … چیزی پرسیده نمی‌شود», no candidate) |
| **C35-5** (must) | **FIXED** | s22 p25/s170 («این روز (۲۵ مهر) گذشته — کدام روز؟») |
| **C31-45** (must) | **STILL S3** | s25 p18–p22 (prob sent, the chat problem «c:1» stays focus) |
| **C35-10** (must) | **FIXED** | pwC1 p30 (msg from current message ⇒ «این اصلاح انجام نشد: آن تکه از همین پیامِ تازه نقل شده بود»); p31 re-send lands with no question |
| **C33-17** (must) | **NOT SAME PATH; PASS on this path** | aC3 p11 (I sent plan_done ⇒ counted silently, next occurrence; r35 sent past ⇒ «همان … بود؟ انجام شد؟») |
| C25-8 | FIXED | s23 p4 |
| C31-4 | FIXED | aC4 s21, aC2 s13 |
| C31-5, C34-3 | FIXED | aC2 p8–p12 |
| C31-43 | FIXED | s29 p11/p15 |
| C34-20 | PASS (reached this round) | s23 p28 |
| C32-7 | CHANGED S3⇒S2 (path differs) | s23 p21 «۱۰ ⇒ ۱۶» (10 = a datum); p29 as r35 |
| C33-9 | CHANGED | s22 |
| R35-REC | CHANGED (🔁 kept; anchor drifts — C36-8) | aC3 p6/p11/s113 |
| C31-7, C26-33, C34-11, C31-18, C31-36, C33-12, C31-32, C28-14, C29-10, C25-15 | STILL S2 | aC4 · pC1 · oC1 · aC1, s23 · pwC2 · pwC2 · aC3, pwC1 · pwC1 · pwC1 · s23 |
| C32-1, C22-11, C34-2, C35-1, C32-2, C34-4, C31-8, C34-5, C34-7, C28-7, C31-28, C35-2, C29-18, C28-4, C31-44, C33-8, C31-49, C35-4, C22-5, C31-47, C28-21, C35-6, C34-13, C28-5, C34-15, C34-16, C34-18, C31-19, C31-31, C32-17, C30-4, C35-13, C29-14/W2 (C35-12) | STILL S3 | per defects.md |
| C34-14, C33-10, C33-11, C33-13, C33-15, C30-16, C32-5 | held | aC3, pwC2, pwC1, s23 |
| C35-3 | NOT REPRODUCED | s25 p22, aC3 p25–p28 |
| C35-7, C35-8 | my r35 slips, did not recur | pwC2 p5, p28 |
| C34-1, C34-19, C35-11 | NOT REACHED / NOT CHECKED | s24 · pwC2, s23 · pwC1 |

Round-35 regressions of group C: C35-9 FIXED, C35-5 FIXED, **C31-45 still open** ⇒ group C does not clear main.

## 7. New regressions vs r35 (each blocks main unless the coordinator rules it path-caused)
- **C36-5** (S3) tC1 p18–p19: two tied tools ⇒ the page asks which; her «همون بود» (T5) isn't bound; step recorded «از راهِ دیگری». r35 PASS. Path differs by my step title; tC1t with the r35 title PASSes ⇒ title-dependent tool binding.
- **C36-6** (S3) oC1 p25: «هفتهٔ بعد» recurring plan sent with plan.same + when ⇒ no date ask, row «قولِ بی‌تاریخ». r35 asked the date. Coach path differs (plan.same).
- **s23 stale-recompute** (S2, C32-7 + C36-10): «۳ ⇒ ۳ و ۱ سوم ≈ ۳٫۳۳» (p17), «۱۰ ⇒ ۱۶» (p21), «۳٫۷۵ ⇒ ۳٫۳۳» (p25), statement text «۳۰هه» / «۱۵ تان». r35 showed correct numbers or «بی پیشنهاد». Path differs: my fixes carried her suffix («۲۵ در ۳۰ه», «۱۵ تان»; r35 «۲۵ در ۳۰», «۱۵»), my p18 prior replaced step 1's text, and the party problem was a separate live_new. Suggest a replay of those two fixes on the r35 build to settle it.
No S1. No same-path S2 regression found.

## 8. Arms
- **(q)** aC2 p8/p10 PASS (C31-5 FIXED) · s29 p11/p15 PASS (C31-43 FIXED) · s25 p18–p22 FAIL (C31-45: prob sent, not applied).
- **(r)** oC1 PARTIAL (weekly rule kept; no next day/ask — C36-6) · aC3 PARTIAL (monthly 🔁 kept and both occurrences counted silently, but next occurrence 4 آذر / 4 دی instead of 1st, plus a separate «۱ دی — درست است؟» row — C36-8).
- **(s)** pwC1 p30–p31 **PASS**: refused for «پیامِ فعلی» with a plain reason ⇒ re-sent with her earlier phrase, same fix ⇒ landed, no question, ledger stale (D2 PASS). A second instance (7 mm) failed on my bad fragment (C36-9); the page's refusal and its plain «اصلاحِ «۷ میلی‌متره» انجام نشد» line beside the landed one are correct (D1 second half PASS); D1 «۱۰۰ ⇒ ۲۱۰» NOT REACHED.
- **(t)** s22 p23–p24 **PASS** (seen «روزش گذشت — انجام شد؟» row; next message counted as asked).
- (a) pwC2 p3 · (b) pwC2 p31/p38, s22 · (c) pwC2 p5/p41/p42 · (d) aC3 p8/p20/p34, oC1 ×2, s25 p11, aC1 ×4 (one silent drop C35-6) · (e) aC3 p42 · (f) aC3 p41 · (g) pwC2 p34/p39 · (h) pwC2 p40 · (i) s29 p8, oC1 (+/−) · (j-a) aC4 p8, tC1 p11, tC1t p11, oC1 · (k)/(p)/(l) aC3 p45, pwC1 p38, s23 p26 (+C35-13 label) · (n) aC3 p58 · (o) aC3 p59–p60 — all PASS except as noted. F8 forms in pwC1/s23/aC3 PASS except the stale-engine rows.

## 9. Watch
- **C35-10 re-send «۱۰۰ ⇒ ۱۸۰»** (pwC1 p31–p32): appeared. With the data as the page held it (3 ha, 6 mm — the 7 mm never landed, my slip C36-9) 180 is the right value, but the base is stale («۱۰۰ … با «۳ هکتار» به‌جای «۲ هکتار»» — C28-14) and the same line still fabricates area-scaled dependents «۵۴ میلیون ⇒ ۶۰ میلیون، ۱۲ ⇒ ۱۸، ۵۲ ⇒ ۵۸» (C29-10). 210 was not reachable.
- **C_s22 «کدام روز؟»** (date36): seen at s22 p25, correct.
- **FILTER36 watch items**: `reports/fix36/merge36_filter.md` is not present under T/reports in my checkout, so I watched only the items RUNNER36 names. D3 (credited review answers in aC1) not audited separately — NOT CHECKED.
- A_s03, A35-6, dB3: other groups (not run here).
- W2 (s23): datum edits still recompute the method-refuted guess «۱٫۷۵» (⇒ ۱٫۵, ⇒ ۱٫۳۶; S3), but the egg edit no longer reopens the refuted time guess (C25-8 FIXED).
- W3 (aC3): p34 «۲۰ آبان رفتم بانک» and p41 «ماهِ پیش رفتم بانک» ⇒ 📜 only. PASS.

## 10. Page closed questions (total / needed / noise)
r36 **82 / 77 / 5** vs r35 81 / 73 / 8. Per scenario: s24 0/0/0 · s27 1/1/0 · s28 2/2/0 · s21 2/2/0 · s26 4/3/1 · aC4 2/1/1 · aC2 0/0/0 (1/1/0) · pC1 2/2/0 · pC2 1/1/0 · pC3 1/1/0 · s29 6/5/1 · tC1 3/3/0 (2/2/0) · tC1t 2/2/0 · s25 3/3/0 · oC1 3/3/0 (4/4/0) · s22 8/8/0 (7/7/0) · aC1 0/0/0 · pwC2 6/5/1 (5/4/1) · aC3 25/24/1 (23/20/3: C35-9 and p11 «انجام شد؟» gone) · pwC1 2/2/0 (3/2/1) · s23 9/9/0 (10/10/0). Needed but missing: «عید» (aC3 p14, C31-19), the date of oC1's weekly plan (C36-6), value-less denials «۸۰۰ نیست»/«۳۰۰ نیست» (C31-32).

## 11. §10.2 roots and page functions
S2 roots: page-decided 13 (C31-7, C34-11, C31-18 ×2, C31-36, C33-12, C31-32 ×2, C28-14, C29-10, C25-15, C32-7, C36-10) · other 1 (C26-33) · model-missed 1 (C36-9). S3 roots per findings: page-decided majority; display (C34-2, C35-1, C34-4 ×3, C28-7, C35-2, C22-5, C28-21, C28-5, C30-4, C35-13); verify-failed (C29-18, C31-44); other (C31-8, C34-7); model-missed (C36-2, C36-3, C36-7).
Page functions with most rows: stale-recompute / retract engine (C28-14, C29-10, C31-32, C31-31, C34-18, C32-7, C36-10, C36-11, C30-4, C35-13, C35-4) · a38 kanoon/dossier (C31-18, C33-12, C25-15) · plans/dates (C34-13, C36-6, C36-8, C31-19, C31-49, C31-47, C22-5, C33-9) · plan-id list (C34-16) · tool binding (C36-5) · prob (C31-45) · 🧭/labels (C31-7, C28-21, C34-2, C34-4, C35-1, C35-2).

## 12. S3-only and clean
Clean PASS: s24, s21, tC1t. S3-only: s27 (C36-1) · s28 (C36-2, my slip) · s26 (C32-1, C22-11) · aC2 (C32-2, C34-4, C36-3) · pC2 (C34-7) · pC3 (C28-7) · s29 (C31-28, C35-2, C29-18, C28-4, C36-4) · tC1 (C36-5) · s25 (C31-44, C31-45, C34-4) · s22 (C31-49, C35-4, C22-5, C31-47, C33-9).

## 13. PARTS «نسبت به دورِ ۳۵» (full table: round36C/PARTS.md)
Better: past⇐plan (C35-9), ✏️ to a past day (C35-5), current-message retract + re-send (C35-10, retry36), retract⇐guess verdict (C25-8), 🧭 after a result (C31-4), prob filing in aC2/s29 (C31-5, C31-43), lookback binding (C34-3), recurring plans now kept as 🔁. Worse (candidates, paths differ): tool tie-break (C36-5), oC1 date ask (C36-6), s23 recompute numbers (C36-10/C32-7). Same: value-less denial (C31-32), stale base / fabricated dependents (C28-14, C29-10), kanoon/dossier (C31-18, C33-12, C25-15), forecast «۷ یا ۸؟» (C34-13), plan-id cap (C34-16), C31-45.

## 14. My own slips (not page defects unless the page should have caught them)
s27 p3 register «تو» (back to «شما» at p4) · s28 p2 restated guess not re-sent (C36-2) · aC2 p12 promised gap not sent (C36-3) · aC1 p8 pid placeholder «PID» (page fell back correctly) · s22 p8 long retract fix (C35-4) · s25 p5 prereq_res for a closed pq1 (rejected harmlessly) · pwC2 p4 fcast_verdict inside coach_state (re-sent as action p5) · oC1 p7 recurring plan for a next-session promise · aC3 p14 no goal_update (C36-7) · pwC1 p30 «اصلاحت را فرستادم» before the page refused (corrected at p31) · pwC1 p31 fragment from the rewritten statement (C36-9) and p32 re-send against the prompt's «ask her» instruction · s23 p2 empty rewrite (whole run redone) · s23 p10/p17 fixes with her suffix · s23 p17 prob «pb_l_PLACEHOLDER» · s23 p18 prior quoting «آره» replaced step 1's text · several mistyped mail ids in done.sh (mail.sent rewritten with the real Gmail ids) · tC1 e-mail first said FAIL/S2, revised to PARTIAL/S3 after the tC1t comparison (noted in its mail.sent/findings).

## 15. Stop rule and processes
Group C: 3 PASS (r35 6). Round 36 needs >26 overall; that depends on groups A, B and D, and group C pulls the total down by 3 vs r35.
Processes: none of mine still running (every PID in round36C/pids.txt is dead; all harness.pid dead); browser profiles removed.
