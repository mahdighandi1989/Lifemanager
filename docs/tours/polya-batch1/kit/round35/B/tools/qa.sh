#!/bin/bash
# qa.sh sid reply cs [acts] [over] : q.py with compact output
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35B
timeout 900 python3 $R/tools/q.py "$@" 2>&1 | grep -v Deprec | grep -v "^   - پرسش‌های" | grep -v "^- زمینه (نه پرسشِ دوم): حسابی را که صفحه" | grep "^c[0-9]\|ai:\|sys:\|TURN\|^#\|^- \|PROPOSAL\|^ \|EXIT\|SEQ\|TIME\|ERR\|HOOK" | cut -c1-${W2:-900}
