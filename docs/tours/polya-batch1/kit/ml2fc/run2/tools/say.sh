#!/bin/bash
# say.sh SID JSONFILE|-  : next ctl command; waits until the page asks the coach (prints view) or the step ends (prints state)
R=/tmp/claude-0/s/967059300564/scratchpad/ml2fc_run2; D=$R/$1
c=$(( $(ls $D/ctl | grep -c '^c[0-9]*\.json$') + 1 )); np=$(ls $D/ai | grep -c '^p[0-9]*\.json$')
if [ "$2" = "-" ]; then cat > $D/c.tmp; else cp "$2" $D/c.tmp; fi; mv $D/c.tmp $D/ctl/c$c.json
python3 $R/tools/w.py $D $c $np
