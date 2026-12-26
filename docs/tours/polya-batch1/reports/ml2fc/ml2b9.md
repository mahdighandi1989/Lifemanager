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
| 4 | replay table runs 1–4 (b5..b9), changes, validate, full replay flags off | table DONE (run 4 b9p 10 q, ✗q 0, ✗miss 0, 30/1/0 a1; 0 wrong everywhere); changes b8⇒b9 0; validate 520/0; full replay flags off DONE: 112 runs / 8 281 turns, 0 changed (base S/b9/basepin 1ded9597 vs pin S/b9/pin 9cc9dd62; ml2b9_fullreplay/) |
| 5 | gates, docs, hand-back | DONE: every test_ml2_*.js NO ERRORS (b9 49, b9_page 9, coachctx 48, shadow 76, replay 88); red-first b9 17 failed on f49baf3c, b9_page 5 failed on the base build; store purity was red on the base (b8 comment) ⇒ fixed; ml2_rec 0 bad; validate 520/0; build --check in sync; docs gate 14; hand-back ml2b9_handback.md |

## Next step
DONE — hand-back `reports/ml2fc/ml2b9_handback.md` delivered to the coordinator. Next (coordinator): merge ml2-b9, then run 5 with the run-5 set (run 4's 28 + FCEV2, FCUPD, FCREAD3, A13C, FCEV3) and fresh blind labels (loop guard: beat 9 total / 5 deep).
