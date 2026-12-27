#!/bin/bash
# start.sh SID CLOCK0(YYYY-MM-DDTHH:MM:SS) — one scenario = one harness; run6 = the FC switch ON with every run-6 36-flag set (ml2b10_handback) (NEW)
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run6; D=$R/$1
mkdir -p $D/{ai,ctl,out}; cp $R/tools/inject.js $D/inject.js
[ -f $D/clock0 ] || echo "$2" > $D/clock0
echo '{"ML2":true,"ML2_SHADOW":true,"ML2_LIVE":true,"ML2_FC":true,"ML2_A11":true,"ML2_A13":true,"ML2_FCKEEP":true,"ML2_FCDUE":true,"ML2_FCSURE":true,"ML2_FCCAL":true,"ML2_FCASK":true,"ML2_FCTOL":true,"ML2_FCOMIT":true,"ML2_FCEV":true,"ML2_FCASK2":true,"ML2_FCREAD2":true,"ML2_FCHELD":true,"ML2_FCTOL2":true,"ML2_FCONE":true,"ML2_FCMISS":true,"ML2_FCDUE2":true,"ML2_FCTOL3":true,"ML2_A13B":true,"ML2_FCASK3":true,"ML2_FCMISS2":true,"ML2_FCBIND":true,"ML2_FCHOLD":true,"ML2_FCHELD2":true,"ML2_FCEV2":true,"ML2_FCUPD":true,"ML2_FCREAD3":true,"ML2_A13C":true,"ML2_FCEV3":true,"ML2_A13D":true,"ML2_FCHELDV":true,"ML2_FCSUBJ":true}' > $D/q31.json
cd $R; NODE_USE_ENV_PROXY=1 NODE_PATH=$R/node_modules PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers setsid nohup node $R/tools/h.js "$D" >> "$D/harness.log" 2>&1 < /dev/null &
echo "$! $1 $(date +%H:%M:%S)" >> $R/pids.txt; echo $! > $D/pid; echo started $!
