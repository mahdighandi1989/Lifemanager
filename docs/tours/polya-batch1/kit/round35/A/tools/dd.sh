#!/bin/bash
# dd.sh SID : diff lines (short) + newheads of last stop
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A
L=$(grep -n "##### STOP p" $R/$1/auto.log | tail -1 | cut -d: -f1)
sed -n "${L},\$p" $R/$1/auto.log | grep "^  D [-+][^-+]\|^NEWHEADS\|^   NL\|OLD ANSWER\|BLOCKS EQUAL" | cut -c1-${W:-400}
