# RESUME card — ML2B9 builder (FCEV3: an objection that contradicts the recorded outcome is HELD), branch `ml2-b9`
- Brief: docs/tours/polya-batch1/runners/ML2B9.md (claude/life-program-flow-diagram-q37jvr ad6e084a). Ruling: reports/ml2fc/ruling_b8.md (on that branch).
- Base: ml2-b8 f49baf3c. Worktree: S/wt_ml2b9 (S = /tmp/claude-0/s/967059300564/scratchpad). Never build in the main checkout.
- Base build pinned at S/b9/basepin/learning-architecture.html (built at f49baf3c in this worktree, in sync; sha1 1ded9597… = the ml2-b8 pin).
- Tools: reports/ml2fc/ml2b9_tools (from ml2b8_tools, flags + probe_b9).

## Steps
| # | step | status |
|---|---|---|
| 0 | worktree, base pin, card | DONE |
| 1 | FCEV3 red-first tests (nB1 t4 held, tD2 t13 booked, no-numbers look-alike, flag off = b8) | DONE: tests/test_ml2_b9.js 34 NO ERRORS (LLA_SRC=f49baf3c src: 11 failed / 19 passed); tests/test_ml2_b9_page.js 9 NO ERRORS (base build: 5 failed / 4 passed) |
| 2 | FCEV3 code (a49 fold + a52 applyFC + a41 news / coach context + a31 🎯 mark) | DONE (66272ef4): EV.outcomeNums, Verdict nums9 ⇒ row.outcomeNums, fold held9 ⇒ row.disputed; applyFC «dispute» + hand verdict stays hers; fcNews «dispute»; coach hook names it; 🎯 «⚖ مورد اعتراض» |
| 3 | real-model samples ≥ 3 of nB1 t4 and tD2 t13 | DONE: probe_b9 6 samples / 6 calls / 38 183 tok (prompt 23 574, out 4 252, thoughts 10 357, cached 13 762), 6 PASS; + the 26 probe_b8 samples with the b9 flags: 26 PASS (ml2b9_samples.json); validate 520 / 0 bad |
| 4 | replay table runs 1–4 (b5..b9), changes, validate, full replay flags off | table DONE (run 4 b9p 10 q, ✗q 0, ✗miss 0, 30/1/0 a1; 0 wrong everywhere); changes b8⇒b9 0; validate 520/0; full replay: pending (after the final docs build) |
| 5 | gates, docs, hand-back | node+page ml2 gates running (S/b9/gates); docs written (WORKLOG 222, PROGRESS 219, HANDBOOK 157, AUDIT, design, experiences) — not yet built/committed; hand-back draft ml2b9_handback.md |

## Next step
When the gates end: build.py, commit the docs, pin S/b9/pin, run ml2b9_tools/fullreplay.sh (base S/b9/basepin), docs gate; then fill GATES in the hand-back.
