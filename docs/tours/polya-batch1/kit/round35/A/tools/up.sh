#!/bin/bash
# up.sh SID : copy r33 live ctl (her side) into src, clock0, start harness
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A; K=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33A
mkdir -p $R/$1/{ai,ctl,out,src}; [ -n "$(ls $R/$1/src)" ] || { cp $K/$1/ctl/*.json $R/$1/src/; sed -i "s#tour1_polya/round3[123]A/#tour1_polya/round35A/#g" $R/$1/src/*.json; }
[ -f $R/$1/clock0 ] || cp $K/$1/clock0 $R/$1/clock0
[ -f $R/$1/hold ] || grep -P '^c\d+\t\{"say"' $K/$1/rebuilt.log | cut -f1 | sed 's/^c//' > $R/$1/hold
bash $R/tools/start.sh $1
