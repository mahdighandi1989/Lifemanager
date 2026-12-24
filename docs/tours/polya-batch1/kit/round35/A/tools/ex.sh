#!/bin/bash
# ex.sh SID : graceful exit of my harness
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A
timeout 60 python3 $R/tools/d.py $1 send "{\"exit\":true}" >/dev/null; sleep 3
ps aux | grep "round27A/$1" | grep -v grep | wc -l
