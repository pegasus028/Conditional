#!/usr/bin/env python3
"""fin.py <rawdir> <key> [x0 y0 x1 y1]: crop (optional, fractions 0-1) and save art/story/<key>.webp at 800 px wide."""
import os, sys
from PIL import Image
raw, key = sys.argv[1], sys.argv[2]
im = Image.open('%s/raw-%s.jpg' % (raw, key)).convert('RGB')
if len(sys.argv) > 3:
    x0, y0, x1, y1 = map(float, sys.argv[3:7]); im = im.crop((int(x0 * im.width), int(y0 * im.height), int(x1 * im.width), int(y1 * im.height)))
im = im.resize((800, round(800 * im.height / im.width)), Image.LANCZOS)
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'art', 'story'); os.makedirs(root, exist_ok=True)
p = os.path.join(root, 'p%s.webp' % key); im.save(p, 'WEBP', quality=82); print(p, im.size, os.path.getsize(p))
