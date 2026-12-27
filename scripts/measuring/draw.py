"""Draws the pictures on measuring a cabinet, each for dark pages and as `<name>-light.svg` for light ones.

    python3 scripts/measuring/draw.py

`setup` shows the cables of a measurement. `impedance` is calculated from the data of a usual 18 inch driver in the
bass reflex box of docs/enclosures in SdWa5/3d, once with its port and once without.
"""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "docs/assets/measuring"
FONT = "Arial, Liberation Sans, sans-serif"
COLOURS = {
    "": {"ground": "#08080c", "ink": "#e8e8f0", "fill": "#1e1e28", "grid": "#3a3a46"},
    "-light": {"ground": "#f5f5f8", "ink": "#101018", "fill": "#e2e2ea", "grid": "#c4c4d0"},
}
ORANGE, BLUE, GREEN = "#f47230", "#257de0", "#00b894"

DRIVER = {"re": 5.3, "le": 0.0012, "fs": 34, "qms": 6, "qes": 0.35, "vas": 220}
BOX = {"litres": 157, "tuned": 38.1, "losses": 7}


def impedance(hz, port):
    """The impedance in ohms of the driver in its box, from the equivalent circuit of Thiele and Small."""
    w, ws = 2 * math.pi * hz, 2 * math.pi * DRIVER["fs"]
    re, qes = DRIVER["re"], DRIVER["qes"]
    compliance = re / (ws * qes)
    air = compliance * BOX["litres"] / DRIVER["vas"]
    box = 1j * w * air
    if port:
        wb = 2 * math.pi * BOX["tuned"]
        box += 1 / (1j * w / (wb ** 2 * air)) + wb * air / BOX["losses"]
    moving = qes / (re * DRIVER["qms"]) + 1 / (1j * w * compliance) + 1j * w * qes / (ws * re) + 1 / box

    return abs(re + 1j * w * DRIVER["le"] + 1 / moving)


def text(x, y, words, anchor="middle", size=18):
    return f'<text x="{x:g}" y="{y:g}" text-anchor="{anchor}" font-size="{size}">{words}</text>'


def curve(colours):
    width, height, left, right, top, low = 520, 310, 46, 500, 24, 276
    first, last, most = 10, 200, 100

    def place(hz, ohms):
        across = math.log(hz / first) / math.log(last / first)

        return f"{left + (right - left) * across:.1f} {low - (low - top) * ohms / most:.1f}"

    steps = [first * (last / first) ** (step / 400) for step in range(401)]
    parts = []
    for ohms in range(0, most + 1, 25):
        y = low - (low - top) * ohms / most
        parts.append(f'<path d="M{left} {y:g}H{right}" stroke="{colours["ink" if ohms == 0 else "grid"]}"/>')
        parts.append(text(left - 8, y + 5, ohms, "end", 16))
    for hz in (10, 20, 50, 100, 200):
        x = place(hz, 0).split()[0]
        parts.append(f'<path d="M{x} {low}v6" stroke="{colours["ink"]}"/>')
        parts.append(text(float(x), low + 24, hz, size=16))
    parts.append(text(float(place(142, 0).split()[0]), low + 24, "Hz", size=16))
    parts.append(text(left + 6, top - 6, "Ω", "start", 16))
    for port, colour in ((False, BLUE), (True, ORANGE)):
        way = "L".join(place(hz, impedance(hz, port)) for hz in steps)
        parts.append(f'<path d="M{way}" fill="none" stroke="{colour}" stroke-width="2.5" stroke-linejoin="round"/>')

    lowest = min((hz for hz in steps if 25 < hz < 55), key=lambda hz: impedance(hz, True))
    x, y = map(float, place(lowest, impedance(lowest, True)).split())
    parts.append(f'<circle cx="{x}" cy="{y}" r="5" fill="{ORANGE}"/>')

    return width, height, parts, x, y


def setup(colours):
    ink, fill = colours["ink"], colours["fill"]

    def box(x, y, width, height):
        return f'<rect x="{x}" y="{y}" width="{width}" height="{height}" rx="6" fill="{fill}" stroke="{ink}"/>'

    def cable(way, colour):
        return (f'<path d="{way}" fill="none" stroke="{colour}" stroke-width="4" stroke-linejoin="round" '
                f'marker-end="url(#tip-{colour[1:]})"/>')

    tips = "".join(
        f'<marker id="tip-{colour[1:]}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" '
        f'orient="auto"><path d="M0 0L10 5L0 10Z" fill="{colour}"/></marker>' for colour in (ORANGE, BLUE, GREEN)
    )

    return 640, 430, [
        f"<defs>{tips}</defs>",
        # Computer
        box(20, 44, 130, 82),
        f'<path d="M34 104c14-2 18-34 32-34s14 12 28 10 22 22 42 24" fill="none" stroke="{ORANGE}" stroke-width="3"/>',
        f'<path d="M8 136h154" stroke="{ink}" stroke-width="5" stroke-linecap="round"/>',
        text(85, 32, "Computer"),
        f'<path d="M150 88h60" stroke="{ink}" stroke-width="3"/>',
        text(180, 80, "USB", size=16),
        # Audio interface
        box(210, 44, 210, 92),
        text(315, 32, "Audio interface"),
        text(410, 74, "Out 1", "end"),
        text(410, 124, "Out 2", "end"),
        text(222, 124, "In 1", "start"),
        text(300, 124, "In 2"),
        # Amplifier and cabinet
        box(500, 44, 124, 48),
        text(562, 32, "Amplifier"),
        box(500, 210, 124, 170),
        f'<path d="M500 238l30 32v50l-30 32z" fill="{colours["ground"]}" stroke="{ink}" stroke-width="2"/>',
        f'<rect x="530" y="272" width="26" height="46" fill="{ink}"/>',
        text(562, 408, "Cabinet"),
        cable("M420 68H494", ORANGE),
        cable("M562 92V204", ORANGE),
        text(552, 156, "Test signal", "end"),
        # Loopback
        cable("M392 136V182H300V142", BLUE),
        text(346, 206, "Reference"),
        # Microphone
        f'<rect x="262" y="289" width="70" height="12" rx="4" fill="{ink}"/>',
        f'<path d="M296 301V380M270 380h52" stroke="{ink}" stroke-width="3"/>',
        cable("M262 295H236V142", GREEN),
        text(296, 408, "Microphone"),
        f'<path d="M340 295H492" stroke="{ink}" stroke-width="2" stroke-dasharray="5 5"/>',
        text(416, 284, "1 m"),
    ]


def svg(width, height, title, colours, parts):
    return "\n".join([
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" '
        f'font-family="{FONT}" font-size="18" fill="{colours["ink"]}">',
        f"<title>{title}</title>",
        f'<rect width="{width}" height="{height}" fill="{colours["ground"]}"/>',
        *parts,
        "</svg>",
        "",
    ])


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for suffix, colours in COLOURS.items():
        width, height, parts, x, y = curve(colours)
        parts += [
            text(314, 50, "Port closed: one peak", "start", 16),
            text(336, 136, "Port open: two peaks", "start", 16),
            text(x + 6, y - 30, "Tuning", "end", 16),
        ]
        (OUT / f"impedance{suffix}.svg").write_text(
            svg(width, height, "Impedance of a bass reflex box, calculated", colours, parts), encoding="utf-8")
        width, height, parts = setup(colours)
        (OUT / f"setup{suffix}.svg").write_text(
            svg(width, height, "Cables of a measurement", colours, parts), encoding="utf-8")


if __name__ == "__main__":
    main()
