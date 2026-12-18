#!/bin/bash
# drive.sh SID STOPCTL : fresh start + replay + auto-loop until a stop that needs me; writes SID/drive.out
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31A
bash $R/tools/go.sh $1 $2
timeout 3000 bash $R/tools/loop.sh $1 > $R/$1/drive.out 2>&1
echo DRIVE-DONE >> $R/$1/drive.out
