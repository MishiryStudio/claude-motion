"""Print textures shared by the season: grain tiles and sprayed (stippled) gradients.

    python3 tarboush/make_textures.py
"""
import numpy as np
from PIL import Image

OUT = "public/tarboush"
rng = np.random.default_rng(1910)


def save(name, rgb, alpha):
    h, w = alpha.shape
    out = np.empty((h, w, 4), np.uint8)
    out[..., :3] = rgb
    out[..., 3] = alpha
    Image.fromarray(out).save(f"{OUT}/{name}.png")


for i in range(4):
    n = rng.normal(0, 1, (960, 540))
    a = np.clip(np.abs(n) * 26, 0, 90).astype(np.uint8)
    img = np.where(n[..., None] > 0, 255, 20).astype(np.uint8)
    out = np.dstack([np.repeat(img, 3, 2), a])
    Image.fromarray(out).save(f"{OUT}/grain{i}.png")

# density falls from 1 at the bottom edge to 0 at the top, like airbrushed poster ink
ramp = np.linspace(0, 1, 600)[:, None] ** 1.7
dots = rng.random((600, 1080)) < ramp * 0.85
save("spray-dark", (59, 36, 32), (dots * 255).astype(np.uint8))
save("spray-light", (246, 231, 198), (dots * 255).astype(np.uint8))
