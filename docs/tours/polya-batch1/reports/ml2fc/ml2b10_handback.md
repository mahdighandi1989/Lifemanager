# ML2B10 hand-back — the run-5 FC root causes: A13 across an unchanged resend, a held verdict is never silent, the claim keeps its subject (builder ml2-b10, 2026-12-26)

Brief: `runners/ML2B10.md` (claude/life-program-flow-diagram-q37jvr 65429dcc), from `reports/ml2fc/ruling_run5.md`. Branch `ml2-b10`, cut from
`ml2fc-run5` 186cd0ec (= ml2-b9 + the run-5 kit). Three rules, each behind its own flag, OFF by default, red first from the recorded run-5 turns
and real-model samples, tested from both sides with look-alikes. The page only checks what it can verify (numbers, words of the rows, the
queue's own record of what it asked and when); the meaning (which forecast her verdict is about, hit / miss) stays the model's; no word list.
No prompt or context change (test «prompt»). The live tour was NOT run.

## Items
| item | status | evidence |
|---|---|---|
| 1. A13 holds verdict + card answer across an unchanged resend (s31 t12) | **FIXED** — `ML2_A13D` | **(b) the card carries its forecast:** a hit / miss card made from an uncertain verdict gets `fc_id` from `EV49.cardFc` — the ONE open forecast with a number of its own (not its p) that her words give another number for, else the ONE of those her words name (a number or a 4+-letter word of it); none told apart ⇒ no fc_id (as before). Every recorded card of runs 2–5 that has one gets the right forecast (s31 «…≈7.4×10¹⁵» ⇒ the n=100 row, pwC2 «۵۴۳» ⇒ «حدودِ ۵۰۰», tD2 «۴۳ میلیون» ⇒ the cost row, s32 «۵۳ تا سفارش» ⇒ «حدودِ ۵۰ تا سفارش», dB3 «۲۴ دقیقه» / «۷۶» ⇒ their rows, run-3/4 dB2 «رایتینگ ۶» ⇒ the writing row; run-5 dB2 ⇒ none, its claim span names no «رایتینگ»). The fc_id lives in the Q51 card's vars only (never in the extractor's context); `fromExtract` reads the queue through `meta.q51`. **(a)+(c) settle:** A13 books a direct verdict that is also this output's answer to that parked card when the card is the only open page question and the last one shown, every message of hers since it was shown is the same text again or booked nothing (s31 t11, the script's resend), the verdict is about the card's own forecast, and the answer is not no / skip ⇒ booked, the card closes (`answers_q`). Also: a verdict on the forecast a card carries closes that card (s31 samples, where the model gives only the verdict). **Recorded run-5 t12:** the n=100 row ⇐ hit, q_which_1 withdrawn, no card / line; a1 untouched. Flag off: held (the defect). **3 / 3 real samples of t12 + the recorded one, 3 / 3 of t10: PASS** |
| look-alike F5: her words fit the parked card but the verdict is about ANOTHER forecast | **as required** | the recorded t12 with the verdict's fc_id = a1 ⇒ nothing settled, ONE ⏳ line (FCHELDV); the real F5 of the runs (pwC2 t15 «نه ببخشید، همون درسته، شد», g2 card parked) ⇒ rows as b9 (test + page test) |
| look-alike: a resend that DID change something | **as required** | t11 replaced by another text that booked a result ⇒ t12 held + the line; a between message that booked nothing ⇒ settled (nothing changed); her «no» ⇒ held; another card shown after it ⇒ held; a card with no forecast told apart (run-5 dB2) ⇒ rows as b9 |
| 2. A held verdict she stated in plain words is never silent | **FIXED** — `ML2_FCHELDV` | `fromExtract` reports `x.heldV {fc_id, q, span, outcome, why}` for a verdict the page holds with no card: A13's hold (why `a13`) and FCSURE's quiet hold of a multi-part forecast before its due (why `part`); a52 `SH.fcLines` ⇒ a41 `PR.fcNews` kind `heldv`: ONE line «⏳ داوری‌ات «شد» دربارهٔ «…» هنوز ثبت نشد و نگه داشته شد: حرفت («شد») پاسخِ پرسشِ پیشینِ 🎯 هم هست و از آن معلوم نیست هر دو دربارهٔ همین پیش‌بینی‌اند. اگر دربارهٔ همین است، یک بارِ دیگر با نامش بگو «شد» یا «نشد»، یا در «🎯 دفترِ پیش‌بینی» خودت داوری کن.» / «⏳ «…» دربارهٔ «…» هنوز داوری نشد و نگه داشته شد: این پیش‌بینی چند بخش دارد و موعدش (…) هنوز نرسیده؛ سرِ موعد داوری می‌شود. …». Recorded: s31 t12 with A13D off ⇒ the line; run-1 dB2 t4 «آره شد دیگه!» ⇒ the `part` line (no card; that turn forbids a card, a line is no question). Page test: the line on a real page, flag off ⇒ nothing said |
| 3. Minor: a claim span that drops the subject of her clause (dB2 t2) | **FIXED (as shown to her)** — `ML2_FCSUBJ` | a claim span that starts inside her clause (`V50.clauses2`) gets `subj` = the clause from its start (`EV49.subjWiden`; never another item's span / confidence, this forecast's confidence or due; a leading particle «و» is no subject); the 🎯 chat lines and the coach's 🎯 context show `subj`; the row's claim stays the verified span (the 🎯 page already shows her sentence). Run-5 dB2 t2 ⇒ «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه». **Rejected:** widening the stored claim itself — over runs 1–5 the same rule touches 26 other claims, 25 of which only gain hedge words («فکر می‌کنم», «پیش‌بینی می‌کنم»), which no page check tells from a subject; shown to her they are her own words, stored they would change the claim. The 3 real samples of dB2 t2 all give the full span (the model's run-4 shape) — the writing row names «رایتینگ» in all 3 |

## Per-sample results (`ml2b10_tools/samples.js` ⇒ `ml2b10_samples.json`; each probe_b10 sample replayed in the RECORDED run-5 context, only its own turn replaced, b10 flags)
| sample | model shape | result |
|---|---|---|
| probe_b10 s31 t12 s1 / s2 / s3 | `fcast_verdict [t6#fc1 hit «شد» approx «حدودِ»]`, no answer item | **PASS ×3** — the n=100 row hit, q_which_1 closed (its forecast settled), a1 open 70, no card / line |
| recorded run-5 s31 t12 | verdict t6#fc1 hit «شد» + answer q_which_1 yes «شد» (the defect shape) | **PASS** — A13D settles, the card closes |
| probe_b10 s31 t10 s1 / s2 / s3 | `uncertain [fcast_verdict «$4\cdot3^{32}=…\approx7.4\times10^{15}$» hit|miss]` | **PASS ×3** — ONE card carrying t6#fc1; the recorded t12 then settles it |
| probe_b10 dB2 t2 s1 / s2 / s3 | two fcast; the writing span «رایتینگم فکر می‌کنم حدودِ ۶٫۵ بشه» | **PASS ×3** — the writing row names «رایتینگ», ends «نشد» |
| the 32 probe_b8 / probe_b9 samples with the b10 flags | (b8's / b9's) | **32 PASS** |

**probe_b10: 9 samples, 9 calls, 9 PASS. All samples with the b10 flags: 41 / 41 PASS.** Honest note: none of the 3 new t12 samples gave the
recorded defect shape (verdict + answer) — they gave the run-4 shape; the recorded run-5 output is the one sample of the defect shape, and both
shapes now end the same (row hit, card closed).

## Replay table (`ml2b10_tools/table.js` ⇒ `ml2b10_table.json`; run 5 against the sealed `ml2fc-label5` 2e598e84 labels with ruling_run5: s31 t13 ruled, tD2 m1 miss .8 = calib_alt; runs 1–4 as ml2b9_handback)
**b9** = the run-5 page (b9's 30 rule flags) on the recorded outputs; **b10** = b9 + A13D, FCHELDV, FCSUBJ; **b10p** = b10 with the probes
(probe_b10, then probe_b9, probe_b8, probe_b7, probe_b6, probe_b5). Cell = FC page questions; ✗q not-allowed; ✗miss required missing; ? unlabelled.

| run | b9 | b10 | b10p | b9 cal r/o/W | b10 cal | b10p cal |
|---|---|---|---|---|---|---|
| 5 total (BASE 13) | 10 (✗q 0, ✗miss 0, ruled 1) | **10 (✗q 0, ✗miss 0, ruled 1)** | 10 (✗q 0, ✗miss 0, ruled 1) | 29/2/0 a1 +2 | **30/1/0 a1 +2** | 30/1/0 a1 +2 |
| 5 s31 | 2 r13 | 2 r13 | 2 r13 | 0/2/0+1 | **1/1/0+1** (a2 hit .75 booked; a1 open = the t14 GAP) | 1/1/0+1 |
| 4 total | 11 (✗q 0, ✗miss 0, ruled 1) | 11 (same) | 10 (✗q 0, ✗miss 0, ruled 1) | 30/2/0+2 | 30/2/0+2 | 30/1/0 a1 +2 |
| 3 total | 9 (✗q 1, ✗miss 1) | 9 (same) | 10 (✗q 1, ✗miss 0) | 31/1/0+1 | 31/1/0+1 | 31/1/0+2 |
| 2 total | 11 (✗q 1) | 11 (same) | 9 (✗q 0, ✗miss 0) | 30/2/0+2 | 30/2/0+2 | 32/0/0+2 |
| 1 total | 9 (✗miss 2, ? 2) | 9 (same) | 10 (✗q 0, ✗miss 0, ? 1) | 25/7/0 | 25/7/0 | 31/1/0 |

- **0 wrong verdicts** in every column of all five runs. **Run 5 b10: the one defect turn (s31 t12) fixed; 0 not-allowed, 0 required missing.**
- Run 5 s31 a1 stays open: at t13 the FCBIND which-card now lists the two open rows (the 65 % row and a1 — a2 is no longer a candidate), and her
  recorded t14 names only the 65 % row (the GAP of run5.md). Run 3 ✗q 1 is the same s31 t13 which-card ruled not a defect in run 4 (as before).
- **Changes b9 ⇒ b10** on the recorded outputs (`ml2b10_changes.json`, `ml2b10_tools/changes.js`, all five runs): 92 entries — 56 notes only (the
  A13D «the card is about …» and FCSUBJ «shown as …» skip notes: nothing booked, asked or shown changes), 22 rows gaining `subj`, 10 parked
  cards withdrawn because the forecast they carry is settled (nothing she sees changes), and **4 behaviour entries, all explained**: run-5 s31 t12
  (the fix), its rows (a2 hit) and cards (q_which_1 withdrawn; q_which_2 ends parked, not done — a replay approximation: the t13 card now has two
  options, so its recorded text no longer matches and her recorded t14 answer is not bound), and run-1 dB2 t4 (the FCHELDV `part` line). **0 unexplained.**

## Flags
- New: `ML2_A13D`, `ML2_FCHELDV`, `ML2_FCSUBJ` (each OFF by default, each alone; no prompt line, no context key).
- **Run-6 set:** run 5's 33 (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC` + the 29 b5..b9 rule flags) + `ML2_A13D, ML2_FCHELDV, ML2_FCSUBJ` = **36**.
- Nothing removed; with the flags off every path is b9's (all b1..b9 tests unchanged; full replay below).

## Real tokens (gemini-3.5-flash through the proxy, dummy header `proxy-injects-the-key`, NODE_USE_ENV_PROXY=1; the key was never read, printed or stored)
- 9 samples, **9 calls**, all HTTP 200, every output validates (`ml2b10_tools/validate.js`: run 1–5 kit records + probe_b8 + probe_b9 + probe_b10 = 651 / 0 bad).
- **Total 66 287** = prompt 34 350 + output 5 847 + thoughts 26 090 (cached 20 032).

## Gates
- `tests/test_ml2_*.js`: node — **b10 57** (with the probe_b10 samples), b9 49, b8 39, b7, b6, b5, b4, b3, b2, b1, store, verify, ask, score,
  eval_schema, extract, real_arm: NO ERRORS; page — **b10_page 10**, b9_page, b8_page, b7_page, b6_page, fcswitch 19, coachctx 48 (with
  `LLA_BASE_FILE` = the 186cd0ec build: every flag-off prompt byte-equal to the base), shadow 76, replay 88 — all NO ERRORS (page tests on the
  build before the docs commit; the html is byte-equal after it, sha1 842cf157…).
- Red-first: `test_ml2_b10.js` with `LLA_SRC` = the 186cd0ec sources: **18 failed / 25 passed** (the passes are the flag-off sides, the
  look-alikes that must not change, and the prompt / runs checks); `test_ml2_b10_page.js` on the 186cd0ec build: **6 failed / 4 passed**.
- Found and fixed on the way: my FCSUBJ comment in a49 held Persian quotes — `test_ml2_store` «purity» went red; the comment is English now
  (store NO ERRORS).
- `tests/ml2_rec.js check`: 34 runs / 663 records / **0 bad**. `ml2b10_tools/validate.js`: run 1–5 records + probe_b8 + probe_b9 + probe_b10
  outputs: 651 / **0 bad**.
- `build.py` + `--check`: in sync. Docs gate (`pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`):
  **14 passed** — run with `--noconftest` (this container has no fastapi; the repo conftest imports the app; I installed pytest-asyncio only).
- `tests/tour1_r31_fullreplay.js`, flags off, base 186cd0ec (built in this worktree before any change, ownership.json included; pin
  `S/b10/basepin`, sha1 9cc9dd62… = the ml2-b9 pin) vs the ml2-b10 build (pin `S/b10/pin`, sha1 842cf157…). All **112 runs, 8 281 turns**,
  NONREPRO excluded (`ml2b10_tools/fullreplay.sh`, reports in `ml2b10_fullreplay/`): **11 changed turns in 3 runs, all order flips, 0 real**
  (`ml2b10_tools/det.sh`, `ml2b10_fullreplay/det/`): C_s29 t105 and C_pC3 t39 (sample-card order) flip between two dumps of the SAME build
  (B1 vs B2: C_s29; N1 vs N2: C_pC3); B_s19 (9 turns) is the order of three 🎯 records one form action writes, sorted by `updated` — in the
  base dumps the three ids share one millisecond (a tie ⇒ insertion order), in the parallel new dumps the first record is 1 ms earlier ⇒
  sorted last; the new build dumped ALONE gives the base order: **B1 vs N3 0 changed** (another session's full replay was running on this
  machine meanwhile). ⇒ with the flags off the page is unchanged.
- Not run here (repo gate, the merge's job): `python -m pytest tests/ -q` and `cd frontend && npm run build`.

## Known limits / open (honest)
- **`EV49.cardFc` is a number / word check, not a reading.** With ONE open numeric forecast whose number her words do not repeat, a card is
  attributed to it even if her number is about something else (test «card»: «۴ تا» ⇒ the n=100 row when a1 is out). A13D therefore settles only
  when the model's own verdict names the same forecast — two independent agreements; a card with no forecast told apart keeps the b9 path.
- **«Nothing changed since the card» reads only her last two messages** (`context.prev`): a card shown three or more messages back is never
  settled by A13D (held as before, now with the ⏳ line).
- **FCSUBJ widens what she reads, not the claim**: matching rules (FCMISS, cardFc) still read the verified span; on run-5 dB2 the «رایتینگ ۶»
  card therefore carries no forecast (A13D does not apply there; its t9 path is b9's). The shown clause may include her hedge words.
- **FCHELDV covers two holds** (A13, FCSURE's multi-part before-due hold). Other holds of a verdict already ask a card or have their own line
  (FCSURE asked, A11, FCBIND, FCEV3); an uncertain verdict (FCHOLD, FCASK) is not «stated in plain words».
