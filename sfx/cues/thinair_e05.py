"""The press room: rollers, stamps, a spinning front page, and coins that never belonged to him.

    python3 -m sfx sfx/cues/thinair_e05.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e05.json"
OUT = "public/thinair/e05-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def stamp(t, g=1.0):
        put(t, impact(0.45), 0.55 * g)
        put(t, click(420, 0.1), 0.8 * g)

    def roller(t, d=0.5):
        for i in range(7):
            put(t + d * i / 7, click(300 + (i % 2) * 90, 0.05), 0.3, 0.6 - i * 0.2)
        put(t, whoosh(d, 500, 1200, peak=0.5), 0.25)

    def coin(t, g=0.25, pan=0.0, k=0):
        put(t, chime([1865 + k * 140, 2794 + k * 90], dur=0.28, tau=0.07), g, pan)

    def steps(a, b, dt, g=0.3):
        t, i = a, 0
        while t < b:
            put(t, click(250 if i % 2 else 205, 0.06), g, i * 0.05 - 0.2)
            t, i = t + dt, i + 1

    put(s(0) + 0.95, whoosh(0.25, 500, 1500), 0.3)
    put(s(0) + 1.05, pop(260, 560), 0.55, 0.1)
    for i in range(9):
        coin(s(1) + 0.35 + i * 0.13, 0.24, 0.3, i % 4)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    roller(tl["ident"]["end"] - 0.55)
    for n in cut.values():  # the front page spins in and slaps down
        for i in range(4):
            put(n - 0.36 + i * 0.1, whoosh(0.16, 500 + 150 * i, 1500 + 250 * i, peak=0.5), 0.26 + i * 0.05, (-1) ** i * 0.4)
        put(n + 0.1, impact(0.3), 0.35)
        put(n + 0.1, scratch(0.1), 0.5)
        roller(n + 0.14)
    # the photographer, the calling cards
    put(s(2) + 0.96, click(1500, 0.05), 0.7)
    put(s(2) + 1.0, whoosh(0.5, 1800, 500, peak=0.1), 0.6)
    for i in range(3):
        put(s(3) + 0.18 + i * 0.42, whoosh(0.14, 1200, 2400, peak=0.4), 0.3, 0.5)
        put(s(3) + 0.26 + i * 0.42, click(520 - i * 50, 0.07), 0.6, 0.5)
    # the ship, the walk, the law
    for d in (0.0, 0.65):
        put(s(4) + d, blip(110, 0.55, 0.35), 0.6, 0.5)
        put(s(4) + d, blip(138.6, 0.55, 0.35), 0.45, 0.5)
    steps(s(5), s(5) + 1.9, 0.35)
    put(s(6) + 0.1, pop(300, 620, 0.2), 0.5, 0.1)
    stamp(s(6) - 0.12, 0.6)
    # the offer
    stamp(s(7) + 0.12, 0.6)
    stamp(s(8) + 0.8)
    put(s(9) + 0.25, whoosh(0.55, 900, 250, peak=0.8), 0.5)
    put(s(9) + 0.72, impact(0.4), 0.5)
    put(s(10) - 0.1, blip(220, 0.25, 0.1), 0.3)
    n = int((e(10) + 0.2 - s(10) - 0.35) / 0.32)
    for i in range(n):
        t = s(10) + 0.35 + i * 0.32
        coin(t, 0.32, 0.2, i % 5)
        put(t + 0.05, click(700, 0.05), 0.4)
    steps(s(10), e(10), 0.21, 0.18)
    # the counter spins and gives up
    t, i = cut["count"] + 0.2, 0
    while t < s(12):
        put(t, click(1000 + (i % 3) * 180, 0.03), 0.34, (i % 3) * 0.4 - 0.4)
        t, i = t + 1 / 11, i + 1
    for i in range(3):
        put(s(12) + 0.02 + i * 0.05, click(380, 0.09), 0.7, i * 0.4 - 0.4)
    put(s(12) + 0.15, blip(196, 0.4, 0.15), 0.35)
    put(s(12) + 0.4, blip(174.6, 0.6, 0.2), 0.35)
    put(s(13) + 0.9, whoosh(1.7, 250, 1000, peak=0.7), 0.4)
    put(s(13) + 2.72, pop(260, 640, 0.2), 0.5)
    # hat, coat, salute
    put(s(14) + 0.15, click(420, 0.08), 0.4, -0.4)
    put(s(15) + 0.1, whoosh(0.55, 400, 1700, peak=0.6), 0.5, 0.3)
    put(s(15) + 0.65, pop(420, 240, 0.15), 0.6)
    for i in range(3):
        put(s(15) + 0.45 + i * 0.07, blip(230 + i * 30, 0.07, 0.03), 0.3)
    steps(s(15) + 0.85, s(15) + 2.95, 0.39, 0.4)
    put(s(15) + 1.2, click(900, 0.06), 0.5, -0.5)
    # not the bridge: the cheque
    put(s(16) + 1.68, scratch(0.12), 0.6)
    stamp(s(16) + 1.86, 0.8)
    put(s(17) - 0.35, whoosh(0.45, 400, 1500), 0.45)
    for i in range(7):
        put(s(17) + 0.1 + i * 0.17, scratch(0.14), 0.45, i * 0.15 - 0.5)
    stamp(s(17) + 1.91)
    # life
    put(s(18) + 1.5, whoosh(0.28, 300, 1200, peak=0.9), 0.5)
    put(s(18) + 1.75, impact(0.8), 0.8)
    put(s(18) + 1.75, chime([311.1, 466.2], dur=0.8, tau=0.2), 0.3)
    stamp(s(18) + 2.11, 0.7)
    for i in range(9):
        put(s(19) + 0.35 + i * 0.155, click(640, 0.05), 0.35, 0.4)
    put(s(19) + 1.75, blip(98, 1.2, 0.5), 0.5)
    # the saying
    put(s(20) + 0.35, pop(420, 700), 0.45, 0.4)
    put(s(21) - 0.05, pop(240, 520, 0.2), 0.6, -0.3)
    put(s(21) + 0.7, chime([1318.5, 1976], dur=0.5, tau=0.14), 0.25)
    # episode one's tram, on episode five's bridge
    put(s(22) + 0.05, pop(360, 680), 0.45)
    for d in (1.0, 1.22, 2.3):
        put(s(22) + d, chime([1568, 2349], dur=0.5, tau=0.14), 0.35, 0.5 - d * 0.3)
    t = s(22) + 0.7
    while t < s(22) + 3.6:
        put(t, click(190, 0.06), 0.35, 0.6 - (t - s(22)) * 0.35)
        put(t + 0.1, click(230, 0.05), 0.25, 0.6 - (t - s(22)) * 0.35)
        t += 0.42
    stamp(e(22) + 0.45, 0.6)
    put(e(22) + 0.5, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
