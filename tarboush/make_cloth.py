"""Reel 7 texture: a lamp-lit cotton screen, brightest behind the puppets.

    python3 tarboush/make_cloth.py
"""
import numpy as np
from PIL import Image, ImageFilter

W, H = 1080, 1920
rng = np.random.default_rng(1927)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
r = np.clip(np.sqrt(((xx - 540) / 820) ** 2 + ((yy - 880) / 1150) ** 2), 0, 1)[..., None]
hot, mid, edge = (np.array(c, np.float32) for c in ((255, 222, 150), (240, 164, 74), (112, 44, 20)))
glow = np.where(r < 0.5, hot + (mid - hot) * (r / 0.5), mid + (edge - mid) * ((r - 0.5) / 0.5))
weave = ((xx % 4 < 2).astype(np.float32) - (yy % 4 < 2).astype(np.float32))[..., None] * 3.2
folds = Image.fromarray((rng.random((6, 22)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(14))
shade = 0.93 + np.asarray(folds, np.float32)[..., None] / 255 * 0.12
out = glow * shade + weave + rng.normal(0, 2.5, (H, W, 1))
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save("public/tarboush/cloth.png")
