# Handoff — Pólya tour round 31, fixer «harness», 2026-12-18

Tests and fixtures only — no page source changed. Contracts every other round-31 fixer (and the coordinator's post-merge diff) must respect.

## C218 — one boot module for every browser page test
- `apps/learning-architecture/tests/lla_boot.js` is THE way a page test gets a browser: `const { chromium } = require('./lla_boot.js');`
  (same API as playwright). Every page created through it (`browser.newPage`, `browser.newContext().newPage`, `launchPersistentContext`)
  carries the store guard: before each `p.goto` / `p.reload` the store is snapshotted into `window.name`; the new document's first script
  restores it if it is empty or stale (counted); a navigation that still lost the store is redone (`LLA_GUARD_RETRIES`, default 2), then throws
  `harness invalid (no page verdict)` — the test fails red, never green.
- **Never `require('playwright')` in a new `tests/test*.js`.** `test_lla_boot_guard.js` fails the gate on any page test that does.
- `LLA_GUARD_LOG=<file>` logs every guarded navigation (`nav`), restore (`restored on …`), retry (`retry …`) and failure (`INVALID …`).
- Replays: `tour1_replay_guard.js` now only re-exports `lla_boot.js` (`INIT`, `before`, `after`, `guarded`) — quarantined, kept because
  `tour1_r26_replay.js` / `tour1_r28_replay.js` and group D's `run31.js` read it. `guarded()` also retries a replay whose navigation threw
  «harness invalid».
- A test that clears the store on purpose before a reload keeps it cleared (the snapshot is taken right before the navigation).
- A page opened in a context that already has a store (a second tab, or a page opened after `close()` of the first — `test_idea_v2.js`
  lost its store this way in pool run 0) is restored from a snapshot taken before `close()` or from a live sibling page.

## C206 — frozen fixtures of all 112 round-31 runs, and the whole-tour diff
- `apps/learning-architecture/tests/fixtures/r31_tour/<G>_<sid>.json` — the r28 fixture format (`t0`, `base`, `inject`, `steps`, `replies`, `keys`)
  plus `flavour` (A/B/C/D: which runner harness drove the run), `t0real`, `st` (start of every step, ms from run start), `rt` (time of every
  model reply), `pids` (recorded problem ids in creation order), `terr`/`terr0` (scratch territory builds rebuilt from the runners' own tools),
  `snapRestore` (D only). Steps marked `ins` are not runner controls (routine notes the runner wrote on the sheet file between steps).
  `<G>_<sid>.ref.json.gz` — the page output of the runner's own run, turn by turn. `INDEX.json` — the run list. Packed by `tests/r31_pack.js`
  from `T/round31{A,B,C,D}` (read-only). No e-mail address, no symlink (`test_tour1_r31_fixtures.js` checks both, plus the 112-run count).
- `apps/learning-architecture/tests/tour1_r31_fullreplay.js`:
  - `dump --out DIR [--jobs N] [--only A_s01,…]` replays every run on the current `dist/` and dumps every turn: the reference-shaped
    page output (`r`) and a read-only rich dump (`d`: 📜 lines of every live problem and of the session, 🧭 `ROUTE.model`, «امروز» = `dueList`,
    deadlines, session plans, 🎯 preds and fcast, every chat line with its marks/fields, the number of page lines).
  - `ref --dump DIR` compares a dump with the round-31 reference and lists every non-reproducing turn with its cause.
  - `diff BASE_DIR NEW_DIR --exclude tests/fixtures/r31_tour/NONREPRO.json --report FILE.md` lists every changed turn (every field of `r` and `d`).
- **How every fixer runs its C206 diff:** dump on BASE31 (worktree at BASE31 + this branch's tests) and on your branch, each with
  `LLA_BROWSER_JOBS`-sized `--jobs` (≤ your share of the machine), then `diff` with `--exclude tests/fixtures/r31_tour/NONREPRO.json`.
  The turns in `NONREPRO.json` are the ONLY turns that may be excluded (by run and turn, with their cause). Every other changed turn is listed
  as intended or «side effect».
- **Reproduction and determinism (BASE31):** 8130/8281 turns reproduce the runners' own page output; `NONREPRO.json` names the other
  151 plus 48 turns where two BASE31 replays differ (199 turns, 23 runs, each with its cause). With that exclusion two BASE31 replays diff to 0.
  `diff` compares the rich 📜 / fcast / «امروز» / dates lists as sets (their order depends on async timing); the page text (`r.x`) and the
  runners' probes (`r.e`) of the same turns still show order changes.
- Each fixer: dump BASE31 once (`--jobs` ≤ your share), dump your branch, `diff BASE NEW --exclude tests/fixtures/r31_tour/NONREPRO.json`.
  Expect ~1 h per full dump at 4 jobs. A replay that loses its store after the retries fails with «harness invalid» — re-run it, never count it.
- The comparison normalises only: problem ids (by first appearance), other random record ids (`xx_m…`), copy-ask ids (`ca…`), chat ids,
  ISO timestamps, the hour:minute of the day, and the page file path. Nothing else.

## Functions changed
None in `src/`. New: `tests/lla_boot.js`, `tests/r31_pack.js`, `tests/tour1_r31_fullreplay.js`, `tests/test_lla_boot_guard.js`,
`tests/test_tour1_r31_fixtures.js`, `tests/fixtures/r31_tour/`. Changed: `tests/tour1_replay_guard.js` (re-export), every `tests/test*.js` and
`scan_epi.js` (one line: `require('./lla_boot.js')` instead of `require('playwright')`).

## Tail / scenario ids handed over
None (harness owns no tail ids, per FIX31).
