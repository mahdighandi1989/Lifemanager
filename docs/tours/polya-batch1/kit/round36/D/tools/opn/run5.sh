#!/bin/bash
# run5.sh SID K — the 5 opening replies; stop and report if the scenario asks for a 6th turn
S=$1; python3 mk.py $S $2
for n in 1 2 3 4 5; do timeout 300 ../g $S $n "open$n" < ${S}_$n.json > ${S}_out$n.txt 2>&1 || { echo "FAIL $S $n"; exit 1; }; done
h=$(grep -E '^=== ' ${S}_out5.txt | tail -1); echo "$S -> $h"
