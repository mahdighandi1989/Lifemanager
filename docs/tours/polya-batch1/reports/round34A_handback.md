# Round 34 · Group A — runner hand-back

**Page:** `/home/user/Lifemanager`, work branch at a94f8a8b. HEAD is 37a8f2d9, and the commits after a94f8a8b touch docs only.
- `build.py --check` said «in sync», and `dist` was built.
- **Nothing in the repo was edited, committed or pushed.**

**Ports and processes:** group A used ports 9300–9349, one browser at a time.
- Every harness PID is in `T/round34A/pids.txt`, and every one has ended. Only those PIDs were killed (by PID via `tools/kill.sh`), and every profile was deleted.
- One PID in the file, 3902 (s10), still answered `kill -0` at the end, but `ps` showed no command for it. The number has probably been reused by an unrelated process, so I left it alone.

**Coach replies:** **428/428 fresh** (`tools/fresh.py` checked them against rounds 31–33). There were 0 reuses, and every scenario ended with `{"exit":true}`.

**E-mails:** 21 sent, one per scenario, to the owner only. Each has the subject «🧭 پولیا · دورِ ۳۴ · …» and the storyboard link. They are logged in `T/round34A/mail_log.txt`.

## Result
**1 PASS** (pwA2) · **11 S3-only** · **9 S2** · **0 S1**.
- Round 33 was 4 PASS / 7 S3 / 9 S2 / 1 S1.
- PASS rate is 1/21. The stop rule (> 20 PASS) is not met for group A.

| sid | result | coach turns | bucket | fresh | Q total/needed/noise | top defects |
|---|---|---|---|---|---|---|
| aA3 | S3 | 9 | ≤9 | 9/9 | 1/1/0 | A34-1..4 |
| pwA2 | **PASS** | 8 | ≤9 | 8/8 | 0/0/0 | — |
| s06 | S2 | 13 | 10–14 | 13/13 | 2/1/1 | A30-1 |
| s07 | S2 | 12 | 10–14 | 12/12 | 3/3/0 | A31-33 |
| pA1 | S3 | 13 | 10–14 | 13/13 | 1/1/0 | A26-9 |
| pA2 | S3 | 14 | 10–14 | 14/14 | 1/0/1 | A33-20, A34-7, A32-3, A34-20 |
| pA3 | S3 | 12 | 10–14 | 12/12 | 0/0/0 | A34-21, A34-22 |
| aA1 | S3 | 10 | 10–14 | 10/10 | 0/0/0 | A23-19, A31-30 |
| aA2 | S3 | 14 | 10–14 | 14/14 | 0/0/0 | A32-12, A34-23 |
| aA4 | S3 | 10 | 10–14 | 10/10 | 2/1/1 | A34-24, A34-25 |
| s09 | S2 | 31 | ≥15 | 31/31 | 6/3/3 | **A34-5 (regression)**, A34-6..9, A32-1, A33-3/4/5, A32-3 |
| s02 | S2 | 22 | ≥15 | 23/23 | 5/3/2 | A33-8, A34-11/12/8, A32-3/4, A33-7, A31-22 |
| s08 | S2 | 15 | ≥15 | 16/16 | 2/0/2 | **A34-13 (regression)**, A34-14/15, A32-3, A31-30 |
| s03 | S3 | 23 | ≥15 | 23/23 | 4/3/1 | **A34-16 (regression, S3)**, A34-15/7, A33-13, A30-10 |
| s04 | S2 | 27 | ≥15 | 27/27 | 4/4/0 | A34-17, A34-18, A33-16b, A33-17, A31-27, A30-10 |
| s05 | S3 | 29 | ≥15 | 29/29 | 8/7/1 | A32-7, A34-19 |
| s10 | S3 | 16 | ≥15 | 16/16 | 5/5/0 | A32-9 |
| pwA1 | S3 | 18 | ≥15 | 18/18 | 0/0/0 | A31-35 |
| oA1 | S2 | 30 | ≥15 | 31/31 | 8/5/3 | A31-39, **A34-26**, A34-28, A34-24/27/29, A32-3, A30-1 |
| tA1 | S2 | 15 | ≥15 | 18/18 | 3/2/1 | **A34-31**, A34-32, A34-30 |
| s01 | S2 | 78 | ≥15 | 81/81 | 31/28/3 | **A34-33 (regression)**, **A34-34**, **A34-35**, A31-17, A33-26/27, A31-12, A31-4, A34-28 |

## Length buckets

| bucket | scenarios | PASS | coach turns | defects | defects per turn |
|---|---|---|---|---|---|
| ≤9 | 2 | 1 (pwA2) | 17 | 4 | 0.24 |
| 10–14 | 8 | 0 | 98 | 18 | 0.18 |
| ≥15 | 11 | 0 | 304 | 58 | 0.19 |
| **all** | 21 | 1 | 419 | 80 | 0.19 |

Notes on the counts:
- **Fresh vs coach turns.** Fresh replies include the guard rewrites (s02, s08, oA1, s01 ×3) and the tA1 advisor replies (p4, p8, p18).
- **Defect count.** Defects are counted as rows in `defects.md`, with FIXED rows excluded; one row is one id in one scenario.

## Round-33 defect table (group A)
- **FIXED:**
  - A33-2 (S1, s09: the save holds after a contest and a reload)
  - A32-2 (s09 p20), A33-1, A33-6 (s02 p21), A31-23
  - A33-9, A33-11, A33-12 (s08)
  - A33-14, A33-15, A31-12 (s03)
  - A33-16 (s04 p25 ⇒ 2.4), A33-18 (s05 p26), A33-22 (pwA1 p10)
  - A33-23 (tA1 p14: «کدام؟» is now asked)
  - A33-24 (s01 p70), A31-14 (the 1.6 part, s01 p67), A31-3 (no pronoun-guard misread in 81 turns)
- **STILL:**
  - s09: A32-1, A33-3, A33-4, A33-5
  - s02: A33-8 (p22), A32-4, A33-7, A31-22
  - A31-30 (s08, s06, aA1)
  - s03: A33-13
  - A30-10 (s03, s04)
  - s04: A31-27, A33-16b, A33-17
  - s05: A32-7
  - A30-1 (s06 S2, oA1 S3)
  - s07: A31-33 (S2), A31-31
  - pA1: A26-9 · pA2: A33-20 · pwA1: A31-35 · aA1: A23-19 · aA2: A32-12
  - oA1: A31-39 (p6, S2)
  - s01: A31-17 (S2), A33-26 (worse: three rows), A33-27, A31-12 (p71), A31-4
- **CHANGED:**
  - A32-3: fixed for fact corrections, but a closed ask remains for what=said corrections (systematic noise in s09, s02, s08, s06, pA2, oA1).
  - A33-10 ⇒ A34-13 (worse).
  - A33-17, A32-9, A32-8.
  - A31-14 ⇒ A34-33 (worse).
  - A31-39 ⇒ A34-26: the wrong value is now written into the record.
- **REOPENED-BY-QUARANTINE:** none.

## New defects and regressions (A34-*; root §10.2 and page function in `defects.md`)

**Regressions:**
- **A34-5** (S2, s09 p25): a stale proposal «۱۶۶۴۰ ⇒ ۱۷۵۴۰», built with old values.
- **A34-13** (S2, s08 p15): unrelated puzzle numbers were marked stale, with 5 wrong proposals.
- **A34-33** (S2, s01 p71): the rent correction 18⇒18.5 made none of the results built on 18 stale (21.96, 0.37, 216, 30).
- **A34-26** (S2, oA1 p11): the wrong «۱۲ × ۹ ÷ ۲ = ۵۴» was written «به تأییدِ خودش («بله»)», with no yes from her.
- **A34-16** (S3, s03 p22).

**Other S2:**
- **A34-17** (s04): a false mind-card claim «۱۱ میلیارد … ۲٫۷۵».
- **A34-28** (oA1): 10 lines from other problems were filed under «جلسهٔ هفتگی», and the «↪» hints are wrong. It shows again in s01 as hints only (S3).
- **A34-31** (tA1 p12): one «نه» about the patent tool was also recorded against «بررسیِ بازار و رقیبان» «به گفتهٔ خودش», a tool she never saw.
- **A34-34** (s01 p72): «دوباره حساب کردم» was read as a request to recheck. An already-corrected line was then told «حکم ماند».
- **A34-35** (s01 p76): after the take-back, the statement went back to 18.5 while the datum says 18.

**S3:** A34-1..4, 6..9, 11, 12, 14, 15, 18..25, 27, 29, 30, 32.

**Roots (80 open rows):** page-decided 53 · display 11 · other 11 · model-missed 3 · verify-failed 2.

**Page functions most hit:**
- stale33 propagation and proposals (A34-5, 13, 16, 26, 33, A31-39, A33-16b/17/20, A31-33, A34-7)
- 📜 line → problem binding (A34-15, 19, 21, 25, 28, A34-3/4)
- the closed accept gate for what=said corrections (A32-3)
- «امروز» superseded rows (A33-7, A33-26, A34-8)
- done-ask beside plan_done (A34-24)
- recheck trigger (A34-34)
- take-back restore (A34-35, A33-8)
- sys_fit binding (A34-31)

## FIELD AUDIT
`fields.tsv` per scenario, all scenarios merged in `T/round34A/fields_all.tsv` (487 rows).

Totals are expected / sent / verified-by-page / effect-ok:

| field | exp | sent | verified | effect-ok |
|---|---|---|---|---|
| fcast | 13 | 13 | 13 | 13 |
| fcast_verdict | 8 | 8 | 8 | 8 |
| past | 9 | 9 | 9 | 8 (s01 p31 ✏️ «دیروز» stays a plan) |
| plan | 39 | 39 | 37 | 37 |
| plan_done | 10 | 9 | 10 | 9 (oA1 p22 left out on purpose for arm j-2) |
| goal_update | 6 | 6 | 6 | 6 |
| retract | 53 | 53 | 50 | 30 |
| guess | 19 | 19 | 5 | 19 |
| register | 2 | 79 | 0 | 79 |
| deadline_done | 0 | 0 | 0 | 0 |

Notes:
- **retract:** most effect-ok misses are the stale/proposal defects above.
- **guess:** verification was checked only where 📜 showed the result.
- **register:** sent by default early on and in s01; it never caused a misread.

## Arms
**F8:**
- **New wording:** held (s09, s03, pA2).
- **Across units:** held (s02 1.6⇒150 cm, s05 1.5 h⇒80 min).
- **Second correction:** held (s09, s03, s01 p73).
- **Take-back of a checked answer:** held (s08); s09 p31 was an honest no-op.
- **Two numbers that are not a correction:** held.
- **Closed ask:** «نه» held (pA1 p13, s01 p70); ignored held (s09 p29).

**New-field arms:**
- **(a)** held: s01 p22/p58/p61/p62, oA1 p13/p20, s05, s09.
- **(b)** held: s01 p59 («الان … ۷۰ درصد» ⇒ no 🎯).
- **(c)** held: oA1 p14/p21, s05.
- **(d)** held: s01 p42/p47/p56, oA1 p22.
- **(e)** held: s01 p57 «(به‌جای ۱۵ آذر)», s02 p22.
- **(f)** the exact «ماهِ پیش رفتم ⟨act⟩ + unbooked plan» shape was NOT reached.
  - s01 p56: the bank plan was booked.
  - s01 p50: a model `plan_done` on an unbooked plan closed it with no ask.

**Arms (g)–(l):**
- **(g)** held: s05 p29.
- **(h)** held: s09 p10, s02 p18, s05 p21, s06, s01 p16.
- **(i)** held: s04 ×5 and s01 p4. The pin did not move on datum corrections.
- **(j)-1 held:** s03 p23, s05 p13, s10 p9, s01 p44/p50.
- **(j)-1 failed:** aA4 p9 and oA1 p14 — `plan_done` was sent and the «… انجام شد؟» ask still appeared (A34-24).
- **(j)-2:** oA1 p22 gave exactly one ask, and it was needed. Its quote spans the wrong clause (A34-29).
- **(k) held:** s08 p16, s04 p16/p25, s01 p70.
- **(k) failed:** s02 p22 (A33-8) and s01 p76 (A34-35).
- **(l) new, held:** s01 p73. Her rewritten step (rebuilt c363) was reached and shown as «دیگر برقرار نیست — بر «۱۸ میلیون و ۵۰۰» بنا بود», with no proposed number.

## Watch list
- **«انجام شد؟» asks:** 4 in total. Needed: 1 (oA1 p22). Noise: 3 (s03 p16, aA4 p9, oA1 p14).
- **A_s01 «⟳ کهنه» on prior-work steps:**
  - p67 held: the 1.6 line was marked with no number.
  - p73 held for arm (l).
  - p71 got no mark at all (A34-33).
- **B33·D18:** no unreported 🎯 in group A.
- **stale33 open ids in group A:**
  - A33-16b: STILL (s04).
  - A31-33: STILL (s07).
  - A33-15: FIXED (s03).
  - A33-10: CHANGED ⇒ A34-13.
  - A33-17: STILL.
  - A33-20: STILL (pA2).
  - A31-39: STILL, and worse ⇒ A34-26.
- **A32-2 residual:** s09 p20 fixed. The s01 statement garble remains (A31-12).
- D_tD1, D_pwD1 and the C/R/B ids are not in group A.

## Questions count
**86 total / 67 needed / 19 noise.** Round 33 was 78 / 68 / 10. The extra noise comes from:
- A32-3 for what=said corrections;
- the stale copy asks in s09 and oA1;
- the done-asks beside `plan_done`;
- s01's superseded rows.

## Clean and S3-only
- **Clean:** pwA2.
- **S3-only:** aA3, s03, s05, s10, pA1, pA2, pA3, pwA1, aA1, aA2, aA4.

## PARTS «نسبت به دورِ ۳۳»
See `T/round34A/PARTS.md`.
- **Better:** saving (A33-2 S1 fixed), 🎯, goal_update, past and the sheet loop.
- **Worse:**
  - stale33: four S2 regressions;
  - 📜 line binding;
  - s01 «امروز» duplicate rows;
  - the s01 take-back.
- **Checkpoint for main:** there are regressions, so it is NOT clean.

## Run notes
- **s01 restart:** the first s01 try failed at p6 because `khane.csv` was missing from the round root. I moved it to `round34A/aborted/s01_try1` and re-ran s01 from scratch.
- **tA1 builds:** the scratch pages were rebuilt from this branch's dist with `tools/mkpage.py`, as `round34A/tA1_build` and `tA1_build3`. Routine notes were injected with `rnote.py` before each reload, as in r33.
- **Coach slips (class d):** recorded per scenario in `notes.txt`. They include:
  - claims made before the page confirmed («باز کردم», «درست شد», «بستم»);
  - a duplicate date question;
  - one two-question reply.
  - The guard caught 5 of these.
- **Kit mismatches:** noted per scenario — answers to r33 questions, and duplicate steps.

## Outputs
All under `T/round34A/`:
- per scenario: `<sid>/findings.md` (UTF-8 checked), `<sid>/fields.tsv`, `<sid>/DONE`;
- `PARTS.md`, `defects.md`, `fields_all.tsv`, `PROGRESS.md`, `mail_log.txt`.

This report is also at `T/reports/round34A_handback.md`.
