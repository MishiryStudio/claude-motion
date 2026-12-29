"""Music bed for season two, reel 1: which mood plays under which scene."""
from sfx.lines import line_at

TIMELINE = "tarboush/r01.json"
OUT = "public/tarboush/r01-music.wav"


def score(m, tl):
    L = {l["id"]: l for l in tl["lines"]}
    order = [l["id"] for l in tl["lines"]]
    at = lambda name, k: line_at(L[name], k)
    cut = lambda name: L[name]["start"] - 0.1
    until = lambda name: cut(order[order.index(name) + 1])

    crack = at("hook", 0.34)
    m.tremolo(0.05, 73.4, crack - 0.1, 0.4, swell=True)
    m.hit(crack)
    m.suspense(crack + 0.5, tl["ident"]["start"] - 0.05)
    m.ident(tl["ident"]["start"], tl["ident"]["end"])

    fez = at("ankara", 0.68)  # the tarboosh walks into the ballroom
    m.waltz(cut("ankara"), fez)
    m.theme(fez, until("ankara"), "hijaz", 96, 0.8, drums="D...T...", strings=False)
    m.suspense(cut("law"), until("law"))
    m.comic(cut("accounts"), until("accounts"))
    flip = at("honor", 0.66)  # proud, then the joke
    m.theme(cut("honor"), flip - 0.5, "hijaz", 88, 0.9, drums="D..TD.T.")
    m.comic(flip, until("honor"))
    m.theme(cut("piastre"), until("piastre"), "rast", 106, 0.9)
    m.rush(cut("money"), until("money"))
    m.march(cut("factory"), until("factory"))
    built = L["contrast"]["parts"][1]["start"]
    m.suspense(cut("contrast"), built - 0.1)
    m.march(built, until("contrast"))
    end = L["ask"]["end"]
    m.nostalgic(cut("ask"), end - 0.2)
    m.cadence(end + 0.25, "bayati")
    # the band stops for each punchline
    m.hush(flip - 0.5, flip)
    m.hush(L["piastre"]["parts"][-1]["start"] - 0.45, L["piastre"]["parts"][-1]["end"])
