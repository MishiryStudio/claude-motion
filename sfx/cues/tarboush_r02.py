"""Short effects only for season two, reel 2 (no bed, no drone). Times come from the timeline.

    python3 -m sfx sfx/cues/tarboush_r02.py
"""
import math
import random

from sfx.lines import line_at
from sfx.synth import blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r02.json"
OUT = "public/tarboush/r02.wav"
TARGET_LUFS = -14.0
SR = 48000


def motor(dur, f0=26, f1=34, seed=1):
    """Early rotary engine passing by: uneven firing pulses, swelling then gone."""
    rng, out, ph, lp = random.Random(seed), [], 0.0, 0.0
    n = int(dur * SR)
    for i in range(n):
        k = i / n
        ph += (f0 + (f1 - f0) * math.sin(math.pi * k)) / SR
        frac = ph % 1
        pulse = math.exp(-frac * 9) * (math.sin(2 * math.pi * 3 * frac) + 0.5 * rng.uniform(-1, 1))
        lp += 0.22 * (pulse - lp)
        out.append(lp * math.sin(math.pi * k) ** 1.5)
    return out


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    put(0, motor(2.3, seed=2), 0.5, -0.1)
    put(at("hook", 0.32), whoosh(1.1, 400, 2600, peak=0.6), 0.3, -0.4)
    put(at("hook", 0.52), whoosh(0.4, 2200, 500, peak=0.6), 0.16)
    put(at("hook", 0.69), pop(300, 120), 0.35)

    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)

    ids = [l["id"] for l in tl["lines"]]
    for i, name in enumerate(ids[1:]):
        if i:
            put(line[name]["start"] - 0.45, whoosh(0.7, 500, 1900, peak=0.5), 0.12, 0.3)

    for i in range(4):
        put(at("cairo", 0.2) + i * 0.5, pop(170 + i * 25, 90), 0.3, -0.6 + i * 0.4)
    put(at("baron", 0.34), scratch(0.45), 0.3)
    put(at("baron", 0.8), motor(1.3, 30, 42, 3), 0.4, -0.3)
    a, b = at("week", 0.2), at("week", 0.52)
    for i in range(1, 8):
        put(a + (b - a) * i / 7, click(1500 + i * 60), 0.16, -0.4)
    for i in range(3):
        put(at("week", 0.26) + i * 1.1, motor(1.0, 24 + i * 4, 34 + i * 4, 4 + i), 0.25, 0.4 - i * 0.3)
    put(at("raymonde", 0.42), click(900), 0.25)
    put(at("raymonde", 0.62), pop(420, 180), 0.3, 0.4)
    put(at("crowd", 0.4), motor(at("crowd", 1) + 0.3 - at("crowd", 0.4), 24, 36, 9), 0.75)
    for i in range(1, 6):
        put(at("km", 0.3 + 0.65 * i / 5.4), blip(330 + i * 55, dur=0.25, tau=0.08), 0.18, 0.6 - i * 0.24)
    for i in range(1, 27):  # leaves follow the same ease-in-out as the picture, near enough to tick
        k = math.acos(1 - 2 * i / 29.5) / math.pi
        put(at("days", 0.42 + 0.44 * k), click(1100 + (i % 5) * 160, 0.04), 0.16, (i % 3 - 1) * 0.3)
    hit = at("licence", 0.58)
    put(hit - 0.2, whoosh(0.22, 300, 1500, peak=0.9), 0.2)
    put(hit, impact(1.0), 0.75)
    put(hit + 0.12, chime([587.33, 739.99, 880.0], dur=1.6, tau=0.5), 0.18)
    for i in range(6):
        put(at("now", 0.12) + i * 0.17, pop(150 + i * 22, 80), 0.26, -0.7 + i * 0.28)
    put(at("now", 0.3), whoosh(1.8, 900, 400, peak=0.5), 0.2, 0.2)
    put(at("now", 0.6), pop(520, 900), 0.4)
    put(line["now"]["end"] + 0.25, chime([293.66, 440.0, 587.33], dur=1.6, tau=0.5), 0.16)
