"""The made-up princess: a fairground waltz that never quite keeps a straight face."""
TIMELINE = "thinair/e09.json"
OUT = "public/thinair/e09-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.musette(0.05, s(1) - 0.2, bpm=148)
    m.hit(s(1) + 0.3)
    m.sneak(s(1) + 0.5, e(1) + 0.05, lead="clarinet", bpm=120)
    m.ident(ident["start"], ident["end"])
    m.sneak(s(2) - 0.2, s(3) - 0.2, lead="vibes", bpm=104)
    m.strut(s(3) - 0.1, s(4) - 0.2, bpm=104)
    m.sneak(s(4) + 1.2, e(4) + 0.1, lead="clarinet", bpm=112, first=1)
    m.strut(s(5) - 0.1, s(6) - 0.2, bpm=116, first=2)
    m.musette(s(6) - 0.05, e(6) + 0.15, bpm=150)
    m.chase(s(7) - 0.1, e(8) + 0.15, bpm=150)
    m.suspense(s(9) - 0.1, s(9) + 0.6)
    m.sad(s(9) + 1.05, 0.24)
    m.sneak(s(10) - 0.1, s(11) - 0.1, lead="vibes", bpm=112)
    m.hit(s(11) + 0.05)
    m.strut(s(12) - 0.2, s(12) + 1.6, bpm=116)
    m.money(s(12) + 1.6, s(13) - 0.15, bpm=146)
    m.suspense(s(13) - 0.05, s(13) + 0.8)
    m.sneak(s(14) - 0.1, s(15) - 0.2, lead="clarinet", bpm=104)
    m.hit(s(15) + 0.35)
    m.sad(s(16) + 0.1, 0.22)
    m.sneak(s(17) - 0.2, s(18) - 0.1, lead="vibes", bpm=88, level=0.8)
    m.musette(s(18) + 0.1, e(18) + 0.15, bpm=138)
    m.strut(s(19) - 0.1, e(20) + 0.1, bpm=116, first=1)
    m.sneak(s(21) - 0.1, e(21) + 0.05, lead="vibes", bpm=112)
    m.button(e(21) + 0.4)
