# add.py sid  (stdin: JSON list of items; item = {"say":..}|{"eval":..}|{"shot":name|{..}}|"exit"|"restore"|{"sheet":[id,text]}|{"clock":"YYYY-MM-DD"}|{"view":[v,arg]}) -> append ctls to src/<sid>/ctl
import sys,json,glob,os
R='/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round35C'
sid=sys.argv[1]; D=f'{R}/src/{sid}/ctl'
HELP=json.load(open('/tmp/claude-0/s/967059300564/scratchpad/tour1_polya/round33C/src/s21/ctl/c23.json'))['eval0']
PID="(window.__PID||localStorage.getItem('__PID')||APP.state.arg||((APP.liveAll().slice(-1)[0]||{p:{}}).p.id))"
items=json.loads(sys.stdin.read()); n=len(glob.glob(D+'/c*.json'))
def w(o):
    global n; n+=1; open(f'{D}/c{n}.json','w').write(json.dumps(o,ensure_ascii=False))
for it in items:
    if it=='exit': w({"exit":True})
    elif it=='restore': w({"eval0":HELP+";APP.clock.dev=true;localStorage.setItem('lla.dev','1');window.__PID=localStorage.getItem('__PID')||(APP.liveAll().slice(-1)[0]||{p:{}}).p.id;if(window.__PID)APP.go('lprob',window.__PID);'restored '+APP.today()+' '+window.__PID"})
    elif 'say' in it: w({"say":it['say']})
    elif 'eval' in it: w({"eval":it['eval']})
    elif 'clock' in it: w({"eval":"(()=>{const p=%s;if(p)localStorage.setItem('__PID',p);APP.clock.dev=true;localStorage.setItem('lla.dev','1');return APP.clock.set('%s')+' pid='+p})()"%(PID,it['clock'])})
    elif 'sheet' in it:
        sid_,txt=it['sheet']; w({"eval":"(async()=>{const s=await window.__sheetLoad('%s');if(!s)return 'NO SHEET';s.status='answered';s.notes.push({id:'r'+Date.now(),by:'routine',at:new Date().toISOString(),text:%s});await window.__sheetSave(s);return 'sheet %s '+s.status+' notes='+s.notes.length})()"%(sid_,json.dumps(txt,ensure_ascii=False),sid_)})
    elif 'sys' in it: w({"eval":"(()=>JSON.stringify((APP.ASSIST.cur().msgs||[]).filter(m=>m.role==='sys').slice(-%d).map(m=>m.text)))()"%it['sys']})
    elif 'text' in it: w({"shot":{"name":it['name'],"full":True,"js":"(()=>{const p=%s;APP.go('%s',%s);return 1})()"%(PID,it['text'],'p' if it.get('pid',True) else 'undefined')}}); w({"eval":"(()=>document.querySelector('#main').innerText.slice(%d,%d))()"%(it.get('from',0),it.get('to',5000))})
    elif 'dos' in it:
        w({"eval":"(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const o=[];for(const r of APP.liveAll()){APP.go('dossier',r.p.id);await W(900);o.push('=== '+r.p.title.slice(0,60)+' ['+(APP.liveClosure?APP.liveClosure(r.p.id).state:'')+']\\n'+document.querySelector('#main').innerText.replace(/^[\\s\\S]*?گفت‌وگوهای این مسئله[^\\n]*\\n/,'').slice(0,%d));}return o.join('\\n')})()"%it.get('n',3500)})
    elif 'sess' in it:
        w({"eval":"(async()=>{const s=APP.ASSIST.cur();APP.go('dossier',s.id);await new Promise(r=>setTimeout(r,900));return document.querySelector('#main').innerText.slice(0,%d)})()"%it.get('n',5000)})
    elif 'today' in it:
        w({"eval":"(async()=>{APP.go('today');await new Promise(r=>setTimeout(r,900));return document.querySelector('#main').innerText.slice(0,%d)})()"%it.get('n',3000)})
    elif 'edit' in it:
        m,o,nw=it['edit']
        w({"eval":"(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const pn=document.querySelector('.as-panel');if(!pn||pn.hidden)APP.ASSIST.toggle(true);await W(800);const T=[...document.querySelectorAll('.as-mtools')].filter(x=>(x.parentElement.innerText||'').indexOf(%s)>=0);const w=T.pop();if(!w)return 'NO TOOLS';w.querySelector('.as-editb').click();await W(700);const ta=w.parentElement.querySelector('textarea')||document.querySelector('.as-edtx');if(!ta)return 'NO TA';const o=ta.value;ta.value=o.replace(%s,%s);ta.dispatchEvent(new Event('input',{bubbles:true}));if(ta.value===o)return 'NOT REPLACED '+o.slice(0,120);await W(300);const b=document.querySelector('.as-edsave');if(!b)return 'NO SAVE';b.click();await W(1500);return 'saved: '+ta.value.slice(0,200)})()"%(json.dumps(m,ensure_ascii=False),json.dumps(o,ensure_ascii=False),json.dumps(nw,ensure_ascii=False))})
    elif 'js' in it: w({"eval":it['js']})
    elif 'shot' in it: w({"shot":{"name":it['shot'],"full":True}})
print('ctls now',n)
