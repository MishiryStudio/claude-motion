"""Short effects only for season two, reel 1: scissors, paper unfolding, one coin ring for every piastre.

    python3 -m sfx sfx/cues/tarboush_r01.py
"""
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r01.json"
OUT = "public/tarboush/r01.wav"
TARGET_LUFS = -14.0
WORDS = {"ankara": 4, "law": 3, "accounts": 2, "honor": 3, "piastre": 2, "money": 3, "factory": 3, "contrast": 4}


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line[name]["start"] + (line[name]["end"] - line[name]["start"]) * k

    def snip(t, pan=0.0, g=0.7):
        put(t, whoosh(0.12, 3200, 5200, peak=0.7), 0.25 * g, pan)
        put(t + 0.09, click(3400, 0.05), g, pan)
        put(t + 0.11, click(1900, 0.05), 0.6 * g, pan)

    def flap(t, pan=0.0, g=0.4):
        put(t, whoosh(0.2, 700, 1900, peak=0.4), g, pan)
        put(t + 0.12, click(700, 0.05), g, pan)

    def coin(t, g=0.3, pan=0.0, f=2093):
        put(t, chime([f, f * 1.51], dur=0.7, tau=0.16), g, pan)

    h = at("hook", 0.34)
    put(h - 0.5, whoosh(0.5, 1600, 400, peak=0.85), 0.4)
    put(h, impact(0.8), 0.9)
    put(h + 0.03, scratch(0.55), 0.9)
    s = tl["ident"]["start"]
    put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
    put(s, impact(0.9), 0.4)
    put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)
    for name, n in WORDS.items():
        t = line[name]["start"]
        if name != "ankara":
            put(t - 0.18, whoosh(0.5, 400, 1500, peak=0.55), 0.45)
            snip(t - 0.12, 0.3)
        for i in range(n):
            put(t + 0.25 + i * 0.09, click(900 + i * 120, 0.05), 0.4, 0.3 - i * 0.2)
    for i in range(11):
        flap(line["ankara"]["start"] + i * 0.07, -0.6 + i * 0.12, 0.22)
    put(at("ankara", 0.68), pop(260, 520, 0.18), 0.7)
    flap(at("ankara", 0.69), 0, 0.5)
    for k in (0.215, 0.285, 0.355, 0.425):
        snip(at("law", k), -0.3 + k, 1.0)
    put(at("law", 0.48), whoosh(0.7, 1400, 300, peak=0.5), 0.4, -0.3)
    flap(at("law", 0.61))
    put(at("law", 0.62) + 0.25, whoosh(0.35, 400, 1300, peak=0.8), 0.45, -0.5)
    put(at("law", 0.62) + 0.6, click(500, 0.08), 0.8, -0.3)
    snip(at("accounts", 0.1))
    put(at("accounts", 0.26), whoosh(0.7, 500, 1300, peak=0.5), 0.35, 0.4)
    put(at("accounts", 0.42), pop(320, 640), 0.4, 0.4)
    flap(at("accounts", 0.56), -0.4)
    for i in range(7):
        put(at("accounts", 0.54) + 0.4 + i * 0.45, click(320 + i % 2 * 60, 0.07), 0.5, -0.2 - i * 0.08)
    put(at("honor", 0.66), whoosh(1.0, 400, 1200, peak=0.6), 0.45)
    put(at("honor", 0.86) + 0.06, impact(0.7), 0.9)
    put(at("honor", 0.86) + 0.06, click(420, 0.12), 1.0)
    for i, k in enumerate((0.24, 0.38)):
        flap(at("piastre", k), 0.4 - i * 0.8, 0.5)
    for i in range(15):
        flap(at("piastre", 0.56) + i * 0.06, -0.5 + (i % 5) * 0.25, 0.2)
        coin(at("piastre", 0.83) - 0.45 + i * 0.05, 0.16, -0.5 + (i % 5) * 0.25, 1865 + (i * 97) % 500)
    a, b = line["money"]["start"], at("money", 0.74)
    for i in range(26):
        t = a + (b - a) * (i + 2.2) / 28.2
        coin(t, 0.2, (i % 3 - 1) * 0.15, 1568 + i * 32)
        put(t, click(1300, 0.03), 0.3)
    put(b + 0.3, whoosh(1.1, 260, 520, peak=0.4), 0.35, 0.2)
    put(line["factory"]["start"], impact(0.6), 0.5)
    put(at("factory", 0.56), scratch(0.6), 0.5)
    for i in range(6):
        put(at("factory", 0.66) + i * 0.49, pop(300 + i * 30, 520 + i * 40), 0.45, (i % 2) * 0.6 - 0.3)
    flap(at("contrast", 0.12))
    put(at("contrast", 0.4), scratch(0.3), 0.7)
    put(at("contrast", 0.56), whoosh(0.6, 400, 1300, peak=0.6), 0.45, 0.3)
    put(at("contrast", 0.7), impact(0.6), 0.6, 0.2)
    coin(at("contrast", 0.9), 0.35)
    put(line["ask"]["start"] - 0.18, whoosh(0.6, 700, 350, peak=0.5), 0.35)
    put(at("ask", 0.3), blip(98, 1.1, 0.4), 0.5)
    for i in range(3):
        put(at("ask", 0.42) + i * 0.09, click(800 + i * 100, 0.05), 0.3)
    coin(line["ask"]["end"] + 0.3, 0.25)
