# Round-31 fixer «file»: hand-back (C210, B31·D40, F11)

Branch: `worktree-agent-af6dccd1a1b1122f8`. Merged first: BASE31 04e8378e, harness f67ae8c9, oracle builder 9ccfbc2a. Merged before the final proofs, on the coordinator's note: arith (`worktree-agent-a7c5de5931412636b`) and prior (`worktree-agent-a4aafc75f09c722cc`). prior's correction-sentence guard (C31-42) now sits inside `ST.untold31`.
Page source changed: `apps/learning-architecture/src/app/a45_story.js` only. Nothing was added to a26 AS.SYS.
Numbering on this branch, in merge order: arith 181/178/§12 #117, prior 182/179/#118, file **183/180/#119**. The coordinator renumbers at merge.

## Commits
- `11ca4fc1` fix(lla): C210/B31·D40 one sentence filed once by its label; a reply to the page's ask is not data
- `a5c43816` fix(lla): C31-1 an identity predicate is not a naming frame; D31-4 a chat problem begun after closure is not the closed problem's
- `e8b088c3` fix(lla): D31-4 ownership after closure only for a chat problem with its own statement; messages and plans too
- `85543893` fix(lla): B31·D40 a bare answer is a single quantity, never a multi-number calculation
- `a8607c17` docs(lla): round-31 file — WORKLOG 181, PROGRESS 178, handbook §10/§12, AUDIT_LOG, experiences, handoff, quarantine note
- `78f8d090` fix(lla): C206 side effects of C210/B31·D40 — per-record clause coverage, narrow unknown label, day answers only to a 📅 ask
- `bf059c1b` fix(lla): switch off the D31-4 post-closure ownership rule — C206 showed it drops next-day review of the same problem
- `c639c789` fix(lla): C206 an uncovered calculation clause of a split sentence is kept as her calculation
- `b52a90a4` fix(lla): C206 a Latin-named quantity («m = 10») is never a bare answer
- `ab0156c2` build sync; merges of arith and prior
- `63874a7f` fix(lla): D31-7 a digit comma is not a clause boundary; B28·D16 «کارِ تو در گفت‌وگو» lines carry the page's mark
- `5add34ab` fix(lla): D31-7 also in clauseSpans29; B28·D16 marks only a ✓/✗ verdict
- `a5069205` fix(lla): C31-1 copula frame never overlaps a like-frame (bank R26 C31_datum)
- (final) docs + this report

## Root causes (file:function)
- **C210 / D31-1 (13 runs) / B25·D24.** The cause is in `a45_story.js:ST.ownCalc28`, in its «دادهٔ بی‌گزارش» loop (the loop is now `ST.untold31`; the old loop is quarantined as `ST.untold28`).
  - A sentence counted as "covered" only when ONE record of the message held all its numbers.
  - So a sentence that had been split into clauses (one record per clause) was filed whole again, beside its own pieces.
  - Her own labels were never read.
  - A clause the page had just booked as a 🎯 forecast was also filed as «داده».
- **B31·D40.** No reader knew that a clause was her reply to the page's or coach's own question. Examples: «۱۵ آذر هم درسته», «۶۵ درصد.», «…: شد», «حدودِ ۱۵ دی».
- **C31-1.** `a45_story.js:frames26` read «X همون مسئلهٔ Y است» as naming Y. It is an identity statement, so it is now a like-frame.
- **D31-4.** In `ST.owns`, events of a new chat problem started on the next day after the live problem closed were filed under the closed problem. The fix was written, but the whole-tour diff showed it also drops next-day review of the same closed problem (B aB4, B bp1, C s25). It is **switched off** (`ST.OWN31 = false`, quarantined). The real decision («is this a new problem or a return to the closed one») belongs before filing.

## Tests: red on BASE31 ⇒ green
`apps/learning-architecture/tests/test_tour1_r31_file.js` has 14 sections, built from the runners' own sentences, each with its look-alikes. All 14 are green. They are red on BASE31 because the functions did not exist there or the behaviour was the old one.
- D31-1: whole sentence, label, unknowns, booked 🎯, look-alikes.
- B25·D24: pwB3, aB3.
- C206 s17: a calculation clause is kept.
- B31·D40: confirmation, bare quantity, forecast settle, look-alikes. The look-alikes include a multi-number calculation, «m = 10», a day of month without a 📅 ask, «… = ۵۰۵۰ هم درسته», and «سؤال:»/«مجهول:».
- C31-1: frames, plus look-alikes «برگردیم به …» and «… رو حل کردم».
- D31-4: the quarantined logic with the switch on, and the switch itself.

## C206 whole-tour diff (all 112 runs, 8281 turns, `--exclude NONREPRO.json`)
- **How it was run:** all 112 runs on snapshot v8. The 45 runs that changed were replayed again on the final v10 (merged into one dump directory). Then `tour1_r31_fullreplay.js diff h31/B1 final --exclude tests/fixtures/r31_tour/NONREPRO.json`: 1803 changed turns in 41 runs.
  - Every changed d.log line, in the first turn it changed, is in `reports/fix31/file_tourdiff.txt`.
  - Later turns repeat the same line because the 📜 is cumulative.
- **Intended changes:**
  - **Whole sentence no longer kept beside its pieces:** oD1 ×13, arD2, pwB3, aB3, A pA3/s02/s04/tA1, B s17, C aC3/pC2/s29, D s36.
  - **«نامعلوم‌ها:» filed as «نامعلومِ تو»** (oD1*). The follow-on correction line at oD1 t23–t25 changed accordingly: no copy-ask for a line that no longer exists.
  - **A labelled «داده‌ها:» line is filed clause by clause:** B dB1 t1, A s06 t8, B oB1 t22. The oB1 change first shows at t54, because t7–t53 are excluded.
  - **A 🎯 clause or a 🎯 outcome is not «داده»:** A oA1/s05/s07, B dB3/nB1, C pwC2, D arD2/tD4.
  - **A confirmation or bare quantity answering the page is not «داده»:** A s01/s02, B dB1/dB2/dB3, C s29, D tD2/tD3.
  - **C s24 p2:** the coach prompt now focuses the live tiling problem in «فهم», where before it was the closed stairs problem with «پرسش نکن». The session 📜 now starts its current chat problem at that p2 message.
- **Non-page artifacts (not page changes):**
  - C tC1/tC1t t85: the runner's probe prints the page path, and the scratch snapshot path given in `LLA_FILE` is not normalised.
  - D tD2 t11–t29: two same-second «موعد/یادآور» entries swapped order. This is ORDER class; the items are identical.
- **Side effects found by the diff and fixed before hand-back:**
  1. B nB1: the ✓ line «۵ تا ۶۰ تا میشه ۳۰۰ سانت» was dropped, because a multi-number calculation was read as a bare answer.
  2. B dB1: «آزمونِ مهر میانگین ۱۲ بود» was read as a day of month.
  3. A s03: «سؤال:» was read as the unknowns label.
  4. A s03: «… = ۵۰۵۰ هم درسته» was read as a confirmation.
  5. A s03/s07: a day of month counted as an answer without any 📅 ask.
  6. A s02/s04: covering by the union of all numbers in the message swallowed «بار ۱۰ درصد پرت داره». Coverage now needs one record that holds the clause's numbers and shares a word with it.
  7. B s17: the calculation clause «V = 200 m^2 × …» was lost.
  8. D tD3: «m = 10» was read as a bare answer.
  9. B aB4/B bp1/C s25: dropped by the D31-4 ownership rule, which is now off.
  10. Moving the inference «پس …» from data to «حساب» overwrote another calculation line (B nB1). Reverted.

## Proof of the two late items (D31-7, B28·D16)
- **Method:** I replayed the 28 runs that contain a «کارِ تو در گفت‌وگو» line with a number, plus D s31 (the only fixture with «digit،digit»). Each was replayed on the merged build twice: without the two changes (M0, from `git archive HEAD`) and with them (M1, then M2 after the ✓/✗ narrowing).
- **Result:** the only changed lines are the new ✓/✗ marks on «کارِ تو در گفت‌وگو» and D s31's «۳،۳،۴» line.
- **Build artifact, not a page change:** in M0 the sheet's «قلمرو» reads `lla-page` instead of `sys-territory` (A tA1 only). M0 was built from `git archive`; BASE31, M1 and M2 all show `sys-territory`.

## Bisect (C220)
- **C31-4 (aC2):** reproduces as «phase=u», with no chat-solved card, on BASE30 5c7ce364 and on 9bb1fda4 (after the round-30 story merge). **Not caused by round 30.**
  - Root seen: the opening message's result («ثابت کردم که … = n²», coach `said:["result"]`) never reaches any story, because the a27 said-filter drops it on the opening/pasted message.
  - Not built; handed over (a27).

## Tail table (C177)
| Id | Status |
|---|---|
| D31-1 | **closed with page proof**: all 13 runs replayed (arD2, oD1, oD1b/e/e2/f/g/n/r/t/t2/u/x); no whole sentence, «نامعلوم‌ها» ⇒ «نامعلومِ تو», no 🎯 clause as data |
| B25·D24 | **closed with page proof** for the whole-sentence half (pwB3, aB3, pwB2 unchanged/clean). Still open: the inference half («پس سالی حدود ۳۰ میلیون» stays «داده»; moving it was reverted) and subject-less fragments («سال قبلش ۲۵ میلیون») |
| B31·D40 | **closed with page proof** in all 4 runs: nB1 t30, dB1 t30, dB2 t1/t28, dB3 t1 |
| C31-1 | **closed with page proof**: s24 prompt of p2 captured on BASE31 and on the branch |
| D31-7 (from arith) | **closed with page proof**: D s31 replayed; the line is «اگه صحیح باشن ۳،۳،۴ میشه ۳۶» (its arith verdict «نسنجیده» belongs to arith), not «۴ میشه ۳۶» |
| B28·D16 (from arith) | **closed with page proof**: B s14 and 27 more runs with «کارِ تو در گفت‌وگو» lines; each line that has a calculation now carries the page's ✓/✗, and messages with no calculation get no mark |
| D31-4 | **open**: fix written, then switched off after the diff (see above) |
| C31-4 | **open**: bisected, not round 30; root in the a27 opening said-path |
| C31-45 (problem-slot half) | open, not built |
| C31-5, C31-18, C31-43, B27·D7, B28·D9, B29·D15, B31·D41, D31-5, A29-13 | open, not built |
| A29-22, A31-37, B31·D3, B31·D36, C31-2, C31-16, C31-33 | open, not built |

## (c) scenarios (C204)
| scenario | replayed | independent judge verdict | ids handed over |
|---|---|---|---|
| D oD1, oD1b, oD1e, oD1e2, oD1f, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1u, oD1x | yes, whole run, in the tour diff | **not run** | oD1: D31-33 ⇒ surface; D31-34 ⇒ dates. oD1f: D27-27 ⇒ loop |
| D arD2 | yes | not run | D25-17, D31-3 ⇒ surface |
| D dp1, dp2 | yes | not run | D31-4 open (file); D31-17 ⇒ stage |
| D s36 | yes | not run | D31-5 open (file) |
| A s03, pA2 | yes | not run | — |
| B s14, pwB3, aB3 | yes | not run | aB3: U26 ⇒ arith |
| C s21, s28, oC1 | yes | not run | oC1: C31-13 ⇒ loop, C31-15 ⇒ surface; s21: C31-2 open (file) |

- **Why the judge was not run:** this session has no tool to launch a fresh agent.
- **Verdict:** no (c) scenario is claimed «green-ready».
- **Next step:** the coordinator runs the C204 judge on the final dumps (see «Proof files» below).

## Suite
- `test_tour1_r31_file.js`: 16/16.
- Docs gate (`test_learning_architecture_handbook.py` + `test_supervisor_ownership.py`): 14 passed.
- **Whole page suite** (`tests/test_learning_architecture_graph_browser.py`, 4-job pool), on `a5069205` (arith and prior merged): **220 passed, 1 failed** — `test_lla_boot_guard.js`.
  - The failing check is the harness self-test «look-alike: a store the test itself cleared stays cleared».
  - It is flaky on its own: run serially on this branch it failed 1 of 5 times, and on the BASE31 dist (04e8378e) it failed 2 of 6 times. So it is a pre-existing harness flake, not a page change ⇒ **harness**.
- **One real failure, found by the previous full run and fixed:** `test_tour1_r26_story_bank.js` C31_datum. The C31-1 copula frame overlapped the «مثلِ همون …» comparison frame. It is now skipped where a comparison frame already covers the same words (`a5069205`); the bank is 53/53.

## Progress columns
- **Families closed:** C210 (D31-1, B25·D24 whole-sentence half) and B31·D40 closed in every group that showed them. F11: C31-1 closed. The rest of F11 is open.
- **Tail ids closed / assigned:** 4 / 15 (D31-1, B25·D24 partial, B31·D40, plus C31-1 from the F11 family list), plus 2 handed over by arith (D31-7, B28·D16), both closed.
- **(c) scenarios green-ready / assigned:** 0 / 24 (judge not run).
- **Corpus / oracle:** n/a for file.
- **Side effects found and fixed:** 10.

## Proof files
- Final dumps: `/tmp/claude-0/s/967059300564/scratchpad/file31/final/` (112 runs).
- Diff report: `/tmp/claude-0/s/967059300564/scratchpad/file31/diff_final.md`.
- Set diff: `docs/tours/polya-batch1/reports/fix31/file_tourdiff.txt`.

## Not done
C31-4 (a27 opening said-path, after the bisect); D31-4 (switched off); B25·D24 inference half and fragments; C31-5, C31-18, C31-43, C31-45 (problem-slot half), B27·D7, B28·D9, B29·D15, B31·D41, D31-5, A29-13, A29-22, A31-37, B31·D3, B31·D36, C31-2, C31-16, C31-33; the C204 independent judging of the 24 (c) scenarios.
