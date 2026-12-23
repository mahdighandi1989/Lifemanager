# Round 33 fixer «fcast33» — the 🎯 booking/settling family (§10.2 root)

## ▶ RESUME
- Base 7d3d9e05 (work branch head); own worktree branch `fix33-fcast33`, not pushed, main untouched.
- Step 1 DONE: `tests/r33_pack.js` (mechanical copy of r32_pack.js for T/round33X) + fixtures `tests/fixtures/r33_tour/{A_s05,B_nB1,B_dB1,B_dB3,C_pwC2,D_tD2}`.
- Step 2 DONE (2ee7f66d): src — `PR.fcast33` (a41) verifies coach_state.fcast incl. `{id,p}`; a27 calls it; flags `Q31.FC33_READ` (predExplicit, same28 in bookPred, a45 vagueGoal27, a27 predTurn23) and `Q31.FC33_VERDICT` (predVerdict after the page's own ask) default off; fcast_verdict with a bad quote asks once; A33-18 silent close; contract text in a27 STATE_X + a41 open-🎯 hook.
- Base dump of the six runs: scratch `fcast33/BASE6` (base.html = build of 7d3d9e05).
- Step 3 DONE (efe51a6e): tb31 contest asks kept (model-verdict guard `C.fv33`), judged-🎯 hook broadened, herDates no day ask for numberless «مطمئنم», fixtures re-packed with `ridq` (fc id ⇒ text) and fullreplay maps fc ids by text. `test_tour1_r33_fcast.js` PASS on the new build (questions flags-off 36+3).
- Replay dumps: BASE6b (base.html + new harness) vs NEW2 (build of 2ee7f66d+regex fix) in scratch; all six classified intended/replay-artefact (see «Replay» below when written).
- Step 4 DONE (aaea149b): bundle synced; `tests/q31_legacy.json` (lla_boot presets FC33_READ+FC33_VERDICT for 12 legacy forecast/story/today tests that failed with flags off — off-side recorded per test in the file). Red proof: `test_tour1_r33_fcast.js` on base.html = 19 named failures (all ids), look-alikes green; on new = PASS. Closed questions in its replays: base 43 ⇒ new 39.
- Step 5 DONE (806d71df + this commit): docs written (WORKLOG 198, PROGRESS 195, HANDBOOK §12 133, AUDIT_LOG, experience update; docs gate 14 passed). Final build = scratch `fcast33/final.html` (src of efe51a6e). `test_tour1_r33_fcast.js` PASS on it (closed questions in its six replays 43 ⇒ 36). Six-run replay BASE6b vs FINAL: 166 changed turns in 6 runs, all classified (report table). `test_tour1_r32_ask.js` R32_D_13 now runs with FC33_READ+FC33_VERDICT (frozen r32 replies have no fcast; the page reader made that 🎯) — 1/1.
- Regression green: bind_oracle 373/373, bigint, r17_coach, f8_pilot, r31_answer; the 12 q31_legacy tests flags-on.
- DONE: whole-tour replay (see «Whole-tour replay» below; 0 unexplained). Was: whole-tour replay of the 112 r31 runs, resumable — `bash scratchpad/fcast33/dumpall.sh scratchpad/fcast33/BASE112 scratchpad/fcast33/base.html` and the same for `NEW112` with `final.html` (each dumps only runs without a dump file; re-launch after a restart; `base.html` = build of 7d3d9e05, `final.html` = build of efe51a6e src). `r32_corr` / `r32_dates` flags-off runs still owed (interrupted).
- DONE: `r32_corr` OK (17 runs), `r32_dates` PASS, `r32_fcast` PASS (two-sided), `r32_ask` R32_D_13 1/1 with FC33 flags (rest 13/14 unchanged), `r31_answer` NO ERRORS — all with the flags at their defaults.
- **STATE: DONE.** Nothing needed lives only in scratch (the replay dumps there are evidence; the classification is in this file). Next = coordinator: merge with stale33/take33 (watch a41 `PR.predVerdict`/`bookPred`, `tests/lla_boot.js`, `tests/tour1_r31_fullreplay.js`, a27 `STATE_X`), renumber WORKLOG 198 / PROGRESS 195 / HANDBOOK §12 133, full gate, then round-34 live tour.
- Not run here (left to the merged-tree gate): the remaining ~30 🎯-touching page tests outside the forecast/story/today banks (assist2, live_problem, r19c–r24 practice/coach/live, r28/r29 dates/surface banks and replays, r28–r31 forecast replays), `python -m pytest tests/ -q`, `cd frontend && npm run build`.

## The family root (what decided meaning, and where it went)
| Page path that decided | Now | Flag |
|---|---|---|
| a41 `PR.predExplicit` (read28/apply28/multi27/intro/PRED_EXPL/CONFX26 sentence; confAsk31/pAsk replies) — booked 🎯 and re-numbered them from her words | off; 🎯 only from `coach_state.fcast` verified by `PR.fcast33` | `Q31.FC33_READ` |
| a41 `PR.bookPred` `same28` («same outcome, new number» by word similarity) | off; the model names the 🎯 by `{id,p}` (exact-text identity / same-message dedup stay) | `Q31.FC33_READ` |
| a45 `ST.vagueGoal27`, a27 guess ⇒ 🎯 via `predTurn23` | off | `Q31.FC33_READ` |
| a41 `PR.predVerdict` auto-verdicts (outcome27/28, «X نه/آره», take-back (7), `predVerdictIn`/`predRefIn` verdicts and «کدام پیش‌بینی؟» asks) | off; settling only via `fcast_verdict` (id exists + quote verbatim); bad quote with a valid id ⇒ one closed «شد یا نشد؟» (`A.ARB`) | `Q31.FC33_VERDICT` |
| kept (R3 / ask-only) | her reply to the page's own closed «شد یا نشد؟»; `rjAnswer32`; tb31 «داوریِ … رو قبول ندارم ⇒ عوض کنم؟» (skipped when the model's verified verdict ran that turn, `C.fv33`) | — |
New model field: `coach_state.fcast` item `{id, p}` (contract in a27 `STATE_X` + the open-🎯 prompt block, which lists the ids). Verification only: p = a number she wrote next to «درصد/٪» (or the whole message is that number); text verbatim (or verbatim after removing that very percent; or, for a bare-number reply, in her previous two messages); her confidence occurrence outside the text; no length veto (a short text passes when the nearest percent is p, or when it names exactly one open 🎯 and her old % is in the message).

## Per id
| Id | Status | Proof (`tests/test_tour1_r33_fcast.js`) |
|---|---|---|
| B33·D12 nB1 p17 | FIXED — «۲۳ تا … ۶۰٪، نه ۷۰» updates the open 🎯 (line «پیش‌تر ۷۰٪»), no drop | `B33·D12 nB1 p17`, `nB1: one 🎯 at 60`; look-alikes: two new forecasts booked, p18 three model verdicts |
| B33·D12 dB1 p13 | FIXED — one 🎯 at 80, no second «میانگینِ ۱۳» | `B33·D12 dB1 p13`, `dB1: one … 🎯 at 80` |
| B33·D12 dB3 p5 | FIXED — «نمودارها رو هم» (60) booked beside «جدولِ محوری» (80) | `B33·D12 dB3 p5` |
| B33·D19 dB1 p16 | FIXED — «هیچ‌کس زیرِ ۱۰ نگیره» stays open | `B33·D19 dB1 p16`; two-sided (FC33_VERDICT on ⇒ returns) |
| B33·D19 dB3 p17, p19 | FIXED — «… آرایه‌ای …» and «VLOOKUP …» stay open; the model's two verdicts settle | `B33·D19 dB3 p17/p19` + look-alike; two-sided |
| R33-D-13 tD2 p11 | FIXED — the share «۷۰ درصد کارتن‌ها …» books nothing without a model report | `R33-D-13 tD2 p11` ×2; look-alike p17 model verdict; two-sided (FC33_READ on ⇒ returns) |
| C33-10 pwC2 p28, p36 | FIXED — both items of each message booked (a % inside the outcome no longer rejects; text verbatim after removing her %) | `C33-10 pwC2 p28/p36` |
| C33-11 pwC2 p29 | FIXED — the dice 🎯 is not settled by the beads' «درست درومد» | `C33-11 pwC2 p29` |
| A33-18 s05 p26 | FIXED — no «بی‌جواب ماند» beside the model's «⇐ نشد» (the asked 🎯 settled this turn closes the ask) | `A33-18 s05 p26` |
Red first: on the base build (7d3d9e05) the test fails 19 named checks covering every id; the replay look-alikes pass there too.

## Quarantine flags added
`APP.Q31.FC33_READ`, `APP.Q31.FC33_VERDICT` (default false; runtime-read; presettable via `window.__llaQ31`; recorded in `docs/overhaul/REMOVAL_CANDIDATES.md`). Legacy tests of the quarantined reader keep running with the flags on through `tests/q31_legacy.json` (read by `tests/lla_boot.js`; `LLA_Q31_LEGACY=0` disables): r25_today, r26_today, r26_story, r26_story_bank, r27_story, r27_story_bank, r28_forecast, r28_forecast_bank, r29_forecast, r29_forecast_bank, r30_forecast, r31_forecast — all 12 green flags-on, all red flags-off (logs `scratchpad/fcast33/leg/`). `test_tour1_r32_fcast.js` look-alike and `test_tour1_r32_ask.js` R32_D_13 made two-sided / flag-on (frozen r32 replies carry no `fcast`).

## Cross-area edits (minimal, named for the coordinator)
- a41 `PR.herDates`: no day ask for a numberless «… مطمئنم …» sentence (ask-veto only; it had been swallowed by the page's 🎯 reader).
- `tests/tour1_r31_fullreplay.js` (shared harness): recorded `fc_` ids are mapped by the 🎯 text the prompt showed (`fx.ridq`, packed by `tests/r33_pack.js`) before falling back to creation order; no effect on fixtures without `ridq` (all r31/r32).
- `tests/lla_boot.js` (shared): optional per-test flag preset from `tests/q31_legacy.json`.

## Six-run replay (BASE6b = base build vs FINAL; r33 fixtures; scratch `fcast33/diff_final.md`): 166 changed turns in 6 runs
| Run | Turns | Class | Why |
|---|---|---|---|
| B_nB1 | 10 | intended | B33·D12 update line; p18 the page's own «۲۲ کارتن بسه ⇐ نشد» gone (her p19 words settle it via the model); B33·D13 (due on the wrong 🎯) gone |
| B_dB1 | 22 | intended + replay artefact | update to 80, no second record, D19 open; the frozen p-later `fcast_verdict` names the record the fix no longer creates ⇒ one «این 🎯 … نیست» line and one unmatched retry (not live behaviour) |
| B_dB3 | 30 | intended | «نمودارها رو هم» booked; D19 auto-verdicts and the page's approx ask gone; model verdicts settle |
| C_pwC2 | 49 | intended + side effect | C33-10/C33-11; page «چند درصد؟» for «تا آخرِ هفته …» gone (the model's fcast on «۸۰» books it); «جمعه امتحانِ آمارم …» due ask (C31-39 direction); side effect: the model-reported plan «آخرِ هفته» now gets its own «کدام روز؟» (+1 ask, +1 unanswered line) — no longer hidden by the page-read 🎯 |
| D_tD2 | 42 | intended | R33-D-13; page «چند درصد؟» ×2, «کدام پیش‌بینی؟» + «بی‌جواب ماند» gone; the contest ask «عوض کنم؟» kept |
| A_s05 | 13 | intended + replay artefact | A33-18; page «چند درصد؟» and approx ask gone; «مدیرم …» not booked because the frozen reply on «۶۰» had no `fcast` (live, the page had booked it) |
Unexplained: 0. Closed questions to her in these six replays (test count): 43 ⇒ 36.

## Whole-tour replay (112 r31 runs / 8281 turns; BASE112 = base build 7d3d9e05, NEW112 = final build; same harness; NONREPRO excluded; scratch `fcast33/diff112.md`)
966 turns changed in 26 runs, 199 excluded.
- **Intended (22 runs)** — A_aA3, A_aA4, A_oA1, A_s01, A_s05, B_aB3, B_bp2, B_dB1, B_dB2, B_dB3, B_nB1, B_nB2, B_oB1, B_s19, C_pwC2, D_arD2, D_oD1, D_pwD1, D_pwD2, D_tD1, D_tD2, D_tD4: every removed page line is a 🎯 the page itself booked, asked about («چند درصد؟», «کدام پیش‌بینی؟», موعد) or settled from her words. The frozen r31 coach replies carry no `coach_state.fcast` (the field dates from round 32), so in this replay those 🎯 are simply not booked — the replay cannot exercise the new path; the live tour does. Downstream of the same cause: a `practice_log` model verdict now creates its own «🎯 تازه» (A_oA1, B_s19) instead of matching a page-booked one; a frozen `fcast_verdict` names a record that no longer exists ⇒ one error line (B_oB1); A_s01 one unmatched reply («آره، یکشنبه» answered a page due ask that is no longer asked).
- **Side effect (D_tD2)**: «حالا که فکر می‌کنم صاحبخونه تا آخرِ آذر ودیعه رو جور می‌کنه رو ۵۰ درصد …» — no longer swallowed by a page-read 🎯, the date reader asks «📅 … در «امروز» بیاید؛ درست است؟» (+1 ask, +1 unanswered line). Live, the model's `fcast` books this 🎯 and the date goes to its due ask instead; left for the round-34 judges.
- **Environment (4)**: A_tA1, C_tC1, C_tC1t (the page file path printed by a runner probe), D_s31 (🎯 order, known from dates32).
- **Unexplained: 0.**
- Closed questions to her (distinct page question lines, current session, all 112 runs): **192 ⇒ 174**; no run went up (12 went down: A_s01 27⇒26, A_s05 4⇒2, B_bp2 3⇒2, B_dB1 11⇒10, B_dB2 7⇒5, B_dB3 7⇒6, C_pwC2 3⇒1, D_arD2 2⇒1, D_pwD1 3⇒2, D_tD1 3⇒2, D_tD2 14⇒11, D_tD4 10⇒8).
