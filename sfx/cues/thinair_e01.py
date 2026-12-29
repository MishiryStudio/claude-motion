"""Short effects only, kept under the narrator: ticket punch and tear, tram bell and wheels, coins, a fight.

    python3 -m sfx sfx/cues/thinair_e01.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e01.json"
OUT = "public/thinair/e01-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s = lambda i: L[i]["start"]

    def bell(t, g=0.3, pan=0.0):
        for d in (0, 0.2):
            put(t + d, chime([1318, 1980, 3120], dur=0.8, tau=0.2), g, pan)

    def stamp(t):
        put(t, impact(0.5), 0.6)
        put(t, click(420, 0.1), 0.8)

    def coin(t, g=0.25, pan=0.0):
        put(t, chime([2093, 3160], dur=0.6, tau=0.15), g, pan)

    def rails(a, b, g=0.22, pan=0.0):
        t = a
        while t < b:
            put(t, click(230, 0.07), g, pan)
            put(t + 0.13, click(190, 0.07), g * 0.8, pan)
            t += 0.62

    bell(0.05)
    rails(0.3, 1.8)
    put(s(1), pop(300, 520), 0.5, -0.3)
    stamp(s(1) + 1.08)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for a, b in zip(order, order[1:]):
        n = (first[b] + last[a]) / 2 - 0.05
        put(n - 0.32, click(2600, 0.05), 0.8, 0.5)
        put(n - 0.28, click(900, 0.06), 0.7, 0.5)
        put(n - 0.16, whoosh(0.45, 500, 1500, peak=0.6), 0.3)
        put(n - 0.12, scratch(0.22), 0.35)
    bell(s(3) - 0.6, 0.2, 0.4)
    rails(s(3) - 0.9, s(4), 0.2)
    put(s(3) + 1.35, pop(240, 420), 0.45, 0.4)
    for i in range(6):
        put(s(5) + i * 0.11, whoosh(0.14, 1200, 2600, peak=0.4), 0.22, i * 0.15 - 0.4)
    rails(s(6), last["approach"], 0.12)
    put(s(7) + 0.35, scratch(0.18), 0.35, 0.3)
    for i in range(3):
        put(s(8) + i * 0.32, pop(420 + i * 90, 700 + i * 120, 0.1), 0.35, 0.2 - i * 0.2)
    put(s(10) - 0.3, whoosh(0.6, 300, 900, peak=0.7), 0.35)
    put(s(10), pop(260, 480), 0.45)
    put(s(12) - 0.02, impact(0.7), 0.8)
    put(s(12) + 0.02, chime([784, 1175, 1568], dur=0.9, tau=0.3), 0.3)
    stamp(s(13) + 0.38)
    for i in range(8):
        put(s(14) + i * 0.05, click(1300 + i * 60, 0.03), 0.4, -0.4)
    put(s(15), scratch(0.3), 0.4, 0.4)
    put(s(16), whoosh(0.2, 700, 1900), 0.3)
    stamp(s(16) + 1.0)
    coin(s(18) + 0.75, 0.2, -0.2)
    coin(s(18) + 1.5, 0.35, 0.2)
    put(s(20) + 0.1, pop(300, 560), 0.4)
    bell(s(20) + 1.55, 0.28, 0.3)
    rails(s(20) + 1.8, last["ataba"] + 0.3, 0.2, 0.4)
    put(s(21), impact(0.4), 0.4)
    put(s(22) + 0.5, whoosh(0.3, 500, 1100), 0.3, -0.3)
    put(s(23), pop(220, 420), 0.5, -0.3)
    put(s(23) + 0.55, blip(196, 0.5, 0.2), 0.5, 0.3)
    put(s(23) + 0.75, blip(147, 0.6, 0.25), 0.5, 0.3)
    for i in range(6):
        put(s(24) + i * 0.16, impact(0.2), 0.28, (i % 2) - 0.5)
        put(s(24) + 0.07 + i * 0.16, whoosh(0.12, 600, 1800), 0.25, 0.5 - (i % 2))
    stamp(s(24) + 0.98)
    put(s(25) + 0.52, impact(0.8), 0.8)
    put(s(25) + 0.52, chime([311, 466, 705], dur=0.9, tau=0.25), 0.3)
    for i in range(30):
        put(s(26) + i * 0.0317, click(1500, 0.03), 0.3, i / 40 - 0.4)
    for i in range(int((last["film"] - s(27)) / 0.09)):
        put(s(27) + i * 0.09, click(1100, 0.02), 0.09)
    put(s(28), chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
    put(s(28) + 1.35, pop(300, 600), 0.4)
    put(s(30) - 0.2, whoosh(0.4, 500, 1500), 0.35, 0.3)
    coin(last["ask"] + 0.35, 0.35)
    bell(last["ask"] + 0.6, 0.22)
