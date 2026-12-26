#!/bin/bash
# setup.sh SID : r36 dir from r35 kit (her side = r35 src), clock, hold ref; then start harness
T=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya; R=$T/round36A; O=$T/round35A/$1
[ -d $R/$1/ai ] && { echo exists; exit 1; }
mkdir -p $R/$1/src; for f in $O/src/c*.json; do sed 's#round35A#round36A#g' $f > $R/$1/src/$(basename $f); done
cp $O/clock0 $R/$1/clock0; [ -f $O/hold ] && cp $O/hold $R/$1/hold_r35
bash $R/tools/start.sh $1
