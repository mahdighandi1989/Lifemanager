# round31B STATE (resume card)
Tools: tools/run.py (stepper), q.py (answer: sid 'reply' 'cs' '[acts]' '{overrides}'), ans.py (full json), add.py (insert ctl), pq.py, post21.js (post dossier), route.py.
Per scenario: mkdir sid; seq.json from kit (round27B/<sid>/ctl) + rebuilt steps; run; post21.js; findings.md; e-mail; DONE; rm profile.
Done: s12 s15 s16 s20 aB2f pwB3 aB3x aB3y s11 s13 s14 s17 s18 s19 bp1 bp2 bp3 aB1 aB2 aB4 aB3 pwB1 pwB2 tB1, tB1x, tB1y, tB1z, oB1, nB3, dB3, nB2, dB2, dB1, nB1
Order plan: s11 s13 s14 s15 s16 s17 s18 s19 s20 bp1 bp2 bp3 aB1 aB2 aB2f aB3 aB3x aB3y aB4 oB1 pwB1 pwB2 pwB3 tB1 tB1x tB1y tB1z nB1 dB1 nB2 dB2 nB3 dB3
Arms plan: T1/T2 tB1y/tB1z; T3 T10 T15 T21 T22 T35 nB1/nB2/nB3; T4 T5 T12 pwB1; T6 T16 T17 T26 T34 T37 dB1/dB2/dB3; T7 T9 T14 T25 T31 T36 nB2/nB3; T8 T18 T27 T33 T38 dB2/dB3/s19; T11 nB3; T13 T23 nB2; T19 T24 T29 nB2; T20 nB1; T28 nB3; T30 nB2; T32 oB1. Bank B → oB1 mostly.
- NOTE: q.py replies go to <sid>/ai; for restart copy ai/r*.txt to <sid>/replay/ then rm dir (kill harness -9 first!)
Defect ids used so far: B31·D1..D46 (D2 withdrawn). Next new id: B31·D47.
Remaining: none (all 34 run). Next: PARTS.md, STORYBOARD_LINKS line, better/ files, handback.
tB1 rebuilt hooks: tools/note.py + mkpage.py scratch pages (PAGE via <sid>/page.txt, hook entries with restart in seq.json)
- rebuilt kits: tools/fx2seq.py sid <repo fixture> (seq+replay_keys+base); run.py auto-answers keyed replies; tools/rw.py for page rewrite requests
