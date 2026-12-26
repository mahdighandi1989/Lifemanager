#!/bin/bash
# qq.sh = qa.sh but show only sys lines, rewrite requests, TURN, EXIT, ERR
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36B
timeout 900 python3 $R/tools/q.py "$@" 2>&1 | grep -v Deprec | grep "sys:\|TURN\|EXIT\|ERR\|SEQ\|TIME\|سامانه —\|✓ «\|✗ «\|؟ «\|^=== " | cut -c1-${W2:-1200}
