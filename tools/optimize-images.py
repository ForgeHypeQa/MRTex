#!/usr/bin/env python3
"""Resize and recompress a photo to WebP for the site.

Usage:  python3 tools/optimize-images.py <source> <dest.webp> <max-width> [quality]

Conventions used on this site (see README > Images):
  hero                1536w + 960w
  machine photos      1200w + a 560w "-560" thumbnail
  part photos         900w  + a 480w "-480" thumbnail
Requires Pillow (pip install pillow).
"""
import sys
from PIL import Image

def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    src, dest, width = sys.argv[1], sys.argv[2], int(sys.argv[3])
    quality = int(sys.argv[4]) if len(sys.argv) > 4 else 76
    im = Image.open(src).convert("RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dest, "WEBP", quality=quality, method=6)
    print(f"{dest}: {im.width}x{im.height}")

if __name__ == "__main__":
    main()
