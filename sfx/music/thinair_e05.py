"""The bridge man: newsreel swagger, a waltz for the newcomer, and the band shuts up when the bars slam."""
TIMELINE = "thinair/e05.json"
OUT = "public/thinair/e05-music.wav"


def score(m, L, ident):
    s, e = (lambda i: L[i]["start"]), (lambda i: L[i]["end"])
    m.strut(0.05, e(1) + 0.3, bpm=128)
    m.ident(ident["start"], ident["end"])
    m.sneak(s(2) - 0.2, s(3) - 0.15, lead="clarinet", bpm=116)
    m.sneak(s(3) - 0.1, s(4) - 0.4, lead="vibes", bpm=124)
    m.musette(s(4) - 0.15, s(6) - 0.15, bpm=150)
    m.suspense(s(6) - 0.05, s(7) - 0.4, up=False)
    m.strut(s(7) - 0.05, s(10) - 0.15, first=2, bpm=130)
    m.money(s(10) - 0.05, e(10) + 0.2, bpm=150)
    m.suspense(s(11) - 0.1, s(12) - 0.05)
    m.sad(s(12) + 0.1, 0.22)
    m.sneak(s(13) - 0.1, s(14) - 0.35, lead="vibes", bpm=104)
    m.sneak(s(14) - 0.1, s(15) - 0.05, bpm=96, level=0.8)
    m.strut(s(15) + 0.65, s(16) - 0.35, first=3, bpm=126)
    m.sneak(s(16) - 0.1, s(17) - 0.35, lead="clarinet", bpm=108)
    m.suspense(s(17) - 0.1, s(17) + 1.75)
    m.hit(s(17) + 1.91)
    m.suspense(s(18) - 0.1, s(18) + 1.5)
    m.grave(s(18) + 2.3, e(19) + 0.2)
    m.musette(s(20) - 0.15, s(21) - 0.15, bpm=144)
    m.hit(s(21) - 0.05)
    m.strut(s(21) + 0.35, s(22) - 0.35, first=2)
    m.sneak(s(22) - 0.1, e(22) + 0.05, lead="vibes", bpm=112)
    m.button(e(22) + 0.45)
