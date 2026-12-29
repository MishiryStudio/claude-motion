"""The counting house: notes riffling, a steel nib, coins, and one curtain.

    python3 -m sfx sfx/cues/thinair_e07.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "thinair/e07.json"
OUT = "public/thinair/e07-sfx.wav"
TARGET_LUFS = -20.0


def score(mix, tl):
    put, L = mix.put, tl["lines"]
    order = list(dict.fromkeys(l["scene"] for l in L))
    first = {s: next(l["start"] for l in L if l["scene"] == s) for s in order}
    last = {s: [l["end"] for l in L if l["scene"] == s][-1] for s in order}
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    cut = {b: (first[b] + last[a]) / 2 - 0.05 for a, b in zip(order, order[1:])}

    def note(t, g=0.3, pan=0.0):
        put(t, whoosh(0.11, 1400, 2800, peak=0.35), g, pan)
        put(t + 0.05, click(1250, 0.03), g * 0.7, pan)

    def seal(t, g=1.0):
        put(t, impact(0.45), 0.55 * g)
        put(t, click(400, 0.1), 0.8 * g)

    def ribbon(t, g=0.45):
        put(t, whoosh(0.2, 700, 1900, peak=0.6), g * 0.7)
        put(t + 0.08, pop(320, 560, 0.12), g)

    def coins(a, b, dt=0.14, g=0.14):
        t, i = a, 0
        while t < b:
            put(t, chime([1865 + (i * 7 % 5) * 170, 2794], dur=0.24, tau=0.06), g, (-1) ** i * 0.5)
            t, i = t + dt, i + 1

    coins(0.1, tl["ident"]["start"] - 0.1, 0.17)
    ribbon(s(1) + 0.1, 0.6)
    put(s(1) - 0.02, chime([392, 493.9, 587.33], dur=1.2, tau=0.4), 0.3)
    if tl["ident"].get("card", True):
        i0 = tl["ident"]["start"]
        put(i0 - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.35)
        put(i0 + 0.05, pop(180, 640, 0.25), 0.8)
        put(i0 + 0.3, chime([392, 587.33, 784], dur=1.0, tau=0.35), 0.25)
    for n in cut.values():  # four notes off the stack
        for i in range(4):
            note(n - 0.32 + i * 0.105, 0.42 + i * 0.04, 0.3 - i * 0.2)
        put(n + 0.14, scratch(0.2), 0.3, -0.4)
    ribbon(s(2) + 0.15)
    ribbon(s(2) + 2.2)
    put(s(3) - 0.2, whoosh(0.6, 400, 1500), 0.4)
    ribbon(s(3) + 0.25)
    ribbon(s(4) + 0.1)
    # the whisper, the paper
    put(s(5) - 0.1, whoosh(0.9, 2200, 3000, peak=0.4, q=0.5), 0.22, -0.3)
    ribbon(s(5) + 0.9)
    put(s(5) + 1.9, blip(622, 0.3, 0.1), 0.3, 0.4)
    for i in range(9):
        note(s(6) + 0.1 + i * 0.2, 0.42, 0.5 - i * 0.05)
        put(s(6) + 0.5 + i * 0.2, click(300 + i * 12, 0.06), 0.4)
    ribbon(s(6) + 0.9)
    # she signs
    n = 11
    for i in range(n):
        put(s(7) - 0.1 + 1.65 * i / n, scratch(0.13), 0.6 if i % 3 else 0.8, i * 0.1 - 0.5)
    put(s(7) + 1.6, click(900, 0.05), 0.4, 0.4)
    seal(s(8) + 0.28, 1.1)
    # nobody asks
    put(s(9) + 0.35, whoosh(0.3, 500, 1500), 0.4)
    for i in range(4):
        put(s(9) + 1.0 + i * 0.15, blip(262 + i * 33, 0.14, 0.06), 0.25)
    put(s(10), whoosh(0.2, 1800, 500, peak=0.3), 0.5)
    ribbon(s(10) + 0.15, 0.6)
    for i, f in enumerate((311.1, 293.7, 277.2)):
        put(s(10) + 0.3 + i * 0.16, blip(f, 0.35, 0.14), 0.4)
    # the vault
    for i in range(7):
        put(s(11) + i * 0.07, click(1700, 0.03), 0.4, -0.4)
    put(s(11) + 0.4, whoosh(0.8, 160, 500, peak=0.6), 0.5, -0.4)
    put(s(11) + 0.45, impact(0.5), 0.35, -0.4)
    for i in range(int((e(12) + 0.2 - s(11) - 0.9) / 0.12)):
        note(s(11) + 0.9 + i * 0.12, 0.26, 0.3)
    t, i = s(12), 0
    while t < s(12) + 1.6:
        put(t, click(1000 + i * 25, 0.03), 0.3)
        t, i = t + 0.07, i + 1
    put(s(12) + 1.7, chime([784, 987.8, 1174.7, 1568], dur=1.0, tau=0.3), 0.35)
    # the calendar, the writ, the curtain
    for i in range(3):
        note(s(13) + 0.3 + 1.9 * (i + 1) / 4, 0.6, 0.4)
    put(s(14) - 0.05, whoosh(0.3, 400, 1300), 0.45, 0.4)
    seal(s(14) + 0.15, 0.7)
    put(s(15) - 0.05, whoosh(0.7, 900, 200, peak=0.85), 0.8)
    put(s(15) + 0.6, impact(0.9), 0.9)
    put(s(15) + 0.62, whoosh(0.4, 300, 150, peak=0.1), 0.5)
    # the doors of the bank
    for i in range(5):
        put(s(16) + 1.0 + i * 0.17, blip(180 + i * 14, 0.08, 0.04), 0.3)
    seal(s(16) + 2.25)
    put(s(16) + 2.4, pop(260, 420), 0.4)
    for i in range(6):
        put(s(16) + 2.5 + i * 0.13, blip(150 + (i * 5 % 4) * 25, 0.12, 0.05), 0.22, (-1) ** i * 0.5)
    ribbon(s(17) + 0.8, 0.6)
    put(s(17) + 0.85, impact(0.4), 0.4)
    # bars
    ribbon(s(18) + 0.3)
    put(s(18) + 1.1, whoosh(0.26, 300, 1200, peak=0.9), 0.5)
    put(s(18) + 1.35, impact(0.7), 0.8)
    put(s(18) + 1.35, chime([311.1, 466.2], dur=0.8, tau=0.2), 0.3)
    put(s(19) + 0.4, blip(98, 1.6, 0.7), 0.45)
    # would you?
    put(s(20) + 0.6, whoosh(0.4, 500, 1400), 0.4, -0.4)
    for i, f in enumerate((392, 370, 349.2, 329.6)):
        put(s(20) + 1.7 + i * 0.13, blip(f, 0.2, 0.08), 0.28, -0.4)
    put(s(21), scratch(0.2), 0.5)
    put(s(21) + 0.32, chime([1568, 2349], dur=0.5, tau=0.12), 0.3, 0.4)
    put(e(21) + 0.45, chime([523, 659, 784], dur=1.2, tau=0.4), 0.28)
