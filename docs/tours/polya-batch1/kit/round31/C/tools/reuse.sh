#!/bin/bash
# reuse.sh sid... -> answer each pending prompt with round11 rN (if exists), then drive all in parallel, wait, summarize
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31C
for s in "$@"; do n=$(ls $s/ai/p*.json | sed 's/.*\/p//;s/.json//' | sort -n | tail -1); [ -f $s/ai/r$n.txt ] || python3 tools/r6.py $s $n </dev/null; done
