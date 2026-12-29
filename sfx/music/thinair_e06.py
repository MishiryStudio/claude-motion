"""The forger: a comic plea, a low room when Goering and the charge come up, and an easy waltz once he is at the easel."""
TIMELINE = "thinair/e06.json"
OUT = "public/thinair/e06-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.sneak(0.05, s(1) - 0.05, lead="clarinet", bpm=120)
    m.hit(s(1) + 0.02)
    m.strut(s(1) + 0.3, e(1) + 0.1)
    m.ident(ident["start"], ident["end"])
    m.musette(s(2) - 0.2, s(4) - 0.35, bpm=132, level=0.8)
    m.grave(s(4) - 0.2, s(5) - 0.15)
    m.sneak(s(5) - 0.05, s(6) - 0.4, lead="vibes", bpm=104)
    m.suspense(s(6) - 0.1, s(7) - 0.05)
    m.sneak(s(7) + 0.05, s(8) - 0.1, bpm=96)
    m.grave(s(8), e(9) + 0.1)
    m.suspense(s(10) - 0.1, s(11) - 0.1)
    m.money(s(11), s(12) - 0.4, bpm=150)
    m.sneak(s(12) - 0.1, s(13) + 0.45, lead="clarinet", bpm=92)
    m.suspense(s(13) + 0.6, s(14) + 0.95)
    m.hit(s(14) + 1.1)
    m.suspense(s(15) - 0.1, s(16) - 0.15)
    m.musette(s(16) - 0.05, s(18) - 0.4, bpm=164)
    m.sneak(s(18) - 0.1, s(19) - 0.05, bpm=112)
    m.hit(s(19) + 0.35)
    m.sad(s(19) + 1.0, 0.2)
    m.grave(s(20) - 0.1, e(21) + 0.2)
    m.suspense(s(22) - 0.1, s(23) - 0.05, up=False)
    m.strut(s(23) + 0.95, s(24) - 0.35, bpm=126)
    m.sneak(s(24) - 0.1, e(24) + 0.05, lead="vibes", bpm=112)
    m.button(e(24) + 0.4)
