#!/bin/bash
# ru.sh sid N note -> re-give r31 reply N (judged same in substance) and continue with go.sh
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34C; cd $R
m=$(($2+${OFF:-0})); cp ../round31C/$1/ai/r$m.txt $1/ai/r$2.txt; python3 tools/idfix.py $1 $2 $m || { rm -f $1/ai/r$2.txt; echo IDFIX FAILED; exit 1; }; echo "p$2 reuse r31 p$m ($3)" >> $1/reuse.log; bash tools/go.sh $1 2>&1 | tail -${TL:-40}
