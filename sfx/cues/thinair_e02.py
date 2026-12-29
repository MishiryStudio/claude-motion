"""Short effects only, kept under the narrator: pencil on drafting paper, iron clanks, rubber stamps, a typewriter.

    python3 -m sfx sfx/cues/thinair_e02.py
"""
from sfx.synth import blip, chime, click, impact, key, pop, scratch, whoosh

TIMELINE = "thinair/e02.json"
OUT = "public/thinair/e02-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s = lambda i: L[i]["start"]

    def clank(t, g=0.3, pan=0.0):
        put(t, chime([311, 740, 1244, 1865], dur=0.6, tau=0.12), g, pan)
        put(t, click(520, 0.06), g * 1.4, pan)

    def stamp(t):
        put(t, impact(0.5), 0.6)
        put(t, click(420, 0.1), 0.8)

    def pencil(t, d=0.3, g=0.35, pan=0.0):
        put(t, scratch(d), g, pan)

    def steps(a, b, dt, g=0.3):
        t, i = a, 0
        while t < b:
            put(t, click(260 if i % 2 else 220, 0.06), g, i * 0.05 - 0.4)
            t, i = t + dt, i + 1

    stamp(1.99)
    for i in range(4):
        clank(s(1) + 0.1 + i * 0.3, 0.24, 0.1)
    for i in range(8):
        put(s(1) + 0.55 + i * 0.09, whoosh(0.12, 1300, 2600, peak=0.4), 0.2, 0.5)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for a, b in zip(order, order[1:]):
        n = (first[b] + last[a]) / 2 - 0.05
        put(n - 0.26, whoosh(0.6, 260, 1300, peak=0.6), 0.32)
        clank(n + 0.2, 0.14, -0.5)
    for i in range(6):
        pencil(s(2) + 0.1 + i * 0.32, 0.22, 0.22, i * 0.15 - 0.4)
    steps(s(3) - 0.15, s(3) + 1.6, 0.285)
    put(s(3) + 1.22, pop(260, 460), 0.4, -0.3)
    pencil(s(4), 0.3, 0.35, 0.3)
    put(s(4) + 0.2, pop(300, 560), 0.4, 0.3)
    for i in range(6):
        pencil(s(5) + i * 0.15, 0.1, 0.22)
    stamp(s(5) + 1.5)
    put(s(6) + 1.37, pop(240, 480), 0.5, 0.3)
    for i in range(9):
        put(s(7) + i * 0.17, whoosh(0.2, 800, 2200, peak=0.4), 0.24, 0.4 - i * 0.1)
    pencil(s(9) + 0.35, 0.35, 0.4, -0.3)
    pencil(s(9) + 0.7, 0.35, 0.4)
    d = s(9) + 1.75
    put(d - 0.5, whoosh(0.6, 200, 700, peak=0.8), 0.45, 0.2)
    put(d + 0.08, impact(0.8), 0.85, -0.2)
    clank(d + 0.1, 0.4, -0.2)
    clank(d + 0.7, 0.22, -0.4)
    for i in range(3):
        put(s(10) + 0.55 + i * 0.34, pop(300 + i * 90, 560 + i * 130, 0.12), 0.45, i * 0.4 - 0.4)
    put(s(11) + 0.1, impact(0.6), 0.55, -0.4)
    for i in range(16):
        put(s(11) + 0.1 + i * 0.06, click(900 + i * 50, 0.025), 0.22, 0.2)
    clank(s(11) + 1.2, 0.26, -0.3)
    put(s(12) + 0.6, whoosh(0.8, 900, 400, peak=0.5), 0.25, 0.4)
    put(s(13) + 0.42, pop(520, 180, 0.2), 0.7)
    put(s(13) + 0.45, chime([1568, 2093], dur=0.5, tau=0.15), 0.2)
    put(s(13) + 1.0, whoosh(0.25, 500, 1100), 0.25, 0.2)
    stamp(s(13) + 1.44)
    put(s(14) + 0.9, blip(196, 0.5, 0.2), 0.45)
    put(s(14) + 1.15, blip(147, 0.6, 0.25), 0.45)
    for i in range(8):
        put(s(15) + i * 0.055, chime([1760, 2217], dur=0.2, tau=0.05), 0.14, 0.4)
    put(s(15), whoosh(0.2, 900, 400), 0.35, -0.3)
    pencil(s(15) + 0.7, 0.2, 0.5, 0.4)
    pencil(s(15) + 0.92, 0.2, 0.5, 0.4)
    put(s(16) + 1.25, pop(280, 520), 0.45)
    stamp(s(16) + 2.24)
    steps(s(17), s(17) + 2.5, 0.105, 0.26)
    for k in (0.35, 0.95):
        put(s(17) + k, blip(2350, 0.3, 0.12), 0.18, -0.4)
        put(s(17) + k + 0.03, blip(2480, 0.28, 0.12), 0.16, -0.4)
    put(s(18) + 0.55, click(2600, 0.05), 0.8, 0.2)
    put(s(18) + 0.63, chime([1865, 2794], dur=0.4, tau=0.1), 0.28, 0.2)
    for i in range(4):
        put(s(19) - 0.15 + i * 0.09, whoosh(0.12, 1200, 2600, peak=0.4), 0.25, i * 0.3 - 0.4)
    stamp(s(19) + 1.29)
    c = s(20) - 0.18
    for i in range(20):
        put(c + 0.25 + i * 0.05, click(1500, 0.03), 0.32, i / 30 - 0.3)
    put(c + 1.6, impact(0.8), 0.75)
    clank(c + 1.6, 0.35)
    put(s(21) - 0.4, whoosh(0.5, 500, 1500), 0.3)
    for i in range(3):
        pencil(s(21) + 0.3 + i * 0.25, 0.18, 0.25)
    txt = "بيّاع تحت التمرين"
    for i in range(len(txt)):
        put(s(23) + i * 1.5 / len(txt), key(), 0.55, i / 40 - 0.2)
    put(s(23) + 1.56, chime([2349, 3520], dur=0.8, tau=0.25), 0.25)
    pencil(s(23) + 1.75, 0.35, 0.4)
    for i in range(8):
        clank(first["ask"] - 0.3 + i * 0.28, 0.13, (i % 2) - 0.5)
    pencil(s(25) + 0.4, 0.3, 0.45)
    put(s(25) + 0.47, pop(300, 700), 0.5, -0.3)
    put(last["ask"] + 0.35, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
