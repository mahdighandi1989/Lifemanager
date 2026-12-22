#!/bin/bash
# x.sh SID N M 'EXTRA' : answer pN from old rM merged with EXTRA, continue replay, then loop while equal
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33A
bash $R/tools/nx.sh $1 $2 $3 "${4:-{\}}" 900 > /dev/null 2>&1
timeout 1500 bash $R/tools/loop.sh $1 2>&1 | cut -c1-${W:-1300} | grep -v "^  D @@\|^  D ---\|^  D +++"
