#!/bin/bash
# A SID 'reply' 'cs-json' ['actions'] ['top'] : answer current pending, print next TURN + key lines
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A; S=$1
N=$(ls $R/$S/ai | grep -c '^p')
bash $R/tools/a $S $N "$2" "${3:-{\}}" "${4:-[]}" "${5:-{\}}" 2>/dev/null | grep -E "TURN|^·|sys|KIT|^===" | cut -c1-${W:-700}
