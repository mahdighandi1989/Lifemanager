# ML2B7 hand-back — the root causes of the ML2FC run 3 (builder ml2-b7, 2026-12-25)

Brief: `runners/ML2B7.md` (claude/life-program-flow-diagram-q37jvr 6219c035). Branch: `ml2-b7`, cut from `ml2fc-run3` 436222f4. Every rule is
behind its own flag. Each flag is OFF by default. Each rule went red first, from the recorded run-3 turn (`kit/ml2fc/run3/<sid>/ml2rec`), and
is tested from both sides with look-alikes. The page only verifies and asks. Its checks read only punctuation, numerals, «…» quotes, `$`
formula marks, the unit table's percent and her own words. There is no word list. The live tour was NOT run. The sealed labels were copied
unchanged from `origin/ml2fc-label3` ea8d9aa3 into `kit/ml2fc/run3/labels/`.

## Per item
| # | root cause (run3.md) | status | evidence (red ⇒ green) |
|---|---|---|---|
| 1 | Her tolerance verdict reported `uncertain` ⇒ which-card (pwC2 t16) | **FIXED** — `ML2_FCTOL3` | An uncertain hit/miss verdict whose words carry her tolerance is settled as her ruling. Conditions: ONE open forecast with a number that her message names; t = the bare number of ONE numeral (relative when «درصد» follows it); o = a numeral of her OTHER verdict words; exactly one verdict over every reading. pwC2 t16: g2 hit (43 ≤ 10 % of 500), no card. Look-alikes refused: pwC2 t4 «۷۴٫۶ درصد شد» (0.746 is no tolerance); tD2 t10 «۴۳ میلیون شد» (one numeral; «میلیون» alone is no outcome — an early draft read it as 1 000 000, caught by the replay); «۵۴۳ شد، … ۵۰۰» (no tolerance); two forecasts named. An absolute «تا ۲۰ نفر فرق» ⇒ miss |
| 2 | A13 refuses a late answer that names the parked card's forecast (tD2 t16) | **FIXED** — `ML2_A13B` | A13 would hold the verdict. Under A13B it is booked and the card closes, when her words name the verdict's forecast (its number or a 4+-letter word of it) and share a number or word with the card's quote. tD2 t16: m4 miss, card «۴۳ میلیون» closed (gone from the context at t17; with the flag off it stays parked to the end). Look-alikes held: «نشد دیگه.» names nothing; words that name the forecast but share nothing with the card. Also: a direct verdict that repeats the number a live hit/miss card quotes closes that card. The probe at pwC2 t16 gives a plain verdict «… اون ۵۰۰: ۵۴۳ … شد»; q_which_1 «۵۴۳ شد.» closes |
| 3 | FCASK2 «same question» via any of her numbers (pwC2 t12) | **FIXED for the shape described; the recorded cause was a different one** — `ML2_FCASK3` + prompt line | **Finding:** on the recorded run-3 t12 the model gave NO item (`fcast_verdict []`, `uncertain []`), so FCMISS never ran and asksSame was never asked. Run 2's model gave uncertain «۵۴۳ شد.», which b6 already asks. `V50.asksSame3`: for a verdict, a number in the coach's question counts only when it is the row's number or her number nearest to it. A quote counts only when it is the named row's words, or her words whose numbers are such numbers. Red: with a wide span holding «۳ رخداد», asksSame says «same» and asksSame3 says «not same» ⇒ ONE card. Every recorded «coach asks» verdict skip in runs 1–3 stays a skip. An early draft read the quote of any open row; that silenced the run-2 s01 t11 card (the `runs` check caught it), so it was narrowed to the named row. The model side: an FCMISS2 prompt line. Real-model probe of t12 ⇒ uncertain «۵۴۳ شد.» ⇒ the required card is asked |
| 4 | FCMISS inside LaTeX, re-fires on a resent message, raw TeX in card quotes (s31 t10/t11) | **FIXED** — `ML2_FCMISS2` | `V50.clauses2` does not cut between two digits or inside `$…$`. The fragment «4\times10^{15}$» is gone, and the model's uncertain item now covers the clause. No card while a live card quotes the same words of hers (s31 t11; run-2 s31 rec 11 re-read). FCMISS's lost b6 check is restored under the flag: «a forecast with a number of its own» had slipped into a comment in a49. a41: the card's formula quote goes through `A.MATH.toPlain`, with no `$` and no TeX command. Page test: ONE card, no `\` or `$`; flag off shows the raw «7.4\times10^{15}» and a second card. dB2 t8 «رایتینگ ۶» stays in all three runs |
| 5 | One singular verdict bound to two open rows (s31 t13) | **FIXED as ruling_run3 asks** — `ML2_FCBIND` + prompt line | When one verdict span sits on several open forecasts and her words name no count of that many: the ONE row her span names is bound; if none or several, nothing is settled and ONE «دربارهٔ کدام پیش‌بینی است؟» card lists her forecasts' own words (never ids). «هر دو پیش‌بینیم شد» settles both. A span naming one row binds that row. Probe t13: the model itself gives uncertain with the two fc ids ⇒ the same card. Probe t14: she names the other forecast ⇒ fch1 hit, and her answer binds the card. **a1 stays open** in the replay, because her recorded steps never answer the card for a1. That card is on a turn the blind label allows 0. The labeller knew no 65 % row (ruling_run2 shape); ruling_run3 calls for exactly this card |
| 6 | Hedged «شد» before the due ⇒ which-card (dB2 t4) | **FIXED** — `ML2_FCHOLD` | An uncertain verdict asks nothing when the coach's reply quotes the words of a candidate forecast whose calendar due is today or later. dB2 t4: the coach quotes «هر دو» of e1 (due Fri, today Thu) ⇒ quiet hold. Look-alikes ask: the same words after the due; a reply with no quote of the row. Every required card in runs 1–3 still asks (table) |
| 7 | FCHELD completion keeps another forecast's clause (s20 t3) | **FIXED** — `ML2_FCHELD2` | `V50.cutOthers`. At hold time (t2) her sentence drops the clause that holds the other fcast item («دعوت به مصاحبه میشم» / «۷۰ درصد مطمئنم»). At completion (t3), a stored long sentence drops another open forecast's clause, keeping her confidence clause. s20 z3 = «تا آخرِ ماه ظرفیتِ آزمایشگاهِ استادِ اولم پر میشه» p60, due 2027-01-20. s31, tD2, oA1 holds unchanged |

## Replay table (`ml2b7_tools/table.js` ⇒ `ml2b7_table.json`; labels: run 3 `page_q` / `q_allowed`, run 2 `q_req` / `q`, run 1 `ask`)
- **b6**: the run-3 page's flag set, on the recorded outputs. Cards are counted as the Q51 queue pops them. The live page showed fewer lines in s31 (run3.md: 2).
- **b7**: b6 plus the seven b7 flags, on the recorded outputs.
- **b7p**: b7 with the real-model probes. `probe_b7` comes first, then `probe_b6`, then `probe_b5` (run 1).

Cell = FC page questions; ✗q = a question on a not-allowed turn; ✗miss = a required question missing; ? = an unlabelled run-1 turn.
Calibration = right / open / WRONG (+ rows outside the hand count, the ruling_run2 shape).

| run | sid | BASE | b6 | b7 | b7p | b6 cal | b7 cal | b7p cal |
|---|---|---|---|---|---|---|---|---|
| 3 | s01 | 1 | 0 | 0 | 0 | 2/0/0 | 2/0/0 | 2/0/0 |
| 3 | pwC2 | 1 | 1 ✗q16 ✗miss12 | 0 ✗miss12 | **1** (t12 required) | 2/1/0 | 3/0/0 | **3/0/0** |
| 3 | tD2 | 4 | 1 | 1 | 1 | 4/1/0+1 | 5/0/0+1 | **5/0/0+1** |
| 3 | oA1 | 2 | 0 | 0 | 0 | 4/0/0 | 4/0/0 | 4/0/0 |
| 3 | dB2 | 0 | 2 ✗q4 | 1 | **1** (t8 required) | 3/0/0 | 3/0/0 | 3/0/0 |
| 3 | s20 | 1 | 1 | 1 | 1 | 3/0/0 | 3/0/0 | 3/0/0 (claim fixed) |
| 3 | s31 | 1 | 4 ✗q11,12,13 | 2 ✗q13 | 2 ✗q13 (FCBIND card) | 2/0/0+1 | 1/1/0 | 1/1/0+1 |
| 3 | s28 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| 3 | s32 | 1 | 2 | 2 | 2 | 4/0/0 | 4/0/0 | 4/0/0 |
| 3 | oC1 | 1 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| 3 | dB3 | 1 | 2 | 2 | 2 | 3/0/0 | 3/0/0 | 3/0/0 |
| 3 | nB1 | 0 | 0 | 0 | 0 | 1/0/0 | 1/0/0 | 1/0/0 |
| **3** | **total** | **13** | 13 (✗q 5, ✗miss 1) | 9 (✗q 1, ✗miss 1) | **10 (✗q 1, ✗miss 0)** | 30/2/0+2 | 31/1/0+1 | **31/1/0+2** |
| **2** | **total** | **13** | 11 (✗q 1) | 11 (✗q 1) | **9 (✗q 0, ✗miss 0)** | 30/2/0+2 | 30/2/0+2 | **32/0/0+2** |
| **1** | **total** | **13** | 9 (✗miss 2, ? 2) | 9 (✗miss 2, ? 2) | **10 (✗q 0, ✗miss 0, ? 1)** | 25/7/0 | 25/7/0 | **31/1/0** |

- **0 wrong verdicts** in every column of all three runs.
- The run-2 and run-1 b7p totals equal b6's own b6p totals (ml2b6_handback): b7 changes nothing there.
- Per-scenario rises over BASE in run-3 b7p fall only on `page_q` turns: pwC2 t12; s32 t1 + t6; dB3 t5 + t8. One exception: s31 t13, discussed in item 5.
- Run-1 «?» is s01 t11 (the FCSURE card, unlabelled in run 1), the same as in b6p.
- The one open in run 3 is s31 a1 (item 5). The one open in run 1 is s01 f2 (b6 known).
- **Changed turns b6 ⇒ b7 on the recorded outputs** (`ml2b7_changes.json`, `ml2b7_tools/changes.js`): 10. All are root-cause turns:
  - run3 pwC2 t16 (FCTOL3)
  - tD2 t16 (A13B)
  - dB2 t4 (FCHOLD)
  - s20 t3 plus the s20 claims (FCHELD2)
  - s31 t10 (the FCMISS second ask is gone; same card), t11 (FCMISS2), t12 (the queue no longer pops a second card), t13 (FCBIND)
  - run2 s31 t11 (the re-read asks no second card)

  **0 unexplained.** `test_ml2_b7` «runs» pins the effect-level list.

## Flags (all OFF by default)
- New: `ML2_FCTOL3`, `ML2_A13B`, `ML2_FCASK3`, `ML2_FCMISS2`, `ML2_FCBIND`, `ML2_FCHOLD`, `ML2_FCHELD2`.
- Proposed switch set for run 4: run 3's 21 flags (`ML2, ML2_SHADOW, ML2_LIVE, ML2_FC, ML2_A11, ML2_A13, ML2_FCKEEP, ML2_FCDUE, ML2_FCSURE, ML2_FCCAL, ML2_FCASK, ML2_FCTOL, ML2_FCOMIT, ML2_FCEV, ML2_FCASK2, ML2_FCREAD2, ML2_FCHELD, ML2_FCTOL2, ML2_FCONE, ML2_FCMISS, ML2_FCDUE2`) plus the seven new ones.
- New prompt lines (`X48.GUIDE_B5`) come on with FCMISS2 and FCBIND.
- Nothing was removed. The only behaviour restored is the b6 FCMISS «number of its own» check, and only under FCMISS2; with the flags off, b6's own behaviour is kept.

## Real tokens (gemini-3.5-flash through the proxy, dummy header `proxy-injects-the-key`; the key was never read, printed or stored)
- 11 probed turns: 5 model-dependent (run3 pwC2 t12, t13, t16; s31 t13, t14) and 6 look-alikes for the new prompt lines (pwC2 t10, s31 t9, s01 t6, tD2 t9, s32 t5, dB3 t4).
- The look-alikes gave no false verdict: they are empty, or the same verdict / coach-asked hold as recorded.
- **13 calls**, all HTTP 200. Two first tries failed schema validation (a results value) and were retried once, as X48.call does. Every final output validates.
- **Total 90 317** = prompt 48 398 + output 6 797 + thoughts 35 122 (cached 6 186).

## Gates
- `tests/test_ml2_*.js`: every one NO ERRORS. Node tests: b7 51, b6, b5, b4, b3, b2, b1, store 6692 (its purity section caught a digit regex in a49 — moved to `V50.numerals`), verify, ask, score, eval_schema, extract, real_arm. Page tests: b7_page 5, b6_page, fcswitch, coachctx (flag-off prompts unchanged), shadow (purity included), replay — all NO ERRORS.
- Red-first:
  - `test_ml2_b7.js` with `LLA_SRC` = the 436222f4 sources: 17 failed / 18 passed. Every section is red; the passes are its flag-off checks.
  - `test_ml2_b7_page.js` on the 436222f4 build: 3 failed / 2 passed. The 2 passes are the flag-off checks.
- `tests/ml2_rec.js check`: 34 runs / 663 records / **0 bad**. `ml2b7_tools/validate.js`: the 121 + 122 + 123 kit records and the 11 probe outputs: 377 / **0 bad**.
- `build.py` + `--check`: in sync. Docs gate (`pytest -q tests/test_learning_architecture_handbook.py tests/test_supervisor_ownership.py`): 14 passed.
- `tests/tour1_r31_fullreplay.js`, flags off, base 436222f4 (built in its own worktree, docs/supervisor/ownership.json included) vs the final
  ml2-b7 build. All 112 runs, 8 281 turns, NONREPRO excluded (`ml2b7_tools/fullreplay.sh`, reports in `ml2b7_fullreplay/`).
  - 0 changed in 108 runs.
  - 14 changed turns in A_pwA1 (5), C_pC1 (1), D_s31 (3) and D_tD2 (5); all are order flips of same-time records.
  - Re-dumped alone (`ml2b7_tools/det.sh`): base vs base gives 6, ml2-b7 vs ml2-b7 gives 5, and the pair base B1 vs ml2-b7 N2 gives **0**
    (`ml2b7_fullreplay/det.md`).
  - ⇒ with the flags off the page is unchanged.
- Not run here (repo gate, the merge's job): `python -m pytest tests/ -q` and `cd frontend && npm run build`.

## Known limits / open (honest)
- **s31 a1 open after the which-card.** The page now asks, as ruling_run3 requires. In the replay her recorded t14 names only the other forecast, so a1 is never settled. In run 4 her answer to the card decides it. The coach reply recorded at t13 says «a1 came true» beside the page's «which?» — the coach writes before the page's line of the same turn.
- **The which-card is on a turn the blind label allows 0** (s31 t13). The labeller had no 65 % row. A scorer that follows the label literally counts it as a ✗q.
- **pwC2 t12 needs the model.** If the model again returns no item at all, no page rule can see «۵۴۳ شد» as an outcome of «حدودِ ۵۰۰» without a word list or a nearness threshold. One probe sample, with the FCMISS2 line, gave the item.
- **FCTOL3 books the verdict her tolerance gives.** If her verdict word contradicts her own tolerance («… یعنی شد، تا ۲۰ نفر فرق» with 543 vs 500), the page books the tolerance's verdict (miss). Her word is meaning the page cannot read. It is reversible on the 🎯 page («تغییرِ داوری»). The rule needs options [hit, miss], ONE named forecast, and t and o from two different numerals.
- **A13B and its card close link a card to a forecast through a shared number or word in the card's quote.** A card with no number is not closed by a verdict that has none either: s31 t12 «شد؛ … کافیه» leaves the parked t10 card parked. It is not counted in run 3, but it is a CLOSE_CARD gap.
- **The full replay compares a pinned copy of the FINAL ml2-b7 build** (`S/b7/pin/learning-architecture.html`, sha1 59d55cac…, built at the docs commit). A first attempt pinned an earlier build under another file name: the dump's path normaliser (PAGEFILE) does not map that name, so 1 turn (A_tA1 t63) differed only in the page URL. That attempt was stopped and the whole replay was re-run with the standard file name.
- One probe sample per turn; the coach replies are the recorded ones.
