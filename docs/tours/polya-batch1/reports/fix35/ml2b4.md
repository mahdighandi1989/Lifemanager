# ml2b4 — RESUME card (fourth ML2 builder: FC pilot readiness + the ST «unjudged» rule)

Brief: `docs/tours/polya-batch1/runners/ML2B4.md` (binding). Branch `ml2-b4` (from `ml2-b3` 94d02da2), worktree `S/wt_ml2b4`
(S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b4/`. Readiness analysis: `reports/fix35/ml2_readiness.md` (scripts `S/ml2ready/`).
Every new rule sits behind its own flag (EV49.FLAGS / APP.Q31), OFF by default, two-sided tested.

## Plan
1 A11 partial outcome mid-period ⇒ no verdict (held; no question when the coach's reply asks) · 2 A13 one close / verdict per target beside
an answer; the second close refused (fold + page) · 3 the 5 unbooked forecasts (fcd03 ×2, fcd05 ×2, f29_183) read; silent drops fixed ·
4 ST: a calc with an unresolved input shows «·», never ✗; read the 6 model misreads + 2 wrong ✓ · 5 real runs 1 and 2 (986 + 465 each);
per-family table, FC verdict · 6 if READY: runners/ML2FC_TOUR.md (spec only) · gates, docs, hand-back.

## Steps
1. DONE — read the brief, readiness.md, ml2b3 hand-back, AGENTS.md, design §4.1 / §7.
2. RUNNING — real runs (the extractor prompt and schema are not touched by this builder, so the model calls do not depend on the
   verifier code; they are scored offline with the final code): `S/b4/runs.sh` ⇒ recorded/gemini-3.5-flash.r34b4a, .b4a, then .r34b4b,
   .b4b (log `S/b4/runs.log`; resumable: re-run the script, recorded ids are skipped).
3. DONE 9021c83e (+ the A11 count condition) — flags `ML2_A11`, `ML2_A13`, `ML2_FCKEEP`, `ML2_STU` (EV49.FLAGS / APP.Q31, OFF):
   A11 a part (V50.shares: a numeral / ordinal / percent word with a 3rd-person possessive clitic, or a fraction word not in a mixed
   number) of a forecast whose own words name a count ≥ 2, while its period may be open ⇒ held + ONE hit/miss question (none when the
   reply asks); after its due a part met is a miss (a hit refused). A13 one close / verdict per target per output; the fold already
   refuses any later second close; a bound answer applies NOTHING in the store (so the direct item is the one record — see open
   question). FCKEEP an uncertain forecast holds only the item it overlaps; < 2 readings ⇒ one «how sure?» (fcast_p) instead of a quiet
   hold; «unresolved» due vs one page day ⇒ that day. STU a calc on an input with no value ⇒ calc.unjudged, coach block «·», no shadow
   «wrong» fact. tests/test_ml2_b4.js 60 checks (19+ red on ml2-b3 sources, every section). Node ML2 tests NO ERRORS, ml2_rec check 663/0.
4. DONE d019a57f — ruled labels PRIMARY: the 18 eval rulings applied in tests/ml2_eval/cases; old values = quarantined
   `ruled35/pre35.json`; the r34 rulings stay an overlay applied by the b4 tools (the r34 reference drives the page replay).
   test_ml2_store's no-op invariant now admits an expr fix with the same result (f2_034 under the ruled label: the row carries expr).
5. Tools `reports/fix35/ml2b4_tools/` (lib, score, one). b3 run re-scored: reproduces b3 (primary = ruled 102 / 71, pre35 113 / 73).

6. r34 run a DONE (465, 0 malformed). FC with the b4 flags: 7 harmful = 6 span-boundary (same verdict, longer/shorter span) + pwC2 t26
   (primary label: answer only — the store's answer path applies nothing, so the label's store would leave the forecast open; the
   model's direct verdict is the one settle she gave: label artefact, not a real error). NEW shape found and fixed: tD2 t15 (session
   mwrhqw3ignii6) — a direct verdict on the cartons forecast made of the words of an answer to a PARKED which-question; A13 now holds a
   direct close whose words are a held answer's (test added). Wordless forecasts (empty span: pwC2 t29, tD2 t10, t13) ⇒ FCKEEP holds +1 Q.

7. RUN 1 (a) DONE: 986 `.b4a` (0 malformed, 18 retried) + 465 `.r34b4a` (0 malformed, 22 retried). Every harmful item read
   (`ml2b4_tools/reads.json` + b3 carry-over; tools classify / fam / table). With the b4 flags: FC 0 real irreversible errors on
   eval AND r34, primary AND pre35 (5 + 7 harmful = span-boundary, + pwC2 t26 label artefact). FCKEEP's «how sure?» ask on an uncertain
   forecast was DROPPED (+8 closed questions on eval) — the uncertain one stays a quiet hold; per-item hold kept. tD2 t14 (her
   objection to a settled verdict) held under FCKEEP. Tokens a: 986 ⇒ 4 214 056 (in 2 385 075 / out 482 591 / thoughts 1 346 390);
   465 ⇒ 3 126 428 (1 664 824 / 329 531 / 1 132 073).
8. RUN 2 (b) DONE: 465 `.r34b4b` (1 malformed, 29 retried) + 986 `.b4b` (0 malformed, 20 retried); every harmful item read
   (reads.json). FC with the b4 flags: 0 real irreversible on both runs, both label sets, eval and r34 ⇒ **FC READY** under the
   accepted bar (flags off: un13, tD2 t14, tD2 t15 recur). New in run 2 and closed: r34 dB3 t3 (an unconfirmed due dropped the whole
   forecast ⇒ FCKEEP drops the due alone). Tables `ml2b4_out/`. Tokens b: 465 ⇒ 3 139 875; 986 ⇒ 4 200 964.
9. DONE — docs: WORKLOG (217), PROGRESS 214, HANDBOOK §12 152, design §4.1 / §7.3, AUDIT_LOG, REMOVAL_CANDIDATES (pre35), experiences;
   spec `runners/ML2FC_TOUR.md` (not run); hand-back `ml2b4_handback.md`. Docs gate 14 passed; build --check in sync.
10. DONE — page tests on the final code (S/b4/page2.log): shadow 76, coachctx 41, replay 88 NO ERRORS.

## State: DONE — handed back (`ml2b4_handback.md`). FC READY under the accepted bar; mini-tour spec `runners/ML2FC_TOUR.md` not run.
Wait for the runs (S/b4/runs.log); score each with `node ml2b4_tools/score.js <out> <evalDir> <r34Dir>`; read every FC / ST error.
