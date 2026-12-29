"""Puts Sherif's recording under a season-three draft: matches its pauses to thinair/phrases.json,
tightens the pauses, and writes the real times over the estimated ones in
thinair/eNN.json plus the edited voice. Picture, captions, effects and music follow the timeline.

    python3 thinair/fit_voice.py e03 <recording>
    bash thinair/draft.sh e03 ThinAirE03 && MUSIC=1 bash thinair/mix.sh e03

Check the printed table: ? is a phrase far from the usual pace (a retake or a changed line), ~ had no
pause before it, so its time is estimated. Correct in FIXES, as described in tarboush/build_voice.py. Tried on the
episode 2 recording against its hand-checked times: 22 of 26 phrases exact, the worst 0.8 s off.
"""
import importlib.util
import json
import os
import subprocess
import sys

import numpy as np

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tarboush"))
from build_voice import FADE, LEAD, SR, TAIL, join, load, match, speech, weight  # noqa: E402

spec = importlib.util.spec_from_file_location("thinair_timeline", os.path.join(os.path.dirname(os.path.abspath(__file__)), "make_timeline.py"))
timeline = importlib.util.module_from_spec(spec)
spec.loader.exec_module(timeline)
no_card = timeline.no_card

MAX_GAP = 0.7
SCENE_GAP = 0.45  # pages turn, curtains fall: a change of scene needs at least this much air
FIXES = {}


def fit(ep, path, book, fix=None, write=True):
    fix = fix or {}
    x = load(path)
    for a, b in sorted(fix.get("cut", []), reverse=True):
        x = join([x[: int(a * SR) + FADE], x[int(b * SR):]])
    talk = speech(x)
    segs = [s for s in talk if not any(a <= s[0] and s[1] <= b for a, b in fix.get("mute", []))]
    found, pace = match(segs, [p for _, p in book], fix.get("pause", {}))
    quiet = max(zip([0] + [b for _, b in talk], [a for a, _ in talk] + [len(x) / SR]), key=lambda g: g[1] - g[0])
    m = min(0.08, (quiet[1] - quiet[0]) / 4)
    room = x[int((quiet[0] + m) * SR): int((quiet[1] - m) * SR)]
    room = np.concatenate([room, room[::-1]])
    for a, b in fix.get("mute", []):
        i, j = int(a * SR), min(int(b * SR), len(x))
        x = np.concatenate([join([x[: i + FADE], np.resize(room, j - i + FADE), x[j:]]) if j < len(x) else x[:i]])

    first = next(i for i, (s, _) in enumerate(book) if s != book[0][0])
    last = max(0, found[0][0] - LEAD)
    parts, moved, late = [], [], -last
    for i, (a, b, merged) in enumerate(found):
        gap = a - found[i - 1][1] if i else 0
        new = min(gap, MAX_GAP)
        if i == first:
            new = SCENE_GAP + 0.05
        elif i and book[i][0] != book[i - 1][0] and not merged:
            new = max(new, SCENE_GAP)
        new += fix.get("hold", {}).get(i, 0)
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
    lines = [{"id": f"{s}{i}", "scene": s, "start": a, "end": b, "text": p} for i, ((s, p), (a, b)) in enumerate(zip(book, moved))]
    tl = {"fps": 30, "duration": round(len(y) / SR, 2), "ident": no_card(lines[first - 1]["end"], lines[first]["start"]), "lines": lines}
    if write:
        json.dump(tl, open(f"thinair/{ep}.json", "w"), ensure_ascii=False, indent=1)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s24le", f"public/thinair/{ep}-voice.wav"], input=y.astype("<f4").tobytes(), check=True)
    print(f"{ep}: raw {len(x) / SR:.1f}s -> {tl['duration']}s, {len(segs)} stretches, {len(book)} phrases")
    for i, ((a, b, merged), (s, p)) in enumerate(zip(found, book)):
        r = (b - a) / (weight(p) * pace)
        print(f"{i:3} {'?' if not 0.6 < r < 1.6 else '~' if merged else ' '} raw {a:6.2f}-{b:6.2f}  final {moved[i][0]:6.2f}-{moved[i][1]:6.2f}  x{r:.2f}  {s:<9} {p}")
    return found, tl, y


if __name__ == "__main__":
    ep = sys.argv[1]
    fit(ep, sys.argv[2], json.load(open("thinair/phrases.json"))[ep], FIXES.get(ep))
