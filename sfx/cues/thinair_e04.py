"""Wood, brass and clockwork: chess pieces, cabinet doors, a machine that ticks because somebody inside is moving.

    python3 -m sfx sfx/cues/thinair_e04.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e04.json"
OUT = "public/thinair/e04-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def tock(t, g=0.5, pan=0.0, f=300):
        put(t, click(f, 0.09), g, pan)
        put(t, pop(f * 0.9, f * 0.6, 0.07), g * 0.5, pan)

    def gears(a, b, g=0.2, dt=0.17):
        t, i = a, 0
        while t < b:
            put(t, click(1500 if i % 2 else 1150, 0.03), g, (i % 4) * 0.25 - 0.4)
            t, i = t + dt, i + 1

    def screw(t, g=0.4):
        put(t, chime([1318.5, 1976], dur=0.4, tau=0.09), g * 0.45)
        put(t, click(700, 0.06), g)

    def creak(t, pan=0.0, g=0.35):
        for i in range(6):
            put(t + i * 0.07, blip(190 + i * 17 + (i % 2) * 26, 0.07, 0.03), g * 0.6, pan)
        put(t + 0.5, click(240, 0.09), g * 1.3, pan)

    # the king goes over
    put(s(0) + 1.05, whoosh(0.5, 300, 900, peak=0.8), 0.4)
    tock(s(0) + 1.55, 1.0, 0, 220)
    tock(s(0) + 1.7, 0.45, 0.05, 260)
    tock(s(0) + 1.82, 0.25, 0.05, 290)
    creak(s(1) - 0.1, 0.4)
    gears(s(1) + 0.35, tl["ident"]["start"] - 0.2, 0.26)
    screw(s(2) + 0.2)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for n in list(cut.values())[:-1]:  # the gear iris: ratchet, then a brass ring
        put(n - 0.3, whoosh(0.8, 240, 1300, peak=0.6), 0.32)
        for i in range(8):
            put(n - 0.25 + i * 0.085, click(900 + i * 70, 0.03), 0.3, i * 0.1 - 0.4)
        put(n + 0.45, chime([1046.5, 1568], dur=0.5, tau=0.12), 0.1)
    # workshop, then curtain
    gears(tl["ident"]["end"], s(5) - 0.3, 0.16, 0.2)
    for i in range(4):
        put(s(3) + 0.3 + i * 0.9, scratch(0.16), 0.4, 0.4)
        put(s(3) + 0.5 + i * 0.9, click(850, 0.05), 0.4, 0.4)
    screw(s(4) + 0.15)
    put(s(5) - 0.35, whoosh(0.8, 300, 900, peak=0.7), 0.5)
    put(s(5) + 0.25, whoosh(0.8, 400, 1300, peak=0.5), 0.5)
    put(s(5) + 0.95, chime([523.25, 659.25, 784], dur=0.9, tau=0.3), 0.22)
    screw(s(5) + 1.6)
    # labels, one move
    screw(s(6) + 0.85)
    screw(s(7) + 0.7)
    gears(s(8) - 0.25, s(8) + 1.0, 0.3, 0.1)
    tock(s(8) + 1.12, 0.9, 0.2)
    # doors
    for i in range(3):
        creak(s(10) + 0.1 + i * 0.32, i * 0.45 - 0.45)
    gears(s(10) + 0.5, e(11) + 0.1, 0.3, 0.12)
    for i in range(4):
        put(s(11) + 0.1 + i * 0.13, pop(280 + 40 * i, 420, 0.1), 0.25, i * 0.4 - 0.6)
    # the cheat, the correction, the sweep
    put(s(12) + 0.7, scratch(0.45), 0.35, -0.2)
    tock(s(12) + 1.3, 0.8, -0.2)
    put(s(12) + 1.55, blip(155, 0.5, 0.2), 0.45)
    put(s(12) + 1.7, blip(147, 0.6, 0.25), 0.45)
    gears(s(13) + 0.35, s(13) + 1.0, 0.3, 0.09)
    tock(s(13) + 1.02, 0.9, 0.2)
    w = s(14) + 0.25
    put(w, whoosh(0.65, 220, 1500, peak=0.55), 0.7)
    for i in range(16):
        tock(w + 0.1 + i * 0.042, 0.75 - i * 0.02, 0.6 - i * 0.08, 260 + (i * 7 % 5) * 45)
    for i in range(9):
        tock(w + 1.05 + i * 0.09 * (1 + i * 0.05), 0.4 - i * 0.03, (i % 3) * 0.5 - 0.5, 210 + (i * 5 % 4) * 40)
    # the secret: flats slide off, a match, a face
    put(s(15) - 0.1, whoosh(1.3, 180, 700, peak=0.8), 0.35)
    gears(s(16) - 0.3, s(17) - 0.2, 0.28, 0.13)
    put(s(16) + 0.3, pop(300, 700, 0.18), 0.6)
    for i in range(3):
        put(s(17) - 0.2 + i * 0.14, scratch(0.5), 0.5, (-1) ** i * 0.6)
    put(s(17) + 0.85, impact(0.4), 0.3)
    put(s(17) + 0.62, scratch(0.14), 0.7, -0.5)
    put(s(17) + 0.74, whoosh(0.5, 900, 2600, peak=0.3), 0.45, -0.5)
    put(s(18) + 0.05, chime([392, 466.16, 587.33, 784], dur=1.3, tau=0.45), 0.35)
    screw(s(18) + 0.65)
    # how: a seat on rails, a candle, five magnets
    a = cut["how"]
    for i in range(int((s(20) - a) / 0.11)):
        put(a + i * 0.11, click(520 + (i % 3) * 60, 0.03), 0.22, 0.5 if (i // 6) % 2 else -0.5)
    screw(s(19) + 0.35)
    put(s(20) + 0.12, scratch(0.12), 0.6, -0.6)
    put(s(20) + 0.2, whoosh(0.4, 900, 2400, peak=0.3), 0.4, -0.6)
    screw(s(21) + 0.2)
    for i in range(4):
        t = s(21) + 0.2 + 0.525 * i
        tock(t + 0.3, 0.6, i * 0.25 - 0.4)
        put(t + 0.32, chime([1174.7 + i * 130], dur=0.3, tau=0.08), 0.22, i * 0.25 - 0.4)
    # the tour, the fire
    t, i = cut["tour"] + 0.2, 0
    while t < s(23):
        put(t, click(230 if i % 2 else 280, 0.06), 0.24, 0.2 - 0.4 * (i % 2))
        t, i = t + 0.225, i + 1
    for i in range(4):
        screw(s(22) + 0.4 + i * 0.75, 0.35)
    f = s(23) + 0.15
    put(f, whoosh(1.3, 200, 1500, peak=0.6), 0.6)
    t, i = f + 0.4, 0
    while t < e(24) + 0.2:
        put(t, click(700 + (i * 13 % 7) * 260, 0.03), 0.16 + (i % 3) * 0.08, (i * 5 % 9) * 0.2 - 0.8)
        if i % 9 == 0:
            put(t, whoosh(1.4, 220, 620 + 60 * (i % 4), peak=0.5, q=0.6), 0.24, (i % 2) * 0.8 - 0.4)
        t, i = t + 0.07 + (i * 11 % 5) * 0.025, i + 1
    put(e(24) - 0.1, blip(130.8, 0.8, 0.3), 0.35)
    # today: chat bubbles; then a knock, and the screen is a door
    for i, d in enumerate((0.1, 0.6, 1.15, 1.7)):
        put(s(25) + d, pop(520 + 90 * (i % 2), 800, 0.12), 0.45, 0.3 if i % 2 == 0 else -0.3)
    for d in (0.1, 0.28, 0.46):
        tock(s(26) + d, 0.9, 0, 200)
    creak(s(26) + 0.95, -0.3, 0.5)
    put(s(26) + 1.55, pop(300, 700), 0.45)
    for i in range(12):
        put(s(26) + 1.7 + i * 0.12, click(1900 + (i * 5 % 4) * 150, 0.03), 0.22, (i % 4) * 0.1)
    put(e(26) + 0.45, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
