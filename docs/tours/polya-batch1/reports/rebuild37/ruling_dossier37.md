# Ruling on the dossier37 hand-back (coordinator, 2026-12-27)

rb37-dossier37 8e10e48e (code 9ac51927): targets MET — C31-45 FIXED; suite 39/41 ⇒ 4/41 defective (target ≤ 13); look-alikes 0/45 broken; full r31
replay 4,350 changed turns, 0 unexplained; closed questions 257 ⇒ 257. Accepted, with one regression to close before merge37:

- **oA1 p16 (worse than base):** one message holds her job decision AND the handshake calc; a single `prob` per turn files the whole row under one side.
  Ruling 2 — **per-item `prob`**: items in coach_state (calc, check, plan, result, row) may carry their own `prob`; the turn-level `prob` is the default
  for items without one. The page verifies each id as today. This closes oA1 p16 at the root.
- Ruling 1 — **`prob:"new"`** is accepted for a problem the prompt list does not hold yet: the page opens it ONLY with the model's title for it and her
  own words as its text, verified that no listed open problem has that id; otherwise today's behaviour. (oA1 meeting, A34-28.)
- Ruling 3 — **tool name in `sys_fit` / `sys_done`**: an optional `tool` field (from the tool list the prompt shows) binds a take-back in a two-tool tie;
  missing ⇒ today's «کدام ابزار؟» ask. (C36-5.)
- Ruling 4 — **A34-15:** a calculation with no `prob` and no report stays at session level (no guessing by words); with ruling 2 the model can file it.
- **Ownerless ids** (stage-question picks R36-D-8/15/16/24, A26-9, B24·D15, A23-19; mind card A31-17, C33-20, C34-7): recorded; owner = a «stage37»
  unit if round 37 still shows them (they are not in the three blocking families).
- Follow-up worker **dossier37b** on branch rb37-dossier37b from rb37-dossier37: rulings 1–3, red-first on oA1 p16 / A34-28 / C36-5 (+ look-alikes),
  suite + full replay as dossier37, prompt/contract docs (AGENTS «# گزارشِ وضع»), no a26 AS.SYS. Then merge37.
