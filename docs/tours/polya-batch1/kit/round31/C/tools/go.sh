#!/bin/bash
# go.sh sid... -> drive in parallel until all stop, then summarize
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31C
for s in "$@"; do tools/d.sh $s > $s/last.txt 2>&1 & done
wait
W=${W:-380} tools/st.sh "$@"
