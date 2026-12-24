"""Music bed for season two, reel 4: the labour corps: a slow work song, grief, then the street. No comedy anywhere."""
from sfx.takht import play

TIMELINE = "tarboush/r04.json"
OUT = "public/tarboush/r04-music.wav"


def score(m, tl):
    play(m, tl, {
        "hook": ("lament", {}), "throne": ("theme", {"maqam": "hijaz", "bpm": 80, "level": 0.8, "drums": "D...T..."}),
        "promise": [("suspense", 0), (None, 0.72)], "corps": ("lament", {}), "sinai": ("theme", {"maqam": "bayati", "bpm": 76, "level": 0.85, "drums": "D...D...", "strings": False}),
        "corvee": "suspense", "villages": ("lament", {"maqam": "bayati"}), "revolt": [("suspense", 0), (("chase", {"bpm": 124}), 0.72)],
        "women": ("theme", {"maqam": "nahawand", "bpm": 100, "first": 4, "drums": "D.T.DTT."}), "partial": [(("theme", {"bpm": 96, "level": 0.9}), 0), ("suspense", 0.42)],
        "name": ("nostalgic", {}),
    }, "bayati")
