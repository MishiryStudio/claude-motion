"""Reel 9 textures: off-white stock and one halftone screen per ink, at different angles so overlaps make a rosette.

    python3 tarboush/make_riso.py
"""
import numpy as np
from PIL import Image

W, H = 1080, 1920
rng = np.random.default_rng(1889)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
paper = np.array([240, 234, 222], np.float32) + rng.normal(0, 4, (H, W, 1))
Image.fromarray(np.clip(paper, 0, 255).astype(np.uint8)).save("public/tarboush/riso.png")
for name, deg, tilt in (("a", 15, 1), ("b", 75, -1)):
    a = np.deg2rad(deg)
    u, v = (xx * np.cos(a) + yy * np.sin(a)) / 9, (-xx * np.sin(a) + yy * np.cos(a)) / 9
    cell = (np.cos(2 * np.pi * u) + np.cos(2 * np.pi * v)) / 4 + 0.5
    tone = 0.62 + 0.5 * np.clip((yy - 420) / 1000, 0, 1) + tilt * 0.18 * (xx - 540) / 540
    alpha = np.clip((tone - cell) * 6 + 0.5, 0.3, 1) * np.where(rng.random((H, W)) < 0.015, 0.4, 1)
    out = np.full((H, W, 4), 255, np.uint8)
    out[..., 3] = (alpha * 255).astype(np.uint8)
    Image.fromarray(out).save(f"public/tarboush/riso-{name}.png")
