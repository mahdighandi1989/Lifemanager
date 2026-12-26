# Round 36 · Group A — runner hand-back (vs round 35)

**Page:** `/home/user/Lifemanager`, work branch `claude/life-program-flow-diagram-q37jvr`, code at ceb2d851 (bundle `lla.3d7ac27037.js`, dist built, `build.py --check` «in sync»). HEAD is now 0f4e78a4; `git diff --stat ceb2d851 HEAD -- apps frontend app tests` is empty (docs/kit only). **Nothing in the repo was edited, committed or pushed.**

**Ports and processes:** ports 9300–9349, one browser at a time. 22 harness PIDs in `T/round36A/pids.txt` (21 scenarios + tA1 run 1); every one has ended (`kill -0` fails for each). Only those PIDs were killed (via `tools/kill.sh` / `finish.sh`); every profile was deleted.

**Coach replies:** **439/440 fresh** (`tools/fresh.py` vs rounds 31–35). The one non-fresh is s01 p31 «تمدیدِ بیمهٔ خانه در آخرِ سال را هم فرستادم.» — written fresh but word-for-word equal to r35 r32, so it is counted as reused. 440 = 428 coach turns + 9 guard rewrites + 3 referral-advisor replies (tA1). Every scenario ended with `{"exit":true}`.
- **tA1 run 1 was aborted and re-run from scratch** (`T/round36A/tA1_aborted1/run1`): at p4 I sent the gap without `gap.step`, so #101 never waited on step 5 and arm A's shape was unreachable — a runner slip, not the page. Run 2 is the one reported; its replies are all fresh.

**E-mails:** 21 sent, one per scenario, to the owner only; subject «🧭 پولیا · دورِ ۳۶ · <sid> · … · ✅/⚠️/❌», storyboard link, «برای ناظر» footer. Ids in `T/round36A/mail_log.txt`.

## Result
**1 PASS** (pwA2) · **15 S3-only** · **5 S2** · **0 S1**. Round 35: 1 / 13 / 7 / 0.
- Moved S2 ⇒ S3: s02 (A35-2 shape not reached; take-back restored exactly) and s08 (A35-4 FIXED).
- PASS 1/21 — the stop rule (> 26 PASS overall) cannot be met from group A.

| sid | result | coach turns | bucket | fresh | Q total/needed/noise (r35) | top defects |
|---|---|---|---|---|---|---|
| aA3 | S3 | 9 | ≤9 | 9/9 | 1/1/0 (1/1/0) | A34-1, A34-4 (A34-2 NOT REACHED) |
| pwA2 | **PASS** | 8 | ≤9 | 8/8 | 0/0/0 (0/0/0) | — |
| s07 | S2 | 12 | 10–14 | 12/12 | 3/3/0 (3/3/0) | A31-33, A31-31, A35-3 |
| pA1 | S3 | 13 | 10–14 | 13/13 | 1/1/0 (1/1/0) | A26-9 |
| pA2 | S3 | 14 | 10–14 | 15/15 | 1/0/1 (1/0/1) | A33-20, A34-7, A32-3, A34-20, A35-1 |
| pA3 | S3 | 12 | 10–14 | 13/13 | 0/0/0 (0/0/0) | A34-21, A34-22 |
| aA1 | S3 | 10 | 10–14 | 10/10 | 0/0/0 (0/0/0) | A23-19, A31-30 |
| aA2 | S3 | 14 | 10–14 | 14/14 | 0/0/0 (0/0/0) | A32-12, A34-23 |
| aA4 | S3 | 10 | 10–14 | 10/10 | 1/1/0 (1/1/0) | A34-25, A34-8 · A34-24 FIXED held |
| s08 | S3 | 15 | ≥15 | 17/17 | 1/0/1 (1/0/1) | A34-15, A32-3, A31-30, A35-1 · **A35-4, A35-5 FIXED** |
| s05 | S2 | 29 | ≥15 | 29/29 | 8/7/1 (8/7/1) | **A35-4 STILL**, A32-7, A34-19, A35-1 |
| s02 | S3 | 25 | ≥15 | 26/26 | 5/4/1 (6/3/3) | A36-1, A34-11, A32-3, A33-7, A34-8, A31-22, A35-1, A35-3 · A35-2 CHANGED, A34-12 FIXED |
| s09 | S3 | 31 | ≥15 | 32/32 | 6/3/3 (6/3/3) | A36-2, A32-1, A34-6/7/8, A33-3/5, A32-3 |
| s03 | S3 | 23 | ≥15 | 24/24 | 4/3/1 (3/3/0) | **A36-3 (regression, ruling a)**, A36-2, A34-15/7/8, A33-13, A35-1, A31-30 |
| s04 | S3 | 27 | ≥15 | 27/27 | 4/4/0 (4/4/0) | A34-18, A33-16b, A33-17, A34-8 |
| s06 | S2 | 19 | ≥15 | 19/19 | 3/2/1 (2/1/1) | **A36-4**, A36-2, A30-1 (CHANGED), A32-3, A31-30 |
| s10 | S3 | 16 | ≥15 | 16/16 | 5/5/0 (5/5/0) | A32-9, A34-8 |
| pwA1 | S3 | 18 | ≥15 | 19/19 | 0/0/0 (0/0/0) | A31-35 |
| oA1 | S2 | 31 | ≥15 | 31/31 | 6/4/2 (7/5/2) | A31-39, A34-28, A32-3, A34-8 |
| tA1 | S3 | 15 | ≥15 | 18/18 | 2/2/0 (2/2/0) | A34-30 · **A35-6 FIXED** |
| s01 | S2 | 77 | ≥15 | 77/78 | 28/25/3 (29/26/3) | A34-33, A31-17, A36-5, A33-26/27, A31-12, A31-4, A35-9, A36-2 · A35-7 CHANGED, A35-8 FIXED |

## Length buckets
| bucket | scenarios | PASS | coach turns | defects | defects per turn |
|---|---|---|---|---|---|
| ≤9 | 2 | 1 (pwA2) | 17 | 2 | 0.12 |
| 10–14 | 7 | 0 | 85 | 17 | 0.20 |
| ≥15 | 12 | 0 | 326 | 58 | 0.18 |
| **all** | 21 | 1 | 428 | 77 | 0.18 |
Round 35: 77 defects over 436 turns (0.18). Defects = open rows in `defects.md` (one id in one scenario; FIXED rows excluded). Severities: S2 7 rows, S3 70.

## Round-35 defect table (group A)
- **A35-4 (both forms) — split.** s08 p16: take-back of her checked answer («۹−۵=۴، بعد ۹+۴=۱۳» ⇒ ۱۴) now lands («✓ اصلاح شد: حکمِ وارسی: «کنار رفت …» · «حل شد»: «کنار رفت …»»), and p17 «همون ۱۳ درست بود» restores exactly ⇒ **FIXED**. s05 p28: the cross-unit retract inside a practice-log message («جلسهٔ شنبه یک ساعت و نیم نبود، ۸۰ دقیقه بود») still gets «اصلاحت رسید، ولی از آن بخشِ پیامت چیزی در صفحه ثبت نشده بود …» ⇒ **STILL (S2)**. Caveat: my practice_log quote in s05 omitted the leading «سلام.» that the take36 fixture used; the retract itself used the same msg/fix/old as rounds 34–35.
- **A35-2 — CHANGED, still S2 elsewhere.** s02 p23–p24: the take-back reached a correction that *had* been applied ⇒ exact restore, no closed ask, «آره» booked the day; the r35 shape (take-back of a never-applied correction) did not arise there. The same shape rebuilt in s06 (new step c195): the take-back of the pending «۷ ⇒ ۸» was applied as a fresh correction «۸ ⇒ ۷» on her own correct line, with wrong stale proposals «۵۶ ⇒ ۴۹، ۵۰ ⇒ ۴۳» ⇒ **A36-4 (S2)**. Contrast s01 p68: «درآمد همون ۶۰ بود» against a pending ❓ (no coach retract sent) ⇒ nothing changed — correct.
- **A35-1** STILL (s08, s05, s02, s03, pA2) · **A35-3** STILL (s02, s07) · **A35-5 FIXED** (s08 p17) · **A35-6 FIXED** (tA1 p14: «[… «نه» پس گرفته شد] … یادداشتِ پیشینِ «هیچ‌کدام همان نیست» دیگر برقرار نیست.» + re-ask in chat) · **A35-7 CHANGED** (s01 p72: the first «آره، همون ۲۳٫۱۸ درسته» accepted the four proposals and named the remainder «۳۰ میلیون ⇒ ۲۹ میلیون»; no «کدام پیشنهاد؟» ask, so «همه‌شون» needed no answer) · **A35-8 FIXED** (s01: no «↩ خواسته‌ای …» row) · **A35-9** STILL (s01 p71 «عددهای حساب‌شده از «۱۸٫۵ میلیون»: «۲۱٫۹۶ …»»).
- **Older ids — FIXED (held):** A34-5/9, A33-4 (s09), A34-12 (s02), A34-17, A31-27, A30-10 (s03, s04), A34-24 (aA4, oA1), A34-26 (oA1), A34-31/32 (tA1), A34-34/35 (s01).
- **STILL:** A34-1, A34-4 (aA3) · A34-6, A32-1, A33-3, A33-5 (s09) · A34-7 (s09, s03, pA2) · A34-8 (s09, s02, s03, s04, aA4, s10, oA1) · A34-11, A33-7, A31-22 (s02) · A34-15 (s08, s03) · A34-18, A33-16b, A33-17 (s04) · A34-19, A32-7 (s05) · A34-20, A33-20 (pA2) · A34-21, A34-22 (pA3) · A34-23, A32-12 (aA2) · A34-25 (aA4) · A34-28 (oA1, S2) · A34-30 (tA1) · A34-33 (s01, S2) · A32-3 (s06, pA2, s09, s02, s08, oA1) · A31-30 (s06, s08, s03, aA1) · A33-13 (s03) · A31-33, A31-31 (s07) · A32-9 (s10) · A26-9 (pA1) · A31-35 (pwA1) · A23-19 (aA1) · A31-39 (oA1, S2) · A31-17 (S2), A33-26, A33-27, A31-12, A31-4 (s01).
- **CHANGED:** A30-1 (s06 p12: still «مسئلهٔ دوم», but after `prob` c:0 the next plan did not file under the wrong focus ⇒ S2 ⇒ S3; oA1: not seen).
- **NOT REACHED:** A34-2 (aA3).
- **REOPENED-BY-QUARANTINE:** none.

## New regressions vs round 35 (any one blocks main)
1. **A36-3 (S3, s03 p17, page-decided, M36_SHOWN old path).** «همان «پنجشنبه برهانِ کاملشو می‌نویسم» بود؟ انجام شد؟» is back (round 35 had no such ask). Expected by merge36 ruling a; my judgement: **not needed** — two different tasks, and the coach's turn report had seen pl1 and deliberately did not close it.
2. **A36-4 (S2, s06 p15, page-decided) — function-level regression candidate.** Take-back of a pending, never-applied correction: round 35 (s02) gave a closed ask; round 36 rewrites her correct line as a new correction and marks dependants stale with wrong numbers. The kit step is new in s06, so this is «worse than r35» at the function, not on an identical step.
- No other behaviour was worse than in my round-35 runs on the same kit steps.

## Other new defects (A36-*)
- **A36-1** (S3, s02 p26, display): after the (s) re-send landed, a contradictory «صفحه رابطه‌اش را نشناخت» line sits beside the correct 6.3 proposal, and the copy-ask text is cut («۸۰۰ = ۶٫۳ میلیون …»).
- **A36-2** (S3, s09, s03, s06, s01, display): correction-result rows label her result/answer «شرط به حرفِ خودت» and cut values («۸ میلیون ⇐ ۷ میلیون», «میلیون.» ⇐ «هزار.»). These corrections used to be refused; now they land with the wrong label.
- **A36-5** (S3, s01 p75, verify-failed): after both rent corrections were taken back (19 ⇒ 18), the «کارِ پیشینِ تو» ledger kept step 2 «سهمش هم حدودِ ۰٫۳۹ میشه» (computed from 19) as «✓ درست · همه درست», with no ⟳.

**Roots (77 open rows):** page-decided 39 · display 23 · other 11 · verify-failed 3 · model-missed 1. (r35: 45 / 16 / 10 / 4 / 2.)

**Page functions most hit:** stale-engine propagation/proposals (A34-33, A31-39, A31-33, A33-16b/17/20, A32-1, A34-7, A36-1, A35-9) · take36 journal / take-back paths (A35-4 s05, A36-4, A36-5) · correction-result row display (A36-2, A35-1, A35-3) · 📜 line → problem binding (A34-28, A34-15/19/21/25, A34-1/4) · closed accept gate for what=said (A32-3) · «امروز» superseded rows (A33-7, A33-26, A34-8, A31-4) · mind-card evidence (A31-17) · M36_SHOWN old path (A36-3).

## FIELD AUDIT
`fields.tsv` per scenario; merged `T/round36A/fields_all.tsv` (466 rows). expected / sent / verified-by-page / effect-ok:

| field | exp | sent | verified | effect-ok |
|---|---|---|---|---|
| fcast | 13 | 13 | 13 | 13 |
| fcast_verdict | 8 | 8 | 8 | 8 |
| past | 7 | 7 | 6 | 6 |
| plan | 41 | 41 | 40 | 40 |
| plan.every (r) | 1 | 1 | 1 | 1 |
| plan_done | 11 | 11 | 11 | 11 |
| goal_update | 6 | 6 | 6 | 6 |
| retract | 57 | 57 | 51 | 46 |
| guess | 31 | 31 | – | 31 |
| prob (q) | 6 | 6 | 3 | 4 |
| gap / sys_done / sys_fit (tA1) | 3 / 2 / 1 | same | same | same |
| register | 0 | 1 | 0 | 1 |
Notes: retract effect misses = A35-4 (s05), A32-3 closed asks (s06, pA2, s09, s02, s08, oA1), A36-4 (s06), A31-39 (oA1), A31-33 (s07), A33-20/A34-7 (pA2), induced (s) refusal (s02 p25, by design). past miss = s01 p28 «دیروز» (A33-27). prob misses = oA1 p15–p16 (A34-28). Round 35: retract 52/52/49/37, prob 2/2/0/0.

## Arms
- **(q) prob — partial / improved.** s06 p12: prob c:0 removed the wrong focus block and the next plan was not filed under it (held). oA1 p6: prob c:0 carried the 10 ⇒ 12 correction to the handshake statement (held), but p16–p17 the handshake calc and check were still filed in the job dossier (FAILED, A34-28). Round 35: prob had no reader at all.
- **(r) plan.every — HELD** (s06 p17–p18 + clock: every {week,1,«هر دوشنبه»} kept, next occurrence 18 Aban with an occ entry, no «روزش گذشت» row by design).
- **(s) refused take-back then re-send — HELD** (s02 p25 refused «… از همین پیامِ تازه نقل شده بود» ⇒ p26 re-send lands with no question; M36_RETRY).
- **(t) seen «روزش گذشت» row — HELD** (s06: row seen in «امروز», then plan_done, no second ask). s01: rows present but she never referred to them ⇒ not reached there.
- Other arms: l ✓ (s01 p70, no unwanted re-check) · o CHANGED (above) · a/c/j-1/W1 ✓ (oA1 p14–p15, p22–p25; s05; s03; s10) · g ✓ (s05) · i/k ✓ (s04) · k/p ✓ (s06) · tA1 A, B, C/farm/sterr/قاب, lag, build, fit=false, tie ⇒ ask, take-back, closed problem + new piece ✓ · F8 cross-unit FAILED (s05, A35-4) · kit form arms in s01 NOT RUN (kit click/undefined, as r35).

## WATCH
- **FILTER36 W1 (oA1):** «پنج‌شنبه هم رسماً جواب دادم» with `plan_done` on the valid open id pl1 closed with no ask; «باشه» closed nothing and got «… نتوانستم بخوانم … یکی را بنویس»; no stale «پنج‌شنبه» row at the end. The unknown-id path itself was not exercised (my id was valid).
- **FILTER36 D3 (tA1 «بازنگری»):** NOT REACHED — the live lesson turn was ph r, so «بازنگری ۶۷٪ (۱/۱)», same as round 35.
- **FILTER36 W3 / stale-engine wrong dependencies:** the same family shows in A: oA1 «۴۵ ⇒ ۵۴» (A31-39), s07 «۱۶ ⇒ ۱۸، ۱ ⇒ ۳», s06 «۵۶ ⇒ ۴۹، ۵۰ ⇒ ۴۳».
- **A_s03 «همان … بود؟»:** returned at p17, judged not needed ⇒ A36-3.
- **A35-6 (`sys_fit` undo):** FIXED (tA1 p14).
- **dB3, C35-10, C_s22:** belong to other groups; not in group A's kit.
- Coach-only context oddity (not her view): s01 p62 the page's arithmetic line read «۶۰ میلیون − ۲۱.۹۶» with «۲۱٫۹۶ هزار».

## Questions (page closed asks)
**79 total / 65 needed / 14 noise** vs round 35 **80 / 65 / 15**. Changes: s02 5/4/1 (6/3/3), s03 4/3/1 (3/3/0, +A36-3), s06 3/2/1 (2/1/1), oA1 6/4/2 (7/5/2), s01 28/25/3 (29/26/3).

## S3-only / clean
- Clean: pwA2.
- S3-only: aA3, s08, s02, s09, s03, s04, s10, pA1, pA2, pA3, pwA1, aA1, aA2, aA4, tA1.

## Runner slips (class d, all in notes.txt)
s08 p7/p13, s02 p1, s09 p29, s03 p11, pA2 p1, pA3 p5, pwA1 p4, s01 p2 guard rewrites; pA3 p7 prereq quote from an earlier message; oA1 p19 claimed «اصلاح را فرستادم» for a said-correction the page held (corrected p20); s01 p41 double «کدام؟» with the page's own ask, p55 plan.same pl1 where the signing lived on a ⏰ reminder, p72 claimed the page would answer «همه‌شون» (corrected p73); tA1 run 1 gap without step (re-run).

## PARTS «نسبت به دورِ ۳۵»
In `T/round36A/PARTS.md`. One-line: take-back/F8 better (A35-4 s08, A35-5, A35-6 FIXED; s05 still); proposal-accept better (A35-7 CHANGED); prob binding now read but captures still mis-filed (A34-28); recurring plans and seen-row rule new and held; correction rows land but mislabelled (A36-2); take-back of a pending correction now rewrites her line (A36-4); stale coverage (216) and mind-card evidence unchanged.

## Files
- `T/round36A/<sid>/findings.md`, `fields.tsv`, `notes.txt`, `dossier_*.txt`, `DONE` (21 scenarios)
- `T/round36A/defects.md`, `T/round36A/PARTS.md`, `T/round36A/fields_all.tsv`, `T/round36A/PROGRESS.md`, `T/round36A/mail_log.txt`, `T/round36A/pids.txt`
- `T/round36A/tA1_aborted1/run1` (aborted run, kept for the record)
