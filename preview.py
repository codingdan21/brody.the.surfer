"""python preview.py EPISODE t1 t2 ... -> out/preview.png, a contact sheet for checking (speech timing is estimated)"""
import sys, base64, io, threading, http.server, functools, time, os
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT=Path(__file__).parent
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);pg=b.new_page();pg.on("console",lambda m:print("console:",m.text[:300]) if m.type=="error" else 0);pg.on("pageerror",lambda e:print("ERR",e))
    pg.goto(f"http://127.0.0.1:{srv.server_port}/web/index.html");pg.wait_for_function("!!window.frame")
    ep=pg.evaluate("n=>load(n)",sys.argv[1]);plan=[];tot=0
    import make
    plan,_=make.plan_audio(ep);tot=sum(x['frames'] for x in plan)/30
    n=pg.evaluate("p=>start(p)",plan);[print("HOOK:",x) for x in make.hook_check(ep,plan)] if ep.get("nr",0)>21 else 0;[print("CRAFT:",x) for x in make.craft_check(ep,plan)];print("len",n/30,[(round(sum(y["frames"] for y in plan[:i])/30,1)) for i,x in enumerate(plan)])
    (ROOT/"out").mkdir(exist_ok=True);ims=[];want=[float(x) for x in sys.argv[2:]] or [(sum(y['frames'] for y in plan[:i])+x['frames']*.72)/30 for i,x in enumerate(plan)]
    t0=time.time();k=0
    for t in want:
        e=round(t*30)
        f=pg.evaluate("""([a,e])=>{let r;for(let i=a;i<=e;i+=(e-i>30?6:3))r=frame(Math.min(i,e));return frame(e)}""",[max(k,e-45),min(e,n-1)]);k=e
        ims.append(Image.open(io.BytesIO(base64.b64decode(f.split(",")[1]))).resize((300,533)))
    print("sec",time.time()-t0)
    c=min(len(ims),6);r=-(-len(ims)//c);S=Image.new("RGB",(300*c,533*r))
    for i,m in enumerate(ims):S.paste(m,(i%c*300,i//c*533))
    S.save(str(ROOT/"out"/"preview.png"))
