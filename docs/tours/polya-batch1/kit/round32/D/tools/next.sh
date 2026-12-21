#!/bin/bash
# next.sh [secs] — wait for the next need/review/pause; print a digest
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32D; T=${1:-600}
for i in $(seq 1 $((T/3))); do
  f=""; for g in $(ls $R/*/ai/*.need 2>/dev/null); do b=$(basename $g .need); [ -f $(dirname $g)/r${b#p}.txt ] && continue; [ -f $(dirname $(dirname $g))/out/pause_${b#PAUSE_}.json ] && continue; f=$g; break; done
  if [ -n "$f" ]; then s=$(basename $(dirname $(dirname $f))); b=$(basename $f .need)
    case $b in PAUSE_*) echo "PAUSE $s $b (step $(cat $f))"; python3 $R/tools/show.py $s | tail -12 | cut -c1-900;;
      *) n=${b#p}; if [ -f $R/$s/ai/p$n.cand ] && [ ! -f $R/$s/ai/r$n.txt ]; then python3 $R/tools/rv.py $s $n; else echo "NEED $s p$n"; python3 $R/tools/nd.py $s $n | cut -c1-1500; fi;; esac; exit; fi
  tail -1 $R/progress.log | grep -q "QUEUE DONE" && { echo QDONE; tail -3 $R/progress.log; exit; }
  sleep 3; done; echo TIMEOUT; tail -2 $R/progress.log
