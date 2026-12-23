"""Reel 1 texture: the tooth and stray fibres of thick craft paper, laid over everything with multiply.

    python3 tarboush/make_paper.py
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H = 1080, 1920
rng = np.random.default_rng(1932)
noise = Image.fromarray((rng.random((H, W)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))
n = np.asarray(noise, np.float32)
n = (n - n.mean()) / n.std()
relief = np.roll(n, 1, 0) - np.roll(n, -1, 0) + np.roll(n, 1, 1) - np.roll(n, -1, 1)
cloud = np.asarray(Image.fromarray((rng.random((14, 8)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
fib = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(fib)
for _ in range(900):
    x, y, a, l = rng.random() * W, rng.random() * H, rng.random() * 6.3, 8 + rng.random() * 26
    b = a + rng.normal(0, 0.7)
    d.line([(x, y), (x + np.cos(a) * l, y + np.sin(a) * l), (x + np.cos(a) * l + np.cos(b) * l, y + np.sin(a) * l + np.sin(b) * l)], fill=int(20 + rng.random() * 50), width=1)
v = np.clip(236 + relief * 5.5 + (cloud - 0.5) * 20 - np.asarray(fib, np.float32) * 0.5, 150, 255)
Image.fromarray(v.astype(np.uint8)).save("public/tarboush/paper.jpg", quality=90)
