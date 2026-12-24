"""Music bed for season two, reel 8: the rejected painter: bare and uneasy, and silent from the name to the victims. Nothing light, no closing flourish on them."""
from sfx.takht import play

TIMELINE = "tarboush/r08.json"
OUT = "public/tarboush/r08-music.wav"


def score(m, tl):
    play(m, tl, {
        "reject": "suspense", "vienna": ("lament", {"maqam": "nahawand", "oud": False}), "hidden": "suspense", "again": "suspense",
        "poor": ("lament", {"maqam": "nahawand"}), "copy": ("lament", {"maqam": "nahawand", "oud": False}), "buyer": "suspense",
        "name": None, "victims": None, "names": ("lament", {"oud": False}), "choice": ("lament", {"maqam": "bayati"}),
    }, None)
