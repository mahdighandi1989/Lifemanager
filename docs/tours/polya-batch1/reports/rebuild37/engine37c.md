# engine37c — FILTER37 stage 2a defects F37-2, F37-3 (ruling_filter37s2a)

Branch `rb37-engine37c` from 680c96a2 (engine37b). Flag `Q31.RB37_ENGINE37_OLD`. Worktree `S/wt_engine37`.

## What changed (a50 `E37.verifyItems`, one line of a38 `blkF35`)
- **F37-2 (E9 b):** the operands of a page-rewritten step are those of its WRITTEN relation only (the engine's rel, or her «a op b = X»), never every number of the text; a stale step's value is its written result only (after «=، میشه، ≈», or the single number of a text that states a value, «آره، همون ۳۰ درسته»); a step with no result gives none. When (b) fires, the line says the true reason: «عددِ «X» در حسابش نتیجهٔ گامِ N است که خودش کهنه شد؛ اول آن گام را دوباره حساب کن، بعد این را» (`E37.opLine`, called from a38 `blkF35`).
- **F37-3 (E9 d):** a proposed number whose written relation is known, of plain numbers, and none of whose operands is the corrected value or a dependant of this correction leaves the list. Operands with a unit or magnitude are left to the engine (C_pwC1 «۲۰۰۰۰ متر مربع × ۰٫۰۰۵ متر»: corrected in ha / mm). A number only asked about stays asked.

## ▶ RESUME
- c8f7c5bf had a slip: a `//` comment in E9(d) swallowed the rest of the recompute line ⇒ verifyItems threw (C s23 p17 «۳» asked). Fixed in c9f10dae; the suite now checks `E37.lastErr` is empty.
- Running (FINAL on c9f10dae, from about 09:40 UTC): `S/rb37e/j/run.sh` (suite head + whole-tour dump), pass-B 3 lanes (`S/rb37e/j/pb`). Base suite = engine37b page (`S/rb37e/i/suite_base.log`: F37-2 ×2, F37-3, C36-10 p25 red).
- Next: diff `S/rb37e/j/NEW112` vs `S/rb37e/g/NEW112` (90ecbbfc dump), attribute, qcount, docs, hand-back.
