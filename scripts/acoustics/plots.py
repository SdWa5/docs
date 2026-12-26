"""Matplotlib graphs for acoustics.md; called by split.py.

Requires matplotlib and scipy. All four graphs use logarithmic frequency axes.
Reflection/absorption use linear percentages. Transmission comes twice, with the same
curves on a linear and on a logarithmic percentage axis.
Each figure contains one plot. Curves use unrounded, uncapped energy inputs; rounding is confined to tables.
All curves are solid and have no point markers. Reflection/absorption use PCHIP in log-frequency;
transmission uses modified Akima interpolation in log-frequency and log-energy to avoid flat runs.
Additional source transmission frequencies feed the curves independently of the ten table bands and axis labels.
A number beside each curve's endpoint leads to its name below the plot, which leaves a picture narrow enough for a
phone. Numbers and names have the order of the endpoints; ties use the pink noise average, largest first.
"""
from pathlib import Path
import textwrap

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.lines import Line2D
from matplotlib.ticker import FixedLocator, FixedFormatter, MaxNLocator, NullLocator
import numpy as np
from scipy.interpolate import Akima1DInterpolator, PchipInterpolator

from data import EXTRA_R
from split import FREQS, LABELS


COLORS = (
    "#1f77b4", "#e67300", "#238b45", "#d62728", "#8060ac",
    "#8c564b", "#c63d98", "#687680", "#827b0c", "#129bb2",
    "#003f5c", "#7a5195", "#ef5675", "#b67b00", "#006d2c",
    "#8c510a", "#636363", "#007f87", "#111827", "#be123c",
)
PLOT_SPECS = (
    ("reflected", "reflected", "Reflected sound", "linear"),
    ("absorbed", "absorbed", "Absorbed sound", "linear"),
    ("transmitted-linear", "transmitted", "Transmitted sound", "linear"),
    ("transmitted-log", "transmitted", "Transmitted sound, logarithmic", "log"),
)
OUTPUT_DPI = 200
# In inches: the picture, the plot in it, and one line of the names.
WIDTH, PLOT_HEIGHT, LINE = 4.6, 3.3, .172
INK, MUTED, NOTICE = "#172033", "#475569", "#9a3412"


def series(row, kind):
    """Return unrounded energy percentages, independently of table display conventions."""
    alpha = np.asarray(row["alpha"], dtype=float)
    tau = 10.0 ** (-np.asarray(row["R"], dtype=float) / 10)
    if kind == "reflected":
        y = 100 * (1 - alpha)
    elif kind == "absorbed":
        y = 100 * (alpha - tau)
    else:
        y = 100 * tau
    assert len(y) == len(FREQS) and np.all(np.isfinite(y)) and np.all((y >= 0) & (y <= 100))
    return y


def curve_samples(row, kind):
    """Return the table anchors plus any additional source frequencies relevant to this energy share.

    Extra R measurements change transmission and true absorption, but supply no new reflection evidence.
    At those frequencies alpha still follows the existing ten-band interpolation. All inputs remain
    unrounded and uncapped so table formatting cannot introduce artificial plateaus in the curves.
    """
    values = series(row, kind)
    samples = dict(zip(FREQS, values))
    if kind != "reflected" and row["construction"] in EXTRA_R:
        extra, _estimated = EXTRA_R[row["construction"]]
        alpha = PchipInterpolator(np.log10(FREQS), row["alpha"], extrapolate=False)
        for f, r_db in extra.items():
            assert f not in samples and FREQS[0] < f < FREQS[-1]
            if kind == "transmitted":
                samples[f] = 100 * 10.0 ** (-r_db / 10)
            else:
                samples[f] = 100 * (float(alpha(np.log10(f))) - 10.0 ** (-r_db / 10))
    frequencies = np.array(sorted(samples), dtype=float)
    percentages = np.array([samples[f] for f in frequencies])
    assert np.all(np.isfinite(percentages)) and np.all((percentages >= 0) & (percentages <= 100))
    return frequencies, percentages


def style_axes(ax, ylabel):
    ax.set_xscale("log")
    ax.set_xlim(27, 19000)
    ax.xaxis.set_major_locator(FixedLocator(FREQS))
    ax.xaxis.set_major_formatter(FixedFormatter([label.replace(" Hz", "").replace(" kHz", "k") for label in LABELS]))
    ax.xaxis.set_minor_locator(NullLocator())
    ax.tick_params(axis="both", labelsize=8.5, length=3, colors=MUTED)
    ax.set_xlabel("Frequency in Hz", fontsize=9.5, color=INK)
    ax.set_ylabel(ylabel, fontsize=9.5, color=INK)
    ax.grid(color="#d7dee7", linewidth=.7)
    ax.set_axisbelow(True)
    for spine in ax.spines.values():
        spine.set_color("#b6c0cd")
    ax.set_ylim(-2, 102)
    ax.set_yticks(np.arange(0, 101, 20))


def draw_curve(ax, row, kind, index):
    frequencies, y = curve_samples(row, kind)
    color = COLORS[index]
    x_smooth = np.unique(np.concatenate((np.geomspace(FREQS[0], FREQS[-1], 1001), frequencies)))
    if kind == "transmitted":
        # Interpolate orders of magnitude in log-percent as well as log-frequency.
        # Equal readings constrain the endpoints, not the entire interval between them. PCHIP would
        # flatten each such interval; modified Akima retains every input without those stair steps.
        interpolator = Akima1DInterpolator(np.log10(frequencies), np.log10(y), method="makima", extrapolate=False)
        y_smooth = 10.0 ** interpolator(np.log10(x_smooth))
    else:
        interpolator = PchipInterpolator(np.log10(frequencies), y, extrapolate=False)
        y_smooth = interpolator(np.log10(x_smooth))
    assert np.all(np.isfinite(y_smooth)) and np.all(y_smooth >= -1e-10) and np.all(y_smooth <= 100 + 1e-10)
    # Both interpolators must pass through the unrounded source and model samples.
    np.testing.assert_allclose(y_smooth[np.searchsorted(x_smooth, frequencies)], y, rtol=1e-12, atol=1e-12)
    line, = ax.plot(x_smooth, y_smooth, color=color, linestyle="-",
                    linewidth=2.2 if index == 19 else 1.5, alpha=.94,
                    zorder=4 if index == 19 else 3)
    line.set_gid(f"material-{index + 1:02d}")
    return frequencies, y


def energy_average(frequencies, percentages):
    """Mean plotted energy percentage for equal incident energy per octave (a pink-noise reference).

    Integrate energy, including on the logarithmic-energy plot; averaging log percentages would instead
    produce a geometric mean. The result summarizes the displayed curve over its sampled frequency range.
    """
    log_frequency = np.log(frequencies)
    return float(np.trapezoid(percentages, log_frequency) / (log_frequency[-1] - log_frequency[0]))


def label_order(endpoints, averages, tolerance):
    """Return indices from top to bottom, sorting visually equal endpoints by descending energy average.

    A group spans at most tolerance in axes height, so roundoff at a shared endpoint cannot decide its order.
    Original material order breaks ties between identical averages.
    """
    remaining = sorted(range(len(endpoints)), key=lambda i: (-endpoints[i], i))
    ordered = []
    while remaining:
        top = endpoints[remaining[0]]
        group = []
        while remaining and top - endpoints[remaining[0]] <= tolerance:
            group.append(remaining.pop(0))
        ordered.extend(sorted(group, key=lambda i: (-averages[i], i)))
    return ordered


def curve_groups(displayed, kind):
    """Merge only identical full input curves, never merely equal endpoints or averages."""
    groups, samples = [], []
    for index, row in displayed:
        x, y = curve_samples(row, kind)
        for group, (previous_x, previous_y) in zip(groups, samples):
            if np.array_equal(x, previous_x) and np.array_equal(y, previous_y):
                group.append((index, row))
                break
        else:
            groups.append([(index, row)])
            samples.append((x, y))
    return groups


def group_name(members):
    """Return the lines that name every represented material, condensing the shared concrete backing."""
    numbers = [index + 1 for index, _row in members]
    ranges = []
    first = last = numbers[0]
    for number in numbers[1:]:
        if number == last + 1:
            last = number
            continue
        ranges.append((first, last))
        first = last = number
    ranges.append((first, last))
    prefix = "/".join(f"{first:02d}–{last:02d}" if last - first >= 2 else
                      "/".join(f"{number:02d}" for number in range(first, last + 1))
                      for first, last in ranges)
    names = [row["name"].replace("\\*", "").replace("*", "") for _index, row in members]
    name = "; ".join(names)
    if len(members) > 1 and all(row["construction"] in ("concrete150", "on_concrete150") for _index, row in members):
        families = dict.fromkeys(row["material"].split(" (")[0] for _index, row in members)
        name = f"Concrete + finishes ({len(members)} materials): {'; '.join(families)}"
    elif len(members) > 1 and all(row["construction"] == "brick18" for _index, row in members):
        finishes = "/".join(row["material"].removeprefix("Brick wall (").removesuffix(")") for _index, row in members)
        name = f"Brick wall ({members[0][1]['thickness']}, {finishes})"
    return textwrap.wrap(f"{prefix}  {name}", width=48, subsequent_indent="      ")


def number_curves(ax, groups, averages):
    """Put the number of each curve beside its end, with a coloured leader, and return the order from the top.

    Merged curves have the number of their first material.
    """
    to_axes = ax.transData - ax.transAxes
    endpoints = [to_axes.transform(line.get_xydata()[-1]) for line in ax.lines]
    # Treat endpoints within one pixel of the exported PNG as the same visible height.
    ordered = label_order([point[1] for point in endpoints], averages, ax.figure.dpi / (OUTPUT_DPI * ax.bbox.height))
    gap, margin = .0465, .02
    positions = []
    for i in reversed(ordered):
        positions.append(max(endpoints[i][1], positions[-1] + gap if positions else margin))
    positions[-1] = min(positions[-1], 1 - margin)
    for position in range(len(positions) - 2, -1, -1):
        positions[position] = min(positions[position], positions[position + 1] - gap)
    assert positions[0] >= margin - 1e-12
    for i, position in zip(reversed(ordered), positions):
        start_x, start_y = endpoints[i]
        index = groups[i][0][0]
        ax.figure.add_artist(Line2D([start_x, 1.012, 1.05], [start_y, start_y, position], transform=ax.transAxes,
                                    clip_on=False, color=COLORS[index], alpha=.7, linewidth=.9,
                                    gid=f"material-leader-{index + 1:02d}"))
        ax.text(1.06, position, f"{index + 1:02d}", transform=ax.transAxes, va="center", fontsize=8, color=INK,
                gid=f"material-number-{index + 1:02d}")
    return ordered


def list_names(fig, groups, names, averages, top):
    """Write the names below the plot from `top` inches on, each with the colour of its curve and its average."""
    y = 1 - top / fig.get_figheight()
    line = LINE / fig.get_figheight()
    fig.text(.04, y, "In the order at 16 kHz", fontsize=8, color=MUTED, va="top")
    fig.text(.96, y, "Pink noise average", fontsize=8, color=MUTED, va="top", ha="right")
    y -= 1.2 * line
    for members, name, average in zip(groups, names, averages, strict=True):
        index = members[0][0]
        fig.add_artist(Line2D([.04, .1], [y - .4 * line] * 2, color=COLORS[index], linewidth=2.2,
                              gid=f"material-key-{index + 1:02d}"))
        fig.text(.96, y, f"≈{average:.2g}%", fontsize=9, color=INK, va="top", ha="right",
                 gid=f"material-average-{index + 1:02d}")
        for text in name:
            fig.text(.12, y, text, fontsize=9, color=INK, va="top", gid=f"material-name-{index + 1:02d}")
            y -= line


def write_plots(rows, output_dir):
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    assert len(rows) == len(COLORS) == 20
    plt.rcParams["font.family"] = "DejaVu Sans"
    outputs = []
    for name, kind, title, yscale in PLOT_SPECS:
        displayed = [(i, row) for i, row in enumerate(rows)
                     if kind != "transmitted" or row["construction"] != "open"]
        groups = curve_groups(displayed, kind)
        names = [group_name(members) for members in groups]
        # From the top, in inches: the title, the notice of a shortened axis, the plot with its axis, the names.
        plot_top = .72 if kind == "transmitted" else .5
        names_top = plot_top + PLOT_HEIGHT + .5
        height = names_top + (sum(map(len, names)) + 1.6) * LINE
        fig = plt.figure(figsize=(WIDTH, height), facecolor="white")
        fig.text(.04, 1 - .12 / height, title, fontsize=14, fontweight="bold", color=INK, va="top")
        left = .22 if yscale == "log" else .15
        ax = fig.add_axes((left, 1 - (plot_top + PLOT_HEIGHT) / height, .905 - left, PLOT_HEIGHT / height))
        style_axes(ax, f"{kind.capitalize()} energy (%)")
        if kind == "transmitted":
            peak = max(float(np.max(curve_samples(row, kind)[1])) for _, row in displayed)
            smallest = min(float(np.min(curve_samples(row, kind)[1])) for _, row in displayed)
            # Leave a small margin and use readable tick spacing; graph tests check the full curves fit.
            ticks = MaxNLocator(nbins=6, steps=[1, 2, 2.5, 5, 10]).tick_values(0, peak * 1.05)
            minimum, maximum = 0, float(ticks[-1])
            if yscale == "log":
                minimum = float(10 ** np.floor(np.log10(smallest)))
                ticks = [*(tick for tick in 10.0 ** np.arange(np.log10(minimum), 3) if tick < maximum), maximum]
                ax.set_yscale("log")
                ax.yaxis.set_minor_locator(NullLocator())
            ax.set_ylim(minimum, maximum)
            ax.set_yticks(ticks, [f"{tick:.7f}".rstrip("0").rstrip(".") for tick in ticks])
            fig.text(.04, 1 - .42 / height, f"Axis ends at {maximum:g}%. The open window (100%) is left out.",
                     fontsize=8.5, color=NOTICE, va="top")
            ax.yaxis.label.set_color(NOTICE)
            ax.tick_params(axis="y", colors=NOTICE)
            ax.spines["left"].set(color=NOTICE, linewidth=1.4)
        for members in groups:
            i, row = members[0]
            frequencies, y = draw_curve(ax, row, kind, i)
            plotted_x = ax.lines[-1].get_xdata()
            np.testing.assert_allclose(ax.lines[-1].get_ydata()[np.searchsorted(plotted_x, frequencies)], y,
                                       rtol=1e-12, atol=1e-12)
            assert ax.lines[-1].get_linestyle() == "-"
        assert len(fig.axes) == 1 and len(ax.lines) == len(groups) and ax.get_xscale() == "log"
        assert ax.get_yscale() == yscale

        averages = [energy_average(line.get_xdata(), line.get_ydata()) for line in ax.lines]
        ordered = number_curves(ax, groups, averages)
        list_names(fig, *([entries[i] for i in ordered] for entries in (groups, names, averages)), names_top)
        fig.canvas.draw()
        # Validate that every text fits, and that neither the numbers nor the names overlap.
        renderer = fig.canvas.get_renderer()
        for text in [*ax.texts, *ax.get_xticklabels(), *ax.get_yticklabels(),
                     ax.xaxis.label, ax.yaxis.label, *fig.texts]:
            box = text.get_window_extent(renderer)
            assert box.x0 >= 0 and box.x1 <= fig.bbox.width, text.get_text()
            assert box.y0 >= 0 and box.y1 <= fig.bbox.height, text.get_text()
        boxes = [text.get_window_extent(renderer) for text in [*ax.texts, *fig.texts]]
        assert not any(a.overlaps(b) for i, a in enumerate(boxes) for b in boxes[:i])
        path = output_dir / f"{name}.png"
        fig.savefig(path, dpi=OUTPUT_DPI, metadata={
            "Title": title,
            "Description": f"{len(displayed)} materials in {len(groups)} distinct curves; labelled frequencies: "
                           + ", ".join(LABELS) + "; numbered curves, their names and pink noise averages below; "
                           "endpoint ties ordered by energy average; no point markers; source: acoustics.md.",
        })
        outputs.append(path)
        plt.close(fig)
    return outputs
