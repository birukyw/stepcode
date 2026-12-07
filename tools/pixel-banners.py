"""Redraws the course banners as chunky pixel art (big square pixels, few colours), like Bit.

python3 tools/pixel-banners.py  ->  public/images/banner-*.png
Sources: public/images/python-hero.webp and java-card.webp. The Web banner is drawn from scratch.
"""
import random
from PIL import Image, ImageDraw, ImageEnhance

W, H = 88, 48           # the pixel grid: every source pixel becomes one big square
SCALE = 14              # 1232 x 672 output, so browsers never have to resample
COLORS = 20
OUT = 'public/images/'


def tint(im, rgb, amount, bright=1.0, sat=1.0):
    im = ImageEnhance.Brightness(im).enhance(bright)
    im = ImageEnhance.Color(im).enhance(sat)
    return Image.blend(im, Image.new('RGB', im.size, rgb), amount)


def pixelate(im, name, colors=COLORS):
    small = im.resize((W, H), Image.Resampling.BOX)
    small = ImageEnhance.Contrast(small).enhance(1.18)
    small = ImageEnhance.Color(small).enhance(1.15)
    small = small.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert('RGB')
    small.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(OUT + name, optimize=True)
    print('wrote', OUT + name)


def stars(im, n, seed, color=(255, 236, 170)):
    """Sprinkle single-pixel sparks after pixelating, on the small grid."""
    rnd = random.Random(seed)
    small = im.resize((W, H), Image.Resampling.BOX)
    for _ in range(n):
        x, y = rnd.randrange(W), rnd.randrange(H)
        small.putpixel((x, y), color)
    return small.resize(im.size, Image.Resampling.NEAREST)


py = Image.open(OUT + 'python-hero.webp').convert('RGB')
java = Image.open(OUT + 'java-card.webp').convert('RGB')

pixelate(py, 'banner-python.png')
pixelate(stars(tint(py, (20, 40, 110), 0.26, bright=0.82, sat=1.35), 26, 7, color=(214, 255, 140)), 'banner-python-dsa.png')
pixelate(java, 'banner-java.png')
pixelate(tint(java, (40, 34, 110), 0.2, bright=0.92, sat=1.3), 'banner-java-dsa.png')

# Web: a pixel city at sunset, drawn straight on the small grid.
rnd = random.Random(3)
web = Image.new('RGB', (W, H))
d = ImageDraw.Draw(web)
sky = [(44, 26, 84), (72, 38, 112), (118, 52, 128), (176, 72, 120), (226, 108, 96), (250, 160, 90)]
band = H * 0.7 / len(sky)
for i, c in enumerate(sky):
    d.rectangle([0, int(i * band), W, int((i + 1) * band) + 1], fill=c)
d.ellipse([W * 0.58, H * 0.36, W * 0.58 + 16, H * 0.36 + 16], fill=(255, 214, 120))
x = 0
while x < W:
    w = rnd.randint(6, 11)
    h = rnd.randint(10, 28)
    top = H - h
    body = rnd.choice([(28, 22, 52), (36, 28, 66), (24, 30, 60)])
    d.rectangle([x, top, x + w - 1, H], fill=body)
    for wy in range(top + 2, H - 3, 3):
        for wx in range(x + 2, x + w - 2, 3):
            if rnd.random() < 0.45:
                d.point((wx, wy), fill=rnd.choice([(255, 210, 110), (255, 236, 170), (124, 108, 255)]))
    if rnd.random() < 0.3:
        d.line([x + w // 2, top - 4, x + w // 2, top], fill=body)
        d.point((x + w // 2, top - 5), fill=(255, 90, 90))
    x += w + rnd.randint(0, 2)
d.rectangle([0, H - 3, W, H], fill=(18, 14, 34))
for _ in range(18):
    d.point((rnd.randrange(W), rnd.randrange(int(H * 0.3))), fill=(255, 236, 200))
web.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(OUT + 'banner-web.png', optimize=True)
print('wrote', OUT + 'banner-web.png')
