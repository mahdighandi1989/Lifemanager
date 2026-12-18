#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31B
RAW=1 python3 $R/tools/pq.py $1 $2 > /tmp/claude-0/s/967059300564/scratchpad/pq_$1.txt 2>&1
F=/tmp/claude-0/s/967059300564/scratchpad/pq_$1.txt
head -1 $F; grep -n "پرسشِ این نوبت همین است\|PROPOSAL\|بازنویسی کن\|^- مسئلهٔ زنده باز شد\|live_new" $F | cut -c1-${3:-700}; echo ---; awk '/^# نوبتِ تازه/{f=1;next}f' $F | cut -c1-2500
