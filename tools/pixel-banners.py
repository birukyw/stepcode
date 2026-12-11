"""Course banners in Bit's style: chunky pixels, a few flat colours, and a dark outline around every object.

python3 tools/pixel-banners.py  ->  public/images/banner-*.png
Drawn on a 48 x 27 grid, scaled up 26x with nearest-neighbour so every pixel stays a crisp square.

  Learn Python   two pythons, one blue and one yellow, like the Python logo
  Speak Python   the same two pythons climbing a glowing binary tree at night
  Learn Java     a giant coffee mug used as a hot tub, with people bathing in it
  Speak Java     a stack of mugs (a stack!) with someone diving into the top one
  Learn Web      a spider (web!) lowering the last piece of a page into a browser window
  Speak Web      the spider at the centre of a web that joins a laptop, a phone and a server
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


# ------------------------------------------------------------------ pythons
BLUE, BLUE2 = (58, 112, 204), (38, 80, 160)
YEL, YEL2 = (255, 216, 77), (214, 160, 20)
SHELL, SHELL2 = (250, 244, 228), (214, 204, 182)
STAR = (255, 236, 120)


def pupil(img, x, y):
    img.putpixel((x, y), INK + (255,))


def snake_head(img, x, y, color, spot, facing=1):
    """A round 6 x 4 head in Bit's style: white eye with a dark pupil and one tiny white fang."""
    def draw(d):
        d.rectangle([x, y, x + 5, y + 3], fill=color)
        d.point((x, y), fill=(0, 0, 0, 0))
        d.point((x + 5, y), fill=(0, 0, 0, 0))
        d.point((x + (5 if facing > 0 else 0), y + 3), fill=(0, 0, 0, 0))     # rounded snout
        d.point((x + (1 if facing > 0 else 4), y + 2), fill=spot)             # a spot on the cheek
    stamp(img, draw)
    ex = x + (3 if facing > 0 else 2)
    img.putpixel((ex, y + 1), WHITE + (255,))
    pupil(img, ex + facing, y + 1)
    img.putpixel((x + (4 if facing > 0 else 1), y + 4), WHITE + (255,))      # the fang


def learn_python():
    """A baby python hatching from its egg and saying its very first word."""
    img = sky([(196, 232, 255), (214, 238, 250), (255, 232, 196)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 23, W, H], fill=(96, 180, 100))
    for x in range(1, W, 3):
        d.point((x, 22), fill=(96, 180, 100))
    # the nest
    stamp(img, lambda dd: dd.ellipse([13, 18, 32, 24], fill=(150, 98, 52)))
    for x in range(14, 32, 3):
        d.point((x, 20), fill=(112, 70, 34))
        d.point((x + 1, 22), fill=(184, 128, 70))
    # the bottom half of the egg, with a zigzag crack along the top
    def egg(dd):
        dd.ellipse([17, 10, 28, 22], fill=SHELL)
        for x in range(17, 29):
            top = 13 + (x % 2)
            dd.rectangle([x, 9, x, top], fill=(0, 0, 0, 0))
        dd.rectangle([26, 15, 27, 20], fill=SHELL2)
    # the hatchling: yellow with blue spots, neck rising out of the shell
    stamp(img, lambda dd: dd.rectangle([21, 9, 23, 14], fill=YEL))
    snake_head(img, 20, 5, YEL, BLUE, 1)
    stamp(img, egg)
    d.point((22, 11), fill=BLUE)
    # the lid of the shell, lying on the grass
    def lid(dd):
        dd.ellipse([33, 19, 40, 25], fill=SHELL)
        for x in range(33, 41):
            dd.rectangle([x, 19 + (x % 2), x, 19 + (x % 2)], fill=(0, 0, 0, 0))
    stamp(img, lid)
    # a speech bubble: "HI!"
    def bubble(dd):
        dd.rectangle([29, 1, 41, 7], fill=WHITE)
        dd.point((29, 1), fill=(0, 0, 0, 0)); dd.point((41, 1), fill=(0, 0, 0, 0))
        dd.point((29, 7), fill=(0, 0, 0, 0)); dd.point((41, 7), fill=(0, 0, 0, 0))
        dd.rectangle([28, 7, 29, 8], fill=WHITE)                                  # the tail, pointing at the baby
    stamp(img, bubble)
    pixel_text(img, 31, 2, 'HI!', (29, 35, 80))
    for x, y in ((6, 4), (10, 9), (44, 12), (3, 14)):
        d.point((x, y), fill=WHITE)
    return img


def speak_python():
    """The grown-up python, whose body is a linked list: node boxes chained together, gliding through the night."""
    stars = [(2, 2), (9, 5), (15, 1), (22, 4), (30, 2), (37, 6), (44, 3), (46, 9), (5, 9), (26, 8)]
    img = sky([(18, 22, 56), (24, 30, 70), (32, 40, 88)], stars)
    d = ImageDraw.Draw(img)
    for x in range(0, W, 4):                                                    # a faint grid floor
        for y in range(21, H, 3):
            d.point((x, y), fill=(44, 54, 110))
    d.ellipse([39, 1, 44, 6], fill=(255, 240, 200))
    nodes = [(5, 16), (12, 13), (19, 16), (26, 13), (33, 16)]
    # one snake body running through every node, from a thin tail to the neck
    centres = [(x + 2, y + 2) for x, y in nodes]
    def body(dd):
        dd.line([(1, 19), centres[0]], fill=BLUE2, width=1)
        dd.line(centres + [(39, 14), (40, 12)], fill=BLUE2, width=3, joint='curve')
    stamp(img, body)
    for (x0, y0), (x1, y1) in zip(centres, centres[1:]):                  # little arrows: node -> next node
        mx, my = (x0 + x1) // 2, (y0 + y1) // 2
        d.point((mx, my), fill=(230, 236, 255))
    for k, (x, y) in enumerate(nodes):
        c, c2 = (BLUE, BLUE2) if k % 2 == 0 else (YEL, YEL2)
        stamp(img, lambda dd, x=x, y=y, c=c: dd.rectangle([x, y, x + 4, y + 4], fill=c))
        d.rectangle([x + 3, y + 1, x + 3, y + 3], fill=c2)                        # the "next" pointer part
        d.point((x + 1, y + 2), fill=WHITE)                                       # the value
    snake_head(img, 38, 8, BLUE, YEL, 1)
    for x, y in ((45, 10), (46, 13)):                                             # speed lines
        d.point((x, y), fill=WHITE)
    return img


# ------------------------------------------------------------------ mugs and bathers
CREAM, CREAM2 = (250, 242, 226), (214, 200, 178)
COFFEE = (110, 62, 34)
SKINS = [(255, 214, 170), (196, 136, 96), (120, 78, 50)]
HAIR = [(70, 40, 20), (20, 20, 24), (230, 180, 60)]


def mug(x, y, w, h, coffee=True, handle=True, side='right', big=False, coffee_rows=2):
    def draw(d):
        d.rectangle([x, y, x + w - 1, y + h - 1], fill=CREAM)
        d.rectangle([x + w - 2, y + 1, x + w - 1, y + h - 1], fill=CREAM2)        # shade on the right
        if coffee:
            d.rectangle([x + 1, y, x + w - 2, y + coffee_rows - 1], fill=COFFEE)
        if handle:
            t = 2 if big else 1                                                  # thickness of the loop
            reach = 4 if big else 3                                              # how far it sticks out
            top, bottom = (y + 1, y + h - 2) if h < 8 else (y + 2, y + h - 3)
            x0, x1 = (x + w, x + w + reach - 1) if side == 'right' else (x - reach, x - 1)
            d.rectangle([x0, top, x1, top], fill=CREAM)                          # top bar
            d.rectangle([x0, bottom, x1, bottom], fill=CREAM)                    # bottom bar
            ox = (x1 - t + 1, x1) if side == 'right' else (x0, x0 + t - 1)
            d.rectangle([ox[0], top, ox[1], bottom], fill=CREAM)                 # the outer side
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
    'H': ['#.#', '#.#', '###', '#.#', '#.#'],
    '!': ['.#.', '.#.', '.#.', '...', '.#.'],
    'C': ['###', '#..', '#..', '#..', '###'],
    '+': ['...', '.#.', '###', '.#.', '...'],
    'G': ['###', '#..', '#.#', '#.#', '###'],
    'O': ['###', '#.#', '#.#', '#.#', '###'],
    'S': ['###', '#..', '###', '..#', '###'],
    'Q': ['.#.', '#.#', '#.#', '#.#', '.##'],
    'L': ['#..', '#..', '#..', '#..', '###'],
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
    """A giant coffee mug used as a hot tub, with people bathing in it and I <3 / JAVA printed on it like the I <3 NY shirts."""
    img = sky([(232, 140, 70), (220, 122, 58), (206, 108, 48)])
    d = ImageDraw.Draw(img)
    for y in range(3, 22, 5):                                       # wooden planks behind
        d.line([0, y, W, y], fill=(196, 98, 42))
    d.rectangle([0, 24, W, H], fill=(120, 66, 30))
    stamp(img, mug(10, 9, 24, 15, big=True))                        # the hot tub, with a tall handle
    for i, (bx, by) in enumerate([(12, 5), (19, 6), (26, 5)]):
        stamp(img, bather(bx, by, SKINS[i], HAIR[i], wave_arm=(i == 2)))
        face(img, bx, by)
    d.rectangle([11, 9, 32, 10], fill=COFFEE)                       # coffee up to their chins
    # a line of coffee spilling over the rim and dripping down the side
    d.rectangle([29, 11, 29, 17], fill=COFFEE)
    d.rectangle([29, 18, 30, 19], fill=COFFEE)
    d.point((30, 17), fill=COFFEE)
    ink = (29, 35, 80)
    pixel_text(img, 16, 12, 'I', ink)
    heart(img, 20, 12)
    pixel_text(img, 14, 18, 'JAVA', ink)
    steam(img, [15, 23, 30], 0, 3)
    return img


def speak_java():
    """A stack of mugs (last in, first out), and a diver going into the top one."""
    stars = [(28, 2), (33, 4), (44, 2), (46, 12), (40, 14), (30, 12)]
    img = sky([(36, 26, 66), (52, 36, 88), (70, 46, 104)], stars)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 24, W, H], fill=(30, 22, 54))
    # one big mug, deep enough to dive into, with a huge handle like the beginner's mug
    stamp(img, mug(6, 12, 18, 12, coffee=True, handle=True, side='left', big=True, coffee_rows=1))
    # a ladder and a diving board on the right
    wood = (176, 130, 84)
    stamp(img, lambda dd: (dd.rectangle([36, 8, 36, 23], fill=wood), dd.rectangle([39, 8, 39, 23], fill=wood),
                           [dd.rectangle([36, yy, 39, yy], fill=wood) for yy in range(10, 23, 3)],
                           dd.rectangle([26, 7, 39, 7], fill=(230, 180, 90))))
    # the diver: hands first, head, swimsuit, legs, falling from the board down into the mug
    stamp(img, lambda dd: (dd.point((20, 10), fill=SKINS[1]),
                           dd.rectangle([21, 8, 22, 9], fill=SKINS[1]),
                           dd.rectangle([23, 6, 24, 7], fill=(70, 140, 230)),
                           dd.rectangle([25, 5, 26, 5], fill=SKINS[1]),
                           dd.point((27, 4), fill=SKINS[1])))
    for x, y in ((29, 5), (28, 8), (26, 9)):
        d.point((x, y), fill=WHITE)
    steam(img, [10, 15], 8, 10, color=(255, 216, 77))
    return img


# ------------------------------------------------------------------ web
def learn_web():
    """A little spider (it builds webs!) lowering the last piece of a page into a browser window."""
    img = sky([(124, 106, 244), (114, 96, 234), (104, 86, 222)], [(3, 3), (9, 1), (2, 20), (17, 4), (44, 24)], star=(220, 212, 255))
    d = ImageDraw.Draw(img)
    silk = (214, 206, 255)
    # a cobweb in the top-right corner: spokes from the corner and two rings across them
    spokes = [(47, 11), (44, 8), (42, 4), (40, 0)]
    for sx, sy in spokes:
        d.line([(47, 0), (sx, sy)], fill=silk)
    for r in (0.45, 0.9):
        d.line([(round(47 + (sx - 47) * r), round(sy * r)) for sx, sy in spokes], fill=silk)

    # the browser window, with its page laid out inside
    def window(dd):
        dd.rectangle([4, 15, 37, 25], fill=(250, 248, 255))
        dd.rectangle([4, 15, 37, 15], fill=(29, 35, 80))
    stamp(img, window)
    navy, grey, violet = (29, 35, 80), (190, 186, 214), (124, 108, 255)
    for x, c in ((6, (255, 96, 96)), (8, (255, 216, 77)), (10, (90, 210, 120))):
        d.point((x, 15), fill=c)
    d.rectangle([7, 17, 14, 21], fill=(150, 210, 255))            # a picture: sky, sun and a hill
    d.rectangle([7, 20, 14, 21], fill=(90, 190, 110))
    d.rectangle([8, 19, 10, 19], fill=(90, 190, 110))
    d.point((13, 18), fill=(255, 216, 77))
    d.rectangle([17, 17, 23, 18], fill=navy)                       # a heading
    d.line([(17, 20), (23, 20)], fill=grey)                        # a paragraph line
    d.rectangle([7, 23, 12, 24], fill=violet)                      # a button
    d.line([(15, 23), (34, 23)], fill=grey)
    for x in range(26, 35, 2):                                     # the empty slot, dashed
        d.point((x, 17), fill=violet)
        d.point((x, 21), fill=violet)
    d.point((26, 19), fill=violet)
    d.point((34, 19), fill=violet)

    # the spider hangs from a silk thread and holds the missing piece on another
    def piece(dd):
        dd.rectangle([26, 9, 34, 11], fill=(255, 216, 77))
    stamp(img, piece)
    for x in (28, 30, 32):
        d.point((x, 10), fill=(150, 104, 10))                      # a little text on it
    d.point((30, 0), fill=silk)
    d.point((30, 7), fill=silk)

    def spider(dd):
        dd.rectangle([28, 2, 32, 5], fill=(78, 58, 132))
        for p in ((28, 2), (32, 2), (28, 5), (32, 5)):
            dd.point(p, fill=(0, 0, 0, 0))                         # rounded body
    stamp(img, spider)
    legs = [[(26, 2), (25, 1), (24, 1), (23, 2)], [(26, 3), (25, 3), (24, 3), (23, 4)],
            [(26, 4), (25, 5), (24, 5), (23, 6)], [(26, 5), (26, 6), (25, 7)]]
    for leg in legs:                                               # eight thin legs, four a side
        for x, y in leg:
            img.putpixel((x, y), INK + (255,))
            img.putpixel((60 - x, y), INK + (255,))
    for x in (29, 31):
        img.putpixel((x, 3), WHITE + (255,))                       # two eyes, looking down at the piece
        img.putpixel((x, 4), INK + (255,))
    return img


def speak_web():
    """The spider grown up: its web now joins a laptop, a phone and a server, with data running along the silk."""
    stars = [(3, 2), (8, 22), (19, 1), (24, 24), (45, 13), (2, 15)]
    img = sky([(20, 18, 52), (26, 22, 64), (32, 26, 76)], stars, star=(200, 190, 255))
    d = ImageDraw.Draw(img)
    silk = (74, 66, 140)
    cx, cy = 28, 12
    ends = [(11, 11), (16, 0), (30, 0), (44, 0), (47, 10), (44, 26), (28, 26), (14, 26)]
    for e in ends:
        d.line([(cx, cy), e], fill=silk)
    for r in (0.6,):
        ring = [(round(cx + (x - cx) * r), round(cy + (y - cy) * r)) for x, y in ends]
        d.line(ring + [ring[0]], fill=silk)
    for x, y in ((18, 11), (35, 19), (36, 5), (20, 20), (22, 5)):
        d.point((x, y), fill=(255, 216, 77))                       # data travelling along the threads

    def laptop(dd):                                                # a laptop on the left
        dd.rectangle([4, 7, 14, 13], fill=(70, 80, 120))
        dd.rectangle([3, 14, 15, 15], fill=(120, 130, 170))
    stamp(img, laptop)
    d.rectangle([5, 8, 13, 12], fill=(124, 106, 244))
    d.line([(6, 9), (10, 9)], fill=WHITE)
    d.line([(6, 11), (8, 11)], fill=(255, 216, 77))

    def phone(dd):                                                 # a phone at the top right
        dd.rectangle([38, 2, 42, 9], fill=(70, 80, 120))
    stamp(img, phone)
    d.rectangle([39, 3, 41, 7], fill=(90, 210, 120))
    d.point((40, 8), fill=(120, 130, 170))

    def server(dd):                                                # a server at the bottom right
        dd.rectangle([36, 16, 43, 25], fill=(70, 80, 120))
    stamp(img, server)
    for y in (17, 20, 23):
        d.line([(37, y), (42, y)], fill=(40, 46, 80))
        d.line([(37, y + 1), (42, y + 1)], fill=(40, 46, 80))
        d.point((41, y), fill=(90, 210, 120))
        d.point((39, y + 1), fill=(255, 216, 77))

    def spider(dd):                                                # the spider, in the middle of it all
        dd.rectangle([26, 10, 30, 13], fill=(124, 106, 244))
        for p in ((26, 10), (30, 10), (26, 13), (30, 13)):
            dd.point(p, fill=(0, 0, 0, 0))
    stamp(img, spider)
    legs = [[(24, 10), (23, 9), (22, 9), (21, 10)], [(24, 12), (23, 12), (22, 12), (21, 13)],
            [(25, 15), (24, 16), (23, 16)], [(26, 15), (26, 16), (25, 17)]]
    for leg in legs:
        for x, y in leg:
            img.putpixel((x, y), (190, 178, 255, 255))             # legs drawn light so they show at night
            img.putpixel((56 - x, y), (190, 178, 255, 255))
    for x in (27, 29):
        img.putpixel((x, 11), WHITE + (255,))
        img.putpixel((x, 12), INK + (255,))
    return img


# ------------------------------------------------------------------ AI & ML
BIT_ROWS = ['.....yy.....', '.....dd.....', '..dddddddd..', '.dppppppppd.', '.dpeeppeepd.', '.dpkkppkkpd.',
            '.dpkkppkkpd.', '.dppkkkkppd.', '.dppppppppd.', '..dddddddd..', '...dd..dd...', '..ddd..ddd..']
BIT_PAL = {'d': INK, 'k': (26, 21, 48), 'y': (255, 216, 77), 'p': (139, 108, 255), 'e': WHITE}


def learn_ai():
    """Bit, the CodeTemar robot, watching a neural network light up: a machine learning to think."""
    stars = [(3, 2), (11, 4), (19, 1), (44, 2), (46, 24), (2, 12)]
    img = sky([(14, 34, 52), (18, 44, 64), (22, 54, 76)], stars)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 24, W, H], fill=(12, 28, 42))
    # a small network: 3 inputs -> 4 hidden -> 2 outputs
    layers = [[(22, 6), (22, 12), (22, 18)], [(31, 3), (31, 9), (31, 15), (31, 21)], [(40, 9), (40, 15)]]
    for (x0, y0), (x1, y1) in (((22, 6), (31, 3)), ((22, 18), (31, 21)), ((31, 21), (40, 15)), ((31, 3), (40, 9))):
        d.line([(x0 + 1, y0 + 1), (x1 + 1, y1 + 1)], fill=(52, 96, 120))     # a few quiet connections
    lit = {(22, 12), (31, 9), (31, 15), (40, 9)}               # the path that "fires"
    for (x0, y0), (x1, y1) in (((22, 12), (31, 9)), ((22, 12), (31, 15)), ((31, 9), (40, 9)), ((31, 15), (40, 9))):
        d.line([(x0 + 1, y0 + 1), (x1 + 1, y1 + 1)], fill=(126, 240, 216))
    for layer in layers:
        for (x, y) in layer:
            c = (126, 240, 216) if (x, y) in lit else (88, 120, 150)
            stamp(img, lambda dd, x=x, y=y, c=c: dd.rectangle([x, y, x + 2, y + 2], fill=c))
    sparkle_c = (255, 216, 77)
    for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
        d.point((45 + dx, 10 + dy), fill=sparkle_c)            # the answer it found
    # Bit, standing on the ground, looking up at the network
    for y, row in enumerate(BIT_ROWS):
        for x, ch in enumerate(row):
            if ch in BIT_PAL:
                img.putpixel((4 + x, 12 + y), BIT_PAL[ch] + (255,))
    for x, y in ((16, 10), (18, 8), (19, 11)):                 # little thought dots from Bit to the net
        d.point((x, y), fill=WHITE)
    return img


# ------------------------------------------------------------------ coming-soon courses
def learn_sql():
    """A database (a stack of disks) and the table of rows a query brings back."""
    img = sky([(120, 200, 190), (104, 188, 178), (90, 176, 166)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 23, W, H], fill=(60, 140, 130))
    def db(dd):
        for k, y in enumerate((16, 11, 6)):
            dd.ellipse([8, y, 20, y + 5], fill=(240, 246, 255) if k % 2 == 0 else (200, 220, 245))
        dd.rectangle([8, 9, 20, 18], fill=(220, 234, 252))
        dd.ellipse([8, 6, 20, 11], fill=(250, 252, 255))
    stamp(img, db)
    for y in (12, 16):
        d.line([9, y, 19, y], fill=(150, 180, 220))
    def table(dd):
        dd.rectangle([26, 7, 41, 20], fill=WHITE)
        dd.rectangle([26, 7, 41, 9], fill=(29, 35, 80))
    stamp(img, table)
    for y in (12, 15, 18):
        d.line([27, y, 40, y], fill=(190, 196, 220))
    for x in (31, 36):
        d.line([x, 10, x, 20], fill=(190, 196, 220))
    d.point((34, 13), fill=(255, 216, 77)); d.point((35, 13), fill=(255, 216, 77))   # the matching row
    for x in range(21, 25):                                   # the query arrow
        d.point((x, 13), fill=(29, 35, 80))
    d.point((24, 12), fill=(29, 35, 80)); d.point((24, 14), fill=(29, 35, 80))
    pixel_text(img, 27, 1, 'SQL', (29, 35, 80))
    return img


def learn_cpp():
    """A microchip with C++ on it: code that talks straight to the machine."""
    img = sky([(70, 96, 150), (60, 84, 136), (52, 74, 122)])
    d = ImageDraw.Draw(img)
    for x in range(0, W, 6):                                  # circuit traces
        d.line([x, 0, x, H], fill=(64, 90, 142))
    d.line([0, 13, W, 13], fill=(80, 110, 170))
    def chip(dd):
        dd.rectangle([15, 5, 32, 21], fill=(40, 44, 58))
        for k in range(4):
            for y in (2, 22):
                dd.rectangle([17 + k * 4, y, 18 + k * 4, y + 2], fill=(220, 200, 120))
            for x in (12, 33):
                dd.rectangle([x, 7 + k * 4, x + 2, 8 + k * 4], fill=(220, 200, 120))
    stamp(img, chip)
    pixel_text(img, 18, 11, 'C++', (255, 216, 77))
    return img


def learn_go():
    """A traffic light showing green, with speed lines: Go is built to be fast and simple."""
    img = sky([(170, 214, 255), (150, 200, 250), (132, 188, 244)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 23, W, H], fill=(90, 96, 110))
    for x in range(2, W, 8):
        d.line([x, 25, x + 3, 25], fill=(240, 240, 240))       # road markings
    stamp(img, lambda dd: (dd.rectangle([11, 4, 18, 20], fill=(40, 44, 58)), dd.rectangle([14, 21, 15, 23], fill=(60, 64, 78))))
    for k, (y, c) in enumerate(((6, (90, 30, 30)), (11, (100, 80, 20)), (16, (80, 230, 120)))):
        d.rectangle([13, y, 16, y + 3], fill=c)
    pixel_text(img, 26, 9, 'GO', (0, 110, 160))
    for y in (8, 11, 14):                                      # speed lines
        d.line([35, y, 41, y], fill=WHITE)
    return img


def learn_rust():
    """An orange crab holding a gear: Rust is about safe, solid machinery."""
    img = sky([(130, 200, 240), (110, 186, 232), (240, 214, 160)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 21, W, H], fill=(236, 204, 140))
    for x in range(3, W, 7):
        d.point((x, 23), fill=(214, 180, 116))
    orange = (238, 110, 50)
    def crab(dd):
        dd.ellipse([15, 12, 32, 21], fill=orange)               # shell
        for x in (18, 22, 25, 29):                              # legs
            dd.line([x, 20, x - 1, 22], fill=orange)
        dd.rectangle([13, 8, 15, 12], fill=orange)              # left claw arm
        dd.rectangle([11, 5, 15, 8], fill=orange)
        dd.rectangle([32, 8, 34, 12], fill=orange)              # right claw arm
        dd.rectangle([32, 5, 36, 8], fill=orange)
        dd.rectangle([20, 9, 20, 12], fill=orange); dd.rectangle([27, 9, 27, 12], fill=orange)   # eye stalks
    stamp(img, crab)
    for x in (20, 27):
        d.point((x, 9), fill=WHITE)
    pupil(img, 20, 10); pupil(img, 27, 10)
    d.point((12, 6), fill=(170, 60, 20)); d.point((35, 6), fill=(170, 60, 20))      # claw notches
    def gear(dd):
        dd.ellipse([38, 9, 45, 16], fill=(150, 156, 170))
        for gx, gy in ((41, 7), (41, 17), (36, 12), (46, 12)):
            dd.rectangle([gx, gy, gx + 1, gy + 1], fill=(150, 156, 170))
    stamp(img, gear)
    d.rectangle([41, 12, 42, 13], fill=(110, 116, 130))
    return img


def learn_spring():
    """A boot bouncing on a coil spring, with a leaf sprouting: Spring Boot, to build real web services in Java."""
    img = sky([(190, 236, 170), (170, 224, 150), (150, 212, 132)])
    d = ImageDraw.Draw(img)
    d.rectangle([0, 23, W, H], fill=(90, 160, 80))
    def spring(dd):
        for k, y in enumerate(range(16, 23, 2)):
            dd.line([17 + (k % 2) * 2, y, 29 - (k % 2) * 2, y + 1], fill=(170, 176, 190), width=1)
    stamp(img, spring)
    def boot(dd):
        dd.rectangle([18, 4, 25, 12], fill=(140, 86, 46))      # shaft
        dd.rectangle([18, 12, 32, 15], fill=(140, 86, 46))     # foot
        dd.rectangle([17, 15, 33, 16], fill=(70, 44, 26))      # sole
        dd.rectangle([18, 6, 25, 6], fill=(110, 66, 34))       # stitching
    stamp(img, boot)
    def leaf(dd):
        dd.line([21, 3, 22, 1], fill=(60, 150, 60))
        dd.ellipse([22, 0, 27, 3], fill=(110, 200, 90))
    stamp(img, leaf)
    for x, y in ((12, 6), (36, 8), (38, 12)):                  # bounce marks
        d.point((x, y), fill=WHITE)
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
save_both(speak_web(), 'banner-web-further')
save_both(learn_ai(), 'banner-ai')
save_both(learn_sql(), 'banner-sql')
save_both(learn_cpp(), 'banner-cpp')
save_both(learn_go(), 'banner-go')
save_both(learn_rust(), 'banner-rust')
save_both(learn_spring(), 'banner-spring')
