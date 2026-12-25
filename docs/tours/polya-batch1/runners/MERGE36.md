# MERGE36 — combine the three round-36 fixers, do the bank rulings, and dump the whole tour (worker brief)

Coordinator decision 2026-12-25 07:55Z.
- bind36 and date36 are back. take36 is still running its gates; its hand-back will land on origin `fix36-take36` as `reports/fix36/take36_handback.md`.
- Read first: reports/fix36/{bind36,date36}_handback.md and reports/fix36/rulings36.md (all on the work branch). Read take36's hand-back when it lands.
- S = /tmp/claude-0/s/967059300564/scratchpad; Python venv S/venv/bin/python.
- Never build or run in /home/user/Lifemanager. Use absolute paths only.

1. **Branch and merge order.**
   - Make branch `merge36` from the work branch `claude/life-program-flow-diagram-q37jvr` (tip ≥ 2fe1f47f), worktree S/wt_merge36. Push only `merge36`.
   - All three fixers came from code aaf3d561 (= 682d62c7 on the work branch). Merge each with `git merge --no-ff --no-commit`, in this order:
     - fix36-bind36 (ac891417)
     - fix36-date36 (3ffe19ce)
     - fix36-take36: only once its hand-back is on origin. Meanwhile do steps 2–3 for the first two.
   - Check `git ls-remote origin refs/heads/fix36-take36` about every 30 minutes. Merge take36's head when its card says hand-back.
2. **Conflicts.**
   - src: keep BOTH sides' behaviour. Every fixer's flag must stay two-sided and off by default:
     - bind36: BN36_PROB, BN36_STAGE
     - date36: DT36_PRL, NOR, SEEN, PAST, EDG, LATER, REC
     - take36: TK36_*
   - a27 (the «# گزارشِ وضع» contract) gets bind36's `prob` and date36's `plan.every`. Both must appear.
   - Read both sides of every hunk; never pick one side blindly. Record each hand-resolved hunk in your report.
   - `tests/r35_pack.js` + `tests/fixtures/r35_tour/`: all three wrote them. Keep one packer, and make the fixture dir the union of the runs. A run present on two branches must be byte-identical, or re-packed from T=S/tour1_polya (read only). Every fixer test must still pass.
   - Docs renumber, in merge order:

     | Fixer | WORKLOG | PROGRESS | HANDBOOK §12 |
     |---|---|---|---|
     | bind36 | 206 (as is) | 203 | 141 |
     | date36 | 207 | 204 | 142 |
     | take36 | 208 | 205 | 143 |

   - WORKLOG/PROGRESS/AUDIT_LOG/REMOVAL_CANDIDATES/experiences: union.
   - Hashed lla assets that conflict: `git rm --cached` them, take llaBundle.js `--ours`, then run `build.py`. `--check` must be in sync and the docs gate must give 14 passed.
3. **Bank rulings (rulings36.md, date36 section). These are code changes in merge36, red-first, each behind an off-by-default flag that restores the old path.**
   - (a) BD35_SHOWN narrowing: a turn with no `coach_state` report at all counts as "not seen", so the old path applies. "Seen and not closed" holds only when a report that was shown the plan id is present and does not close it.
     - Must turn r28_dates_bank R3 #16/#18 and r29_dates_bank R4 #3/#23 green.
     - Must keep r35_bind35 (incl. C35-9 / aC3) and test_tour1_r36_date36 green.
   - (b) BD35_R3: a «روزش گذشت — انجام شد؟» row the page rendered to her in «امروز» after her previous message counts as asked. A row she was not shown since then does not.
     - Must turn r31_dates C211 green.
     - Must keep r35_bind35 BD35_R3 cases green.
   - (c) Apply `reports/fix36/bind36_run35_pid.patch`, the R35-D-2 harness fix, to a copy at `kit/round36/D/tools/run36.js` (create kit/round36/D/tools from round35's). Never edit the round-35 kit.
   - Docs for (a)/(b): WORKLOG 209 / PROGRESS 206 / §12 144, REMOVAL_CANDIDATES, AUDIT_LOG.
4. **Page tests on the merged build** (from apps/learning-architecture/tests/, `LLA_BROWSER_TIMEOUT=3600 node <file>`).
   - Run DETACHED, at most 2 jobs at once (take36 shares the machine until it is done), logs in S/m36/.
   - Tests:
     - test_tour1_r36_bind36, r36_date36, r36_take36
     - r35_stale35, r35_take, r35_bind35
     - r34_disp
     - r33_stale, r33_take, r33_fcast, r33_bigint
     - r32_corr, r32_ask, r32_dates
     - r31_dates, r31_answer, r31_bind_oracle, r31_f8_pilot, r31_stage
     - r17_coach, r26_today, live_problem
     - r27/r28/r29 dates banks
     - r23/r25/r26 story + r26_story_bank, r27_classify
     - r22–r30 correction tests, r26–r29 correction banks, r26–r31 arith, r31_propagate
     - all tests/test_ml2_*.js
   - Any red ⇒ find which side caused it and fix it in merge36, red-first. An interaction fix is allowed only where both fixers' tests stay green. Record it.
5. **Whole-tour dump.**
   - NEW: `tests/tour1_r31_fullreplay.js --jobs 2`, detached, 112/112 runs, into S/m36/NEW112.
   - BASE: S/m35/NEW112, the code 682d62c7 dump from 12-24. Also make a fresh S/m36/BASEtoday from `git archive 682d62c7` + build.py, so date/ms drift can be separated.
   - Write the turn-level diff (as in reports/fix35/merge35_filter.md) into S/m36/diff.md.
   - Do NOT classify it yourself; an independent classifier does that next.
   - Count the page's closed questions to her on both sides.
6. **Disk.** Run `df -h /tmp/claude-0` before every dump and keep ≥ 3 GB free. Delete only your own dumps. Never delete m35/NEW112 or the worktrees.
7. **Commits.** Format `type(scope): summary`, no trailers, no model ids. Never force-push. No owner e-mail in files.
   - Resume card: `docs/tours/polya-batch1/reports/fix36/merge36.md`. Refresh and push it after every step.

Hand-back:
- merge head
- hand-resolved hunks
- bank-ruling changes with their red-first proof
- page-test table
- dump paths + counts
- diff summary
- question counts
- anything red
