#!/bin/bash
# stop.sh SID — TERM then KILL the harness's own process group only (setsid in start.sh ⇒ pgid = harness pid)
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run5; P=$(cat $R/$1/pid)
touch $R/$1/ai/STOP; kill -TERM -- -$P 2>/dev/null; sleep 3; kill -KILL -- -$P 2>/dev/null; sleep 4
[ -n "$(ps -o pid= -g $P)" ] && echo STILL || echo stopped $P
