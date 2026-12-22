#!/bin/bash
# an.sh sid n — accept + wait next
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33D; $R/tools/acc.sh $1 $2 >/dev/null; timeout 290 $R/tools/next.sh 285 | cut -c1-${3:-900}
