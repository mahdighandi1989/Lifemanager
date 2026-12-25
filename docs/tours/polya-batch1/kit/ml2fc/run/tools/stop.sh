#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run; P=$(cat $R/$1/pid); kill $P; sleep 3; kill -9 $P 2>/dev/null; sleep 1; ps -p $P >/dev/null && echo STILL || echo stopped $P
