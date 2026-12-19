# Round-31 fixer «harness» — hand-back (C218 + C206)

Branch: `worktree-agent-a819e533adbd34883` (BASE31 04e8378e merged first). Tests and fixtures only — **no page source changed** (`src/` untouched; dist is BASE31's).

## Commits
- `febc6172` test(lla): C218 one boot module guards the store for every browser page test
- `280e6039` test(lla): C206 frozen fixtures of all 112 round-31 runs + whole-tour replay/dump/diff
- `ab88bc7f` test(lla): C218 guard a new page of a used context (snapshot before close / from a sibling)
- `5b2bfa4f` test(lla): C206 replay reproduces 8130/8281 round-31 turns on BASE31; NONREPRO lists the rest by name
- `6b966396` docs(lla): round-31 harness — WORKLOG 180, PROGRESS 177, handbook §10/§12, AUDIT_LOG, handoff note, experiences
- `df1cfe8a` docs(lla): round-31 harness — serial proof in WORKLOG 180 (216/216, verdicts equal the three pool runs)
- (this report) docs(tour): round-31 harness hand-back

## C218 — one boot module for every browser page test
- **Root cause (harness, not page):** the store guard (snapshot in `window.name`, init-script restore, validation, retry) lived only in the replay library (`tour1_replay_guard.js`). Every other page test reloaded unguarded. `LLA_GUARD_LOG` shows the class is common: even **serial** runs restore stores (`test_tour1_r19c_sched.js` 10 of 81 navigations, `test_tour1_r30_story_replay.js` 15 of 69).
- **Change:** `apps/learning-architecture/tests/lla_boot.js` wraps playwright's `chromium`; every page from `launch()`/`newContext()`/`newPage()`/`launchPersistentContext()` gets the init script and guarded `goto`/`reload` (snapshot → navigate → validate: empty, stale, or fewer keys with no restore ⇒ redo the navigation with the snapshot, up to `LLA_GUARD_RETRIES`=2 ⇒ `harness invalid (no page verdict)`). All 205 page tests + `scan_epi.js` migrated by one line; `tour1_replay_guard.js` re-exports (quarantined, not deleted).
- **Second root cause, found by pool run 0:** `test_idea_v2.js` went red in the pool — the page it opens **after closing the first page** of the same context saw an empty store, and about:blank has no snapshot. The module now snapshots a page before `close()` (or peeks a live sibling page) and restores through a one-shot page init script.
- **Tests:** `test_lla_boot_guard.js` (on the page): restore after an emptied store (counted), red path «harness invalid» when every try loses it, retry path valid on try 2, new-page-after-close restore, look-alike «a test that clears the store itself keeps it cleared», and a static check that no page test reads playwright directly (red on BASE31: module absent / 205 tests unmigrated).
- **Proof (whole page suite through the pytest gate module, 4-job pool, `LLA_GUARD_LOG`):**

| run | result | navigations | restores | retries | invalid |
|---|---|---|---|---|---|
| pool 0 (before the new-page fix) | 215 passed, **1 failed** (`test_idea_v2.js`, the gap above) | 1052+ | 122+ | 0 | 0 |
| pool 1 | 216 passed | 1698 | 173 | 0 | 0 |
| pool 2 | 216 passed | 1698 | 190 | 0 | 0 |
| pool 3 | 216 passed | 1698 | 172 | 0 | 0 |
| serial (`LLA_BROWSER_JOBS=1`, 3 h 25 min) | 216 passed | 1698 | 139 | 0 | 0 |

  Verdicts of pools 1–3 are identical test by test (216/216) and identical to the serial run (216/216 same verdicts): zero changed verdicts, zero unrecovered losses. Pools 1–3 ran while the C206 replays also loaded the machine (heavier than a normal gate); the serial run overlapped pool 3.

## C206 — frozen fixtures, whole-tour replay, reproduction
- `apps/learning-architecture/tests/fixtures/r31_tour/`: all **112** runs (A 21, B 34, C 21, D 36; **8281** turns), 13 MB; r28 fixture format + `flavour`, `st`/`rt`/`ot` (step and reply times), `pids`/`rids` (creation order), `terr` (scratch territory builds: A rebuilt from `mkpage.py`, B extracted from the runner's own `page_*.html`, C from `mkbuild*.py`, D from `mkbuild.py` + `mkoD1.py`), plus `<run>.ref.json.gz` = the page output of the runner's own run per turn. Packed by `tests/r31_pack.js` (read-only on T). No e-mail address (grep in the packer + `test_tour1_r31_fixtures.js`), no symlink, only what replay reads.
- `tests/tour1_r31_fullreplay.js` `dump` / `ref` / `diff` / `nonrepro` (usage in its header and in the handoff note).
- **Reproduction on BASE31: 8130 / 8281 turns identical** to the runner's own page output (normalised only: random ids, ISO times, hour:minute of day, page file path). **Determinism:** two full replays of BASE31 differ in 94 turns (48 of them not already in the list) — asynchronous work ordering under load. With `--exclude tests/fixtures/r31_tour/NONREPRO.json` the two BASE31 replays diff to **0**.
- **Harness root causes found and fixed by turn-by-turn reproduction (all in the pack/replay, none in the page):** A `clock0` was rewritten by the runner for restarts (initial clock is start.sh's default); A/C "exit" = harness restart (clock re-install for A); B routine notes, scratch `PAGE` and kill-and-restart come from `seq.json` hooks; C `__setPage` takes effect at the next restart; D scratch build from the first document, and the final reload of older run31 versions; replies keyed with record ids normalised (`pq_`, `fc_`, `achat_` appear in "[سامانه: … باز شد]" prompts) and those ids mapped by creation order; problem ids paired by their time-ordered id; replies the runner wrote after the 500 ms capture of a click/✏️/eval step held until the capture; the rich dump runs on a deep copy of the store (on live records `APP.dossier` completes events in memory and changed A_aA3/B_nB1).

### Every non-reproducing / nondeterministic turn (excluded BY NAME — `NONREPRO.json`, 199 turns in 23 runs)
Causes: **ORDER** same content, different order of records/same-time events (sub-second timing); **TIMING** a reply/page line arrived before vs after the 500 ms capture; **CARRY** continuation of the run's earlier divergence; **PROBE** the runner's probe prints a raw store slice starting inside a timestamp/random id; **REPLY** the page sent a prompt whose recorded reply is not in the fixture; **DOM** empty `style=""` left by a highlight; **NONDET** two replays of the same build differ; **UNEXPLAINED** root not identified.

| run | turns | turn: cause |
|---|---|---|
| A_oA1 | 5 | 74 ORDER; 76 ORDER; 106 ORDER; 108 ORDER; 127 ORDER |
| A_s01 | 23 | 22 DOM; 108 ORDER; 113 NONDET; 129 NONDET; 144 NONDET; 165 NONDET; 186 NONDET; 221 NONDET; 250 NONDET; 284–285 TIMING; 286 REPLY; 287–293 TIMING; 294 CARRY from turn 293; 315 CARRY; 325 CARRY; 330 CARRY |
| A_s03 | 8 | 170 NONDET; 187 NONDET; 204 NONDET; 231 NONDET; 258 NONDET; 285 NONDET; 317 NONDET; 339 NONDET |
| A_s05 | 15 | 106 ORDER; 108 ORDER; 121 ORDER; 123 ORDER; 134 ORDER; 136 ORDER; 153 ORDER; 155 ORDER; 172 ORDER; 174 ORDER; 192 ORDER; 194 ORDER; 211 ORDER; 223 ORDER; 225 ORDER |
| A_s07 | 9 | 71 ORDER; 75 ORDER; 77 ORDER; 129 ORDER; 141 ORDER; 156 ORDER; 171 ORDER; 186 ORDER; 205 ORDER |
| B_aB2 | 9 | 16–24 NONDET |
| B_dB1 | 2 | 13 TIMING; 41 TIMING |
| B_dB2 | 23 | 9–14 TIMING; 15 CARRY from turn 14; 16–31 NONDET |
| B_dB3 | 1 | 14 TIMING |
| B_oB1 | 47 | 7 UNEXPLAINED; 8–53 CARRY from turn 7 |
| B_s13 | 2 | 31 NONDET; 38 NONDET |
| B_s17 | 1 | 34 TIMING |
| B_s18 | 2 | 49 ORDER; 54 ORDER |
| B_s19 | 2 | 97 ORDER; 101 ORDER |
| B_tB1z | 23 | 18 REPLY; 19–32 TIMING; 33–40 CARRY from turn 32 |
| C_s22 | 2 | 29 PROBE; 39 PROBE |
| C_s29 | 7 | 97 ORDER; 103 ORDER; 110 ORDER; 113 ORDER; 119 ORDER; 128 ORDER; 138 ORDER |
| D_s31 | 2 | 55 NONDET; 57 ORDER |
| D_s32 | 3 | 18 ORDER; 42–43 ORDER |
| D_s35 | 1 | 50 PROBE |
| D_s37 | 4 | 47 PROBE; 49 PROBE; 52 PROBE; 55 PROBE |
| D_tD2 | 5 | 38 NONDET; 47–50 NONDET |
| D_tD4 | 3 | 32–34 ORDER |

Notes on the two big blocks: **B_oB1 7–53** — at turn 7 the model's `go route achat_…` showed the generic «از صورت تا خواسته» in the runner's run and the session-titled route in the replay; root not identified (oB1's harness started twice with no hook recorded — `round31B/pids.txt`). **B_tB1z 18–40** — the page's follow-up «[سامانه: «مسئلهٔ حل‌نشدهٔ خودم» باز شد …]» prompt differs from the recorded one (tB1z's harness started 14 times, one recorded restart).

## Proof of no page change
`git diff 04e8378e -- apps/learning-architecture/src apps/learning-architecture/build.py` is empty.

## Tail / (c) scenarios / C220
None assigned to harness (FIX31: «C218, C206 are its whole concern»).

## Progress columns
- families closed: — (harness owns none); tail ids closed/assigned: 0/0; (c) scenarios: 0/0;
- corpus/oracle: n/a; side effects: none in the page (tests only). The migration changed no test verdict (pools 1–3 = 216/216 each and serial = 216/216).

## Not done
- B_oB1 turn 7 root not identified (47 turns excluded by name); B_tB1z 23 turns tied to unrecorded harness restarts.
- The replay's clock flows in real time between fast-forwards, so asynchronous work can finish in a different order under load (94 turns between two BASE31 replays; all listed). A step-driven clock would make it deterministic; not attempted (risk to runner evals that await real timers).
- Rich dump compares 📜, fcast, «امروز» and dates as sets in `diff` (order changes inside them are seen only through `r.x`/`r.e` of the same turn).
- Restart points of group B harnesses outside hooks (oB1, s13, s17, aB3x, tB1z) are not recorded by the runner, so they are not replayed.
