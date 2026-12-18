"""Example files for the Learn Web lessons (public/web-assets/): small pixel pictures in Bit's style
(flat colours, dark outline) and a short bell sound. Lessons use them with relative paths like images/cup.png.
python3 tools/web-assets.py"""
import math, struct, wave
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parent.parent / 'public' / 'web-assets'
INK = (10, 11, 23)
PAL = {
    '#': INK, 'w': (250, 246, 238), 'c': (236, 226, 208), 'b': (120, 72, 40), 'd': (78, 44, 22),
    'r': (209, 73, 91), 'g': (47, 158, 110), 'y': (245, 196, 66), 's': (205, 215, 230), 'v': (124, 92, 255),
    'k': (60, 40, 30), 'o': (232, 140, 60), 'n': (40, 52, 90), 'l': (150, 200, 240), 'e': (90, 140, 70),
}

def draw(rows, scale, bg, name):
    h, w = len(rows), max(len(r) for r in rows)
    img = Image.new('RGB', (w, h), bg)
    for y, row in enumerate(rows):
        for x, ch in enumerate(row):
            if ch in PAL: img.putpixel((x, y), PAL[ch])
    img = img.resize((w * scale, h * scale), Image.NEAREST)
    img.save(OUT / 'images' / name, quality=92) if name.endswith('.jpg') else img.save(OUT / 'images' / name, optimize=True)

CUP = [
    "................",
    "....s..s..s.....",
    ".....s..s..s....",
    "....s..s..s.....",
    "................",
    "..##########....",
    "..#dddddddd#....",
    "..#wwwwwwww####.",
    "..#wwrwwrww#..#.",
    "..#wwwwwwww#..#.",
    "..#wwrwwrww####.",
    "..#wwwwwwww#....",
    "...#wwwwww#.....",
    ".############...",
    "..##########....",
    "................",
]
BEANS = [
    "................",
    "..####....####..",
    ".#bbbb#..#bbbb#.",
    "#bbdbbb##bbbdbb#",
    "#bbbdbb##bbdbbb#",
    "#bbbdbb##bbdbbb#",
    ".#bbdb#..#bdbb#.",
    "..####....####..",
    "......####......",
    ".....#bbbb#.....",
    "....#bbdbbb#....",
    "....#bbbdbb#....",
    "....#bbbdbb#....",
    ".....#bbdb#.....",
    "......####......",
    "................",
]
LOGO = [
    "################",
    "#vvvvvvvvvvvvvv#",
    "#vv###vvvv###vv#",
    "#vv#ww#vv#vvvvv#",
    "#vv###vvv#vvvvv#",
    "#vv#ww#vv#vvvvv#",
    "#vv###vvvv###vv#",
    "#vvvvvvvvvvvvvv#",
    "#vvvvv..vvvvvvv#",
    "#vvvv.yy.vvvvvv#",
    "#vvvvv..vvvvvvv#",
    "#vvvvvvvvvvvvvv#",
    "################",
]
def cafe():
    """The café front, drawn with rectangles on a 48x27 grid so every edge lines up."""
    W, H = 48, 27
    g = [['l'] * W for _ in range(H)]
    def rect(x0, y0, x1, y1, ch, outline=True):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                edge = outline and (x in (x0, x1) or y in (y0, y1))
                g[y][x] = '#' if edge else ch
    for x, y in ((10, 1), (11, 1), (12, 1), (9, 2), (10, 2), (11, 2), (12, 2), (13, 2)): g[y][x] = 'w'
    for x, y in ((41, 1), (42, 1), (41, 2), (42, 2), (43, 2), (42, 3), (43, 3)): g[y][x] = 'y'
    rect(4, 8, 43, 22, 'c')                      # wall
    rect(4, 4, 43, 8, 'o')                       # awning
    for x in range(6, 42, 2): g[7][x] = '#'
    rect(7, 10, 24, 15, 'v')                     # sign
    for x in (10, 11, 12, 14, 16, 18, 19, 20): g[12][x] = 'w'   # three cups and dots on the sign
    for x in (10, 11, 12): g[13][x] = 'w'
    for x in (18, 19, 20): g[13][x] = 'w'
    g[12][13] = 'w'; g[12][21] = 'w'
    rect(7, 17, 13, 21, 'l'); rect(16, 17, 22, 21, 'l')  # windows
    rect(31, 10, 39, 14, 'l')                    # shop window
    rect(31, 15, 39, 22, 'd'); g[18][37] = 'y'   # door
    for x in range(W):
        g[23][x] = 'e' if x < 4 or x > 43 else '#'
        g[24][x] = g[25][x] = 's'; g[26][x] = 'n'
    return [''.join(r) for r in g]

CAFE = cafe()

def bell(path, seconds=1.2, rate=16000):
    frames = bytearray()
    for i in range(int(seconds * rate)):
        t = i / rate
        v = sum(a * math.sin(2 * math.pi * f * t) for f, a in ((880, 0.6), (1320, 0.25), (1760, 0.15))) * math.exp(-3.2 * t)
        frames += struct.pack('<h', int(max(-1, min(1, v)) * 20000))
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(bytes(frames))

if __name__ == '__main__':
    draw(CUP, 16, (255, 255, 255), 'cup.png')
    draw(BEANS, 16, (255, 255, 255), 'beans.png')
    draw(LOGO, 12, (255, 255, 255), 'logo.png')
    draw(CAFE, 16, PAL['l'], 'cafe.jpg')
    from PIL import Image
    Image.open(OUT / 'images' / 'cafe.jpg').resize((400, 225), Image.NEAREST).save(OUT / 'images' / 'cafe-small.jpg', quality=90)
    bell(OUT / 'sounds' / 'bell.wav')
    print('web assets written to', OUT)
