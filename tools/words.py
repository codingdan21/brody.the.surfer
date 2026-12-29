# words.py OUT.png ROW1 ROW2 : big words on their own white bar, black, sharp
import sys; from PIL import Image, ImageDraw, ImageFont
out,*rows=sys.argv[1:]; im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im); size=112
while True:
    f=ImageFont.truetype('/home/claude/brody.the.surfer/fonts/Lilita.ttf',size)
    if max(d.textlength(r,font=f) for r in rows)<=920: break
    size-=2
h=int(size*1.36); y=214
for r in rows:
    w=d.textlength(r,font=f); d.rounded_rectangle((540-w/2-38,y+8,540+w/2+38,y+h+8),34,fill=(8,20,34,90)); y+=h-10
y=214
for r in rows:
    w=d.textlength(r,font=f); d.rounded_rectangle((540-w/2-38,y,540+w/2+38,y+h),34,fill=(255,255,255,255)); y+=h-10
y=214
for r in rows: d.text((540,y+h/2),r,font=f,fill=(10,14,20,255),anchor='mm'); y+=h-10
im.save(out); print(out,size,'ends at y',y)
