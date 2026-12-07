"""Shift lesson numbers mentioned in lesson prose after a lesson is inserted.

python3 tools/renumber-refs.py 2.2.4=2.2.5 2.2.5=2.2.6
Only text outside code fences is touched. Lesson ids (file names, progress) never change; only the
numbers readers see do, so prose like "lesson 2.2.4" must follow the new positions.
"""
import glob, re, sys

mapping = dict(a.split('=') for a in sys.argv[1:])
pat = re.compile(r'(?<![\d.])(' + '|'.join(re.escape(k) for k in mapping) + r')(?![\d])')
total = 0
for f in sorted(glob.glob('src/content/lessons/*/*.md')):
    lines = open(f).read().split('\n')
    fence = False
    changed = 0
    for i, line in enumerate(lines):
        if line.startswith('```'):
            fence = not fence
            continue
        if fence:
            continue
        new, n = pat.subn(lambda m: mapping[m.group(1)], line)
        if n:
            lines[i] = new
            changed += n
    if changed:
        open(f, 'w').write('\n'.join(lines))
        print(f, changed)
        total += changed
print('total', total)
