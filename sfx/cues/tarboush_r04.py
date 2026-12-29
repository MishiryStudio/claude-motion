"""Short effects only for season two, reel 4: gouge, block, hand drum. Nothing under the stamp scene but wood.

    python3 -m sfx sfx/cues/tarboush_r04.py
"""
import numpy as np

from sfx.lines import line_at
from sfx.synth import SR, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r04.json"
OUT = "public/tarboush/r04.wav"
TARGET_LUFS = -14.0


def knock(freq=190, dur=0.22):
    """Wooden block hitting paper: a short damped tone with a dry attack."""
    t = np.arange(int(SR * dur)) / SR
    body = np.sin(2 * np.pi * freq * t) * np.exp(-t / 0.035) + 0.5 * np.sin(2 * np.pi * freq * 2.71 * t) * np.exp(-t / 0.016)
    hiss = np.random.default_rng(int(freq)).normal(0, 1, t.size) * np.exp(-t / 0.006)
    return body * 0.8 + hiss * 0.25


def drum(freq=92, dur=0.6):
    """Hand drum: the pitch drops as the skin settles."""
    t = np.arange(int(SR * dur)) / SR
    phase = 2 * np.pi * np.cumsum(freq * (1 + 0.8 * np.exp(-t / 0.03))) / SR
    return np.sin(phase) * np.exp(-t / 0.14)


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    put(0, knock(150), 0.8)
    for i in range(16):
        k = i / 15
        put(0.9 + 1.9 * k ** 0.8, knock(170 + (i % 4) * 22), 0.3 + 0.25 * k, -0.5 + (i * 0.37) % 1)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)
    for name in ("promise", "corps", "sinai", "corvee", "villages", "revolt", "women", "partial", "name"):
        put(line[name]["start"] - 0.12, knock(165), 0.7)
    put(tl["ident"]["end"] + 0.1, knock(165), 0.6)
    put(at("throne", 0.2), knock(210), 0.8)
    put(at("throne", 0.5), whoosh(0.9, 400, 1500, peak=0.6), 0.35, 0.4)
    put(at("promise", 0.56), scratch(0.8), 0.6)
    put(at("promise", 0.76), knock(110, 0.4), 1.0)
    put(at("promise", 0.76), impact(0.9), 0.35)
    for i in range(5):
        put(at("corps", 0.2 + i * 0.055), pop(420 - i * 45, 210 - i * 20), 0.4, -0.4 + i * 0.2)
    put(at("corps", 0.52), knock(165), 0.6)
    t0 = at("corps", 0.52) + 0.3
    while t0 < line["corps"]["end"]:  # marching feet
        put(t0, knock(120, 0.12), 0.22, -0.2)
        t0 += 0.42
    put(at("corps", 0.86), knock(230), 0.6, -0.4)
    put(at("corps", 0.93), knock(230), 0.6, 0.4)
    for i in range(7):
        put(line["sinai"]["start"] + 0.2 + i * 0.38, click(1500 + (i % 2) * 260, 0.07), 0.35, -0.3 + i * 0.1)
    put(at("sinai", 0.64), knock(165), 0.6)
    for k in (0.33, 0.43, 0.53):
        put(at("corvee", k), knock(140, 0.3), 1.0)
    put(at("corvee", 0.82), knock(95, 0.4), 1.0)
    put(at("corvee", 0.82), impact(1.1), 0.6)
    v0, v1 = line["villages"]["start"] + 0.3, line["villages"]["end"] - 0.35
    for i in range(14):
        put(v0 + (v1 - v0) * (i / 14) ** 0.8, click(700 + i * 45, 0.06), 0.25 + i * 0.012, -0.5 + (i * 0.41) % 1)
    put(at("revolt", 0.05), whoosh(2.8, 220, 420, peak=0.5), 0.2)
    put(at("revolt", 0.52), knock(210), 0.6, -0.4)
    m = at("revolt", 0.7)
    for i in range(7):
        put(m + i * 0.29, drum(98 if i % 3 else 80), 0.75)
    for i in range(3):
        put(line["women"]["start"] + 0.2 + i * 0.6, drum(80), 0.4)
    put(at("women", 0.52), whoosh(0.8, 260, 700, peak=0.7), 0.25)
    for i in range(8):
        put(line["partial"]["start"] + 0.25 + i * 0.26, knock(180 + i * 9), 0.55, -0.3 + (i % 3) * 0.3)
    put(at("partial", 0.7), drum(66), 0.6)
    put(at("name", 0.3), knock(130, 0.3), 0.8)
    put(at("name", 0.42), scratch(0.6), 0.4)
    put(line["name"]["end"] + 0.3, chime([293.66, 440.0, 587.33], dur=1.6, tau=0.5), 0.16)
