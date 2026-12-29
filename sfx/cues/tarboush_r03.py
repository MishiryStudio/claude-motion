"""Short effects only for season two, reel 3: chalk, engines far off, one snap, then quiet.

    python3 -m sfx sfx/cues/tarboush_r03.py
"""
from sfx.lines import line_at
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r03.json"
OUT = "public/tarboush/r03.wav"
TARGET_LUFS = -14.0


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    put(0, scratch(1.9), 0.5, 0.1)
    put(at("hook", 0.48), scratch(0.14), 0.6, -0.3)
    put(at("hook", 0.52), scratch(0.14), 0.6, -0.3)
    put(at("hook", 0.62), impact(0.9), 0.55, -0.2)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)

    put(line["sarajevo"]["start"], scratch(1.3), 0.4)
    put(at("sarajevo", 0.2), whoosh(2.4, 160, 420, peak=0.6), 0.2, -0.3)
    put(at("bomb", 0.04), pop(700, 500), 0.2, 0.4)
    put(at("bomb", 0.12), whoosh(2.6, 500, 1500, peak=0.4), 0.16, 0.1)
    put(at("bomb", 0.66), impact(1.1), 0.7, -0.3)
    put(at("survived", 0.42), scratch(0.75), 0.6)
    put(at("survived", 0.8), whoosh(1.0, 900, 500, peak=0.5, q=0.4), 0.35)
    put(line["lost"]["start"], scratch(1.2), 0.4)
    put(at("lost", 0.3), scratch(0.9), 0.35, 0.4)
    for i in range(3):
        put(at("lost", 0.42) + i * 0.16, scratch(0.3), 0.35, 0.4)
    put(at("lost", 0.56), scratch(0.8), 0.35, -0.4)
    put(at("lost", 0.78), pop(420, 760), 0.35, -0.4)
    put(line["paper"]["start"], scratch(0.8), 0.35)
    put(at("paper", 0.2), scratch(1.2), 0.45, 0.2)
    put(at("paper", 0.6), scratch(1.3), 0.5, -0.1)
    put(line["turn"]["start"], whoosh(3.6, 160, 380, peak=0.5), 0.2, 0.3)
    put(at("turn", 0.5), whoosh(0.35, 1400, 500, peak=0.3), 0.18, -0.2)
    put(at("turn", 0.58), scratch(0.8), 0.6)
    for i in range(3):  # held breath before the snap
        put(at("turn", 0.8) + i * 0.5, blip(82, dur=0.3, tau=0.09), 0.3)
    snap = at("shot", 0.2)
    put(snap, click(2600, 0.06), 1.0)
    put(snap, click(900, 0.09), 0.9)
    put(at("shot", 0.86), scratch(0.6), 0.2)
    for i in range(30):
        put(line["war"]["start"] + 1.2 * (i + 1) / 30, click(1300 + (i % 4) * 150, 0.04), 0.14, 0.4)
    put(at("war", 0.42), scratch(1.4), 0.6)
    put(at("war", 0.74), impact(1.1), 0.7, 0.2)
    for i in range(6):
        put(at("war", 0.8) + i * 0.08, scratch(0.2), 0.3, -0.5 + i * 0.2)
    put(at("whatif", 0.3), whoosh(1.4, 1600, 400, peak=0.6), 0.25)
    put(at("whatif", 0.54), scratch(2.0), 0.5)
    put(at("whatif", 0.86), pop(420, 760), 0.35)
    put(line["egypt"]["start"], scratch(1.2), 0.35)
    put(at("egypt", 0.16), scratch(1.6), 0.55)
    put(at("egypt", 0.5), scratch(1.0), 0.35, 0.4)
    put(line["egypt"]["end"] + 0.2, chime([293.66, 440.0, 587.33], dur=1.6, tau=0.5), 0.16)
