# usage: bis.sh COMMIT  -> builds dist at that commit, replays B_bp2, prints 🎯 at هشتاد turn
set -e
C=$1; S=/tmp/claude-0/s/967059300564/scratchpad/fc31; W=$S/wt
export PATH=/tmp/claude-0/s/967059300564/scratchpad/venv/bin:$PATH
cd /home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2
[ -d $W ] || git worktree add -q --detach $W $C
cd $W && git checkout -q --detach $C && python apps/learning-architecture/build.py >/dev/null 2>&1 || true
cp $W/apps/learning-architecture/dist/learning-architecture.html $S/dist_$C.html
cd /home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2/apps/learning-architecture
LLA_BROWSER_JOBS=1 LLA_FILE=$S/dist_$C.html node tests/tour1_r31_fullreplay.js dump --out $S/bis_$C --only ${2:-B_bp2} 2>&1 | tail -1
python3 $S/show.py $S/bis_$C/${2:-B_bp2}.dump.json "${3:-هشتاد درصد}" | head -4
