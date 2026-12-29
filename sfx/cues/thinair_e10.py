"""A comic book: panels slamming down, ink scratching, and a burst for every big word.

    python3 -m sfx sfx/cues/thinair_e10.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e10.json"
OUT = "public/thinair/e10-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def panel(t, g=0.6, pan=0.0):
        put(t, whoosh(0.16, 500, 1900, peak=0.85), g * 0.7, pan)
        put(t + 0.13, impact(0.28), g * 0.75, pan)
        put(t + 0.13, click(520, 0.06), g, pan)

    def box(t, g=0.4, pan=0.0):
        put(t, pop(380, 760, 0.1), g, pan)
        put(t + 0.05, click(1000, 0.03), g * 0.7, pan)

    def burst(t, g=0.8, pan=0.0):
        put(t, whoosh(0.12, 1800, 700, peak=0.3), g * 0.8, pan)
        put(t + 0.02, impact(0.55), g, pan)
        put(t + 0.03, pop(240, 900, 0.16), g * 0.7, pan)

    def cross(t, pan=0.0):
        put(t, scratch(0.09), 0.6, pan)
        put(t + 0.1, scratch(0.09), 0.6, pan)
        put(t + 0.14, click(420, 0.08), 0.7, pan)

    put(0.05, whoosh(1.8, 200, 520, peak=0.4, q=0.5), 0.5)
    put(0.4, blip(98, 1.0, 0.4), 0.4, -0.4)
    box(1.3, 0.45, -0.4)
    for d in (2.0, 2.25):
        put(d, chime([2637, 3520], dur=0.4, tau=0.08), 0.22)
    panel(s(1) - 0.12, 0.7)
    burst(s(1) + 0.12, 0.85, 0.3)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for c in cut.values():  # the page torn away
        put(c - 0.3, scratch(0.3), 0.5, 0.3)
        put(c - 0.28, whoosh(0.5, 700, 2600, peak=0.6), 0.8)
        put(c + 0.18, impact(0.25), 0.45)
        put(c + 0.18, click(480, 0.07), 0.6)
    # korea
    for i in range(3):
        put(s(2) + 0.42 + i * 0.7, impact(0.7), 0.45, i * 0.5 - 0.5)
        put(s(2) + 0.42 + i * 0.7, whoosh(0.4, 500, 160, peak=0.05), 0.4, i * 0.5 - 0.5)
    box(s(2) + 0.9, 0.45, -0.4)
    box(s(2) + 2.2, 0.45, 0.4)
    panel(s(3) - 0.16)
    put(s(3) + 0.1, whoosh(1.7, 200, 560, peak=0.4, q=0.5), 0.5)
    for d in (0.35, 0.95):
        put(s(3) + d, blip(116.5, 0.5, 0.25), 0.55)
    box(s(3) + 1.1)
    panel(s(4) - 0.16)
    box(s(4) + 0.3)
    put(s(4) + 0.32, chime([784, 987.8, 1174.7], dur=0.8, tau=0.22), 0.3)
    # who is he
    cross(s(5) + 0.77, 0.4)
    cross(s(5) + 1.62, -0.4)
    panel(s(6) - 0.16, 0.65, 0.3)
    box(s(6) + 0.4)
    panel(s(7) - 0.16, 0.55, -0.4)
    box(s(7) + 0.2, 0.35, -0.4)
    put(s(7) + 0.5, whoosh(0.9, 600, 2000, peak=0.5), 0.55)
    put(s(7) + 1.38, click(1300, 0.04), 0.6, 0.3)
    # the boat
    put(s(8) - 0.1, whoosh(1.0, 220, 600, peak=0.5, q=0.5), 0.5, -0.4)
    put(s(8) + 0.9, whoosh(1.0, 220, 600, peak=0.5, q=0.5), 0.45)
    box(s(8) + 0.5, 0.35, -0.3)
    panel(s(9) - 0.16)
    for i in range(3):
        put(s(9) + i * 0.28, click(260 + i * 30, 0.09), 0.7, (-0.4, 0.3, -0.1)[i])
        put(s(9) + i * 0.28, blip(233 - i * 22, 0.2, 0.09), 0.35)
    burst(s(9) + 1.0, 0.6, 0.5)
    box(s(9) + 1.25, 0.35, 0.4)
    # the operating room
    for i in range(6):
        put(s(10) + i * 0.17, whoosh(0.1, 1400, 2500, peak=0.4), 0.35, -0.4)
    box(s(10) + 0.7, 0.35, -0.5)
    panel(s(11) - 0.16, 0.55, 0.4)
    box(s(11) + 0.2, 0.35, 0.4)
    for i in range(3):
        put(s(11) + 0.6 + i * 0.09, chime([2093 + i * 300], dur=0.3, tau=0.06), 0.3, 0.4)
    panel(s(12) - 0.16, 0.7)
    put(s(12) + 0.1, chime([2637, 3951], dur=0.5, tau=0.1), 0.3, 0.3)
    burst(s(12) + 0.75, 0.6, 0.4)
    put(s(12) + 0.8, chime([784, 987.8, 1174.7, 1568], dur=1.0, tau=0.3), 0.32)
    # the papers
    for i in range(5):
        put(s(13) - 0.1 + i * 0.11, whoosh(0.12, 900, 2000), 0.42, -0.6 + i * 0.1)
    put(s(13) + 0.5, click(420, 0.09), 0.75, -0.3)
    panel(s(14) - 0.16, 0.55, 0.4)
    put(s(14) + 0.15, pop(300, 640, 0.2), 0.55, 0.4)
    panel(s(15) - 0.16, 0.75)
    burst(s(15) + 0.35, 0.7, -0.3)
    box(s(15) + 0.9, 0.35, -0.3)
    # out
    t, i = s(16) + 0.3, 0
    while t < s(16) + 2.6:
        put(t, blip(196 + (i % 2) * 28, 0.07, 0.03), 0.34, 0.5 - i * 0.12)
        t, i = t + 0.35, i + 1
    panel(s(16) + 1.1, 0.5)
    put(s(16) + 1.5, impact(0.5), 0.8, -0.3)
    put(s(16) + 1.5, click(400, 0.1), 0.8, -0.3)
    box(s(16) + 2.2, 0.45, 0.3)
    # prison
    box(s(17) + 0.05, 0.4, 0.3)
    panel(s(18) - 0.16, 0.6, -0.4)
    for i in range(5):
        put(s(18) + 0.45 + i * 0.09, chime([1975 + (i * 5 % 3) * 330], dur=0.2, tau=0.04), 0.2, -0.4)
    box(s(18) + 1.3, 0.4, -0.4)
    panel(s(19) - 0.16, 0.6, 0.4)
    for i in range(3):
        put(s(19) + 0.5 + i * 0.35, whoosh(0.14, 1300, 2300, peak=0.4), 0.3, 0.4)
    burst(s(19) + 1.9, 0.6, 0.4)
    # ten stories, one thing sold
    for i in range(10):
        t = s(20) - 0.15 + i * 0.2
        put(t + 0.14, click(420 + i * 55, 0.06), 0.65, 0.4 - (i % 3) * 0.4)
        put(t + 0.14, pop(300 + i * 60, 600 + i * 90, 0.09), 0.38, 0.4 - (i % 3) * 0.4)
    put(s(21) - 0.35, whoosh(0.36, 300, 2600, peak=0.95), 0.6)
    burst(s(21) + 0.02, 1.1)
    put(s(21) + 0.05, chime([392, 587.33, 784, 1174.7], dur=1.5, tau=0.5), 0.35)
    # which one
    t, i = s(22) + 0.12, 0
    while t < e(22) + 0.3:
        put(t, click(700 + (i * 5 % 4) * 130, 0.04), 0.4, (-0.4, 0.4)[i % 2])
        t, i = t + 0.26, i + 1
    panel(s(22) + 1.0, 0.5)
    burst(s(22) + 1.25, 0.5)
    put(e(22) + 0.45, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
