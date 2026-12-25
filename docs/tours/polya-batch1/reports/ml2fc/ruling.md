# Ruling on the FC switch (coordinator, 2026-12-25 ~13:50Z)

Source: reports/ml2fc/run.md (ml2fc-run b5bf8567). Pass bar ML2FC_TOUR §4.

**Decision: the FC switch stays OFF. FC goes back to a builder (ML2B5).**
- 0 FC defects ✗ (14 defect turns, 9/12 scenarios FAIL, 6/7 deep FAIL). No rise in closed questions ✓ in total, but dB3 rises 1⇒4 ✗.
  ml2rec 0 bad ✓. 0 unexplained ✗ (7 hand-classified: 1 intended, 2 model-miss, 4 harmful side-effects).
- The switch itself (ML2_FC, OLD_FC*, STATE_X FC removal, store-read 🎯 renderer) is not built, so NEW was the shadow store only.
- Not lowering the bar: the same 12 scenarios (SCENARIOS.md v3) are re-run live after ML2B5, with the switch built and really on.
- Tokens of this run (real usageMetadata): 128 calls, 689,178 total (prompt 345,372 · output 72,919 · thoughts 270,887 · cached 82,581).
- Limit recorded: the runner labelled itself (no sub-agent tool), label files saved before opening `out`. The next run uses a separate
  code-blind labeller agent.
