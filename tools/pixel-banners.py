"""Course banners in Bit's style: chunky pixels, a few flat colours, and a dark outline around every object.

python3 tools/pixel-banners.py  ->  public/images/banner-*.png
Drawn on a 48 x 27 grid, scaled up 26x with nearest-neighbour so every pixel stays a crisp square.

  Learn Python   two pythons, one blue and one yellow, like the Python logo
  Speak Python   the same two pythons climbing a glowing binary tree at night
  Learn Java     a giant coffee mug used as a hot tub, with people bathing in it
  Speak Java     a stack of mugs (a stack!) with someone diving into the top one
  Learn Web      a browser window with </> and a cursor
"""
import math
from PIL import Image, ImageDraw

W, H = 48, 27
SCALE = 26
OUT = 'public/images/'
INK = (10, 11, 23)          # Bit's outline colour
WHITE = (255, 255, 255)


def save(img, name):
    img.convert('RGB').resize((W * SCALE, H * SCALE), Image.Resampling.NEAREST).save(OUT + name, optimize=True)
    print('wrote', OUT + name)


def stamp(base, draw, outline=True):
    """Draw one object on its own layer, give it a 1-pixel dark outline, and paste it onto the base."""
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    draw(ImageDraw.Draw(layer))
    if outline:
        a = layer.split()[3].load()
        px = layer.load()
        edge = []
        for y in range(H):
            for x in range(W):
                if a[x, y]:
                    continue
                if any(0 <= x + dx < W and 0 <= y + dy < H and a[x + dx, y + dy] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                    edge.append((x, y))
        for p in edge:
            px[p] = INK + (255,)
    base.alpha_composite(layer)


def sky(colors, stars=(), star=(255, 236, 170)):
    img = Image.new('RGBA', (W, H), colors[0] + (255,))
    d = ImageDraw.Draw(img)
    step = H / len(colors)
    for i, c in enumerate(colors):
        d.rectangle([0, int(i * step), W, int((i + 1) * step)], fill=c)
    for p in stars:
        d.point(p, fill=star)
    return img


# ------------------------------------------------------------------ snakes
def snake_path(points, body, belly, width=3):
    """A thick snake body along a polyline, with a darker belly line underneath."""
    def draw(d):
        d.line(points, fill=body, width=width, joint='curve')
        for (x0, y0), (x1, y1) in zip(points, points[1:]):
            d.line([(x0, y0 + 1), (x1, y1 + 1)], fill=belly, width=1)
        d.line(points, fill=body, width=1)
    return draw


def snake_head(x, y, body, facing):
    """A 5 x 4 head with a white eye (dark pupil, like Bit) and a red forked tongue."""
    def draw(d):
        d.rectangle([x, y, x + 4, y + 3], fill=body)
        ex = x + 3 if facing > 0 else x + 1
        d.point((ex, y + 1), fill=WHITE)
        tx = x + 5 if facing > 0 else x - 1
        d.point((tx, y + 2), fill=(230, 60, 70))
        d.point((tx + facing, y + 1), fill=(230, 60, 70))
        d.point((tx + facing, y + 3), fill=(230, 60, 70))
    return draw


def pupil(img, x, y):
    img.putpixel((x, y), INK + (255,))


BLUE, BLUE2 = (58, 112, 204), (38, 80, 160)
YEL, YEL2 = (255, 216, 77), (214, 160, 20)


def wave(x0, x1, y, amp, period, phase=0.0):
    return [(x, round(y + amp * math.sin((x + phase) / period))) for x in range(x0, x1 + 1, 2)]


def learn_python():
    img = sky([(150, 224, 160), (126, 210, 142), (104, 196, 126)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 22, W, H], fill=(64, 150, 90))                       # grass
    for x in range(1, W, 4):
        d.point((x, 21), fill=(64, 150, 90))
    # a few leafy bushes
    for bx in (3, 40):
        stamp(img, lambda dd, bx=bx: dd.ellipse([bx, 15, bx + 6, 22], fill=(52, 140, 78)))
    # blue python on top, heading right; yellow python below, heading left (like the logo)
    top = wave(8, 32, 8, 2.2, 3.2)
    stamp(img, snake_path(top, BLUE, BLUE2))
    stamp(img, snake_head(top[-1][0] + 1, top[-1][1] - 2, BLUE, 1))
    pupil(img, top[-1][0] + 5, top[-1][1] - 1)
    low = wave(15, 39, 16, 2.2, 3.2, phase=3.0)
    stamp(img, snake_path(low, YEL, YEL2))
    stamp(img, snake_head(low[0][0] - 5, low[0][1] - 2, YEL, -1))
    pupil(img, low[0][0] - 5, low[0][1] - 1)
    return img


def speak_python():
    stars = [(2, 2), (7, 5), (13, 1), (30, 2), (37, 5), (44, 2), (46, 9), (4, 10), (19, 2)]
    img = sky([(18, 22, 56), (26, 32, 74), (36, 44, 96)], stars)
    d = ImageDraw.Draw(img)
    d.ellipse([40, 1, 45, 6], fill=(255, 240, 200))                      # moon
    d.rectangle([0, 23, W, H], fill=(20, 26, 60))
    # a binary tree of glowing nodes: root, two children, four leaves
    nodes = [(23, 3), (14, 9), (32, 9), (9, 15), (18, 15), (28, 15), (37, 15)]
    edges = [(0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (2, 6)]
    for a_, b_ in edges:
        (x0, y0), (x1, y1) = nodes[a_], nodes[b_]
        d.line([(x0 + 1, y0 + 1), (x1 + 1, y1 + 1)], fill=(150, 160, 214), width=1)
    # the pythons crawl in from both sides along the ground and rear up towards the tree
    left = [(2, 24), (5, 22), (8, 23), (11, 21)]
    stamp(img, snake_path(left, BLUE, BLUE2))
    stamp(img, snake_head(11, 17, BLUE, 1))
    pupil(img, 15, 18)
    right = [(47, 24), (43, 22), (39, 23), (36, 21)]
    stamp(img, snake_path(right, YEL, YEL2))
    stamp(img, snake_head(32, 17, YEL, -1))
    pupil(img, 32, 18)
    glow = [(255, 255, 255), (124, 108, 255), (124, 108, 255), (255, 216, 77), (126, 240, 216), (126, 240, 216), (255, 216, 77)]
    for (x, y), c in zip(nodes, glow):
        stamp(img, lambda dd, x=x, y=y, c=c: dd.rectangle([x, y, x + 2, y + 2], fill=c))
    return img


# ------------------------------------------------------------------ mugs and bathers
CREAM, CREAM2 = (250, 242, 226), (214, 200, 178)
COFFEE = (110, 62, 34)
SKINS = [(255, 214, 170), (196, 136, 96), (120, 78, 50)]
HAIR = [(70, 40, 20), (20, 20, 24), (230, 180, 60)]


def mug(x, y, w, h, coffee=True, handle=True):
    def draw(d):
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=CREAM)
        d.rectangle([x + w - 2, y + 1, x + w - 1, y + h - 1], fill=CREAM2)        # shade on the right
        if coffee:
            d.rectangle([x + 1, y, x + w - 2, y + 1], fill=COFFEE)
        if handle:
            top, bottom = (y + 1, y + h - 2) if h < 8 else (y + 2, y + h - 3)
            d.rectangle([x + w, top, x + w + 2, top], fill=CREAM)
            d.rectangle([x + w + 2, top, x + w + 2, bottom], fill=CREAM)
            d.rectangle([x + w, bottom, x + w + 2, bottom], fill=CREAM)
    return draw


def bather(x, y, skin, hair, wave_arm=False):
    """A 4 x 4 head poking out of the coffee, hair on top, and an arm waving if asked."""
    def draw(d):
        d.rectangle([x, y, x + 4, y + 3], fill=skin)
        d.rectangle([x, y, x + 4, y], fill=hair)
        if wave_arm:
            d.rectangle([x + 5, y - 2, x + 5, y + 2], fill=skin)
    return draw


def face(img, x, y):
    """Two dark eyes on a 4 x 4 head."""
    img.putpixel((x + 1, y + 2), INK + (255,))
    img.putpixel((x + 3, y + 2), INK + (255,))


def steam(img, xs, top, bottom, color=(255, 255, 255)):
    d = ImageDraw.Draw(img)
    for x in xs:
        for k, y in enumerate(range(bottom, top - 1, -1)):
            d.point((x + (1 if (k // 2) % 2 else 0), y), fill=color)


def learn_java():
    img = sky([(232, 140, 70), (220, 122, 58), (206, 108, 48)])
    d = ImageDraw.Draw(img)
    for y in range(3, 22, 5):                                       # wooden planks behind
        d.line([0, y, W, y], fill=(196, 98, 42))
    d.rectangle([0, 23, W, H], fill=(120, 66, 30))
    stamp(img, mug(11, 11, 24, 12))                                 # the hot tub
    heads = [(13, 7), (20, 8), (27, 7)]
    for i, (bx, by) in enumerate(heads):
        stamp(img, bather(bx, by, SKINS[i], HAIR[i], wave_arm=(i == 2)))
        face(img, bx, by)
    d.rectangle([12, 11, 33, 12], fill=COFFEE)                      # coffee up to their chins
    steam(img, [16, 24, 31], 0, 5)
    return img


def speak_java():
    stars = [(3, 2), (9, 4), (15, 1), (24, 3), (31, 1), (44, 4), (46, 1), (38, 9), (5, 12)]
    img = sky([(36, 26, 66), (52, 36, 88), (70, 46, 104)], stars)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 24, W, H], fill=(30, 22, 54))
    # a stack of mugs: the newest one on top is the only one you can reach (last in, first out)
    for i in range(3):
        stamp(img, mug(10, 19 - i * 5, 11, 5, coffee=(i == 2), handle=False))
    # a ladder and a diving board on the right
    wood = (176, 130, 84)
    stamp(img, lambda dd: (dd.rectangle([33, 9, 33, 23], fill=wood), dd.rectangle([36, 9, 36, 23], fill=wood),
                           [dd.rectangle([33, y, 36, y], fill=wood) for y in range(11, 23, 3)],
                           dd.rectangle([24, 8, 36, 8], fill=(230, 180, 90))))
    # the diver: hands first, head, swimsuit, legs, flying from the board down to the top mug
    stamp(img, lambda dd: (dd.point((17, 6), fill=SKINS[1]),
                           dd.rectangle([18, 4, 19, 5], fill=SKINS[1]),            # head
                           dd.rectangle([20, 3, 21, 4], fill=(70, 140, 230)),      # swimsuit
                           dd.rectangle([22, 2, 23, 2], fill=SKINS[1]),            # legs
                           dd.point((24, 1), fill=SKINS[1])))
    for x, y in ((26, 4), (27, 2), (25, 6)):                        # motion lines
        d.point((x, y), fill=(255, 255, 255))
    steam(img, [13, 18], 6, 7, color=(255, 216, 77))
    return img


# ------------------------------------------------------------------ web
def learn_web():
    img = sky([(116, 98, 240), (108, 92, 231), (98, 82, 216)])
    d = ImageDraw.Draw(img)

    def window(dd):
        dd.rectangle([10, 4, 37, 21], fill=(250, 248, 255))
        dd.rectangle([10, 4, 37, 6], fill=(29, 35, 80))
    stamp(img, window)
    for x, c in ((12, (255, 96, 96)), (14, (255, 216, 77)), (16, (90, 210, 120))):
        d.point((x, 5), fill=c)
    glyph = {'<': [(2, 0), (1, 1), (0, 2), (1, 3), (2, 4)], '/': [(2, 0), (2, 1), (1, 2), (0, 3), (0, 4)], '>': [(0, 0), (1, 1), (2, 2), (1, 3), (0, 4)]}
    for gx, ch, col in ((17, '<', (29, 35, 80)), (22, '/', (124, 108, 255)), (27, '>', (29, 35, 80))):
        for dx, dy in glyph[ch]:
            d.point((gx + dx, 10 + dy), fill=col)
    # a pixel cursor
    stamp(img, lambda dd: dd.polygon([(31, 15), (31, 21), (33, 19), (35, 21), (35, 20), (34, 18), (36, 18)], fill=WHITE))
    return img


def save_both(img, name):
    """The card banner, plus a wide version for the course page header: the scene on the right,
    and the background (taken from the scene's empty left column) stretched out behind the title."""
    save(img, name + '.png')
    wide = Image.new('RGBA', (W * 2, H))
    for y in range(H):
        c = img.getpixel((0, y))
        for x in range(W):
            wide.putpixel((x, y), c)
    wide.alpha_composite(img, (W, 0))
    wide.convert('RGB').resize((W * 2 * SCALE, H * SCALE), Image.Resampling.NEAREST).save(OUT + name + '-wide.png', optimize=True)


save_both(learn_python(), 'banner-python')
save_both(speak_python(), 'banner-python-dsa')
save_both(learn_java(), 'banner-java')
save_both(speak_java(), 'banner-java-dsa')
save_both(learn_web(), 'banner-web')
