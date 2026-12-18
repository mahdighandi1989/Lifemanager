import json,sys,re
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round31A'
s,n=sys.argv[1],sys.argv[2];u=json.load(open(f'{R}/{s}/ai/p{n}.json'))['user']
for l in u.split('\n'):
    if re.search(r'پرسشِ این نوبت|\*\*یک\*\* پرسش|پرسیده نمی‌شود|پیشنهادِ این نوبت|پرسشِ تشخیصی|تسلط',l) and not l.startswith('- زمینه (نه پرسشِ دوم) — شیوهٔ'): print(l[:int(sys.argv[3]) if len(sys.argv)>3 else 420])
