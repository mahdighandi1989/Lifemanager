import sys,datetime as d
A={1405:d.date(2026,3,21),1406:d.date(2027,3,21),1404:d.date(2025,3,21)}
def j2g(y,m,dd): return A[y]+d.timedelta((m-1)*31 if m<=7 else 6*31+(m-7)*30)+d.timedelta(dd-1) if m<=6 else A[y]+d.timedelta(6*31+(m-7)*30+dd-1)
def g2j(g):
  y=max(k for k in A if A[k]<=g); n=(g-A[y]).days
  if n<186: return y,n//31+1,n%31+1
  n-=186; return y,n//30+7,n%30+1
for a in sys.argv[1:]:
  p=[int(x) for x in a.split('-')]
  if p[0]>1500: g=d.date(*p); print(a,'=>',g2j(g),g.strftime('%a'))
  else: g=j2g(*p); print(a,'=>',g,g.strftime('%a'))
