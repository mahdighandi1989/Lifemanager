#!/bin/bash
# tq.sh sid — print the turn-question suggestion and page sys hints of the pending call
R=/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31D; f=$(ls $R/$1/ai/*.need | head -1); n=$(basename $f .need | tr -d p)
python3 - $R/$1/ai/p$n.json <<'P'
import json,sys,re
u=json.load(open(sys.argv[1]))['user']
for m in re.findall(r'(پیشنهادِ این نوبت: [^\n]{0,500}|پرسشِ این نوبت: \*\*[^\n]{0,300}|«پرسشِ این نوبت»[^\n]{0,300}|# اصلاحی که[^\n]*\n[^\n]{0,600}|# حسابِ صفحه[^\n]*\n(?:- [^\n]*\n){1,6}|# تاریخ[^\n]*\n[^\n]{0,500}|# پیش‌نیاز[^\n]*\n[^\n]{0,500})',u): print('>>',m[:900])
print('NEW:',u.split('# نوبتِ تازه')[-1].strip()[:700])
P
echo "p$n"
