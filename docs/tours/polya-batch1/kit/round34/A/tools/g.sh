#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34A
bash $R/tools/go.sh $1 > /dev/null 2>&1
timeout 3000 bash $R/tools/loop.sh $1 2>&1 | cut -c1-${W:-1300} | grep -v "^  D @@\|^  D ---\|^  D +++"
