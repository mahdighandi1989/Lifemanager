# ML2R3 — third real-model confirmation run for FC (no code changes)

**Goal:** a third real-model run of the ML2 real arm on **unchanged** branch `ml2-b4` at 496e5d7c. Together with b4's run 2 it must show 0 real irreversible FC errors on two consecutive runs on the same code (ruling 5 in `reports/fix35/ml2b4_rulings.md`).

**Rules:**
- Do not change any source file.
- Work in a fresh worktree `S/wt_ml2r3`, on branch `ml2-r3` made from 496e5d7c. Commit only the report and tables under `docs/tours/polya-batch1/reports/fix35/ml2r3*`.
- Push `ml2-r3` and never force-push.
- The Gemini key is injected by the proxy only. Never read, echo or write it; scripts send the dummy value.
- No e-mail addresses and no commit trailers.
- Never pkill by name; kill only your own PIDs.

**Steps:**
1. Read `reports/fix35/ml2b4_handback.md` and `reports/fix35/ml2b4.md` for the exact real-arm commands. Use the same flags and the same model as b4 run 2: `ML2_A11`, `ML2_A13` and `ML2_FCKEEP` on, plus the others b4 ran on.
2. Run eval (986) and r34 (465), and table per family × label set (primary and «pre35"), as b4 did.
3. Read **every** FC harmful item by hand. Classify each as real irreversible / span-boundary / label artefact, with the reason.
4. Report:
   - the FC real-error count (eval, r34, both label sets);
   - closed-question counts with flags on vs off;
   - the reversible FC defects seen (f28_160, tD2 t17, …);
   - real tokens per run (in/out/thoughts) and retried records.
   
   Give the verdict READY or NOT READY in one line. Hand back with the file path.
