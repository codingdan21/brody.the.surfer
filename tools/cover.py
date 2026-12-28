"""The cover (28 Dec 2026, Daniel, 14:14: "Watch Instagram bau Ronny videos. Instagram is different to YouTube"): the title does not sit in the film, it sits on the cover. Two rows in yellow at the top, one line from the film at the bottom, faces in between.
python3 tools/cover.py PICTURE.png NAME "CAN YOU MAKE|IT LONGER?" "THAT'S A|CHIHUAHUA."     -> studio/covers/NAME.jpg (1080 x 1920; everything important lies between y 250 and y 1670, because the profile shows 3:4)"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parent.parent; src, name, title, quote = sys.argv[1:5]; im = Image.open(src).convert("RGB").resize((1080, 1920), Image.LANCZOS); d = ImageDraw.Draw(im)
def rows(text, y, size, fill, wide, gap):
    for s in text.split("|"):
        z = size
        while (f := ImageFont.truetype(str(ROOT / "fonts" / "Lilita.ttf"), z)).getlength(s) > wide: z -= 4
        d.text((540, y + 7), s, font=f, fill="#0c1c2e", stroke_width=round(z * .125), stroke_fill="#0c1c2e", anchor="ma"); d.text((540, y), s, font=f, fill=fill, stroke_width=round(z * .105), stroke_fill="#0c1c2e", anchor="ma"); d.text((540, y), s, font=f, fill=fill, anchor="ma"); y += round(z * gap)
rows(title, 268, 176, "#ffd23c", 930, 1.02); q = quote.split("|"); rows("|".join([("\u201c" if i == 0 else "") + s + ("\u201d" if i == len(q) - 1 else "") for i, s in enumerate(q)]), 1640 - 112 * len(q), 108, "#ffffff", 900, 1.04)
out = ROOT / "studio" / "covers" / f"{name}.jpg"; out.parent.mkdir(exist_ok=True); im.save(out, quality=92); print(out, out.stat().st_size)
