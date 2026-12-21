#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32A
L=$(grep -n "LOOP-STOP" $R/$1/loop.out | tail -1 | cut -d: -f1); sed -n "${L},\$p" $R/$1/loop.out | grep -v "^   BLK\|^   NL\|^  D ---\|^  D +++\|^  D @@" | cut -c1-${W:-900}
