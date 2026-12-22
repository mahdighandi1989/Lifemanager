#!/bin/bash
# s.sh SID (reads ctl JSON from stdin)
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33A
T=$(mktemp -p $R); cat > $T; python3 $R/tools/d.py $1 send @$T; rm -f $T
