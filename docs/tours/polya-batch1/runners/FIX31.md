# Round-31 fixer brief (common)

## Setup
**Worktree.** Repo /home/user/Lifemanager; you are in a git worktree.
- FIRST: `git merge BASE31`. The coordinator gives the hash in your launch line; BASE31 is main plus this brief and DECISIONS_R31.md.
- Commit on your worktree branch only. Never push. Never touch main.

**Environment** (same container as round 31): `export PATH=/tmp/claude-0/s/967059300564/scratchpad/venv/bin:$PATH` before any python or pytest.
- Playwright for node is global: `require('playwright')` works from any directory, and Chromium is preinstalled.
- Never run «playwright install». Never npm-install playwright.

**The tour's working tree** is T = /tmp/claude-0/s/967059300564/scratchpad/tour1_polya. It holds briefs, decisions, reports, round31X/<sid>/findings.md, defects.md, PARTS.md and the round-31 tools.
- For round 31 the primary evidence IS there: round31X/<sid>/ai/pN.json (prompts), rN.txt (replies), out/, screenshots and seq/ctl.
- These transcripts are NOT in git until the harness fixer packs them (C206). Never delete or move them.
- Read-only: never write under T/round2* or T/round3*.

**Old tests.** Two old tests (test_tour1_r11_coach.js, test_tour1_r12_coach.js) load playwright through tests/prompt_tap.js from apps/learning-architecture/node_modules.
- Create the untracked link `ln -sfn /usr/local/lib/node_modules_global apps/learning-architecture/node_modules` in your worktree.
- NEVER commit a tool link. Before every commit run `git status` and make sure no mode-120000 entry is staged.

## Read first
- CLAUDE.md.
- apps/learning-architecture/AGENTS.md. Edit only src/, then run `python apps/learning-architecture/build.py`. Tests load apps/learning-architecture/dist/learning-architecture.html, so ALWAYS rebuild before a test.
- experiences/: model-reports-state-page-validates; two-sided-needs-judging-for-scenario-tours incl. all its updates; one-clock-one-scheduler…; age-aware-norms….
- The binding **T/DECISIONS_R31.md, the WHOLE file.** Your families, tail ids and (c) scenarios are named in your launch line. Read everything, including «Progress metrics», the six root causes, the family table, C204–C222 and the tail tables: the other families are your neighbours' contracts.
- Older decisions:
  - T/DECISIONS_R30.md (C177–C200);
  - T/DECISIONS_R29.md (C136–C176);
  - T/DECISIONS_R28.md (C84–C135; C105 REVOKED by C135, C118 NARROWED by C148);
  - T/DECISIONS_R27.md (C40–C83);
  - T/DECISIONS_R26.md (C15–C39);
  - T/DECISIONS_R25.md (C1–C14).

  Also RUNNER31.md (C201–C203).
- The round-31 reports:
  - T/reports/round31{A,B,C,D}_handback.md;
  - T/round31{A,B,C,D}/defects.md and PARTS.md;
  - the per-scenario findings they cite.
- T/COMPARE26_judge.md (the U-table).
- Your predecessor's round-30 report docs/tours/polya-batch1/reports/fix30/<name>.md (functions it changed, its «not done» list). The names mapped since round 30: bind and propagate ⇐ correction; file and stage ⇐ story; loop ⇐ surface; answer and harness are new.
- docs/tours/polya-batch1/reports/fix30/tail_triage.md.
- docs/decisions/2026-10-15-sources-roadmap.md §7, §9, §12, §14–§22.
- The handoff notes docs/overhaul/handoff-notes/_pending_tour1_R30_*.md.

## How to fix
**Root causes only, never a patch for one sentence.** Judge by the two need maps (roadmap §9): what the part must deliver by its own design, and what the person needs at that moment.

**Proof (all binding):**
- **Red-first node tests** in apps/learning-architecture/tests/test_tour1_r31_<yourname>*.js, built from the runners' own sentences, each with its C136 look-alike.
- **C137 / C206 page-level replay.**
  - Use the frozen fixtures `tests/fixtures/r31_tour/` once the harness fixer's branch is named in your launch line or a later message; merge it first. Until then use the round-31 transcripts in T.
  - Diff EVERY turn of ALL 112 runs (not only your family) between BASE31 and your branch: every 📜 line, coach-line mark, date row, 🎯, «امروز» row and 🧭.
  - List every change you did not intend as «side effect», with run, turn and quote. An unintended change on a line that was right is a regression: fix it before you hand back.
- **C177 tail ids.** A tail id is closed only when every round-31 run it held is replayed at page level and no longer shows it. «Not a page defect» or «needs a ruling» goes back with evidence; it is never silently dropped.
- **C204 (c) scenarios** (if your launch line names any).
  - Replay each one whole. Then ask an INDEPENDENT judge — a fresh agent you launch, which does not see your code or diff, with the scenario's findings, the two need maps and DECISIONS_R25–R31 — to judge every turn as a runner would.
  - «green-ready» only at zero defects.
  - Ids outside your area go to their owner by name in your handoff note.
  - Report: scenario | replayed | judge verdict | ids handed over.
- **C178 corpora.** These are T/corpus30/CORPUS_R30_<F>.json plus the oracle builder's CORPUS_R31_<F>.json (poll for it between steps; never use a foreground sleep). For F2 (arith) and F6 (dates) the whole corpus is your proof set; for F8 the oracle set below. Other fixers: grep the corpora for sentences your change could touch (look-alikes) and run them.
  - Never edit an entry.
  - An entry with `"expected": null` or `needs_ruling` is listed for the coordinator, not guessed.
- **C205 oracle (bind, propagate).** The oracle builder's reference recompute and generated property set (`tests/variants/ORACLE_R31_F8/`) is your proof set: every property green, or reported with the reason. The oracle is never edited. A disputed oracle value goes to the coordinator.
- **C207 lifecycle (dates).** Date-row state machines over generated day sequences of three or more days with a frozen page clock. Never hard-code a calendar date that will pass with time.
- **C220 regressions.** If your launch line names a regression, bisect it first on the round-30 merge sequence (`git log --first-parent` of main between 38ce2710 and 8bcbcf9c, and the fixers' branches merged there). Name the causing commit and function, or show with evidence that round 30 did not cause it.

**Keep everything else green:**
- every entry of T/VARIANTS_R28.json for your mechanisms;
- all existing tests and banks R17–R30.

An old assertion changes only where DECISIONS_R31 replaces it, with a comment.

**Hard rules:**
- Quarantine, never delete (docs/overhaul/REMOVAL_CANDIDATES.md).
- No conventional numbers: only what follows from the axioms, existing theorems or cited data.
- The «# مخاطب» block stays intact.
- The a26 system prompt AS.SYS is at 19,988 of 20,000 characters. Add NOTHING to it. New contracts go in page-built user-prompt blocks.

**Before you hand back:**
- Whole page suite green. Run tests ONE AT A TIME, never all at once: other fixers share the machine.
- Then run `python -m pytest tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py -q`.

## Docs and numbering
- **Docs** (per the page's AGENTS.md):
  - WORKLOG entry and PROGRESS row;
  - HANDBOOK §10/§12 rows;
  - a docs/overhaul/AUDIT_LOG.md entry;
  - handoff note docs/overhaul/handoff-notes/_pending_tour1_R31_<yourname>_2026-12-18.md: the contracts the other fixers must respect, the functions you changed, and the tail/scenario ids handed to others.
- **Numbering.** Take the FIRST FREE WORKLOG/PROGRESS numbers on your branch (the gate rejects a gap). At draft time the first free numbers on main were WORKLOG 180 / PROGRESS 177. The coordinator renumbers at merge in merge order:

| Fixer | WORKLOG | PROGRESS |
|---|---|---|
| harness | 180 | 177 |
| answer | 181 | 178 |
| arith | 182 | 179 |
| prior | 183 | 180 |
| bind | 184 | 181 |
| propagate | 185 | 182 |
| file | 186 | 183 |
| stage | 187 | 184 |
| forecast | 188 | 185 |
| dates | 189 | 186 |
| loop | 190 | 187 |
| surface | 191 | 188 |

  If a routine takes a number meanwhile, the coordinator shifts all of them.

## Shared files
Keep your edits local to your mechanism's functions, and name them exactly in the handoff note.

| File | Who touches it |
|---|---|
| a46 | arith only. bind, propagate, file and prior CALL its per-clause verdict export (C138); arith names any new export's shape in its handoff note. |
| a38 (correction engine) | bind (binder, quantity table) and propagate (stale, proposals); stage touches only the ladder/stage functions |
| a27 | answer (arbiter consumers in routing), bind (retract parse), dates (date asks), stage (`chkVerdict`), surface (routing, `sysQ`, register guard), loop (post-check over-reads) |
| a41 | dates (date-ask and practice functions), forecast (🎯 `PR.bookPred` and friends). Both call the arbiter; neither re-implements a reply binder. |
| a44 | loop (fit, sheet close), surface (system questions, labels), answer (fit-answer binding only) |
| a45 | file (clause filing, 📜 placement), prior (ledger), stage (destination / `goalSentence26`) |
| a40 | file (dossier lines), stage (stage/outcome lines), forecast (🎯 lines) |
| a29 | surface (mind card), forecast (calibration lines) |

**The arbiter (C208)** is ONE module, owned by answer. Use a new src file if build.py's order and AGENTS.md allow; otherwise one named section of a27. The answer fixer names its API in its handoff note: register / pending / answer / ask-which.

**Merging siblings.** Before the final commit, merge the latest finished sibling branches the coordinator names (always harness, and answer if you consume the arbiter), rebuild and rerun.

**Save progress often.** Commit after every mechanism that is green: a session may stop at any moment, and a half-done fixer is re-run from its last commit.

## Isolation
- Never pkill or killall by name or pattern. Kill only the PIDs you started and recorded.
- One browser per test at a time.
- Delete your own browser profiles and scratch page copies when done.
- Disk is limited.
- Write only in your worktree and your own scratch folder.

## Commits and final reply
Commit trailers, exactly:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01LTrqtGrkuTiy1ttSUpLVCd

Final reply:
- commits;
- root causes (file:function:line);
- tests (red on BASE31 ⇒ green);
- corpus / oracle / lifecycle results with reasons;
- the C206 whole-tour diff summary (intended / side effects found and fixed);
- the tail table;
- the (c) scenario table;
- C220 bisect results;
- suite result;
- «Not done», verbatim.

Progress columns in your hand-back:
- families closed (a+b+c in all groups that showed them);
- tail ids closed / assigned;
- (c) scenarios green-ready / assigned;
- corpus or oracle green / total;
- side effects found and fixed.

## Round-31 additions (binding; FIX30's «Round-30 additions» and FIX29's still hold)
- **C101 + C137.** Page-level proof of every claim. «Unit-only» is allowed only where a page path cannot be reached, and you name why.
- **C136.** Each mechanism has its look-alikes, from the runners' sentences.
- **C139.** One judge.
- **No over-fix.** When undecided, ask or give «نسنجیده»; never pick.
- **C177–C179** as extended by **C204** (whole scenarios, independent judge), **C205** (F8 oracle), **C206** (all 112 runs, frozen fixtures, post-merge diff), **C207** (date lifecycles) and **C220** (bisect regressions first).
- **Your S1 first.**
  - answer: B31·D24 + C31-11.
  - arith: D31-8.
  - prior: B31·D25.
  - bind: A31-24.

  Each S1 is proved in every run where it appeared (pwB1, pwB2, tC1, tC1t, tD3, s02) and in its look-alikes.

## Launch lines
**Waves (coordinator, 2026-12-18; the machine has 4 cores and the store-loss class appears under load):** wave 1 = harness alone (+ the independent oracle builder, which runs no browser). Wave 2 starts when harness is merged into the merge branch: answer, arith, prior, bind, propagate, file. Wave 3 (stage, forecast, dates, loop, surface) starts one fixer per finished wave-2 fixer, so at most six fixers run at once. Every fixer runs at most one browser job at a time (LLA_BROWSER_JOBS=1 for its own runs) except its final whole-suite proof.

- **harness** (tests and fixtures only — NO page source):
  1. C218: move the snapshot / restore / validate logic of `tests/tour1_replay_guard.js` into ONE boot module that every browser page test uses to open and reload the page (migrate every test that calls `goto` on the page). A lost store after the retries must fail red («harness invalid»), never green. Prove: whole page suite three times in the 4-job pytest pool with `LLA_GUARD_LOG`; zero silent losses; every test's verdict equals the serial run; `test_live_problem.js` included.
  2. C206: pack all 112 round-31 runs from T/round31{A,B,C,D}/<sid>/ (ai/pN.json, rN.txt, seq, ctl, clock) into `apps/learning-architecture/tests/fixtures/r31_tour/`, in the format `tour1_r28_replay.js` reads (see `fixtures/r30_*`). Compress if large, keep it under the repo's file limits, and keep only what replay needs. Commit it.
  3. Write `tests/tour1_r31_fullreplay.js`: replays every run on the current dist, dumps every turn (📜, marks, date rows, 🎯, «امروز», 🧭, page lines), and diffs two dumps.
  4. Prove it reproduces the round-31 page output turn by turn on BASE31. There is no percentage threshold (coordinator ruling, no conventional numbers): every turn must reproduce, and every turn that does not is listed by run and turn with its cause (e.g. replies written live by a runner and not in a fixture, or a clock/date dependency). Those turns are excluded BY NAME from every fixer's diff; nothing else may be excluded.
  5. Before committing fixtures: no e-mail address of any kind in them (grep), no symlinks, and nothing the replay does not read.

  Merge first; the coordinator names your branch to the others.
- **answer:** C208, the arbiter of pending page questions.
  - S1 B31·D24 (pwB1 p2; with arith's rounding ask) and S1 C31-11 (tC1 p16, tC1t; with loop's fit) first.
  - Then C221 (C31-9), C222 (A31-40 tA1 p10, oA1 p7), A31-2, A31-35 (prior verdict ask), A31-38, A31-23, A31-30, C31-38, C31-41, D31-28, B31·D46.
  - Move these askers onto the arbiter: arith rounding (C16), loop fit, prior verdict, C202 re-check, diagnostic (C186). Dates and forecast move theirs after you merge; write the API and the migration recipe in your handoff note.
  - Code: a27, a44, a45, the new module.
  - Look-alikes: A s01 T37 («آره» to the one Sunday ask), T6 «باشه», D tD2 p27 «زنگ زدم» ⇒ «کدام؟».
- **arith:** F2/F1.
  - S1 D31-8 (C215) first.
  - Then A31-11 (C180 basis from the same sentence), C214 (F2-034, nB3 p19), C216 (C31-44; C107 a√b stays allowed), D26-24 (aD4 p4).
  - Rounding ask (C16) cases: B31·D23 (pwB1 p1), consumed through answer's arbiter.
  - Code: a46 (+ the a38 `runs25` lexer read-only).
  - Corpus F2 (R30 + R31). TAIL_arith; (c) scenarios: D s31, arD1; A s08.
- **prior:** F17.
  - S1 B31·D25 (pwB1 p3 ⇒ post, pwB2 p3 ⇒ post) first: a verified fix of a step updates THAT ledger step's verdict and the resume point; B29·D11 was the same shape and must stay closed.
  - Then B31·D26, B31·D28, C31-8 (prior ledger to the live 📜), C31-34, C31-42, C31-3, A31-35 (with answer).
  - Code: a45 prior ledger.
  - TAIL_prior; (c): A pwA1, C pC2 (with answer).
- **bind:** C205 (1)(2), correction binding by quantity identity.
  - S1 A31-24 (s02 p19) first.
  - Then A31-15, A31-33 (s07 p12), A31-39 (oA1 p6, 10 ⇒ 12 inside 10 × 9 / 2 ⇒ 66), A31-42 (tA1 p8 ⇒ p10, regression vs r27), B31·D27 (pwB1 p12, regression; bisect per C220), C31-36 (pwC2 p24), D31-9 (tD3 p38).
  - Never rewrite her line; never digit-match; ask «کدام <X>؟» when the phrase names no recorded quantity or more than one.
  - Proof: the oracle set, all binding properties incl. digit-collision look-alikes, plus CORPUS_R30_F8 binding entries.
  - Code: a38 binder and quantity table, the a27 retract parse.
  - TAIL_bind; (c): B s11.
- **propagate:** C205 propagation (merges after bind; merge bind's branch when named).
  - Items:
    - stale set = the recorded dependency closure;
    - proposals from all current data in her scale (C161);
    - C160 take-back through the same function;
    - C199 ranges; C200 disputed value; C197 percent discount; C198;
    - chat-only records (C30-9, D31-25);
    - repeated corrections (s23 chain);
    - the D30-6 ledger stale loss after a second correction;
    - the D31-37 false «… حساب شده بود؟» ask.
  - Ids: A31-14, A31-18, A31-19, A31-20, A31-28 (regression; bisect C220), B31·D9, B31·D12 (Latin units «V = … m^3»), B31·D19, C31-22 (reproduce first per C217 a), C31-23, C31-32, C25-8, C25-15, C29-10, C29-12, C29-13, C29-14, C30-2, C30-4, C30-9, C30-15, C30-16, C28-14, D31-10, D31-11, D31-12, D31-13, D31-25, D30-7, D30-9, U38.
  - Proof: the oracle set (propagation properties) plus CORPUS_R30_F8.
  - Code: a38 stale/proposal engine, the a27 retract apply.
  - TAIL_propagate; (c): B nB2, nB3.
- **file:** C210 and F11.
  - D31-1 (13 runs) and B25·D24 first.
  - Then F11: C31-1, C31-4 (aC2, regression vs r27), C31-5, C31-18, C31-43, C31-45 (problem-slot half; the system-question half is surface's), B27·D7, B28·D9, B29·D15, B31·D41, D31-4, D31-5, A29-13; and B31·D40 (a confirmation or clarification is not «داده»).
  - Code: a45 clause filing and focus, a40 dossier lines.
  - TAIL_file; (c): D oD1, oD1b, oD1e, oD1e2, oD1f, oD1g, oD1n, oD1r, oD1t, oD1t2, oD1u, oD1x, arD2, dp1, dp2, s36; A s03, pA2; B s14, pwB3, aB3; C s21, s28, oC1.
- **stage:** C209, F20.
  - Bisect B31·D4/D6/D11 first (C220: suspected round-30 `chk30`/`chkBy: page30` and the C183 destination change).
  - Then B31·D4, B31·D6, B31·D11, D31-19 (aD1 p4–p5), B26·D31 (oB1), D31-17, B31·D16, B31·D22, B24·D15; guess outcomes C22-11, D25-16; destination D31-6, B31·D7; A23-19, A26-9, A31-34, B24·D18, B28·D13, B31·D20, B26·D12 (coach line names the other prerequisite), C26-30.
  - Look-alikes: A s10 (C183), B aB2f.
  - Code: a27 `chkVerdict`, a45 `goalSentence26`, a40 stage lines, a38 ladder end.
  - TAIL_stage; (c): D s37, aD2, pwD2, aD3; A pA1, aA1, aA2; B bp1, bp3, s18, aB4, s16; C s26.
- **forecast:** F4.
  - B31·D18 (bp2 p12, regression; bisect C220) first.
  - Then:
    - A31-7 («الان ۸۰٪» is an update, not due today);
    - A31-8;
    - A31-9 and C30-20 (second percent without «که»);
    - C31-38/C31-41 («پس شد», «بارون نه» — through the arbiter);
    - C31-39 (weekday inside a forecast ⇒ C132 confirm);
    - C31-40 («شاید ۴۰٪ … فردا»);
    - B31·D32 (two forecasts in one sentence);
    - B31·D33 (with surface);
    - D31-20 (every booked 🎯 gets its line, with or without a due day);
    - D31-24, D31-27 («حدودِ N» asks), D31-36 («برمی‌»), D31-38 (Latin point in the mind-card Brier);
    - B29·D2 (🎯 line in the live problem's 📜);
    - A30-14 (data clause in the 🎯 text), A31-29, A31-41.
  - Code: a41 🎯 functions, a31, a40 🎯 lines, a29 calibration lines.
  - TAIL_forecast; (c): A s05, aA4; D tD2; B nB1.
- **dates:** F6 under C207 lifecycles.
  - Regressions A31-32 (s07 p11, F6-115) and B31·D39 (dB3 c15, F6-044) first, bisected per C220.
  - Then:
    - C211 (D31-22 in s32/s35/tD2/tD4, C31-48);
    - C212 (F6-031 A s01 p48, F6-050 B dB3 c25);
    - C213 (F6-063 D tD4 p13, F6-042 B dB3 c9);
    - A31-5, C31-27, D31-35 («ماهِ پیش رفتم بانک»: the plan stays, plus a «کارِ گذشته» line);
    - A31-6 (C203, failed only in A — find why);
    - C31-7, C31-25, C31-26, C31-47, C31-49;
    - B30·D20 (weekday/date mismatch ⇒ «کدام یکی؟»);
    - B31·D10, B31·D29, B31·D34 («این هفته/هفته‌ی بعد»), B31·D43, B31·D44, B31·D45;
    - D31-2, D31-14 (C194 look-alike: the grandchild's plan), D31-16, D31-18, D31-34, D30-17 (CHANGED);
    - A31-1, A31-4, A31-16, C31-19, C31-24;
    - practice C31-28 («چند روز دیگه» is not «هر ۱ روز»), D31-32;
    - the model-deadline link by date only.
  - Code: a41 date-ask and practice functions, a40, a29 labels.
  - Corpus F6 (R30 + R31) plus lifecycles.
  - TAIL_dates; (c): D s30, s32, s34, s35, dp3, tD4; B s19, dB1, dB2, dB3.
- **loop:** the territory loop.
  - C31-12 (tC1 p18–p19: the worse candidate asked alone and booked), C31-30 (pwC1 day 2: an answer naming no area accepted for a sheet with no step; a late sheet not tied to its step), B27·D16 (tB1 c21), B31·D30 (tB1z: close from where she is; name the empty fields; never point to a button that is not there), A30-23/U59 (a moot sheet is closed or noted), A26-39, A31-44 (no raw ids), A31-45 («نه، اینم نیست» is not «هیچ‌کدام»), D27-27 (C20).
  - Post-check over-reads: C31-6, C31-13, C31-35.
  - The fit-answer binding (C31-11) goes through answer's arbiter.
  - Code: a44 fit / sheet functions, a26 post-check (NOT AS.SYS).
  - TAIL_loop; (c): none (tB1 carries the S2 B27·D16 and is yours as its family owner).
- **surface:**
  - F13: A30-1 (s06 p11), B31·D33 (oB1 p42), C31-45 (system-question half), C31-14, C31-37.
  - F21 / C219: A31-17, C31-46.
  - F22: B31·D1 (s12 p8; a fresh session's opening problem ⇒ lla_coach, per R21 #5).
  - Register guard: A31-3, C31-15 (3rd-person «-ند/نرسید» and nouns are not register signals) and B30·D1 (STILL), bisected per C220. Also B29·D3, D26-40.
  - Labels: D31-26 «c:0», D31-31, D31-33 (Latin digit and internal wording in a system line), B31·D31, D31-3, D25-17, D26-36, B31·D35 (assistant awareness of «📚 همهٔ کارها»), C26-33 (S2, pC1), C28-21 (aC1), C28-7/C28-22 (pC3), C31-10.
  - Code: a27 `sysQ*`/routing, a29, a43, a10, page-built prompt blocks (NOT AS.SYS).
  - TAIL_surface; (c): C pC3.
- **oracle builder** (independent; fixes NO code; writes only under `apps/learning-architecture/tests/variants/`):
  1. `ORACLE_R31_F8/`:
     - a reference recompute (exact, from the recorded relations of each context, all current data, her scale, C161 fractions);
     - a generated property set from every context in CORPUS_R30_F8, the round-31 findings' F8 contexts and the r31 fixtures. For every datum: a correction, a digit-collision look-alike, a second correction, a take-back, a range, a no-value negation.

     Each property states: the bound quantity, the exact stale set, the proposals, and «her text unchanged».
  2. `CORPUS_R31_F6.json`: the expectations of C211–C213 and C212's F6-031/050/119, plus every round-31 F6 sentence of the four groups.
  3. `CORPUS_R31_F2.json`: C214, C215, C216 and every round-31 F2 sentence.

  Each entry cites its ruling and its source run/turn. Disputed expectations go to the coordinator. Never read a fixer's branch.

## TAIL lists (C177 (b); evidence in the round-31 findings named in DECISIONS_R31 «Round-31 tail»)
| Fixer | Tail ids |
|---|---|
| answer | A31-10, A31-23, A31-30, A31-38, A31-40, C31-9, C31-41 (with forecast), D31-28 (with forecast), B31·D46 |
| arith | A31-21, A31-22, A31-36, B31·D23, B30·D10 (F2-029), U26 (aB3 p13), D31-7, D31-29, D31-30, B28·D16 |
| prior | A31-35, B31·D26, B31·D28, C31-3, C31-8, C31-34, C31-42 |
| bind | A31-12, B31·D8, B31·D14, C31-17, C31-29, D26-50 |
| propagate | A31-27, A31-31, B31·D5, B31·D13, B31·D15, B31·D17, B31·D37, B31·D38, B31·D42, C31-21, C31-31, D31-11, D31-37, D30-6 |
| file | D31-1, B25·D24, B31·D40, B27·D7, D31-4, A29-13, A29-22, A31-37, B31·D3, B31·D36, B31·D41, C31-2, C31-16, C31-33, D31-5 |
| stage | D25-16, B26·D12, A23-19, A26-9, A31-34, B24·D15, B24·D18, B28·D13, B31·D7, B31·D16, B31·D20, B31·D22, C22-11, C26-30, D31-6, D31-17 |
| forecast | B29·D2, D31-20, A30-14, A31-29, A31-41, B31·D32, D31-24, D31-27, D31-36, D31-38 |
| dates | D31-22, A31-1, A31-4, A31-16, B30·D20, B31·D10, B31·D29, B31·D34, B31·D43, B31·D44, B31·D45, C31-19, C31-24, C31-27, C31-49, D31-2, D31-14, D31-16, D31-18, D31-34, D31-35, D30-17, C31-28, D31-32, F6-031, F6-050, F6-063, F6-042 |
| loop | A26-39, A30-23/U59, A31-44, A31-45, D27-27, C31-6, C31-13, C31-35 |
| surface | B30·D1, A31-3, C31-15, B29·D3, D26-40, D31-26, D31-31, D31-33, B31·D31, D31-3, D25-17, D26-36, C31-14, C31-37, B31·D35, C26-33, C28-21, C28-7, C28-22, C31-10 |
| harness | none (C218, C206 are its whole concern) |
