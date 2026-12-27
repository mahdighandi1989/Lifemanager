# REBUILD37 · dossier37 — 📜 dossier rows, labels, binding of records to problem/tool, stage bar

## ▶ RESUME
- **dossier37b (2026-12-27, rulings 1–3 of `ruling_dossier37.md`):** branch `rb37-dossier37b` from 8e10e48e; code ef8f56b2. Suite on the final code (`S/rb37d/suite_fb.log`): **2/50 instances defective** (the 41 earlier: 2 left — oA1 meeting and A34-15 s08 with the recorded replies, which carry none of the new fields), **0/50 look-alikes broken**, 0/9 flag sides failing; new red-first cases oA1p16 / oA1new / tC1fit / tC1done: base 10/11 red ⇒ all green. Whole-tour r31 replay re-dumped on the final code (`S/rb37d/NB`): 4,346 changed turns, **0 unexplained** (`reports/rebuild37/dossier37b_fullreplay.md`); closed questions 257 ⇒ 257. Page tests on the final code (`S/rb37d/pbB/status.txt`): the full pass-B set + story/history/loop tests, 74 run — 70 green, 4 red that fail identically on the base build (r27b_history #200, r28_story C95 ×2, r28_story_bank B191, r27_loop bank #262/#280). build --check in sync, docs gate 14. **DONE — hand-back sent.** «next» (date37 hand-over, not started): A34-8 / C35-1 with `APP.PR.dueOf37` (date37 52f201a6), C34-16 / R36-D-43 confirmed plans dropped by the 10-item id cap.
- **Branch / worktree:** `rb37-dossier37` (pushed after every green step), worktree `S/wt_dossier37`, cut from work-branch head 2c2f3eaa (code ceb2d851).
- **Brief:** `runners/REBUILD37.md` (dossier37 family).
- DONE step 1: inventory `reports/rebuild37/dossier37_inventory.md` (92 ids, 394 instances = unique round×scenario rows; r36 = 79; handed-over list at its end).
- Fixtures of 23 round-36 runs packed: `apps/learning-architecture/tests/fixtures/r37_dossier37/` (packer `tests/r37_dossier37_pack.js`).
- DONE step 2: spec `reports/rebuild37/dossier37_spec.md`.
- DONE step 3/4: module `src/app/a52_dossier37.js` (namespace `APP.DS37` — `APP.D37` is date37's), flag `Q31.RB37_DOSSIER37_OLD`, call sites a27/a38/a40/a44/a45 (+ build.py list); suite `tests/test_tour1_r37_dossier37.js` (I = instance, L = look-alike, F = flag side; `RED_FIRST=1` on the base build). Last code commit 92de60d3 (destOf: pinned goal before the question sentence — bank R23 B·D2 kept; found by r23_story in pass B).
- Docs DONE: WORKLOG 211 / PROGRESS 208 / HANDBOOK §12 146 (next free numbers here; brief's 213/210/148 at merge), REMOVAL_CANDIDATES «Round-37 dossier37», experiences update, docs gate 14 passed, build --check in sync.
- Code since: 84cf2ed8 (keyOwner only inside the problem's own import window — bank R27 #223, found by r27b_history in pass B), d1db57b2 (livePk only when the current key lacks the statement — r31 B s12; no 🧭 strip invented on a problem's own view — bank R22 #59; r31_stage REOPEN31 B_s15 removed: B31·D4 now closed through the model's pinned goal).
- Running (final build `S/rb37d/final5.html` = code d1db57b2; pass-B long tests on final4 = 84cf2ed8, the story/history/stage/bind/live tests re-run on final5 in `S/rb37d/pb5/`): suite `S/rb37d/suite_final.log`; red-first on base `S/rb37d/suite_base3.log`; pass-B set (73 = merge36 65 + fix36b + 7 story/history tests) `S/rb37d/pb/status.txt` via `S/rb37d/lanes.sh`; r31 whole-tour dumps BASE `S/rb37d/B112` (base.html = work-branch build) and NEW `S/rb37d/N112`; then `node S/rb37d/tools/attr.js S/rb37d/B112 S/rb37d/N112 S/rb37d/attr.md S/rb37d/attr.json` (every changed line classified) and `node S/m36/qcount.js` (closed questions).
- (done) read the four results → record them here and in the hand-back (per-id table) → hand-back.
- **Scratch (not needed to resume):** `S/rb37d/` (inv.py = id extractor, base.html = base build, BASE/ = base dump of the 23 runs).

## Suite results (tests/test_tour1_r37_dossier37.js, 23 round-36 runs)
| build | instances defective | look-alikes broken | flag sides failing | changed (recorded) |
|---|---|---|---|---|
| base (work-branch build, code ceb2d851; `RED_FIRST=1`, logs `S/rb37d/suite_base3.log` + `suite_base4.log` for oA1/oB1p8/tC1/s01) | **39 / 41** | 0 / 45 | 0 / 6 | 0 / 1 |
| final (code 84cf2ed8, `S/rb37d/suite_final.log`) | **4 / 41** | **0 / 45** | 0 / 6 | 1 / 1 |

Remaining on final: A34-28 oA1 meeting calc under the handshake 📜 (that message carried no prob — ruling `prob:"new"`), A34-15 s08 side calcs (no prob — model-missed), C36-5 ×2 (the replay never reaches the two-tool tie: the round-36 kit's territory build is not in the fixture, the tools «are not in this page version» — unverified on replay, base fails the same way). Changed: oA1 p16 — one message holding her job decision and the handshake calc; the coach's prob c:0 now files the whole row under the handshake (base filed it under the job) — ruling: per-item prob.
Instances passing on base too (not reproduced by replay): B32·D13 nB3, A35-1 s09.

## Whole-tour r31 replay (BASE = work-branch build ceb2d851 `S/rb37d/B112`; NEW = final code, `S/rb37d/N112g`)
- 8,281 turns, 4,350 changed, **0 unexplained** — every changed line classified: `reports/rebuild37/dossier37_fullreplay.md` (tool `S/rb37d/tools/attr.js`; NONREPRO turns of the C206 list = environment; D_s31 #39/45–47 differ between two base replays (B112 vs B2) = environment).
- Most changed lines are labels repeated in every later turn's snapshot (A34-8 «روزی برایش ثبت نشده», A35-1 heads, A36-2), the folded «↪» column and the clipped view window they shift. Ownership moves (1,627 lines in 8 runs) checked by hand: B nB1 (two live_new in one turn — the B28·D9 shape), D tD3/tD1, A s03, C s25, B oB1, A s10 (her not-landed corrections now in the 📜 of the problem whose message they correct — DS37.ownerAt), C s24 (the runner's own eval clicks the first folded offer and moves a row — caused by the fold).
- NEW was dumped on final5 (d1db57b2) and the 10 runs that the later narrowing commits (b7eb9e33, 9ac51927) can reach (every run with an ownership change, + B_s12, B_aB2) re-dumped on the final code; the narrowing guards cannot fire in runs without an ownership change.
- Closed questions to her (S/m36/qcount.js): **257 ⇒ 257** (window and full).

## Gates on the final code (9ac51927, `S/rb37d/final7.html`)
- Suite: 4/41 instances defective (base 39/41), 0/45 look-alikes broken, 0/6 flag sides failing, 1 changed recorded (oA1 p16).
- Page tests (`S/rb37d/pb7/status.txt`, 5 lanes): 36 run — 33 green; 3 red that are red on the base build too, identically (r27b_history #200, r28_story C95_step_and_fc / C95_label_undo, r28_story_bank B191 — not in the merge36/fix36b pass-B list). The rest of the 65-test pass-B set (arith/prior/dates/correction banks, …) ran green on 84cf2ed8 (`S/rb37d/pb/status.txt`); the later commits only narrow ownership/strip guards.
- build.py --check in sync; docs gate 14 passed.
- **DONE — hand-back sent.**
