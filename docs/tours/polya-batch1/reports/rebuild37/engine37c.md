# engine37c — FILTER37 stage 2a defects F37-2, F37-3 (ruling_filter37s2a)

Branch `rb37-engine37c` from 680c96a2 (engine37b). Flag `Q31.RB37_ENGINE37_OLD`. Worktree `S/wt_engine37`.

## What changed (a50 `E37.verifyItems`, one line of a38 `blkF35`)
- **F37-2 (E9 b):** the operands of a page-rewritten step are those of its WRITTEN relation only (the engine's rel, or her «a op b = X»), never every number of the text; a stale step's value is its written result only (after «=، میشه، ≈», or the single number of a text that states a value, «آره، همون ۳۰ درسته»); a step with no result gives none. When (b) fires, the line says the true reason: «عددِ «X» در حسابش نتیجهٔ گامِ N است که خودش کهنه شد؛ اول آن گام را دوباره حساب کن، بعد این را» (`E37.opLine`, called from a38 `blkF35`).
- **F37-3 (E9 d):** a proposed number whose written relation is known, of plain numbers, and none of whose operands is the corrected value or a dependant of this correction leaves the list. Operands with a unit or magnitude are left to the engine (C_pwC1 «۲۰۰۰۰ متر مربع × ۰٫۰۰۵ متر»: corrected in ha / mm). A number only asked about stays asked.

## ▶ RESUME
- Code c8f7c5bf. Running (06:50 UTC): `S/rb37e/i/run.sh` (suite head + whole-tour dump), pass-B 3 lanes (`S/rb37e/i/pb`), suite on base (= engine37b 90ecbbfc page `S/rb37e/g/head.html`, `S/rb37e/i/suite_base.log`).
- Next: diff `S/rb37e/i/NEW112` vs `S/rb37e/g/NEW112` (90ecbbfc dump), attribute, qcount, docs, hand-back.
