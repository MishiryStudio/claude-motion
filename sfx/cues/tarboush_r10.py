"""Short effects only for season two, reel 10: sand, canvas, wood on a model table. No battle score; the graves are silent.

    python3 -m sfx sfx/cues/tarboush_r10.py
"""
from sfx.lines import line_at
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r10.json"
OUT = "public/tarboush/r10.wav"
TARGET_LUFS = -14.0


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    def pin(t, pan=0.0):
        put(t, click(1100, 0.06), 0.6, pan)
        put(t + 0.02, pop(300, 200, 0.08), 0.3, pan)

    pin(at("canvas", 0.52), 0.3)
    for i in range(3):
        put(at("canvas", 0.0) + i * 0.42, whoosh(0.75, 380 + i * 120, 900, peak=0.45), 0.4, -0.4 + i * 0.4)
    for i in range(9):
        put(at("canvas", 0.08) + i * 0.09, click(300 + (i % 3) * 90, 0.05), 0.35, 0.3)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)
    for name in ("desert", "armies", "lorry", "dummy", "pipe", "trick", "zero", "bells"):
        t = line[name]["start"] - 0.44
        put(t, scratch(0.55), 0.55)
        put(t + 0.05, whoosh(0.55, 500, 1500, peak=0.5), 0.3)
    put(line["desert"]["start"], scratch(0.8), 0.4, -0.2)
    pin(at("desert", 0.03), 0.4)
    pin(at("desert", 0.12), -0.1)
    for i in range(24):
        put(at("desert", 0.2) + i * 0.09, blip(92 + i % 2 * 3, 0.13, 0.08), 0.22 * (1 - abs(i - 12) / 14), -0.6 + i * 0.05)
    put(at("desert", 0.6), scratch(0.9), 0.6, 0.3)
    for i in range(22):
        put(line["armies"]["start"] + 0.2 + i * 0.1, click(700 + (i * 37) % 200, 0.04), 0.35, 0.4)
    for i in range(13):
        put(at("armies", 0.5) + i * 0.1, click(560 + (i * 37) % 160, 0.04), 0.35, -0.4)
    pin(at("lorry", 0.4), -0.3)
    for k, pan in ((0.66, -0.4), (0.74, 0.4)):
        put(at("lorry", k), whoosh(0.5, 900, 300, peak=0.8), 0.45, pan)
        put(at("lorry", k) + 0.5, impact(0.6), 0.6, pan)
        put(at("lorry", k) + 0.5, click(420, 0.1), 0.7, pan)
    pin(at("lorry", 0.9), 0.3)
    for i in range(3):
        t = line["dummy"]["start"] + i * 0.28
        for j in range(4):
            put(t + j * 0.14, click(480 + j * 60, 0.07), 0.45, (-0.4, 0.4, 0)[i])
        put(t + 0.6, whoosh(0.4, 500, 1200, peak=0.5), 0.35, (-0.4, 0.4, 0)[i])
    t0, t1 = line["pipe"]["start"] + 0.2, at("pipe", 0.62)
    for i in range(17):
        t = t0 + (t1 - t0) * (i + 1) / 18
        put(t, chime([620 + (i * 53) % 140, 1490], dur=0.16, tau=0.035), 0.3, 0.2 - i * 0.02)
        put(t, click(1800, 0.03), 0.35)
    put(at("pipe", 0.68), scratch(1.0), 0.45, -0.3)
    put(line["trick"]["start"] + 0.3, click(2600, 0.05), 0.7)
    put(line["trick"]["start"] + 0.38, click(1500, 0.06), 0.6)
    put(at("trick", 0.56), whoosh(0.8, 500, 1900, peak=0.6), 0.45, 0.4)
    pin(at("trick", 0.75), -0.3)
    pin(at("trick", 0.77), -0.3)
    z = at("zero", 0.72)
    t = line["zero"]["start"]
    while t < z - 0.1:
        put(t, click(2200, 0.03), 0.5)
        t += 0.5
    t, i = z, 0
    while t < line["zero"]["end"] + 0.1:
        put(t, impact(0.9), 0.75 if i == 0 else 0.35 + (i * 7 % 5) * 0.05, ((i * 5) % 7 - 3) / 5)
        t += 0.13 + (i * 3 % 4) * 0.045
        i += 1
    pin(line["bells"]["start"] + 0.1)
    put(at("bells", 0.18), whoosh(1.6, 300, 900, peak=0.6), 0.4, -0.5)
    m = at("bells", 0.44)
    put(m, scratch(1.5), 0.4)
    t, i = m + 1.5, 0
    while t < line["bells"]["end"] - 0.2:
        put(t, chime([311.13, 622.25, 740.0, 933.0], dur=2.0, tau=0.6), 0.4 if i % 2 == 0 else 0.3, -0.2 + 0.4 * (i % 2))
        t += 0.75
        i += 1
