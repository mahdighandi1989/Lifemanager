#!/bin/bash
# skip.sh SID : skip the src step at pos (held step not sent); logs it
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34A
P=$(cat $R/$1/pos); echo "skipped src pos $P" >> $R/$1/map.log; echo $((P+1)) > $R/$1/pos; echo "pos -> $((P+1))"
