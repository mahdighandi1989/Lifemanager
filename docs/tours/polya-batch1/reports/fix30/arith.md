# FIX30 «arith» — condensed hand-back (head 7a67d557, merged in merge30)
- S1 C30-7 fixed: `a46_arith.js` `focusStmt30` reads only the statement of the problem this turn is about (skips the statement's own arithmetic and «هر X N» rates).
- F2: `remains30` replaces `remains29` (quarantined behind `ST.arithRem29On`): compound amounts in both scales, one-reading-only judging, «N تا X ِ M» product, C189 «نصفش», C191 never picks, C192, skips forecasts/clock times. `claimU30` (U26), `normM` («یک میلیون»), `ST.arithClauses` split.
- 📜: `a45` `ST.ownCalc28` keeps a judged remainder clause and digit-less «هیچی نمی‌مونه» (3 lines marked «دورِ ۳۰ (arith)» — story keeps them).
- Corpus F2 79/79 under the test encoding (76 fully; F2-034 partial — C27-22 guard needs a ruling; F2-042/051 parts belong to correction; F2-076–078 🎯 parts to forecast). Tail A30-2, A30-9 (arith half), U26 closed. Page suite 196/196.
- C136: 1,080 numeric turns base vs new, 32 differ, all intended; three false triggers caught and fixed before commit.
- Side effects left (benign): older messages summarised when the arithmetic block grows; correction item index shifts; 🧠 view buttons.
