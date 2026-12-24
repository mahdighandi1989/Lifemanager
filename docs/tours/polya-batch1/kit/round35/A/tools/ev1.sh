#!/bin/bash
# ev1.sh SID 'js' : eval and print EVAL line
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35A
python3 -c "import json,sys;print(json.dumps({'eval':sys.argv[1]},ensure_ascii=False))" "$2" | timeout 200 bash $R/tools/s.sh $1 | grep -a "EVAL\|ERROR" | cut -c1-${W:-3000}
