"""Course banners as very simple pixel art, in the same spirit as Bit: one big icon, 4 flat colours, huge pixels.

python3 tools/pixel-banners.py  ->  public/images/banner-*.png
Each banner is drawn on a 32 x 18 grid and scaled up 40x with nearest-neighbour, so every pixel is a crisp square.
Python = a snake, Java = a steaming cup, Web = a browser window. The "-dsa" versions (Speak Python, Speak Java)
are the same icons at night.
"""
import math
from PIL import Image, ImageDraw

W, H = 32, 18
SCALE = 40
OUT = 'public/images/'


def save(img, name):
    img.resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(OUT + name, optimize=True)
    print('wrote', OUT + name)


def snake(bg, ground, body, eye, stars=None):
    img = Image.new('RGB', (W, H), bg)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 15, W, H], fill=ground)
    for x, y in stars or []:
        d.point((x, y), fill=eye)
    ys = {x: 8 + round(2.4 * math.sin((x - 5) / 3.0)) for x in range(5, 24)}
    for x, y in ys.items():
        top = y if x < 8 else y - 1                        # thin tail, chunky body
        d.rectangle([x, top, x, y + 1], fill=body)
    hy = ys[23]
    d.rectangle([24, hy - 2, 27, hy + 1], fill=body)       # a big square head
    d.point((26, hy - 1), fill=eye)                        # the eye
    return img


def cup(bg, table, white, coffee, steam):
    img = Image.new('RGB', (W, H), bg)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 15, W, H], fill=table)
    d.rectangle([11, 7, 19, 14], fill=white)               # the cup
    d.rectangle([12, 7, 18, 7], fill=coffee)               # coffee on top
    d.rectangle([20, 9, 21, 9], fill=white)                # the handle
    d.rectangle([21, 10, 21, 11], fill=white)
    d.rectangle([20, 12, 21, 12], fill=white)
    d.rectangle([9, 14, 21, 14], fill=white)               # the saucer
    for x in (12, 15, 18):                                 # three wisps of steam
        for k, y in enumerate((5, 4, 3, 2)):
            d.point((x + (k % 2), y), fill=steam)
    return img


def browser(bg, window, bar, mark):
    img = Image.new('RGB', (W, H), bg)
    d = ImageDraw.Draw(img)
    d.rectangle([7, 3, 24, 14], fill=window)
    d.rectangle([7, 3, 24, 4], fill=bar)
    for x in (9, 11, 13):
        d.point((x, 3), fill=mark)
    # "</>" in the middle of the page
    for x, y in [(13, 7), (12, 8), (11, 9), (12, 10), (13, 11)]:   # <
        d.point((x, y), fill=bar)
    for x, y in [(17, 7), (16, 8), (16, 9), (15, 10), (15, 11)]:   # /
        d.point((x, y), fill=mark)
    for x, y in [(18, 7), (19, 8), (20, 9), (19, 10), (18, 11)]:   # >
        d.point((x, y), fill=bar)
    return img


NIGHT_STARS = [(3, 2), (9, 4), (15, 1), (22, 3), (29, 2), (27, 6)]

save(snake(bg=(72, 178, 104), ground=(44, 128, 72), body=(255, 210, 63), eye=(27, 27, 27)), 'banner-python.png')
save(snake(bg=(29, 35, 80), ground=(21, 26, 61), body=(124, 108, 255), eye=(255, 210, 63), stars=NIGHT_STARS), 'banner-python-dsa.png')
save(cup(bg=(214, 128, 64), table=(122, 69, 33), white=(250, 240, 222), coffee=(74, 42, 23), steam=(250, 240, 222)), 'banner-java.png')
save(cup(bg=(59, 42, 92), table=(38, 27, 61), white=(250, 240, 222), coffee=(74, 42, 23), steam=(255, 210, 63)), 'banner-java-dsa.png')
save(browser(bg=(108, 92, 231), window=(250, 248, 255), bar=(29, 35, 80), mark=(255, 210, 63)), 'banner-web.png')
