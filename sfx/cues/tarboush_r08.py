"""Season two, reel 8: a needle on film. No music, and nothing at all from the name to the end of the victims' section.

    python3 -m sfx sfx/cues/tarboush_r08.py
"""
from sfx.lines import line_at
from sfx.synth import chime, click, impact, scratch, whoosh

TIMELINE = "tarboush/r08.json"
OUT = "public/tarboush/r08.wav"
TARGET_LUFS = -18.0


def score(mix, tl):
    put = mix.put
    line = {l["id"]: l for l in tl["lines"]}

    def at(name, k):
        return line_at(line[name], k)

    def gate(t0, dur, gain=0.16):
        """Projector claw, for a second or so at the head of a section."""
        for i in range(int(dur * 12)):
            put(t0 + i / 12, click(900 + (i % 2) * 300, 0.03), gain * (1 - i / (dur * 12)))

    gate(0, 1.6, 0.3)
    put(0, scratch(1.4), 0.35)
    put(at("reject", 0.66), scratch(0.3), 1.0, -0.2)
    put(at("reject", 0.73), scratch(0.3), 1.0, 0.2)
    put(at("reject", 0.82), impact(0.8), 0.45)
    if tl["ident"].get("card", True):
        s = tl["ident"]["start"]
        put(s - 0.3, whoosh(0.5, 300, 2400, peak=0.7), 0.25)
        put(s, impact(0.9), 0.35)
        put(s + 0.12, chime([293.66, 440.0, 587.33], dur=1.2, tau=0.4), 0.12)
    for name in ("vienna", "hidden", "again", "poor", "copy", "buyer"):
        gate(line[name]["start"] - 0.1, 0.8)
    put(line["vienna"]["start"], scratch(1.6), 0.45)
    put(at("vienna", 0.2), scratch(0.8), 0.35, -0.4)
    put(at("vienna", 0.38), scratch(0.8), 0.45)
    put(line["hidden"]["start"], scratch(1.4), 0.4)
    put(at("hidden", 0.24), scratch(0.4), 0.7, 0.4)
    put(at("hidden", 0.46), scratch(0.25), 0.9)
    put(at("hidden", 0.51), scratch(0.25), 0.9)
    m = at("hidden", 0.6)
    put(m + 0.2, whoosh(0.5, 2400, 4200, peak=0.4), 0.25)
    put(m + 0.8, whoosh(0.5, 2400, 4200, peak=0.4), 0.25)
    put(m + 1.45, whoosh(0.7, 900, 400, peak=0.5), 0.25)
    put(at("again", 0.6), scratch(0.28), 1.0, -0.2)
    put(at("again", 0.68), scratch(0.28), 1.0, 0.2)
    put(at("again", 0.76), impact(0.8), 0.4)
    for i in range(6):
        put(line["poor"]["start"] + 0.75 + i * 0.16, click(3400 - i * 250, 0.07), 0.35, -0.4 + i * 0.16)
    put(at("poor", 0.2), scratch(1.2), 0.4)
    for i in range(6):
        put(at("poor", 0.56) + i * 0.48, scratch(0.36), 0.4, -0.3 + (i % 3) * 0.3)
    for i in range(9):
        put(line["copy"]["start"] + i * 0.45, scratch(0.34), 0.42, -0.5 + (i * 0.37) % 1)
    put(line["buyer"]["start"], scratch(1.4), 0.4)
    put(at("buyer", 0.66), chime([1174.7, 1760.0], dur=1.1, tau=0.35), 0.14)
    # the strip jams: a run of claws, one stop, then nothing
    j = at("name", 0.28)
    for i in range(8):
        put(line["name"]["start"] - 0.1 + i * (j - line["name"]["start"]) / 8, click(900, 0.03), 0.35)
    put(j, impact(0.7), 0.5)
    put(j, click(260, 0.12), 0.8)
    c = line["choice"]["start"]
    for i in range(12):
        put(c + 0.2 + i * 0.09, scratch(0.1), 0.35, -0.4 + (i % 3) * 0.4)
    put(at("choice", 0.38), scratch(1.4), 0.25)
    put(at("choice", 0.62), scratch(1.0), 0.35)
    put(at("choice", 0.62) + 0.9, scratch(0.9), 0.35, 0.3)
