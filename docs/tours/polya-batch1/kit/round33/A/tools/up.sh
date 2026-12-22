#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33A; K=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32A
mkdir -p $R/$1/{ai,ctl,out,src}; [ -n "$(ls $R/$1/src)" ] || { cp $K/$1/ctl/*.json $R/$1/src/; sed -i "s#tour1_polya/round32A/#tour1_polya/round33A/#g" $R/$1/src/*.json; }
[ -f $R/$1/clock0 ] || cp $K/$1/clock0 $R/$1/clock0
bash $R/tools/start.sh $1
