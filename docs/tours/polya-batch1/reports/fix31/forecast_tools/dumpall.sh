# usage: dumpall.sh DIST OUTDIR  — one run at a time, resumable (skips runs already dumped OK)
D=$1; O=$2; S=/tmp/claude-0/s/967059300564/scratchpad/fc31
mkdir -p $O
cd /home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2/apps/learning-architecture
for n in $(tr ',' ' ' < $S/order.txt); do
  if [ -f $O/$n.ok ]; then continue; fi
  out=$(LLA_BROWSER_JOBS=1 LLA_FILE=$D node tests/tour1_r31_fullreplay.js dump --out $O --jobs 1 --only $n 2>&1 | tr '\r' '\n' | grep -v '^\[lla guard\]' | tail -2)
  echo "$n: $out" >> $O.log
  case "$out" in *"dumped $n"*) touch $O/$n.ok;; esac
done
echo ALLDONE >> $O.log
