# FIX31 «surface» — hand-back (PAUSED by the owner's stop request, 2026-12-20)

Status: **paused mid-work**. Nothing here is merge-ready yet: no whole-tour diff, no docs (WORKLOG/PROGRESS/HANDBOOK/AUDIT/handoff note), no suite run.

## ▶ RESUME

### Setup already done (committed)
- `git merge cee3d560` — conflicts in docs only, resolved: the coordinator's entries come first. The branch base held a newer supervisor entry (main 79d95131, «💭 پیش‌بینیِ احساس»), now renumbered WL185 / PR182. Commit 2 of 3.
- `git merge worktree-agent-af6dccd1a1b1122f8` (file) — docs renumbered WL186 / PR183 / §12 121, and the dates of rows 183/186 set to 2026-12-20 (the gate needs dates in order). Commit 3 of 3 = 7c1c69b8 (the «BASE» of my diff).
- The docs gate was green after the setup merges (14 passed).
- A copy of the BASE dist (the build at 7c1c69b8) is at `/tmp/claude-0/s/967059300564/scratchpad/surf31/basedist/learning-architecture.html` (scratch; rebuild from 7c1c69b8 if it is lost).

### Done (code in src, built; unit-proved)
1. **A31-3 / C31-15 (register-guard false positives)** — `a27_tour.js`: new `NOSH31` / `noSh31()` / `AS.noSh31`, used in `regSigns` and `fbSigns`. Two forms are no longer read as «شما»:
   - the Arabic taf'il noun «ت + letter + د + ید» (تمدید، تردید، تشدید);
   - the ambiguous «نـ + stem whose past is stem+ید + ید» (نرسید، نپرسید، نکشید …).

   The old reader is quarantined as `AS.R31_QUARANTINE.regSigns30`.
   - **C220:** NOT caused by round 30. `git diff 38ce2710 8bcbcf9c` leaves SIGN_SH, STEMS, regSigns and no3sg21 untouched (these patterns date from round 26). The only round-30 change there was `nav.side` in the render hook.
   - **Proof:** `tests/test_tour1_r31_surface.js` K.A31_3_C31_15 is red on BASE and green on NEW, with positive look-alikes («شما … می‌کنید»، «برسید»، «نترسید»، «کردید»، «ثبت کنید»).
2. **F22 B31·D1 (routing)** — `a27_tour.js` `POLYA_LBL31` / `AS.polyaLbl31`, plus one line in `a26_assist.js` `AS.chatTask` (not AS.SYS): her own labelled «مجهول: / شرط: / بخش‌های شرط:» sets `sig` ⇒ lla_coach (only when the coach block is present).
   - **Proof:** K.B31_D1_route is red on BASE and green on NEW. The look-alikes «داده‌هام: …»، «شرط می‌بندم»، «مجهولش رو نمی‌دونم» and a quoted label stay with the assistant.
3. **B30·D1 / B29·D3 / D26-40 (page texts in «تو» for a «شما» user)** — `a27_tour.js`:
   - **Root cause (found):** the strip «🧭 … مانده: فقط بازنگریِ خودت», the button «🔭 برگرد به مسئله» and the other lprob buttons are inserted by the a44 `A.render` wrapper AFTER a27's `regDom26` pass. Only the MutationObserver ever converted them, and in the first render after a page load it is not armed yet (arm26 retries every 300 ms). Evidence: B's `post21.js` output (round31B/s12/post.txt, aB3/post.txt) is unconverted only in the FIRST view after the reload; every later view is «خودتان / برگردید».
   - **Second root (D26-40, aD3):** the register becomes «شما» mid-run (age card ⇒ elder), but the open «امروز» view keeps its «تو» text until the next render. My replay confirms this: turns 1–18 say «نمی‌دانی از کجا», turns 20+ say «نمی‌دانید».
   - **Changes:**
     - `regAll31()` + `mtq31()`: one more `regDom26` pass in a microtask after every `A.render` (that is, after all the wrappers);
     - `regDom26` now works with no session too (`convRegister(null)` ⇒ elder/profile);
     - `regLast31`, and an `S.put` hook (`_reg31`, coalesced `setTimeout 0`) that re-runs the pass once when the register has just become «شما».
   - **C220:** not round 30 — the same wrapper order and arming existed at 38ce2710.
   - **Page-level proof NOT YET RUN** (see the next step).

### Half-done
- `tests/test_tour1_r31_surface_replay.js` is written: it covers B_s12 (p8 task + post dossier after reload), B_aB3 (post dossier) and D_aD3 (r.x from turn 3 on). It was started on the BASE dist (expected red) and killed by the stop request: exit 1, result not read. It has **never been run on NEW**.
- **The BASE whole-tour dump** (`scratchpad/surf31/BASE`, LLA_FILE = basedist) was killed after 4 runs. It must be redone from scratch.

### Exact next step
1. `export PATH=/tmp/claude-0/s/967059300564/scratchpad/venv/bin:$PATH; export LLA_BROWSER_JOBS=1`; `ln -sfn /usr/local/lib/node_modules_global apps/learning-architecture/node_modules` (untracked; never commit it).
2. `python apps/learning-architecture/build.py`.
3. Run `node tests/test_tour1_r31_surface.js`, which should be green.
4. Run `test_tour1_r31_surface_replay.js`: on BASE (`LLA_FILE=…basedist…`) it must be red, on NEW green.
5. Start the BASE dump in the background with `LLA_FILE` = basedist (never the live dist, which build.py overwrites): `node apps/learning-architecture/tests/tour1_r31_fullreplay.js dump --out …/surf31/BASE --jobs 1` (≈2.5 h at 1 job).
6. Continue the open ids, in this order:
   - F13 (A30-1 s06 p11, B31·D33 oB1 p42, C31-45 the system-question half, s25 p19): a question about the page/forecasts must not become a chat problem or a 🎯. Start at `a27 sysQ29` (`PAGEAG30`), `statesProblem`, and the 🎯 booking in a41.
   - C31-14 and C31-37.
   - F21/C219 A31-17 and C31-46: mind-card events only from solving episodes (a29).
   - The labels: D31-26 «c:0» (a40 `mvApply28` names a chat-only problem), D31-31, D31-33, B31·D31 «گامبهگ», D31-3 arrows, D25-17, D26-36, B31·D35, C26-33, C28-21.
   - (c) pC3: C28-7 (🧩 name ← the live problem's title), C28-22 (raw ISO date in a step card ← `A.faDates`), C31-10 (double «» in a look-back option).
7. Dump NEW; run `diff BASE NEW --exclude apps/learning-architecture/tests/fixtures/r31_tour/NONREPRO.json`. Expected intended changes:
   - routing p8 in B_s12;
   - r.x «تو» ⇒ «شما» in runs whose register turns «شما» mid-run;
   - the guard no longer asking for rewrites in A_s01 p38/p63 and C_oC1 p23 (the replies are frozen, so possibly only the prompt/guard lines change).
8. Docs (WORKLOG/PROGRESS first free numbers = 187/184 on this branch; HANDBOOK §10/§12; AUDIT_LOG; handoff note `_pending_tour1_R31_surface_2026-12-18.md`). Then the docs gate, then the whole page suite one test at a time.

## Items (status at pause)
| Id | Status |
|---|---|
| A31-3, C31-15 | unit-proved (red ⇒ green); page diff pending |
| B31·D1 | unit-proved; page replay pending |
| B30·D1, B29·D3, D26-40 | root cause found + code; page replay pending |
| F13 (A30-1, B31·D33, C31-45 sys half), C31-14, C31-37 | open (not started) |
| A31-17, C31-46 (C219) | open |
| D31-26, D31-31, D31-33, B31·D31, D31-3, D25-17, D26-36, B31·D35, C26-33, C28-21, C31-10 | open |
| (c) pC3 (C28-7, C28-22, C31-10) | open, not replayed |

Handed to others: none yet. Nothing was added to a26 AS.SYS.
