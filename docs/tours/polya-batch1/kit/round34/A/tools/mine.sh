#!/bin/bash
# mine.sh SID N  (reply JSON on stdin)
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34A
cat > $R/$1/ans_$2.json
python3 $R/tools/d.py $1 ans $2 @$R/$1/ans_$2.json | python3 $R/tools/f.py | tail -3
