"""Music bed for season two, reel 2: a flight over the sand: bright, airborne, then the riddle."""
from sfx.takht import play

TIMELINE = "tarboush/r02.json"
OUT = "public/tarboush/r02-music.wav"


def score(m, tl):
    at = play(m, tl, {
        "hook": [("suspense", 0), (("rush", {}), 0.45)], "cairo": ("theme", {"maqam": "bayati", "bpm": 92, "level": 0.8, "drums": "D...T..."}),
        "baron": [(("theme", {"bpm": 100, "level": 0.85}), 0), ("comic", 0.62)], "week": ("march", {}),
        "raymonde": [("waltz", 0), (("suspense", {}), 0.55)], "crowd": ("rush", {}), "km": ("theme", {"bpm": 116, "first": 4}),
        "days": "comic", "licence": ("march", {}), "now": [("nostalgic", 0), ("comic", 0.45)],
    }, "rast")
    m.hush(at("baron", 0.62) - 0.35, at("baron", 0.62))
