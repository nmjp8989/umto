#!/usr/bin/env python3
"""Record the Punjabi dialogue for The Real Victory using the shared voice builder."""
import build_timeline_story_voices as shared

shared.STORY = shared.ROOT / "timeline/stories/the-real-victory.json"
shared.BUNDLE = shared.ROOT / "timeline/stories/the-real-victory-voices.json"
shared.PROFILES = {
    "elder-baldev": ("Charon", "A dignified, gentle older Punjabi Sikh grandfather. Warm, patient, clear conversational Majhi Punjabi. Recite any Gurbani respectfully and clearly."),
    "adult-harpreet": ("Algieba", "A friendly encouraging adult Punjabi sports coach. Natural conversational Majhi Punjabi."),
    "adult-gurmeet": ("Fenrir", "A caring, patient Punjabi father. Clear and natural conversational Majhi Punjabi."),
    "kid-meher": ("Leda", "A bright young Punjabi girl. Expressive, sincere, natural conversational Majhi Punjabi."),
}

if __name__ == "__main__":
    shared.main()
