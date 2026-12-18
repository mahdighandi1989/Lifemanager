# Round 31 runner brief (common to A, B, C, D)
Page: /home/user/Lifemanager, main = 8bcbcf9c (round-30 fixes), dist rebuilt after the merge. Do NOT edit the repo.
Environment: T = <scratchpad>/tour1_polya. Python: `export PATH=<scratchpad>/venv/bin:$PATH`.
Playwright for node is global (`require('playwright')` works anywhere; Chromium preinstalled — never run "playwright install").
Read in order: T/RUNNER.md, RUNNER2.md … RUNNER30.md (all ADDENDA), then RUNNER31.md (overrides). Also T/scenarios.md/json,
experiences/two-sided-needs-judging-for-scenario-tours.md (all updates), T/DECISIONS_R30.md (incl. C177–C200; C1–C176 still bind), T/corpus30/,
T/COMPARE26_result.md (why the three compensations), docs/decisions/2026-10-15-sources-roadmap.md §6–§21,
docs/decisions/2026-10-18-age-and-user-scope.md, docs/tours/owner-question-bank.md (117 questions), T/reports/fix30/*.md, the R30
handoff notes, your group's round-29 report (T/reports/round29X_handback.md) and the round-30 rows of T/DECISIONS_R30.md and, for group B, the blind
U-table in T/COMPARE26_judge.md.
Replay kit: the round-28–30 scratch kits were lost with the container (only round 27's kit is in git: kit/latest, restored into
T/round27X by kit/restore.sh). Rebuild each scenario's control script from kit/latest + T/scenarios.json + the round-30 defects named in
T/DECISIONS_R30.md and T/reports/fix30/*.md (the round-30 runner hand-backs did not survive; DECISIONS_R30 holds their results). Every
reply that a round-28–31 rule needs is written fresh; mark rebuilt steps «rebuilt» in findings.md. Output: T/round31X/<sid>/ + round31X/PARTS.md + round31X/defects.md. Every scenario ends with {"exit":true}; findings.md (UTF-8,
checked), DONE; e-mails per RUNNER31, link from T/STORYBOARD_LINKS.md.
Save progress as you go: a scenario is finished only when its DONE file exists; if you are interrupted, the round is resumed from the
scenarios without DONE.
ISOLATION (binding): your own browser profile directory and port range (A 9300–9349, B 9350–9399, C 9400–9449, D 9450–9499); record
the PID of every process you start in round31X/pids.txt and kill ONLY those PIDs; never pkill/killall by name or pattern; delete only
your own profiles at the end. The machine has 4 cores and other runners work in parallel: one browser at a time per runner.
Groups: A = round-30 A set; B = B set; C = C set; D = D set. No control run this round. Owner-bank split: per RUNNER31 §9.
Final message per RUNNER31.md.

## Launch line used (2026-12-18; X ∈ A,B,C,D; ports A 9300 · B 9350 · C 9400 · D 9450; bank A …+98–103 · B …+104–110 · C …+111–117 · D unchanged)
«You are the round-31 RUNNER for GROUP X … Your brief is docs/tours/polya-batch1/runners/LAUNCH31.md — read it first and follow it exactly, then
RUNNER.md … RUNNER31.md. Scratchpad <S>; T = <S>/tour1_polya; python PATH <S>/venv/bin. Page main 8bcbcf9c, dist built; do NOT edit/commit/push.
Group X, ports …, owner-bank split per RUNNER31 §9; one browser at a time; PIDs in T/round31X/pids.txt, kill only those. Rebuild control
scripts from T/round27X + scenarios.json + DECISIONS_R30 + reports/fix30; mark «rebuilt». E-mails per RUNNER31 via Gmail send_message to
<owner-email> only (address given only in the prompt). Resume from scenarios without DONE. Two need maps; bar never drops. Final message per
RUNNER31, also written to T/reports/round31X_handback.md.» (Group D: run ALL D scenarios; group B: also the U-table in COMPARE26_judge.md.)
