"""The studio: bristles on canvas, a lamp, a gavel. The brush is in almost every sound.

    python3 -m sfx sfx/cues/thinair_e06.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e06.json"
OUT = "public/thinair/e06-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def brush(a, d, g=0.4, n=1):
        """n sweeps back and forth across the canvas."""
        for i in range(n):
            t, q = a + d * i / n, d / n
            put(t, whoosh(q * 1.15, 1500 if i % 2 else 2400, 2600 if i % 2 else 1400, peak=0.5, q=0.6), g, (-0.4 if i % 2 else 0.4))
            put(t, scratch(q * 0.8), g * 0.45, (-0.4 if i % 2 else 0.4))

    def tag(t, g=0.5, pan=0.0):
        put(t, pop(230, 420, 0.14), g, pan)
        put(t + 0.02, scratch(0.08), g * 0.8, pan)

    def gavel(t, g=1.0):
        put(t, impact(0.35), 0.6 * g)
        put(t, click(330, 0.1), 0.9 * g)

    for i in range(3):
        put(0.1 + i * 0.4, click(230 - i * 10, 0.07), 0.3, 0.5 - i * 0.5)
    brush(s(1) + 0.05, 0.7, 0.55, 2)
    put(s(1) + 0.75, impact(0.35), 0.35)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for n in cut.values():
        brush(n - 0.42, 0.95, 0.42, 5)
    # Holland, doves, then the red room
    for i in range(4):
        put(tl["ident"]["end"] + 0.2 + i * 0.95, whoosh(0.8, 260, 640, peak=0.5, q=0.6), 0.24, (-1) ** i * 0.3)
    tag(s(2) + 1.45, 0.5, 0.4)
    put(s(3) + 0.1, chime([784, 987.8, 1174.7], dur=1.2, tau=0.4), 0.2)
    for i in range(6):
        put(s(3) + 0.1 + i * 0.12, whoosh(0.09, 900, 1700, peak=0.5), 0.3, i * 0.12)
    brush(s(4) - 0.3, 0.8, 0.45, 4)
    put(s(4) + 0.5, blip(98, 0.9, 0.35), 0.5)
    tag(s(4) + 0.8)
    put(s(5) + 0.05, whoosh(0.4, 400, 1500), 0.45, 0.4)
    put(s(5) + 0.4, chime([659.25, 987.8], dur=0.8, tau=0.25), 0.22, 0.4)
    tag(s(5) + 0.75, 0.4, 0.4)
    # the charge
    put(s(7), click(900, 0.06), 0.6)
    put(s(7) + 0.02, blip(420, 0.3, 0.1), 0.2)
    tag(s(7) + 0.4)
    gavel(s(8) + 0.68, 0.8)
    put(s(9) + 0.1, blip(92.5, 1.4, 0.6), 0.55)
    put(s(9) + 0.4, blip(98, 1.2, 0.5), 0.35)
    brush(s(9) + 1.0, 0.6, 0.45, 2)
    # the price
    tag(s(10) + 0.4, 0.5, 0.4)
    for i in range(44):
        put(s(11) + 0.38 + i * 0.035, chime([1760 + (i * 7 % 6) * 170, 2637], dur=0.22, tau=0.05), 0.13, (i % 12) * 0.13 - 0.7)
    tag(s(11), 0.5)
    put(s(11) + 1.65, chime([1046.5, 1318.5, 1568], dur=0.9, tau=0.3), 0.25)
    # the lamp, the signature
    for i in range(5):
        put(s(12) + 0.2 + i * 0.83, blip(260 + (i % 2) * 30, 0.12, 0.05), 0.14, (-1) ** i * 0.3)
    put(s(13) - 0.15, whoosh(0.3, 400, 1400), 0.4, 0.3)
    brush(s(13) + 0.55, 0.38, 0.7)
    brush(s(14) + 0.15, 0.95, 0.5, 3)
    put(s(14) + 1.1, chime([392, 493.9, 587.33], dur=1.0, tau=0.35), 0.3)
    # painting under guard: quick little strokes
    gavel(s(15) + 0.15, 0.5)
    t, i = s(16), 0
    while t < s(17) + 1.9:
        d = 0.16 + (i * 7 % 4) * 0.05
        brush(t, d, 0.3)
        t, i = t + d + 0.05, i + 1
    for i in range(4):
        put(s(17) - 0.25 + i * 0.12, click(215 + i * 12, 0.08), 0.6, i * 0.3 - 0.5)
    # verdict
    brush(s(18) + 1.0, 0.6, 0.6)
    brush(s(18) + 1.7, 0.8, 0.5, 2)
    gavel(s(19) + 0.35)
    gavel(s(19) + 0.62, 0.7)
    # the candle
    put(s(20) + 1.6, whoosh(0.5, 900, 300, peak=0.2), 0.4)
    put(s(20) + 1.95, blip(196, 1.4, 0.6), 0.3)
    tag(s(20) + 2.35, 0.3, -0.3)
    # the pit, the bridge of paint
    put(s(22) + 1.0, blip(87.3, 1.6, 0.7), 0.5)
    for i in range(5):
        put(s(22) + 1.9 + i * 0.22, click(420 - i * 45, 0.05), 0.32, 0.1)
    brush(s(23), 1.1, 0.65)
    put(s(23) + 1.0, chime([523.25, 659.25, 784, 1046.5], dur=1.4, tau=0.45), 0.35)
    for i in range(9):
        put(s(23) + 1.0 + i * 0.19, click(250 if i % 2 else 210, 0.06), 0.32, i * 0.1 - 0.4)
    # criminal, hero
    for i in range(5):
        put(s(24) + 0.35 + i * 0.05, click(520, 0.07), 0.45, -0.5)
    put(s(24) + 0.42, impact(0.35), 0.4, -0.5)
    put(s(24) + 0.95, chime([784, 987.8, 1174.7], dur=1.0, tau=0.35), 0.35, 0.5)
    put(s(24) + 1.5, pop(300, 640, 0.2), 0.45)
    put(e(24) + 0.45, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
