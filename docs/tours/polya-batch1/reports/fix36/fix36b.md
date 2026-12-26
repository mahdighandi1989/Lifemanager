# fix36b — the FILTER36 defects on merge36 (D1, D2, D3, W1) — card

## ▶ RESUME
- Branch `fix36b` (worktree S/wt_fix36b, S = the session scratchpad), from origin/merge36 3eadec08. Pushed: `fix36b` only.
- Builds: base = S/fix36b/base.html (3eadec08, bundle lla.66242b3870.js = merge36 h5); work builds S/fix36b/h*.html. Probes S/fix36b/probe/, logs S/fix36b/logs/.
- **Step 1 DONE (code 2d28c46c, test 7d976fd3).** Code for D1/D2/D3/W1 in src (a27, a45, a41), flags `FX36_RETRY`, `FX36_LEDGER`, `FX36_REVB`, `FX36_PDONE` (unset = fix ON). Test `tests/test_tour1_r36_fix36b.js`.
- Final build = S/fix36b/final.html (md5 8c638b97…, bundle lla.3d7ac27037.js; src = 2d28c46c).
- `test_tour1_r36_fix36b.js`: base (3eadec08 build) **13/21 red** (every D1/D2/D3/W1 id check; the passing 8 are look-alikes and flag sides); final **NO ERRORS (21 checks)** (logs S/fix36b/logs/t_base.log, S/fix36b/pb/test_tour1_r36_fix36b.log).
- **Step 2 RUNNING (since 12-25 23:23 UTC):** pass-B page-test set (65 + new test, 2 lanes, `S/fix36b/lanes.sh`, logs + status in S/fix36b/pb/) and the r31 whole-tour dump `--jobs 3` into S/fix36b/NEW112 (log S/fix36b/NEW112.log).
- **Step 3 DONE:** whole-tour dump S/fix36b/NEW112 (12-25 23:23 – 12-26 ~00:55 UTC, `--jobs 3`, 112/112, unmatched ≠ 0 only A_s01 1 and B_tB1z 1, as in base); diff vs S/m36/NEW112 = **337 changed turns in 30 runs, 0 unexplained** (table below); flags-on dump S/fix36b/OFFq of the 30 runs for attribution; closed questions **257 ⇒ 257**.
- **Step 4 DONE:** docs (WORKLOG 210 / PROGRESS 207 / HANDBOOK §12 145, AUDIT_LOG, REMOVAL_CANDIDATES `FX36_*`, experiences `model-reports-state-page-validates` update); `build.py --check` in sync; docs gate 14 passed.
- **RUNNING:** pass-B page-test set on final.html (5 lanes from 01:19 UTC; status S/fix36b/pb/status.txt). **Next:** when the queue is empty, fill the gates table below; any red ⇒ fix, rebuild, rerun that test + the new test, re-dump the affected runs.

## Flags and default
Flag unset = the fix is ON (house style: the flag restores the old path). This branch is the round-36 build that gets merged, so the fixes must ship on; each flag is the one-switch way back to the merge36 path.

## Per item
| item | status | red (3eadec08 build) → green (final) |
|---|---|---|
| D1 (M36_RETRY × TK36_CUR, C pwC1 p29–p30) | FIXED | `[A,D]`, `[D,A]`, two actions `[D],[A]`: 3 ha or 7 mm lost and/or «۱۰۰ ⇒ ۱۸۰» accepted ⇒ both land, p30 never records 180, the page names ۱۰۰ ⇒ ۲۱۰. Look-alikes: two actions `[A],[D]` (worked before, still works); refused item beside a landed one ⇒ her line «اصلاحِ «۴ هکتار» انجام نشد: …» + next prompt (red before); re-send not sent this turn ⇒ carried to the next prompt (red before). `FX36_RETRY` on ⇒ merge36 path (7 mm lost, 180 accepted). |
| D2 (re-send ledger) | FIXED | re-send alone: steps stale none ⇒ 1, 2, 3, 7, 8 (3 ha) + «✓ در «کارِ پیشینِ تو» نشست: گام‌های ۳، ۷، ۸، ۱، ۲ کهنه شدند»; mixed turn too. `FX36_LEDGER` on ⇒ no stale. |
| D3 (BN36_STAGE, A tA1 t77) | FIXED | «بازنگری» ۷۵٪ (۲/۲) ⇒ ۸۰٪ (۳/۳) at t84, one b-answer event for her lesson; look-alike: ph b with no page-recorded review content ⇒ nothing; `FX36_REVB` on ⇒ ۷۵٪ (۲/۲). BN36_STAGE unchanged (t76 stage stays «اجرای طرح»). |
| W1 (DT36_SEEN, A oA1 t63) | FIXED | plan_done {pl3} named no open plan ⇒ `csRep36.pdBad` ⇒ old path: the «امروز» row of pl2 had been shown after her previous message (M36_R3), so her «پنج‌شنبه هم رسماً جواب دادم» closes it with a ✓ line in her words (before: no line, the stale row stayed to the end). Synthetic: unknown id ⇒ the closed ask; look-alike: plan_done of the open plan ⇒ closed, no ask. `FX36_PDONE` on ⇒ merge36 path. |
| W2, W3 | recorded, not fixed (pre-existing) | — |
- Default: every `FX36_*` flag unset = fix ON (the merged round-36 build must carry the fix; the flag is the one-switch way back). REMOVAL_CANDIDATES lists all four.
- Residual noted: in the `[D,A]` orders the page proposes ۱۰۰ ⇒ ۲۱۰ at p29, and her p30 «همون ۱۸۰ درسته» matches no proposal, so the page writes no line (nothing wrong is recorded; the coach answers). HANDBOOK §12 row 145.

## Whole-tour diff S/m36/NEW112 ⇒ S/fix36b/NEW112 (r31, NONREPRO excluded: 337 changed turns of 8,281, 30 runs)
Attribution: flags-on dump of the 30 runs (`LLA_Q31=FX36_RETRY,FX36_LEDGER,FX36_REVB,FX36_PDONE`, S/fix36b/OFFq) — OFF ⇒ NEW 326 turns, m36 ⇒ OFF 19 turns; per-cell hunks classified by `S/fix36b/cls.js` (out `S/fix36b/cls.json`).
| run | turns | class |
|---|---|---|
| A_oA1 | 63–128 (61) | W1: pl2 closed at t63 by her words (✓ line), «امروز» row «پنج‌شنبه رسماً جواب می‌دم — روزش گذشت» gone, d.plans pl2 done |
| A_tA1 | 77–150 (74) | D3: «بازنگری +» for her t77 lesson (mind rows, r.e 84/88/103/… ۸۰٪ (۳/۳)) |
| B_aB1 9–18 (10), B_aB2 13–15 (3), B_aB4 16–24 (9), C_aC1 17–81 (65), D_aD1 16–29 (14), D_dp1 19–27 (7) | 108 | D3: her lesson/helpful-question/taste answer (model ph b, chat_solved quoted in her words) now counts «بازنگری +» — same kind as A_tA1; pre-existing undercount in these runs, corrected by the same rule (each message read: «یاد گرفتم وقتی تقسیم می‌کنم …», «درسم اینه: …», «درسم این بود: …», «یاد گرفتم اول جعبه بکشم …», «اون که گفتی دایره بکشم … نقاشیش خیلی باحال بود …», «دوست داشتم که خودم فهمیدم …») |
| A_s01 7, B_s19 46/47/57, C_pwC2 17, C_s22 51/62, D_s31 4/5 | 9 | D3 state key `coach.ph36` in state probes (C_s22 51: store length) — not user-visible |
| D_aD3, D_dp2, D_oD1, D_pwD1, D_s30, D_s34, D_s35, D_s36, D_s37, D_s38 | 58 | D1 state key `retNote.t36` in state probes — not user-visible; no re-send/merge/carry path fires in the frozen r31 replies |
| A_s05 71/77/83, B_s19 72–104 (9) | 12 | ENV known drift (merge36 drift.md / FILTER36) |
| A_s01 232/261, D_arD2 12 | 3 | ENV order (known, FILTER36) |
| A_pwA2 34/50/67, C_pC3 39 | 4 | ENV order: two re-dumps of the same build equal S/m36 (S/fix36b/RE1, RE2) |
| D_tD2 11/20/23/25/27 | 5 | ENV order (timing tie): per-flag toggles flip it with `FX36_RETRY` or `FX36_PDONE` alone, whose code never runs in D_tD2 (no retract, no plan_done in its replies) |
| A_tA1 63, C_tC1 85, C_tC1t 85 | 3 | ENV page path |
| **UNEXPLAINED** | **0** | |

## Closed questions to her (S/m36/qcount.js method, S/fix36b/qcount.js, S/fix36b/q.json)
**257 (merge36 NEW112) ⇒ 257**, window and full chat; no run up or down. (W1's t63 outcome is a ✓ close of a row she was shown, not a new question.)
