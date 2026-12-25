# Round 35 · Group A — runner hand-back

**Page:** `/home/user/Lifemanager`, work branch at 682d62c7. HEAD is 26bac33d, and the commits after 682d62c7 touch docs only.
- `build.py --check` said «in sync», and `dist` was built (bundle `lla.d85279f360.js`).
- **Nothing in the repo was edited, committed or pushed.**

**Ports and processes:** group A used ports 9300–9349, one browser at a time.
- All 21 harness PIDs are in `T/round35A/pids.txt`, and every one has ended (`kill -0` fails for each).
- Only those PIDs were killed (by PID via `tools/kill.sh` / `finish.sh`), and every profile was deleted.

**Coach replies:** **439/439 fresh** (`tools/fresh.py` checked them against rounds 31–34). There were 0 reuses, and every scenario ended with `{"exit":true}`.

**E-mails:** 21 sent, one per scenario, to the owner only.
- Each has the subject «🧭 پولیا · دورِ ۳۵ · …», the storyboard link and a «برای ناظر» footer.
- Message ids are in `T/round35A/mail_log.txt`.

## Result
**1 PASS** (pwA2) · **13 S3-only** · **7 S2** · **0 S1**.
- Round 34 was 1 PASS / 11 S3 / 9 S2 / 0 S1.
- PASS rate is 1/21. The stop rule (> 26 PASS overall) cannot be met from group A.

| sid | result | coach turns | bucket | fresh | Q total/needed/noise (r34) | top defects |
|---|---|---|---|---|---|---|
| aA3 | S3 | 9 | ≤9 | 9/9 | 1/1/0 (1/1/0) | A34-1/2/4 (A34-3 FIXED) |
| pwA2 | **PASS** | 8 | ≤9 | 8/8 | 0/0/0 (0/0/0) | — |
| s06 | S2 | 13 | 10–14 | 13/13 | 2/1/1 (2/1/1) | A30-1, A32-3, A31-30 · arm m FAILED |
| s07 | S2 | 12 | 10–14 | 12/12 | 3/3/0 (3/3/0) | A31-33, A31-31 |
| pA1 | S3 | 14 | 10–14 | 14/14 | 1/1/0 (1/1/0) | A26-9 |
| pA3 | S3 | 13 | 10–14 | 13/13 | 0/0/0 (0/0/0) | A34-21, A34-22 (CHANGED) |
| aA1 | S3 | 10 | 10–14 | 10/10 | 0/0/0 (0/0/0) | A23-19, A31-30 |
| aA2 | S3 | 14 | 10–14 | 14/14 | 0/0/0 (0/0/0) | A32-12, A34-23 |
| aA4 | S3 | 10 | 10–14 | 10/10 | 1/1/0 (2/1/1) | A34-25 (CHANGED), A34-8 · A34-24 FIXED |
| pA2 | S3 | 18 | ≥15 | 18/18 | 1/0/1 (1/0/1) | A33-20, A34-7, A32-3, A34-20 |
| s09 | S3 | 32 | ≥15 | 32/32 | 6/3/3 (6/3/3) | A32-1, A34-6/7/8, A33-3/5, A32-3, A35-1 · A34-5/9 FIXED |
| s02 | S2 | 25 | ≥15 | 25/25 | 6/3/3 (5/3/2) | **A35-2**, A34-11/12/8, A32-3, A33-7, A31-22, A35-1/3 |
| s08 | S2 | 16 | ≥15 | 16/16 | 1/0/1 (2/0/2) | **A35-4**, A35-5, A34-15, A32-3, A31-30, A35-1 |
| s03 | S3 | 24 | ≥15 | 24/24 | 3/3/0 (4/3/1) | A34-15/7/8, A33-13, A35-1 · A34-16 FIXED |
| s04 | S3 | 27 | ≥15 | 27/27 | 4/4/0 (4/4/0) | A34-18, A33-16b, A33-17, A34-8 · A34-17 FIXED |
| s05 | S2 | 32 | ≥15 | 32/32 | 8/7/1 (8/7/1) | **A35-4 (regression)**, A32-7, A34-19, A35-1 |
| s10 | S3 | 16 | ≥15 | 16/16 | 5/5/0 (5/5/0) | A32-9, A34-8 |
| pwA1 | S3 | 18 | ≥15 | 18/18 | 0/0/0 (0/0/0) | A31-35 |
| oA1 | S2 | 31 | ≥15 | 31/31 | 7/5/2 (8/5/3) | A31-39, A34-28, A32-3, A30-1 · A34-26/24 FIXED · arm m FAILED |
| tA1 | S3 | 15 | ≥15 | 18/18 | 2/2/0 (3/2/1) | A34-30, A35-6 · A34-31/32 FIXED |
| s01 | S2 | 79 | ≥15 | 79/79 | 29/26/3 (31/28/3) | **A35-7**, A34-33 (CHANGED), A31-17, A33-26/27, A31-12, A31-4, A34-28, A35-8/9 · A34-34/35 FIXED |

pA2 moved from the 10–14 bucket in round 34 to ≥15 this round, because its run had 18 turns.

## Length buckets

| bucket | scenarios | PASS | coach turns | defects | defects per turn |
|---|---|---|---|---|---|
| ≤9 | 2 | 1 (pwA2) | 17 | 3 | 0.18 |
| 10–14 | 7 | 0 | 86 | 14 | 0.16 |
| ≥15 | 12 | 0 | 333 | 60 | 0.18 |
| **all** | 21 | 1 | 436 | 77 | 0.18 |

Round 34 was 80 defects over 419 turns, or 0.19 per turn.

Notes on the counts:
- **Turns** are the counts from `fields.py`.
- **Fresh** also includes the advisor replies (tA1 ×3) and the guard rewrites.
- **Defects** are counted as rows in `defects.md`, with FIXED rows excluded; one row is one id in one scenario.

## Round-34 defect table (group A)
- **FIXED:**
  - A34-3 (aA3)
  - A34-5 (regression; s09 p25, no stale proposal) and A34-9 (s09)
  - A34-16 (regression; s03)
  - A34-17 (s04)
  - A34-24 (aA4 p9, oA1 p14 / p23: no «انجام شد؟» beside `plan_done`)
  - **A34-26** (regression; oA1 p11: «۵۴» is no longer written «به تأییدِ خودش»)
  - **A34-31** (tA1 p12: the «نه» stayed on «جستجوی پیشینهٔ اختراع», and «بررسیِ بازار و رقیبان» was asked separately)
  - A34-32 (tA1 p12: the tool is named and the earlier «رسید» is retracted)
  - **A34-34** (s01 p69: her rewritten calc was not re-checked «به درخواستِ خودت»)
  - **A34-35** (s01 p73: after the take-back, the statement is back to «… اجاره الان ۱۸ میلیونه …»)
  - Older: A33-2, A33-4 (s09), A32-4 (s02), A30-10 (s03, s04), A31-27 (s04)
- **STILL:**
  - aA3: A34-1, A34-2, A34-4
  - s09: A34-6, A32-1, A33-3, A33-5
  - A34-7 (s09, s03, pA2)
  - A34-8 (s09, s02, s03, s04, aA4, s10)
  - s02: A34-11, A33-7, A31-22
  - A34-15 (s08, s03), A34-18 (s04), A34-19 (s05), A34-20 (pA2), A34-21 (pA3), A34-23 (aA2)
  - A34-28 (oA1 S2, s01 S3), A34-30 (tA1)
  - A32-3 (s06, pA2, s09, s02, s08, oA1)
  - A31-30 (s06, s08, aA1)
  - s03: A33-13
  - s04: A33-16b («۲ ⇒ ۳»), A33-17
  - s05: A32-7
  - A30-1 (s06 S2, oA1 S3)
  - s07: A31-33 («۱۶ ⇒ ۱۸، ۱ ⇒ ۳»), A31-31
  - s10: A32-9
  - pA1: A26-9 · pA2: A33-20 · pwA1: A31-35 · aA1: A23-19 · aA2: A32-12
  - oA1: A31-39 («۴۵ ⇒ ۵۴», S2)
  - s01: A31-17 (S2), A33-26, A33-27, A31-12, A31-4
- **CHANGED:**
  - A34-12 (s02)
  - A34-22 and A34-25 are now page-decided «داده» rows.
  - A34-33 (s01 p68): it went from «none of the results built on 18 became stale» to «all except ۲۱۶ میلیون». It is still S2.
- **NOT REACHED:**
  - A34-13 and A34-14 (s08)
  - A33-8 (s02)
  - A34-27 and A34-29 (oA1: the guard did not misfire, and j-2 was not run)
- **REOPENED-BY-QUARANTINE:** none.

## New regressions (any one blocks main)
1. **A35-4** (S2, verify-failed). This is a take35 journal / `retractApply` lookup.
   - **s05 p30:** the identical retract («جلسهٔ شنبه ۹ آبان یک ساعت و نیم طول کشید» ⇒ ۸۰ دقیقه) was applied in round 34. It now gets «چیزی ثبت نشده بود».
   - **s08 p15:** the same root. A take-back of her checked answer, quoting the exact substring «۹−۵=۴، بعد ۹+۴=۱۳», got the false «چیزی در صفحه ثبت نشده بود». The calc was filed under the other problem (A34-15).
2. **A35-2** (S2, candidate; s02 p23–p24). A take-back of a correction that was never applied got the closed ask «❓ اصلاحِ «۲ تا میله» به «۳ تا میله»؟», when take35 says it should be refused.
   - The ask sat next to the date ask, so her «آره» bound to neither: «❓ «آره» ِ تو جوابِ کدام پرسش بود؟».
   - In round 34 the same «آره» booked the day, but through a different upstream path.

## Other new defects (A35-*)
- **A35-7** (S2, s01 p72, page-decided: proposal-accept reader). The page asked «؟ کدام پیشنهاد را پذیرفتی؟» over five proposals with the same value, and she answered «همه‌شون؛ ۲۳٫۱۸ و ۰٫۳۹». The page wrote nothing back: no accept, no refusal, no re-ask. This is arm (o).
- **S3:**
  - A35-1: 📜 correction rows show «اصلاح شد» for corrections that are pending or were not applied (s09, s02, s08, s03, s05). This was already present in round 34.
  - A35-3: a bidi garble, «۴ میلیون و ۶ ⇐ ۵۰۰» (s02).
  - A35-5: her true «۹ + ۵ = ۱۴» was marked stale after a no-op take-back (s08).
  - A35-6: the take-back of a page-bound «نه» was not seen (tA1 p14). In round 34 the page wrote «… «نه» پس گرفته شد» and asked. Here the upstream differs: the page itself bound her «نه» to its own ❓. The coach covered it in chat.
  - A35-8: «باشه، جمعه پیگیری کن» both booked the plan and left «↩ خواسته‌ای که گذاشتی برای بعد» (s01).
  - A35-9: the stale list labels 18-based numbers as «از ۱۸٫۵», and the ask says «هر دو» for five proposals (s01).

**Roots (77 open rows):** page-decided 45 · display 16 · other 10 · verify-failed 4 · model-missed 2.

**Page functions most hit:**
- take35 restore / journal lookup (A35-4, A35-2, A35-5, A34-18)
- stale35 propagation and proposals (A34-33, A31-39, A31-33, A33-16b/17/20, A32-1, A34-7)
- 📜 line → problem binding (A34-15, 19, 21, 25, 28, A34-1/2/4)
- the closed accept gate for what=said corrections (A32-3)
- «امروز» superseded rows (A33-7, A33-26, A34-8)
- the proposal-accept reader (A35-7)
- mind card evidence (A31-17)

## FIELD AUDIT
`fields.tsv` per scenario, all scenarios merged in `T/round35A/fields_all.tsv` (454 rows).

Totals are expected / sent / verified-by-page / effect-ok:

| field | exp | sent | verified | effect-ok |
|---|---|---|---|---|
| fcast | 14 | 14 | 13 | 13 |
| fcast_verdict | 8 | 8 | 8 | 8 |
| past | 8 | 8 | 6 | 6 |
| plan | 41 | 41 | 39 | 38 |
| plan_done | 11 | 11 | 10 | 10 |
| goal_update | 6 | 6 | 6 | 6 |
| retract | 52 | 52 | 49 | 37 |
| guess | 32 | 32 | 10 | 31 |
| register | 1 | 2 | 0 | 2 |
| prob (arm m) | 2 | 2 | 0 | 0 |

Notes:
- **retract:** the effect-ok misses are A35-4 (s05, s08), A31-39 / A32-3 (oA1), A31-33 (s07), A33-20 / A34-7 (pA2), A35-2 (s02) and s06.
  - In s01 the rows count as effect-ok, but A34-33 left «۲۱۶ میلیون» unmarked.
- **past:** both misses in s01 are coach slips (class d):
  - p40 sent an ISO `when` instead of her words;
  - p30 is the ✏️ «دیروز» case, A33-27.
- **guess:** verification was checked only where 📜 showed the result.
- **prob:** the prompt contract has no `prob` field, and `src/` has no coach_state reader for it. The prob I sent in s06 and oA1 had no effect.

## Arms
**(m) prob field — FAILED (s06, oA1 p6).**
- The prompt has no `prob` contract, and a grep of `apps/learning-architecture/src` finds no coach_state `prob` reader and no A34-28 fix.
- A turn about problem 1 while problem 2 was in focus stayed misfiled, and oA1's dossiers still mix three problems (A34-28 STILL).
- The bind35 ruling «prob carries the problem» is not in this build.

**(n) take-back the page cannot confirm — mixed.**
- **Held:**
  - pwA1 p10: «رد ⇒ پس گرفته شد», with no ask.
  - s01 p67: «باشه — «۶۰ میلیون» همان ماند؛ چیزی عوض نشد», with no new ask.
- **FAILED:** s02 p23 (A35-2, closed ask).
- **Opposite failure:** s05 and s08 (A35-4). A confirmable take-back was refused as «nothing recorded».

**(o) the same value accepted twice — FAILED (s01 p71–p72, A35-7).**
- The page asked which of five equal-valued proposals she meant, and then did not read her «همه‌شون».

**(p) arm (k) again — mixed.**
- **Held:**
  - s04 p16/p25.
  - s01 p67 (paint 2.7 ⇒ 2.4: exact, «۲ نشانِ ⟳ کهنه … برداشته شد»).
  - s01 p73 (19 ⇒ 18: statement and datum restored).
- **FAILED:** s05 p30 and s08 p15 (A35-4).
- **(l) was re-run in s01 p70:**
  - Her rewritten 22.57 / 0.38 were marked stale.
  - This round the page proposes numbers (23.18, ≈0.39, 29), where round 34 proposed none.
  - All of them are correct, but RUNNER35 (p) asks that «(l) proposes no number». **(l) is CHANGED:** it now proposes correct numbers.

**Other arms:**
- **(a)** held: s01 ×4, oA1 ×2, s05.
- **(b)** held: s01 p56.
- **(c)** held: oA1 p14/p22, s05.
- **(d)** held: s01 p45/p53, s09, aA4, s03, s04.
- **(e)** held: s01 p53.
- **(f)** held: s01 p48 (`plan_done` on unbooked pl15).
- **(g)** held: s05.
- **(h)** held: s01 p15, s05, s09.
- **(i)** held: s04.
- **(j)-1** held: aA4, oA1 p14/p23, s01 p42/p48, s03, s05, s10.
- **(j)-2:** not run.
- **F8:** new wording, across units, second correction (s01 p70) and the «نه» to a closed ask (pA1) all held.
- **tA1 routine arms A, B, C, farm, sterr, frame and lag:** all held.

## Watch list
- **W1 (A_oA1 t63–64): held.**
  - With `plan_done` for «پنج‌شنبه رسماً جواب دادم», no «انجام شد؟» appeared.
  - The only ask was the needed one for the ambiguous day of the new plan: «همین امروز یا جمعهٔ بعد (۸ آبان)؟».
  - Her «باشه» closed nothing. The page answered «… «باشه» را به یکی از دو روز نتوانستم بخوانم … یکی را بنویس».
- **W2 (C_s23), W3 (C_aC3) and dB3 (group B):** not in group A.
- **R35-REC (recurring plans):** no explicit «هر ماه» plan in group A.
  - s01's monthly «سرِ برج» rent was booked as a one-off day.
  - Her second mention, in the next month, made a second row («اجارهٔ ماهِ اول …» unconfirmed beside «سرِ برج اجارهٔ این ماه …» booked).
  - There is no notion of recurrence. It is counted under A33-26.
- **Round-34 watch list:**
  - «انجام شد؟» asks: 0 noise (round 34: 3).
  - A_s01 «⟳ کهنه»: p64 held, p70 held, and p68 marked all but «۲۱۶».
  - B33·D18: no unreported 🎯.
  - stale ids: A33-16b, A31-33, A33-17, A33-20 and A31-39 are STILL; A34-26 is FIXED.

## Questions count
**81 total / 65 needed / 16 noise.** Round 34 was 86 / 67 / 19.
- The drops come from tA1, oA1, aA4, s08 and s03.
- s02 is +1 noise, from the A35-2 ask.
- The remaining noise is A32-3 (what=said), the stale copy asks in s09 and oA1, and the superseded rows in s01.

## Clean and S3-only
- **Clean:** pwA2.
- **S3-only:** aA3, pA1, pA2, pA3, aA1, aA2, aA4, s09, s03, s04, s10, pwA1, tA1.
  - Round 34 → 35, s09, s04 and tA1 moved from S2 to S3, and s05 moved from S3 to S2 (A35-4).

## Two need maps
Each scenario's findings.md has both maps.
- **Unmet system needs:**
  - take35 must find an applied correction (s05, s08) and refuse plainly when there is none (s02).
  - The proposal-accept reader must read «همه‌شون» (s01).
  - `prob` binding (oA1).
  - «امروز» needs one row per task (s01).
- **Unmet person needs:**
  - Her take-back was answered «nothing was recorded» (s05, s08).
  - Her «همه‌شون» got no answer (s01).
  - The wrong «۵۴» is still proposed (oA1).

## Arithmetic exactness
Every scenario's numbers were re-derived in its findings.md.
- All page proposals in s01 were correct: 22.57, 0.376, 29.5, 23.18, 0.386, 29.
- oA1's «۵۴» is wrong; the right value is 66.
- No unflagged coach arithmetic error.

## Kit and coach notes
- **s06:** the form arms (c12–c27) were NOT RUN. I registered the problem as practical, so the form demanded data effects.
- **s01:** the kit's form steps (c43, c45, c49, c60, c77) failed on «click undefined».
- **Kit mismatches:** answers written for earlier rounds' questions turned up in s01, oA1, tA1 and s02.
- **Coach slips (class d)** are listed in each `notes.txt`:
  - two-question rewrites;
  - premature «فرستادم / ثبت کردم» claims;
  - duplicate «کدام؟» asks;
  - s01 p52 `same` sent empty;
  - s07 retract msg not her words;
  - pwA1 chat_lookback on a live pid.

## PARTS «نسبت به دورِ ۳۴»
See `T/round35A/PARTS.md`.

**Checkpoint answer for main:** not clean.
- There is a take35 regression (A35-4).
- Arms (m), (n) and (o) failed. The bind35 `prob` field is absent from this build.

## Files
- `T/round35A/<sid>/` for each of the 21 scenarios, holding `findings.md`, `fields.tsv`, `fov.tsv`, `notes.txt` and `DONE`.
- `T/round35A/defects.md`, `T/round35A/PARTS.md`, `T/round35A/fields_all.tsv`, `T/round35A/mail_log.txt`, `T/round35A/PROGRESS.md`.
