# ml2b2 — RESUME card (second ML2 builder: the real meaning errors)

Brief: `docs/tours/polya-batch1/runners/ML2B2.md` (coordinator rulings Q1–Q6, binding). Branch `ml2-b2` (from `ml2-b1` f5c10d32), worktree
`S/wt_ml2b2` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b2/` (old sources for red-first, diagnostics, logs). Pushed after every step.
The ML2 path stays behind APP.Q31.ML2 / ML2_SHADOW (default OFF). Key: injected by the proxy for generativelanguage.googleapis.com; scripts send the dummy.

## Plan
1 verifier first (a49/a50): Q2 unit row; Q4 a answers ⇐ the shown question only; b approximate forecast ⇒ no verdict + one question;
  c plan_done fitting ≥ 2 plans ⇒ hold + which; d said-fix of her final answer (store) refused ⇒ ans. Then the prompt lines (a48 X48.GUIDE).
2 Q5 contract ml2.x6 (problem_ref on every report item, parts {span, problem_ref}, fcast_verdict.approx_span) — schema, store, scorer
  (x5 outputs upgraded by the changelog), eval expansion; red-first `tests/test_ml2_b2.js`.
3 Q6 `ml2_rec.js refresh --cap <capture dir>`; re-record the recorded set under x6 (old x5 records quarantined in `tests/fixtures/ml2rec_x5/`).
4 Q3 disputed labels ⇒ `reports/fix35/ml2b2_disputed.md` (nothing relabelled).
5 real arm 986 + 465 (gemini-3.5-flash), old vs new side by side, every remaining harmful item read; gates; docs; hand-back.

## Steps
1. DONE — read brief, ml2b1 card + harmful.json, design §3/§4.1/§6.1, bind35 R3 (bind35_handback C33-17).
2. IN PROGRESS — code: a49 (Q2, Q4a–d, x6 items/parts), a50 (fcText, words, namesApart, approx_span of a verdict), a48 (GUIDE + x6),
   a52 (corrections carry the unit pair; Q51 binds only the booked answers), schema x6, scorer upgrade, expand/fill.
   `tests/test_ml2_b2.js`: 41 checks; on ml2-b1 sources (LLA_SRC=S/b2/oldsrc) 21 red; on ml2-b2 41/41.

3. DONE 15f0bdf7 + ba240f29 — the code above; other ML2 tests adapted to x6 (extract: x6 slots, x5 rejected, prompt still < 9000 chars;
   real_arm / score: version; b1 prov: an x6 part names its problem); `reports/fix35/ml2b2_disputed.md` written (41 cases, nothing relabelled).
4. DONE — Q6: `ml2_rec.js refresh --cap DIR [--fxr DIR]` writes dropped / asks only from a byte-identical capture output, logs each write
   (`_refresh_writes.jsonl`); test_ml2_b2 q6 (3 red on the b1 ml2_rec.js). `fix` keeps DIFF.json. Old records quarantined:
   `tests/fixtures/ml2rec_x5/` (663 records + README). eval nonEmpty: an item's problem_ref alone is no content.
5. DONE — real arm, gemini-3.5-flash, x6 prompt: 986 ⇒ `recorded/gemini-3.5-flash.b2/` (1 malformed after the retry); 465 r34 on the
   QUARANTINED x5 contexts (same inputs and ids as b1's r34 run) ⇒ `….r34b2/` (2 malformed). Tokens (accepted call of each record):
   986: 4 302 924 (in 2 422 294 / out 464 648 / thoughts 1 415 982); 465: 3 181 279 (1 671 816 / 333 087 / 1 176 376). First attempts of the
   retried records are NOT in these sums: 189 of 986 and 55 of 465 retried, nearly all on `problem_ref: ""` of an empty object item.
6. DONE — x6 errata (a widening): `$defs/problem_ref` admits "" = the message's (V50 checkIds too); sample of 120 with it ⇒
   `….b2e120/`: retries 22 ⇒ 3 of 120 (b1: 2), P 75.7 R 86.9 harmful 9 (same 120 under the pre-errata run: 77.3 / 86.0 / 9).
   Q4c widened after reading dB3 t8: an open DEADLINE her words fit is a rival too (deadline_done gets the same rule); a word counts
   from 3 letters, one stem written with another ending meets (A_s09 t6 «فرض‌ها» / «فرض‌هام» — a shared «رو» named nothing).
   test_ml2_b2 47/47 (25 red on ml2-b1 sources).
7. DONE — every harmful item of both new runs read: `reports/fix35/ml2b2_harmful.json` (eval 117 = span-boundary 80 / disputed label 22
   / real 15; r34 71 = 51 / disputed reference 14 / real 5 / page gap 1). Tools: `S/b2/` hclass.js, foldeff*.js (the fold decides «same
   effect» for retracts), mkclass.js, oldreal.js (the fate of each b1 real error), compare.js.
8. DONE — re-capture of all 34 runs with the final build (`S/b2/cap`, 663 turns; drops: A_s08 2 (Q4d: her said-fix of her final
   answer «۱۳ ⇒ ۱۴», then the take-back of it), D_s38 1 (Q4d), B_nB1 1, B_pwB2 1; asks: B_dB1 t14 (Q4c: «آزمون رو امروز گرفتم», two quiz
   plans)); `fix` ⇒ tests/fixtures/ml2rec/ (new session dirs; author.json / CLASS.json / DIFF.json kept); `check` 663/0 bad; `refresh --dry`
   0 changes. Context differences against the x5 records are the expected ones (Q2 unit pair in corrections; b1's G10/G11/G14/G15 and
   bind35's page forecasts, which b1 never re-captured into the contexts). Coach replies identical (3 runs keep 1 unmatched reply, as before).
9. DONE — replay 88 NO ERRORS on the re-recorded set (DIFF.json unchanged, no BLESS), shadow 76, coachctx 41. Then Q4d made exact
   (only the words taken back that ARE her answer's; pwB2 t7 «اون «قبول ندارم» … اشتباهی بود» stays a said fix): pwB2 re-captured
   (`S/b2/cap2`; `refresh --cap` dry-run would write exactly t7 from it — byte-identical output — but t8+ contexts moved, so `fix`),
   `refresh` (stamps), check 663/0. Docs: WORKLOG 215, PROGRESS 212, HANDBOOK §12 150, design §4.1 + §6.1, AUDIT_LOG,
   REMOVAL_CANDIDATES (ml2rec_x5), experiences Update, disputed file addenda (A1–A3 new disputed, B1–B2 recorded references vs Q4d).
10. RUNNING — final browser gates on the final build (replay, shadow, coachctx; logs S/b2/replay2.log, shadow2.log, coachctx2.log).
    Plain gates already green: b2 48, b1 32, store 6685, verify 621, ask 126, score 125, eval_schema, extract 53, real_arm 45;
    build --check in sync; docs gate 14.

## State: IN PROGRESS — next: the three browser gates, then the hand-back.
