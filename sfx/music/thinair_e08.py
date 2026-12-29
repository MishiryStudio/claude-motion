"""The littlest skyscraper: a toy-shop strut, a boomtown romp, and vibes for every small surprise."""
TIMELINE = "thinair/e08.json"
OUT = "public/thinair/e08-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.strut(0.05, s(1) - 0.2, bpm=122)
    m.hit(s(1) + 0.28)
    m.sneak(s(1) + 0.5, e(1) + 0.1, lead="vibes", bpm=112)
    m.ident(ident["start"], ident["end"])
    m.strut(s(2) - 0.2, s(3) - 0.3, bpm=112, first=2)
    m.money(s(3) - 0.05, s(4) - 0.3, bpm=146)
    m.sneak(s(4) - 0.1, e(4) + 0.1, lead="clarinet", bpm=112)
    m.strut(s(5) - 0.15, s(6) - 0.3, bpm=112)
    m.musette(s(6) - 0.1, s(7) - 0.2, bpm=150)
    m.money(s(7), e(7) + 0.15, bpm=140)
    m.suspense(s(8) - 0.2, s(8) + 0.5)
    m.sad(s(8) + 1.1, 0.24)
    m.sneak(s(9) - 0.1, e(9) + 0.1, lead="vibes", bpm=112)
    m.strut(s(10) - 0.1, s(10) + 0.75, bpm=118, first=1)
    m.chase(s(11) - 0.1, e(11) + 0.1, bpm=150)
    m.sneak(s(12) - 0.1, s(13) + 2.1, lead="clarinet", bpm=104)
    m.hit(s(13) + 2.32)
    m.suspense(s(13) + 2.6, s(13) + 3.5, up=False)
    m.sneak(s(14) - 0.1, e(14) + 0.1, lead="vibes", bpm=112)
    m.strut(s(15) - 0.1, s(16) - 0.4, bpm=108, first=3)
    m.hit(s(16) - 0.12)
    m.sneak(s(17) - 0.1, s(18) + 1.6, lead="vibes", bpm=104)
    m.sad(s(18) + 2.1, 0.24)
    m.musette(s(19) - 0.1, e(20) + 0.1, bpm=150)
    m.sneak(s(21) - 0.1, s(22) - 0.2, lead="clarinet", bpm=112)
    m.button(e(22) + 0.4)
