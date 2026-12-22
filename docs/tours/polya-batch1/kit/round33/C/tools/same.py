# same.py sid N tryDir -> exit 0 if pN prompt (user+sys) equals tryDir pN modulo ids/times; else print first diff
import json,re,sys
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33C'
s,n,t=sys.argv[1],sys.argv[2],sys.argv[3]
def norm(x): return re.sub(r'[a-z]+(?:_[a-z]+)?_mx[a-z0-9]{6,}|\d{4}-\d\d-\d\dT[\d:.]+Z|\d\d:\d\d(:\d\d)?|\d+ (دقیقه|ثانیه)','X',x)
a=json.load(open(f'{R}/{s}/ai/p{n}.json')); b=json.load(open(f'{R}/{t}/ai/p{n}.json'))
x=norm(a['user']+a['sys']); y=norm(b['user']+b['sys'])
if x==y: print('SAME'); sys.exit(0)
i=0
while i<min(len(x),len(y)) and x[i]==y[i]: i+=1
print('DIFF @',i,'\n new:',x[max(0,i-150):i+250],'\n old:',y[max(0,i-150):i+250]); sys.exit(1)
