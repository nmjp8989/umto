"""Pack cropped, deduplicated story frames with foot-relative offsets."""
import base64
import io
import json
import sys
from pathlib import Path
from PIL import Image

source = json.loads((Path(sys.argv[1]) / "frames.json").read_text())
frames, unique, pages = {}, {}, []
for key, frame in source["frames"].items():
    image = Image.open(io.BytesIO(base64.b64decode(frame["png"]))).convert("RGBA")
    box = image.getbbox() or (0, 0, 1, 1)
    crop = image.crop(box)
    signature = (crop.size, crop.tobytes())
    unique.setdefault(signature, [crop, []])[1].append((key, frame["x"] + box[0], frame["y"] + box[1]))
sheet = Image.new("RGBA", (2048, 2048))
x = y = row = 0
def save_page(height):
    buf = io.BytesIO()
    sheet.crop((0, 0, 2048, height)).save(buf, format="PNG", optimize=True)
    pages.append("data:image/png;base64," + base64.b64encode(buf.getvalue()).decode())
for crop, keys in sorted(unique.values(), key=lambda item: -item[0].height):
    w, h = crop.size
    if x+w+2 > 2048:
        x, y, row = 0, y+row+2, 0
    if y+h+2 > 2048:
        save_page(y)
        sheet = Image.new("RGBA", (2048, 2048))
        x = y = row = 0
    sheet.paste(crop, (x+1, y+1))
    for key, dx, dy in keys:
        frames[key] = [len(pages), x+1, y+1, w, h, dx, dy]
    x += w+2
    row = max(row, h)
save_page(y+row+2)
Path(sys.argv[2]).write_text("const storyArt=" + json.dumps(dict(frames=frames, pages=pages, locations=source["locations"], grips=source["grips"]), separators=(",", ":")) + ";\n")
print(f"{len(frames)} frames on {len(pages)} texture pages")
