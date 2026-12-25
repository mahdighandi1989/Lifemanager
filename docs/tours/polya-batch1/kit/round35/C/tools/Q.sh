#!/bin/bash
/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C/tools/S.sh "$@" 2>&1 | grep -E "MSG|^TURN|سامانه —|END of|^# s|^### AI" | cut -c1-700
