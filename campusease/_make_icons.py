# -*- coding: utf-8 -*-
"""Generate the CampusEase PWA icons (navy / bronze university identity)."""
from PIL import Image, ImageDraw, ImageFont
import numpy as np

NAVY_DEEP = np.array([12, 22, 34], dtype=float)
NAVY = np.array([28, 43, 62], dtype=float)
STEEL = np.array([58, 79, 99], dtype=float)
BRONZE = (201, 169, 108)
IVORY = (246, 240, 228)

FONT_SERIF = r'C:\Windows\Fonts\georgiab.ttf'
FONT_SANS = r'C:\Windows\Fonts\segoeui.ttf'
FONT_SANS_BOLD = r'C:\Windows\Fonts\segoeuib.ttf'


def gradient(size):
    y, x = np.mgrid[0:size, 0:size]
    t = (x / (size - 1) * 0.45 + y / (size - 1) * 0.55)
    t2 = np.clip((t - 0.55) / 0.45, 0, 1)
    base = NAVY_DEEP + (NAVY - NAVY_DEEP) * t[..., None]
    base = base + (STEEL - base) * (t2 ** 1.4)[..., None]

    # warm bronze glow top-right
    cx, cy = size * 0.80, size * 0.16
    dist = np.sqrt((x - cx) ** 2 + (y - cy) ** 2) / (size * 0.42)
    glow = np.clip(1 - dist, 0, 1) ** 2.3
    base = base + np.array(BRONZE, dtype=float) * glow[..., None] * 0.42

    # cool light bottom-left
    cx2, cy2 = size * 0.12, size * 0.92
    dist2 = np.sqrt((x - cx2) ** 2 + (y - cy2) ** 2) / (size * 0.52)
    glow2 = np.clip(1 - dist2, 0, 1) ** 2.4
    base = base + np.array([70, 104, 128], dtype=float) * glow2[..., None] * 0.30

    return Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')


def spaced(draw, xy, text, font, fill, tracking=0):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking
    return x


def spaced_width(draw, text, font, tracking):
    return sum(draw.textlength(ch, font=font) for ch in text) + tracking * (len(text) - 1)


def make(size):
    img = gradient(size)
    overlay = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)

    # concentric bronze rings
    r1 = size * 0.315
    r2 = size * 0.365
    cx, cy = size / 2, size * 0.435
    d.ellipse([cx - r2, cy - r2, cx + r2, cy + r2], outline=(233, 213, 174, 38), width=max(1, int(size * 0.003)))
    d.ellipse([cx - r1, cy - r1, cx + r1, cy + r1], outline=(233, 213, 174, 120), width=max(1, int(size * 0.005)))

    # small bronze markers at the ring's cardinal points
    dot = size * 0.008
    for ang in (0, 90, 180, 270):
        import math
        px = cx + math.cos(math.radians(ang)) * r1
        py = cy + math.sin(math.radians(ang)) * r1
        d.ellipse([px - dot, py - dot, px + dot, py + dot], fill=(233, 213, 174, 170))

    # monogram
    mono_size = int(size * 0.30)
    mono = ImageFont.truetype(FONT_SERIF, mono_size)
    bbox = d.textbbox((0, 0), 'CE', font=mono)
    mw, mh = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((cx - mw / 2 - bbox[0], cy - mh / 2 - bbox[1] - size * 0.012),
           'CE', font=mono, fill=IVORY + (255,))

    # wordmark
    wm_size = max(9, int(size * 0.042))
    wm_font = ImageFont.truetype(FONT_SANS_BOLD, wm_size)
    word = 'CAMPUSEASE'
    tracking = size * 0.009
    ww = spaced_width(d, word, wm_font, tracking)
    wy = size * 0.745
    spaced(d, (cx - ww / 2, wy), word, wm_font, (233, 213, 174, 230), tracking)

    # hairline under wordmark
    line_w = size * 0.18
    ly = wy + wm_size * 1.65
    d.line([cx - line_w / 2, ly, cx + line_w / 2, ly], fill=(233, 213, 174, 90), width=max(1, int(size * 0.0025)))

    out = Image.alpha_composite(img, overlay).convert('RGB')
    out.save(f'icons/icon-{size}.png', optimize=True)
    print('icon', size, 'done')


for s in (192, 512):
    make(s)
