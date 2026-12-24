"""Music bed for season two, reel 10: the canvas army: stealth and sleight of hand, then the guns, then the graves."""
from sfx.takht import play

TIMELINE = "tarboush/r10.json"
OUT = "public/tarboush/r10-music.wav"


def score(m, tl):
    at = play(m, tl, {
        "canvas": [("suspense", 0), ("comic", 0.72)], "desert": [(("theme", {"maqam": "hijaz", "bpm": 88, "level": 0.8, "drums": "D...T..."}), 0), ("suspense", 0.62)],
        "armies": ("march", {"maqam": "nahawand"}), "lorry": "comic", "dummy": "comic", "pipe": ("theme", {"maqam": "bayati", "bpm": 100, "level": 0.85}),
        "trick": "suspense", "zero": [("suspense", 0), (("chase", {}), 0.72)], "bells": ("march", {"maqam": "nahawand"}), "graves": ("lament", {}),
    }, None)
    m.hush(at("zero", 0.66), at("zero", 0.72))
