"""Draws assets/og-card.jpg (1200x630), the picture Discord and other apps show when the site's link is shared."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import sys
fonts = sys.argv[1] if len(sys.argv) > 1 else '/tmp/fnt'
W, H = 1200, 630
bg = Image.open('assets/bg-celestial-astrolabe.webp').convert('RGB')
s = max(W / bg.width, H / bg.height)
bg = bg.resize((round(bg.width * s), round(bg.height * s)), Image.LANCZOS)
bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
night = Image.new('RGB', (W, H), (7, 11, 20))
img = Image.blend(night, bg, 0.45)
# soft dark panel behind the text so it reads on small previews
shade = Image.new('L', (W, H), 0)
ImageDraw.Draw(shade).rectangle((520, 0, W, H), fill=150)
img = Image.composite(Image.new('RGB', (W, H), (7, 11, 20)), img, shade.filter(ImageFilter.GaussianBlur(60)))
em = Image.open('assets/emblem.webp').convert('RGBA')
em.thumbnail((470, 470), Image.LANCZOS)
glow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse((40, 60, 520, 570), fill=(212, 175, 100, 60))
img = Image.alpha_composite(img.convert('RGBA'), glow.filter(ImageFilter.GaussianBlur(70)))
img.alpha_composite(em, (60 + (470 - em.width) // 2, (H - em.height) // 2))
d = ImageDraw.Draw(img)
gold, soft = (236, 205, 130), (200, 208, 224)
big = ImageFont.truetype(f'{fonts}/cinzel.ttf', 64)
mid = ImageFont.truetype(f'{fonts}/cinzel.ttf', 34)
small = ImageFont.truetype(f'{fonts}/inter.ttf', 27)
d.text((585, 200), 'Midnight', font=big, fill=gold)
d.text((585, 272), 'Aetherium', font=big, fill=gold)
d.text((588, 352), 'PROPUGNACULUM', font=mid, fill=(214, 186, 120))
d.line((588, 410, 1090, 410), fill=(140, 115, 60), width=2)
d.text((588, 430), 'Game servers · Daily briefings', font=small, fill=soft)
d.text((588, 468), 'Homelab · Discord for friends', font=small, fill=soft)
img.convert('RGB').save('assets/og-card.jpg', quality=86, optimize=True, progressive=True)
print('assets/og-card.jpg', img.size)
