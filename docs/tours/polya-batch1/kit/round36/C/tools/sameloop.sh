#!/bin/bash
# sameloop.sh sid twin -> drive; while pending pN is SAME as twin pN (same.py), reuse my own round-35 reply of twin; else stop and print digest
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C; cd $R; s=$1; t=$2
while true; do
  out=$(timeout 560 python3 tools/run.py $s 2>&1)
  n=$(echo "$out" | grep -o "^### AI $s p[0-9]*" | grep -o '[0-9]*$')
  [ -z "$n" ] && { echo "$out" | tail -3; break; }
  if python3 tools/same.py $s $n $t > /tmp/claude-0/s/967059300564/scratchpad/same.out 2>&1 && [ -f $t/ai/r$n.txt ]; then
    cp $t/ai/r$n.txt $s/ai/r$n.txt; mkdir -p fresh/$s man/$s; cp $t/ai/r$n.txt fresh/$s/r$n.txt; [ -f man/$t/f$n.json ] && cp man/$t/f$n.json man/$s/f$n.json
    echo "p$n same-prompt as $t p$n (own r35 reply)" | tee -a $s/reuse.log
  else echo "$out" | sed -n '/^### AI/,$p' | cut -c1-700; head -c 1500 /tmp/claude-0/s/967059300564/scratchpad/same.out; break; fi
done
