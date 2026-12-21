#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32A; K=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31A
mkdir -p $R/$1/{ai,ctl,out,src}; [ -n "$(ls $R/$1/src)" ] || { cp $K/$1/ctl/*.json $R/$1/src/; sed -i "s#tour1_polya/round31A/#tour1_polya/round32A/#g" $R/$1/src/*.json; }
bash $R/tools/start.sh $1
