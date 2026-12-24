# Round 35 fixer «take35» — take-back and correction-of-a-correction (§10.2, family root)

## ▶ RESUME
- **Branch / base:** local branch `fix35-take35` in worktree `S/wt_take35`, from 804c44bf (work-branch head, code = a94f8a8b). Not pushed; main untouched.
- **State: DONE** (code head caad3b40; this card and the hand-back are the last commit). Re-run notes: the disk-full window (~01:37Z) hit the first full gate pass and the first base dump; both were discarded and re-run from scratch. If scratch is lost: base build = `git worktree add --detach S/t35/basewt 804c44bf` + `build.py`; replay = `LLA_FX_DIR=tests/fixtures/r34_tour tests/tour1_r31_fullreplay.js dump --only <the 9 runs>` on base and head, then `diff`.
- **Next (coordinator):** merge with stale35/bind35; ask stale35 for the two engine items under «Needed from stale35»; renumber docs (this branch uses WORKLOG 202 / PROGRESS 199 / §12 137 — the next free numbers; FIX35 asked 203/200/138).

## Root (§10.2)
The page decided from the numbers in a quote, or from her words, how far a take-back or a second correction reaches. Now only the corrections' journal (`coach.retracts`: target message, quote, old, new, window) decides; the page verifies (values, arithmetic) and refuses when verification fails — no new question.

## Commits
| Commit | What |
|---|---|
| cf26bbd8 | `tests/r34_pack.js` + `tests/fixtures/r34_tour/` (A_s01 A_s02 B_s14 B_nB3 C_s23 D_dp2 D_tD1 D_tD3 D_arD1), resume card |
| 10923bfb | family fix a27/a38 + `tests/test_tour1_r35_take.js` |
| 3abec88c | a46 recheck table (A34-34); C25-8/A34-34 checks; REMOVAL_CANDIDATES `TK35_*` |
| 84ea97f0 | docs: WORKLOG 202, PROGRESS 199, HANDBOOK §12 137, AUDIT_LOG, experience |
| bad5f1b1 | rebase only when the ordinary chain reached nothing (first version broke the staleness engine's own corr29 chain in C_s23 — seen in the replay, fixed before hand-back) |
| caad3b40 | no arithmetic veto when her current message carries the new computation (r33_take A_s08 «… چون ۹ + ۵ = ۱۴» went red) |

## Per id (test `tests/test_tour1_r35_take.js`; every check red on base 804c44bf, green on head)
| Id | Result | Proof |
|---|---|---|
| R34-D-11 (dp2 p7) | FIXED | `D_dp2` 19: «این اصلاح انجام نشد: حسابِ «۲۰ × ۱۰» ۲۰۰ می‌شود و «۲۲۰ متر» با حسابِ همان سطر نمی‌خواند …»; no stale mark; flag `TK35_ARITH` two-sided |
| R34-D-14 dp2 p8 | FIXED | `D_dp2` 21: «۲۰۰» back on her «از گفت‌وگو» record, no «nothing recorded», no stale mark (same flag) |
| R34-D-14 tD3 p15 | FIXED | `D_tD3` 26: «↩ اصلاحِ «۱۳۰» را پس گرفتی …», 5460 marks withdrawn; look-alike p14 marks 5040 ⇒ 5460; flag `TK35_CHAIN` two-sided |
| R34-D-14 tD3 p54 / R32-D-7 | FIXED | `D_tD3` 68: «اصلاحِ پیشینِ «۲ میلیون و ۷۰۰» جایش را به «۲۸۰۰ هزار تومنه» داد …»; look-alike p12 (190 ⇒ 195) still lands; flag `TK35_REBASE` two-sided |
| R34-D-14 tD1 p27 / R32-D-14 | FIXED | `D_tD1` 51: 170 ⇒ 180 lands, her قرنیز line stale «با متری ۱۸۰», not 170 |
| A34-35 (s01 p70) | FIXED | `A_s01` 367: statement ۱۸ میلیون (no 18.5/19), line «↩ اصلاح‌های «۱۸ میلیون و ۵۰۰» و «۱۹ میلیون» را پس گرفتی»; look-alike p67 statement 19; `TK35_CHAIN` two-sided |
| A33-8 (s02 p21) | FIXED | `A_s02` 235: «↩ اصلاحِ «۲ تا میله» را پس گرفتی …», no refuted-guess veto; look-alike p20 3 ⇒ 2 applied; `TK35_TBFIRST` two-sided |
| B34·D4 (s14 p9) | FIXED | `B_s14` 13: take-back also withdraws the calc-line stale mark; look-alike p8 marks it; `TK35_T1` two-sided |
| C25-8 form 2 (s23 ✏️ sugar/butter) | FIXED | `C_s23` 142: guess «… ۳۵ تقسیم بر ۲۰ یعنی ۱٫۷۵» keeps «رد شد»; look-alike: an edit of 35 ⇒ 30 still sets it aside; `TK35_GUESS` two-sided |
| A34-34 (s01 p66) | FIXED | `A_s01` 363: no «🧮 بازسنجی … (به درخواستِ خودت)», «۲۱۶ هزار» (corrected by her) off the table; look-alike arD1 p8 (restated ✗ line + «حسابِ من که درسته!») still rechecked; `TK35_RECHK` two-sided |
| Arm (k) in D: tD3 p15, dp2 p8 | FIXED | above |
| Arm (k) tD3 p41 → p51 (R33-D-15: take-back of «۸ تا» removed the fabric correction's marks on steps 2/4) | NOT-MINE (stale35) | the prior-step mark is a single slot: the «۸ تا» mark had superseded the fabric mark (moved to `staleHist`, «superseded by a late»); `A.liveStaleWithdraw33` withdraws the «۸» mark but does not bring back the mark it superseded. Needed: on withdraw, restore the superseded mark when its own correction is still in force |
| Arm (k) arD1 p5 (R34-D-8 «سی‌روزه» = ۳۰) | OPEN | number-word reading of a glued word in `fixOk26`; the runner's own fix was not verbatim (R34-D-M8). Not attempted — needs a number-word reader decision, not a take-back change |

## Flags (APP.Q31, default off = new behaviour; REMOVAL_CANDIDATES «Take-back family, round 35»)
`TK35_CHAIN`, `TK35_T1`, `TK35_TBFIRST`, `TK35_ARITH`, `TK35_REBASE`, `TK35_GUESS`, `TK35_RECHK` — each two-sided in the test.

## Touched outside a27 (minimal, named)
- a38 outer `coach_state` wrapper (after `liveRetractSess`): one call `AS.stampT1_35(se)` — window end.
- a38 `setAsideDeps` guess gate (`gKeep35`, uses the existing `A.liveRestsOn`).
- a46 `ST.arithContest` (recheck table: `corrected35`, `notMine35`).
- `A.liveStaleWithdraw33` / `mine33` not changed (called with the longer window only).

## Needed from stale35
1. R33-D-15: `A.liveStaleWithdraw33` should restore a prior-step mark the withdrawn one superseded (`staleHist`, how «superseded by a late»), when that mark's correction is not undone.
2. Seen once with an intermediate build (rebase on every correction of a correction, since withdrawn): `accept28` asks «؟ کدام پیشنهاد را پذیرفتی؟» when the candidate keys differ only by formatting («۲۱٫۹۶ میلیون ⇒ ۲۳٫۱۸ میلیون» vs «۲۱٫۹۶ ⇒ ۲۳٫۱۸») and she named every value. Not present on the final head; worth a dedupe by value.

## Numbers (base 804c44bf ⇒ head caad3b40)
- **r35_take:** full run green on bad5f1b1 (4117 s); subset `D_dp2,D_arD1_p8,A_s02` re-run green on caad3b40; base: every id check red.
- **bind_oracle** 373/373 ⇒ 373/373. **r33_take** green (on caad3b40), **r33_stale** green (16 replays), **r33_fcast** green, **r33_bigint** green, **r34_disp** green (22 blocks).
- **Banks / family tests green:** correction r22–r30 (+ r26_acd), correction banks r26–r29 (re-run on caad3b40), arith r26–r31 (+ replays r28–r30), prior r25–r31, r31_propagate, r31_answer. r32_corr (17 runs), r32_ask, r31_f8_pilot, r17_coach green on caad3b40.
- **Docs gate** 14 passed; `build.py --check` in sync.
- **Replay of the 9 round-34 runs** (1165 turns): 309 turns changed (A_s01 36, A_s02 11, B_s14 38, C_s23 89, D_arD1 26, D_dp2 23, D_tD1 30, D_tD3 56, B_nB3 0). Final head vs the previous head dump: 1 turn (an event id timestamp — environment).
  | Class | What |
  |---|---|
  | intended | A_s01 p64 paint take-back now «↩ … پس گرفتی» + its 2 stale marks withdrawn; p66 no recheck note (A34-34); p70 chain take-back (A34-35). A_s02 p21 (A33-8). B_s14 p9 (B34·D4: one more line «… نشانِ ⟳ کهنه … برداشته شد»). D_dp2 p7 refusal with arithmetic, p8 «۲۰۰» back. D_tD1 p27 rebase. D_tD3 p15 take-back, p54 rebase. D_arD1 p2 refusal with arithmetic («۱۲ × ۳۰» ۳۶۰ …) instead of «nothing recorded», p3 «۳۰۰ پیش‌تر هم ثبت نشده بود؛ ۳۶۰ … ماند». C_s23 ✏️ sugar/butter keeps the guess (C25-8; r.x/r.e rows of the route/guess view). All later turns of the same runs carry the changed line in their message window (`r.m`, `d.msg`, `d.log`) |
  | intended (data field) | the new `t1` field of accepted corrections in the probes that print `coach.retracts` (A_s02, B_s14, C_s23 rows) |
  | environment | problem ids / event ids with millisecond timestamps (🔭 «مسئله ثبت شد» ids, `past32_…`) |
  | unexplained | **0** |
- **Closed questions to her** (distinct page question lines «❓», «این‌جا هم عوض شود؟», «انجام شد؟», «کدام …؟», «درست است؟» over the 9 runs): **45 ⇒ 45**. No question added (the arithmetic check refuses, it does not ask).

## Not run
- The whole-tour replay of the 112 round-31 runs (only the 9 round-34 runs of this family were replayed).
- Host e2e, `python -m pytest tests/ -q` and `npm run build` for the whole repo (not touched by this fix beyond the bundle; coordinator gate at merge).
- No live model run.

## Open ruling requests
None. Decided myself (from §10.2 and the owner's «no noise questions»): a failed arithmetic verification refuses with the line's own arithmetic instead of asking a closed question — the coach already asks «۲۲۰ از کدام عدد درآمد؟» in the same turn.
