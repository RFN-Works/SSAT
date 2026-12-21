#!/usr/bin/env python3
"""Render an image as ASCII art + brightness stats (for visual QA without image display)."""
import sys
from PIL import Image

RAMP = " .:-=+*#%@"  # dark -> bright


def render(path, cols=110):
    img = Image.open(path).convert("L")
    w, h = img.size
    rows = max(1, int(cols * h / w * 0.5))  # char aspect ~2:1
    small = img.resize((cols, rows))
    px = list(small.getdata())

    # stats from full image
    full = img.resize((200, int(200 * h / w)))
    data = list(full.getdata())
    n = len(data)
    mean = sum(data) / n
    bright = sum(1 for v in data if v > 140) / n * 100
    very_bright = sum(1 for v in data if v > 200) / n * 100

    print(f"== {path}  ({w}x{h})  mean={mean:.0f}  >140={bright:.0f}%  >200={very_bright:.0f}%")
    for r in range(rows):
        line = "".join(RAMP[min(9, px[r * cols + c] * 10 // 256)] for c in range(cols))
        print(line)
    print()


if __name__ == "__main__":
    for p in sys.argv[1:]:
        render(p)
