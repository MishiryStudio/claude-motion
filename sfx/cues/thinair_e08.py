"""A box of wooden blocks: knocks, clacks and one tower that comes down short.

    python3 -m sfx sfx/cues/thinair_e08.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e08.json"
OUT = "public/thinair/e08-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def wood(t, f=420, g=0.4, pan=0.0):  # one block landing on another
        put(t, click(f, 0.05), g, pan)
        put(t, blip(f * 0.62, 0.06, 0.02), g * 0.6, pan)

    def sign(t, g=0.4):
        put(t, pop(340, 700, 0.12), g)
        put(t + 0.06, click(880, 0.04), g * 0.7)

    # the tower goes up block by block, money arriving
    for i in range(15):
        k = (i + 1) / 16
        wood(0.05 + 2.4 * k * k, 300 + i * 26, 0.5, -0.1 + (i % 3) * 0.1)
    for i in range(12):
        put(0.8 + i * 0.22, whoosh(0.1, 1600, 2800, peak=0.4), 0.16, 0.5)
    sign(1.0, 0.5)
    put(s(1) - 0.15, whoosh(0.4, 2400, 200, peak=0.75), 0.8)
    put(s(1) + 0.27, impact(0.7), 0.9)
    for i in range(5):
        wood(s(1) + 0.33 + i * 0.08, 240 + (i * 5 % 4) * 60, 0.5 - i * 0.06, (-1) ** i * 0.3)
    put(s(1) + 0.4, blip(233, 0.4, 0.14), 0.4)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for n, c in enumerate(cut.values()):  # the wall of blocks
        for r in range(9):
            wood(c - 0.26 + r * 0.026, 260 + r * 34 + n * 6, 0.42, (r * 5 % 4) * 0.2 - 0.3)
        put(c + 0.02, whoosh(0.42, 1500, 260, peak=0.5), 0.4)
        for r in range(4):
            wood(c + 0.2 + r * 0.05, 200 + r * 20, 0.2)
        sign(c + 0.24, 0.32)
    # texas
    sign(s(2) + 0.15)
    wood(s(2) + 0.5, 330)
    wood(s(2) + 0.7, 390)
    sign(s(2) + 1.0)
    for i in range(7):
        wood(s(3) - 0.45 + i * 0.12, 300 + i * 45, 0.45, 0.4)
    put(s(3) + 0.4, whoosh(1.9, 200, 900, peak=0.25, q=0.6), 0.75, 0.4)
    put(s(3) + 0.42, impact(0.4), 0.4, 0.4)
    for i in range(14):
        put(s(3) + 1.5 + i * 0.1, chime([1865 + (i * 7 % 5) * 170, 2794], dur=0.2, tau=0.05), 0.14, (-1) ** i * 0.5)
    for i in range(9):
        wood(s(4) - 0.1 + i * 0.12, 190, 0.22, 0.6 - i * 0.1)
    for i in range(3):
        wood(s(4) + 0.4 + i * 0.14, 270 + i * 20, 0.4)
    # the plan
    sign(s(5) + 0.7, 0.45)
    put(s(6) - 0.25, whoosh(0.5, 700, 1800), 0.55)
    wood(s(6) + 0.3, 250)
    for i in range(6):
        put(s(6) + 0.2 + i * 0.19, scratch(0.17), 0.5, 0.2)
    for i in range(3):
        put(s(6) + 1.35 + i * 0.12, chime([1175 + i * 390], dur=0.5, tau=0.12), 0.25, 0.3)
    for i in range(11):
        put(s(7) + 0.05 + i * 0.12, whoosh(0.1, 1500, 2700, peak=0.4), 0.26, 0.4 - i * 0.06)
        put(s(7) + 0.45 + i * 0.12, click(1100 + i * 40, 0.03), 0.3)
    put(s(7) + 1.35, chime([784, 987.8, 1174.7, 1568], dur=1.0, tau=0.3), 0.32)
    # is that it?
    for i in range(6):
        put(s(8) - 0.05 + i * 0.075, click(520, 0.05), 0.25 + i * 0.03)
    put(s(8) + 0.45, whoosh(0.55, 400, 1900, peak=0.7), 0.7)
    for i, f in enumerate((311.1, 277.2, 233.1)):
        put(s(8) + 1.05 + i * 0.13, blip(f, 0.25, 0.1), 0.35)
    for i in range(7):
        put(s(9) + 0.12 + i * 0.1, click(900 + i * 60, 0.03), 0.35, -0.2)
    sign(s(9) + 0.55)
    for i in range(24):
        put(s(9) + 1.38 + i * 0.046, click(700 + i * 50, 0.025), 0.3, -0.4)
    sign(s(9) + 2.1, 0.5)
    # no stairs
    sign(s(10) + 0.15)
    put(s(10) + 0.88, impact(0.4), 0.55)
    put(s(10) + 0.88, blip(156, 0.35, 0.14), 0.4)
    put(s(11) - 0.2, whoosh(0.4, 400, 1300), 0.45, 0.4)
    wood(s(11) + 0.28, 180, 0.7, 0.2)
    t, i = s(11) + 0.5, 0
    while t < e(11) + 0.2:
        wood(t, 330 + i * 28, 0.34, 0.15)
        t, i = t + 0.35, i + 1
    # inches
    sign(s(12) + 0.15)
    put(s(13), whoosh(0.5, 500, 1700), 0.45, 0.3)
    put(s(13) + 2.3, pop(500, 1100, 0.1), 0.55, 0.3)
    put(s(13) + 2.32, chime([1396.9, 1760], dur=0.6, tau=0.14), 0.35, 0.3)
    sign(s(13) + 3.05, 0.3)
    put(s(13) + 3.3, whoosh(0.6, 2600, 300, peak=0.6), 0.65, -0.3)
    put(s(13) + 3.45, scratch(0.14), 0.55, 0.3)
    put(s(13) + 3.9, pop(900, 1500, 0.08), 0.5, -0.3)
    for i in range(3):
        put(s(14) - 0.15 + i * 0.09, blip(196 + i * 30, 0.12, 0.05), 0.35, i * 0.2 - 0.4)
    # the court
    sign(s(15) + 0.1)
    t, i = s(15) + 0.5, 0
    while t < s(16) - 0.5:
        put(t, blip(150 + (i * 5 % 4) * 28, 0.12, 0.05), 0.2, (-1) ** i * 0.4)
        t, i = t + 0.17, i + 1
    for d, g in ((0, 1.0), (0.24, 0.6)):
        put(s(16) - 0.12 + d, impact(0.35), 0.8 * g)
        wood(s(16) - 0.12 + d, 300, 0.9 * g)
    # the archive
    sign(s(17) + 0.1)
    for q in (s(17) + 0.4, s(17) + 0.8, s(18) + 0.1, s(18) + 0.55):
        put(q, whoosh(0.22, 300, 800, peak=0.7), 0.5, 0.2)
        wood(q + 0.22, 230, 0.5, 0.2)
        put(q + 0.4, whoosh(0.3, 1800, 2400, peak=0.3, q=0.5), 0.12, 0.2)
    put(s(18) + 1.91, impact(0.5), 0.8)
    put(s(18) + 1.91, click(400, 0.1), 0.8)
    # still there
    sign(s(19) + 0.35)
    put(s(19) + 0.4, chime([523.25, 659.25, 784], dur=1.0, tau=0.3), 0.3)
    for d in (0.5, 1.1, 1.75):
        put(s(20) + d, click(2200, 0.05), 0.75, 0.2)
        put(s(20) + d, whoosh(0.2, 2600, 3200, peak=0.1), 0.35, 0.2)
    # read it?
    for i in range(6):
        put(s(21) + 0.35 + i * 0.16, scratch(0.14), 0.55, -0.3)
    put(s(22) - 0.15, whoosh(0.55, 500, 1700), 0.5, 0.3)
    put(s(22) + 0.45, pop(500, 1100, 0.1), 0.5, 0.2)
    put(e(22) + 0.45, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
