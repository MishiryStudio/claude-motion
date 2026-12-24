"""Eiffel Tower for sale: a Paris waltz for the gentleman, tiptoe for the forgery, a chase, and one typed joke in silence."""
TIMELINE = "thinair/e02.json"
OUT = "public/thinair/e02-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.sneak(0.05, 1.8, lead="clarinet", level=0.7)
    m.hit(2.0, 0.8)
    m.sneak(e(0) + 0.05, s(1) + 1.5, first=1, level=0.8)
    m.ident(ident["start"], ident["end"])
    m.musette(s(2) - 0.1, s(4) - 0.1)
    m.sneak(s(4), s(5) - 0.3, lead="vibes", level=0.7)
    m.sneak(s(5) - 0.3, s(7) - 0.1, bpm=112, lead="clarinet", level=0.8)
    m.money(s(7) - 0.1, s(8) - 0.1)
    m.suspense(s(8), s(9) + 1.72)
    m.hit(s(9) + 1.83)
    m.money(s(10) - 0.05, s(11) - 0.5, bpm=144)
    m.strut(s(11) - 0.1, s(12) - 0.1, lead=False)
    m.musette(s(12) - 0.1, s(13) - 0.1, level=0.8)
    m.suspense(s(13) - 0.1, s(13) + 0.38)
    m.strut(s(13) + 0.55, s(14) - 0.2, bpm=126)
    m.suspense(s(14) - 0.1, s(15) - 0.15, up=False)
    m.sad(e(15) - 0.35)
    m.strut(s(16) + 0.1, s(17) - 0.15, first=4)
    m.chase(s(17) - 0.05, s(18) - 0.35)
    m.sneak(s(18) - 0.25, s(19) - 0.05, bpm=96)
    m.suspense(s(19), s(20) - 0.2)
    m.grave(s(20) - 0.1, s(21) - 0.5)
    m.musette(s(21) - 0.3, s(22) - 0.1, bpm=126, level=0.7)
    m.suspense(s(22) - 0.05, s(23) - 0.3)
    m.hit(e(23) + 0.02, 0.6)
    m.sneak(s(24) - 0.1, s(25) - 0.1, level=0.45)
    m.button(e(25) + 0.15)
