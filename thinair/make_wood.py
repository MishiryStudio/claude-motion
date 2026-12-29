"""Episode 4 veneers: seamless-enough wood tiles for the marquetry look -> public/thinair/wood/*.jpg

    python3 thinair/make_wood.py
"""
import numpy as np
from PIL import Image, ImageFilter

N = 640
WOODS = {  # dark line colour, light body colour, ring density, contrast
    "maple": ((206, 160, 104), (240, 208, 158), 7, 0.7), "honey": ((158, 98, 44), (208, 146, 78), 9, 0.9),
    "cherry": ((112, 38, 24), (168, 70, 44), 8, 0.9), "walnut": ((52, 28, 16), (104, 62, 36), 10, 1.0),
    "ebony": ((20, 12, 10), (46, 31, 25), 8, 0.8), "green": ((38, 62, 44), (82, 112, 74), 9, 0.8), "bone": ((214, 196, 160), (246, 235, 210), 4, 0.4),
}


def smooth(r, h, w):
    im = Image.fromarray((r.random((h, w)) * 255).astype(np.uint8))
    a = np.asarray(im, np.float32)
    a = np.vstack([np.hstack([a, a[:, ::-1]]), np.hstack([a[::-1], a[::-1, ::-1]])])  # mirrored, so tiles meet
    return np.asarray(Image.fromarray(a.astype(np.uint8)).resize((N, N), Image.BICUBIC), np.float32) / 255


for k, (name, (dark, light, rings, con)) in enumerate(WOODS.items()):
    r = np.random.default_rng(40 + k)
    y = np.abs(np.linspace(-1, 1, N))[:, None]
    warp = smooth(r, 4, 2) * 0.5 + smooth(r, 9, 3) * 0.16
    ring = 0.5 + 0.5 * np.sin((y + warp) * rings * 2 * np.pi)
    fine = smooth(r, 160, 3) * 0.6 + smooth(r, 300, 8) * 0.4
    v = np.clip(0.5 + con * (0.42 * (ring ** 1.6 - 0.42) + 0.75 * (fine - 0.5) + 0.35 * (smooth(r, 3, 3) - 0.5)), 0, 1)[..., None]
    img = np.array(dark) * (1 - v) + np.array(light) * v
    Image.fromarray(img.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)).save(f"public/thinair/wood/{name}.jpg", quality=88)
