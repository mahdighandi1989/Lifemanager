#!/bin/bash
# one.sh sid N [r31|file] -> give reply N (r31 copy via idfix, or file path) and run to next AI turn; show page lines
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32C; cd $R; s=$1; n=$2; src=${3:-r31}
if [ "$src" = r31 ]; then cp ../round31C/$s/ai/r$n.txt $s/ai/r$n.txt; python3 tools/idfix.py $s $n $n || exit 1; echo "p$n reuse r31 (checked by eye)" >> $s/reuse.log; else cp $src $s/ai/r$n.txt; mkdir -p fresh/$s; cp $src fresh/$s/r$n.txt; echo "p$n fresh" >> $s/reuse.log; fi
timeout 590 python3 tools/run.py $s 2>&1 | grep "MSG\|TURN\|QL\|Q1\|changed\|^###\|END\|TIMEOUT\|QB" | cut -c1-${W:-900}
