# MERGE35 — combine the three round-35 fixers and run the merged-tree filter, part (a)+(b) (worker brief)

Coordinator decision 2026-12-24 08:15Z. All three fixers are back (reports/fix35/{stale35,take35,bind35}_handback.md — read all three).
S = /tmp/claude-0/s/967059300564/scratchpad. Python venv S/venv/bin/python. Never build/run in /home/user/Lifemanager; absolute paths only.

1. Branch `merge35` from the work branch `claude/life-program-flow-diagram-q37jvr` (fetch it; tip ≥ 9a2e805f), worktree S/wt_merge35. Push only `merge35`.
   Merge, each with `git merge --no-ff --no-commit`, in this order: fix35-stale35 (0dbc9c58), fix35-take35 (bc49497b), fix35-bind35 (4494cc5f).
   All three came from 804c44bf (code a94f8a8b).
2. Conflicts:
   - src: keep BOTH sides' behaviour (every fixer's flag must stay two-sided, off by default). a27 was touched by all three
     (stale35: S35_ANS dispatch gate, S35_ORDRES; take35: undoFind33 chain, stampT1_35, tbPre35, arithVeto35; bind35: R3/SHOWN paths).
     Read both sides of every hunk; never pick one side blindly. Record each hand-resolved hunk in the filter report.
   - `tests/r34_pack.js` + `tests/fixtures/r34_tour/`: all three wrote them. Make one packer (byte-identical where they agree), fixture dir =
     union of runs (stale35 13, take35 9, bind35 16); a run present in two branches must be byte-identical or re-packed from
     T=S/tour1_polya (read only) by the one packer, and every fixer test that reads it must still pass.
   - bind35 edited tests/test_tour1_r33_take.js (B_oB1 with ['BD35_GOAL'], B_dB1 with ['BD35_SHOWN']): keep, and check take35's file stays green.
   - Docs renumber: stale35 = WORKLOG 202 / PROGRESS 199 / HANDBOOK §12 137 (as is), take35 ⇒ 203/200/138, bind35 ⇒ 204/201/139.
     WORKLOG/PROGRESS/AUDIT_LOG/REMOVAL_CANDIDATES/experiences: union. HANDBOOK: ours + the new §12 rows. Hashed lla assets that conflict:
     `git rm --cached` them; llaBundle.js `--ours`; then `python apps/learning-architecture/build.py`, `--check` in sync, docs gate
     (`S/venv/bin/python -m pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py` = 14 passed).
3. Part (a) page tests on the merged build (LLA_BROWSER_TIMEOUT=3600 node <file> from apps/learning-architecture/tests/), run DETACHED,
   ≤ 3 jobs at once, logs in S/m35/: test_tour1_r35_stale35, test_tour1_r35_take, test_tour1_r35_bind35, test_tour1_r34_disp,
   test_tour1_r33_stale, test_tour1_r33_take, test_tour1_r33_fcast, test_tour1_r33_bigint, test_tour1_r32_corr, test_tour1_r32_ask,
   test_tour1_r31_bind_oracle, test_tour1_r31_f8_pilot, test_tour1_r17_coach, r22–r30 correction tests, r26–r29 correction banks,
   r26–r31 arith, r31_propagate, plus all tests/test_ml2_*.js. Any red ⇒ find which side and fix it in merge35 red-first (an interaction
   fix is allowed only where both fixers' tests stay green); record it.
4. Part (b) whole-tour dump: `tests/tour1_r31_fullreplay.js --jobs 3`, detached, 112/112 runs, into S/m35/NEW112. BASE = the merge34 tree
   a94f8a8b; its dump S/m34/m34/NEW112 was made 12-23 — make a fresh BASE dump today too (S/m35/BASEtoday) from `git archive a94f8a8b`
   + build.py so date/ms drift can be separated. Produce the turn-level diff (as in reports/fix34/merge34_filter.md §0–1) into S/m35/diff.md.
   Do NOT classify it yourself — an independent classifier does that next. Count the page's closed questions to her on both sides.
5. Disk: check `df -h /tmp/claude-0` before every dump; keep ≥ 3 GB; delete only your own dumps; never delete m34, base_full, worktrees.
6. Commits `type(scope): summary`, no trailers, no model ids. Never force-push. No owner e-mail in files. Resume card
   `docs/tours/polya-batch1/reports/fix35/merge35.md` refreshed + pushed after every step.
Hand-back: merge head, hand-resolved hunks, page-test table, dump paths + counts, diff summary, question counts, anything red.
