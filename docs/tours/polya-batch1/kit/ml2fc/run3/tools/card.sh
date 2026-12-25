#!/bin/bash
# card.sh 'row' 'next step' : append a scenario row to the card and set the next step
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3/res; [ -n "$1" ] && echo "$1" >> $R/rows.md
{ cat $R/card_head.md $R/rows.md; echo; echo "**Next step:** $2"; } > $R/run3_card.md
