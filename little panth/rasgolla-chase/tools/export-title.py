"""Compose the title illustration from the exact in-game bazaar and cast textures."""
from base64 import b64decode
from io import BytesIO
import json
from math import cos, pi, sin
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

GAME = Path(__file__).resolve().parent.parent
source = (GAME / "pixi/story-art.js").read_text()
atlas = json.loads(source.removeprefix("const storyArt=").rstrip().removesuffix(";"))
pages = [Image.open(BytesIO(b64decode(page.split(",", 1)[1]))) for page in atlas["pages"]]
bazaar = Image.open(GAME / "art/bazaar-chase.webp")
cover = ImageOps.fit(bazaar.crop((400, 0, 1080, bazaar.height)), (720, 1440)).convert("RGBA")

def actor(frame, foot_x, foot_y, scale):
    page, x, y, width, height, dx, dy = atlas["frames"][frame]
    art = pages[page].crop((x, y, x + width, y + height))
    art = art.resize((round(width * scale), round(height * scale)), Image.Resampling.LANCZOS)
    cover.alpha_composite(art, (round(foot_x + dx * scale), round(foot_y + dy * scale)))

actor("tuni/right/reach", 147, 1024, 1.02)
actor("pinku/right/tuck", 271, 982, 1.15)
bike = Image.open(GAME / "art/kalu-bicycle.webp").convert("RGBA").crop((576, 624, 864, 936))
spokes = Image.new("RGBA", bike.size)
draw = ImageDraw.Draw(spokes)
for center in (72, 220):
    for i in range(24):
        angle = i * pi / 12
        draw.line((center, 259, center + 35*cos(angle), 259 + 35*sin(angle)), fill="#86776b", width=1)
spokes.alpha_composite(bike)
bike = spokes.resize((round(288 * 1.45), round(312 * 1.6)), Image.Resampling.LANCZOS)
cover.alpha_composite(bike, (285, 450))
actor("closed", 389, 764, 1.14)
cover.convert("RGB").save(GAME / "art/title-chase.webp", quality=89, method=6)
