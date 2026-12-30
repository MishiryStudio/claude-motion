"""Fits a season-two reel to Sherif's recording: finds the pauses, matches them to the script's
phrases, tightens the pauses, and writes the timeline plus the
edited voice. Picture, captions and effects follow the timeline.

    python3 tarboush/build_voice.py 1 <recording>

Check the printed table: a phrase far from the usual pace (marked ?) usually means a retake or a
changed line. Fix it in FIXES, in raw recording seconds, then run again:
    mute  - spans to cover with room tone (mouth clicks); other times don't move
    cut   - spans to drop (retakes, coughs); applied first, so the other times count from the cut recording
    pause - {phrase index: raw time of the pause before it}, when a phrase was matched to the wrong one
    times - [(start, end) of every phrase], when breaths, laughs or sighs in the voice hide the pauses
    lead  - seconds kept before the first word, for a gasp there
    hold  - {phrase index: extra seconds of room tone before it}, a beat before a punchline
"""
import json
import re
import subprocess
import sys

import numpy as np

from make_timeline import IDS, no_card

SR, HOP = 48000, 480
LEAD, TAIL, FADE = 0.25, 2.4, int(0.02 * SR)
MERGE, INNER, PACE = 0.9, 1.0, 6.0  # tuned on the two season-three recordings with hand-checked times
FIXES = {
    # the sibilants of مصر and مصنع put the start of phrase 29 after the pause at 76.4
    "1": {"mute": [(25.27, 25.45), (89.62, 89.9)], "pause": {29: 76.66}},
    # read off the sibilants; ends stretched over the chuckles, the whistle and the sigh so they stay in
    "2": {"lead": 0.6, "times": [
        (0.85, 3.24), (3.44, 5.7), (6.45, 7.25), (7.3, 9.92), (10.36, 11.21), (11.32, 12.12), (12.38, 13.99), (14.32, 14.8),
        (15.34, 17.27), (17.61, 18.86), (19.08, 20.66), (21.2, 22.36), (22.66, 24.6), (25.24, 26.19), (26.46, 28.29),
        (28.63, 30.77), (30.94, 32.46), (32.72, 33.59), (33.69, 34.7), (34.74, 35.62), (36.06, 38.0), (38.67, 40.01),
        (40.23, 43.0), (43.26, 44.62), (45.04, 46.86), (47.44, 49.24), (49.48, 52.18), (52.73, 53.59), (53.78, 54.79),
        (55.03, 57.21), (57.72, 59.0), (59.65, 61.99)]},
    # a sigh sits between "مخيبة" and "اسمها"
    "7": {"pause": {1: 3.23, 2: 6.26, 3: 9.03}},
    # the silence before the name is the turn of the story
    "8": {"hold": {23: 0.5}},
    # the irony stops here, before "after the war"
    "9": {"hold": {25: 0.5}},
}
MAX_GAP = 0.7  # longer silences between phrases are closed to this


def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-af", "highpass=f=70", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<f4").copy()


def weight(text):
    return sum(len(w) + 2 for w in text.split())


def speech(x, min_gap=0.09, min_talk=0.06):
    """(start, end) of every stretch of talking, split at each silence of min_gap or more."""
    n = len(x) // HOP
    db = 20 * np.log10(np.sqrt((x[: n * HOP].reshape(n, HOP) ** 2).mean(1)) + 1e-6)
    floor, loud = np.percentile(db, 5), np.percentile(db, 90)
    on = np.flatnonzero(db > floor + 0.35 * (loud - floor))
    runs = np.split(on, np.flatnonzero(np.diff(on) > min_gap * SR / HOP) + 1)
    return [(r[0] * HOP / SR, (r[-1] + 1) * HOP / SR) for r in runs if (r[-1] + 1 - r[0]) * HOP / SR >= min_talk]


def match(segs, phrases, pinned):
    """Best assignment of pauses to phrase breaks. One stretch of talking can hold up to 3 phrases."""
    S, N = len(segs), len(phrases)
    w = np.array([weight(p) for p in phrases], float)
    talk = np.cumsum([0] + [b - a for a, b in segs])
    pace = talk[-1] / w.sum()
    gap = [0.6] + [segs[i][0] - segs[i - 1][1] for i in range(1, S)]
    pin = {k: min(range(S), key=lambda i: abs(segs[i][0] - t)) for k, t in pinned.items()}
    best = np.full((S + 1, N + 1), np.inf)
    best[0, 0], back = 0, {}
    for j in range(1, N + 1):
        for m in range(1, min(3, j) + 1):
            p0 = j - m
            if any(p0 < k < j for k in pin):
                continue
            want = w[p0:j].sum() * pace
            full = p0 == 0 or phrases[p0 - 1][-1] in ".؟!"
            for i in range(j - m if m == 1 else 0, S):
                if best[i, p0] == np.inf or (p0 in pin and pin[p0] != i):
                    continue
                start = best[i, p0] + (m - 1) * MERGE - (1.0 if full else 0.6) * min(gap[i], 0.6) * 2
                for e in range(i + 1, S + 1):
                    d = talk[e] - talk[i]
                    if d > want * 2.2 + 0.5:
                        break
                    inner = max(gap[i + 1: e], default=0)
                    c = start + PACE * np.log(d / want) ** 2 * want ** 0.5 + INNER * inner
                    if c < best[e, j]:
                        best[e, j], back[e, j] = c, (i, p0)
    if best[S, N] == np.inf:
        sys.exit("could not match the recording to the script: check for retakes and use FIXES")
    out, e, j = [], S, N
    while j:
        i, p0 = back[e, j]
        a, b, run = segs[i][0], segs[e - 1][1], np.cumsum(np.r_[0, w[p0:j]]) / w[p0:j].sum()
        out[:0] = [(a + (b - a) * run[q], a + (b - a) * run[q + 1], q > 0) for q in range(j - p0)]
        e, j = i, p0
    return out, pace


def join(parts):
    out, ramp = parts[0], np.linspace(0, 1, FADE)
    for p in parts[1:]:
        out = np.concatenate([out[:-FADE], out[-FADE:] * (1 - ramp) + p[:FADE] * ramp, p[FADE:]])
    return out


def split(text):
    return [p for p in re.split(r"(?<=[.،؟!:])\s+", text) if p]


def main(reel, path):
    fix = FIXES.get(reel, {})
    script, ids = json.load(open("tarboush/scripts.json"))[reel], IDS[reel].split()
    phrases = [(k, p) for k, text in enumerate(script) for p in split(text)]
    x = load(path)
    for a, b in sorted(fix.get("cut", []), reverse=True):
        x = join([x[: int(a * SR) + FADE], x[int(b * SR):]])
    talk = speech(x)
    segs = [s for s in talk if not any(a <= s[0] and s[1] <= b for a, b in fix.get("mute", []))]
    if "times" in fix:
        assert len(fix["times"]) == len(phrases)
        found = [(a, b, False) for a, b in fix["times"]]
        pace = sum(b - a for a, b, _ in found) / sum(weight(p) for _, p in phrases)
    else:
        found, pace = match(segs, [p for _, p in phrases], fix.get("pause", {}))

    quiet = max(zip([0] + [b for _, b in talk], [a for a, _ in talk] + [len(x) / SR]), key=lambda g: g[1] - g[0])
    m = min(0.08, (quiet[1] - quiet[0]) / 4)
    room = x[int((quiet[0] + m) * SR): int((quiet[1] - m) * SR)]
    room = np.concatenate([room, room[::-1]])
    for a, b in fix.get("mute", []):
        i, j = int(a * SR), min(int(b * SR), len(x))
        x = np.concatenate([join([x[: i + FADE], np.resize(room, j - i + FADE), x[j:]]) if j < len(x) else x[:i]])

    # no season card: line 2 follows the hook after a short breath
    first = next(i for i, (k, _) in enumerate(phrases) if k == 1)
    want = {first: 0.4}
    for i, h in fix.get("hold", {}).items():
        want[i] = want.get(i, min(MAX_GAP, found[i][0] - found[i - 1][1])) + h
    last = begin = max(0, found[0][0] - fix.get("lead", LEAD))
    parts, moved, late = [], [], -begin
    for i, (a, b, _) in enumerate(found):
        gap = a - found[i - 1][1] if i else 0
        new = want.get(i, min(gap, MAX_GAP)) if i else 0
        if new < gap:  # close the silence, keeping the breath before the phrase
            mid = found[i - 1][1] + new * 0.4
            parts.append(x[int(last * SR): int(mid * SR) + FADE])
            last = mid + gap - new
        elif new > gap:
            mid = a - min(0.06, gap / 2)
            parts += [x[int(last * SR): int(mid * SR) + FADE], np.resize(room, int((new - gap) * SR) + FADE)]
            last = mid
        late += new - gap
        moved.append((round(a + late, 2), round(b + late, 2)))
    stop = min(len(x), int((found[-1][1] + 0.3) * SR))
    y = join(parts + [x[int(last * SR): stop], np.resize(room, int(TAIL * SR))])
    y[-int(0.8 * SR):] *= np.linspace(1, 0, int(0.8 * SR))

    lines = []
    for k, text in enumerate(script):
        ps = [{"start": a, "end": b, "text": p} for (q, p), (a, b) in zip(phrases, moved) if q == k]
        lines.append({"id": ids[k], "start": ps[0]["start"], "end": ps[-1]["end"], "text": text, "parts": ps})
    tl = {"fps": 30, "duration": round(len(y) / SR, 2), "ident": no_card(lines[1]["start"]), "lines": lines}
    nn = f"r{int(reel):02d}"
    json.dump(tl, open(f"tarboush/{nn}.json", "w"), ensure_ascii=False, indent=1)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", f"public/tarboush/{nn}-voice.wav"], input=y.astype("<f4").tobytes(), check=True)

    print(f"{nn}: raw {len(x) / SR:.1f}s -> {tl['duration']}s, {len(segs)} stretches, {len(phrases)} phrases")
    for i, ((a, b, merged), (k, p)) in enumerate(zip(found, phrases)):
        r = (b - a) / (weight(p) * pace)
        flag = "?" if not 0.6 < r < 1.6 else "~" if merged else " "  # ~ no pause heard, time is estimated
        print(f"{i:3} {flag} raw {a:6.2f}-{b:6.2f}  final {moved[i][0]:6.2f}  x{r:.2f}  {ids[k]:<11} {p}")


if __name__ == "__main__":
    main(str(int(sys.argv[1])), sys.argv[2])
