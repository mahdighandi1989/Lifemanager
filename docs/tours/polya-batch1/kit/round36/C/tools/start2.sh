#!/bin/bash
D=$(cd "$1" && pwd); cd /tmp/claude-0/s/967059300564/scratchpad/camp && nohup node /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C/tools/harness6c.js "$D" >> "$D/harness.log" 2>&1 &
echo started $!
