# Met l'icône de l'application aux couleurs de l'événement en cours (lancé chaque jour par GitHub Actions).
import json,re,datetime
html=open('index.html',encoding='utf-8').read()
plan=re.findall(r"\{ev:'([a-z]+)',type:'([a-z]+)',start:'(\d{4}-\d\d-\d\d)'\}",html[html.index('const EVENT_PLAN=['):][:3000])
today=datetime.date.today();cur=None
for i,(ev,ty,st) in enumerate(plan):
    d=datetime.date.fromisoformat(st);nx=datetime.date.fromisoformat(plan[i+1][2]) if i+1<len(plan) else None
    gap=(nx-d).days if nx else 99;days=3 if ty=='marchand' else 31 if ty=='anniv' else max(7,min(31,gap))
    if d<=today<d+datetime.timedelta(days=days): cur=ev
base=f'icon-{cur}' if cur else 'icon2'
m=json.load(open('manifest.json',encoding='utf-8'))
m['icons']=[{"src":f"{base}-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":f"{base}-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":f"{base}-mask-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]
json.dump(m,open('manifest.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
print('icône :',base)
