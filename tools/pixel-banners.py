"""Course banners drawn as simple pixel art, in the same spirit as Bit: a small grid, flat colours, no blur.

python3 tools/pixel-banners.py  ->  public/images/banner-*.png
Scenes are drawn on a 64 x 36 grid and scaled up 20x with nearest-neighbour, so every pixel stays a crisp square.
They follow the original painted banners: Python is a jungle temple with a big python, Java is a tavern with a
giant steaming cup. The "-dsa" versions (Speak Python, Speak Java) are the same scenes at night / dusk.
"""
import math
import random
from PIL import Image, ImageDraw

W, H = 64, 36
SCALE = 20
OUT = 'public/images/'


def save(img, name):
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(OUT + name, optimize=True)
    print('wrote', OUT + name)


def bands(d, colors, top, bottom):
    step = (bottom - top) / len(colors)
    for i, c in enumerate(colors):
        d.rectangle([0, int(top + i * step), W, int(top + (i + 1) * step)], fill=c)


# ---------------------------------------------------------------- Python: jungle temple + python
JUNGLE_DAY = dict(
    sky=[(214, 240, 170), (186, 228, 150), (160, 212, 132)], far=(98, 160, 92), mid=(58, 122, 70), near=(34, 88, 52),
    dark=(20, 56, 38), stone=(170, 166, 140), stone2=(128, 124, 104), door=(44, 40, 34), ground=(70, 120, 52),
    ground2=(50, 96, 44), snake=(250, 210, 64), snake2=(196, 150, 30), spot=(60, 50, 30), eye=(20, 20, 20),
    tongue=(230, 70, 70), vine=(40, 104, 56), light=(255, 250, 200), extra=None,
)
JUNGLE_NIGHT = dict(
    sky=[(22, 28, 64), (30, 40, 86), (40, 54, 104)], far=(30, 60, 82), mid=(24, 48, 66), near=(18, 36, 50),
    dark=(10, 22, 34), stone=(92, 102, 132), stone2=(66, 74, 104), door=(255, 200, 90), ground=(26, 60, 56),
    ground2=(18, 44, 44), snake=(124, 108, 255), snake2=(90, 76, 200), spot=(40, 30, 90), eye=(255, 236, 140),
    tongue=(255, 120, 140), vine=(30, 64, 72), light=(236, 240, 255), extra='night',
)


def jungle(p, seed=4):
    rnd = random.Random(seed)
    img = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(img)
    bands(d, p['sky'], 0, 26)
    if p['extra'] == 'night':
        d.ellipse([49, 3, 55, 9], fill=p['light'])            # moon
        d.ellipse([51, 3, 57, 9], fill=p['sky'][0])            # crescent bite
        for _ in range(14):
            d.point((rnd.randrange(W), rnd.randrange(12)), fill=p['light'])
    else:
        d.ellipse([46, -4, 62, 10], fill=p['light'])           # sun glow through the leaves
    # far canopy
    for x in range(-4, W, 7):
        d.ellipse([x, 6 + rnd.randint(-2, 2), x + 11, 18], fill=p['far'])
    # temple: stepped pyramid with a dark door
    for i, (w, h) in enumerate([(24, 4), (18, 4), (12, 4), (6, 3)]):
        y = 26 - (i + 1) * 4
        d.rectangle([32 - w // 2, y, 32 + w // 2 - 1, y + h], fill=p['stone'] if i % 2 == 0 else p['stone2'])
    d.rectangle([30, 20, 33, 26], fill=p['door'])
    # side trees
    for x, top in [(2, 4), (12, 9), (48, 8), (58, 3)]:
        d.rectangle([x + 3, top + 6, x + 4, 30], fill=p['dark'])
        d.ellipse([x - 2, top, x + 9, top + 9], fill=p['mid'])
        d.ellipse([x, top + 3, x + 7, top + 10], fill=p['near'])
    # hanging vines
    for x in (8, 20, 43, 54):
        ln = rnd.randint(5, 11)
        d.line([x, 0, x, ln], fill=p['vine'])
        d.point((x - 1, ln), fill=p['vine'])
    # ground
    d.rectangle([0, 27, W, H], fill=p['ground'])
    for x in range(0, W, 3):
        d.point((x + rnd.randint(0, 1), 27), fill=p['ground2'])
        d.point((x + 1, 28 + rnd.randint(0, 6)), fill=p['ground2'])
    # the python: a thick sine curve across the front, with spots, eye and tongue
    pts = [(x, round(31 - 3.2 * math.sin(x / 6.5))) for x in range(-2, 52)]
    for x, y in pts:
        d.rectangle([x, y - 1, x, y + 1], fill=p['snake'])
        d.point((x, y + 1), fill=p['snake2'])
        if x % 5 == 0:
            d.point((x, y), fill=p['spot'])
    hx, hy = pts[-1]
    d.rectangle([hx, hy - 2, hx + 3, hy + 1], fill=p['snake'])
    d.point((hx + 2, hy - 1), fill=p['eye'])
    d.line([hx + 4, hy, hx + 5, hy], fill=p['tongue'])
    d.point((hx + 6, hy - 1), fill=p['tongue'])
    d.point((hx + 6, hy + 1), fill=p['tongue'])
    if p['extra'] == 'night':
        for _ in range(10):   # fireflies
            d.point((rnd.randrange(W), rnd.randrange(14, 30)), fill=(214, 255, 140))
    return img


# ---------------------------------------------------------------- Java: tavern + giant steaming cup
TAVERN_WARM = dict(
    wall=(120, 70, 42), brick=(146, 88, 52), mortar=(92, 52, 32), beam=(64, 38, 24), window=(255, 206, 120),
    window2=(255, 236, 180), floor=(96, 60, 36), floor2=(78, 48, 30), cup=(244, 234, 214), cup2=(206, 192, 170),
    coffee=(70, 40, 24), steam=(255, 255, 255), shelf=(70, 42, 26), jar=(200, 120, 60), lamp=(255, 190, 90), extra=None,
)
TAVERN_DUSK = dict(
    wall=(62, 44, 82), brick=(78, 56, 102), mortar=(44, 30, 60), beam=(34, 24, 46), window=(124, 108, 255),
    window2=(190, 180, 255), floor=(52, 38, 66), floor2=(40, 30, 54), cup=(236, 230, 250), cup2=(196, 186, 226),
    coffee=(40, 24, 30), steam=(226, 222, 255), shelf=(36, 26, 48), jar=(255, 194, 51), lamp=(255, 194, 51), extra='dusk',
)


def tavern(p, seed=9):
    rnd = random.Random(seed)
    img = Image.new('RGB', (W, H), p['wall'])
    d = ImageDraw.Draw(img)
    # brick wall
    for row, y in enumerate(range(0, 27, 3)):
        off = 0 if row % 2 == 0 else 3
        for x in range(-off, W, 6):
            d.rectangle([x, y, x + 4, y + 1], fill=p['brick'])
        d.line([0, y + 2, W, y + 2], fill=p['mortar'])
    # beams
    d.rectangle([0, 0, W, 1], fill=p['beam'])
    for x in (0, 21, 42, 62):
        d.rectangle([x, 0, x + 1, 27], fill=p['beam'])
    # two arched windows
    for x in (6, 49):
        d.rectangle([x, 7, x + 8, 17], fill=p['window'])
        d.rectangle([x + 1, 5, x + 7, 7], fill=p['window'])
        d.line([x + 4, 5, x + 4, 17], fill=p['beam'])
        d.line([x, 12, x + 8, 12], fill=p['beam'])
        d.point((x + 2, 9), fill=p['window2'])
        d.point((x + 6, 14), fill=p['window2'])
    # shelf with jars
    d.rectangle([24, 9, 39, 9], fill=p['shelf'])
    for x in (25, 29, 33, 37):
        d.rectangle([x, 6, x + 1, 8], fill=p['jar'])
    # hanging lamp
    d.line([31, 1, 31, 3], fill=p['beam'])
    d.rectangle([30, 3, 32, 4], fill=p['lamp'])
    # floor
    d.rectangle([0, 27, W, H], fill=p['floor'])
    for y in range(29, H, 3):
        d.line([0, y, W, y], fill=p['floor2'])
    # giant cup in the middle
    d.rectangle([22, 17, 41, 31], fill=p['cup'])
    d.rectangle([22, 30, 41, 31], fill=p['cup2'])
    d.rectangle([40, 17, 41, 31], fill=p['cup2'])
    d.rectangle([23, 17, 40, 18], fill=p['coffee'])
    d.rectangle([42, 20, 45, 21], fill=p['cup'])
    d.rectangle([44, 21, 45, 26], fill=p['cup'])
    d.rectangle([42, 26, 45, 27], fill=p['cup'])
    d.rectangle([20, 32, 43, 33], fill=p['cup2'])   # saucer
    # steam
    for x0 in (26, 31, 36):
        for k, y in enumerate(range(15, 10, -2)):
            d.point((x0 + (1 if k % 2 else 0), y), fill=p['steam'])
    if p['extra'] == 'dusk':
        for _ in range(8):
            d.point((rnd.randrange(8, 14), rnd.randrange(7, 16)), fill=(255, 255, 255))
    return img


# ---------------------------------------------------------------- Web: a pixel city at sunset
def city(seed=3):
    rnd = random.Random(seed)
    img = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(img)
    bands(d, [(44, 26, 84), (72, 38, 112), (118, 52, 128), (176, 72, 120), (226, 108, 96), (250, 160, 90)], 0, 26)
    d.ellipse([36, 12, 47, 23], fill=(255, 214, 120))
    for _ in range(12):
        d.point((rnd.randrange(W), rnd.randrange(10)), fill=(255, 236, 200))
    x = 0
    while x < W:
        w = rnd.randint(5, 9)
        top = H - rnd.randint(8, 20)
        body = rnd.choice([(28, 22, 52), (36, 28, 66), (24, 30, 60)])
        d.rectangle([x, top, x + w - 1, H], fill=body)
        for wy in range(top + 2, H - 3, 3):
            for wx in range(x + 1, x + w - 1, 2):
                if rnd.random() < 0.4:
                    d.point((wx, wy), fill=rnd.choice([(255, 210, 110), (124, 108, 255)]))
        if rnd.random() < 0.3:
            d.line([x + w // 2, top - 3, x + w // 2, top], fill=body)
            d.point((x + w // 2, top - 4), fill=(255, 90, 90))
        x += w + rnd.randint(0, 1)
    d.rectangle([0, H - 2, W, H], fill=(18, 14, 34))
    return img


save(jungle(JUNGLE_DAY), 'banner-python.png')
save(jungle(JUNGLE_NIGHT), 'banner-python-dsa.png')
save(tavern(TAVERN_WARM), 'banner-java.png')
save(tavern(TAVERN_DUSK), 'banner-java-dsa.png')
save(city(), 'banner-web.png')
