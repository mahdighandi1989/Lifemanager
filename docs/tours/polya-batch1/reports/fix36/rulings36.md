# Round-36 fixer rulings (main, 2026-12-25)

Decided from the owner's recorded concerns (page verifies and asks, meaning comes from the model; no lowered bar; no islands).

## bind36
1. **Harness patch `bind36_run35_pid.patch`:** yes. Apply it to the round-36 group-D kit before the live tour. R35-D-2 was a harness defect, so it is not counted as a page regression. LAUNCH36 must name the change.
2. **`prob: "new"`:** yes, as the next contract, not in merge36.
   - The page accepts it only if that same message created exactly one new problem. Otherwise it takes the old path and asks no new question.
   - It goes to the next binding fixer as the oA1 u16–u17 residual of A34-28.
3. **B34·D11 exception:** keep it. The R26 Q6 verb evidence is the owner's own banked rule (A26-29). Removing it would discard owner-approved evidence. Every other move to review needs the model's stage.
4. **Before merge36:** the r35_take and r32_corr tails that are re-running now (PID 13662) must be green. Merge36 reruns them anyway.

## date36
1. **D31-27, `fcast[].when`:** yes, with page verification. The field holds her own day words, and the page checks them against her message. It goes to the fcast-family builder together with R35-FCSPAN and `held_id`, not to date36.
2. **Renumber at merge:** yes. Merge36 assigns the final numbers in merge order.
3. **The three red date banks (r31_dates C211, r28 R3 #16/#18, r29 R4 #23):** they block date36's hand-back.
   - date36 resumes and runs `basecmp.sh` on the base build.
   - If base is red too: the cause predates date36; record it with its cause.
   - If base is green: bisect with DT36_SEEN, DT36_PAST and DT36_REC, then fix it.
   - Also run the regression tests not yet run: r32_ask, r33_stale, r33_take, r34_disp, r26_today, r33_fcast.

## date36 final hand-back (3ffe19ce): the three red date banks, caused by bind35
The banks are red on base and head alike. Each one turns green on base when bind35's flags BD35_SHOWN / BD35_R3 are on. Ruling, from "the page verifies what the model actually said":
1. **r28 / r29 (BD35_SHOWN):** a turn with **no `coach_state` report at all** counts as "not seen", and the old path applies. The bank stubs are such turns. Missing a report is not a model decision. "Seen and not closed" holds only when a `coach_state` that was shown the plan id is present and does not close the plan. The bank stays as it is; the page rule is narrowed. It must stay green for r35_bind35 and for C35-9 (round-35 s/aC3 replies, which do carry a report).
2. **r31 C211 (BD35_R3):** a «روزش گذشت — انجام شد؟» row that the page **rendered to her in «امروز» after her previous message** counts as asked. The page did put that question to her, whichever surface showed it. A row she was not shown since her last message does not count.
3. Both changes go to MERGE36, made by the merger at the root with a red-first case, an off-by-default flag that restores the old path, and the regression test set. They are not left for later: main stays blocked until all three banks are green.

## take36 hand-back (head 1fc9d49e, code 44b58042 + ab1a9fc0)
1. **A35-6, `sys_fit … undo:true`:** yes, as the next contract. The model's meaning decides whether a «نه» takes back the page's own ❓, and the page verifies that the sheet exists and that the ❓ is its own. It goes to the next take fixer. The page's `TAKE_BACK`/`backNow` reader stays closed while an ask is open; no widening.
2. **C35-10, refusing a quote from the current message:** keep the refusal, because it is verification. Her real correction must not be lost silently: the refusal reason (`retNote`) must reach the NEXT coach prompt, so the model re-sends with the right quote and no question goes to her. MERGE36 checks this. If it is not wired, the merger wires it red-first with a flag (an interaction fix inside the take family). Live round 36 watches pwC1 for it.
3. **r28_prior #221 / #234 red on base:** treated like the date banks. It must be resolved before main. MERGE36 finds the cause with the base flags, as date36 did. Then the merger either fixes it at the root, or, only if the bank expectation is outdated by an owner-ruled change, updates the bank with that ruling cited.
4. **C26-37 two-sided on TK36_GUESS, and r35_take TK35_GUESS needing both flags:** accepted. This follows the FIX36 ruling that a guess refuted on method stays refuted.
