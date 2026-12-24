#!/bin/bash
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35D; T=${1:-600}
for i in $(seq 1 $((T/2))); do
  for g in $(ls $R/*/ai/*.need 2>/dev/null); do b=$(basename $g .need); d=$(dirname $(dirname $g)); s=$(basename $d)
    case $b in PAUSE_*) t=${b#PAUSE_}; [ -f $d/out/pause_$t.json ] && continue; echo "PAUSE $s $t (step $(cat $g)) default: $(cat $R/pre/$s/pause_$t.json 2>/dev/null)"; python3 $R/tools/show.py $s | tail -14 | cut -c1-1200; exit;;
      *) n=${b#p}; [ -f $d/ai/r$n.txt ] && continue; python3 $R/tools/nd34.py $s $n; exit;; esac; done
  tail -1 $R/progress.log 2>/dev/null | grep -q "QUEUE DONE" && { echo QDONE; tail -3 $R/progress.log; exit; }
  sleep 2; done; echo TIMEOUT; tail -2 $R/progress.log
