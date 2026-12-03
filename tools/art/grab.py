#!/usr/bin/env python3
"""grab.py <tool-result-file> <outdir>: pull the 'QMIMG <key> WxH data:image/...;base64,... ENDIMG' image out of a saved
browser tool result, keep the raw JPEG, and write the 800 px webp for the app plus a small review JPEG."""
import base64, io, json, re, sys
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8', errors='ignore').read()
m = re.search(r'QMIMG (\S+) (\d+)x(\d+) data:image/\w+;base64,([A-Za-z0-9+/=]+)', s)
if not m: sys.exit('no image in ' + src)
key = m.group(1); raw = base64.b64decode(m.group(4))
open('%s/raw-%s.jpg' % (out, key), 'wb').write(raw)
im = Image.open(io.BytesIO(raw)).convert('RGB')
im.resize((640, round(640 * im.height / im.width))).save('%s/rv-%s.jpg' % (out, key), quality=70)
print(key, im.size, len(raw))
