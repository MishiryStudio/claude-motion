"""The heiress: a salon waltz with a wink; money music at the vault; nothing under the last date."""
TIMELINE = "thinair/e07.json"
OUT = "public/thinair/e07-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.musette(0.05, s(1) - 0.1, bpm=150)
    m.hit(s(1))
    m.strut(s(1) + 0.3, e(1) + 0.1)
    m.ident(ident["start"], ident["end"])
    m.strut(s(2) - 0.2, s(3) - 0.3, bpm=108)
    m.musette(s(3) - 0.2, s(5) - 0.4, bpm=144)
    m.sneak(s(5) - 0.1, s(6) - 0.1, lead="clarinet", bpm=96)
    m.money(s(6), s(7) - 0.35, bpm=134)
    m.suspense(s(7) - 0.15, s(8) + 0.1)
    m.hit(s(8) + 0.28)
    m.sneak(s(9) - 0.1, s(10) - 0.1, lead="vibes", bpm=104)
    m.sad(s(10) + 0.3, 0.24)
    m.sneak(s(10) + 1.0, s(11) - 0.35, bpm=112, level=0.8)
    m.money(s(11) - 0.05, e(12) + 0.2, bpm=150)
    m.suspense(s(13) - 0.1, s(14) - 0.1)
    m.chase(s(14), s(15) - 0.1)
    m.sneak(s(16) - 0.15, s(16) + 1.9, bpm=116)
    m.chase(s(16) + 2.4, s(17) - 0.35)
    m.strut(s(17) - 0.05, s(18) - 0.4, first=2)
    m.suspense(s(18) - 0.1, s(18) + 1.1)
    m.grave(s(18) + 1.8, e(19) + 0.2)
    m.sneak(s(20) - 0.1, s(21) - 0.05, lead="clarinet", bpm=112)
    m.button(e(21) + 0.4)
