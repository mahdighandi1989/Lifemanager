# partial diff of runs present (.ok) in both dumps
S=/tmp/claude-0/s/967059300564/scratchpad/fc31; rm -rf $S/pb $S/pn; mkdir -p $S/pb $S/pn
for f in $S/dump_NEW/*.ok; do n=$(basename $f .ok); [ -f $S/dump_BASE/$n.ok ] || continue; cp $S/dump_BASE/$n.dump.json $S/pb/; cp $S/dump_NEW/$n.dump.json $S/pn/; done
cd /home/user/Lifemanager/.claude/worktrees/agent-ae15c438618abc9d2/apps/learning-architecture
node tests/tour1_r31_fullreplay.js diff $S/pb $S/pn --exclude tests/fixtures/r31_tour/NONREPRO.json --report $S/pdiff.md 2>&1 | tail -3
