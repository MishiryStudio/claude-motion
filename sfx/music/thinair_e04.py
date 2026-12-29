"""The chess machine: a clockwork tiptoe, silence for the empty box, then the band laughs with the man inside."""
TIMELINE = "thinair/e04.json"
OUT = "public/thinair/e04-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.suspense(0.05, s(0) + 1.5)
    m.hit(s(0) + 1.55)
    m.sneak(s(1) - 0.1, e(2) + 0.1, bpm=132, lead="vibes", level=0.8)
    m.ident(ident["start"], ident["end"])
    m.sneak(s(3) - 0.2, s(5) - 0.4, lead="clarinet", bpm=120)
    m.strut(s(5) + 0.1, s(6) - 0.35)
    m.sneak(s(6) - 0.1, s(9) - 0.35, lead="vibes", bpm=108)
    m.suspense(s(9) - 0.1, s(10) - 0.05)
    m.musette(s(10) + 0.05, s(12) - 0.35, bpm=160)
    m.sneak(s(12) - 0.1, s(12) + 1.45, level=0.8)
    m.suspense(s(13) - 0.05, s(14) + 0.2)
    m.chase(s(14) + 0.3, e(14) + 0.1)
    m.sneak(s(15) - 0.1, s(17) - 0.3, bpm=88, level=0.5)
    m.hit(s(18) + 0.05)
    m.strut(s(18) + 0.4, s(19) - 0.3, first=2)
    m.sneak(s(19) - 0.1, s(21) - 0.1, lead="clarinet", bpm=126)
    m.money(s(21), s(22) - 0.4, bpm=130)
    m.musette(s(22) - 0.1, s(23) - 0.05, bpm=168)
    m.chase(s(23) + 0.15, s(24) - 0.1)
    m.sad(s(24) + 1.7, 0.24)
    m.sneak(s(25) - 0.1, s(26) - 0.1, lead="vibes", bpm=112)
    m.suspense(s(26) + 0.6, s(26) + 1.45)
    m.button(e(26) + 0.3)
