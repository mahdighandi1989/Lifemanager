# FIX30 «prior» — condensed hand-back (head 1bf953d1, merged in merge30)
- D30-1 (S2): `a45` `redo30` — a step's redo must contain its new result, or its new input plus another operand; other people's words never fix her step (`own30`, C125).
- A30-22 / D30-2: `applyFix` stores only the calculation span (`calcSpan30`); full message in `fixed.full`.
- A30-21 / B30·D14: `pagePrior30` builds the ledger from her message when the page asked for prior work and the model sent none — only at a new problem's opening, ≥ 2 steps, never from «مثلاً …».
- C30-11 (prior side): `otherProb30` — a message opening another problem never merges into the live ledger.
- C27-3: `a27` `selfVerdict30` — her own verdict on a result she worked out in the same message is not a guess.
- Tests: `test_tour1_r30_prior.js` (17 red on BASE30, green after). Four self-regressions caught by the suite and fixed by narrowing. Tail A30-21 (ledger half), A30-22, C27-3 closed.
- Not done: the second problem's record split (story/F11); s28 replay timing; page-built ledger limits are deliberate.
