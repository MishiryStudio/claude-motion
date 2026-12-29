"""The fake country: tiptoe and swagger while he sells it, a waltz at sea, then the band leaves the jungle and the dead alone."""
TIMELINE = "thinair/e03.json"
OUT = "public/thinair/e03-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.musette(0.05, s(2) - 0.15, level=0.7)
    m.sad(e(2) + 0.0, 0.24)
    m.ident(ident["start"], ident["end"])
    m.sneak(s(3) - 0.2, s(4) - 0.1, lead="vibes", level=0.8)
    m.strut(s(4), s(6) - 0.15)
    m.sneak(s(6), s(7) - 0.1, level=0.8)
    m.strut(s(7) - 0.05, s(9) - 0.1, first=2, bpm=122)
    m.money(s(9) - 0.05, s(10) - 0.2)
    m.suspense(s(10) - 0.05, s(11) - 0.15)
    m.money(s(11) - 0.05, s(12) - 0.4, bpm=148)
    m.musette(s(12) - 0.25, s(14) - 0.35, bpm=156)
    m.suspense(s(14) - 0.1, s(15) - 0.15, up=False)
    m.sneak(s(15), s(16) - 0.2, bpm=92, level=0.45)
    m.grave(s(17) - 0.2, e(18) + 0.2)
    m.sneak(s(19) - 0.05, s(20) - 0.15, bpm=112, lead="clarinet", level=0.8)
    m.chase(s(20) - 0.05, s(21) - 0.35)
    m.suspense(s(21) - 0.2, s(22) + 0.2)
    m.hit(s(22) + 0.37)
    m.sneak(s(23) - 0.1, s(24) - 0.3, lead="vibes", level=0.8)
    m.strut(s(24) + 0.1, s(25) - 0.2, first=4)
    m.sneak(s(25) - 0.05, s(26) - 0.1, lead="clarinet", level=0.7)
    m.button(e(26) + 0.15)
