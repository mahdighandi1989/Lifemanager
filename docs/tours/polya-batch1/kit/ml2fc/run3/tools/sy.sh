#!/bin/bash
# sy.sh SID 'her text' : she says it (memory gets her line)
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run3; D=$R/$1
echo " | کاربر: ${2:0:140}" >> $D/memory.txt; tr -d '\n' < $D/memory.txt > $D/m2 && mv $D/m2 $D/memory.txt
python3 -c "import json,sys;print(json.dumps({'say':sys.argv[1]},ensure_ascii=False))" "$2" | bash $R/tools/say.sh $1 -
