"""Reflect verified 087–155 narration in both catalogues without touching reviews."""
from pathlib import Path
import json
import re

root = Path('little panth')
for name in ('index.html', 'all-missions.html'):
    page = root / name
    text = page.read_text()
    delta = 0
    for number in range(87, 156):
        code = f'{number:03}'
        row = next((line for line in text.splitlines() if f'value="{code}"' in line), None)
        if row is None: continue
        seconds = int(re.search(r'data-seconds="(\d+)"', row)[1])
        timing = root / f'mission-{code}/audio/word-timings.json'
        ready = timing.exists()
        new = row
        if ready:
            clips = json.loads(timing.read_text())
            assert len(clips) == 12
            ms = sum(clip['durationMs'] + 185 for clip in clips.values()) + 320 + 5*170 + 5*450 + 1480
            actual = round(ms / 1000)
            new = new.replace(f'data-seconds="{seconds}"', f'data-seconds="{actual}"')
            new = re.sub(f'(?<=id="duration-{code}">)[^<]+', f'{actual//60}:{actual%60:02}', new)
            delta += actual - seconds
        new = re.sub(r'<small class="voice-note">.*?</small>', '', new)
        if not ready:
            new = new.replace('</span></td>', '</span><small class="voice-note">Punjabi narration pending</small></td>', 1)
        text = text.replace(row, new)
    def adjust(match):
        sec = int(match[1])*60 + int(match[2]) + delta
        return f'{sec//60}m {sec%60:02}s total'
    text = re.sub(r'(\d+)m (\d+)s total', adjust, text, count=2)
    page.write_text(text)
