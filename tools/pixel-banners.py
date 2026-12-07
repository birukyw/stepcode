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


# ------------------------------------------------------------------ wizard snakes
BLUE, BLUE2 = (58, 112, 204), (38, 80, 160)
YEL, YEL2 = (255, 216, 77), (214, 160, 20)
HAT_BLUE, HAT_YEL = (92, 60, 190), (36, 96, 70)
STAR = (255, 236, 120)


def pupil(img, x, y):
    img.putpixel((x, y), INK + (255,))


def wizard_snake(img, x, ground, body, belly, facing, hat, hat_height=4, tall=False):
    """A snake rearing up like a cobra, tail tapering along the ground, a round head with a white eye
    and one tiny fang, and a pointy wizard hat. facing = 1 looks right, -1 looks left."""
    f = facing
    P = lambda dx, dy: (x + f * dx, ground + dy)

    def body_draw(d):
        d.line([P(-10, 0), P(-7, 0)], fill=body, width=1)                     # the tail tip: thin
        d.line([P(-7, 0), P(-4, -1)], fill=body, width=2)
        spine = [P(-4, -1), P(-1, -1), P(1, -3), P(1, -6), P(-1, -8), P(0, -10), P(1, -11)]
        d.line(spine, fill=body, width=3, joint='curve')
        for (x0, y0), (x1, y1) in zip(spine, spine[1:]):
            d.line([(x0, y0 + 1), (x1, y1 + 1)], fill=belly, width=1)         # darker belly line
        d.line(spine, fill=body, width=1)
        # head: 6 x 4 with the top corners cut off, so it is round
        hx0, hx1 = sorted((P(0, 0)[0], P(6, 0)[0]))
        d.rectangle([hx0, ground - 14, hx1, ground - 11], fill=body)
        for cx in (hx0, hx1):
            d.point((cx, ground - 14), fill=(0, 0, 0, 0))
        d.point((P(6, 0)[0], ground - 11), fill=(0, 0, 0, 0))                 # rounded snout
    stamp(img, body_draw)
    img.putpixel((P(5, 0)[0], ground - 10), WHITE + (255,))                    # one tiny fang
    img.putpixel((P(3, 0)[0], ground - 13), WHITE + (255,))                    # eye white
    pupil(img, P(4, 0)[0], ground - 13)                                         # pupil, looking ahead

    def hat_draw(d):
        top = ground - 15
        d.rectangle([min(P(-1, 0)[0], P(6, 0)[0]), top, max(P(-1, 0)[0], P(6, 0)[0]), top], fill=hat)   # brim
        for k in range(hat_height):
            w = max(0, 2 - k // 2)
            lean = -f * (k // 2)                                                # the tip bends backwards
            cx = P(2, 0)[0] + lean + (0 if f > 0 else 1)
            d.rectangle([cx - w, top - 1 - k, cx + w - (1 if w else 0), top - 1 - k], fill=hat)
    stamp(img, hat_draw)
    star_x = P(2, 0)[0] + (0 if f > 0 else 1)
    img.putpixel((star_x, ground - 17), STAR + (255,))


def spellbook(img, x, y):
    def draw(d):
        d.rectangle([x, y, x + 9, y + 3], fill=(250, 242, 226))
        d.rectangle([x + 4, y, x + 5, y + 3], fill=(214, 200, 178))            # the spine
        d.rectangle([x - 1, y + 4, x + 10, y + 4], fill=(140, 60, 40))         # the cover underneath
    stamp(img, draw)
    d = ImageDraw.Draw(img)
    for ly in (y + 1, y + 2):
        d.line([x + 1, ly, x + 3, ly], fill=(150, 140, 130))
        d.line([x + 6, ly, x + 8, ly], fill=(150, 140, 130))


def sparkle(img, x, y, c=STAR):
    d = ImageDraw.Draw(img)
    for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
        d.point((x + dx, y + dy), fill=c)


def learn_python():
    """Two apprentice wizard snakes reading a spellbook together."""
    img = sky([(150, 224, 160), (126, 210, 142), (104, 196, 126)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 23, W, H], fill=(64, 150, 90))
    for x in range(1, W, 4):
        d.point((x, 22), fill=(64, 150, 90))
    wizard_snake(img, 12, 22, BLUE, BLUE2, 1, HAT_BLUE)
    wizard_snake(img, 35, 22, YEL, YEL2, -1, HAT_YEL)
    spellbook(img, 19, 18)
    # the spell rising out of the open book: >>> with sparkles around it
    for gx in (20, 23, 26):
        for dx, dy in ((0, 0), (1, 1), (0, 2)):
            d.point((gx + dx, 13 + dy), fill=WHITE)
    sparkle(img, 24, 9)
    d.point((20, 10), fill=STAR)
    d.point((28, 11), fill=STAR)
    d.point((27, 7), fill=WHITE)
    return img


def speak_python():
    """The same two snakes, now master wizards with tall hats and staffs, conjuring a glowing binary tree."""
    stars = [(2, 2), (16, 3), (31, 2), (36, 6), (44, 13), (46, 3), (3, 13), (13, 15), (34, 16)]
    img = sky([(18, 22, 56), (26, 32, 74), (36, 44, 96)], stars)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 23, W, H], fill=(20, 26, 60))
    nodes = [(23, 2), (18, 7), (28, 7), (20, 12), (26, 12)]
    for a_, b_ in [(0, 1), (0, 2), (1, 3), (2, 4)]:
        (x0, y0), (x1, y1) = nodes[a_], nodes[b_]
        d.line([(x0 + 1, y0 + 1), (x1 + 1, y1 + 1)], fill=(150, 160, 214), width=1)
    glow = [(255, 255, 255), (124, 108, 255), (124, 108, 255), (126, 240, 216), (255, 216, 77)]
    for (x, y), c in zip(nodes, glow):
        stamp(img, lambda dd, x=x, y=y, c=c: dd.rectangle([x, y, x + 2, y + 2], fill=c))
    # staffs with glowing orbs, planted in front of each wizard
    for sx, orb in ((18, (126, 240, 216)), (29, (255, 216, 77))):
        stamp(img, lambda dd, sx=sx, orb=orb: (dd.rectangle([sx, 17, sx, 23], fill=(150, 100, 60)), dd.rectangle([sx - 1, 15, sx + 1, 16], fill=orb)))
    for k in range(3):                                                         # magic drifting up to the tree
        d.point((18, 13 - k), fill=(126, 240, 216)) if k < 2 else None
        d.point((29, 13 - k), fill=(255, 216, 77)) if k < 2 else None
    wizard_snake(img, 7, 22, BLUE, BLUE2, 1, (60, 40, 140), hat_height=6)
    wizard_snake(img, 40, 22, YEL, YEL2, -1, (30, 80, 60), hat_height=6)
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


FONT = {   # 3 x 5 pixel letters
    'I': ['###', '.#.', '.#.', '.#.', '###'],
    'J': ['..#', '..#', '..#', '#.#', '.#.'],
    'A': ['.#.', '#.#', '###', '#.#', '#.#'],
    'V': ['#.#', '#.#', '#.#', '#.#', '.#.'],
}
HEART = ['.#.#.', '#####', '#####', '.###.', '..#..']


def pixel_text(img, x, y, text, color):
    for ch in text:
        for dy, row in enumerate(FONT[ch]):
            for dx, c in enumerate(row):
                if c == '#':
                    img.putpixel((x + dx, y + dy), color + (255,))
        x += 4


def heart(img, x, y, color=(226, 52, 72)):
    for dy, row in enumerate(HEART):
        for dx, c in enumerate(row):
            if c == '#':
                img.putpixel((x + dx, y + dy), color + (255,))


def learn_java():
    """A giant coffee mug used as a hot tub, with "I <3 JAVA" printed on it like the I <3 NY shirts."""
    img = sky([(232, 140, 70), (220, 122, 58), (206, 108, 48)])
    d = ImageDraw.Draw(img)
    for y in range(3, 22, 5):                                       # wooden planks behind
        d.line([0, y, W, y], fill=(196, 98, 42))
    d.rectangle([0, 24, W, H], fill=(120, 66, 30))
    stamp(img, mug(11, 9, 24, 15))                                  # the hot tub
    heads = [(13, 5), (20, 6), (27, 5)]
    for i, (bx, by) in enumerate(heads):
        stamp(img, bather(bx, by, SKINS[i], HAIR[i], wave_arm=(i == 2)))
        face(img, bx, by)
    d.rectangle([12, 9, 33, 10], fill=COFFEE)                       # coffee up to their chins
    # printed on the mug: I <3 on the first line, JAVA on the second
    ink = (29, 35, 80)
    pixel_text(img, 17, 12, 'I', ink)
    heart(img, 21, 12)
    pixel_text(img, 15, 18, 'JAVA', ink)
    steam(img, [16, 24, 31], 0, 3)
    return img


def speak_java():
    stars = [(3, 2), (9, 4), (15, 1), (24, 3), (31, 1), (44, 4), (46, 1), (38, 9), (5, 12)]
    img = sky([(36, 26, 66), (52, 36, 88), (70, 46, 104)], stars)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 24, W, H], fill=(30, 22, 54))
    # a stack of mugs: the newest one on top is the only one you can reach (last in, first out)
    for i in range(3):
        stamp(img, mug(10, 19 - i * 5, 11, 5, coffee=(i == 2), handle=(i == 2)))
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
