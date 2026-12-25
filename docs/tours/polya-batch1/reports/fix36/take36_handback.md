# Round 36 fixer «take36» — hand-back

**Head:** see the last commit of branch `fix36-take36` (code head 44b58042, test case ab1a9fc0; this file and the report are the commits after it). Base aaf3d561 (code = 682d62c7 merge35). Worktree `S/wt_take36`. Report with the per-id proof, replay classes and question counts: `docs/tours/polya-batch1/reports/fix36/take36.md`.

## Root (§10.2)
Before saying «چیزی ثبت نشده بود», asking a closed question or reopening a judgement, the page did not look at provenance it had itself recorded. Now it looks up every record built from the cited message (🎯 verdict whose evidence is her quote; «solved»/check verdict recorded right after her answer in that session; the corrections' journal row of the targeted message; the origin of proposals; the model's `rests` for a refuted guess) and either applies what the model reported or says the plain truth. No word pattern decides; no question added.
A35-4 is not a code regression: the round-35 fixture replayed on the round-34 build gives the same «nothing recorded» — the input changed (model quote; the earlier turn made a 🎯 verdict, not a chat capture).

## Per id
| Id | Result | Proof |
|---|---|---|
| A35-4 s05 p30 (regression) | FIXED | r36 `A_s05`: correction named beside the 🎯 verdict's evidence, verdict kept (rests []), `TK36_FCEV` two-sided |
| A35-4 s08 p15 (regression) | FIXED | r36 `A_s08`: «solved» + verdict set aside per rests; p16 take-back restores both, `TK36_ANS` two-sided |
| A35-2 s02 p23–24 (regression) | FIXED | r36 `A_s02`: plain «… پیش‌تر هم ثبت نشده بود؛ … همان‌طور که بود ماند», «آره» books the day; `TK36_TBNO` two-sided. M35_TBASK path: journal-confirmed take-back of a correction that changed nothing fell to `cf31` |
| A35-6 tA1 p14 | OPEN — ruling request 1 | model sent no report; the page's take-back reader would have to read her words past an open ask |
| R34-D-8 arD1 (arms k/p) | FIXED | r36 `D_arD1`: «سی‌روزه» = 30 takes the 28-day correction back exactly, stale mark withdrawn, 🧭 clear; `TK36_NUMW`, `TK36_RT` two-sided |
| C35-10 pwC1 p30 | FIXED | r36 `C_pwC1`: quote of the current message's own correction clause refused, no made-up recomputations; look-alike p10 lands; `TK36_CUR` two-sided |
| A35-7 + B35·D1, arm (o), R35-ACC | FIXED | r36 `A_s01` (one correction ⇒ one list, the named values accepted, 30 ⇒ 29 stays stale), `B_nB2` (compound amount is one number); `TK36_ACC` two-sided; answer to a page «کدام؟» read by the options' values; «هر دو» only for two |
| R34-D-5 s36 | FIXED | r36 `D_s36`: no «confirmed» from her question «… جوابه؟» or from the ✏️-edited message; guess takes only its own words; `TK36_GQ`+`TK36_GSPAN` two-sided |
| C25-8 s23 p5, W2 (TK35_GUESS) | FIXED | r36 `C_s23`: refutation stays when rests do not name the guess, and is named («… سرِ جایش ماند»); `TK36_GUESS` two-sided; r35_take look-alike (35 ⇒ 30 used by the guess's own computation) still re-judged |
| W2 recomputation of the refuted «۱٫۷۵» | NOT-MINE (stale) | proposal list of the staleness engine |
| A35-5 s08 p16 | FIXED | r36 `A_s08` 189: her true «۹ + ۵ = ۱۴» not marked stale after the take-back; `TK36_TBK` two-sided |
| A31-39, R34-D-19, R35-D-30 | NOT ATTEMPTED (stale family) | proposal values / amount rewrite («۵ میلیونه» ⇒ «۵،» comes from the amount rewrite, not from the magnitude regex) |
| Round-35 FIXED ids | kept | r35_take green (A34-35, A34-34, A33-8, R34-D-11/14, B34·D4, C25-8 form 2); replay shows no change outside the target turns |

## Flags (APP.Q31, off by default; REMOVAL_CANDIDATES «Take-back family, round 36»)
`TK36_TBNO`, `TK36_FCEV`, `TK36_ANS`, `TK36_ACC`, `TK36_GUESS`, `TK36_GQ`, `TK36_GSPAN`, `TK36_CUR`, `TK36_NUMW`, `TK36_TBK`, `TK36_RT`.

## Numbers
- `test_tour1_r36_take36.js`: base build — every id check red; head — NO ERRORS (see «Gates» for the final full run).
- Docs: WORKLOG 206, PROGRESS 203, HANDBOOK §12 row 141 (the numbers FIX36 gave); docs gate 14 passed; `build.py --check` in sync.
- Gates on 1b671b6e: r36_take36 (25 blocks), r35_take, r35_stale35 (12 replays), r35_bind35, bind_oracle 373/373, r33_take, r33_stale (16 replays), r33_fcast, r33_bigint, r34_disp (22 blocks), r32_corr (17 runs), r32_ask, r17_coach, r31_f8_pilot — all green.
- Banks on 44b58042: correction r22–r30 (+ banks, + acd), arith r25–r31, prior r25–r31, r31_propagate, r31_answer, bind_oracle — green, except **r28_prior #221/#234, which fail identically on the base build (pre-existing)**. r26 acd C26-37 is now two-sided on `TK36_GUESS` (the FIX36 ruling: a method-refuted guess stays refuted under a datum ✏️).
- Re-run on 44b58042 after its guess-evidence change: r36 `C_s23`/`D_s36`, r35_take `C_s23`, r25_correction, r33_take, r33_stale (16 replays), r35_stale35 (12 replays) — all green.
- Replay of the 10 round-35 runs (1740 turns; base with `docs/supervisor/ownership.json`, head 668da1bf; the 1b671b6e delta is covered by r35_take/r36): intended / side effect / environment, **0 unexplained** (table in the report).
- Closed questions to her over the 10 replays: **58 ⇒ 53**, none added.

## Not run
- The whole-tour replay of the round-31 runs; host e2e; `python -m pytest tests/ -q` and `npm run build` for the whole repo (coordinator gate at merge).
- No live model run.

## Open ruling requests
1. **A35-6:** should the coach contract carry the take-back of a «نه» that the page itself bound to its own ❓ (e.g. `sys_fit {sheet, fit:true, undo:true}`), so the page can restore it? Today the model sends nothing and the page's own reader (`TAKE_BACK` + `backNow`) stays shut while the ask is open — I did not widen a word reader.
2. **C35-10 consequence:** a refused current-message quote means her real correction (2.5 ⇒ 3 ha) waits for the coach to resend with the right quote. I chose refusal (the brief's «verify gap»); a one-time model re-ask is the coach's job (retNote carries the reason).
