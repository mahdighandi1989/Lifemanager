#!/bin/bash
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C
for s in ${@:-s21 s22 s23 s24 s25 s26 s27 s28 s29}; do r=$(ps aux | grep "[d]rive.py $s " | wc -l); L=$(ls -t $s/drive_*.log 2>/dev/null | head -1); echo "== $s run=$r $(cat $s/drv.json) | $(grep -E '^(### AI|!!!|END|TIMEOUT)' $L 2>/dev/null | tail -2 | tr '\n' ' ' | cut -c1-150)"; done
