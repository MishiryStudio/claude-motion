"""A pop-up storybook: card snapping upright, big pages turning, paper sea.

    python3 -m sfx sfx/cues/thinair_e09.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e09.json"
OUT = "public/thinair/e09-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def card(t, g=0.4, pan=0.0, f=900):  # a card snapping upright
        put(t, whoosh(0.12, 900, 2400, peak=0.7), g * 0.7, pan)
        put(t + 0.09, click(f, 0.04), g, pan)

    def ribbon(t, g=0.4):
        put(t, whoosh(0.16, 700, 2100, peak=0.6), g * 0.8)
        put(t + 0.08, pop(360, 720, 0.12), g)

    def bells(t, notes, g=0.3, dt=0.07, pan=0.0):
        for i, f in enumerate(notes):
            put(t + i * dt, chime([f], dur=0.7, tau=0.18), g, pan)

    def steps(t, n, dt, f=210, g=0.3, pan=0.0):
        for i in range(n):
            put(t + i * dt, blip(f + (i % 2) * 30, 0.06, 0.025), g, pan)

    bells(0.1, (784, 987.8, 1174.7, 1568, 1975.5), 0.28)
    for i in range(4):
        card(0.2 + i * 0.1, 0.3, i * 0.3 - 0.45)
    put(s(1) - 0.1, whoosh(0.4, 400, 2200), 0.6)
    put(s(1) + 0.3, click(480, 0.08), 0.7)
    ribbon(s(1) + 0.3, 0.5)
    for i in range(3):
        put(s(1) + 0.7 + i * 0.2, click(330, 0.05), 0.4)  # the cobbler's hammer
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for c in cut.values():  # fold down, turn the leaf, stand up
        for i in range(3):
            put(c - 0.4 + i * 0.06, click(700 - i * 90, 0.03), 0.35)
        put(c - 0.26, whoosh(0.55, 500, 1900, peak=0.55), 0.7, -0.2)
        put(c + 0.26, impact(0.22), 0.3, 0.3)
        for i in range(5):
            card(c + 0.12 + i * 0.075, 0.36, (i * 3 % 5) * 0.25 - 0.5, 760 + i * 90)
    ribbon(s(2) + 1.0)
    steps(s(3) - 0.05, 6, 0.33, pan=0.4)
    ribbon(s(3) + 1.2)
    for i, f in enumerate((622, 466, 740, 554, 831, 494)):
        put(s(4) + 0.25 + i * 0.16, blip(f, 0.14, 0.06), 0.42, 0.2)
    put(s(4) + 0.1, pop(400, 900, 0.1), 0.4, 0.2)
    for i in range(2):
        put(s(4) + 0.75 + i * 0.2, pop(520, 330, 0.12), 0.45, -0.5)
    # the sailor on his slider
    put(s(5) + 0.05, whoosh(0.55, 250, 900, peak=0.7), 0.6, -0.4)
    for i in range(6):
        put(s(5) + 0.08 + i * 0.08, click(420 + i * 25, 0.03), 0.35, -0.5 + i * 0.06)
    put(s(5) + 1.6, pop(400, 900, 0.1), 0.45, -0.2)
    ribbon(s(6) + 0.45, 0.45)
    put(s(6) + 0.95, chime([1174.7, 1480, 1760], dur=0.9, tau=0.28), 0.35, 0.3)
    ribbon(s(6) + 1.9, 0.35)
    # pirates
    a, t, i = s(7) - 0.2, s(7) - 0.2, 0
    while t < e(8) + 0.2:
        put(t, whoosh(0.85, 250, 700, peak=0.5, q=0.5), 0.34, (-1) ** i * 0.4)
        t, i = t + 0.7, i + 1
    ribbon(s(7) + 0.2)
    for i, f in enumerate((155.6, 146.8, 138.6)):
        put(s(7) + 0.5 + i * 0.18, blip(f, 0.3, 0.12), 0.4)
    put(s(8) + 0.05, whoosh(0.7, 2200, 500, peak=0.35), 0.5)
    put(s(8) + 0.82, whoosh(0.5, 2600, 700, peak=0.08, q=0.4), 0.9, 0.1)
    put(s(8) + 0.82, impact(0.3), 0.4)
    ribbon(s(8) + 0.3, 0.35)
    for i in range(4):
        put(s(8) + 1.15 + i * 0.35, whoosh(0.22, 1300, 700, peak=0.3), 0.4, 0.2 + i * 0.1)
    # no island, no language
    put(s(9) + 0.55, whoosh(0.45, 1600, 250, peak=0.7), 0.65)
    put(s(9) + 1.0, pop(520, 240, 0.18), 0.6)
    ribbon(s(9) + 1.02)
    put(s(10) - 0.35, whoosh(0.45, 600, 1800), 0.6, 0.3)
    for i in range(18):
        put(s(10) + 0.1 + i * 0.09, scratch(0.07), 0.5, 0.5 - (i % 9) * 0.06)
    ribbon(s(11) + 0.05, 0.5)
    bells(s(11) + 0.2, (1174.7, 1568), 0.25)
    # toast of the town
    for i in range(6):
        put(s(12) + 1.7 + i * 0.22, whoosh(0.3, 1100, 2300), 0.4, (-1) ** i * 0.5)
        put(s(12) + 2.1 + i * 0.22, click(600, 0.04), 0.35, (-1) ** i * 0.5)
    for i in range(14):
        put(s(12) + 0.3 + i * 0.11, click(1500 + (i * 7 % 5) * 120, 0.025), 0.22, (i % 5) * 0.25 - 0.5)
    put(s(13) - 0.1, whoosh(0.6, 400, 1700), 0.6)
    put(s(13) + 0.5, scratch(0.45), 0.6)
    ribbon(s(13) + 0.75)
    put(s(13) + 0.8, blip(155.6, 0.6, 0.25), 0.4)
    # found out
    ribbon(s(14) + 0.25)
    put(s(14) + 1.4, blip(622, 0.25, 0.1), 0.35, -0.3)
    put(s(15) - 0.05, whoosh(0.4, 500, 2300), 0.6, 0.3)
    put(s(15), pop(400, 950, 0.1), 0.55, -0.2)
    put(s(15) + 0.35, impact(0.4), 0.55)
    ribbon(s(15) + 0.37, 0.4)
    # forgiven
    put(s(16) + 0.1, whoosh(0.4, 1500, 600), 0.4, 0.3)
    ribbon(s(16) + 0.15, 0.35)
    ribbon(s(17) + 0.5, 0.35)
    bells(s(18) + 0.05, (523.25, 659.25, 784, 1046.5), 0.3, 0.12)
    put(s(18) + 0.8, whoosh(1.1, 300, 900, peak=0.4, q=0.5), 0.6, 0.4)
    put(s(18) + 1.6, whoosh(0.9, 250, 700, peak=0.5, q=0.5), 0.4, -0.3)
    put(s(18) + 1.1, chime([392, 784], dur=1.0, tau=0.35), 0.3)
    # a jar of leeches
    steps(s(19), 4, 0.33, pan=-0.4)
    ribbon(s(19) + 0.3, 0.35)
    for i in range(3):
        put(s(20) + 0.2 + i * 0.18, chime([1244.5 + i * 155], dur=0.35, tau=0.08), 0.35, i * 0.3)
        card(s(20) + 0.1 + i * 0.18, 0.4, i * 0.3, 520)
    for i in range(9):
        put(s(20) + 0.9 + i * 0.19, pop(300 + (i * 5 % 4) * 60, 190, 0.07), 0.26, (i % 3) * 0.3)
    ribbon(s(20) + 0.9, 0.35)
    # name your country
    for i in range(4):
        put(s(21) + 0.8 + i * 0.25, pop(450 + i * 110, 900 + i * 110, 0.1), 0.42, i * 0.35 - 0.5)
    put(e(21) + 0.45, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
