"""python simulate.py : shows what goes out when, for the next 60 days. Posts nothing."""
import sys,io,contextlib,tempfile,pathlib;sys.path.insert(0,".")
import post,datetime as dt,collections
sent=[]
class R:
    ok=True;status_code=200;text="{}"
    def json(s): return {"request_id":"q"}
post.requests.post=lambda u,**k:(sent.append(k["data"]),R())[1]
TT=[0];post.find_profile=lambda:("default",["instagram","youtube"]+(["tiktok"] if TT[0] else []))
post.DONE=pathlib.Path(tempfile.mktemp());post.DONE.write_text(open("posted.json").read())
real=dt.datetime;per=collections.Counter()
for n in range(0,60):
    day=real.combine(dt.date.today(),dt.time())+dt.timedelta(days=n);TT[0]=n>=7  # pretends TikTok is connected in a week
    for h in ((9,17),(13,43)):
        class F(real):
            @classmethod
            def now(c,z=None): return real(day.year,day.month,day.day,*h,tzinfo=z)
        class M: datetime=F;date=dt.date;timedelta=dt.timedelta
        post.dt=M;k=len(sent)
        with contextlib.redirect_stdout(io.StringIO()): post.main(False,False)
        for x in sent[k:]:
            d=dict(x);per[day]+=1;print(day.strftime("%a %d.%m"),d["scheduled_date"][11:16],d["youtube_title"].split(" 🏄")[0],"|",",".join(v[:2] for a,v in x if a=="platform[]"),"|",d.get("first_comment","-")[:45])
print("most on one day:",max(per.values()))
