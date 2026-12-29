"""A small sneaking band for season three (con artists): walking bass, plucked strings, clarinet, bassoon,
vibraphone, finger snaps, brushes, a musette accordion and a muted trumpet that laughs. All synthesized.

G minor, swung, equal temperament and dry, so it can't be mistaken for season two's takht.
A reel's score is sfx/music/<name>.py; the moods and the players live here. Needs numpy.

    python3 -m sfx.caper thinair_e01
"""
import importlib
import json
import subprocess
import sys
from functools import lru_cache

import numpy as np

from sfx.takht import SR, Takht, _fade, _pluck, _rng, band, bowed

G3 = 196.0
_ = None
# bars of (semitones above G, beats); None rests
THEME = [
    [(0, .5), (2, .5), (3, 1), (_, .5), (2, .5), (3, .5), (6, .5)], [(7, 1.5), (6, .5), (_, 2)],
    [(7, .5), (6, .5), (5, .5), (3, .5), (2, 1), (3, 1)], [(0, 1), (_, 1), (-5, .5), (-1, .5), (0, 1)],
    [(3, .5), (5, .5), (7, 1), (_, .5), (5, .5), (7, .5), (9, .5)], [(10, 1.5), (9, .5), (_, 2)],
    [(8, .5), (7, .5), (6, .5), (5, .5), (3, .5), (2, .5), (-1, 1)], [(0, 1), (_, 1), (7, .5), (_, .5), (0, 1)],
]
WALK = [(0, 3, 5, 6), (7, 6, 5, 3), (5, 8, 7, 6), (7, 2, 3, -1)]
WALTZ = [[(7, 2), (8, 1)], [(7, 1), (3, 1), (5, 1)], [(3, 2), (2, 1)], [(0, 3)], [(2, 2), (3, 1)], [(5, 1), (3, 1), (2, 1)], [(-1, 2), (2, 1)], [(0, 3)]]


def nt(s, octave=0):
    return G3 * 2 ** (octave + s / 12)


def _norm(x, a=0.002, b=0.05):
    return _fade(x / np.abs(x).max(), a, b)


@lru_cache(None)
def pizz(f):
    return _pluck(f, 0.55, 2, 0.1, 1.25, 0.22, 0.25, ((290, 90, 1.0), (560, 160, 0.6)))


@lru_cache(None)
def upright(f):
    return _pluck(f, 0.8, 1, 0.3, 1.5, 0.28, 0.3, ((100, 45, 0.7), (210, 60, 0.6)))


@lru_cache(None)
def vibes(f):
    t = np.arange(int(1.9 * SR)) / SR
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.7) + 0.22 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.18) + 0.06 * np.sin(2 * np.pi * 9.8 * f * t) * np.exp(-t / 0.05)
    return _norm(x * (1 + 0.25 * np.sin(2 * np.pi * 5.5 * t)), 0.002, 0.3)


def _reed(f, dur, amps, noise, key, vib=0.004, attack=0.03, bend=0.0):
    n, r = int(dur * SR), _rng(round(f, 1), round(dur, 2), key)
    t = np.arange(n) / SR
    v = vib * np.clip((t - 0.2) / 0.3, 0, 1) * np.sin(2 * np.pi * 5.3 * t)
    ph = 2 * np.pi * np.cumsum(f * (1 - bend * np.exp(-t / 0.05) + v)) / SR
    x = sum(a * np.sin(k * ph) for k, a in enumerate(amps, 1) if a and k * f < 9000)
    return _norm(x / np.abs(x).max() + noise * band(r.normal(0, 1, n), f, 4 * f), min(attack, dur / 4), min(0.07, dur / 3))


@lru_cache(None)
def clarinet(f, dur):
    return _reed(f, dur, (1, .04, .5, .05, .28, .05, .14, .04, .07), 0.02, "cl", bend=0.02)


@lru_cache(None)
def bassoon(f, dur):
    return _reed(f, dur, [np.exp(-((k * f - 480) / 260) ** 2) + 0.45 / k ** 0.9 for k in range(1, 18)], 0.03, "bn", 0.003, 0.02)


@lru_cache(None)
def accordion(f, dur):
    n, t = int(dur * SR), np.arange(int(dur * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * k * 2 ** (c / 1200) * t + c) / k ** 1.05 for c in (-9, 0, 9) for k in range(1, 14) if f * k < 7000)
    return _norm(band(x, 180, 4200)[:n], min(0.05, dur / 4), min(0.09, dur / 3))


@lru_cache(None)
def wah(f, dur, fall=0.0):
    """Muted trumpet: the plunger opens and shuts, which is what makes it laugh."""
    t = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * np.cumsum(f * 2 ** (-fall * (t / dur) ** 2 / 12) * (1 + 0.006 * np.sin(2 * np.pi * 5.8 * t))) / SR
    c = 500 + 1300 * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.8
    x = sum(np.sin(k * ph) / k ** 0.5 * np.exp(-((k * f - c) / 480) ** 2) for k in range(1, 22))
    return _norm(x, 0.03, min(0.12, dur / 3))


@lru_cache(None)
def snap(v=0):
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    return _norm(band(_rng("snap", v).normal(0, 1, n), 1500, 3600) * np.exp(-t / 0.011) * (1 + 1.2 * np.sin(2 * np.pi * (2100 + 90 * v) * t)), 0.0006, 0.04)


@lru_cache(None)
def brush(v=0, dur=0.2):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return _norm(band(_rng("brush", v).normal(0, 1, n), 2200, 8000) * np.minimum(t / 0.03, 1) * np.exp(-t / (dur / 3)), 0.004, 0.05)


@lru_cache(None)
def wood(v=0):
    t = np.arange(int(0.12 * SR)) / SR
    f = (860, 1080)[v % 2]
    return _norm((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t / 0.014), 0.0006, 0.03)


@lru_cache(None)
def timp(f):
    t = np.arange(int(1.1 * SR)) / SR
    return _norm(sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d) for r, a, d in ((1, 1, .4), (1.5, .5, .25), (1.98, .3, .2), (2.44, .15, .1))), 0.002, 0.2)


class Caper(Takht):
    def __init__(self, duration):
        super().__init__(duration, seed=11)

    def bass_(self, t, s, g=0.5):
        self.put(t, upright(nt(s, -2)), 0.5 * g, 0, 0.06)

    def pz(self, t, s, g=0.3, octave=0, pan=-0.3):
        self.put(t, pizz(nt(s, octave)), g, pan, 0.3)

    def groove(self, a, b, bpm, beats=4):
        """Whole bars from a to b; at(bar, beat) swings the off-beats."""
        beat, bars = self.bars(a, b, bpm, beats)

        def at(t, x):
            w = int(np.floor(x + 1e-6))
            fr = x - w
            return t + (w + (fr * 4 / 3 if fr <= .5 else 2 / 3 + (fr - .5) * 2 / 3)) * beat
        return beat, bars, at

    def line(self, t, bar, at, beat, voice):
        x = 0
        for s, d in bar:
            if s is not None:
                voice(at(t, x), s, at(t, x + d) - at(t, x))
            x += d

    # moods: each fills a..b
    def sneak(self, a, b, bpm=104, lead=None, first=0, level=1.0):
        """On tiptoe: walking bass, snaps on two and four, plucked answers in the gaps."""
        beat, bars, at = self.groove(a, b, bpm)
        for i, t in bars:
            for k, s in enumerate(WALK[i % 4]):
                self.bass_(at(t, k), s, 0.5 * level)
            for k in (1, 3):
                self.put(at(t, k), snap(i % 3), 0.17 * level, 0.35, 0.25)
            for k in range(4):
                self.put(at(t, k), brush(k % 3), 0.05 * level, 0.4)
                self.put(at(t, k + .5), brush((k + 1) % 3, 0.1), 0.035 * level, 0.4)
            if lead == "clarinet":
                self.line(t, THEME[(first + i) % 8], at, beat, lambda t, s, d: self.put(t, clarinet(nt(s, 0), round(max(.1, d * .8), 2)), 0.13 * level, 0.15, 0.35))
            elif lead == "vibes":
                self.line(t, THEME[(first + i) % 8], at, beat, lambda t, s, d: self.put(t, vibes(nt(s, 1)), 0.09 * level, 0.25, 0.4))
            for x, s in (((1.5, 10), (2.5, 9), (3.5, 6)) if i % 2 == 0 else ((.5, 7), (1.5, 3), (2, 2), (3.5, -1))):
                self.pz(at(t, x), s, 0.24 * level)

    def strut(self, a, b, bpm=116, first=0, lead=True):
        """Pleased with himself: bassoon oom, plucked pah, clarinet tune on top."""
        beat, bars, at = self.groove(a, b, bpm)
        for i, t in bars:
            root = (0, 7, 5, 7)[i % 4]
            for k in range(4):
                if k % 2 == 0:
                    self.put(at(t, k), bassoon(nt(root if k == 0 else root - 5, -1), 0.17), 0.26, -0.15, 0.2)
                    self.bass_(at(t, k), root if k == 0 else root - 5, 0.36)
                else:
                    for s in ((0, 3, 7), (2, 5, 11), (0, 5, 8), (2, 5, 11))[i % 4]:
                        self.pz(at(t, k), s, 0.13, 0, 0.3)
                    self.put(at(t, k), wood(k // 2), 0.07, 0.35)
            if lead:
                self.line(t, THEME[(first + i) % 8], at, beat, lambda t, s, d: self.put(t, clarinet(nt(s, 1), round(max(.09, d * .6), 2)), 0.17, 0.2, 0.3))

    def suspense(self, a, b, up=True):
        """Held breath: trembling strings climbing by semitones, a clock, a drum roll that swells into b."""
        n = max(2, round((b - a) / 0.9))
        d = (b - a) / n
        for i in range(n):
            s, g = (i if up else 0), 0.1 + 0.09 * i / n
            for c, p in ((0, -.4), (6, .4)):
                x = bowed(nt(s + c, 0), round(d + 0.12, 2)).copy()
                x *= 0.6 + 0.4 * np.sin(2 * np.pi * 12.5 * np.arange(len(x)) / SR)
                self.put(a + i * d, x, g, p, 0.5)
            self.put(a + i * d, bassoon(nt(s, -2), round(d * .9, 2)), 0.1, 0, 0.3)
            for k in range(2):
                self.put(a + (i + k / 2) * d, wood(k), 0.09, 0.4 - .8 * k)
        k = int((b - a) * 13)
        for i in range(k):
            self.put(a + (b - a) * i / k, timp(nt(0, -2)), 0.015 + 0.09 * (i / k) ** 2.5, -0.1, 0.2)

    def musette(self, a, b, bpm=168, level=1.0):
        """Paris on a postcard: an accordion waltz."""
        beat, bars = self.bars(a, b, bpm, 3)
        chord = ((0, 3, 7), (0, 3, 7), (0, 5, 8), (0, 3, 7), (2, 5, 11), (2, 5, 11), (2, 5, 11), (0, 3, 7))
        for i, t in bars:
            for (s, d), x in zip(WALTZ[i % 8], np.cumsum([0] + [d for _s, d in WALTZ[i % 8]])):
                self.put(t + x * beat, accordion(nt(s, 1), round(d * beat * .96, 2)), 0.17 * level, 0.15, 0.35)
            self.bass_(t, chord[i % 8][0] if i % 2 == 0 else chord[i % 8][2] - 12, 0.45 * level)
            for k in (1, 2):
                for s in chord[i % 8]:
                    self.put(t + k * beat, accordion(nt(s, 0), 0.13), 0.05 * level, -0.2, 0.2)
                self.put(t + k * beat, brush(k), 0.05 * level, 0.4)

    def money(self, a, b, bpm=132):
        """Counting: plucked notes climb a step each bar."""
        beat, bars = self.bars(a, b, bpm, 4)
        for i, t in bars:
            for k in range(8):
                s = i * 2 + (0, 3, 7, 3, 5, 8, 12, 8)[k]
                self.pz(t + k * beat / 2, s, 0.22 + 0.02 * i, 0, -0.3 + k * .08)
                self.put(t + k * beat / 2, vibes(nt(s, 1)), 0.04 + 0.01 * i, 0.3, 0.3)
            for k in range(4):
                self.bass_(t + k * beat, i * 2 + (0 if k % 2 == 0 else -5), 0.42)
                self.put(t + (k + .5) * beat, snap(k % 3), 0.09, 0.35)

    def chase(self, a, b, bpm=184):
        """Run: bass in eighths, clarinet tumbling, brushes flat out."""
        beat, bars = self.bars(a, b, bpm, 4)
        run = ((12, 11, 10, 9, 8, 7, 6, 5), (3, 5, 6, 7, 6, 5, 3, 2), (0, 3, 7, 12, 11, 7, 3, 0), (2, 5, 8, 11, 8, 5, 2, -1))
        for i, t in bars:
            for k in range(8):
                self.put(t + k * beat / 2, clarinet(nt(run[i % 4][k], 1), 0.12), 0.1, 0.2, 0.25)
                self.put(t + k * beat / 2, brush(k % 3, 0.09), 0.1 if k % 2 else 0.05, 0.4)
                self.bass_(t + k * beat / 2, (0, 0, 3, 3, 5, 5, 6, 6)[k] + (0, 0, 0, 7)[i % 4] * (k < 4), 0.28)
            for k in (1, 3):
                self.put(t + k * beat, snap(k % 3), 0.2, 0.3)

    def grave(self, a, b):
        """The door shuts: low strings, slow drum, a bassoon with nothing left to say."""
        for s, o, g in ((0, -1, .15), (7, -1, .1), (3, 0, .07)):
            self.put(a, bowed(nt(s, o), round(b - a + .3, 1)), g, .1 * s - .3, 0.5)
        beat, bars = self.bars(a, b, 72, 2)
        for i, t in bars:
            self.put(t, timp(nt(0, -2)), 0.28, 0, 0.3)
            for k, s in enumerate(((7, 6), (5, 3), (2, 0))[i % 3]):
                self.put(t + k * beat, bassoon(nt(s, -1), round(beat * .8, 2)), 0.18, -0.15, 0.35)

    def sad(self, t, g=0.3):
        """Three falling laughs from the muted trumpet."""
        for i, (s, d) in enumerate(((3, .26), (2, .26), (1, .75))):
            self.put(t + i * .3, wah(nt(s, 1), d, 2.0 if i == 2 else 0), g, 0.2, 0.35)

    def hit(self, t, g=1.0):
        for s in (0, 6, 9):
            self.pz(t, s, 0.3 * g)
            self.put(t, wah(nt(s, 1), 0.22), 0.11 * g, 0.2, 0.3)
        self.bass_(t, 0, 0.6 * g)
        self.put(t, timp(nt(0, -2)), 0.4 * g, 0, 0.3)

    def button(self, t):
        """How every reel of the season ends: tiptoe, tiptoe, wink."""
        for i, s in enumerate((7, 6, 5, 3, 2)):
            self.pz(t + i * .17, s, 0.3)
            self.bass_(t + i * .17, s - 12 if s > 3 else s, 0.3)
        t += 5 * .17 + .2
        self.pz(t, 0, 0.36), self.bass_(t, 0, 0.55)
        for s in (0, 3, 9, 14):
            self.put(t, vibes(nt(s, 1)), 0.09, 0.2, 0.5)
        self.put(t + .34, snap(1), 0.28, 0.35, 0.3)

    def ident(self, a, b):
        """The season's call, the same in every reel."""
        step = (b - a) / 8
        for i, s in ((0, 0), (1, 2), (2, 3), (4, 6), (5, 7)):
            self.put(a + i * step, clarinet(nt(s, 1), round(step * (.7 if i < 5 else 2.4), 2)), 0.24, 0.15, 0.35)
            self.pz(a + i * step, s, 0.34)
            self.bass_(a + i * step, s - 12 if i > 3 else s, 0.45)
        for i in (3, 7):
            self.put(a + i * step, snap(i % 3), 0.26, 0.35, 0.3)

    def render(self):
        m, r, out = int(0.8 * SR), np.random.default_rng(5), []
        for c in range(2):
            ir = band(r.normal(0, 1, m), 250, 6000) * np.exp(-np.arange(m) / (0.16 * SR))
            ir /= np.sqrt((ir ** 2).sum())
            size = self.n + m
            wet = np.fft.irfft(np.fft.rfft(self.wet[c], size) * np.fft.rfft(ir, size), size)[: self.n]
            out.append(band(self.dry[c] + wet, 50, 9000))
        y = np.array(out)
        y = np.tanh(y / np.percentile(np.abs(y), 99.9) * 0.9)
        return y * np.clip((self.duration - np.arange(self.n) / SR) / 0.3, 0, 1) * 0.7


def main(name):
    mod = importlib.import_module(f"sfx.music.{name}")
    tl = json.load(open(mod.TIMELINE))
    m = Caper(tl["duration"])
    if not tl["ident"].get("card", True):
        m.ident = lambda a, b: None
    mod.score(m, tl["lines"], tl["ident"])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", mod.OUT], input=m.render().T.astype("<f4").tobytes(), check=True)
    print(mod.OUT, tl["duration"])


if __name__ == "__main__":
    main(sys.argv[1])
