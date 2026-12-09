#!/usr/bin/env python3
"""Generate an original axial-MRI-style visual with a tumour segmentation overlay.

Every pixel is computed procedurally — no third-party image data is used, so the
asset is original work that is safe to ship in this repository.

Usage:
    python3 scripts/generate-mri-visual.py

Output:
    public/images/projects/brain-tumor-segmentation.jpg
"""

from __future__ import annotations

import os

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1600, 900
OUT = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "public",
    "images",
    "projects",
    "brain-tumor-segmentation.jpg",
)

rng = np.random.default_rng(20260101)


def smooth_noise(shape: tuple[int, int], scale: int) -> np.ndarray:
    """Low-frequency noise in [0, 1] produced by upsampling a coarse grid."""
    rows = max(2, shape[0] // scale)
    cols = max(2, shape[1] // scale)
    coarse = rng.random((rows, cols)) * 255.0
    img = Image.fromarray(coarse.astype(np.uint8)).resize(
        (shape[1], shape[0]), Image.Resampling.BICUBIC
    )
    return np.asarray(img).astype(np.float32) / 255.0


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/Library/Fonts/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/Supplemental/Courier New.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def tumour_radius(angle: float) -> float:
    """Deterministic irregular tumour boundary — matches the mask exactly."""
    return 72.0 * (1.0 + 0.16 * np.sin(angle * 3 + 1.1) + 0.10 * np.sin(angle * 5 - 0.7))


def build_brain() -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

    cx, cy = W * 0.5, H * 0.53
    rx, ry = 352.0, 318.0

    n1 = smooth_noise((H, W), 60) - 0.5
    n2 = smooth_noise((H, W), 24) - 0.5

    # Organic elliptical radius field
    r = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2) + n1 * 0.05

    image = np.full((H, W), 0.035, np.float32)  # background

    # --- tissue layers -------------------------------------------------
    scalp = (r > 0.965) & (r <= 1.0)
    image[scalp] = 0.70 + n2[scalp] * 0.12  # bright scalp / skull marrow

    csf = (r > 0.935) & (r <= 0.965)
    image[csf] = 0.12  # dark CSF ring

    grey = (r > 0.80) & (r <= 0.935)
    image[grey] = 0.50 + n2[grey] * 0.08  # cortical grey matter

    white = r <= 0.80
    image[white] = 0.66 + n2[white] * 0.07  # white matter

    # --- interhemispheric fissure -------------------------------------
    fissure = np.exp(-((xx - cx + n1 * 9.0) ** 2) / (2 * 5.0**2)) * (r < 0.95)
    image -= fissure * 0.34

    # --- lateral ventricles (butterfly) --------------------------------
    for side in (-1.0, 1.0):
        vx, vy = cx + side * 80.0, cy + 6.0
        v = np.exp(-(((xx - vx) / 68.0) ** 2 + ((yy - vy) / 36.0) ** 2))
        image *= 1.0 - 0.88 * np.clip(v, 0.0, 1.0)
        # Anterior horn sweeping forward
        hx, hy = cx + side * 44.0, cy - 78.0
        horn = np.exp(-(((xx - hx) / 30.0) ** 2 + ((yy - hy) / 62.0) ** 2))
        image *= 1.0 - 0.72 * np.clip(horn, 0.0, 1.0)

    # --- sulci: wavy dark grooves across the cortical ribbon -------------
    angle = np.arctan2((yy - cy) / ry, (xx - cx) / rx)
    warp = smooth_noise((H, W), 40) * 2.0 * np.pi
    sulci = 0.5 + 0.5 * np.sin(angle * 17.0 + warp * 3.0)
    cortex = ((r > 0.66) & (r < 0.95)).astype(np.float32)
    image -= (sulci**3) * cortex * 0.34

    # --- tumour + surrounding oedema ------------------------------------
    tx, ty = cx - 158.0, cy - 48.0
    tumour_angle = np.arctan2(yy - ty, xx - tx)
    tumour_r = np.sqrt((xx - tx) ** 2 + (yy - ty) ** 2)
    irregular = (
        1.0
        + 0.16 * np.sin(tumour_angle * 3 + 1.1)
        + 0.10 * np.sin(tumour_angle * 5 - 0.7)
    )
    rt = tumour_r / irregular

    core = np.clip((72.0 - rt) / 12.0, 0.0, 1.0)  # soft tumour core mask
    oedema = np.clip((132.0 - rt) / 46.0, 0.0, 1.0)  # soft oedema mask

    image = np.clip(image + core * 0.30 + oedema * 0.11, 0.0, 1.0)

    return image, core, (tx, ty)


def main() -> None:
    brain, core, (tx, ty) = build_brain()

    # MRI grain + slight blur so it reads as a scan rather than vector art
    blurred = (
        Image.fromarray((np.clip(brain, 0, 1) * 255).astype(np.uint8))
        .filter(ImageFilter.GaussianBlur(1.4))
        .convert("F")
    )
    brain = np.asarray(blurred).astype(np.float32) / 255.0
    brain = np.clip(brain + rng.normal(0.0, 0.022, (H, W)), 0.0, 1.0)

    # Cool clinical tint
    rgb = np.stack([brain * 0.94, brain * 0.99, np.clip(brain * 1.08, 0, 1)], axis=-1)

    # Vignette
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dist = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    rgb *= np.clip(1.12 - 0.55 * dist**2, 0.35, 1.0)[..., None]

    # --- holographic segmentation overlay (additive glow) ---------------
    cyan = np.array([0.0, 0.85, 1.0], np.float32)
    magenta = np.array([0.55, 0.17, 1.0], np.float32)

    # Recompute the soft oedema band so the tint aligns with the mask
    yy_f, xx_f = yy, xx
    tumour_angle = np.arctan2(yy_f - ty, xx_f - tx)
    tumour_r = np.sqrt((xx_f - tx) ** 2 + (yy_f - ty) ** 2)
    irregular = 1.0 + 0.16 * np.sin(tumour_angle * 3 + 1.1) + 0.10 * np.sin(
        tumour_angle * 5 - 0.7
    )
    rt = tumour_r / irregular
    band = np.clip((132.0 - rt) / 46.0, 0.0, 1.0) * (1.0 - core)

    glow = (
        core[..., None] * (cyan * 0.42)
        + band[..., None] * (magenta * 0.18)
    )
    rgb = np.clip(rgb + glow, 0.0, 1.0)

    image = Image.fromarray((rgb * 255).astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(image, "RGBA")

    # --- contours -------------------------------------------------------
    def contour(radius_scale: float, fill: tuple[int, int, int, int], width: int) -> None:
        points = []
        for i in range(360):
            a = i * np.pi / 180.0
            rr = (tumour_radius(a) / 72.0) * radius_scale * 72.0
            points.append((tx + np.cos(a) * rr, ty + np.sin(a) * rr))
        points.append(points[0])
        draw.line(points, fill=fill, width=width, joint="curve")

    contour(1.0, (0, 235, 255, 235), 4)  # tumour core outline
    contour(1.83, (160, 90, 255, 210), 3)  # resection / oedema margin

    # --- HUD frame around the region of interest ------------------------
    box = [tx - 168, ty - 168, tx + 168, ty + 168]
    bracket = 46
    hud = (0, 235, 255, 220)
    x0, y0, x1, y1 = box
    draw.line([(x0, y0), (x0 + bracket, y0)], fill=hud, width=3)
    draw.line([(x0, y0), (x0, y0 + bracket)], fill=hud, width=3)
    draw.line([(x1, y0), (x1 - bracket, y0)], fill=hud, width=3)
    draw.line([(x1, y0), (x1, y0 + bracket)], fill=hud, width=3)
    draw.line([(x0, y1), (x0 + bracket, y1)], fill=hud, width=3)
    draw.line([(x0, y1), (x0, y1 - bracket)], fill=hud, width=3)
    draw.line([(x1, y1), (x1 - bracket, y1)], fill=hud, width=3)
    draw.line([(x1, y1), (x1, y1 - bracket)], fill=hud, width=3)

    # Crosshair through the region centre
    draw.line([(tx - 26, ty), (tx + 26, ty)], fill=(0, 235, 255, 170), width=2)
    draw.line([(tx, ty - 26), (tx, ty + 26)], fill=(0, 235, 255, 170), width=2)
    draw.ellipse([tx - 7, ty - 7, tx + 7, ty + 7], outline=(0, 235, 255, 235), width=3)

    # Corner ticks + descriptive HUD labels (no metrics, no claims)
    font = load_font(24)
    small = load_font(20)
    draw.text((46, 40), "AXIAL  ·  SEGMENTATION", font=font, fill=(0, 235, 255, 225))
    draw.text((46, 74), "region of interest", font=small, fill=(170, 181, 209, 200))
    draw.text((W - 250, H - 74), "ROI", font=font, fill=(255, 255, 255, 210))
    draw.text((W - 250, H - 46), "tumour core + margin", font=small, fill=(170, 181, 209, 190))

    # Scanning line accents
    for i, y in enumerate(range(120, H - 90, 96)):
        draw.line([(W - 70, y), (W - 46, y)], fill=(139, 44, 255, 150 + i * 8), width=3)

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    image.save(OUT, format="JPEG", quality=88, optimize=True, progressive=True)
    size_kb = os.path.getsize(OUT) / 1024
    print(f"wrote {OUT} ({size_kb:.0f} KB)")


if __name__ == "__main__":
    main()
