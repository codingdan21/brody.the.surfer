"""Caption picture for a finished film (Gary edit, 24 Dec): python3 tools/caption.py SIZE TOP writes /tmp/cap/cap.png; then lay it over the film with ffmpeg overlay. Change `lines`. 106 and 246 sit just under the channel name."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
W,H=1080,1920; F='/home/claude/brody.the.surfer/fonts/'
import glob; font=[f for f in glob.glob(F+'*') if 'ilita' in f][0]
lines=['That one friend','who thinks he nailed it']; size=int(sys.argv[1]); top=int(sys.argv[2])
f=ImageFont.truetype(font,size); im=Image.new('RGBA',(W,H),(0,0,0,0)); sh=Image.new('RGBA',(W,H),(0,0,0,0)); y=top
for l in lines:
    w=f.getlength(l); x=(W-w)/2; print(l,round(w),y)
    ImageDraw.Draw(sh).text((x,y+8),l,font=f,fill=(8,20,34,170),stroke_width=16,stroke_fill=(8,20,34,170)); ImageDraw.Draw(im).text((x,y),l,font=f,fill='white',stroke_width=11,stroke_fill=(12,28,46,255)); y+=int(size*1.06)
sh=sh.filter(ImageFilter.GaussianBlur(9)); Image.alpha_composite(sh,im).save('/tmp/cap/cap.png')
