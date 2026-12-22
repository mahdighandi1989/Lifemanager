#!/bin/bash
# nx.sh sid N [OFF] -> reuse r31 reply N (+OFF), run to next AI turn, print next TURN + diff vs r31 with loop-noise lines filtered
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33C; cd $R; s=$1; n=$2; o=${3:-0}; m=$((n+o))
cp ../round31C/$s/ai/r$m.txt $s/ai/r$n.txt; python3 tools/idfix.py $s $n $m || exit 1; echo "p$n reuse r31 p$m (checked by eye)" >> $s/reuse.log
timeout 590 python3 tools/run.py $s > /tmp/claude-0/s/967059300564/scratchpad/nx.out 2>&1
grep "END\|TIMEOUT" /tmp/claude-0/s/967059300564/scratchpad/nx.out
k=$(grep -o "^### AI $s p[0-9]*" /tmp/claude-0/s/967059300564/scratchpad/nx.out | grep -o '[0-9]*$'); [ -z "$k" ] && exit 0
echo "== p$k: $(python3 tools/dg.py $s $k | grep TURN | cut -c1-${TW:-500})"
python3 tools/sysq.py $s 400 | tail -${SQ:-3} | cut -c1-500
python3 tools/pd.py $s $k $((k+o)) | grep -v "منتظرِ برگهٔ #۱۰۱\|\[answered، فوری\]\|\[open، فوری\]\|نقطهٔ ازسرگیری\|^~ # برگه‌های باز\|^~ # پیش‌نیاز\|k[0-9]*=«\|- k[0-9]* |\|^~ # صفحهٔ فعلی" | cut -c1-${W:-420} | head -${HL:-30}
echo "-- r31 r$((k+o)): $(python3 -c "import json;print(json.load(open('../round31C/$s/ai/r$((k+o)).txt'))['reply'][:${RW:-500}])" 2>/dev/null)"
