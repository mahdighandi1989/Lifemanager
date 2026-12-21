#!/bin/bash
# st.sh SID... : status of each loop
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32A
for s in "$@"; do echo "=== $s pos=$(cat $R/$s/pos 2>/dev/null) ai=$(ls $R/$s/ai | grep -c '^p') ans=$(ls $R/$s/ai | grep -c '^r')"; tail -${N:-3} $R/$s/loop.out 2>/dev/null | cut -c1-${W:-200}; done
