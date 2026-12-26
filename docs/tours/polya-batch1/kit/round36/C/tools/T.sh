#!/bin/bash
# T.sh sid N : S.sh with compact output of next turn (TURN + arithmetic lines + MSG + Q lines)
/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round36C/tools/S.sh "$@" 2>&1 | grep -E "TURN|MSG|QB|Q1|✓|✗|؟ «|— حسابِ|PRQ|AI |END|سامانه —" | grep -v "حسابی را که صفحه" | cut -c1-${C2:-450}
