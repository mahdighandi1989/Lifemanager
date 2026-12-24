#!/bin/bash
# redo34.sh sid -> move sid to next free sid_tryK (profile deleted), reset man/sid, keep fresh/<sid> as fresh/<sid>_tryK
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C; s=$1; cd $R
P=$(cat $s/harness.pid 2>/dev/null); [ -n "$P" ] && kill -0 $P 2>/dev/null && grep -q h27c /proc/$P/cmdline && kill -9 $P
k=1; while [ -e ${s}_try$k ]; do k=$((k+1)); done
mv $s ${s}_try$k; rm -rf ${s}_try$k/profile; mv man/$s man/${s}_try$k 2>/dev/null; mv fresh/$s fresh/${s}_try$k 2>/dev/null; mkdir -p $s; echo "moved to ${s}_try$k"
