"""Oil paint: overlapping bristle strokes with a little relief, one seamless tile per pigment. -> public/thinair/oil/*.jpg"""
import colorsys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

N, OUT = 512, 'public/thinair/oil'
PIG = dict(umber='2e2016', brown='5e3d24', ochre='b67d2d', yellow='e5b848', cream='ead9b2', white='f3ead4', skin='dfa878', skinD='ad6d46', blue='2a4a88', blueL='7397c2', red='a8301f', green='56653f', grey='7a766d', greyL='bdb5a2', black='1a1411', sky='9fb4bd')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(6)


def field(count, length, width, ang, spread):
    """Tone per stroke (-1..1) and relief, both wrapping at the edges."""
    tone, high = Image.new('L', (N, N), 128), Image.new('L', (N, N), 128)
    a, b = ImageDraw.Draw(tone), ImageDraw.Draw(high)
    for _ in range(count):
        x, y, q = rng.uniform(0, N), rng.uniform(0, N), np.radians(ang + rng.normal(0, spread))
        l, w, v, bend = length * rng.uniform(.6, 1.3), width * rng.uniform(.6, 1.2), int(rng.normal(128, 38)), rng.normal(0, .25)
        for j in range(-int(w), int(w) + 1, 3):  # bristles
            pts = []
            for s in np.linspace(-.5, .5, 7):
                g = q + bend * s
                pts.append((x + np.cos(g) * l * s - np.sin(g) * j, y + np.sin(g) * l * s + np.cos(g) * j))
            c, h = int(np.clip(v + rng.normal(0, 12), 0, 255)), int(np.clip(rng.normal(150 - 40 * abs(j) / w, 34), 0, 255))
            for ox in (-N, 0, N):
                for oy in (-N, 0, N):
                    p = [(u + ox, z + oy) for u, z in pts]
                    if max(u for u, _ in p) > 0 and min(u for u, _ in p) < N and max(z for _, z in p) > 0 and min(z for _, z in p) < N:
                        a.line(p, fill=c, width=4); b.line(p, fill=h, width=2)
    f = lambda im, r: np.asarray(im.filter(ImageFilter.GaussianBlur(r)), float)
    t, h = f(tone, .8), f(high, .9)
    relief = (h - np.roll(h, (2, 2), (0, 1))) / 128
    return (t - 128) / 128, relief


F = [field(620, 120, 13, a, 24) for a in (-32, 18, 78)]
for i, (n, hx) in enumerate(PIG.items()):
    t, r = F[i % 3]
    base = np.array([int(hx[j:j + 2], 16) for j in (0, 2, 4)], float)
    warm = np.array([1.10, 1.0, .82]) if i % 2 else np.array([.94, 1.0, 1.12])
    im = base * (1 + .30 * t[..., None]) * (1 + (warm - 1) * np.clip(t, 0, 1)[..., None]) + r[..., None] * 62
    Image.fromarray(np.clip(im, 0, 255).astype('uint8')).save(f'{OUT}/{n}.jpg', quality=86)
s = Image.new('RGB', (N * 4, N * 4))
for i, n in enumerate(PIG):
    s.paste(Image.open(f'{OUT}/{n}.jpg'), (i % 4 * N, i // 4 * N))
s.resize((900, 900)).save('/tmp/w/oil.png')
