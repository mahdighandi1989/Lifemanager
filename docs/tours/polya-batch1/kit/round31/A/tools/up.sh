#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31A; K=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round27A
mkdir -p $R/$1/{ai,ctl,out,src}; [ -n "$(ls $R/$1/src)" ] || { cp $K/$1/ctl/*.json $R/$1/src/; sed -i "s#/tmp/claude-0/-home-user-Lifemanager/4dcd6f42-cccf-526a-8c49-83a147c47cb5/scratchpad/tour1_polya/round27A/#$R/#g" $R/$1/src/*.json; }
bash $R/tools/start.sh $1
