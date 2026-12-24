# ml2b1 — RESUME card (first ML2 builder after the real-model arm)

Brief: `docs/tours/polya-batch1/runners/ML2B1.md` (on main's tour branch). Branch `ml2-b1` (from `ml2-gem` cc9a35da), worktree
`S/wt_ml2b1` (S = /tmp/claude-0/s/967059300564/scratchpad). Scratch: `S/b1/` (diagnostics, logs). Pushed after every step.
Everything behind APP.Q31 flags, OFF by default. Key: injected by the proxy for generativelanguage.googleapis.com; scripts send the dummy.

## Plan (order chosen so the long model run overlaps the code work)
- 6 prompt guidance (a48) + real-arm `--par` / `--rec` ⇒ launch the 986-case run in the background (out: recorded/gemini-3.5-flash.b1/)
- 1 G15 scale on a fix · 2 G10/G11 unit on a fix / replaces · 3 G14 «۲ و ۴ دهم» · 4 scorer span equivalence · 5 goal_update words
- 7 contract `prob` + provenance (design + red-first, flag-off) · 8 the 465 recorded r34 turns, scoring, harmful items read one by one
- gates, docs (WORKLOG 214, PROGRESS 211, HANDBOOK §12 149, AUDIT_LOG), hand-back

## Steps
1. IN PROGRESS — read brief + design §3/§4/§6/§8, rec35 hand-back gaps, WORKLOG 213, _score.json.

## Next step
Item 6 (a48 guidance) and the real-arm options, then launch the full run.
