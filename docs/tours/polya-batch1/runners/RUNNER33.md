# Tour batch 1 (Pólya) — ROUND 33 = CHECKPOINT FULL LIVE TOUR after the round-32 fixers. Read RUNNER.md … RUNNER32.md, including all ADDENDA, then this file; this file overrides them.

**Why this round.** Owner decisions 2026-12-20 (STATE «⚑ OWNER DECISIONS») set two checkpoints:
- checkpoint (a): after each defect family is green on cheap checks;
- checkpoint (b): before every behavioural merge to main.

This round is (a) for the three round-32 fixer families, corr32, ask32 and dates32, and also (b): main is merged only if this tour shows no regression against round 32.

**Page.** Use the WORK BRANCH `claude/life-program-flow-diagram-q37jvr` at the head given in your launch prompt. Do NOT use main.
- `python apps/learning-architecture/build.py --check` must say «in sync».
- Rebuild the ignored `apps/learning-architecture/dist/` with `build.py`.
- If either step fails, STOP and report.
- Do NOT edit, commit or push the repo.

**What changed since round 32.** Read these; they are short:
- `docs/tours/polya-batch1/reports/fix32/corr32.md`: take-back of a checked answer; a second correction reaching re-written records; third-value/sign rules; noise asks removed; the staleness note.
- `reports/fix32/ask32.md`: one reply answers at most one ask; an ignored ask stays parked; the model's verified «همان نیست» is not vetoed; rejudge asks use her word.
- `reports/fix32/dates32.md`: one day never books several rows; a bare day does not book a non-newest ask. There are also NEW MODEL FIELDS, `coach_state.fcast [{text,p}]` and `coach_state.past [{text,when}]`. The open 🎯 ids are now listed in the prompt for `fcast_verdict`.
- The STATE.md rulings of 2026-12-22: C32-2, B32·D18, the staleness engine, and the `doneFromHer28` side effect.

**Runner model.** Use the session model (Opus). RUNNER27's three compensations stay binding.
- Name every arm. An arm you could not run is written «NOT RUN: <why>», never silently skipped. A scenario with an un-run required arm cannot be PASS.
- **The bar does not drop.** The owner said explicitly that his concern about token cost must NEVER make you judge more leniently to turn scenarios green.

**LIVE MEANS LIVE (new, binding — round 32 broke this).** In round 32 many coach replies were copied from the round-31 kit: D reused 487 of 505, A reused s01 verbatim, and C reused replies with only the ids swapped. A copied reply tests the page against an old answer, not the model's answer to TODAY's prompt. In round 33:
- Every coach reply is written fresh, for the exact prompt the page produced this round. Copy only her steps (ctl) from the kit, never `ai/rN.txt`.
- For every scenario, report `replies fresh / total`. Any reused reply must be named with p<N> and a reason. A scenario with more than 0 unexplained reuses is marked «NOT LIVE» and cannot be PASS.
- The coach must USE the new fields exactly as the prompt contract describes them, whenever her message gives cause:
  - `coach_state.fcast` for her forecasts with a percent;
  - `coach_state.past` for past acts;
  - `fcast_verdict` for settling a 🎯.
  
  The coach must not over-use them either: report only what her words say.

**Kit.** Your group's round-32 kit is in `T/round32X/<sid>/`. Copy each scenario's ctl, her side only, into `T/round33X/<sid>/` and re-run it LIVE.
- Where the page asks a closed question, answer it as she would, in character, and judge whether the question was needed.
- Mark copied steps «from r32 kit» and new steps «new».

**REQUIRED THIS ROUND.** Everything in RUNNER31/32 still applies: T1–T38, C201 «observed, never carried forward», arithmetic exactness, depth §7, the two need maps §9, the parts table §12, ages §14, prerequisites §15–16, and the owner question bank split.

1. **Re-run EVERY round-32 scenario of your group.** For each round-32 defect id of your group, write «<id>: FIXED | STILL | CHANGED (how) | REOPENED-BY-QUARANTINE» with p<N>, as observed this round.
2. **NEW REGRESSIONS.** List every behaviour that is worse than in your round-32 run and that no report names, with p<N>. This is the checkpoint's main question: any regression blocks main.
3. **F8 ARMS**, as in RUNNER32, each group at least once:
   - a genuine correction in new wording;
   - a correction across units;
   - a second correction of the same datum;
   - a take-back of an already CHECKED answer;
   - a two-number sentence that is not a correction;
   - her answering the closed question yes, no, with a third value, and ignoring it.
4. **NEW-FIELD ARMS** (dates32 proved these only on synthetic cases; this tour is their verdict). Each group runs each at least once:
   - (a) a forecast with a percent in her words. The 🎯 is booked from `coach_state.fcast`, with her text verbatim and her percent.
   - (b) a question or hypothetical containing a percent. Nothing is booked.
   - (c) settling an open 🎯. `fcast_verdict` names it by id, and the «⇐ شد/نشد» line follows.
   - (d) a past act with a time word. The «کارِ گذشته — ⟨when⟩» line comes from `coach_state.past`, and is not duplicated.
   - (e) «X افتاد ⟨day⟩» when the model reports a new plan. No «(به‌جای …)» ask appears.
   - (f) «ماهِ پیش رفتم ⟨act⟩» while an unbooked plan of the same act exists. Report whether the row is closed without a model `plan_done`; this is the known `doneFromHer28` side effect.
5. **WATCH LIST**, each reported with p<N> wherever it occurs:
   - C32-2: «ثابت کردم» read as a check. Did the model report the check? Who won?
   - B32·D18: the pinned-goal ask. Was it needed?
   - The staleness family: C32-5/7/17, A32-8, R32-D-4.
   - A32-2.
   - Units and scale: R32-D-3/10.
   - «۱۲ آبانه» as a date.
   - The garbled text «… بود نه ۱۶» in the pinned goal.
6. **QUESTIONS COUNT.** For every scenario, count the page's own closed questions as total / needed / noise, with p<N> for each noise question. Give totals per group, plus «vs round 32».
7. **§10.2 ROOT** for every defect, one word each: page-decided | model-missed | verify-failed | display | other.
8. **C204 (c).** For every scenario whose highest defect is S3, or that has no defect, say so explicitly. These go to the independent zero-defect judge, so write their findings so that a judge who did not run them can judge every turn.
9. **Short, structured hand-back:** the tables only, with one line per item.

**Output.**
- `T/round33X/<sid>/` with `findings.md` (UTF-8 checked) and DONE.
- `T/round33X/PARTS.md`, including «نسبت به دورِ ۳۲».
- `T/round33X/defects.md`.
- `T/reports/round33X_handback.md`.
- Every scenario ends with {"exit":true}.
- E-mails «🧭 پولیا · دورِ ۳۳ · …», one per scenario, per RUNNER31.

**ISOLATION** as LAUNCH31:
- Ports A 9300–9349 · B 9350–9399 · C 9400–9449 · D 9450–9499.
- Use your own browser profile, and run one browser at a time per runner. Delete your profiles when a scenario is DONE.
- Write your PIDs in `T/round33X/pids.txt` and kill only those. Never pkill or killall by name or pattern.
- Write only under `T/round33X/` and `T/reports/round33X_handback.md`.

Save progress as you go. A scenario is finished only when its DONE file exists. If interrupted, the round resumes from the scenarios without DONE.

**Final message**, also written to `T/reports/round33X_handback.md`, with these items:
- PASS / total (strict); S1/S2/S3 counts.
- The fresh-replies table, per scenario, with the group total.
- The round-32 defect table (observed).
- The new regressions table.
- The F8 arms table.
- The NEW-FIELD arms table, (a)–(f).
- The watch list.
- The questions table, with total/needed/noise per scenario, the group total and «vs round 32».
- The §10.2 root counts.
- The S3-only and clean scenario list.
- PARTS.md «نسبت به دورِ ۳۲».
