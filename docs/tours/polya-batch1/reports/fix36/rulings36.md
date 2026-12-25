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
