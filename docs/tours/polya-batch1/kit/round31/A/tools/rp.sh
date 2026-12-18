#!/bin/bash
# rp.sh SID SRCCTL OLDPID NEWPID  : replay a round5 ctl with pid substitution
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya
T=$(mktemp -p $R/round27A); sed "s/$3/$4/g; s#round27A/_old#round27A#g" $2 > $T; python3 $R/round27A/tools/d.py $1 send @$T; rm -f $T
