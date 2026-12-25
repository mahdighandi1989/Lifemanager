#!/bin/bash
# start.sh SID CLOCK0(YYYY-MM-DDTHH:MM:SS)  — one scenario = one harness (NEW flag set)
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run; D=$R/$1
mkdir -p $D/{ai,ctl,out}; cp $R/tools/inject.js $D/inject.js
[ -f $D/clock0 ] || echo "$2" > $D/clock0
echo '{"ML2":true,"ML2_SHADOW":true,"ML2_LIVE":true,"ML2_A11":true,"ML2_A13":true,"ML2_FCKEEP":true}' > $D/q31.json
cd $R; NODE_USE_ENV_PROXY=1 NODE_PATH=/home/user/Lifemanager/apps/learning-architecture/node_modules PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers nohup node $R/tools/h.js "$D" >> "$D/harness.log" 2>&1 &
echo "$! $1 $(date +%H:%M:%S)" >> $R/pids.txt; echo $! > $D/pid; echo started $!
