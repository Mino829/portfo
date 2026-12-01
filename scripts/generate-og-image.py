"""Draw the default 1200x630 social card at public/og-image.png.

Run manually when the card copy changes (requires Pillow and Liberation fonts):
    python3 scripts/generate-og-image.py
The PNG is committed so CI builds do not depend on installed fonts.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONT_DIRS = [
    Path("/usr/share/fonts/truetype/liberation2"),
    Path("/usr/share/fonts/truetype/liberation"),
]


def font(name, size):
    for directory in FONT_DIRS:
        path = directory / name
        if path.exists():
            return ImageFont.truetype(str(path), size)
    raise SystemExit(f"Font not found: {name}")


BG, INK, ACCENT, MUTED = "#eeede8", "#171817", "#f35f37", "#62625d"
SCALE = 2  # draw at 2x, then downsample for smooth edges
W, H = 1200 * SCALE, 630 * SCALE


def s(value):
    return round(value * SCALE)


def tracked(draw, xy, text, fnt, fill, tracking):
    """Draw text with manual letter spacing (Pillow has no tracking option)."""
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=fnt, fill=fill)
        x += draw.textlength(char, font=fnt) + tracking
    return x


image = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(image)
bold = font("LiberationSans-Bold.ttf", s(140))
label = font("LiberationMono-Regular.ttf", s(22))
name = font("LiberationSans-Bold.ttf", s(36))

draw.text((s(96), s(96)), "VOL. 01 / PORTFOLIO", font=label, fill=MUTED)
tracked(draw, (s(88), s(150)), "DESIGNING", bold, INK, s(-7))
end = tracked(draw, (s(88), s(276)), "SYSTEMS", bold, INK, s(-7))
draw.text((end, s(276)), ".", font=bold, fill=ACCENT)

# Accent square with a small mesh network, echoing the hero mark.
bx, by, bs = 900, 96, 204
draw.rectangle([s(bx), s(by), s(bx + bs), s(by + bs)], fill=ACCENT)
nodes = [(0.22, 0.3), (0.5, 0.18), (0.78, 0.34), (0.36, 0.56),
         (0.66, 0.62), (0.26, 0.82), (0.8, 0.84)]
edges = [(0, 1), (1, 2), (0, 3), (1, 3), (2, 4), (3, 4), (3, 5), (4, 6), (5, 6)]
points = [(s(bx + x * bs), s(by + y * bs)) for x, y in nodes]
for a, b in edges:
    draw.line([points[a], points[b]], fill="#8f3a22", width=s(3))
for index, (x, y) in enumerate(points):
    r = s(11 if index == 1 else 8)
    draw.ellipse([x - r, y - r, x + r, y + r], fill=BG if index == 1 else INK)

draw.line([(s(96), s(488)), (s(1104), s(488))], fill=INK, width=s(2))
draw.text((s(96), s(520)), "MINO — Backend / Infrastructure Engineer", font=name, fill=INK)
url = "portfo-e55.pages.dev"
draw.text((s(1104) - draw.textlength(url, font=label), s(530)), url, font=label, fill=MUTED)

out = ROOT / "public" / "og-image.png"
image.resize((1200, 630), Image.LANCZOS).save(out, optimize=True)
print(f"Wrote {out.relative_to(ROOT)}")
