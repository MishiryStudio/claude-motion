"""Draft timelines for season three before a recording exists. Phrases come from thinair/phrases.json;
lengths are estimated from Sherif's pace on episodes 1 and 2. The recording replaces the times later
(thinair/fit_voice.py) and the phrase order must stay the same, because scenes count lines by index.

    python3 thinair/make_timeline.py e03
"""
import json
import sys

PACE, INNER, SCENE, TAIL = 10.8, 0.3, 0.58, 2.4  # letters per second, then seconds


def no_card(a, b):
    """The season card is off since 29 Dec 2026: viewers left on it. The scenes still read ident as their first cut,
    0.7 s after its start, so it is set to cut between the hook's end (a) and the next line (b)."""
    return {"start": round((a + b) / 2 - 0.75, 2), "end": round(b, 2), "card": False}


book = json.load(open("thinair/phrases.json"))
for ep in sys.argv[1:] if __name__ == "__main__" else []:
    t, lines, prev, ident = 0.25, [], None, None
    for i, (scene, text) in enumerate(book[ep]):
        if prev and scene != prev:
            if ident is None:
                ident = no_card(t, t + SCENE)
            t += SCENE
        elif prev:
            t += INNER
        d = max(0.55, len(text) / PACE)
        lines.append({"id": f"{scene}{i}", "scene": scene, "start": round(t, 2), "end": round(t + d, 2), "text": text})
        t, prev = t + d, scene
    out = {"fps": 30, "duration": round(t + TAIL, 2), "ident": ident, "lines": lines}
    json.dump(out, open(f"thinair/{ep}.json", "w"), ensure_ascii=False, indent=1)
    print(ep, out["duration"], ident, [(i, l["start"], l["end"]) for i, l in enumerate(lines)])
