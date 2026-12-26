#!/bin/bash
# go1.sh SID N M ['EXTRA'] : answer pN from old rM (+EXTRA) and continue replay+loop, all in background
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36A
X=${4:-"{}"}
( echo "---- go1 p$2<-r$3 $(date +%T)" >> $R/$1/drive.out; timeout 3000 bash $R/tools/nx.sh $1 $2 $3 "$X" >> $R/$1/nx.out 2>&1; timeout 3000 bash $R/tools/bg.sh $1 > /dev/null 2>&1 ) > /dev/null 2>&1 &
echo "go1 $1 p$2"
