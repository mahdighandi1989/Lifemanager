#!/bin/bash
# waitneed.sh [secs] — block until any .need appears or queue done or timeout
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34D; T=${1:-500}
for i in $(seq 1 $((T/5))); do
  n=$(ls $R/*/ai/*.need 2>/dev/null | head -1); [ -n "$n" ] && { echo "NEED $n"; break; }
  tail -1 $R/progress.log | grep -q "QUEUE DONE" && { echo QDONE; break; }
  sleep 5; done; tail -3 $R/progress.log
