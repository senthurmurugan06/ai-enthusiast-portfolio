#!/usr/bin/env python3
"""Generate an original PDFWorld pipeline visual (1600x900).

Every element is drawn procedurally with Pillow — no third-party artwork.

Usage:
    python3 scripts/generate-pdfworld-visual.py

Output:
    public/images/projects/pdfworld.jpg
"""

from __future__ import annotations

import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1600, 900
OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public",
    "images",
    "projects",
    "pdfworld.jpg",
)

rng = np.random.default_rng(7)

CYAN = (0, 217, 255)
PURPLE = (139, 44, 255)
BLUE = (22, 119, 255)
INK = (245, 247, 255)
MUTED = (170, 181, 209)


def font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Courier New Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Courier New.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def main() -> None:
    # ------------------------------------------------------------- background
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    base = np.zeros((H, W, 3), np.float32)
    base[..., 0] = 5
    base[..., 1] = 8
    base[..., 2] = 22

    diag = xx / W * 0.6 + yy / H * 0.4
    base[..., 2] += diag * 16

    def nebula(cx, cy, radius, colour, strength):
        d = np.sqrt(((xx - cx) / radius) ** 2 + ((yy - cy) / radius) ** 2)
        glow = np.clip(1.0 - d, 0.0, 1.0) ** 2.1 * strength
        for i in range(3):
            base[..., i] += glow * colour[i]

    nebula(W * 0.12, H * 0.85, 640, (60, 20, 130), 0.7)
    nebula(W * 0.88, H * 0.15, 560, (0, 90, 140), 0.6)

    stars = np.zeros((H, W), np.float32)
    for _ in range(200):
        stars[rng.integers(0, H), rng.integers(0, W)] = rng.uniform(0.3, 1.0)
    star_arr = np.asarray(
        Image.fromarray((stars * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.9))
    ).astype(np.float32) / 255.0
    base[..., 0] += star_arr * 80
    base[..., 1] += star_arr * 110
    base[..., 2] += star_arr * 150

    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    base *= np.clip(1.08 - 0.4 * d**2, 0.42, 1.0)[..., None]

    image = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB")
    draw = ImageDraw.Draw(image, "RGBA")

    # ---------------------------------------------------------- document stack
    def sheet(x, y, w, h, accent, alpha=235):
        draw.rounded_rectangle(
            [x, y, x + w, y + h], radius=10,
            fill=(13, 20, 54, alpha), outline=(*accent, 220), width=3,
        )
        # header bar
        draw.rounded_rectangle(
            [x + 18, y + 20, x + 18 + int(w * 0.42), y + 44], radius=6, fill=(*accent, 210)
        )
        # text lines
        ly = y + 66
        widths = [0.86, 0.72, 0.9, 0.64, 0.8, 0.5]
        for i, frac in enumerate(widths):
            colour = (170, 181, 209, 150) if i % 2 else (0, 217, 255, 120)
            draw.rounded_rectangle(
                [x + 18, ly, x + 18 + int((w - 36) * frac), ly + 10],
                radius=5, fill=colour,
            )
            ly += 26

    sheet(96, 250, 300, 400, CYAN, 225)
    sheet(146, 214, 300, 400, PURPLE, 175)   # offset back sheet
    sheet(196, 178, 300, 400, BLUE, 130)

    # PDF chip on the front sheet
    draw.rounded_rectangle([126, 560, 300, 618], radius=12, fill=(190, 30, 60, 235))
    draw.text((150, 574), "PDF", font=font(30), fill=(255, 255, 255, 255))

    # ------------------------------------------------------------ pipeline
    stages = [
        ("Analyse", "document + complexity"),
        ("Select", "intelligent engine"),
        ("Convert", "LibreOffice headless"),
        ("Validate", "PDF quality checks"),
        ("Deliver", "worker-pool output"),
    ]

    node_w, node_h = 196, 116
    gap = 44
    total = len(stages) * node_w + (len(stages) - 1) * gap
    start_x = (W - total) // 2 + 150
    y0 = 700

    for i, (title, sub) in enumerate(stages):
        x = start_x + i * (node_w + gap)
        accent = CYAN if i % 2 == 0 else PURPLE
        draw.rounded_rectangle(
            [x, y0, x + node_w, y0 + node_h], radius=16,
            fill=(9, 13, 34, 225), outline=(*accent, 235), width=3,
        )
        # step number chip
        draw.ellipse([x + 14, y0 + 14, x + 44, y0 + 44], fill=(*accent, 235))
        num = str(i + 1)
        nb = draw.textbbox((0, 0), num, font=font(18))
        draw.text(
            (x + 29 - (nb[2] - nb[0]) / 2, y0 + 29 - (nb[3] - nb[1]) / 2 - nb[1]),
            num, font=font(18), fill=(5, 8, 22, 255),
        )
        tb = draw.textbbox((0, 0), title, font=font(24))
        draw.text((x + 56, y0 + 16), title, font=font(24), fill=(*INK, 255))
        # subtitle (small, wrapped manually to two lines if needed)
        words = sub.split()
        line1, line2 = words[0], " ".join(words[1:])
        draw.text((x + 16, y0 + 58), line1, font=font(17, bold=False), fill=(*MUTED, 240))
        if line2:
            draw.text((x + 16, y0 + 82), line2, font=font(17, bold=False), fill=(*MUTED, 240))

        # arrow to the next node
        if i < len(stages) - 1:
            ax0 = x + node_w + 8
            ax1 = x + node_w + gap - 8
            ay = y0 + node_h / 2
            draw.line([(ax0, ay), (ax1, ay)], fill=(*accent, 220), width=4)
            draw.polygon(
                [(ax1 + 12, ay), (ax1 - 2, ay - 9), (ax1 - 2, ay + 9)],
                fill=(*accent, 255),
            )

    # ------------------------------------------------------------------ HUD
    draw.text((96, 74), "PDFWORLD", font=font(54), fill=(*INK, 255))
    draw.text(
        (96, 142),
        "browser-based PDF processing platform",
        font=font(26, bold=False), fill=(*MUTED, 240),
    )
    draw.line([(96, 190), (520, 190)], fill=(*CYAN, 130), width=2)

    # Reported benchmark chips (project-reported figures)
    chips = [("34 / 34", "test documents passed"), ("~5.1 s", "avg conversion time")]
    cx = W - 560
    for label, note in chips:
        draw.rounded_rectangle(
            [cx, 74, cx + 250, 178], radius=16,
            fill=(9, 13, 34, 210), outline=(*PURPLE, 170), width=2,
        )
        draw.text((cx + 22, 92), label, font=font(34), fill=(*CYAN, 255))
        draw.text((cx + 22, 138), note, font=font(17, bold=False), fill=(*MUTED, 235))
        cx += 274

    draw.text(
        (W - 560, 196),
        "project-reported figures · not independently audited",
        font=font(15, bold=False), fill=(170, 181, 209, 170),
    )

    # Corner brackets
    for (x0, y0b, dx, dy) in [
        (36, 36, 1, 1), (W - 37, 36, -1, 1),
        (36, H - 37, 1, -1), (W - 37, H - 37, -1, -1),
    ]:
        draw.line([(x0, y0b), (x0 + dx * 50, y0b)], fill=(*CYAN, 210), width=4)
        draw.line([(x0, y0b), (x0, y0b + dy * 50)], fill=(*CYAN, 210), width=4)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    image.save(OUT, format="JPEG", quality=88, optimize=True, progressive=True)
    print(f"wrote {OUT} ({os.path.getsize(OUT) / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
