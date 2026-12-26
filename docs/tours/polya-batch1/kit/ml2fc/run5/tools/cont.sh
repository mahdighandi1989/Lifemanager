#!/bin/bash
# cont.sh SID : after a refeed that printed «refed all» (ok.sh / fr.sh): end frames + stop + page-line diff vs run 4 + tokens
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5; cd $R
bash tools/end.sh $1 && bash tools/stop.sh $1 && python3 tools/cmp.py $1 | cut -c1-500; python3 tools/tok.py $1
