#!/bin/bash
# queue.sh sid... — run each scenario sequentially (one browser at a time); skip those already FINISHED
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round32D
for s in "$@"; do
  grep -q FINISHED $R/$s/run.log 2>/dev/null && continue
  rm -rf $R/$s/out $R/$s/ai $R/$s/run.log; mkdir -p $R/$s
  [ -d $R/pre/$s ] && mkdir -p $R/$s/ai && cp $R/pre/$s/r*.txt $R/$s/ai/ 2>/dev/null
  cd $R/tools; node run32.js $R/$s $R/specs/$s.json >> $R/$s/node.log 2>&1 &
  P=$!; echo "$P queue-node $s $(date +%T)" >> $R/pids.txt; echo "$(date +%T) START $s pid $P" >> $R/progress.log
  ( sleep 8; for c in $(pgrep -P $P); do echo "$c chromium-child-of $P ($s)" >> $R/pids.txt; done ) &
  wait $P; echo "$(date +%T) END $s rc=$?" >> $R/progress.log
done
echo "$(date +%T) QUEUE DONE $*" >> $R/progress.log
