# Handoff — Pólya tour round 31, fixer «arith», 2026-12-18

Page code: `apps/learning-architecture/src/app/a46_arith.js` only (a38 `runs25` lexer not touched). Contracts for the other round-31 fixers and
the coordinator's post-merge diff.

## Functions changed (a46)
- `remains30` — C215 distribution remainder through the new `dist215` (+ `SHARE31`, `DIST31`): «M رو بین N تا … (هر کدوم k)، r می‌مونه»
  ⇒ M − N × k (with a share) / M mod N (no share; r ≥ N ⇒ «؟ نسنجیده»); a count is never subtracted as an amount. Word numbers «دو … هشت تا»
  before the verb are read ONLY inside such a distribution (elsewhere unchanged, C136 C s28 p9).
  A31-11 (C180): an «از M» clause whose own sentence holds another number no longer takes a calc of another sentence as its base (`own31`);
  `sentA` no longer ends a sentence at the decimal point of «۲۱٫۹۶»; the «از ۶۰ میلیون» total keeps its scale (`ofA`); a bare decimal among
  «میلیون» amounts is a candidate with two readings (C244: thousand first, then the neighbour scale) and the ✗ names both values.
  A31-21: «هنوز N کم دارم» is a shortfall clause (C192 keeps only «همون N می‌مونه» out).
  C214: a running-sum check (`kind: "run"`) that ends in the clause's sentence is its base (`runE31`); with such a base the shortfall is read
  against the recorded statement only (not the previous result, not other numbers of the message); among statement totals the one she named
  «بودجه/موجودی/پس‌انداز» (`stmt29` … `bud31`) is the total of a «کم دارم».
- `trailOf` (C27-22 guard) — C214: «با <name>ِ X میشه Y» is a running sum when X is an amount with a scale word (not a percent), also right after
  «.» that ends her previous result; the run's own clause starts at «با» (`xa31` ⇒ check field `px31`, used by `ST.arithClauses`).
- `chains` — C216: both «/» readings (fraction, decimal) are named (`rd31`): disagreeing readings stay «؟ نسنجیده» with both values;
  every reading wrong ⇒ ✗ with both (only when the claimed value itself is a «/» notation). B31·D23 (C13/C16): a result that fits only through
  her own rounded number (`X.regW`) and not through the number as written, and not through her unrounded source of the same message (`SRC31`,
  parser substitution `reg.__sub31`), is a rounding ask `kind: "round"` with `ch13: [raw…]` (askT text names the rounded number).
- `run` — `gap31` (U26: «X رو <فعلِ اول‌شخص> (نام)، میشه Y» ⇒ X = Y; D31-30: «A همون B میشه و C هم D» ⇒ A = B, C = D) — for the chain reader
  only, same-length blanks (positions unchanged).
- `ofPrev29` — B30·D10/F2-029 (C189/C157): «نصفش (رو …)، میشه N»; antecedent in the sentence first, else a noun of the sentence next to one
  amount in the recorded focus statement (`stmtAnte31`); none ⇒ «؟ نسنجیده», never silent.
- `arithChk` — wrapper (SRC31 scope) and `verbs31`: «نسنجیده» labels and remainder `saidT` keep her own verb («شد»، «می‌شه»), A31-36.

## New export for the C208 arbiter (fixer «answer») — the arith rounding / reading asker
- `APP.STORY.arithAskPending(s)` ⇒ `[{ id: "ar:<seq>:<expr>=<said>", seq, kind: "round"|"reading"|"andmul"|"m2", expr, said, saidT, ch13?, obj: "line", t, rec }]`
  — open asks of HER lines (other people's lines and answered asks are not pending). The registry is still `s.coach.arithAsk` (filled by the a46
  prompt hook each turn).
- `APP.STORY.arithAskApply(s, recOrPending, "yes"|"no", msg, opt)` ⇒ `{ yes, no, lines, which }`: books the answer on that one ask (rec.re),
  the coach line, and ONE 📜 event «پاسخِ تو به «؟» ِ صفحه» (D31-29). `opt.noX: true` applies C208 (f): «گرد نکردم» alone makes no ✗ (the line
  stays «؟» with the exact value). Without `noX` the R26/R27 behaviour stays («نه» ⇒ ✗ on the table), so nothing changes until the arbiter calls it.
- `m2` asks are answered by `APP.STORY.arithM2Pick(msg, rec)` (a reading named), never by a bare «آره/نه».
- Migration recipe for the arbiter: register each `arithAskPending(s)` item with object `line` (its `expr = said`); when the arbiter decides a
  reply answers it (C208 a–e), call `arithAskApply(s, item, yes ? "yes" : "no", msg, { noX: true })`; keep `ST.arithAnswer` as the fallback when
  the arbiter is absent (it now calls `arithAskApply` itself).

## Contracts the others must respect
- C215: a «بین N» / «برای N … هر کدوم k» sentence is a distribution; bind/propagate must not treat N as a subtrahend of M.
- `check.px31` (when present) is the clause start of a running sum that crossed a sentence end; consumers that cut clauses by `pos` (📜) should
  use `px31 ?? pos`.
- Rounding ask records may carry `ch13` (the rounded numbers of hers the line depends on).

## Ids handed to other owners (with evidence)
- **D31-7** (D s31 p8) ⇒ file: `a45_story.js` `clauses()` (line 51) splits «۳،۳،۴ میشه ۳۶» at the digit comma and files «۴ میشه ۳۶»;
  a46 `ST.arithClauses` keeps the digit-comma-digit clause whole.
- **A31-22** (A s02 p17, F8-073) ⇒ bind/propagate: «منظورم ۲ میلیون و ۸۰۰ هزار بود، پس ۱۴۰۰ هزار تومن» clarifies the scale of a datum of the
  previous message («نصفِ کرایه‌ی ۲۸۰۰ … یعنی ۱۴۰۰»); the ✓ is a recompute of that dependant (CORPUS_R30_F8 F8-073).
- **A31-30** (A s08 p13, the only defect of (c) scenario A s08) ⇒ answer (its tail): «آره ۷ لیتر اضافه میاد» to the page's ✗.
- **D s31** other ids: D26-32 (context block «میشه، بیشینه وقتی»), D25-24 («# کارِ پیشینِ تو» for a practice report) ⇒ prior/surface by
  their owners' areas; D31-38 (Latin point in the mind-card Brier) ⇒ forecast.
- **B28·D16** (B s14 post 📜: no ✓/✗ beside her «کارِ تو» lines although the prompt had ✓) ⇒ file (a45 📜 placement of the arith clause marks; not reproduced by arith — evidence is the runner's finding only).
- **B31·D24** (answer): pwB1 p1 now carries a second rounding ask (B31·D23, `ch13`); by code reading «نه، گامِ ۲ درسته…» meets two pending asks ⇒ `arithAnswer` gives «کدام؟» instead of ✗ — the arbiter should make it answer none (C208 b).
