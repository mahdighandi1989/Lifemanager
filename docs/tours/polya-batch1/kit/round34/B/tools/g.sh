#!/bin/bash
# g.sh sid rN 'reply' ['merge'] : answer via rw31 and show compact output + next prompt's arithmetic/turn
cd /tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round34B
timeout 900 python3 tools/rw31.py "$@" 2>&1 | grep -v Deprec | grep "^c[0-9]\|sys:\|TURN\|EXIT\|ERR\|answered\|HOOK\|===\|🛎\|⏸\|⚠️\|❓\|PROPOSAL\|پرسشِ این نوبت\|✓ «\|✗ «\|؟ «" | cut -c1-${W2:-600}
