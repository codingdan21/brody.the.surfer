# Which sentences do we say in more than one film? python3 tools/same.py [new film ...] (run it on every script before the voices are ordered)
import sys,re,json,collections,pathlib; sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1])); import make
from playwright.sync_api import sync_playwright
plan=['m-foil','m-warm','m-barrel','m-five-away','m-i-also-surf','m-airport','m-judge','m-local']
posted=['ransom','shark','m-other-beach','secret-spot','m-didnt-see-you','m-spots','m-this-big','m-dear-santa','m-tiny-ding','m-tax','m-shark-scroll','m-wetsuit-s','m-naughty-list','m-empty-beach','m-ten-minutes','m-in-my-dreams','m-longer','m-first-wave','m-six-apps','m-note','m-line']+sys.argv[1:]
D={}
with sync_playwright() as p:
    b=make.browser(p)
    for f in posted+plan:
        try: ep=b.evaluate("async n=>{const e=await load(n);return {t:e.title||'',L:e.shots.flatMap(s=>(s.lines||[]).map(l=>Array.isArray(l)?[l[0],l[1]]:[l.who,l.text]))}}",f); D[f]=ep['L']
        except Exception as e: print(f,'FAIL',str(e)[:100])
norm=lambda t:re.sub(r"[^a-z0-9' ]",'',t.lower()).split()
g=collections.defaultdict(set)
for f,ls in D.items():
    for w0,t in ls:
        w=norm(t or '')
        for i in range(len(w)-3): g[' '.join(w[i:i+4])].add(f)
        if len(w)>=2: g['= '+' '.join(w)].add(f)
for k,v in sorted(g.items(),key=lambda x:-len(x[1])):
    if len(v)>1: print(len(v),k,sorted(v))
for f in D: print('##',f,collections.Counter(w for w,_ in D[f]).most_common(6))
