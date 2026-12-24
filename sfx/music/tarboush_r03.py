"""Music bed for season two, reel 3: a wrong turn into a war: a ticking walk that tightens; nothing plays over the shot."""
from sfx.takht import play

TIMELINE = "tarboush/r03.json"
OUT = "public/tarboush/r03-music.wav"


def score(m, tl):
    at = play(m, tl, {
        "hook": "suspense", "sarajevo": ("theme", {"maqam": "nahawand", "bpm": 96, "level": 0.8, "drums": "D.T.D.T."}),
        "bomb": "chase", "survived": ("waltz", {}), "lost": [(("theme", {"maqam": "nahawand", "bpm": 100, "level": 0.8}), 0), ("comic", 0.42)],
        "paper": "comic", "turn": [("chase", 0), ("suspense", 0.55)], "shot": [(None, 0), ("lament", 0.42)],
        "war": ("theme", {"maqam": "hijaz", "bpm": 88, "drums": "D.D.T..."}), "whatif": "suspense", "egypt": ("nostalgic", {"maqam": "hijaz"}),
    }, "hijaz")
    m.hush(at("turn", 0.97), at("shot", 0.05))
    m.hit(at("shot", 0.12))
