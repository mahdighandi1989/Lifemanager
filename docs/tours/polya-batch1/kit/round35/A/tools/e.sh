#!/bin/bash
# e.sh SID 'JS' : eval on page, print EVAL/ERROR lines
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A
bash $R/tools/ev.sh $1 "$2" eval ${3:-6000} | grep -v "^wrote\|^  MSG\|^VIEW"
