# Tour batch 1 (Pólya) — ROUND 34 = CHECKPOINT FULL LIVE TOUR after the round-33 fixers

Read RUNNER.md … RUNNER33.md, including all ADDENDA, then this file. This file overrides them.

**Status: FINAL** (2026-12-23). Page = work branch head **a94f8a8b** (merge34 = fcast33 + take33 + stale33 + disp34; merged-tree filter clean: 0 unexplained, closed questions 297 ⇒ 259 on the frozen r31 replies — `reports/fix34/merge34_filter.md`).

## Why this round
This round is both checkpoints:
- (a) for the round-33 fixer families: fcast33 (forecasts 🎯), stale33 (staleness), take33 (take-backs), and disp34 (display) if it is merged;
- (b) the gate before main.

It also decides the stop rule (STATE «⚑ OWNER DECISIONS»): round 34 must have strictly more than 20 PASS. Otherwise the coordinator stops and tells the owner.

An independent review (`docs/decisions/2026-12-23-meaning-layer-review.md`) found two things:
- 0 of 46 long scenarios (15 or more coach turns) passed in round 33;
- the tour never measures whether the coach actually sends the fields the page now relies on.

This round therefore adds measurements. **It does not change any criterion. The bar does not drop.** The owner said this explicitly: concern about token cost must NEVER make you judge more leniently to turn scenarios green.

## Page
Use the WORK BRANCH `claude/life-program-flow-diagram-q37jvr` at the head given in your launch prompt. Do NOT use main.
- `python apps/learning-architecture/build.py --check` must say «in sync».
- Rebuild `apps/learning-architecture/dist/` with `build.py`.
- If either step fails, STOP and report.
- Do NOT edit, commit or push.

## What changed since round 33
Read these reports, each in full:
- `reports/fix33/fcast33_handback.md`
  - 🎯 are booked and updated ONLY from `coach_state.fcast`: `{text,p}` books a new 🎯, `{id,p}` gives a new % for an open 🎯.
  - They are settled ONLY by `fcast_verdict`.
  - The page no longer reads 🎯 from her words.
  - p is her own confidence, never a share of the outcome.
- `reports/fix33/take33_handback.md`
  - A model `retract` pointing into an accepted correction restores exactly what that correction wrote.
  - New field `coach_state.goal_update {text}`. The pinned goal changes only through it.
  - Plans close only on `plan_done` / `deadline_done`. Otherwise the page asks one closed «… انجام شد؟».
- `reports/fix33/stale33_handback*.md`
  - The datum is bound by provenance, never by equal digits.
  - Steps she rewrote carry `der33`.
- `reports/fix34/disp34_handback.md` (MERGED): display fixes — no-op correction rows hidden, a REAL removal shown as a labelled row, technical text in plain Persian, «تو/شما» taken only from the model's `coach_state.register` (elder rule kept), Persian days in 🔭.
- The STATE.md rulings of 2026-12-23.

## Runner model and LIVE rule
Everything in RUNNER33 «LIVE MEANS LIVE» stays binding:
- Every coach reply is written fresh for the exact prompt the page produced this round.
- Report `replies fresh / total`. More than 0 unexplained reuses ⇒ «NOT LIVE», which cannot be PASS.

The coach uses EVERY contract field exactly as the prompt's «# گزارشِ وضع» block describes, whenever her message gives cause, and never otherwise:
- `fcast` (`{text,p}` and `{id,p}`)
- `fcast_verdict`
- `past`
- `plan` / `plan_done` / `deadline_done`
- `goal_update`
- `retract`
- `register`
- `guess`

Act as a strong model doing its job, not as a tester trying to make the page pass or fail.

## Kit
Your group's round-33 kit is in `T/round33X/<sid>/`. Copy her side (ctl) into `T/round34X/<sid>/` and re-run it LIVE.
- **Group D also runs to its END every arm of the 9 scenarios that were INCOMPLETE in round 33: s32, s33, s34, s35, oD1e, oD1e2, oD1t, oD1t2, oD1x.** A required arm that still cannot run is «NOT RUN: <why>» and the scenario cannot be PASS.
- **s21 (group C):** use the corrected kit in `docs/tours/polya-batch1/kit/latest/C/s21/ctl/`, NOT `T/round33C/s21`. The position is now FEN `5k2/8/8/5K2/8/8/8/R2Q4 w` (white king f5); 1.Qd7 is the unique quiet key, then 2.Ra8#. The round-33 position had a mate in one (C33-1).
- Mark copied steps «from r33 kit» and new steps «new».

## REQUIRED THIS ROUND
Everything in RUNNER31, RUNNER32 and RUNNER33 still applies: T1–T38, C201, arithmetic exactness, depth §7, the two need maps §9, parts §12, ages §14, prerequisites §15–16, and the owner question bank split.

1. **Re-run EVERY round-33 scenario of your group.** For each round-33 defect id of your group, write `<id>: FIXED | STILL | CHANGED (how) | REOPENED-BY-QUARANTINE`, with p<N>, as observed.
2. **NEW REGRESSIONS.** List every behaviour worse than in your round-33 run that no report names, with p<N>. Any regression blocks main.
3. **FIELD AUDIT (new, binding).** For every coach turn, write one row in `T/round34X/<sid>/fields.tsv`:
   `p<N> \t field \t expected(yes/no) \t sent(yes/no) \t verified-by-page(yes/no/na) \t effect-ok(yes/no) \t note`.
   - "Expected" means her message, judged by the contract text, called for that field.
   - Give totals per field per group: expected, sent, verified, effect-ok.
   - This measures the dependency the review flagged. Report it honestly even where your own coach missed a field. A missed field is a «model-missed» defect.
4. **LENGTH BUCKETS (new).** For every scenario, give the coach-turn count and its bucket: ≤9, 10–14, or ≥15. Give PASS per bucket per group, and defects per coach turn.
5. **PAGE FUNCTION per defect (new).** For every defect, name the page function or field behind it, if you can see it in the dump or the probe; otherwise write «unknown». Also give the §10.2 root word as in RUNNER33.7.
6. **ARMS.** Run each of these at least once per group.
   - The F8 arms of RUNNER33.3.
   - The NEW-FIELD arms (a)–(f) of RUNNER33.4.
   - (g) A new % for an OPEN 🎯 via `{id,p}`: the same 🎯 is updated and no second one appears.
   - (h) A forecast-like sentence whose number is a share of the outcome («۷۰ درصدِ کارتن‌ها …»): no 🎯 is booked.
   - (i) She changes the main goal of the session, or a number inside the goal: `goal_update`, and the pin follows. A correction of a datum that is NOT the goal leaves the pin unchanged.
   - (j) A plan she plainly says she did, with the coach sending `plan_done`: closed with no ask. And the same with the coach NOT sending it: exactly one «… انجام شد؟». Judge whether that ask was needed.
   - (k) A take-back of an accepted correction («نه، همون اولی درست بود»): everything that correction changed is restored exactly, and nothing else.
   - (l) A step she rewrote after a correction, followed by a second correction of the same datum: the step is reached (`der33`), with no proposed number.
7. **WATCH LIST**, each with p<N> wherever it occurs:
   - the «انجام شد؟» asks (take33 predicted 7 noise, 1 needed): count needed vs noise;
   - D_tD1, the cross-story copy ask that is no longer asked: was it needed?
   - A_s01 and D_pwD1: «⟳ کهنه» on prior-work steps;
   - B33·D18: a 🎯 the coach did not report, which is now not booked;
   - the stale33 open ids: A33-16b, A31-33, A33-15/10, C32-5/7, R33-D-11/12/17, A33-17/20, A31-39, R32-D-2, B31·D37;
   - A32-2 residual: the statement garble from the first correction.
8. **QUESTIONS COUNT** as RUNNER33.6: total, needed and noise per scenario, totals per group, and «vs round 33».
9. **C204 (c):** list S3-only and clean scenarios explicitly, written so that an independent judge can judge every turn.
10. **Short, structured hand-back:** the tables only, one line per item.

## Output
- `T/round34X/<sid>/` with `findings.md` (UTF-8 checked), `fields.tsv` and DONE.
- `T/round34X/PARTS.md` with «نسبت به دورِ ۳۳».
- `T/round34X/defects.md`.
- `T/reports/round34X_handback.md`.
- Every scenario ends with {"exit":true}.
- E-mails «🧭 پولیا · دورِ ۳۴ · …», one per scenario, per RUNNER31.

## Isolation
As LAUNCH31:
- Ports: A 9300–9349, B 9350–9399, C 9400–9449, D 9450–9499.
- Use your own browser profile, one browser at a time. Delete the profile when its scenario is DONE.
- PIDs go in `T/round34X/pids.txt`; kill only those, never by name.
- Write only under `T/round34X/` and `T/reports/round34X_handback.md`.

Save progress as you go. A scenario is finished only when its DONE file exists. Group D also logs END lines in `T/round34D/progress.log`. If interrupted, the round resumes from the scenarios without DONE.

## Final message
Also written to `T/reports/round34X_handback.md`, with:
- PASS / total (strict);
- S1/S2/S3 counts;
- PASS per length bucket, and defects per coach turn;
- the fresh-replies table;
- the field-audit totals;
- the round-33 defect table;
- the new regressions;
- the F8 arms, the new-field arms (a)–(f) and arms (g)–(l);
- the watch list;
- the questions table with «vs round 33»;
- the §10.2 root counts and the page-function counts;
- the S3-only and clean list;
- PARTS «نسبت به دورِ ۳۳».
