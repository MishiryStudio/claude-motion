"""Timing inside a spoken line, the same rule as lineAt() in src/tarboush/kit.tsx."""


def weight(text):
    return sum(len(w) + 2 for w in text.split(" "))


def line_at(line, k):
    """Time at fraction k of the line's text, following the recorded phrases when there are any."""
    if "parts" not in line or not 0 < k < 1:
        return line["start"] + (line["end"] - line["start"]) * k
    left = k * weight(line["text"])
    for p in line["parts"]:
        w = weight(p["text"])
        if left <= w:
            return p["start"] + (p["end"] - p["start"]) * left / w
        left -= w
    return line["end"]
