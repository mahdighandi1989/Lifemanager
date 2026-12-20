#!/bin/bash
# usage: bis.sh COMMIT RUNS  -> builds dist at COMMIT in a scratch worktree, replays RUNS with the current harness
set -e
C=$1; RUNS=$2; S=/tmp/claude-0/s/967059300564/scratchpad/stage31; W=$S/wt
export PATH=/tmp/claude-0/s/967059300564/scratchpad/venv/bin:$PATH
MY=/home/user/Lifemanager/.claude/worktrees/agent-acea12b889bc6b1ac
cd $MY
[ -d $W ] || git worktree add -q --detach $W $C
cd $W && git checkout -q --detach $C && (python apps/learning-architecture/build.py >/dev/null 2>&1 || true)
mkdir -p $S/dist_$C && cp $W/apps/learning-architecture/dist/learning-architecture.html $S/dist_$C/learning-architecture.html
cd $MY/apps/learning-architecture
LLA_BROWSER_JOBS=1 LLA_FILE=$S/dist_$C/learning-architecture.html node tests/tour1_r31_fullreplay.js dump --out $S/bis_$C --jobs 1 --only $RUNS 2>&1 | grep -v 'lla guard' | tail -5
