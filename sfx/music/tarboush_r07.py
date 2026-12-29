"""Music bed for season two, reel 7: Aziza Amir's home studio: silent-cinema music, waltz and chase."""
from sfx.takht import play

TIMELINE = "tarboush/r07.json"
OUT = "public/tarboush/r07-music.wav"


def score(m, tl):
    at = play(m, tl, {
        "home": ("theme", {"bpm": 100, "level": 0.85}), "fame": ("waltz", {}), "producer": ("theme", {"maqam": "nahawand", "bpm": 104, "level": 0.9}),
        "silent": [("comic", 0), ("chase", 0.45)], "retry": [("suspense", 0), (("rush", {}), 0.6)], "directors": "comic",
        "premiere": [(("theme", {"maqam": "nahawand", "bpm": 92, "level": 0.85, "drums": "D...T..."}), 0), (("march", {}), 0.74)],
        "days": ("waltz", {}), "early": ("theme", {"bpm": 96, "level": 0.8}), "ask": ("nostalgic", {}),
    }, "rast")
    m.hush(at("premiere", 0.66), at("premiere", 0.74))
