# Ruling on the dossier37c hand-back (2026-12-27)

**Hand-back:** rb37-dossier37c 124db448 (code 27bbb4b0). The branch merges date37 9d39e1cc.

**Accepted.**

| target | result |
|---|---|
| A34-8 / C35-1 | FIXED: «موعد» comes from `dueOf37`, else from the asked day marked unconfirmed, else the old label |
| R36-D-43 | FIXED: every open plan stays in the id list |
| C34-16 | proven |
| red-first | 6/20 ⇒ 0/20 |
| dossier suite | 2/57 (the same two as before), 0/52 look-alikes broken |
| date37 suite | 8/34, 0/68 look-alikes broken |
| full replay | 0 unexplained |
| closed questions | 257 ⇒ 255 (the date37 drop) |
| page tests | no new red |
| docs gate | 14 passed |

**Docs numbers on this branch:** date37 211/208/146, dossier37 212/209/147, dossier37b 213/210/148, dossier37c 214/211/149. engine37 and date37b are renumbered after these at merge37.

**merge37 base:** rb37-dossier37c, which already carries date37 and dossier37–37c. engine37 and date37b are merged on top.
