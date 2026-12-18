# FIX30 «surface» — condensed hand-back (head 0316c735 + gate follow-ups cb295957, 13afaf73; merged in merge30)
- B30·D3 / U59 (loop): `a44` `backNow` ignores page re-checks after her «نه»; `sysSheet` uses note order; mismatch labels name who set a candidate aside.
- A30-23: `herNo` keeps `rejHist`; take-back across stores; `mootBack` after close.
- B30·D1: `a44 clip` closes a quote only if opened inside the cut (+ fix for a stray »).
- F13 / A30-1: `a27 sysQ29` `PAGEAG30`/`PAGEFAULT30` (C136 over 1,682 sentences: 11 changed, all genuine).
- History arrows (B24·D16, A30-12, C30-6) in `a40`; small tail items A26-19, A26-25 (C185), C26-18 (C186), C26-23/24, B26·D12, B26·D16, C26-39, C28-21, D26-36, D26-40, D25-17, B30·D23 (PAGE_RULES C117/C89).
- Tail: 14 closed, 2 unit-only (C28-21, D26-36), C26-33 open, D28-10 not a page defect (ruling C201).
- Gate follow-up: D26-40 aD3 failed only in the 4-job pytest pool — harness lost the scenario store after the final reload (cause a, not a page race); per-test retry added (cb295957). The same class then hit A30-23 tA1 and story's C188/C186 replays ⇒ one fix in the shared replay library (redone 2026-12-18 after the container loss).
