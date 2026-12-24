# Round 35 · group C · runner hand-back (vs round 34)

Page: work branch 682d62c7, `build.py --check` in sync, dist rebuilt (md5 c7e2fb5f4ffc8bbde1669c20afc4b7da), no ML2 flags, repo not edited. Kit: round-34 group C kit (21 sids; s21 = kit/latest/C/s21), all steps «from r34 kit» + 3 «new» steps in aC3 (c109 arm n, c110–c111 arm o). 21/21 DONE, every scenario ended {"exit":true}, 21 e-mails sent («🧭 پولیا · دورِ ۳۵ · …»), findings.md UTF-8 checked. Folder: T/round35C (SUM.tsv, defects.md, PARTS.md, */findings.md, */fields.tsv).

## 1. PASS / total (strict)
**6 / 21 PASS** (s24, s27, s28, s21, tC1, tC1t) · 5 PARTIAL, S3-only (s26, pC2, pC3, s25, s22) · 10 FAIL on S2 (aC4, aC2, pC1, s29, oC1, aC1, pwC2, aC3, pwC1, s23). r34 group C: 5/21 (s24 PARTIAL ⇒ PASS this round: C34-1 not reached, every formula rendered).

## 2. Severity
S1: 0 (r34 0) · S2 rows: 17 (r34 18) · S3 rows: 53 (r34 44) · 70 rows, 62 unique ids, new C35-1 … C35-13.

## 3. PASS per length bucket, defects per coach turn
| bucket | scenarios | PASS | coach turns | defect rows | defects / turn | r34 |
|---|---|---|---|---|---|---|
| ≤9 | 6 (s24 s27 s28 s21 s26 aC4) | 4 | 29 | 6 | 0.207 | 3 PASS, 0.207 |
| 10–14 | 2 (aC2 pC2) | 0 | 24 | 6 | 0.250 | 0, 0.297 |
| ≥15 | 13 | 2 (tC1, tC1t) | 390 | 59 | 0.151 | 2, 0.142 |
| all | 21 | 6 | 443 | 71* | 0.160 | 5, 0.160 |
(*bucket sums count a scenario's ids once each.) pC1 counted ≥15 this round (15 turns).

## 4. Fresh replies
**443 / 443 fresh** (no ai/rN.txt copied from r34). tC1t: 16 of its 19 replies are same-prompt reuses of my own r35 tC1 replies (logged in reuse.log; T1 twin). Per scenario fresh/total: s24 2/2 · s27 4/4 · s28 6/6 · s21 4/4 · s26 4/4 · aC4 9/9 · aC2 11/11 · pC1 15/15 · pC2 13/13 · pC3 16/16 · s29 15/15 · tC1 20/20 · tC1t 19/19 · s25 25/25 · oC1 25/25 · s22 26/26 · aC1 39/39 · pwC2 44/44 · aC3 61/61 · pwC1 40/40 · s23 45/45.

## 5. Field audit (fields.tsv; exp/sent/page-applied/correct)
check 10/12/12/12 · defer 1/1/1/1 · fcast 8/8/7/7 · goal_update 2/3/3/3 · guess 18/18/18/17 · guess_res 14/14/11/11 · lesson 0/3/0/0 · past 15/16/15/15 · plan 32/32/20/19 · plan_done 4/4/4/4 · practice_log 3/3/3/3 · prereq 12/12/11/11 · prereq_res 18/18/18/18 · prior 21/21/20/18 · prob 4/5/1/0 · result 30/32/28/26 · retract 43/43/41/37 · step 3/3/3/3 · sys_done 2/2/2/2 · sys_fit 3/3/3/3 · taste 0/1/1/1 — total 243/254/222/211. Gaps: plan applied 20/32 (recurring and multi-day plans read as one day, R35-REC); guess_res 11/14 (form guesses can't bind, C34-5); prob 0 (no contract field, arm m); retract 37/41 correct (C25-8, C35-4, C35-10 my msg slip, C34-15).

## 6. Round-34 defect ids of group C
| id | status | where |
|---|---|---|
| **C31-25** (must-check) | **FIXED** | aC3 p32 («آره، فردا و پس‌فردا» books only sister + son) |
| **C25-8** (must-check) | **STILL S2** (1st form); 2nd form not seen | s23 p5 (egg 8⇒9, rests [] ⇒ time-guess verdict reopened); p14 ✏️ sugar/butter left the verdict |
| **C33-17** (must-check) | **CHANGED S2⇒S3** | aC3 p11 (instalment report no longer closes the monthly plan; asks «همان … بود؟ انجام شد؟» instead) |
| C34-8 | FIXED | s29 p8, oC1 p8 |
| C33-7 | FIXED | oC1 |
| C32-5 | FIXED / CHANGED (no wrong number; «بی پیشنهاد») | s23 p19, p24–p25 |
| C34-10, C34-12, C34-17 | FIXED (model side) | s25, aC1 p7, aC3 p6 |
| C32-7 | CHANGED S2⇒S3 (8 still listed as dependent, no number) | s23 p30, p44 |
| C29-14 | CHANGED (base now 30÷22; still recomputes a method-refuted guess) | s23 p15 |
| C31-39 | CHANGED (better: exam forecast got its day ask) | pwC2 p33 |
| C34-5 | CHANGED (guess_res sent; page can't bind form guess) | pC1 |
| C31-14 | CHANGED | oC1 |
| C34-14 | STILL (p8 FIXED, p11 and p42 still) | aC3 |
| C31-45 | **REOPENED** S3 (FIXED in r34) | s25 p18–p21 (coach path differed: chat_invent at p6) |
| C31-18, C33-12, C31-36, C28-14, C29-10, C31-32, C25-15, C31-4, C31-5, C31-7, C26-33, C31-43, C34-11 | STILL S2 | aC1/s23 · pwC2 · pwC2 · pwC1 · pwC1 · aC3/pwC1 · s23 · aC4/aC2/aC3 · aC2 · aC4 · pC1 · s29 · oC1 |
| C32-1, C22-11, C34-2, C32-2, C34-3, C34-4, C31-8, C34-7, C28-7, C31-28, C29-18, C28-4, C31-44, C33-8, C31-49, C22-5, C31-47, C33-9, C28-21, C34-13, C28-5, C34-15, C34-16, C34-18, C31-19, C31-31, C32-17, C30-4, C34-19 | STILL S3 | per defects.md |
| C33-10, C33-11, C33-13, C33-15, C30-16, C32-12 | held | pwC2, pwC1, s23 |
| C34-1, C34-6, C34-9, C34-20 | NOT REACHED | s24, pC2, s25, s23 (my p28 slip) |

## 7. New regressions vs r34 (each blocks main)
- **C35-9** (S3) aC3 p42 — «ماهِ پیش رفتم بانک» ⇒ «📜 … چیزی پرسیده نمی‌شود» and at once «همان «شنبه می‌رم بانک» بود؟ انجام شد؟»; r34 asked nothing here (W3).
- **C35-5** (S3) s22 p25/s173 — ✏️ «۵ آبان ⇒ ۲۵ مهر» moved the plan to a past day, left it undated, and no longer asked «این روز گذشته — کدام روز؟» (r34 did). Path note: this round the coach sent plan.when at p17.
- **C31-45 REOPENED** (S3) s25 p18–p21 — path differed (chat_invent at p6).
No S1 and no S2 regression. C35-10 (S2, pwC1 p30) is new but came from my malformed retract.msg (quoted the current message); the page should have refused it — listed as new, not as regression.

## 8. Arms
- F8: take-back of objection (pwC1 p19 «تأییدِ تو ✓») PASS · take-back of checked answer (s23 p38) PASS · cross-unit (pwC1 p34, only the brother's line stale) PASS · second correction on same datum (s23 p44 PASS; pwC1 p30 FAIL C35-10) · new wording / scale / unit / ignored ❓ / «نه» (s23 p29–p43) PASS · receipt-date retract kills the verdict (s22 p6) PASS.
- (a) pwC2 p3 PASS · (b) s22 p18, aC1 p17, pwC2 p32/p39 PASS · (c) pwC2 p4/p26/p42–p44 PASS · (d) s25, oC1, s22, aC1 ×4, aC3 ×4 PASS (one silent drop C35-6) · (e) aC3 p43 PASS · (f) aC3 p42 CHANGED (C35-9).
- (g) pwC2 p35/p40 PASS · (h) pwC2 p41 PASS · (i) positive s29 p8, oC1 p8 PASS; negative oC1 p20 PASS · (j-a) aC4 p9, tC1 p11, oC1 PASS · (j-b) aC3 «امروز» one row per plan PASS (+C34-16) · (k) aC3 p46, pwC1 p38, s23 p26 PASS · (l) PASS (no number proposed).
- **(m) FAIL** — aC2 p7/p9, s29 p11/p15, aC3 p17: coach sent `prob`; the page has no such contract field and files the turn under the focus problem.
- **(n) PASS** — aC3 p59 (new): take-back of a correction that never existed ⇒ no closed question, no change; the plain reason came from the coach (the page said nothing).
- **(o) PASS** — aC3 p60–p61 (new): «۸۰۰ هزار» twice ⇒ one 📜, no second record, nothing lost.
- **(p) PASS** — aC3 p46, pwC1 p38, s23 p26: exact restore after take35/stale35; (l) no number; S3 label C35-13 in s23.

## 9. Watch
- W1: group A only (not run).
- **W2 (s23)**: seen. A datum edit (eggs 8⇒9) next to a guess she had refuted on method reopened that verdict (C25-8, p5). Dims and diameter edits also recomputed the method-refuted guess «۱٫۷۵» (⇒ ۱٫۵, ⇒ ۱٫۳۶; p10, p15).
- **W3 (aC3 «رفتم بانک»)**: p35 «۲۰ آبان رفتم بانک» ⇒ 📜 only, PASS. p42 «ماهِ پیش رفتم بانک» ⇒ candidate «شنبه می‌رم بانک» offered (plausible: that plan's day 23/30 Aban lies inside last month), but next to «چیزی پرسیده نمی‌شود» (C35-9).
- **R35-REC**: «از اولِ آبان هر ماه ۶ میلیون» is booked as a one-day plan (1 Aban). After two instalments «امروز» still shows «روزش (۱ آبان) گذشت — انجام شد؟ یا روزِ تازه؟». «سرِ برج دوباره ۶ میلیون» (plan.same pl1) gets a separate day ask. S3.
- dB3: group B (not run).
- r34 watch list: C34-14 STILL (aC3 p11/p42) · C34-16 STILL (⏰ missing from plan ids; the id list shows only 10 items) · C34-19 STILL (pwC2 p4, s23 p4) · C33-9 STILL (s22) · C31-47 STILL (s22).

## 10. Page closed questions (total / needed / noise)
r35 **81 / 73 / 8** vs r34 82 / 73 / 9. Per scenario: s24 0/0/0 · s27 1/1/0 · s28 2/2/0 · s21 2/2/0 · s26 4/3/1 · aC4 2/1/1 · aC2 1/1/0 · pC1 2/2/0 · pC2 1/1/0 · pC3 1/1/0 · s29 6/5/1 (r34 7/5/2) · tC1 2/2/0 · tC1t 2/2/0 · s25 3/3/0 (3/2/1) · oC1 4/4/0 (6/5/1) · s22 7/7/0 · aC1 0/0/0 · pwC2 5/4/1 · aC3 23/20/3 (23/22/1: +p11 recurring «انجام شد؟», +p42 candidate) · pwC1 3/2/1 (2/1/1) · s23 10/10/0 (9/9/0). Needed but missing: «کدام شنبه؟» (s22 p8), «۲۵ مهر — کدام روز؟» (s22 p25), «عید» (aC3 p14).

## 11. §10.2 roots and page functions
Roots: page-decided 45 · display 15 · other 5 · verify-failed 3 · model-missed 2 (C35-7 and C35-8, both my slips).
Page functions with the most rows: retract/stale engine (C28-14, C29-10, C31-32, C31-31, C34-18, C35-10, C35-4, C32-7, C30-4, C35-13) · past⇐plan link (C34-14, C35-9, C33-17) · date asks / plan model (R35-REC, C35-5, C31-49, C31-47, C22-5, C31-19, C34-13) · a38 kanoon / dossier (C31-18, C33-12, C25-15) · a27 guards (C34-19, C35-3) · Today / plan-id list (C33-9, C34-16) · 🧭 bar (C31-4, C28-21) · display labels (C34-2, C34-4, C35-1, C35-2, C35-11).

## 12. S3-only and clean
Clean PASS: s24, s27, s28, s21, tC1, tC1t. S3-only: s26 (C32-1, C22-11) · pC2 (C34-7) · pC3 (C28-7) · s25 (C31-44, C31-45, C34-4, C35-3) · s22 (C31-49, C35-4, C22-5, C31-47, C35-5, C33-9).

## 13. PARTS «نسبت به دورِ ۳۴» (full table in round35C/PARTS.md)
Better: C31-25, C34-8, C33-7, C32-5, C33-17, C32-7, C31-39, C29-14 base, C34-14 at aC3 p8, s24 now PASS. Worse: C35-9, C35-5, C31-45. Same: kanoon/dossier (C31-18, C33-12), retract chains (C28-14, C29-10, C31-32, C31-36, C25-8, C25-15), 🧭 and Q1 stage (C31-4/5/7), arm m.

## 14. My own slips (recorded, not page defects unless the page should have caught them)
s22 p9 retract.fix too long ⇒ garbled copy line (C35-4) · pwC2 p5 ✓ with a stale quote (C35-7) · pwC2 p13 sent no gap status (fixed at p14) · pwC2 p29 fcast text that contained its own percent (C35-8, told her) · pwC2 p42 wrong forecast id (repaired at p44) · pwC1 p30 retract.msg taken from the current message (C35-10) · s23 p8 practice logged in the wrong dossier · s23 p28 answered without reading the turn (told her at p29) · `when` set to a verb (pwC2 p27, aC3 p60; the page accepted it) · aC1 p29 and aC4 p5 two questions (the page asked for a rewrite).

## 15. Stop rule
Group C contributes 6 PASS. Round 35 needs >26 PASS overall; whether that holds depends on groups A, B and D.

Processes: none of mine are still running. The only live PID in round35C/pids.txt (30398) is now reused by another group's `tools/PL s01` and was left alone. Profiles were removed by done.sh.
