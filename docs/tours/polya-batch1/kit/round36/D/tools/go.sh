#!/bin/bash
# go.sh sid n  < reply-json  — write the FRESH reply (ans.py fills defaults), then wait for the next need/pause and print its digest
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36D
if [ -n "$1" ]; then python3 $R/tools/ans.py $1 $2 $3 || exit 1; fi
timeout 590 $R/tools/next33.sh 585
