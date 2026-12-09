#!/usr/bin/env python3
"""Generate the Open Graph social-share card (1200x630) procedurally.

Original artwork — no third-party assets. Matches the site palette:
void #050816, neon #8B2CFF, electric #1677FF, cyan #00D9FF.

Usage:
    python3 scripts/generate-og-cover.py

Output:
    public/images/og-cover.png
"""

from __future__ import annotations

import math
import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public",
    "images",
    "og-cover.png",
)

rng = np.random.default_rng(42)

FONT_CANDIDATES = [
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "/System/Library/Fonts/Helvetica.ttc",
]


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def main() -> None:
    # ---------------------------------------------------------------- background
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

    base = np.zeros((H, W, 3), np.float32)
    base[..., 0] = 5
    base[..., 1] = 8
    base[..., 2] = 22

    # Diagonal void -> deep indigo wash
    diag = (xx / W * 0.65 + yy / H * 0.35)
    base[..., 2] += diag * 18

    # Neon nebulae (top-left purple, bottom-right cyan)
    def nebula(cx: float, cy: float, radius: float, colour, strength: float) -> None:
        d = np.sqrt(((xx - cx) / radius) ** 2 + ((yy - cy) / radius) ** 2)
        glow = np.clip(1.0 - d, 0.0, 1.0) ** 2.2 * strength
        for i in range(3):
            base[..., i] += glow * colour[i]

    nebula(W * 0.18, H * 0.12, 620, (70, 24, 150), 0.75)   # purple
    nebula(W * 0.92, H * 0.9, 560, (0, 96, 150), 0.6)      # cyan-blue
    nebula(W * 0.75, H * 0.15, 420, (10, 50, 140), 0.45)   # electric blue

    # Perspective grid, bottom third (echoes the 3D platform floor)
    grid = np.zeros((H, W), np.float32)
    horizon = H * 0.62
    mask = yy > horizon
    depth = np.clip((yy - horizon) / (H - horizon), 0.0, 1.0)

    # Horizontal lines compress toward the horizon
    for i in range(1, 14):
        t = (i / 14) ** 2.1
        y_line = horizon + t * (H - horizon)
        grid += np.exp(-((yy - y_line) ** 2) / (2 * 1.4**2)) * (0.35 + 0.65 * t)

    # Vertical lines converging on a vanishing point
    vpx = W * 0.5
    for i in range(-16, 17):
        x_at_bottom = vpx + i * (W / 14)
        x_line = vpx + (x_at_bottom - vpx) * depth
        grid += np.exp(-((xx - x_line) ** 2) / (2 * 1.3**2)) * 0.5

    grid *= mask * np.clip(depth * 1.6, 0, 1)
    grid = np.clip(grid, 0, 1)

    base[..., 0] += grid * 10
    base[..., 1] += grid * 46
    base[..., 2] += grid * 92

    # Starfield
    stars = np.zeros((H, W), np.float32)
    for _ in range(240):
        sx, sy = rng.integers(0, W), rng.integers(0, H)
        stars[sy, sx] = rng.uniform(0.35, 1.0)
    stars_img = Image.fromarray((stars * 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(0.9)
    )
    star_arr = np.asarray(stars_img).astype(np.float32) / 255.0
    base[..., 0] += star_arr * 90
    base[..., 1] += star_arr * 120
    base[..., 2] += star_arr * 160

    # Vignette
    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    base *= np.clip(1.08 - 0.42 * d**2, 0.4, 1.0)[..., None]

    image = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB")
    draw = ImageDraw.Draw(image, "RGBA")

    # ------------------------------------------------------------------- frame
    draw.rectangle([26, 26, W - 27, H - 27], outline=(0, 217, 255, 60), width=2)
    for (x0, y0, dx, dy) in [
        (26, 26, 1, 1),
        (W - 27, 26, -1, 1),
        (26, H - 27, 1, -1),
        (W - 27, H - 27, -1, -1),
    ]:
        draw.line([(x0, y0), (x0 + dx * 54, y0)], fill=(0, 217, 255, 220), width=4)
        draw.line([(x0, y0), (x0, y0 + dy * 54)], fill=(0, 217, 255, 220), width=4)

    # ----------------------------------------------------------------- badge
    badge_font = font(20)
    badge_text = "CSE  ·  AI & MACHINE LEARNING  ·  DEVELOPER"
    tb = draw.textbbox((0, 0), badge_text, font=badge_font)
    bw, bh = tb[2] - tb[0], tb[3] - tb[1]
    bx, by = 72, 78
    draw.rounded_rectangle(
        [bx - 22, by - 16, bx + bw + 22, by + bh + 18],
        radius=(bh + 34) // 2,
        fill=(9, 13, 34, 190),
        outline=(139, 44, 255, 150),
        width=2,
    )
    draw.ellipse([bx - 6, by + bh // 2 - 4, bx + 2, by + bh // 2 + 4], fill=(0, 217, 255, 255))
    draw.text((bx + 14, by), badge_text, font=badge_font, fill=(0, 217, 255, 245))

    # ---------------------------------------------------------------- headline
    hello_font = font(34)
    draw.text((74, 150), "Hello, I'm", font=hello_font, fill=(170, 181, 209, 255))

    title_font = font(126)
    title = "AI Enthusiast"
    # Gradient fill: cyan -> electric blue -> neon purple, left to right
    tb = draw.textbbox((0, 0), title, font=title_font)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    tx, ty = 68, 196

    gradient = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(gradient)
    stops = [(0.0, (0, 217, 255)), (0.5, (22, 119, 255)), (1.0, (139, 44, 255))]
    for x in range(tw):
        t = x / max(tw - 1, 1)
        for i in range(len(stops) - 1):
            t0, c0 = stops[i]
            t1, c1 = stops[i + 1]
            if t0 <= t <= t1:
                local = (t - t0) / (t1 - t0)
                colour = tuple(
                    int(c0[k] + (c1[k] - c0[k]) * local) for k in range(3)
                )
                break
        gdraw.line([(x, 0), (x, th)], fill=(*colour, 255))

    # Text-shaped mask so the gradient only paints the glyphs
    mask = Image.new("L", (tw, th), 0)
    ImageDraw.Draw(mask).text((-tb[0], -tb[1]), title, font=title_font, fill=255)

    # Soft glow behind the headline, then the crisp gradient text on top
    glow_src = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(glow_src).text((tx, ty), title, font=title_font, fill=(139, 44, 255, 170))
    glow = glow_src.filter(ImageFilter.GaussianBlur(20))
    image = Image.alpha_composite(image.convert("RGBA"), glow)
    image.paste(gradient, (tx + tb[0], ty + tb[1]), mask)
    draw = ImageDraw.Draw(image, "RGBA")

    # ---------------------------------------------------------------- tagline
    tag_font = font(40)
    tagline = '"Turning Ideas into Intelligent Solutions"'
    draw.text((74, 372), tagline, font=tag_font, fill=(245, 247, 255, 240))

    # Divider
    draw.line([(74, 452), (560, 452)], fill=(0, 217, 255, 120), width=2)
    draw.line([(576, 452), (700, 452)], fill=(139, 44, 255, 140), width=2)

    # Footer line
    foot_font = font(24)
    draw.text(
        (74, 486),
        "Brain Tumor Segmentation  ·  Deep Learning Research  ·  Full-stack Development",
        font=foot_font,
        fill=(170, 181, 209, 235),
    )

    # --------------------------------------------------- holographic brain hint
    cx, cy = 960, 330
    for r, alpha, width in [(150, 70, 2), (118, 110, 2), (86, 150, 2)]:
        draw.ellipse(
            [cx - r, cy - int(r * 0.82), cx + r, cy + int(r * 0.82)],
            outline=(0, 217, 255, alpha),
            width=width,
        )
    for i in range(24):
        a = i * math.pi / 12
        rx, ry = 150, 123
        x1, y1 = cx + math.cos(a) * rx, cy + math.sin(a) * ry
        x2, y2 = cx + math.cos(a + math.pi) * rx, cy + math.sin(a + math.pi) * ry
        draw.line([(x1, y1), (x2, y2)], fill=(139, 44, 255, 45), width=1)
    # Orbital ring
    draw.ellipse(
        [cx - 210, cy - 52, cx + 210, cy + 52], outline=(139, 44, 255, 170), width=3
    )
    draw.ellipse([cx + 176, cy - 44, cx + 196, cy - 24], fill=(0, 217, 255, 255))

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    image.convert("RGB").save(OUT, format="PNG", optimize=True)
    print(f"wrote {OUT} ({os.path.getsize(OUT) / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
