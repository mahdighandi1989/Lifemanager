# merge36 — round-36 merge of bind36 + date36 + take36, bank rulings, whole-tour dump (resume card)

## ▶ RESUME
- Branch `merge36` (worktree S/wt_merge36, S = the session scratchpad), from work branch 3803ee67. Pushed: `merge36` only.
- **Step 1 (bind36 df4af41d, date36 7a70f254) DONE.** take36: hand-back not yet on origin (`fix36-take36` head cc90846f; check `git ls-remote origin refs/heads/fix36-take36` + `reports/fix36/take36_handback.md`).
- **Step 3 DONE (8bed7a85):** bank rulings (a) `M36_SHOWN`, (b) `M36_R3`, (c) `kit/round36/D/tools/run36.js`. Builds: `S/m36/h0.html` (bind36+date36, before the rulings, md5 6a0b340b…), `S/m36/h1.html` (with the rulings, bundle `lla.5dbac61d93.js`).
  Docs of the rulings are numbered **WORKLOG 208 / PROGRESS 205 / §12 143 for now** (the docs gate refuses gaps); when take36 is merged, take36 takes 208/205/143 and these move to 209/206/144.
- **Step 4 pass A running** (detached, 2 lanes, `S/m36/lanes.sh`, build h1, logs + `status.txt` in `S/m36/a1/`) — 56 tests, without take36. After take36 is merged: rerun the whole set (+ r36_take36) on the final build.
- **Next:** wait for take36's hand-back ⇒ merge it (step 1–2) ⇒ renumber the ruling docs ⇒ step 4 on the final build ⇒ step 5 dumps.

## Bank rulings (step 3) — red-first
| bank | h0 (before) | h1 (after) | log |
|---|---|---|---|
| r28_dates_bank ONLY=16,18 | red 2 (#16, #18, TK33_DONE old-path mode) | NO ERRORS | `S/m36/rf_h{0,1}_r28.log` |
| r29_dates_bank ONLY=3,23 | red 28 (#3, #23 over 7 weekdays) | NO ERRORS | `S/m36/rf_h{0,1}_r29.log` |
| r31_dates ONLY=C211 | red («C211 «فرستادم» ⇒ ردیف بسته», D6 run) | NO ERRORS | `S/m36/rf_h{0,1}_r31.log` |
| new `test_tour1_r36_merge36.js` (8 checks) | 4 red (both id checks of each ruling) | NO ERRORS | `S/m36/t36m_h{0,1}.log` |
- (a) a27 `csExtra` sets `coach.csRep36 = {at, plan}` (plan = the turn's coach_state has plan / plan_done / past / step); a41 `doneFromHer28` uses bind35's `sh35` («seen and not closed») only when `csRep36.plan` is true for this message. The ruling said «no coach_state at all»; the bank stubs actually send an empty coach_state (`__cs({})`: ph/said only), so the criterion is «no report about her plans» — same intent. dB1 p14 and aC3 p42 carry `past`, so bind35's verdict stays there.
- (b) a41: the «روزش گذشت» rows that `A.dueList` builds (home «کارهای موعددار», mind view) record which user message was her last when they were shown (`PR.shown36`, localStorage `lla.shown36`, keyed by session|plan|what|gone31.at, no S.put while listing); `seen35` also accepts a row shown while her previous message was the last one (`PR.today36`). `gone36` (date36's C35-9 rule) unchanged.
- (b) fix (second commit): the first version compared clock times and was flaky (pass A `test_tour1_r36_merge36` red once: the display and her message fell in the same ms under the fake clock — probe `S/m36/probe/b1.js`); now it compares message identity. Build `S/m36/h2.html` (bundle `lla.09b0ab696c.js`); rerun of the focused banks + merge36 test ×3 in `S/m36/rf2*.log`.
- (c) `kit/round36/D/tools/` = copy of round35's tools; `run36.js` = run35.js + `bind36_run35_pid.patch` (+ one header line). `queue.sh` in the copy still names round35D/run35.js — LAUNCH36 must point it at run36.js.
## Merges (each `--no-ff --no-commit`, then committed)
| commit | merged | conflicts |
|---|---|---|
| df4af41d | fix36-bind36 (ac891417) | none |
| 7a70f254 | fix36-date36 (3ffe19ce) | a27 STATE_X, docs ×6, hashed lla assets, llaBundle.js |

## Hand-resolved hunks
- **a27 `STATE_X` («# گزارشِ وضع» contract), one line:** ours (bind36) added the `prob "شناسه"` clause before `defer`; theirs (date36) added the `every {unit,n,quote}` clause inside `plan`. Resolved = date36's line + bind36's `prob` clause inserted at the same place (before `؛ defer {`). Both fields appear; nothing else in the line differs.
- `tests/r35_pack.js`: identical blob (955c8420) on all three fixer branches ⇒ one packer, no conflict.
- `tests/fixtures/r35_tour/`: union; the only shared run A_s01 (.json + .ref.json.gz) is byte-identical on all three branches.
- Docs (WORKLOG/PROGRESS/HANDBOOK §12/AUDIT_LOG/REMOVAL_CANDIDATES/experiences): union, ours first; date36 side renumbered 206⇒207 / 203⇒204 / §12 141⇒142 (script `S/m36_union.py`). bind36 stays 206/203/141.
- Hashed lla assets: conflicting ones `git rm --cached`, llaBundle.js `--ours`, `build.py`. `--check` in sync; docs gate (handbook + supervisor_ownership) 14 passed.
- Rulings docs (8bed7a85): WORKLOG/PROGRESS/§12/REMOVAL_CANDIDATES/AUDIT_LOG/experiences appended (see RESUME for the numbering).
