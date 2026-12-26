# REBUILD37 · dossier37 — 📜 dossier rows, labels, binding of records to problem/tool, stage bar

## ▶ RESUME
- **Branch / worktree:** `rb37-dossier37` (pushed after every green step), worktree `S/wt_dossier37`, cut from work-branch head 2c2f3eaa (code ceb2d851).
- **Brief:** `runners/REBUILD37.md` (dossier37 family).
- DONE step 1: inventory `reports/rebuild37/dossier37_inventory.md` (92 ids, 394 instances = unique round×scenario rows; r36 = 79; handed-over list at its end).
- Fixtures of 23 round-36 runs packed: `apps/learning-architecture/tests/fixtures/r37_dossier37/` (packer `tests/r37_dossier37_pack.js`).
- DONE step 2: spec `reports/rebuild37/dossier37_spec.md`.
- Step 3/4 committed (WIP, verifying): module `src/app/a52_dossier37.js` (namespace `APP.DS37` — `APP.D37` is date37's), flag `Q31.RB37_DOSSIER37_OLD`, call sites a27/a38/a40/a44/a45 (+ build.py list); suite `tests/test_tour1_r37_dossier37.js` (I = instance, L = look-alike, F = flag side; `RED_FIRST=1` on the base build). new4 build: 9/37 instances defective, 1 look-alike invalid (nB3 has one live problem — fixed the check); fixes since: nB1 ×3, s06, s09, bp1, oB1 titles.
- Running now: suite on final build (`S/rb37d/suite_new8.log`), red-first on base (`S/rb37d/suite_base2.log`), r31 full-replay base dump `S/rb37d/B112` (then NEW112 on the final build, diff + qcount).
- **Next:** read both suite logs → fix/record → N112 dump + diff (attribute every changed turn) → gates (r35/r36 tests, pass-B set, build --check, docs gate) → docs (WL/PR/§12 = next free numbers on this branch 211/208/146; brief's 213/210/148 renumbered at merge) → hand-back.
- **Next:** inventory file → spec → red-first suite `tests/test_tour1_r37_dossier37.js` → module `src/app/a52_dossier37.js` behind `RB37_DOSSIER37_OLD`.
- **Scratch (not needed to resume):** `S/rb37d/` (inv.py = id extractor, base.html = base build, BASE/ = base dump of the 23 runs).
