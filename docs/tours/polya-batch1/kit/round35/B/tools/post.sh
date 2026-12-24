#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35B; s=$1; D=$R/$s
p=$(cat $D/pid.txt 2>/dev/null); for i in 1 2 3 4 5 6; do kill -0 $p 2>/dev/null || break; sleep 2; done; kill -0 $p 2>/dev/null && kill $p
env $( [ -f $D/page.txt ] && echo PAGE=file://$(cat $D/page.txt) ) node $R/tools/post21.js $D ${2:-0} 2>&1 | tail -1
