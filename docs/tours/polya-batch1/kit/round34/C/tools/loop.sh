#!/bin/bash
# loop.sh secs sids... -> wait, then show digests of pendings
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34C
T=$1; shift
tools/wp.sh $T "$@"
for s in "$@"; do st=$(tools/wp.sh 0 $s | head -1); case "$st" in *PEND*) tools/v2.sh $s | head -${H:-30};; esac; done
