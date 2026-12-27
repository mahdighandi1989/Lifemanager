# MERGE37: merge the rebuild families (worker brief)

S = /tmp/claude-0/s/967059300564/scratchpad.

## Setup
- Make branch **merge37** from origin/rb37-dossier37c 124db448. It carries round-36 ceb2d851, date37 and dossier37/37b/37c.
- Use worktree S/wt_merge37.

## Steps
1. **Merge origin/rb37-date37b 7606631b**, then **origin/rb37-engine37 c19520f8**. Use a normal merge, never a rebase or a force.
   - build.py file list: keep every module, in load order. a50_engine37 loads right after a26 (its own note). Check that APP.E37, APP.D37 and APP.DS37 and ML2's names don't collide.
   - The bundle and the docs bundles are rebuilt with build.py, never taken from either side.
   - Renumber the docs. Already on the base: 211/208/146 date37, 212/209/147 dossier37, 213/210/148 dossier37b, 214/211/149 dossier37c. Add date37b as 215/212/150 and engine37 as 216/213/151.
   - Union the AUDIT_LOG, REMOVAL_CANDIDATES and experiences entries.
2. **Tests on the merged build.** All three suites must keep their hand-back numbers:
   - `test_tour1_r37_engine37.js`: 28/28;
   - `test_tour1_r37_date37.js`: 7/35, 0/72;
   - `test_tour1_r37_dossier37.js`: 2/57, 0/52.

   Also run pass-B 66 plus the dossier page tests (no new red), and the docs gate (14 passed, `build.py --check` in sync).
3. **Full r31 replay** (`tests/tour1_r31_fullreplay.js`, 112 runs) of the merged build into S/m37/NEW112, and a fresh dump of the ceb2d851 base into S/m37/BASEtoday.
   - Write diff.md / diff_all.md / diff_runs.md / diff.json, with NONREPRO excluded, and q.json (qcount).
   - Attribute every changed turn to a family, using each tip's own dump or the merged tree with one `RB37_*_OLD` flag on at a time.
   - Mark INTERACTION (two modules on one turn) separately.
   - Write it all to `reports/rebuild37/merge37.md`.
4. **Push merge37** after each step and keep a RESUME card at the top of merge37.md.
5. **Hand back** with the commit, the bundle, the numbers and every INTERACTION turn.

engine37b (in progress) is merged on top later as a separate small step, when the coordinator says so.

## Rules
- Commits are `type(scope): summary` with no trailers. Never force-push. Push only merge37.
- No owner e-mail in any file. No model calls are needed.
- Kill only your own PIDs. Disk floor is 3 GB: delete your own dist dirs after their dumps.
