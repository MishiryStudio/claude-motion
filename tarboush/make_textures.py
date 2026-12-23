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

# reel 3: slate board with wiped chalk dust, and the tooth that breaks up chalk strokes
from PIL import ImageFilter  # noqa: E402

dust = Image.fromarray((rng.random((12, 7)) * 255).astype(np.uint8)).resize((1080, 1920), Image.BICUBIC)
wipe = Image.fromarray((rng.random((1920, 60)) * 255).astype(np.uint8)).resize((1080, 1920), Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
d = np.asarray(dust, np.float32) / 255 * 0.6 + np.asarray(wipe, np.float32) / 255 * 0.4
yy, xx = np.mgrid[0:1920, 0:1080].astype(np.float32)
vig = 1 - 0.45 * (((xx - 540) / 760) ** 2 + ((yy - 960) / 1300) ** 2)
base = np.array([38, 44, 50], np.float32)
board = (base[None, None] + d[..., None] * 26 + rng.normal(0, 2.2, (1920, 1080, 1))) * vig[..., None]
Image.fromarray(np.clip(board, 0, 255).astype(np.uint8)).save(f"{OUT}/slate.png")
for i in range(3):
    fine = rng.random((1920, 1080)).astype(np.float32)
    soft = np.asarray(Image.fromarray((rng.random((960, 540)) * 255).astype(np.uint8)).resize((1080, 1920), Image.BICUBIC), np.float32) / 255
    a = np.clip(((fine * 0.45 + soft * 0.75) - 0.36) * 5, 0.12, 1)
    save(f"chalk{i}", (255, 255, 255), (a * 255).astype(np.uint8))
