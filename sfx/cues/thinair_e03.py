"""Paper, pen, sea and one rubber: the sounds of a chart being drawn, sold and wiped clean.

    python3 -m sfx sfx/cues/thinair_e03.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e03.json"
OUT = "public/thinair/e03-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])

    def stamp(t, g=1.0):
        put(t, impact(0.5), 0.6 * g)
        put(t, click(420, 0.1), 0.8 * g)

    def rub(a, b, g=0.5):
        n = 9
        for i in range(n):
            put(a + (b - a) * i / n, scratch((b - a) / n * 1.1), g, (i % 2) * 0.8 - 0.4)

    def steps(a, b, dt, g=0.22):
        t, i = a, 0
        while t < b:
            put(t, click(250 if i % 2 else 210, 0.06), g, i * 0.03 - 0.2)
            t, i = t + dt, i + 1

    def sea(a, b, g=0.2):
        t, i = a, 0
        while t < b:
            put(t, whoosh(1.5, 260, 700 + 90 * (i % 3), peak=0.5, q=0.6), g, (i % 3 - 1) * 0.5)
            t, i = t + 0.95, i + 1

    steps(0.05, s(2) - 0.1, 0.39)
    rub(s(2) - 0.1, e(2) + 0.15, 0.6)
    put(s(2) + 0.52, pop(200, 620, 0.25), 0.7)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for a, b in zip(order, order[1:]):
        n = (first[b] + last[a]) / 2 - 0.05
        put(n - 0.34, whoosh(0.9, 240, 1100, peak=0.55), 0.34)
        put(n + 0.35, scratch(0.12), 0.2, 0.3)
    # London: the engraving draws itself, he pops up, the crown lands
    for i in range(5):
        put(tl["ident"]["end"] + 0.35 + i * 0.28, scratch(0.24), 0.26, i * 0.2 - 0.4)
    put(s(4) - 0.45, whoosh(0.35, 250, 900), 0.35)
    put(s(4) + 0.32, pop(260, 480), 0.35)
    c = s(5) + 0.25
    put(c, chime([1046.5, 1568, 2093], dur=0.9, tau=0.28), 0.35)
    put(c, click(700, 0.06), 0.5)
    put(s(6), scratch(1.0), 0.32, -0.2)
    put(s(6) + 0.85, pop(420, 240, 0.2), 0.55, -0.5)
    # for sale: book, notes, flags
    put(s(7) + 0.35, whoosh(0.45, 500, 1500, peak=0.6), 0.4)
    put(s(7) + 0.85, click(300, 0.08), 0.45)
    for i in range(9):
        put(s(8) - 0.05 + i * 0.09, whoosh(0.12, 1300, 2600, peak=0.4), 0.24, 0.5 - i * 0.12)
        put(s(9) + 0.1 + i * 0.15, click(480 + 30 * i, 0.07), 0.5, (i % 3) * 0.4 - 0.4)
    put(s(9) + 0.77, pop(300, 620), 0.4, -0.3)
    # the loan
    put(s(10) - 0.3, whoosh(0.8, 400, 1400, peak=0.5), 0.35)
    put(s(10) + 0.9, scratch(0.8), 0.32, 0.2)
    for i in range(22):
        put(s(11) + 0.45 + i * 0.085, chime([1865 + (i * 7 % 5) * 160, 2794], dur=0.25, tau=0.06), 0.13, (i % 5) * 0.2 - 0.4)
    stamp(s(11) + 1.17, 0.7)
    # at sea
    sea(s(12) - 0.4, e(13) - 0.6)
    put(s(12) + 0.2, chime([523.25, 1046.5], dur=1.2, tau=0.4), 0.14, -0.4)
    put(s(12) + 0.6, chime([523.25, 1046.5], dur=1.2, tau=0.4), 0.14, 0.4)
    put(s(13) - 0.05, pop(300, 700, 0.2), 0.45)
    # nothing there
    steps(s(14) - 0.6, s(14) + 0.25, 0.39)
    rub(s(14) + 0.25, s(15) + 0.35, 0.5)
    d = (e(15) - s(15)) / 3
    for i in range(3):
        put(s(15) - 0.12 + i * d, pop(420 - 60 * i, 640 - 80 * i, 0.12), 0.35, 0.5 - 0.5 * i)
        put(s(15) + 0.25 + i * d, scratch(0.12), 0.5, 0.5 - 0.5 * i)
        put(s(15) + 0.38 + i * d, scratch(0.12), 0.5, 0.5 - 0.5 * i)
    j = s(16) - 0.1
    for i in range(10):
        put(j + i * 0.06, whoosh(0.16, 500, 1500, peak=0.4), 0.28, (i % 5) * 0.25 - 0.5)
    for k in (0.55, 0.72, 0.89):
        put(j + k, blip(1500, 0.12, 0.05), 0.14, k - 0.7)
    # the cost: almost nothing, one low note per figure that goes
    sea(s(17) - 0.3, e(17), 0.13)
    n = 17
    for q in range(0, n, 2):
        put(s(18) + 0.35 + (e(18) + 0.1 - s(18) - 0.35) * q / n, blip(196 - q * 3, 0.5, 0.2), 0.2, (q % 5) * 0.2 - 0.4)
    # Paris
    put(s(19) - 0.25, pop(220, 520, 0.2), 0.5, -0.3)
    steps(s(20) - 0.1, s(20) + 1.0, 0.1, 0.28)
    put(s(20) - 0.1, whoosh(0.9, 500, 1300, peak=0.5), 0.3)
    put(s(21) - 0.3, whoosh(0.5, 300, 900), 0.3)
    for k in (0.3, 0.52):
        put(s(21) + k, click(340, 0.1), 0.85, 0.3)
        put(s(21) + k, impact(0.3), 0.3, 0.3)
    stamp(s(22) + 0.37)
    # small lie, big lie
    for k in (0.5, 0.62):
        put(s(23) + k, chime([2093, 2637], dur=0.3, tau=0.07), 0.16, k * 4 - 2.2)
    b = s(24) - 0.15
    put(b, whoosh(0.7, 200, 1600, peak=0.6), 0.5)
    put(b + 0.45, impact(0.6), 0.4)
    for i in range(6):
        put(b + 0.75 + i * 0.224, click(1300, 0.04), 0.3, (i % 3) * 0.4 - 0.4)
    # the offer
    d = e(25) - s(25)
    put(s(25) + d * 0.2, click(280, 0.09), 0.6, 0.4)
    for i in range(4):
        put(s(25) + d * 0.45 + i * 0.06, whoosh(0.12, 1300, 2600, peak=0.4), 0.28)
    put(s(25) + d * 0.72, whoosh(0.3, 500, 1400), 0.35, -0.5)
    put(s(26) - 0.05, whoosh(0.3, 600, 1700), 0.35)
    put(s(26) + 0.25, pop(300, 700), 0.45)
    put(e(26) + 0.35, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
