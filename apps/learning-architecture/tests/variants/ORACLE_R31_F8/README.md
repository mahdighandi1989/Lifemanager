# ORACLE_R31_F8 — reference recompute + generated property set (C205 (3))

Built by the round-31 **oracle builder** (independent: fixes no code, never read a fixer's branch, never read
the page source). Inputs: DECISIONS_R25…R31 (C1–C222), `CORPUS_R30_F8.json` (never edited), the round-31
findings/defects of groups A–D and the round-31 transcripts `T/round31X/<sid>/ai/pN.json` (her sentence =
the «# نوبتِ تازه» block; page lines = the next prompt's «سامانه:» lines). **The oracle is never edited to
match the code (C205 (3)); a value a fixer believes wrong goes to the coordinator (`DISPUTED.md`).**

## Files
| File | What |
|---|---|
| `contexts.py` | 39 recorded contexts (A 8, B 8, C 12, D 11): every datum with its identity (noun phrase, unit, her exact token, source turn) and every line of hers with the relation her words record, plus natural digit collisions, the runners' own correction sequences (`observed`), negative look-alikes and the carried R30 ids |
| `recompute.py` | the reference recompute: exact `Fraction` arithmetic, dependency closure, proposals, ranges, disputes, take-back, acceptance (C68/C87), her own fixes (C8) |
| `fa.py` | Persian display in her scale (C45; C161 «a و b cم ≈ x.yy»; C67 «√r ≈ x»; money in «N میلیون و M» / «N هزار» / «x میلیارد» as she wrote it) |
| `generate.py` | writes `contexts.json` and `properties.json` |
| `contexts.json` | the contexts as data |
| `properties.json` | **1075 properties** (the proof set; updated for C223–C235) |
| `verify.py` | regeneration is byte-stable + 35 numbers that a ruling or a finding states explicitly, recomputed independently and compared |
| `DISPUTED.md` | expectations the rulings do not decide — for the coordinator, not guessed |

Run: `python generate.py && python verify.py` (C234 reads her round-31 sentences of each context's run from `her_sentences.json`, extracted from the transcripts) (plain Python 3, no dependencies).

## The property set
For every datum of every context (155 data):

| kind | count | her sentence (generated) | what it proves |
|---|---|---|---|
| `correction` | 155 | «<phrase> X نیست، Y» | exactly one quantity changes; stale set = closure; proposals exact in her scale; her text unchanged |
| `lookalike_natural` | 75 | the same correction, where her record holds the same digits in ANOTHER quantity (`collision_text`) | that text never changes and is never stale (C66, C143) |
| `lookalike_synthetic` | 96 | where no natural collision exists: another datum is corrected TO this datum's digits | this datum and its dependants stay as they are |
| `second_correction` | 155 | «… Y هم نیست، Z» after the first | history X ⇒ Y ⇒ Z; proposals with Z (C142, C89) |
| `takeback` | 155 | «همون X درست بود» after the first | X returns, stale set empty, the Y-proposals listed as `superseded` (C160) |
| `range` | 155 | «X نیست، از a تا b» | each monotone dependant ⇒ «از … تا …» exact at both ends, else an ask (C199) |
| `negation` | 155 | «نه، X نیست» | datum disputed, dependants stale, no number, «پس چند است؟» (C200) |
| `observed` | 114 | **the runners' own sentences**, replayed in order (with acceptances, take-backs, her own fixes) | the round-31 F8 cases: A31-13/14/15/18/19/20/24/25/28/31/33/39/42, B31·D5/8/9/12/14/15/17/19/27/37/42, C31-21/22/23/29/31/32/33/34/36, D31-9/10/11/12/13/25/37, D30-6/7, F8-001…076/083/084 shapes |
| `negative` | 8 | her sentences that are NOT corrections (C31-17, C46, restatements, a tool-fit «نیست», …) | no datum changes |
| `carried_r30` | 6 | F8-077…082: non-numeric or 🎯-confidence look-alikes | their R30 expectation stands (pointer only) |

`setup` lists her earlier generated sentences (for second correction / take-back); every generated sentence
starts from the context's recorded state (`src`). An `observed` property is the state after that turn of the
real run, all earlier turns of the same run applied.

### `expect` fields (the four C205 checks)
- `bound` — the quantity ids the sentence binds (exactly these change); `datum_after` — value, display, history.
- `stale` — **the exact stale set** (no more, no less): `rid`, `her_line` (her bytes, unchanged), `her_claimed`,
  `recorded` (exact value at her basis), `proposal` (exact, `"p/q"`), `proposal_display` (her scale),
  `proposal_kind` (`value` | `range` | `ask_disputed` | `ask_no_number` | `ask_not_monotone`). `same_value: true`
  marks a member whose exact recomputation equals its recorded value (DISPUTED D4).
- `stale_disputed` — now always empty (C223/C224 ruled). `rechecked_same` (C226 a), `premise_note` (C223), `answered_by_her` (C227);
  per stale item: `quotes_changed_operands` + «— نتیجه همان» (C226 b), `her_approx_still_holds` (C227/C9), `base_note` (C232),
  `ask_shows_new_basis` (C231/C235), `declined_proposal` (C225), `basis_phrase` (C230), `proposal_kind: waits_on_choice` (C231).
- Every generated property carries `phrase_test` (C234): `builder_only` ⇒ the expectation is the page's «کدام …؟» and no change.
- `not_stale` — every other line of the context; `refuted_never_revived` — values she refuted herself (B31·D17).
- `must_not_change` — the context's digit-collision texts; `her_text_unchanged` — every line of hers (C88, C205 (2)).
- `ask` — the page's question when one is due; `accepted` / `accept_stale_base` (C68 / C87–C111: name the stale
  base and the current proposal, rewrite nothing); `superseded` (C160).

## How the expectations were computed and checked
1. Each context was read turn by turn from the round-31 transcript (and CORPUS_R30_F8 where it shares the
   scenario); a relation is recorded only where her words name its inputs (an operator, or «پس/یعنی/میشه» after
   named quantities). Values she refuted are marked `refuted`; decisions with no formula are `choice` (C47 ask).
2. All arithmetic is exact (`fractions.Fraction`); a proposal uses the CURRENT value of every datum along the
   recorded relation (C89), including the exact value of intermediate lines (not her rounded/wrong claim —
   DISPUTED D10). Repeating decimals use C161; irrational results C67.
3. Monotonicity for C199 is checked on 11 points of each range; none of the 155 generated ranges is
   non-monotone.
4. `verify.py` re-derives 35 values that the rulings/findings state in words (66, 16.5625, 15/11, 2,430, 43/7,
   12/14, 2.4 bn/240 M, 16.2, 8.4/8,400, 160/9, 121/3 and 17, √15.73, ranges 2.3–2.5 bn, 5,880–6,720,
   3,400–3,600, the four C200 runs, B31·D17, A31-42's stale set) and checks regeneration is byte-stable.
