"""Site icons drawn from Bit's own pixel rows (src/components/art/Bit.jsx): the full robot, antenna to feet.

python3 tools/make-icons.py  ->  public/icons/favicon-32.png, favicon-16.png, icon-192.png, icon-512.png, favicon.svg
"""
from PIL import Image

PAL = {'d': '#0a0b17', 'k': '#1a1530', 'y': '#ffd84d', 'p': '#8b6cff', 'e': '#ffffff', 'P': '#5b3fd1', 'm': '#7ef0d8'}
ROWS = ['.....yy.....', '.....dd.....', '..dddddddd..', '.dppppppppd.',
        '.dpeeppeepd.', '.dpkkppkkpd.', '.dpkkppkkpd.', '.dppkkkkppd.',
        '.dppppppppd.', '..dddddddd..', '...dd..dd...', '..ddd..ddd..']
BG = '#14122b'


def bit(scale):
    w, h = len(ROWS[0]), len(ROWS)
    img = Image.new('RGBA', (w * scale, h * scale), (0, 0, 0, 0))
    for y, row in enumerate(ROWS):
        for x, ch in enumerate(row):
            if ch in PAL:
                img.paste(PAL[ch], (x * scale, y * scale, (x + 1) * scale, (y + 1) * scale))
    return img


def icon(size, scale, background=None):
    canvas = Image.new('RGBA', (size, size), BG if background else (0, 0, 0, 0))
    b = bit(scale)
    canvas.alpha_composite(b, ((size - b.width) // 2, (size - b.height) // 2))
    return canvas


icon(32, 2).save('public/icons/favicon-32.png')       # 24 x 24 robot in a 32 x 32 tab icon
icon(16, 1).save('public/icons/favicon-16.png')
icon(192, 10, background=True).save('public/icons/icon-192.png')   # 120 px robot: inside the maskable safe zone
icon(512, 26, background=True).save('public/icons/icon-512.png')

rects = ''.join(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{PAL[c]}"/>'
                for y, row in enumerate(ROWS) for x, c in enumerate(row) if c in PAL)
open('public/icons/favicon.svg', 'w').write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges">{rects}</svg>\n')
print('icons written')
