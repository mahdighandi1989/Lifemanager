#!/bin/bash
# st.sh sid N [OFF] -> reuse r31 reply (checked by eye), run go; print only TURN + diff block headers and +/- lines (short)
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34C; cd $R
OFF=${3:-0} bash tools/ru.sh $1 $2 "checked by eye" 2>&1 | grep -v "^#" | grep "reuse\|fresh\|TURN\|^~\|^+ BLOCK\|^- BLOCK\|^    [-+]\|END\|IDFIX\|MSG" | cut -c1-${W:-330} | tail -${TL:-30}
