# FIX36B — fix the FILTER36 defects on merge36 (worker brief)

Read fully: reports/fix36/merge36_filter.md (D1, D2, D3, W1–W3), reports/fix36/merge36.md, rulings36.md, take36_handback.md, bind36_handback.md,
apps/learning-architecture/AGENTS.md. Probes: /tmp/claude-0/s/967059300564/scratchpad/f36/probe/ (ret36*.js, v1–v8, mind.js).
Branch `fix36b` from origin/merge36 3eadec08; worktree /tmp/claude-0/s/967059300564/scratchpad/wt_fix36b. Push only it, after every step.
Each item red-first (a test that fails on 3eadec08's build, from the recorded turn + look-alikes), behind a flag OFF→ON per house style
(this branch is the round-36 build, so the fix is meant to be ON in the merged tree — state the default you chose and why).
1. **D1 (M36_RETRY × TK36_CUR):** decide the re-send per item from a snapshot of the refused note taken at turn start; the re-send is checked
   against the refused message, every other item against her current message; any item refused while another landed reaches her (plain
   reason) and the next prompt's retNote. Red: C_pwC1 p29–p30 (both array orders and the two-actions forms); after the fix «۱۰۰ ⇒ ۲۱۰», never ۱۸۰.
2. **D2:** when retry36 swapped in the refused message, the a45 onState ledger update and the prLast25 line run against that message (umR);
   steps 1,2,3,7,8 get the stale mark as on the direct path.
3. **D3 (BN36_STAGE):** when the model's verified ph for her message is b and she answers the review content, credit the review answer even
   if the page stage was still execution (A_tA1 t77: بازنگری ۸۰٪ (۳/۳), session «بازنگری +» back) — the page verifies the model's ph, it does not interpret.
4. **W1 (DT36_SEEN, A_oA1 t63):** a plan_done whose id names no open plan is unverifiable ⇒ the old ask path, not «seen, not closed».
   (Zero-defect batch rule: even S3 counts.) W2/W3 are pre-existing: record, do not fix here.
Gates: the merge36 page-test set (merge36.md pass-B table) on the final build, all green; tests/test_tour1_r36_merge36.js + your new test;
build.py + --check; docs gate 14 (`S/venv/bin/python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`).
Then a whole-tour r31 dump of your final build (`tests/tour1_r31_fullreplay.js --jobs 3`, out S/fix36b/NEW112) and a diff against
S/m36/NEW112: list every changed turn and attribute it to D1–D4 (0 unexplained); closed-question count vs 257 (S/m36/qcount method).
Docs: WORKLOG 210 / PROGRESS 207 / HANDBOOK §12 145, AUDIT_LOG, REMOVAL_CANDIDATES if a flag, experiences merge.
Card reports/fix36/fix36b.md after every step. Commits `type(scope): summary`, no trailers; never force-push; no owner e-mail; kill only own PIDs;
df first (floor 3 GB). Never build/run in /home/user/Lifemanager. Hand-back: per item FIXED/OPEN with red→green, the diff table, q count, gates.
