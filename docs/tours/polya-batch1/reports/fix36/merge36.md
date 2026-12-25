# merge36 — round-36 merge of bind36 + date36 + take36, bank rulings, whole-tour dump (resume card)

## ▶ RESUME
- Branch `merge36` (worktree S/wt_merge36, S = the session scratchpad), from work branch 3803ee67. Pushed: `merge36` only.
- **Step 1 (bind36, date36) DONE.** take36: hand-back not yet on origin `fix36-take36` (checked 2026-12-25 ~08:20Z, head cc90846f, no take36_handback.md).
- **Next:** step 3 (bank rulings a/b/c, red-first), then step 4 page tests on the merged build (max 2 node jobs while take36 runs).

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
