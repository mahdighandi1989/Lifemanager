#!/bin/bash
# acc.sh sid n — accept the r31 reply for a reviewed call; its changed lines become «seen» for later calls of the same run
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34D
[ -f $R/$1/ai/p$2.diff ] && tail -n +2 $R/$1/ai/p$2.diff | sed 's/^[-+]//' >> $R/$1/ai/seen.txt
echo ACCEPT > $R/$1/ai/r$2.txt; echo accepted $1 p$2
