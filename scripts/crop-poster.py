"""Cut premade designs out of a Mylar Monkey promo poster (1080×1920, 4-column grid).

Usage:
  python3 scripts/crop-poster.py POSTER.jpg PREFIX COUNT [--rows 366,677,987] [--start 1]

  PREFIX   file prefix, e.g. cookies  → public/premades/designs/cookies-01.jpg …
  COUNT    how many designs on the poster (read left→right, top→bottom; skip the logo/QR boxes)
  --rows   top y of each grid row.    Standard posters: 366,677,987
  --height card height in px.        Standard posters: 297
           Christmas-style posters (title higher up): --rows 333,659,986 --height 309
  --start  first number to use (default 1)

Check the output (open a few files) before adding them to src/data/collections.ts.
Needs Pillow: pip install pillow
"""
import argparse
from pathlib import Path
from PIL import Image

COLS = [(50, 283), (300, 532), (547, 780), (797, 1030)]
INSET = 7     # trims the white card border

ap = argparse.ArgumentParser()
ap.add_argument("poster"); ap.add_argument("prefix"); ap.add_argument("count", type=int)
ap.add_argument("--rows", default="366,677,987"); ap.add_argument("--height", type=int, default=297); ap.add_argument("--start", type=int, default=1)
a = ap.parse_args()

im = Image.open(a.poster).convert("RGB")
if im.size != (1080, 1920):
    im = im.resize((1080, 1920), Image.LANCZOS)
rows = [int(y) for y in a.rows.split(",")]
out = Path(__file__).resolve().parent.parent / "public" / "premades" / "designs"
out.mkdir(parents=True, exist_ok=True)
for i in range(a.count):
    r, c = divmod(i, 4)
    x0, x1 = COLS[c]; y0 = rows[r]; y1 = y0 + a.height
    card = im.crop((x0 + INSET, y0 + INSET, x1 - INSET, y1 - INSET))
    card = card.resize((card.width * 2, card.height * 2), Image.LANCZOS)
    f = out / f"{a.prefix}-{a.start + i:02d}.jpg"
    card.save(f, quality=88)
    print("wrote", f.relative_to(out.parent.parent.parent))
