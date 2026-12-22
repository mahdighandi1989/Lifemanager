# Round 32 fixer «dates32» — dates, plans, deadlines, 🎯 forecasts (§10.2)

## ▶ RESUME
- Base 9afe1d36 (work branch claude/life-program-flow-diagram-q37jvr); this fixer's worktree branch, not pushed, main untouched.
- Done and committed: 67479ad5 (r32 fixtures for A_s01, A_s05, A_aA4, B_s20, C_s22, C_aC3, C_pwC2, D_s38, D_tD2, D_tD4 + `tests/r32_pack.js` + `tour1_r31_fullreplay.js` loads `r32_tour/<name>`),
  3f90d054 (src fixes + `test_tour1_r32_dates.js`, `test_tour1_r32_fcast.js`).
- Also committed: 6856743a (coach_state.past), 2e4628e4 (C29-6 kept: a day clause naming the act still answers its row), c0bc7980 (REMOVAL_CANDIDATES note), 1d5368ff (WORKLOG 194 / PROGRESS 191 / HANDBOOK §12 129 / AUDIT_LOG; docs gate 14 passed).
- Also committed: 6856743a (coach_state.past), 2e4628e4 (C29-6 kept), c0bc7980 (REMOVAL_CANDIDATES), 1d5368ff (WORKLOG 194 / PROGRESS 191 / HANDBOOK §12 129 / AUDIT_LOG), the resume cards, and the commit carrying this report (numbers).
- **DONE (resumed 2026-12-22 after the owner's stop).** Nothing needed lives in scratch. Next: coordinator merges into the work branch; verdict = round-33 live tour.

## Per id
| Id | Status | Proof |
|---|---|---|
| C32-13 (C s22 p25) | FIXED — a bare day no longer books a non-newest row; asked once | `test_tour1_r32_dates` C_s22 (+ C31-47, C133, C29-6 look-alikes) |
| C32-18 (C aC3 p38) | FIXED — one day never books several open rows | C_aC3 replay |
| C32-19 (C aC3 p42–43) | FIXED — model's new plan beats the «افتاد» word link | C_aC3 replay + synth (none/same keep the ask) |
| A32-17 (A s01 p56) | FIXED — fell31 move ask not re-read as an edited plan | A_s01 replay (+ A31-6 look-alike) |
| D31-16 / R32-D-1 (D s38) | FIXED — enclitic past act, no model plan ⇒ no ask, no gone row | D_s38 replay + synth |
| A31-7, A31-9, C31-39, C31-40, D31-36, A30-14 (s05, aA4), D31-20 tD4, B31·D32 (F1/F3/F4/F9/F14/F18) | FIXED in synthetic proof — new `coach_state.fcast [{text,p}]`, page verifies | `test_tour1_r32_fcast` (live tour decides) |
| C31-41, D31-28, D31-27 (tD2 p37), tD4 p44 (F6/F10/F16/F17) | FIXED in synthetic proof — open 🎯 ids offered to existing `fcast_verdict` | `test_tour1_r32_fcast` |
| A31-5 label, A31-16, C31-27, D31-35 (D11b) | FIXED in synthetic proof — new `coach_state.past [{text,when}]` | `test_tour1_r32_dates` synth |
| D7 (C212/F6-031) | NOT FIXED — remedy: closed ask «روزِ ⟨X⟩ بماند یا برداریم؟» | — |
| D9 (C213/F6-063/F6-042) | NOT FIXED — remedy: «کدام روز؟» only for model-reported `plan.when:"next-session"` | — |
| D6 (D31-22) | unchanged — model `plan_done` already decides | — |
| B31·D6 label (T5) | belongs to the stage family | — |
Quarantine flags: none added, none retired.

## Numbers (before 9afe1d36 ⇒ after 2e4628e4)
- `test_tour1_r32_dates.js`: base 12 named checks red, look-alikes green ⇒ all green. `test_tour1_r32_fcast.js`: base red ⇒ green.
- 25 dates/forecast-family tests (r27–r31 dates + forecast incl. banks/replays, `r17_coach`, `r31_f8_pilot`, `r31_bind_oracle` 373/373): green. Docs gate 14 passed.
- Closed questions to her (C_s22, C_aC3, A_s01, D_s38): 54 ⇒ 53 (C_s22 +1 needed; A_s01 −1, D_s38 −1 noise). Same four r31 runs: 54 ⇒ 53.
- Whole-tour replay (NEW `--jobs 1`; BASE `f8/DUMP_MERGED`; NONREPRO excluded): 112 runs / 8281 turns ⇒ 143 turns in 9 runs changed, 199 excluded; all 9 re-dumped on base 9afe1d36.

| Run | Turns | Class | Why |
|---|---|---|---|
| A_s01 | 40 | intended | A32-17; rest = message window / sys count |
| C_aC3 | 28 | intended | C32-18: «فردا بانک» books neither bank row |
| C_s22 | 9 | intended | C32-13: no unconfirmed deadline; one «درست است؟» |
| D_s38 | 46 | intended | D31-16/R32-D-1 |
| B_s19 | 9 | environment | 🎯 list order in a runner probe; base re-dump = NEW, ≠ pilot dump |
| C_pC2 | 2 | environment | card order; base re-dump = NEW |
| D_s31 | 4 | environment | 🎯 order; two base dumps differ too |
| A_s05 | 4 | environment | 🎯 order (same characters permuted); two NEW dumps differ |
| C_pC3 | 1 | environment | card order; second NEW dump = base |

Unexplained: 0. C_tC1t (only in the stopped dump) was the page file name printed by a runner probe; with the file named `learning-architecture.html` it no longer changes.
- Known side effect (not a replay change): in the r32 C_aC3 probe «ماهِ پیش رفتم بانک» now closes the unbooked «شنبه می‌رم بانک» row via the old page close path (`doneFromHer28`) — HANDBOOK §12 row 129 (د).
