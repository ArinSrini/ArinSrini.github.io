"""
Turn a portrait photo into the grid the hero's particle field draws.

Usage:
  pip install rembg pillow numpy
  python scripts/build_portrait.py path/to/photo.jpg [grid]

Writes public/portrait.png: a small RGBA image, one pixel per particle.
RGB is the photo's colour; alpha carries the subject matte (person = opaque,
background = faint and fading out towards the edges).
Also writes public/portrait.webp, the photo the particles resolve into.
"""
import sys
import numpy as np
from PIL import Image

src = sys.argv[1]
G = int(sys.argv[2]) if len(sys.argv) > 2 else 210

photo = Image.open(src).convert("RGB")
w, h = photo.size
s = min(w, h)
photo = photo.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))

from rembg import remove, new_session
matte = remove(photo, session=new_session("u2net_human_seg"), only_mask=True)

small = photo.resize((G, G), Image.LANCZOS)
m = np.asarray(matte.resize((G, G), Image.LANCZOS), dtype=np.float32) / 255.0
rgb = np.asarray(small, dtype=np.float32) / 255.0

# gentle local contrast so the face reads in dots
lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
gain = np.clip(1.0 + 0.25 * (lum - lum.mean()), 0.85, 1.25)[..., None]
rgb = np.clip(rgb * gain, 0, 1)

yy, xx = np.mgrid[0:G, 0:G] / (G - 1)
radial = np.clip(1.0 - np.hypot((xx - 0.5) / 0.62, (yy - 0.42) / 0.7), 0, 1) ** 0.8
bottom = np.clip((1.02 - yy) / 0.22, 0, 1)
alpha = (m + (1 - m) * 0.5 * radial) * bottom
alpha[alpha < 0.03] = 0

out = np.dstack([rgb, alpha])
Image.fromarray((out * 255).astype(np.uint8), "RGBA").save("public/portrait.png")

# the photo itself, shown once the particles have assembled
photo.save("public/portrait.webp", quality=86)
print(f"wrote public/portrait.png ({G}x{G}) and public/portrait.webp")
