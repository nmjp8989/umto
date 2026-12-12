#!/usr/bin/env python3
"""Record the existing Hundred-Rupee Ride dialogue with the repository's Gemini keys.

No keys or API response bodies are written to disk. Publish a resumable, validated MP3
bundle rather than modifying the timeline or replacing locally edited dialogue.
"""
from __future__ import annotations
from array import array
import argparse
import base64
import hashlib
import json
import math
import os
from pathlib import Path
import subprocess
import sys
import time
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
STORY = ROOT / "timeline/stories/hundred-rupee-ride.json"
BUNDLE = ROOT / "timeline/stories/hundred-rupee-ride-voices.json"
FPS = 24
RATE = 24000
BUDGET = 3200000
MODELS = ("gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts")
PROFILES = {
    "elder-baldev": ("Charon", "A gentle, dignified older Punjabi Sikh grandfather. Warm, patient, slightly weathered, clear conversational Majhi Punjabi."),
    "adult-harpreet": ("Algieba", "A kind, warm-hearted adult Punjabi man, an auto rickshaw driver. Reassuring, friendly and natural conversational Majhi Punjabi."),
    "adult-gurmeet": ("Fenrir", "A confident adult Punjabi male taxi driver. Natural conversational Majhi Punjabi; initially impatient, then genuinely remorseful and humble."),
    "kid-meher": ("Leda", "A bright young Punjabi girl in a family cartoon. Cheerful, sincere and expressive without exaggeration. Clear natural conversational Majhi Punjabi."),
}
EMOTIONS = {
    "worried": "A little worried, not panicked.", "sad": "Quietly disappointed.",
    "determined": "Gently determined.", "smile": "Warmly smiling.",
    "proud": "Confident and slightly proud.", "surprise": "Naturally surprised.",
    "skeptical": "A little dismissive.", "curious": "Curious and friendly.",
    "delight": "Delighted and lively.", "relief": "Relieved and grateful.",
    "embarrassed": "Sincerely embarrassed and apologetic.", "laugh": "Lightly amused.",
    "calm": "Calm and sincere.",
}

def ffmpeg(data, *args):
    result = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-nostdin",
                             *args], input=data, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, check=True)
    return result.stdout

def pcm_from(data):
    return ffmpeg(data, "-i", "pipe:0", "-ac", "1", "-ar", str(RATE),
                  "-f", "s16le", "pipe:1")

def samples_of(pcm):
    samples = array("h")
    samples.frombytes(pcm)
    if sys.byteorder != "little":
        samples.byteswap()
    return samples

def trim_silence(pcm):
    # Trim only leading/trailing quiet blocks, keeping 120 ms of safety padding.
    samples = samples_of(pcm)
    block = RATE // 100
    voiced = []
    for start in range(0, len(samples), block):
        chunk = samples[start:start + block]
        rms = math.sqrt(sum(x*x for x in chunk) / max(1, len(chunk)))
        if rms > 110:
            voiced.append(start)
    if not voiced:
        raise ValueError("recording is silent")
    pad = int(.12 * RATE)
    lo = max(0, voiced[0] - pad)
    hi = min(len(samples), voiced[-1] + block + pad)
    return pcm[lo*2:hi*2]

def recording_cues(pcm):
    samples = samples_of(pcm)
    if not samples:
        raise ValueError("empty recording")
    frames = math.ceil(len(samples) * FPS / RATE)
    energy, crossings = [], []
    for frame in range(frames):
        chunk = samples[frame*RATE//FPS:min(len(samples), (frame+1)*RATE//FPS)]
        n = max(1, len(chunk))
        energy.append(math.sqrt(sum((x/32768)**2 for x in chunk)/n))
        crossings.append(sum((a > 0) != (b > 0) for a,b in zip(chunk,chunk[1:]))/n)
    peak = max(.01, *energy)
    if peak < .015:
        raise ValueError("recording contains no audible speech")
    cues = "".join("_" if e < peak*.055 else "a" if e > peak*.46 else
                   "e" if z > .10 else "o" if z < .027 else "u"
                   for e,z in zip(energy,crossings))
    return frames, cues

def encode_audio(wav, limit):
    pcm = trim_silence(pcm_from(wav))
    duration = len(pcm) / (2*RATE)
    target = limit/FPS - .14
    speed = max(1, duration/target)
    if speed > 1.45:
        raise ValueError("voice too long for the clip; use the tighter delivery on retry")
    mp3 = ffmpeg(pcm, "-f", "s16le", "-ar", str(RATE), "-ac", "1",
                 "-i", "pipe:0", "-af", f"atempo={speed:.6f}", "-codec:a", "libmp3lame",
                 "-b:a", "48k", "-f", "mp3", "pipe:1")
    frames, cues = recording_cues(pcm_from(mp3))
    if len(mp3) < 2048 or len(mp3) > 900000 or frames > limit:
        raise ValueError("encoded recording is invalid or would overrun the clip")
    return base64.b64encode(mp3).decode("ascii"), frames, cues

def get_wav(text, voice, style, keys):
    # Same API payload and server-side credential names as the existing Little Panth builder.
    payload = json.dumps({
        "contents": [{"role": "user", "parts": [{"text": text, "speech_metadata": {"style": style}}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"voice": voice}}},
    }, ensure_ascii=False).encode("utf-8")
    for model in MODELS:
        for key in keys:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
            req = urllib.request.Request(url, data=payload, headers={
                "Content-Type": "application/json", "x-goog-api-key": key}, method="POST")
            for attempt in range(2):
                try:
                    with urllib.request.urlopen(req, timeout=120) as response:
                        obj = json.load(response)
                    parts = obj.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                    inline = next((p.get("inlineData") for p in parts if p.get("inlineData", {}).get("data")), None)
                    if not inline:
                        raise ValueError("Gemini returned no audio")
                    audio = base64.b64decode(inline["data"], validate=True)
                    if audio[:4] != b"RIFF" or audio[8:12] != b"WAVE":
                        raise ValueError("unexpected recording format")
                    return audio, model
                except urllib.error.HTTPError as e:
                    if e.code in (500, 502, 503, 504) and attempt == 0:
                        time.sleep(3)
                        continue
                    print(f"Gemini {model}: HTTP {e.code}", flush=True)
                    if e.code in (400, 401, 403, 404, 429, 500, 502, 503, 504):
                        break
                    raise RuntimeError(f"Gemini TTS returned HTTP {e.code}") from None
                except (urllib.error.URLError, TimeoutError):
                    if attempt == 0:
                        time.sleep(3)
                        continue
                    break
    raise RuntimeError("Gemini credentials, quota or model unavailable")

def load_lines():
    story = json.loads(STORY.read_text(encoding="utf-8"))
    lines = {}
    for scene in story["scenes"]:
        for actor in scene["actors"]:
            for clip in actor["clips"]:
                if clip["kind"] != "dialogue":
                    continue
                voice, style = PROFILES[actor["preset"]]
                emotion = next((c["kind"] for c in actor["clips"] if c.get("channel") == "expression"
                                and c["start"] <= clip["start"] < c["start"]+c["length"]), "")
                style = (style + " " + EMOTIONS.get(emotion, "Natural delivery.") +
                         f" Speak only the exact written Gurmukhi words in under {clip['length']/FPS-.2:.1f} seconds. "
                         "No added words, narration, music, or effects. Clear natural pacing.")
                meta = {"scene": scene["id"], "actor": actor["id"], "preset": actor["preset"], "text": clip["text"]}
                digest = hashlib.sha256(json.dumps([meta, clip["length"], voice, style], ensure_ascii=False,
                                                   sort_keys=True).encode("utf-8")).hexdigest()
                if clip["id"] in lines:
                    raise ValueError("duplicate dialogue ID")
                lines[clip["id"]] = (meta, clip["length"], voice, style, digest)
    if len(lines) != 32 or set(l[0]["preset"] for l in lines.values()) != set(PROFILES):
        raise ValueError("unexpected story cast or line count")
    return lines

def valid(entry, line):
    meta, limit, voice, style, digest = line
    if not isinstance(entry, dict) or any(entry.get(k) != v for k,v in meta.items()):
        return False
    if entry.get("hash") != digest or entry.get("voice") != voice:
        return False
    try:
        data = base64.b64decode(entry["audio"], validate=True)
        if len(data) < 2048 or len(data) > 900000:
            return False
        frames, cues = recording_cues(pcm_from(data))
        return frames <= limit and frames == entry["frames"] and cues == entry["cues"]
    except (KeyError, TypeError, ValueError, subprocess.CalledProcessError):
        return False

def save(entries):
    if sum(len(e["audio"]) for e in entries.values()) > BUDGET:
        raise ValueError("project audio budget exceeded")
    tmp = BUNDLE.with_suffix(".tmp")
    tmp.write_text(json.dumps({"version": 1, "clips": entries}, ensure_ascii=False, separators=(",", ":"))+"\n",
                   encoding="utf-8")
    tmp.replace(BUNDLE)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true", help="Verify published recordings without calling Gemini")
    args = parser.parse_args()
    lines = load_lines()
    existing = json.loads(BUNDLE.read_text(encoding="utf-8")).get("clips", {}) if BUNDLE.exists() else {}
    entries = {key: existing[key] for key in lines if key in existing and valid(existing[key], lines[key])}
    print(f"{len(entries)}/{len(lines)} validated recordings in cache.", flush=True)
    if args.verify:
        if len(entries) != len(lines) or sum(len(e["audio"]) for e in entries.values()) > BUDGET:
            raise SystemExit("Voice bundle incomplete or invalid")
        return
    keys = list(dict.fromkeys(os.environ[name].strip() for name in
                ("GEMINI_API_KEY2", "GEMINI_API_KEY3", "GEMINI_API_KEY") if os.environ.get(name, "").strip()))
    if len(entries) == len(lines):
        return
    if not keys:
        raise SystemExit("No configured Gemini Actions credential; cannot generate audio.")
    save(entries)
    for key, line in lines.items():
        if key in entries:
            continue
        meta, limit, voice, style, digest = line
        for attempt in range(2):
            try:
                wav, model = get_wav(meta["text"], voice, style if attempt == 0 else style +
                                     " Use a slightly brisker delivery with minimal pauses.", keys)
                audio, frames, cues = encode_audio(wav, limit)
                entry = {**meta, "hash": digest, "voice": voice, "model": model,
                         "frames": frames, "audio": audio, "cues": cues}
                save({**entries, key: entry})
                entries[key] = entry
                print(f"{len(entries)}/{len(lines)} generated: {key} ({voice}, {frames/FPS:.2f}s)", flush=True)
                break
            except ValueError as e:
                print(f"{key}: {e}", flush=True)
            except RuntimeError as e:
                # Stop rather than hammering exhausted credentials for every remaining clip.
                raise SystemExit(str(e)) from None
        else:
            print(f"{key} not generated; preserved all other recordings.", flush=True)
        time.sleep(.5)
    if len(entries) != len(lines):
        raise SystemExit(f"Partial voice bundle: {len(entries)}/{len(lines)} clips.")
    print("All 32 Punjabi dialogue recordings encoded, synchronized and saved.", flush=True)

if __name__ == "__main__":
    main()
