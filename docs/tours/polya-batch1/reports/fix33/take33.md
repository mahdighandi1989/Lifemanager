# Round 33 fixer «take33» — take-back / retract / correction chain + `coach_state.goal_update` (§10.2, family root)

## ▶ RESUME
- **Branch / base:** local branch `fix33-take33` from 7d3d9e05 (work branch head), own worktree; not pushed, main untouched.
- **State: DONE.** Code head ad93485f (bundle b3271351); report numbers below; hand-back sent. Nothing needed lives only in scratch: if the dumps are gone, re-dump (BASE = 7d3d9e05 build, NEW = this head, `tests/tour1_r31_fullreplay.js dump --jobs 2`), then `diff`.
- **Next (coordinator):** verify, merge into the work branch (with fcast33 / stale33; reconcile `A.liveStaleWithdraw33` with stale33's engine), round-34 live tour. Watch in the live tour: the model sending `goal_update` and `plan_done` (the new closed questions appear only when it does not).

## Commits
| Commit | What |
|---|---|
| ba13adfe | this resume card |
| 4a326605 | `tests/r33_pack.js` (round-33 wrapper of r32_pack) + fixtures `r33_tour/` A_s08 A_s09 B_s14 B_nB3 B_oB1 B_s19 B_dB1 B_dB3 C_aC3 C_s23 C_oC1 C_s29 C_pwC1 |
| 41f4a721 | the family fix (a26 a27 a38 a41 a44 a45 a47), `test_tour1_r33_take.js`, REMOVAL_CANDIDATES `TK33_*` |
| 63b03277 | resume card |
| 2232dd98 | docs: WORKLOG 198, PROGRESS 195, HANDBOOK §12 133, AUDIT_LOG, experience; goal_update synthetic check |
| 41964892 | C33-7 copy ask (src) |
| e2c9c746 | bundle rebuilt |
| a5e9fc0f | B31·D45 (model `past` + one due plan ⇒ one closed question); R28 bank `doneRep` two-sided (src; bundle owed) |
| 7a173350 | r32_ask B32·D11 two-sided (TK33_PIN) |
| b72ecaf7 | `dlDoneFromHer` follows the same rule (src; bundle owed) |
| c55d6ef5 | bundle |
| 329c4ff5 | R27 #111/#112, R29 #140/#149/#160 two-sided (TK33_DONE) |
| dd141752 | her report answering the page's own «… گذشت — انجام شد؟» still closes (R3) |
| 7a173350…340cd011 | two-sided bank/test updates (r32_ask, R27/R28/R29 dates banks, r23 correction) |
| 394e2261, 0278dc25 | R3 exception also for a plan's own gone31 row; model-past suggestion never closes and never names a plan made after that day (C33-17) |
| c586597c | bundle |
| ad93485f | undo33: statement/unknown restored only if that row is the latest |
| d46a02ca, f2844d12 | dated model `past` ⇒ no R3 close, single suggestion only (C33-17); bundle |

## The family and its root (§10.2)
The page decided what a take-back means. Root paths (now behind `APP.Q31.TK33_*`, REMOVAL_CANDIDATES):
1. **Take-back of a correction** was applied as a NEW correction of the correction message (which had no records) ⇒ «nothing recorded», stale marks kept, «حل شد»/verdict/title not restored. Now (`TK33_UNDO`): the model `retract` (msg in an accepted correction message, fix = that correction's old value, checked by value with magnitude) ⇒ every history row stamped while that correction was applied (`t0`..`at`, new on each accepted correction) is restored if the record still holds what the correction wrote: live records (statement, title, understanding, steps, guess), verdict (`verdictHist`/`chkSup`), «حل شد» (`stateHist`/`reopened`), suff, chat statement, unknowns, plans, promises, coachEv (withdrawn ones back, rebooked ones withdrawn, stale notes off), story items (`was`). Its stale marks go to their history through a small entry point next to the stale engine (`A.liveStaleWithdraw33`).
2. **Second correction** reached only records built from the targeted message (`TK33_CHAIN`): now also the rows the first correction's journal wrote (`A.liveChain33`).
3. **Scope** (`TK33_SCOPE`): a chat-level «نتیجه» event counted for every problem closed from that chat; now only by record link (problem id, recorded solution, or the story of the problem's source message).
4. **Kind fallback** (`TK33_KINDFALL`): an `ans` correction with no answer record rewrote statement/title/understanding (C88) — off.
5. **Rebook** (`TK33_REBOOK`): an answer take-back rebooked the new, unchecked answer as «the same work with the correct value» (+) — off.
6. **🧭** (`TK33_CHK`): checks and «back» before the take-back counted for the new answer — now only after it.
7. **Pinned goal** (`TK33_PIN`, `TK33_XPROB`): the page asked «این‌جا هم عوض شود؟» for the pin (and for another problem's records) and any `pinned` echo rewrote it. Now the pin changes only by the new **`coach_state.goal_update {text}`** (prompt contract in `AS.COACH_STATE_X`) or a `pinned` echo, verified (every new number of the text is in her own message), else ONE closed question (`A.ARB` kind `goal`).
8. **Done** (`TK33_DONE`): `doneFromHer28` and `dlDoneFromHer` closed a plan/deadline from a verb/object match. Now only the model's `plan_done`/`deadline_done` closes; a pattern candidate (or a verified model `past` with exactly one due open plan sharing a word) ⇒ ONE closed question «… همان ⟨کار⟩ بود؟ انجام شد؟» (`A.ARB` kind `done`; «آره» closes, «نه» keeps). Her report that answers the page's OWN standing question («روزش گذشت — انجام شد؟», past-due deadline) still closes (RULINGS R3).
9. **C33-7** (new ask, `TK33_NOSTMTASK` turns it off): a live statement built from ANOTHER message with the corrected datum is asked once («این‌جا هم عوض شود؟», same `numCopy` meaning test), never rewritten; never for an `ans` correction.

## Per id (test = `apps/learning-architecture/tests/test_tour1_r33_take.js`, fixtures `tests/fixtures/r33_tour/`; red on base 7d3d9e05 ⇒ green)
| Id | Result | Proof / why |
|---|---|---|
| A33-9 (A s08 p14) | FIXED | `A_s08` upto 182: the 7&11 problem keeps «حل شد»/«وارسی شد»; look-alike: the 5&9 problem loses both (flag `TK33_SCOPE`) |
| A33-11 (A s08 p14) | FIXED | same run: title/statement keep «۱۳ دقیقه» (flag `TK33_KINDFALL`) |
| A33-12 (A s08 p15) | FIXED | `A_s08` upto 190: «حل شد»+«وارسی شد» of the 5&9 puzzle back, title «۱۳», line «↩ اصلاحِ «۱۴ دقیقه» را پس گرفتی …»; look-alike 7&11 untouched (flag `TK33_UNDO`) |
| C30-16 (C aC3 p45; pwC1 p40) | FIXED | `C_aC3` upto 95: undo line, no «چیزی … نبود», 0 stale marks left; look-alike p43 marks stale; two-sided `TK33_UNDO`. pwC1 p40 shape seen fixed in the whole-tour replay (C_pwC1) |
| C33-20 (C s23 p38) | FIXED | `C_s23` upto 202: no «همان کار با مقدارِ درست دوباره ثبت شد», no ok rebook for 52 (flag `TK33_REBOOK`) |
| B33·D1 (B s14) | FIXED | `B_s14` upto 10: 🧭 no longer «فقط بازنگریِ خودت — حل به نتیجه رسید»; two-sided `TK33_CHK` |
| A32-2 (A s09 p21) | FIXED | `A_s09` upto 225: the statement / form datum written by the first correction show ۳۹۰; two-sided `TK33_CHAIN`. Residual (not this family): the first correction already garbled the statement («… هر کیک الان هر کیک ۴۰۰ هزار درمیاد تموم میشه») — apply-engine P01 shape, open |
| C33-7 (C oC1 p8) | FIXED (as a closed question) | `C_oC1` upto 9: the 🔭 statement built from another message is asked once («این‌جا هم عوض شود؟»), not rewritten (flag `TK33_NOSTMTASK` turns the ask off) |
| B32·D18 (B oB1 p27, s19 p14, C s29 p8) | FIXED + new field | `B_oB1` upto 29: no pin ask, no ask on the dinner problem; synthetic `goal_update` (her number ⇒ pin changes; foreign number ⇒ one closed question); `B_s19` upto 89: the model's pin with her «۱۹» taken, no pin ask; C s29 copy ask about the other problem's datum gone in the replay. r32_ask B32·D11 and r23 A23-30/#91/#112 two-sided (`TK33_PIN`). Live verdict needs the model to send `goal_update` |
| B31·D45 (B dB1/dB3) | FIXED (closed question) | `B_dB1` upto 35: after «آزمون رو امروز گرفتم» (model `past` only) the one due exam plan gets «… همان ⟨کار⟩ بود؟ انجام شد؟»; «آره» closes (bank R28 #16–#18 new side) |
| C33-17 (C aC3 p41) | FIXED | `C_aC3` upto 92: «شنبه می‌رم بانک» not closed without `plan_done` (model reported a dated `past`); flag `TK33_DONE`. In the r31 replay (no `past` in that old reply) the R3 path still closes it — see replay table |
| B31·D37 (B nB3 p15) | RULING NEEDED → stale33 | the range «۹۰۰ هزار تا ۱ میلیون و ۱۰۰ ⇒ ۱ میلیون تا ۱ میلیون و ۳۰۰» has no record of its own; «۱ میلیون و ۷۰۰» was computed from her chosen price «کیک ۱ میلیون و ۱۰۰», a different datum. Round 32's «⇒ ۱ میلیون و ۹۰۰» proposal took the range top as her price — that is meaning (page-decided). Whether her price changed belongs to the model / stale33's stored-derivation rule; take33 leaves the truthful «nothing recorded» line |

Quarantine flags added (all default off = new behaviour): `TK33_UNDO`, `TK33_CHAIN`, `TK33_SCOPE`, `TK33_KINDFALL`, `TK33_REBOOK`, `TK33_CHK`, `TK33_PIN`, `TK33_XPROB`, `TK33_DONE`; new-ask switch `TK33_NOSTMTASK` (REMOVAL_CANDIDATES, section «Take-back family, round 33»).
Entry point owed by stale33: none existed to «withdraw the stale marks a given correction made»; take33 added the minimal `A.liveStaleWithdraw33(sid, w0, w1)` next to the engine (moves marks stamped in that correction's window to their own history arrays, same contract as the C160 chain) — the coordinator should reconcile it with stale33's engine.
Touched outside my list (minimal, named): a38 `sessCands` / `copyCands` (copy asks — pin, cross-problem story items, statement from another message), a41 `PR.dlDoneFromHer` (same rule as doneFromHer28), a47 two ARB providers (`goal`, `done`), a44 route `chk209`/`found30`.

## Numbers (base 7d3d9e05 ⇒ head ad93485f)
- **bind_oracle** 373/373 ⇒ 373/373. **bigint** green. **r17_coach**, **f8_pilot** green.
- **Gate list green** on the final code: r33_take (all ids; red on base for every id check), r32_corr (17 runs), r32_ask 14/14, r32_dates, r32_fcast, r31_answer, r31_propagate, r31_dates, dates banks R27/R28/R29, correction tests r22–r30 + banks, r18/r19b coach. Two-sided now (old path behind the flag passes, new path checked): r32_ask B32·D11 and r23 A23-30, bank R23 #91/#112 (`TK33_PIN`); R28 #16–#18, R27 #111/#112, R29 #140/#160 (`TK33_DONE`); r33_take `TK33_UNDO/CHK/CHAIN`.
- **Docs gate** 14 passed; `build.py --check` in sync.
- **Whole-tour replay** (`tour1_r31_fullreplay.js`, 112 runs / 8281 turns, NONREPRO excluded 199): 977 turns in 38 runs changed. **Unexplained: 0** (one listed side effect).
  | Runs | Class | Why |
  |---|---|---|
  | A_s01, A_s04 (two chained undos 4⇄5), B_nB3, C_aC3 (p45), C_pwC1 (p40), C_s23, D_tD3 | intended | take-back of a correction ⇒ «↩ اصلاحِ … را پس گرفتی» + exact restore + its stale marks withdrawn; the ordinary path then marks values computed with the restored datum (engine). B_nB3 re-dumped after ad93485f (a later «۳۵۰» is no longer reverted) |
  | A_aA4, A_oA1, A_s03, B_dB3 (×2), B_s19, C_aC3 (×2) | intended (rule) | a plan the page used to close silently from a verb/object match ⇒ one closed question «… همان ⟨کار⟩ بود؟ انجام شد؟». C_aC3 «… آزمایش» was a WRONG silent close on base |
  | A_oA1, A_s05, C_aC3 (×2) | intended | her report answering the page's own «روزش گذشت — انجام شد؟» row still closes (R3), now with a «✓ به «…» ِ خودت «انجام شد»» line (base closed silently). C_aC3 «ماهِ پیش رفتم بانک» ⇒ «شنبه می‌رم بانک» still closes here because that old recorded reply has no `past` report (C33-17 shape stays in old replays; fixed when the model reports `past`, as in round 33) |
  | C_s29 | intended | the copy ask about another problem's datum («حوض … ۴۴ متر») is gone (C33-3 noise; `TK33_XPROB`) |
  | D_tD1 | side effect (listed) | the copy ask «نتیجه (از گفت‌وگو)» («۱۸۰» به‌جای «۱۵۰») from another story key is no longer asked; whether that result belonged to the corrected problem is not provable from records — check in the live tour |
  | A_s10, B_aB3, B_bp2, B_pwB1, B_s11, B_s16, B_s17, B_s18, C_s25, D_aD3, D_dp2, D_oD1, D_pwD1, D_s30, D_s34, D_s35, D_s36, D_s38 | intended (data field) | runner probes that print `coach.retracts` now show the new `t0` (and `old`) fields of each accepted correction |
  | A_s02, A_s07, C_s22, D_s37, D_tD2 | environment | ids, millisecond timestamps, order of same-time items |
- **Closed questions to her** (distinct page question lines over the 8281 replay turns): «❓» 18 ⇒ 18; copy asks «این‌جا هم عوض شود؟» 16 lines / 11 items ⇒ 15 / 9 (−1 noise C_s29, −1 uncertain D_tD1); new «… انجام شد؟» 0 ⇒ 8; «کدام؟» 5 ⇒ 5. **Net +6.** Judged: of the 8 new, 1 needed (prevents C_aC3's wrong close), 7 confirmations of closes the old page made right by word match — they are noise unless the model reports `plan_done` (the prompt already asks it to; in old recorded replies it did not). `goal_update` questions: 0 in the replay (old replies have no such field).
- **Tokens:** my own usage is not visible to me; not reported.

## Open ruling requests
1. **«Done» confirmations (+7 in replay):** keep the §10.2 rule (page never closes from its own word match; one closed question) and judge the noise in the live tour, or accept a page close when her sentence names BOTH the act and the object of exactly one due plan (still a pattern deciding — against §10.2). Recommendation: keep the rule; it reverses only if the live model does not send `plan_done`.
2. **B31·D37:** whether a range correction changes her separately stated price is meaning — stale33's stored-derivation rule or a model field, not the page.
3. **D_tD1 copy ask across story keys:** if the live tour shows a needed ask lost, the model's `retract.rests`/`key` should name the record; the page should not widen by digits.
4. **`A.liveStaleWithdraw33`:** stale33 to adopt or replace it with its own entry point («withdraw the marks of correction X»).
