#!/bin/bash
# replay34.sh sid tryDir [upto] -> drive sid; for each pending pN whose prompt equals tryDir pN (same.py), reuse MY OWN round-34 reply (fresh/tryDir/rN) ; stop at first diff or N>upto
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C; s=$1; t=$2; up=${3:-9999}; cd $R; mkdir -p fresh/$s man/$s
while true; do
  out=$(timeout 590 python3 tools/run.py $s 2>&1)
  n=$(echo "$out" | grep -o "^### AI $s p[0-9]*" | grep -o '[0-9]*$')
  [ -z "$n" ] && { echo "$out" | tail -2; break; }
  if [ $n -le $up ] && python3 tools/same.py $s $n $t >/dev/null 2>&1 && [ -f fresh/$t/r$n.txt ]; then
    cp fresh/$t/r$n.txt $s/ai/r$n.txt; cp fresh/$t/r$n.txt fresh/$s/r$n.txt; cp man/$t/f$n.json man/$s/ 2>/dev/null; echo "p$n same prompt ⇒ my r34 reply from $t" | tee -a $s/reuse.log
  else echo "$out" | sed -n '/^### AI/,$p' | cut -c1-900; python3 tools/same.py $s $n $t 2>&1 | head -5 | cut -c1-600; break; fi
done
