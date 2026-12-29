"""Short effects only for season two, reel 9: ink plates landing, a hat, a few comic pops. Quiet for the regret section.

    python3 -m sfx sfx/cues/tarboush_r09.py
"""
from sfx.lines import line_at
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r09.json"
OUT = "public/tarboush/r09.wav"
TARGET_LUFS = -14.0


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    def haha(t0, n=3, gain=0.35, pan=0.0):
        for i in range(n):
            put(t0 + i * 0.13, pop(520 - i * 60, 760 - i * 80, 0.11), gain, pan)

    put(0, whoosh(at("week", 0.4), 260, 900, peak=0.85), 0.4)
    put(at("week", 0.4), impact(0.9), 0.6)
    put(at("week", 0.4), click(900, 0.09), 0.8)
    put(at("week", 0.6), blip(98, 0.5, 0.18), 0.6, -0.3)
    haha(at("week", 0.82), pan=0.3)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)
    for name in ("cities", "banned", "satire", "dictator", "dual", "laugh"):
        put(line[name]["start"] - 0.12, whoosh(0.22, 700, 1800, peak=0.4), 0.3, -0.4)
        put(line[name]["start"] + 0.06, click(800, 0.08), 0.6)
    for i in range(2):
        put(line["cities"]["start"] + 0.6 + i * 0.7, chime([415.3, 830.6], dur=1.3, tau=0.4), 0.22, 0.2)
    put(at("cities", 0.26), pop(420, 700), 0.45, 0.3)
    put(at("cities", 0.42), whoosh(0.9, 240, 620, peak=0.6), 0.35, -0.3)
    put(at("cities", 0.88), pop(420, 700), 0.45, -0.3)
    for i in range(34):
        put(line["banned"]["start"] + i * 0.125, click(1500 + (i % 2) * 400, 0.03), 0.2)
    put(at("banned", 0.56), whoosh(1.1, 700, 180, peak=0.6), 0.5, 0.3)
    put(at("banned", 0.8), impact(0.8), 0.7)
    put(at("banned", 0.8), click(420, 0.12), 0.9)
    put(line["satire"]["start"], whoosh(1.7, 600, 2200, peak=0.6), 0.4, 0.3)
    put(at("satire", 0.62), pop(260, 120, 0.22), 1.0)
    put(at("satire", 0.62), click(600, 0.1), 0.6)
    haha(at("satire", 0.7), 4)
    put(at("dictator", 0.36), pop(420, 700), 0.45)
    put(at("dictator", 0.56), click(2400, 0.05), 0.6)
    put(at("dictator", 0.58), whoosh(0.5, 2800, 3600, peak=0.7, q=0.12), 0.12)
    for i in range(7):
        put(at("dictator", 0.62) + i * 0.24, blip(230 + (i * 71) % 120, 0.16, 0.05), 0.35, 0.3)
    put(at("dictator", 0.82), pop(480, 820), 0.45)
    put(at("dual", 0.24), scratch(0.65), 0.7)
    put(at("dual", 0.36), blip(98, 0.4, 0.16), 0.6, -0.3)
    put(at("dual", 0.6), pop(480, 820), 0.5, 0.3)
    for i in range(3):
        put(at("dual", 0.68) + i * 0.17, click(3200, 0.04), 0.4, 0.4)
    put(line["laugh"]["start"], blip(73, 0.9, 0.35), 0.7, -0.2)
    for i, k in enumerate((0.4, 0.5, 0.6, 0.7, 0.8)):
        haha(at("laugh", k), 3, 0.38, 0.3)
        put(at("laugh", k), pop(240 + i * 70, 130 + i * 50, 0.25), 0.5, -0.3)
    put(line["regret"]["start"] + 0.1, whoosh(2.4, 420, 200, peak=0.4), 0.22, -0.4)
    put(at("limits", 0.44), blip(146.8, 0.9, 0.3), 0.5)
    put(line["limits"]["end"] + 0.3, chime([293.66, 440.0, 587.33], dur=1.6, tau=0.5), 0.14)
