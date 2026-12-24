# ML2B3 — third ML2 builder (worker brief)

Coordinator decision 2026-12-24 ~11:30Z from reports/fix35/ml2b2_handback.md (read it, ml2b2_harmful.json, design §4.1/§6.1).
Branch `ml2-b3` from `ml2-b2` 84723b73; worktree /tmp/claude-0/s/967059300564/scratchpad/wt_ml2b3. Push only it. All behind APP.Q31 flags, OFF by default.

Rulings on ml2-b2's questions (binding):
- Q2 reading CONFIRMED: only the old value stays without a unit; her new datum keeps her unit.
- Q1 value answer read as yes/skip (book04, fcd07): the verifier refuses a yes/skip on a page question that asked for a VALUE when her
  message carries a value; the value is bound instead if the question's own type allows it, else held. Red-first + look-alikes.
- Q2' ans take-back without rests (r29_079): the PAGE derives the reopen from the store (her final answer retracted ⇒ solved state
  reopens); the model's rests stay optional. Red-first.
- Q3 retract with neither target id nor value: hold as uncertain (ask queue decides; no extra question when the coach already asks).
- Q4 «X در ساعت» (and «در روز/در ماه/در ثانیه»): accepted as a compound unit with the same exact ratio as «بر» — it is Persian grammar,
  not a convention. Red-first with look-alikes where «در ساعتِ ۵»/«در ساعتی که» is NOT a unit.
- Q5 new x6 items (steps, stuck, …) are held while the message's problem is uncertain.
- Q7 YES: run the real model on the re-recorded x6 r34 contexts too (and keep the b1-context comparison).
- Q6 disputed labels: an independent reviewer rules them in parallel (reports/fix35/ml2_disputed_rulings.md). Do NOT relabel yourself;
  when that file exists, report scores on BOTH the current labels and the ruled labels, side by side.
Then re-read every remaining harmful item; real token numbers only (gemini-3.5-flash via proxy; scripts send `proxy-injects-the-key`;
never read/echo/write the key).
Gates: all tests/test_ml2_*.js NO ERRORS, ml2_rec check 0 bad, build.py + --check, docs gate 14. Docs ML2 line: WORKLOG 216, PROGRESS 213,
HANDBOOK §12 151 (+ in order), AUDIT_LOG, experiences merge. Resume card reports/fix35/ml2b3.md pushed after every step.
Commits `type(scope): summary`, no trailers. Never force-push. No owner e-mail. Check df before big runs (merge35 dumps share the disk).
