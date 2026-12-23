"""Reel 10 textures: a sand table lit low from the top left (relief is computed, then shaded), and its wooden tray.

    python3 tarboush/make_sand.py
"""
import numpy as np
from PIL import Image

W, H = 1400, 2300
rng = np.random.default_rng(1942)


def soft(h, w):
    small = Image.fromarray((rng.random((h, w)) * 255).astype(np.uint8))
    return np.asarray(small.resize((W, H), Image.BICUBIC), np.float32) / 255


yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
warp = soft(9, 6) * 150 + soft(40, 24) * 26
amount = np.clip(soft(7, 5) * 2 - 0.55, 0, 1)
ripple = np.sin((yy + xx * 0.35 + warp) / 7.2) * amount * 1.9
height = soft(8, 6) * 90 + soft(26, 17) * 16 + ripple + soft(400, 240) * 1.6 + rng.normal(0, 0.55, (H, W)).astype(np.float32)
gy, gx = np.gradient(height)
light = np.clip(0.80 + (gx * 0.8 + gy * 1.0) * -0.21, 0.35, 1.22)[..., None]
base = np.array([222, 184, 122], np.float32) + (soft(12, 8)[..., None] - 0.5) * np.array([26, 24, 18], np.float32)
img = base * light + rng.normal(0, 5, (H, W, 1))
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).convert("RGB").save("public/tarboush/sand.jpg", quality=90)

# tray: four boards with grain along their length, and the shadow they drop on the sand
w, h, b = 1080, 1920, 34
out = np.zeros((h, w, 4), np.float32)
y2, x2 = np.mgrid[0:h, 0:w].astype(np.float32)
gv = np.asarray(Image.fromarray((rng.random((14, w)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
gh = np.asarray(Image.fromarray((rng.random((h, 14)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255
side, cap = (x2 < b) | (x2 >= w - b), (y2 < b) | (y2 >= h - b)
grain = np.where(cap, gh, gv)
wood = np.array([112, 68, 36], np.float32) * (0.72 + grain[..., None] * 0.5)
shade = np.clip(1 - (x2 - b) / 34, 0, 1) * 0.5 + np.clip(1 - (y2 - b) / 40, 0, 1) * 0.5
out[..., :3] = np.where((side | cap)[..., None], wood, (40, 22, 8))
out[..., 3] = np.where(side | cap, 255, np.clip(shade, 0, 0.75) * 255)
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save("public/tarboush/tray.png")
