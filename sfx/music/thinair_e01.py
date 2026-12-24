"""The Tram Seller: tiptoe in, hold the breath before each punchline, stop, then the punchline alone."""
TIMELINE = "thinair/e01.json"
OUT = "public/thinair/e01-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.sneak(0.05, s(1) - 0.1, lead="clarinet")
    m.hit(e(1) + 0.02, 0.8)
    m.ident(ident["start"], ident["end"])
    m.strut(s(2) - 0.1, s(6) - 0.1)
    m.sneak(s(6) - 0.1, s(9) - 0.1, lead="vibes", level=0.75)
    m.sneak(s(9) - 0.1, s(10) - 0.05)
    m.suspense(s(10), s(12) - 0.3)
    m.hit(e(12) + 0.02)
    m.money(s(13) - 0.05, s(17) - 0.1)
    m.strut(s(17) - 0.1, s(20) + 1.4, first=4)
    m.sneak(s(20) + 1.4, s(21) - 0.1)
    m.suspense(s(21) - 0.1, s(23) - 0.25)
    m.sad(e(23) - 0.05)
    m.chase(s(24) + 0.35, s(25) + 0.45)
    m.grave(s(25) + 0.5, s(27) - 0.2)
    m.strut(s(27) - 0.1, s(29) - 0.15, bpm=126)
    m.sneak(s(29) - 0.1, s(30) - 0.1)
    m.button(e(30) + 0.15)
