# Round 36 launch (checkpoint full live tour after the round-36 fixers)
Brief: RUNNER.md … RUNNER35.md, then runners/RUNNER36.md (overrides). Page = work branch head after merge36 (commit in RUNNER36), dist rebuilt; NOT main.
Same isolation/ports/PIDs as LAUNCH31. Groups A, B, C, D re-run ALL their round-35 scenarios from T/round35X kits (her side only) into T/round36X, with FRESH coach replies.
Before launch: copy kit/round36/D/tools into T/round36D/tools and point its queue.sh at run36.js; free disk (≥ 8 GB wanted; round raw dirs ~1–2 GB each).

## Launch line (X ∈ A,B,C,D; ports A 9300 · B 9350 · C 9400 · D 9450)
«You are the round-36 RUNNER for GROUP X of the Pólya tour (checkpoint full live tour). Read docs/tours/polya-batch1/runners/LAUNCH31.md for
setup/isolation, then T/RUNNER.md … RUNNER35.md, then T/RUNNER36.md (overrides) and follow it exactly. Scratchpad <S>; T = <S>/tour1_polya;
python PATH <S>/venv/bin. Page = /home/user/Lifemanager work branch at <commit>, dist built; do NOT edit/commit/push. Group X, ports …;
one browser at a time; PIDs in T/round36X/pids.txt, kill only those. EVERY coach reply fresh for this round's prompt (never copy ai/rN.txt);
report fresh/total. E-mails per RUNNER31/36 via Gmail send_message to <owner-email> only (address given only in the prompt). Resume from
scenarios without DONE. Two need maps; the bar never drops. Final message per RUNNER36 (incl. fields.tsv), also written to T/reports/round36X_handback.md.»
If interrupted: re-launch each group with the same line; it resumes from scenarios without DONE (T/round36X/<sid>/DONE); findings are
checkpointed to docs/tours/polya-batch1/findings/round36X/ by kit/checkpoint.sh.
