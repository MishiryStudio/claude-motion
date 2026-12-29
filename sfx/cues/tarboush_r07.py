"""Short effects only for season two, reel 7: rods on wood, a finger drum, a hand-cranked camera, a curtain.

    python3 -m sfx sfx/cues/tarboush_r07.py
"""
import numpy as np

from sfx.lines import line_at
from sfx.synth import SR, chime, click, impact, pop, whoosh

TIMELINE = "tarboush/r07.json"
OUT = "public/tarboush/r07.wav"
TARGET_LUFS = -14.0


def tap(freq=320, dur=0.16):
    """Puppet rod touching the wooden stage."""
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 2.4 * t)) * np.exp(-t / 0.022)


def dum(freq=96, dur=0.4):
    """Tabla, open stroke."""
    t = np.arange(int(SR * dur)) / SR
    return np.sin(2 * np.pi * np.cumsum(freq * (1 + 0.6 * np.exp(-t / 0.02))) / SR) * np.exp(-t / 0.1)


def tek(dur=0.12):
    """Tabla, rim stroke."""
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2 * np.pi * 620 * t) * 0.7 + np.random.default_rng(7).normal(0, 0.4, t.size)) * np.exp(-t / 0.018)


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    def phrase(t0, gain=0.6):
        for d, hit in ((0, "d"), (0.18, "t"), (0.36, "t"), (0.54, "d"), (0.72, "t")):
            put(t0 + d, dum() if hit == "d" else tek(), gain if hit == "d" else gain * 0.55, 0.1)

    def crank(t0, dur, gain=0.2, pan=0.0):
        for i in range(int(dur * 14)):
            put(t0 + i / 14, click(1500 + (i % 2) * 500, 0.03), gain, pan)

    phrase(0.05)
    put(at("home", 0.18), whoosh(1.2, 220, 520, peak=0.6), 0.4)
    put(at("home", 0.4), tap(210), 0.8)
    crank(at("home", 0.5), 1.6, 0.35)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.4)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.16)
    for name in ("fame", "producer", "silent", "retry", "directors", "premiere", "days", "early", "ask"):
        put(line[name]["start"] - 0.1, tap(260), 0.7, -0.2)
        put(line[name]["start"] + 0.06, tap(330), 0.5, 0.2)
    put(line["fame"]["start"], tap(260), 0.7, -0.2)
    put(at("fame", 0.08), tap(380), 0.6, 0.3)
    put(at("fame", 0.62), whoosh(0.9, 500, 1600, peak=0.5), 0.35)
    put(at("fame", 0.62) + 0.85, chime([587.33, 880.0], dur=1.0, tau=0.3), 0.28)
    phrase(at("fame", 0.62) + 0.9, 0.45)
    put(at("producer", 0.5) + 0.2, pop(420, 700), 0.45, -0.3)
    put(at("producer", 0.76), click(500, 0.1), 0.7, 0.3)
    put(at("producer", 0.76) + 0.15, pop(480, 820), 0.45, 0.3)
    for i, k in enumerate((0.3, 0.46, 0.62, 0.78)):
        put(at("silent", k), dum(), 0.7)
        put(at("silent", k) + 0.12, tek(), 0.4, 0.3 - i * 0.15)
    put(at("retry", 0.02), dum(70, 0.6), 0.9)
    crank(at("retry", 0.04), 0.9, 0.25, 0.3)
    put(at("retry", 0.28), whoosh(0.95, 260, 900, peak=0.7), 0.5)
    put(at("retry", 0.42), tap(150), 0.8)
    put(at("retry", 0.54), whoosh(0.95, 900, 260, peak=0.4), 0.45)
    put(at("retry", 0.76), click(700, 0.1), 1.0, 0.3)
    put(at("retry", 0.76), tap(520), 1.0, 0.3)
    for i, k in enumerate((0.05, 0.18, 0.3)):
        put(at("directors", k), dum(96 + i * 14), 0.7)
        put(at("directors", k) + 0.14, tek(), 0.4)
    put(at("directors", 0.55) + 0.3, tap(240), 0.7, 0.3)
    put(at("directors", 0.7), pop(420, 700), 0.4, 0.3)
    put(at("directors", 0.84), whoosh(0.4, 700, 1800, peak=0.5), 0.35)
    put(at("directors", 0.86), pop(480, 820), 0.4, -0.3)
    for i in range(14):
        put(line["premiere"]["start"] + 0.2 + i * 0.22, click(1900 + (i % 3) * 200, 0.03), 0.18, -0.5 + (i % 5) * 0.25)
    put(at("premiere", 0.64), whoosh(0.6, 700, 180, peak=0.3), 0.4)
    put(at("premiere", 0.64), click(380, 0.12), 0.8)
    crank(at("premiere", 0.78), 1.5, 0.4)
    c0, c1 = line["days"]["start"] + 0.2, at("days", 0.34)
    for i in range(20):
        put(c0 + (c1 - c0) * (i / 19) ** 0.9, click(1100 + i * 40, 0.04), 0.3)
    put(c1, dum(), 0.8)
    put(at("days", 0.4), whoosh(0.9, 260, 700, peak=0.6), 0.35, 0.4)
    put(at("days", 0.62), tap(360), 0.7, 0.4)
    crank(line["early"]["start"], 0.8, 0.3, 0.2)
    crank(at("early", 0.5), 0.8, 0.3, -0.3)
    put(at("early", 0.84), tap(400), 0.7, -0.3)
    put(at("ask", 0.7), pop(300, 760, 0.25), 0.6, 0.3)
    phrase(line["ask"]["end"] + 0.2, 0.55)
    put(line["ask"]["end"] + 0.3, chime([293.66, 440.0, 587.33], dur=1.6, tau=0.5), 0.16)
