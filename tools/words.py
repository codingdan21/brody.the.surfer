# words.py OUT.png ROW1 ROW2 : big words on their own white bar, black, sharp
import sys; from PIL import Image, ImageDraw, ImageFont
a=sys.argv[1:]; Y0=int(a[a.index('--y')+1]) if '--y' in a else 214; BG=(29,190,92,255) if '--green' in a else (255,255,255,255); FG=(255,255,255,255) if '--green' in a else (10,14,20,255); a=[x for i,x in enumerate(a) if x not in('--y','--green') and (i==0 or a[i-1]!='--y')]; out,*rows=a; im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im); size=112
while True:
    f=ImageFont.truetype('/home/claude/brody.the.surfer/fonts/Lilita.ttf',size)
    if max(d.textlength(r,font=f) for r in rows)<=920: break
    size-=2
h=int(size*1.36); y=Y0
for r in rows:
    w=d.textlength(r,font=f); d.rounded_rectangle((540-w/2-38,y+8,540+w/2+38,y+h+8),34,fill=(8,20,34,90)); y+=h-10
y=Y0
for r in rows:
    w=d.textlength(r,font=f); d.rounded_rectangle((540-w/2-38,y,540+w/2+38,y+h),34,fill=BG); y+=h-10
y=Y0
for r in rows: d.text((540,y+h/2),r,font=f,fill=FG,anchor='mm'); y+=h-10
im.save(out); print(out,size,'ends at y',y)
