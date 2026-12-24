#!/bin/bash
# done.sh sid msgid -> mail.sent + DONE, delete own profiles of sid and its try dirs, progress line
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C; s=$1
python3 -c "open('$R/$s/findings.md',encoding='utf-8').read()" || exit 1
P=$(cat $R/$s/harness.pid 2>/dev/null); [ -n "$P" ] && kill -0 $P 2>/dev/null && grep -q h27c /proc/$P/cmdline && kill -9 $P
echo "sent $2 $(date -u +%FT%TZ)" > $R/$s/mail.sent; touch $R/$s/DONE
rm -rf $R/$s/profile $R/${s}_try*/profile
sed -i "s/^- DONE:.*/& $s/" $R/PROGRESS.md; grep DONE $R/PROGRESS.md
