# Tour batch 1 (Pólya) — ROUND 32 = the FIRST CHECKPOINT FULL LIVE TOUR (read RUNNER.md … RUNNER31.md incl. all ADDENDA, then this; this overrides)

Why this round exists (owner decisions 2026-12-20, STATE.md «⚑ OWNER DECISIONS»): the method changed. Between checkpoints only the cheap
replay of the 112 recorded runs is used, as a FILTER. The VERDICT comes only from a full live tour like this one, run (a) after each defect
family is green on cheap checks and (b) before every behavioural merge to main. This is checkpoint (a) for the F8 family + the round-31
integration. Main is merged only if this tour shows no regression against round 31.

Page: the WORK BRANCH `claude/life-program-flow-diagram-q37jvr` at the head given in your launch prompt (page source identical to 801d3e07),
NOT main. `python apps/learning-architecture/build.py --check` must say «in sync» and the ignored `apps/learning-architecture/dist/` must be
rebuilt (`build.py`) — if not, STOP and report. Do NOT edit, commit or push the repo.

What changed since round 31 (read these, they are short):
- `docs/tours/polya-batch1/reports/fix31/audit_s10_2.md` (roadmap §10.2 audit), `decisions/RULINGS_S10_2.md`.
- `reports/fix31/integrate.md` (six fixer families merged: propagate, loop, dates, forecast, stage, surface; quarantines by `APP.Q31` flags;
  the reopened ids are listed there and in the LLA HANDBOOK §12 rows 127–128).
- `reports/fix31/pilot_f8.md` (corrections: the model's `retract` decides; a word gate that does not match only turns the accept into ONE
  closed question «اصلاحِ ⟨old⟩ به ⟨fix⟩؟» routed through `A.ARB`; her yes/no/which is stored and echoed).
- Earlier merged in round 31: harness, prior, arith, bind, answer, file (reports/fix31/*.md).

Runner model: the session model (Opus). RUNNER27's three compensations stay binding; every arm is named; an arm you could not run is written
«NOT RUN: <why>», never silently skipped. A scenario with an un-run required arm cannot be PASS. **The bar does not drop** — and the owner
said explicitly that his concern about token cost must NEVER make you judge more leniently to turn scenarios green.

Kit: your group's round-31 kit survives in T/round31X/<sid>/ (ctl, ai, clock). Copy each scenario's ctl into T/round32X/<sid>/ and re-run it
LIVE (fresh model replies as the coach, like every round; you play her as written, and where the page now asks a new closed question you
answer it as she would, in character, and judge whether the question was needed). Mark copied steps «from r31 kit», new steps «new».

REQUIRED THIS ROUND (everything in RUNNER31 still applies, including T1–T38, C201 «observed, never carried forward», arithmetic exactness,
depth §7, two need maps §9, parts table §12, ages §14, prerequisites §15–16, owner question bank split per RUNNER31 §9):
1. RE-RUN EVERY round-31 scenario of your group (ALL of them, including the ones without DONE in round 31). For each round-31 defect id of
   your group: «<id>: FIXED | STILL | CHANGED (how) | REOPENED-BY-QUARANTINE» with p<N>, observed this round. REOPENED-BY-QUARANTINE = the id
   is in the reopened lists of integrate.md / pilot_f8.md and the shipped page (flags off) shows it again; it is still a defect and still
   counts against PASS, but is labelled so it is not mistaken for a new regression.
2. NEW REGRESSIONS: list every behaviour worse than your round-31 run that no report names, with p<N>. This is the checkpoint's main question.
3. F8 ARMS (each group at least once each): a genuine correction in NEW wording not seen before (the old gates would have refused it); a
   correction across units (minutes ↔ hours, toman scale); a second correction of the same datum; a take-back of an already CHECKED answer
   («نه، جوابم عوض شد، ۸ است» shape); a sentence that is NOT a correction but contains two numbers (a plan, a hypothetical, a comparison) —
   the page must not change data and any closed question it asks is judged needed / noise; her answering the closed question yes, no, with a
   third value, and ignoring it.
4. QUESTIONS COUNT (owner asked for this): for every scenario, count the page's own closed questions to her (correction asks, «کدام عدد؟»,
   refutation asks, date asks, loop «which tool» asks …): total / needed / noise, with p<N> for each noise one. Report totals per group.
5. §10.2 ROOT for every defect: «page-decided» (page judged meaning by pattern and stored/vetoed) | «model-missed» (the model did not report
   what it should) | «verify-failed» (the model reported, the page's check was wrong) | «display» | «other». One word per defect.
6. C204 (c): for every scenario whose highest defect is S3 (or that has none), say so explicitly; these go to the independent zero-defect
   judge later — write their findings so a judge who did not run them can judge every turn.
7. Short, structured hand-back (the coordinator's context is limited): the tables below, no prose beyond one line per item.

Output: T/round32X/<sid>/ (+ findings.md UTF-8 checked, DONE), T/round32X/PARTS.md (incl. «نسبت به دورِ ۳۱»), T/round32X/defects.md,
T/reports/round32X_handback.md. Every scenario ends with {"exit":true}. E-mails «🧭 پولیا · دورِ ۳۲ · …» (one per scenario) per RUNNER31.
ISOLATION as LAUNCH31 (ports A 9300–9349 · B 9350–9399 · C 9400–9449 · D 9450–9499; own browser profile; PIDs in T/round32X/pids.txt, kill
only those; never pkill/killall by name or pattern; one browser at a time per runner; delete own profiles when a scenario is DONE; write only
under T/round32X/ and T/reports/round32X_handback.md).
Save progress as you go: a scenario is finished only when its DONE file exists; if interrupted, the round resumes from scenarios without DONE.

Final message (also in T/reports/round32X_handback.md): PASS / total (strict); S1/S2/S3 counts; the round-31 defect table (observed); new
regressions table; F8 arms table; questions table (total/needed/noise per scenario + group total); §10.2 root counts; S3-only/clean scenario
list; T35–T38 + TAIL + N1–N7 rows only where they changed vs round 31; PARTS.md «نسبت به دورِ ۳۱».
