# Round 33 fixer «take33» — take-back / retract / correction chain + `coach_state.goal_update` (§10.2, family root)

## ▶ RESUME
- **Branch / base:** local branch `fix33-take33` from 7d3d9e05 (work branch head), own worktree; not pushed, main untouched.
- **Done:** fixtures (4a326605); the family fix + test `tests/test_tour1_r33_take.js` + REMOVAL_CANDIDATES (41f4a721). First full run of the test on the new build: all checks green except A33-12 verdict and the synthetic goal_update check — both fixed in 41f4a721 (re-run owed).
- **Red-first done:** `test_tour1_r33_take.js` on the base build (7d3d9e05): every id check red (A33-9, A33-11, A33-12 ×3, C30-16 ×2, B33·D1, C33-20, B_oB1 goal_update (no API), B32·D18 s19, C33-17, A32-2); the flag-on checks and look-alikes green. On the new build all green except the two fixed in 41f4a721 (re-run owed in the gate run).
- **Since then:** 41964892 C33-7 (copy ask for a statement built from another message); bundle rebuilt in e2c9c746. The machine restarted once mid-gate (all jobs killed); base dump resumed with `--only <runs not yet in BASE>` (68/112 were done).
- **Gate run B (on e2c9c746 build):** `test_tour1_r33_take` all green except B31·D45 (no candidate: the model sent only `past`) ⇒ fixed in a5e9fc0f (re-run owed on the next build); bigint, bind_oracle 373/373, r17_coach, f8_pilot green; rest of the list running.
- **BASE dump complete** (112 runs, `<scratch>/take33/BASE`, base build 7d3d9e05). **NEW dump** stopped after 19 runs because the code moved again (b72ecaf7): re-dump ALL on the final build (detached checkout + `build.py` in `<scratch>/take33/newtree`, copy `dist` to `newdist`, `LLA_FILE=newdist/...`).
- **Gate B so far:** r32_corr: 13 runs green, 4 cut by the 3000 s timeout (re-run `ONLY=C_s23_p31,C_s23_p33,C_s23_p34,D_tD3`); r32_ask 13/14 ⇒ B32·D11 made two-sided for TK33_PIN (7a173350, re-run owed); r32_dates, r32_fcast, r31_answer, r31_propagate green; r28_dates_bank #17 (deadline closed by `dlDoneFromHer`) ⇒ same rule applied there (b72ecaf7, re-run owed).
- **Gate C (2 parallel halves):** C2 on the main-worktree build c55d6ef5 (correction tests r22–r30, r18/r19b, r32_corr, r31_propagate, bigint, oracle, r17, f8, r32_fcast); C3 on a detached build of dd141752 in `<scratch>/take33/newtree` (`LLA_FILE=…/newtree/apps/learning-architecture/dist/learning-architecture.html`): dates banks r27/r28/r29 (two-sided now), r31_dates (C211 «فرستادم» answers the page's own gone31 question — kept, dd141752), r32_ask, r32_dates, r33_take, r31_answer.
- **Gate C/D results (final code 0278dc25, bundle c586597c):** green — bigint, bind_oracle 373/373, r17_coach, f8_pilot, r32_corr (17 runs), r32_ask 14/14 (B32·D11 two-sided), r32_dates, r32_fcast, r31_answer, r31_propagate, r31_dates (C211 kept), dates banks r27/r28/r29 (two-sided items), correction tests r22–r30 + banks (r23 two-sided for TK33_PIN), r18/r19b coach. `test_tour1_r33_take` full run on dd141752: all green but C33-17 ⇒ fixed in 0278dc25 (sub-run `ONLY=C_aC3,B_dB1` on the final build owed / running).
- **Final code** f2844d12 (C33-17: a dated model `past` report never closes through R3; single-candidate suggestion only). On it: `test_tour1_r33_take` ONLY=C_aC3,B_dB1 green; r31_dates, R27/R28/R29 dates banks green. Earlier full gate (C/D) green on 0278dc25; the later a41 commits touch only the done-family branch, re-run above.
- **NEW dump** running on the f2844d12 build copy `<scratch>/take33/newdist` (`--jobs 2`), BASE complete. The partial diff found one unintended undo effect (B_nB3: restoring the chat statement from an older row reverted a later «۳۵۰»); fixed in ad93485f (statement/unknown restored only when that row is the latest). After the dump: rebuild, re-dump every run whose NEW dump shows «↩ اصلاحِ» (the only runs the fix can reach), then diff and classify (`sysdiff.js`, `count_q.js` in `<scratch>/take33`).
- **Step now:** 3 — proof (sub-run + NEW dump + diff + question count), then hand-back. Owed, in order: (a) re-run `test_tour1_r33_take.js` on the new build (`ONLY=A_s08,B_oB1,A_s09,A_s09_TK33_CHAIN` first); (b) red-first: same test with `LLA_FILE=<base build>` (base build = `git archive 7d3d9e05 apps/learning-architecture frontend/public/assets/lla | tar -x -C <S>/basetree` + `build.py` there, or the copy in `<scratch>/take33/basedist`); (c) gate list (bigint, bind_oracle 373/373, r17_coach, f8_pilot, r32 corr/ask/dates/fcast, r31 answer/propagate); (d) whole-tour dump BASE (7d3d9e05) and NEW, `--jobs 1` each (≈2 browser jobs total), diff, classify, count closed questions; (e) docs (WORKLOG next number, PROGRESS, HANDBOOK §12, AUDIT_LOG, experience update); (f) hand-back.
- **If resumed:** `python apps/learning-architecture/build.py`; compare `git log 7d3d9e05..` with the «Commits» table; continue at the first owed item. Scratch (dumps, logs) may be gone: re-run, nothing is decided there.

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
