# ML2FC_RUN — run the FC live mini-tour (worker brief)

Coordinator decision 2026-12-25 12:25Z. The design passed its independent review: `ml2fc-design` @ 4a888432, reviews 1–3 in reports/ml2fc/.

- **Spec:** runners/ML2FC_TOUR.md (§1 set-up, §4 pass bar, §5 known limits).
- **Scenarios:** kit/ml2fc/SCENARIOS.md on ml2fc-design.
- **S** = /tmp/claude-0/s/967059300564/scratchpad.

## Page
- **Build:** the FC builder's head `ml2-b4` 496e5d7c. This is the tree the readiness runs (ml2r3) used, so the switch is judged on the code that was judged READY.
- **Worktree:** S/wt_ml2fc_run (`git worktree add … origin/ml2-b4`), then `build.py` there.
- **NEW:** `APP.Q31.ML2_FC` + `ML2_A11` + `ML2_A13` + `ML2_FCKEEP` on; the old forecast deciders off through their `OLD_FC*` flags; the forecast part of STATE_X out of the coach prompt (exactly as ML2FC_TOUR §0).
- **BASE:** the same build with all of those flags off, replayed on the SAME recorded coach turns.
- **Integration with the round-36 code** is a separate later step; it has its own replay check. Note any FC-family conflict you see, but do not merge.

## Running
- The runner plays her script from SCENARIOS.md and the coach as usual. Use the round-35 runner tools as the model: kit/round35/*/tools.
- **Real extractor:** gemini-3.5-flash with the production prompt, through the proxy.
  - Scripts send the dummy header value `proxy-injects-the-key`.
  - Nobody reads, prints or stores the key.
  - Record `ml2rec` per turn.
- **Multi-day returns:** the page's own clock, relative days only. Obey each scenario's §0.1 clock constraints.

## Labelling and judging
- Each turn is labelled **code-blind** BEFORE the model's `out` is opened, by a separate labeller who reads only the scenario and the transcript.
  - Labels follow the PRIMARY ruled contract of design §4.1 (A11, A13).
  - §5 known limits are not counted against FC.
- Judge every scenario by the TWO need maps (roadmap §9). Any unmet need fails it, even if no written criterion names it.
- The live-tour watch items from round 35 must be checked and reported:
  - tD2 t16 / R35-FCSPAN: a non-exact span silently dropped while the coach says it is booked.
  - nB1 t16 / f28_160: the model omits a forecast.
- Count the page's closed questions on NEW and on BASE.
- Report real token numbers only.

## Pass bar
ML2FC_TOUR §4 exactly:
- 0 FC defects;
- no rise in closed questions;
- `ml2rec` 0 bad;
- 0 unexplained replay entries.

## Output
- Files go in branch `ml2fc-run` (push only that branch): `reports/ml2fc/run.md` (per scenario: PASS/FAIL, defects with turn, both need maps, question counts, tokens) and `kit/ml2fc/` (tools, transcripts).
- RESUME card: reports/ml2fc/run_card.md, refreshed and pushed after every scenario.

## Rules
- Commits `type(scope): summary`, no trailers, no model ids. Never force-push.
- No owner e-mail and no secrets in files.
- Keep ≥ 3 GB disk free.
- At most 2 heavy jobs at once; merge36 shares the machine.
- Kill only your own PIDs.
