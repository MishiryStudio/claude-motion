"""Reel 4 textures: block-printing paper and the patchy ink coverage of a hand-rubbed woodcut.

    python3 tarboush/make_lino.py
"""
import numpy as np
from PIL import Image

OUT = "public/tarboush"
W, H = 1080, 1920
rng = np.random.default_rng(1919)


def soft(h, w):
    """Smooth noise 0..1: a small random grid blown up to the full frame."""
    small = Image.fromarray((rng.random((h, w)) * 255).astype(np.uint8))
    return np.asarray(small.resize((W, H), Image.BICUBIC), np.float32) / 255


fibre = soft(960, 60) * 0.5 + soft(40, 24) * 0.5
paper = np.array([238, 228, 203], np.float32) + (fibre[..., None] - 0.5) * 20 + rng.normal(0, 3, (H, W, 1))
Image.fromarray(np.clip(paper, 0, 255).astype(np.uint8)).save(f"{OUT}/washi.png")

for i in range(3):
    # long vertical wood grain, uneven hand pressure and pin-holes where no ink took
    grain = np.clip((soft(30, 540) - 0.78) * 5, 0, 1)
    press = np.clip((soft(14, 9) - 0.52) * 1.8, 0, 1)
    pits = (rng.random((H, W)) < 0.012 + 0.2 * press) & (soft(960, 540) > 0.52)
    a = 1 - np.clip(grain * (0.35 + press) * 0.7 + pits * 0.75, 0, 0.85)
    out = np.full((H, W, 4), 255, np.uint8)
    out[..., 3] = (a * 255).astype(np.uint8)
    Image.fromarray(out).save(f"{OUT}/lino{i}.png")
