"""A small 1930s Cairo takht (oud, qanun, violins, nay, bass, darbuka, riq) for music beds, all synthesized.

A reel's score in sfx/music/<name>.py maps its scenes to moods; the moods, the season theme and the
players live here, so a new reel is a dozen lines. Needs numpy.

    python3 -m sfx.takht tarboush_r01
"""
import importlib
import json
import subprocess
import sys
from functools import lru_cache

import numpy as np

SR = 48000
TONIC = 146.83  # D3
MAQAM = {  # cents above the tonic; the 350 and 150 are the neutral intervals
    "rast": (0, 200, 350, 500, 700, 900, 1050),
    "hijaz": (0, 100, 400, 500, 700, 800, 1000),
    "nahawand": (0, 200, 300, 500, 700, 800, 1100),
    "bayati": (0, 150, 300, 500, 700, 800, 1000),
}
# the season theme: bars of (scale degree, beats)
THEME = [
    [(4, 1), (4, .5), (5, .5), (4, 1), (3, 1)], [(3, .5), (4, .5), (3, .5), (2, .5), (1, 2)],
    [(2, 1), (2, .5), (3, .5), (4, 1), (2, 1)], [(1, .5), (2, .5), (1, .5), (-1, .5), (0, 2)],
    [(7, 1.5), (6, .5), (5, 1), (4, 1)], [(5, .5), (4, .5), (3, .5), (4, .5), (2, 2)],
    [(4, .5), (3, .5), (2, .5), (3, .5), (1, 1), (2, 1)], [(1, .5), (0, .5), (1, .5), (2, .5), (0, 2)],
]
WALTZ = [[(4, 2), (5, 1)], [(4, 1), (3, 1), (2, 1)], [(3, 2), (4, 1)], [(2, 3)], [(2, 2), (3, 1)], [(2, 1), (1, 1), (0, 1)], [(-1, 2), (1, 1)], [(0, 3)]]


def hz(deg, maqam, octave=0):
    o, d = divmod(deg, 7)
    return TONIC * 2 ** (o + octave + MAQAM[maqam][d] / 1200)


def _rng(*key):
    return np.random.default_rng(abs(hash(key)) % 2**32 if not any(isinstance(k, str) for k in key) else sum(map(ord, str(key))))


def _fade(x, a, b):
    a, b = min(int(a * SR), len(x)), min(int(b * SR), len(x))
    if a:
        x[:a] *= np.linspace(0, 1, a)
    if b:
        x[-b:] *= np.linspace(1, 0, b)
    return x


def band(x, lo, hi, soft=0.35):
    """Zero-phase band-pass with soft shoulders."""
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = 1 / (1 + (np.maximum(lo, 1) / np.maximum(f, 1)) ** (1 / soft * 2)) / (1 + (f / hi) ** (1 / soft * 2))
    return np.fft.irfft(np.fft.rfft(x) * g, len(x))


def _pluck(f, dur, strings, tau, bright, spot, noise, body):
    """Struck strings: decaying partials, higher ones faster, comb-shaped by where the pick lands."""
    n = int(dur * SR)
    t, out = np.arange(n) / SR, np.zeros(n)
    r = _rng(round(f, 1), "pluck", strings)
    for s in range(strings):
        cents = (s - (strings - 1) / 2) * 3.2
        for k in range(1, 26):
            fk = f * 2 ** (cents / 1200) * k * (1 + 0.00006 * k * k)
            if fk > 9000:
                break
            amp = abs(np.sin(np.pi * k * spot)) / k ** bright
            amp *= 1 + sum(g * np.exp(-((fk - c) / w) ** 2) for c, w, g in body)
            out += amp * np.exp(-t / (tau / (1 + 0.16 * (k - 1)) * (220 / max(f, 80)) ** 0.35)) * np.sin(2 * np.pi * fk * t + r.uniform(0, 0.6))
    m = int(0.02 * SR)
    tick = band(r.normal(0, 1, m * 4), 900, 5000)[:m] * np.exp(-np.arange(m) / (0.004 * SR))
    out[:m] += noise * tick * np.abs(out).max()
    return _fade(out / np.abs(out).max(), 0.0015, min(0.12, dur / 3))


@lru_cache(None)
def oud(f, dur=1.6):
    return _pluck(f, dur, 2, 0.5, 1.15, 0.17, 0.5, ((110, 40, 0.8), (240, 70, 1.2), (420, 110, 0.7)))


@lru_cache(None)
def qanun(f, dur=1.8):
    return _pluck(f, dur, 3, 0.75, 0.85, 0.1, 0.35, ((900, 400, 0.5),))


@lru_cache(None)
def bass(f, dur=0.9):
    return _pluck(f, dur, 1, 0.3, 1.9, 0.3, 0.15, ((90, 40, 0.8),))


@lru_cache(None)
def bowed(f, dur, players=4):
    """Violins in unison, each slightly off in pitch and vibrato."""
    n, r = int(dur * SR), _rng(round(f, 1), round(dur, 2), "bow")
    t, out = np.arange(n) / SR, np.zeros(n)
    for _ in range(players):
        vib = 0.0045 * np.clip((t - 0.15) / 0.4, 0, 1) * np.sin(2 * np.pi * r.uniform(5, 6.1) * t + r.uniform(0, 6))
        ph = 2 * np.pi * np.cumsum(f * 2 ** (r.normal(0, 4) / 1200) * (1 + vib)) / SR
        for k in range(1, 15):
            if f * k < 7000:
                out += np.sin(k * ph + r.uniform(0, 6)) / k ** 1.25 * (1.5 if 400 < f * k < 1400 else 1)
    return _fade(out / np.abs(out).max(), min(0.14, dur / 3), min(0.25, dur / 2))


@lru_cache(None)
def nay(f, dur):
    n, r = int(dur * SR), _rng(round(f, 1), round(dur, 2), "nay")
    t = np.arange(n) / SR
    vib = 0.006 * np.clip((t - 0.25) / 0.5, 0, 1) * np.sin(2 * np.pi * 4.8 * t)
    ph = 2 * np.pi * np.cumsum(f * (1 - 0.03 * np.exp(-t / 0.05) + vib)) / SR
    out = sum(a * np.sin(k * ph) for k, a in ((1, 1), (2, 0.42), (3, 0.24), (4, 0.08)))
    out += 0.5 * band(r.normal(0, 1, n), f * 0.9, f * 3)
    return _fade(out / np.abs(out).max(), min(0.09, dur / 3), min(0.2, dur / 2))


@lru_cache(None)
def dum():
    t = np.arange(int(0.42 * SR)) / SR
    x = np.sin(2 * np.pi * (78 * t + 26 * 0.03 * (1 - np.exp(-t / 0.03)))) * np.exp(-t / 0.11)
    x[: int(0.01 * SR)] += 0.3 * _rng("dum").normal(0, 1, int(0.01 * SR)) * np.linspace(1, 0, int(0.01 * SR))
    return _fade(x, 0.001, 0.1)


@lru_cache(None)
def tak(v=0):
    n = int(0.16 * SR)
    t = np.arange(n) / SR
    x = band(_rng("tak", v).normal(0, 1, n), 900, 4200) * np.exp(-t / 0.018)
    x = x / np.abs(x).max() + 0.5 * np.sin(2 * np.pi * (380 + 25 * v) * t) * np.exp(-t / 0.03)
    return _fade(x, 0.0008, 0.05)


@lru_cache(None)
def riq(v=0):
    n = int(0.22 * SR)
    t, r = np.arange(n) / SR, _rng("riq", v)
    x = sum(np.sin(2 * np.pi * f * t + r.uniform(0, 6)) for f in r.uniform(4200, 8200, 9)) * np.exp(-t / 0.045)
    x = x / 9 + 0.25 * band(r.normal(0, 1, n), 4500, 9000) * np.exp(-t / 0.03)
    return _fade(x / np.abs(x).max(), 0.001, 0.06)


class Takht:
    def __init__(self, duration, seed=7):
        self.n = int(duration * SR)
        self.duration = duration
        self.dry, self.wet = np.zeros((2, self.n)), np.zeros((2, self.n))
        self.r = np.random.default_rng(seed)

    def put(self, t, x, gain, pan=0.0, room=0.25):
        i = int((t + self.r.normal(0, 0.004)) * SR)
        x = x[max(0, -i):]
        i = max(i, 0)
        x = x[: max(0, self.n - i)] * gain * 10 ** (self.r.normal(0, 0.9) / 20)
        ang = (pan + 1) * np.pi / 4
        for c, g in enumerate((np.cos(ang), np.sin(ang))):
            self.dry[c, i: i + len(x)] += x * g
            self.wet[c, i: i + len(x)] += x * g * room

    # players
    def oud(self, t, f, g=0.5, dur=1.6):
        self.put(t, oud(f, dur), g, -0.25)

    def qanun(self, t, f, g=0.25):
        self.put(t, qanun(f), g, 0.35, 0.35)

    def bass(self, t, f, g=0.5):
        while f > 120:
            f /= 2
        self.put(t, bass(f), g, 0, 0.08)

    def tremolo(self, t, f, dur, g=0.3, rate=11.0, swell=False):
        k = max(2, int(dur * rate))
        for i in range(k):
            v = g * (0.35 + 0.65 * i / k if swell else 1 - 0.35 * i / k) * (1 if i % 2 == 0 else 0.75)
            self.oud(t + dur * i / k, f, v, 0.5)

    def drum(self, t, pattern, beat, g=0.4):
        """One character per eighth note: D dum, T tak, k light tak, j riq, . rest."""
        for i, c in enumerate(pattern):
            at, v = t + i * beat / 2, int(self.r.integers(3))
            if c == "D":
                self.put(at, dum(), g * 1.1, 0, 0.1)
            elif c in "Tk":
                self.put(at, tak(v), g * (0.55 if c == "T" else 0.26), 0.15, 0.2)
                if c == "T":
                    self.put(at, riq(v), g * 0.2, 0.4, 0.2)
            elif c == "j":
                self.put(at, riq(v), g * 0.16, 0.4, 0.2)

    def bars(self, a, b, bpm, beats):
        """Whole bars from a to b, the tempo nudged so the last one ends on the cut."""
        n = max(1, round((b - a) * bpm / 60 / beats))
        beat = (b - a) / n / beats
        return beat, [(i, a + i * beats * beat) for i in range(n)]

    def tune(self, t, bar, beat, maqam, voice, octave=0):
        for deg, d in bar:
            voice(t, hz(deg, maqam, octave), d * beat)
            t += d * beat

    # moods: each fills a..b
    def suspense(self, a, b, maqam="hijaz"):
        self.put(a, bowed(hz(0, maqam), round(b - a + 0.3, 1)), 0.16, 0.2, 0.5)
        self.put(a, bowed(hz(4, maqam, -1), round(b - a + 0.3, 1)), 0.12, -0.2, 0.5)
        beat, bars = self.bars(a, b, 84, 4)
        lick = [[(0, 1.5), (1, .5), (0, 2)], [(2, 1), (1, 1), (0, 2)], [(-1, 1), (0, 1), (1, 2)], [(0, .5), (1, .5), (2, .5), (1, .5), (0, 2)]]
        for i, t in bars:
            self.tune(t, lick[i % 4], beat, maqam, lambda t, f, d: self.oud(t, f, 0.42), 0)
            self.bass(t, hz(0, maqam, -1), 0.5)
            for k in range(8):
                self.put(t + k * beat / 2, tak(k % 3), 0.07, 0.3, 0.2)

    def comic(self, a, b, maqam="rast"):
        beat, bars = self.bars(a, b, 104, 4)
        call = [[(0, .5), (2, .5), (4, .5), (2, .5), (5, .5), (4, .5), (2, 1)], [(4, .5), (3, .5), (2, .5), (1, .5), (0, .5), (-3, .5), (0, 1)]]
        for i, t in bars:
            who = (lambda t, f, d: self.oud(t, f, 0.42, 0.45)) if i % 2 == 0 else (lambda t, f, d: self.qanun(t, f, 0.2))
            self.tune(t, call[i % 2], beat, maqam, who, i % 2)
            for k in range(4):
                self.bass(t + k * beat, hz((0, 4, 0, 4)[k], maqam, -1), 0.5)
                self.put(t + (k + .5) * beat, tak(k % 3), 0.13, 0.2)

    def waltz(self, a, b, maqam="nahawand"):
        beat, bars = self.bars(a, b, 138, 3)
        root = (0, 0, 3, 3, 4, 0, 4, 0)
        for i, t in bars:
            self.tune(t, WALTZ[i % 8], beat, maqam, lambda t, f, d: self.put(t, bowed(f, round(d * 1.08, 2)), 0.2, 0.25, 0.45), 1)
            self.bass(t, hz(root[i % 8], maqam, -1), 0.5)
            for k in (1, 2):
                for d in (0, 2, 4):
                    self.qanun(t + k * beat, hz(root[i % 8] + d, maqam), 0.07)
                self.put(t + k * beat, riq(k), 0.05, 0.4)

    def theme(self, a, b, maqam="rast", bpm=108, level=1.0, first=0, drums="DT.TD.T.", strings=True):
        beat, bars = self.bars(a, b, bpm, 4)
        for i, t in bars:
            bar = THEME[(first + i) % 8]

            def lead(t, f, d):
                if d >= 1.5 * beat:
                    self.tremolo(t, f, d * 0.85, 0.3 * level)
                else:
                    self.oud(t, f, 0.46 * level)
            self.tune(t, bar, beat, maqam, lead, 0)
            self.tune(t, bar, beat, maqam, lambda t, f, d: self.qanun(t, f, 0.17 * level), 1)
            if strings:
                self.tune(t, [(bar[0][0], 2), (bar[-1][0], 2)], beat, maqam, lambda t, f, d: self.put(t, bowed(f, round(d, 2)), 0.1 * level, 0.1, 0.45), 0)
            for k, d in enumerate((0, 4, 0, 4)):
                self.bass(t + k * beat, hz(d, maqam, -1), 0.45 * level)
            self.drum(t, drums, beat, 0.42 * level)
            self.drum(t, "jjjjjjjj", beat, 0.3 * level)

    def rush(self, a, b, maqam="rast"):
        """Counting up: running eighths that climb a step each bar and thicken."""
        beat, bars = self.bars(a, b, 132, 4)
        for i, t in bars:
            for k in range(8):
                f = hz(i + (0, 2, 4, 2, 3, 4, 5, 4)[k], maqam)
                self.oud(t + k * beat / 2, f, 0.3 + 0.03 * i, 0.5)
                self.qanun(t + k * beat / 2, 2 * f, 0.1 + 0.03 * i)
            self.drum(t, "DkTkDkTT", beat, 0.32 + 0.03 * i)
            for k in range(4):
                self.bass(t + k * beat, hz(i, maqam, -1), 0.42)

    def march(self, a, b, maqam="rast"):
        self.theme(a, b, maqam, 112, 1.05, 4, "D.T.DTT.")

    def nostalgic(self, a, b, maqam="bayati"):
        """Free, almost alone: nay over a held note, the oud answering, home at b."""
        beat, bars = self.bars(a, b, 66, 4)
        self.put(a, bowed(hz(0, maqam), round(b - a + 1.5, 1)), 0.11, 0.1, 0.6)
        for i, t in bars:
            bar = [[(4, 1.5), (3, .5), (2, 1), (3, 1)], [(2, .5), (1, .5), (0, 3)]][i % 2]
            self.tune(t, bar, beat, maqam, lambda t, f, d: self.put(t, nay(f, round(d * 1.05, 2)), 0.2, 0.15, 0.7), 1)
            for k, d in enumerate((0, 4, 7, 4)):
                self.oud(t + (k + .5) * beat, hz(d, maqam, -1), 0.26)

    def lament(self, a, b, maqam="hijaz", oud=True):
        """Grief: low strings and one slow nay line. No drums, no jokes."""
        beat, bars = self.bars(a, b, 58, 4)
        for d, o, g in ((0, -1, 0.16), (4, -1, 0.12), (0, 0, 0.1)):
            self.put(a, bowed(hz(d, maqam, o), round(b - a + 0.6, 1)), g, 0.2 * d - 0.4, 0.6)
        for i, t in bars:
            bar = [[(4, 2), (3, 1), (2, 1)], [(1, 1.5), (2, .5), (0, 2)]][i % 2]
            self.tune(t, bar, beat, maqam, lambda t, f, d: self.put(t, nay(f, round(d * 1.05, 2)), 0.15, 0.15, 0.8), 0)
            if oud:
                self.oud(t, hz(0, maqam, -1), 0.3)

    def chase(self, a, b, maqam="hijaz", bpm=138):
        """Running: a stuttering low string figure over fast hands."""
        beat, bars = self.bars(a, b, bpm, 4)
        for i, t in bars:
            for k in range(8):
                self.oud(t + k * beat / 2, hz((0, 0, 1, 0, 2, 1, 0, -1)[k], maqam), 0.36, 0.4)
            self.put(t, bowed(hz((4, 5, 4, 3)[i % 4], maqam), round(beat * 4, 2)), 0.13, 0.25, 0.4)
            self.drum(t, "DkkTkkTk", beat, 0.34)
            for k in range(4):
                self.bass(t + k * beat, hz(0, maqam, -1), 0.42)

    def cadence(self, t, maqam="rast"):
        """Three notes home."""
        for i, d in enumerate((2, 1, 0)):
            self.oud(t + i * 0.24, hz(d, maqam), 0.45)
            self.qanun(t + i * 0.24, hz(d, maqam, 1), 0.2)
        self.bass(t + 0.48, hz(0, maqam, -1), 0.6)
        self.put(t + 0.48, dum(), 0.4)

    def ident(self, a, b):
        """The season's call, the same in every reel, in the pause before the story."""
        step = (b - a) / 8
        for i, d in enumerate((0, 2, 4, 5, 7)):
            for o, who, g in ((0, self.oud, 0.5), (1, self.qanun, 0.28)):
                who(a + i * step, hz(d, "rast", o), g)
        self.put(a + 4 * step, bowed(hz(4, "rast"), 0.9), 0.22, 0.2, 0.5)
        self.put(a + 4 * step, bowed(hz(7, "rast"), 0.9), 0.2, -0.2, 0.5)
        self.drum(a, "DkTkD.TT", step * 2, 0.5)

    def hit(self, t, maqam="hijaz"):
        for d in (0, 4, 7):
            self.oud(t, hz(d, maqam, -1), 0.5)
        self.bass(t, hz(0, maqam, -1), 0.7)
        self.put(t, dum(), 0.6)

    def hush(self, a, b, depth=0.0, ramp=0.05):
        """Stop the band between a and b (stop-time before a punchline)."""
        t = np.arange(self.n) / SR
        g = np.interp(t, [a, a + ramp, b, b + 0.02], [1, depth, depth, 1])
        self.dry *= g
        self.wet *= g

    def render(self):
        """Room, then the narrow band of a 78 rpm record, which also leaves the voice its air."""
        m = int(1.1 * SR)
        r, out = np.random.default_rng(5), []
        for c in range(2):
            ir = band(r.normal(0, 1, m), 200, 4500) * np.exp(-np.arange(m) / (0.24 * SR))
            ir /= np.sqrt((ir ** 2).sum())
            size = self.n + m
            wet = np.fft.irfft(np.fft.rfft(self.wet[c], size) * np.fft.rfft(ir, size), size)[: self.n]
            out.append(band(self.dry[c] + wet, 70, 6800))
        y = np.array(out)
        y = np.tanh(y / np.percentile(np.abs(y), 99.9) * 0.9)
        t = np.arange(self.n) / SR
        return y * np.clip((self.duration - t) / 0.6, 0, 1) * 0.7


def play(m, tl, plan, ending="bayati"):
    """The usual layout of a reel. plan maps each scene to a mood: "comic", ("theme", {...}), a list of
    (mood, from fraction of the scene's text), or None for silence. The hook and the last scene count too.
    Returns at(scene, k) for the stops and hits that are special to this reel."""
    from sfx.lines import line_at
    L, order = {l["id"]: l for l in tl["lines"]}, [l["id"] for l in tl["lines"]]
    assert list(plan) == order, "every scene needs a mood, in order"
    at = lambda name, k: line_at(L[name], k)
    for i, name in enumerate(order):
        a = 0.05 if i == 0 else L[name]["start"] - 0.1
        b = tl["ident"]["start"] - 0.05 if i == 0 and tl["ident"].get("card", True) else L[order[i + 1]]["start"] - 0.1 if i + 1 < len(order) else L[name]["end"] - 0.1
        steps = plan[name] if isinstance(plan[name], list) else [(plan[name], 0)]
        cuts = [a if k == 0 else at(name, k) for _, k in steps] + [b]
        for (mood, _), s, e in zip(steps, cuts, cuts[1:]):
            mood, kw = mood if isinstance(mood, tuple) else (mood, {})
            if mood:
                getattr(m, mood)(s, e, **kw)
    if tl["ident"].get("card", True):
        m.ident(tl["ident"]["start"], tl["ident"]["end"])
    if ending:
        m.cadence(L[order[-1]]["end"] + 0.25, ending)
    return at


def main(name):
    mod = importlib.import_module(f"sfx.music.{name}")
    tl = json.load(open(mod.TIMELINE))
    band_ = Takht(tl["duration"])
    mod.score(band_, tl)
    y = band_.render()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", mod.OUT], input=y.T.astype("<f4").tobytes(), check=True)
    print(mod.OUT, tl["duration"])


if __name__ == "__main__":
    main(sys.argv[1])
