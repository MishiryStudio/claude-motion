"""Short effects only for season two, reel 5: plastic clicks, page turns, a razor, one dropped part.

    python3 -m sfx sfx/cues/tarboush_r05.py
"""
import numpy as np

from sfx.lines import line_at
from sfx.synth import SR, blip, chime, click, impact, pop, scratch, whoosh

TIMELINE = "tarboush/r05.json"
OUT = "public/tarboush/r05.wav"
TARGET_LUFS = -14.0


def snap():
    """Kit part locking: a tick, then a lower clack 28 ms later."""
    out = np.zeros(int(SR * 0.2))
    for d, f, g in ((0, 2600, 0.6), (0.028, 950, 1.0)):
        c = np.asarray(click(f, 0.08))
        i = int(d * SR)
        out[i:i + len(c)] += c * g
    return out


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    put(0, whoosh(1.0, 2600, 5200, peak=0.6, q=0.3), 0.3, -0.4)
    put(at("hook", 0.46), blip(150, 0.3, 0.12), 0.9)
    put(at("hook", 0.46), impact(0.7), 0.45)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)
    for name in ("regs", "kit", "stop", "years", "abolished", "macready", "parliament", "free", "ask"):
        put(line[name]["start"] - 0.18, whoosh(0.4, 900, 3200, peak=0.5), 0.3, -0.2)
    put(at("regs", 0.14), snap(), 0.7, -0.4)
    for k, pan in ((0.34, 0.4), (0.56, -0.4), (0.79, 0.4)):
        put(at("regs", k), pop(600, 980), 0.4, pan)
    put(at("regs", 0.46), whoosh(0.7, 1200, 260, peak=0.3), 0.35)
    put(at("regs", 0.62), scratch(0.25), 0.5, -0.4)
    put(at("regs", 0.7), blip(150, 0.3, 0.12), 0.6, 0.3)
    for k in (0.4, 0.54, 0.68):
        put(at("kit", k) + 0.12, snap(), 1.0)
    put(at("kit", 0.86) + 0.12, snap(), 1.0)
    put(at("kit", 0.88), chime([587.33, 880.0], dur=0.9, tau=0.25), 0.3)
    put(at("stop", 0.24), whoosh(0.5, 3000, 6000, peak=0.5), 0.18)
    put(at("stop", 0.4), whoosh(1.2, 2600, 5200, peak=0.7, q=0.3), 0.25, -0.4)
    for i in range(9):
        put(at("stop", 0.72) + i * 0.14, click(2100, 0.04), 0.35, 0.5 - i * 0.12)
    put(at("stop", 0.88), blip(150, 0.3, 0.12), 0.8, 0.3)
    y0, y1 = line["years"]["start"] + 0.1, at("years", 0.72)
    for i in range(5):
        put(y0 + (y1 - y0) * (0.26 + i * 0.125), whoosh(0.28, 1800, 4200, peak=0.4), 0.45, 0.2)
    put(y1, snap(), 0.9)
    put(at("abolished", 0.05), snap(), 0.6, -0.4)
    off = at("abolished", 0.56)
    for i in range(4):
        put(off - 0.55 + i * 0.13, click(1500 + i * 200, 0.05), 0.35)
    put(off, pop(900, 300, 0.2), 0.7)
    for d, g in ((0.62, 0.8), (1.07, 0.4), (1.52, 0.2)):
        put(off + d, click(700, 0.1), g)
    put(at("abolished", 0.8), snap(), 0.9, 0.4)
    put(at("macready", 0.06), scratch(1.15), 0.5)
    put(at("macready", 0.5), blip(150, 0.3, 0.12), 0.5, 0.4)
    put(at("macready", 0.62), whoosh(0.5, 500, 1500, peak=0.5), 0.3)
    put(at("macready", 0.86) - 0.45, whoosh(0.5, 2600, 5600, peak=0.8, q=0.3), 0.35, -0.2)
    put(at("macready", 0.86) + 0.03, pop(900, 300, 0.2), 0.6)
    for i in range(12):
        put(line["parliament"]["start"] + i * 0.05, pop(360 + (i * 97) % 300, 520 + (i * 97) % 300, 0.09), 0.18, -0.6 + (i * 0.43) % 1.2)
    for i in range(9):
        put(at("parliament", 0.38) + i * 0.24, blip(170 + (i * 61) % 110, 0.16, 0.05), 0.3, -0.6 + (i * 0.47) % 1.2)
    put(at("parliament", 0.8), pop(160, 420, 0.3), 0.8)
    for i in range(8):
        put(line["free"]["start"] + 0.1 + i * 0.35, click(420, 0.06), 0.4)
    put(at("free", 0.2), blip(150, 0.3, 0.12), 0.8, 0.3)
    put(at("free", 0.36), scratch(0.45), 0.5, -0.4)
    put(at("free", 0.52), whoosh(0.4, 900, 3200, peak=0.5), 0.3)
    put(at("free", 0.72), snap(), 0.8, -0.4)
    put(at("free", 0.79), snap(), 0.8, 0.4)
    put(at("ask", 0.5), pop(520, 900), 0.4, 0.3)
    put(at("ask", 0.6), pop(520, 900), 0.4, -0.3)
    put(line["ask"]["end"] + 0.3, chime([293.66, 440.0, 587.33], dur=1.6, tau=0.5), 0.16)
