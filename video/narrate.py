"""Record the Bini video narration, one MP3 per scene, with the class page's Gemini voice.

Usage: python3 -I video/narrate.py [--force]
"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'voice'))
import record  # same model, voice and style as the class page

record.STYLE = ('Read this aloud in clear, natural Israeli Hebrew, with correct modern pronunciation, '
                'as Bini, a warm, cheerful robot explaining something to six-year-olds. Calm pace, small pauses between sentences:')

SCENES = json.load(open(os.path.join(HERE, 'scenes.json'), encoding='utf-8'))

def main():
    k = record.key(); force = '--force' in sys.argv
    for s in SCENES:
        out = os.path.join(HERE, 'audio', f"{s['id']}.mp3")
        if os.path.exists(out) and not force: continue
        raw, mime = record.tts(k, s['text']); record.to_mp3(raw, mime, out)
        print(out.rsplit('/', 1)[1], flush=True)

main()
