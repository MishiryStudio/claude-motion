"""Music bed for season two, reel 9: Chaplin against the dictator: comic and suspense trade places, then the joke ends."""
from sfx.takht import play

TIMELINE = "tarboush/r09.json"
OUT = "public/tarboush/r09-music.wav"


def score(m, tl):
    play(m, tl, {
        "week": [("suspense", 0), ("comic", 0.55)], "cities": ("waltz", {}), "banned": [("comic", 0), ("suspense", 0.45)],
        "satire": ("comic", {"maqam": "nahawand"}), "dictator": ("theme", {"maqam": "nahawand", "bpm": 104, "level": 0.9}), "dual": [("suspense", 0), ("comic", 0.45)],
        "laugh": [("suspense", 0), (("chase", {"maqam": "nahawand", "bpm": 126}), 0.35)], "regret": ("lament", {"oud": False}), "limits": ("nostalgic", {"maqam": "nahawand"}),
    }, "nahawand")
