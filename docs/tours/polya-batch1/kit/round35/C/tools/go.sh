#!/bin/bash
# go.sh sid -> loop: for pending pN, if prompt same in substance as r31 pN, re-give r31 reply (logged in reuse.log) and continue; else stop and print digest+diff
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C; s=$1
cd $R
while true; do
  out=$(timeout 590 python3 tools/run.py $s 2>&1); echo "$out" | grep -v '^\[' | grep -v '^   ' | grep -v '^###\|^TURN\|^  Q\|^>>' | head -20
  n=$(echo "$out" | grep -o "^### AI $s p[0-9]*" | grep -o '[0-9]*$')
  [ -z "$n" ] && { echo "$out" | tail -3; break; }
  if [ -f fresh/$s/r$n.txt ]; then cp fresh/$s/r$n.txt $s/ai/r$n.txt; echo "p$n fresh (kept)" | tee -a $s/reuse.log; continue; fi
  m=$((n+${OFF:-0})); if python3 tools/pd.py $s $n $m > /tmp/claude-0/s/967059300564/scratchpad/pd.out 2>&1 && [ -f ../round31C/$s/ai/r$m.txt ]; then
     cp ../round31C/$s/ai/r$m.txt $s/ai/r$n.txt; python3 tools/idfix.py $s $n $m || { rm -f $s/ai/r$n.txt; echo "IDFIX FAILED p$n"; break; }; echo "p$n same-prompt reuse (r31 p$m)" | tee -a $s/reuse.log
  else
     echo "$out" | sed -n '/^### AI/,$p'; echo "--- DIFF vs r31 p$m:"; head -c 6000 /tmp/claude-0/s/967059300564/scratchpad/pd.out; break
  fi
done
