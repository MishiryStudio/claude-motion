"""Music bed for season two, reel 5: the compulsory moustache: comic opera of the barracks."""
from sfx.takht import play

TIMELINE = "tarboush/r05.json"
OUT = "public/tarboush/r05-music.wav"


def score(m, tl):
    at = play(m, tl, {
        "hook": "comic", "regs": ("theme", {"maqam": "nahawand", "bpm": 108, "drums": "D.T.D.T."}), "kit": ("march", {}),
        "stop": [("suspense", 0), ("comic", 0.6)], "years": ("rush", {}), "abolished": ("march", {}),
        "macready": [(("theme", {"bpm": 100, "level": 0.85}), 0), ("comic", 0.6)], "parliament": [(None, 0), (("waltz", {}), 0.12)],
        "free": ("comic", {"maqam": "nahawand"}), "ask": "comic",
    }, "rast")
    m.hush(at("kit", 0.86), at("kit", 0.97))
