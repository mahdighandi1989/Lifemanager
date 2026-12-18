#!/bin/bash
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31C
tools/st.sh "$@" | while read s rest; do case "$rest" in *PENDING*) echo "================ $s $rest"; W=${W:-450} tools/v.sh $s;; esac; done
