import datetime,sys
def g2j(gy,gm,gd):
    g_d_m=[0,31,59,90,120,151,181,212,243,273,304,334]
    gy2=gy+1 if gm>2 else gy
    days=355666+(365*gy)+((gy2+3)//4)-((gy2+99)//100)+((gy2+399)//400)+gd+g_d_m[gm-1]
    jy=-1595+(33*(days//12053)); days%=12053; jy+=4*(days//1461); days%=1461
    if days>365: jy+=(days-1)//365; days=(days-1)%365
    jm=1+days//31 if days<186 else 7+(days-186)//30
    jd=1+(days%31 if days<186 else (days-186)%30)
    return jy,jm,jd
if __name__=='__main__':
    d=datetime.date.fromisoformat(sys.argv[1])
    for i in range(int(sys.argv[2]) if len(sys.argv)>2 else 14):
        x=d+datetime.timedelta(i); print(i,x,x.strftime('%a'),'%d/%02d/%02d'%g2j(x.year,x.month,x.day))
