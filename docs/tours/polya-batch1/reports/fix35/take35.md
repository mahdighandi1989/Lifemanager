# Round 35 fixer «take35» — take-back and correction-of-a-correction (§10.2, family root)

## ▶ RESUME
- **Branch / base:** local branch `fix35-take35` in worktree `S/wt_take35`, from 804c44bf (work branch head; code = a94f8a8b). Not pushed; main untouched.
- **State: GATES RUNNING (code frozen at 3abec88c, docs 84ea97f0).** Family fix in a27/a38/a46 committed; red-first test `tests/test_tour1_r35_take.js` red on base (804c44bf) for every id, green on head in the per-run subsets; docs WORKLOG 202 / PROGRESS 199 / §12 137 (next free numbers). The disk-full window (~01:37Z) hit the first full gate pass and base dump ⇒ both thrown away and re-run from scratch at 01:42Z (`S/t35/lane.sh L1 …`, `S/t35/dumps.sh` ⇒ `S/t35/lane_L1.sum`, `S/t35/diff.md`).
- **Next:** read `lane_L1.sum` and `diff.md`; classify every changed turn; count closed questions; fill the numbers below; hand back. If scratch is gone: re-create the base build (`git worktree add --detach S/t35/basewt 804c44bf`, build), re-run the lane list and dumps.

## Flags (APP.Q31, default off = new behaviour)
`TK35_CHAIN` (chain take-back), `TK35_T1` (window end after the whole action), `TK35_TBFIRST` (take-back before the meaning guards), `TK35_ARITH` (arithmetic verification of a changed result + truthful take-back of a refused correction), `TK35_REBASE` (correction of a correction = new correction of the same datum at its source), `TK35_GUESS` (✏️ without rests keeps a guess whose own computation does not use the edited datum), `TK35_RECHK` (recheck table from records).
