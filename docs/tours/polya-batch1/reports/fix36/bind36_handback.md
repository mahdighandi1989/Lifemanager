# bind36 — hand-back (round-36 fixer, family «which problem a turn or record belongs to», new model field `coach_state.prob`)

Branch `fix36-bind36` (worktree `S/wt_bind36`, base aaf3d561). Head: see the last commit of the branch (pushed). Docs numbers on this branch: WORKLOG **206** / PROGRESS **203** / HANDBOOK §12 **141** (FIX36 gave 207/204/142; 206/203/141 were the next free numbers here and the docs gate refuses gaps — renumber at merge).

## The family root and the fix
- Root (§10.2): the page decided *which problem* a message's data, its 📜 lines, its «کارِ تو در گفت‌وگو» lines, a practice file or a «کدام؟» belonged to from her words — title overlap (a45 `named26`/`importChat`), the page's own ordinal list (BD35_ORD), the chat's time window (`ST.owns`, a40 `own30` «cut»), the turn's focus (onState, ownCalc28) — and the coach contract had no way to say it.
- New contract field (a27 STATE_X «# گزارشِ وضع»): `prob "شناسه"` — only an id the same prompt showed: `pb_l_…` of «مسئلهٔ من … arg=…», or `[prob: …]` now printed next to every name in a45 splitNote's «مسئله‌های این گفت‌وگو». Numbers are **not** ids (replay of oA1 p6: the runner's «1» was not the page list's first item).
- Verification (a45 `ST.prob36`): id exists (open, or closed — reporting on it); recorded per message in `s.coach.prob36`; unverifiable ⇒ recorded not-ok, old behaviour, **no new question**.
- Readers: onState (story items + `feed`), ownCalc28 (her calc/data without report), `ST.owns` (📜), `importChat` (per message: reported ⇒ in/out by prob; unreported ⇒ old word/window path), a40 `own30` (no «cut» window for a reported message), a41 `start_practice` without a valid pid (prob before the session's problem), splitNote ask (the coach is told to answer with prob when her words make it clear; a verified prob closes `C.ask26`), `dropNew36` (C31-45).
- Nothing added to a26 `AS.SYS`. `AS.run` is wrapped in a45 only to see the turn's actions (start_practice runs before coach_state). AGENTS.md item 9 documents the contract.

## Per id
| id | status | proof (all in `tests/test_tour1_r36_bind36.js`, fixtures `tests/fixtures/r35_tour/`) |
|---|---|---|
| **R35-D-2** (regression, s37 p12→13, s30 p9→10) | **FIXED at its root — NOT a page defect** | The group-D runner harness `kit/round35/D/tools/run35.js` line 70 (`note(t); await sync(); return sub(t)`) treated the pid in a **fresh** coach reply as a recorded pid and mapped it onto the first-created problem: `T/round35D/s37/out/harness.json` `{"pb_l_mvdno3asyjd": "pb_l_mvdnnbkakgo"}` (wheat ⇒ sheep), `s30/out/harness.json` `{"pb_l_mvxlqosmbxr": "pb_l_mvdlimfnj80"}` (warehouse ⇒ packaging bottleneck); every other D run's map is identity. `ai/r12.txt` (s37) has the wheat pid; the page received the sheep pid and bound exactly that. Checks `s37_harness` (page binds the received pid) and `s37_raw` (the reply as the coach wrote it binds wheat — green on base too: the page was right). Harness patch: `reports/fix36/bind36_run35_pid.patch` (map only recorded `R31…` replies) — **must be applied to the round-36 D kit**. Plus `s37_prob`/`_BN36_PROB`: start_practice without pid follows the verified prob. |
| **R35-D-1** (s30 p6) | FIXED (with the field) | `s30`: prob from the prompt's «مسئلهٔ من» (tickets) closes the page ask, the turn is on tickets; the prompt says «**این نوبت:** … اگر روشن است، نپرس: prob بده» instead of «فقط بپرس منظورت کدام است؟» over the word guess; `[prob: …]` ids listed. Look-alike `s30_noprob`: without prob the coach still asks (one closed question, as before). Flag side `s30_BN36_PROB`. |
| **R34-D-15 / dB3** (xM p5, tD1) | FIXED (with the field) | `xM`: «راستی برای موکت … ۲۲ مترمربع» with prob = carpet ⇒ carpet 📜, not paint (two writers fixed: onState **and** ownCalc28 / advice30). Look-alikes: no prob ⇒ unchanged; unknown id ⇒ unchanged, recorded not-ok, no question. Flag side. tD1 has the same shape (not separately injected). |
| **A34-28** (oA1 S2, s01 S3) | FIXED for every message whose problem had an id in its prompt | `oA1` with the reports the coach would send (ids read from each prompt): the meeting 📜 no longer has the job-decision lines, nor the handshakes 📜; the job 📜 keeps them. Flag side + no-prob look-alike (old binding). Residual (stated, not hidden): messages about a problem that the prompt did not yet list (oA1 u16–u17 meeting: the page had not registered the new chat problem, so no id existed) keep the old path. s01 S3 «↪ این سطر مالِ مسئلهٔ …» is her own move button (offered action, never applied) — unchanged. |
| **B34·D11** (nB3 post) | FIXED | `nB3`: the model reported ph "e" on all 17 turns; the page had moved the chat stage to review from word evidence (a45 `ST.wholeRes` ⇒ `finOf`). Now with an explicit earlier model stage only the owner-banked direct evidence counts (her answer by the unknown's own verb, R26 Q6 A26-29 «۶ متر می‌خرم»); 🧭 «اجرای طرح», no «حل به نتیجه رسید». Flag `BN36_STAGE` side; look-alike `nB3_phb`: model ph "b" ⇒ review. r26_story/r26_story_bank/r25/r23/r27_classify/r31_stage green. |
| **C31-45** (s25 p17–21, reopened) | FIXED (with the field) — binding family after all | Shape: a27 coachPhase0 (statesProblem) made her system question «این الگویی … ثبته؟ کجا می‌بینمش؟» a new chat problem and the focus at prompt time. With the model's verified prob naming the existing pattern problem, a45 `dropNew36` drops that empty chat problem (statement kept in `stmtHist`) and restores the chat key. `s25` + flag side + no-prob look-alike. Root of the prompt-time creation itself (word rules in coachPhase0) stays a chat-extraction issue (R34-D-3 shape) — not touched. |

## Flags (code kept, default off = new behaviour; REMOVAL_CANDIDATES)
- `APP.Q31.BN36_PROB` — no prob is read (all readers back to the round-35 paths).
- `APP.Q31.BN36_STAGE` — the chat «whole answer» from page word evidence again.

## Gates
- `test_tour1_r36_bind36.js`: head NO ERRORS (see the final run in the RESUME card); base (aaf3d561 build) red with 9 named failures on the first 14 cases (xM ×2 + bad-prob record, s30 ×3 incl. contract, s37_prob, oA1 ×2); look-alikes and flag sides green on base.
- Story/stage banks: r23_story, r25_story, r26_story, r26_story_bank, r27_classify, r31_stage — green (r31_stage needed one edit, below).
- Regression set on the head build (`S/bind36/head1.html`): r35_bind35 NO ERRORS · r35_stale35 NO ERRORS (12 replays) · bind_oracle **373/373** · r33_take NO ERRORS · r33_fcast PASS · r33_stale NO ERRORS (16) · r33_bigint NO ERRORS · r34_disp PASS (22 blocks) · r17_coach NO ERRORS · live_problem NO ERRORS.
- **Not completed (environment timeout, machine shared with other fixers):** r35_take — 20 blocks passed (D_dp2…A_s01_TK35_CHAIN), then the 3000 s timeout killed C_s23, C_s23_TK35_GUESS, A_s01_TK35_RECHK, D_arD1_p8; r32_corr — 13 blocks passed, timeout killed C_s23_p31/p33/p34 and D_tD3. Both tails were re-launched with ONLY= and a 7000 s timeout (`S/bind36/runreg3.sh`, logs `S/bind36/reg3_*.log`) and were still running at hand-back — **rerun them before merging**.
- `build.py --check` in sync; docs gate 14 passed.
- Edited another owner's test (minimal): `tests/test_tour1_r31_stage.js` REOPEN31 — B_s13 (B31·D11) removed from the reopen list, as its own comment requires «when the id is redone through a model report»: it now passes in the shipped state via the model-stage report; its two-sided check lives in r36 (`BN36_STAGE`).

## Replay (9 round-35 runs, 1,152 turns; BASE = base build, NEW = head build, same harness)
- Changed turns: 10, in 2 runs, all **environment**: A_s01 (314/366: timestamp ids `past32_…262/263`, `c3_…`; 350/352/378/379: two «بی موعد» 🎯 rows created in the same message swap order — equal sort key), D_s37 (47–55: timestamp inside `fixHist`). Unexplained: 0.
- A first NEW dump also changed A_oA1 (97 turns) and A_s06 (9 turns): both from the runner's arm-(m) `"prob": "1"`, which an early version read as the list's first item — wrong item (oA1: the job problem, not the party). Fixed (numbers are not ids); the second dump of both is identical to BASE.
- The recorded round-35 replies carry no `prob` (except those «1»s), so the replay shows that nothing changes without the field; the field's effects are proven by the injected cases above.

## Closed questions to her
- Page sys questions in the 9 replays: **50 ⇒ 50** (no new, none gone).
- With the field (injected): R35-D-1's forced coach question «منظورت کدام است؟» is not forced when prob is verified (−1 in s30); an unverifiable prob adds none.

## Not run
- The whole-tour replay of all 116 round-35 runs (only my 9).
- A live model run of the new contract field (`/api/inspection/audit/ai`).
- The pytest merge gate and `npm run build` (the coordinator's merge step).

## Open ruling requests
1. **Apply the harness patch** to the round-36 D kit before the tour (else R35-D-2 recurs whatever the page does).
2. Messages about a problem the prompt does not yet list (a new chat problem in that very message): should the contract allow `prob: "new"` so the model can say «a new problem» and the page start it from that message? (oA1 u16/u17 residual.)
3. B34·D11: the rule keeps one word-evidence path (her answer by the unknown's own verb) because the owner bank R26 Q6 counts it as the whole answer even when the coach says ph e/c. Keep, or require the model's ph "b" for every promotion?
