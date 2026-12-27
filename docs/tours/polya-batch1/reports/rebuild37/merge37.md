# merge37 — the rebuild families merged (brief runners/MERGE37.md)

## ▶ RESUME
- Branch `merge37` (worktree S/wt_merge37) from rb37-dossier37c 124db448. Scratch S/m37.
- DONE step 1: merged origin/rb37-date37b 7606631b (44bdabce) and origin/rb37-engine37 c19520f8 (0cdc1cc7); normal merges. build.py list = base list + `a50_engine37.js` right after a26 (a50_date37, a52_dossier37 after a47). APP.E37 / APP.D37 / APP.DS37 and flags RB37_ENGINE37_OLD / RB37_DATE37_OLD / RB37_DOSSIER37_OLD distinct; no ML2 name in src/app. Bundles rebuilt by build.py (bundle lla.c2e459333a.js). Docs: date37b ⇒ WORKLOG 215 / PROGRESS 212 / §12 150, engine37 ⇒ 216 / 213 / 151 (engine37's WORKLOG heading and PROGRESS row date set to 2026-12-27, the merge day, because the ledger gate needs non-decreasing dates). r36_pack.js: engine37's code (round35 attachment fallback) with date37's header. AUDIT_LOG / REMOVAL_CANDIDATES unioned. Docs gate 14 passed, build --check in sync.
- NEXT step 2: three suites + pass-B 66 + dossier page tests on the merged build; step 3 full r31 replay.
