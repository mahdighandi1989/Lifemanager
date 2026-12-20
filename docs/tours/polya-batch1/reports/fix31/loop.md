# Round-31 fixer «loop»: hand-back (territory loop and post-check over-reads), paused by the owner's STOP

Branch: `worktree-agent-a9655d00531067610`. The head hash is in the final reply.
Setup: BASE31 04e8378e (already contained) + supervisor 79d95131 (this was the worktree start) + harness f67ae8c9 + oracle 9ccfbc2a + prior + arith + bind + answer.
Docs were ordered like the sibling branches (dates/stage). Commit 7907a5ad.

## Commits
- 7907a5ad chore: resolve the setup merges (fullreplay hooks of prior, arith and bind; docs; rebuild)
- cff5dcf8 fix(lla-loop): the main changes (C31-12, B27·D16, C31-30, A30-23, A31-44/45, A26-39, B31·D30, C31-6/35)
- 7209e7cf test(lla-loop): page-level replays + C31-13
- 0269c232 docs: WORKLOG 186 / PROGRESS 183, HANDBOOK §10 row and §12 row 120, AUDIT_LOG, handoff note, experience update
- 2e81166f test: r24 #20/#3 and r26 D26-19 follow B27·D16
- (this commit) report + RESUME

## Root causes and fixes
All in `a44_route.js` unless named otherwise. Exact list: `docs/overhaul/handoff-notes/_pending_tour1_R31_loop_2026-12-18.md`.

- **C31-12** (two causes):
  - `askFit` / `rank`: when nothing was clear, the page asked only the candidate with the most shared words (a conventional count, C3).
    - Fix: `uncAlts` names every candidate that shares at least one need word (`ask.unc`, label «همراهِ»).
  - The fit binding did not know which candidate the reply named:
    - `tiePick` saw only the asked candidates;
    - it read the model's quote without the «said» gate;
    - it read «نه» inside a name as a rejection.
    - Fix: `extCands` + `tiePick(e,m,{said})` + `nameNegFrag` + `pickOther31`.
    - Fix in `PRE.sysFit`: a quote that names a candidate of the pending ❓ answers that ❓.
  - Through answer's arbiter: the `fit` provider calls `PRE.sysTiePick`. No second reader.
- **B27·D16:** `sysSheet` FWq. A new, named area whose only overlap is with the sheet text is asked, not rejected (C2/C20, R27 R7).
- **C31-30:** `herStepK31` in `sysOpen`. A late sheet whose `where` says «گامِ N» binds to her own «گام N — …» line.
- **B31·D30:** `A.liveCloseHint31`, used in a38 `resultQ`, a27 `closeWay31` and a45 `closeNote31`.
  - No page text points at «✅ حل شد» when that button is not on her page.
  - The text names the remaining stages in order.
- **Tail:**
  - A30-23/U59: `mootNote31`.
  - A31-45: wording in `herNo`.
  - A31-44: `unseenLabel31`.
  - A26-39: `replyGist31`.
  - C31-6/C31-35/C31-13: a27 `AS.replyCheck`. Claims backed by an action of the same reply pass; quotes from the previous prompt are page text. AS.SYS is untouched.
- **D27-27:** not a page defect. The area was in the registry fingerprint when the sheet was filed (R24/D24-1). Evidence test: `test_tour1_r31_loop_4.js` `D27_27_D_oD1f_evidence`.

## Tests (red on BASE ⇒ green on the branch)
BASE = my branch right after the setup merges, as `base.html`.

| file | cases | BASE | branch |
|---|---|---|---|
| test_tour1_r31_loop_1.js | C31-12 C tC1 | red | green |
| test_tour1_r31_loop_2.js | C31-12 C tC1t («کارگاهی») | red | green |
| test_tour1_r31_loop_3.js | C31-30 pwC1, C31-6 aC4, C31-35 pwC2, C31-13 oC1, replyCheck look-alikes | red (5/5) | green 5/5 |
| test_tour1_r31_loop_4.js | B27·D16 tB1, B31·D30 tB1z, phase-c look-alike, D27-27 evidence | red | green (D27 case re-run green after the item-text fix) |
| test_tour1_r31_loop_5.js | A tA1 tail (A26-39, A31-44, A31-45, A30-23) | red | green |

Old tests re-run green on the branch, one at a time:
- r13, r14, r16_live, r17_live;
- r23_ageclass, r24_classify, r25_classify, r26_classify, r24_story;
- r24/25/26/27_loop: r24 and r26 needed the B27·D16 follow-up edits, commented;
- r30_surface, r30_surface_replay;
- r31_answer;
- test_live_problem (first failure was load; green on re-run).

Docs gate: green (14 passed) at 0269c232.

## Item status
| id | status |
|---|---|
| C31-12 | closed, page proof (tC1, tC1t) |
| C31-30 | closed, page proof (pwC1) |
| B27·D16 | closed, page proof (tB1) |
| B31·D30 | half: the pointer is fixed (page proof, tB1z); «name the exact empty fields» goes to stage/a38 |
| A30-23/U59 | moot note closed (page proof, tA1). «Open after resume» is the harness: no HOST.status in B/C hosts; the real host has it |
| A26-39, A31-44, A31-45 | closed, page proof (tA1) |
| C31-6, C31-35, C31-13 | closed, page proof (aC4, pwC2, oC1) + look-alikes |
| D27-27 | returned with evidence (not a page defect; needs the coordinator's acceptance) |

(c) scenarios: none. B tB1 is replayed and ready for the judge.

Progress columns:
- families: loop 3/4 closed + 1 half;
- tail: 7 closed + 1 returned with evidence, of 8;
- (c): 0/0;
- corpus/oracle: n/a;
- side effects: NOT YET MEASURED (whole-tour diff unfinished).

## ▶ RESUME
- **Done, with proof:** everything in the tables above is committed. The tests are green on head.
- **Half-done:** the C206 whole-tour diff. Both dumps were stopped by the owner's STOP:
  - BASE dump: 71/112 runs in `/tmp/claude-0/s/967059300564/scratchpad/loop31/BASE`, page `loop31/base.html`.
  - NEW dump: 51/112 in `loop31/NEW1`, page `loop31/new1.html` = head 0269c232's dist. Code is unchanged since then; only tests and docs changed after it.
  - The scratchpad may be gone after the pause. If so, rebuild both dumps.
- **Exact next step:**
  1. BASE: check out 7907a5ad, run `python apps/learning-architecture/build.py`, copy the dist to `base.html`.
     - `node apps/learning-architecture/tests/tour1_r31_fullreplay.js dump --out BASE --jobs 1` (`LLA_FILE=base.html`).
     - Use `--only <missing runs>` if the old dump survives.
  2. NEW: the same on head, into `NEW`.
  3. Run `node apps/learning-architecture/tests/tour1_r31_fullreplay.js diff BASE NEW --exclude apps/learning-architecture/tests/fixtures/r31_tour/NONREPRO.json --report diff.md`.
  4. Explain every changed turn. Expected intended changes, in C tC1, tC1t, pwC1, aC4, pwC2, oC1, B tB1, tB1z, A tA1:
     - ❓ naming several unclear candidates;
     - «همراهِ» asks;
     - ⚠️ gists;
     - closing-hint prompt text;
     - moot notes;
     - fewer rewrites.
     - Any other turn is a side effect and must be fixed.
  5. Then:
     - run the whole page suite once (`python -m pytest -q tests/test_learning_architecture_graph_browser.py`, 4-job pool allowed);
     - run the docs gate;
     - add the diff summary to this report;
     - copy it to `T/reports/fix31/loop.md`.
- **Re-run after any code change:** test_tour1_r31_loop_1..5, r24/r26 loop, r31_answer, r13, r24_story, plus the whole-tour diff.
