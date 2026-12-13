"""Make the Bini video pictures with Gemini image generation.

Usage: python3 -I video/pictures.py [name ...] [--force]
First makes pics/bini.jpg (the character sheet), then every scene with it as a reference.
"""
import base64, json, os, subprocess, sys, tempfile, time
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'voice'))
from record import key, hide

MODEL = 'gemini-3-pro-image'
STYLE = ('Bright, friendly children\'s picture-book illustration in a flat cut-paper collage style, soft paper shadows, '
         'warm cheerful colours, simple bold shapes, uncluttered background, wide 16:9 frame. '
         'Absolutely no text, letters, numbers or words anywhere in the picture.')
BINI = ('Bini, a small friendly robot: a rounded white head with two big round dark eyes with white sparkles and a small smile, '
        'a short antenna with a red ball on top, a red rectangular body with a small dark screen on the chest showing a green zigzag line, '
        'navy blue arms and legs, round red hands')
SAME = 'The robot must look exactly like Bini in the reference picture.'

PICS = {
 'bini': f'Character sheet: {BINI}, standing, facing the viewer, on a plain warm yellow background. {STYLE}',
 's1': f'{BINI} waving hello with one hand, big and centred, happy, on a sunny yellow background. {SAME} {STYLE}',
 's2': f'A friendly desktop computer on a table. Its screen shows a child\'s crayon drawing of a house and a sun. Floating next to it: an empty speech bubble and a big question mark (the question mark is the only symbol allowed). Bini stands beside the computer, curious. {SAME} {STYLE}',
 's3': f'Three objects side by side, each on its own soft coloured patch: a smartphone showing a photo of a smiling cartoon family with small square frames around each face; a round smart speaker with sound waves coming out; a smartphone showing a simple map with one short route highlighted. No robot. {STYLE}',
 's4': f'A big wall covered with many small framed pictures of cats, dozens of different cats: different colours, sizes and poses, sleeping, playing, sitting. Bini stands in front of the wall looking at the pictures with wonder. {SAME} {STYLE}',
 's5a': f'Bini looks happily at a wall of framed pictures that show only orange cats, many orange cats. No cats of any other colour. {SAME} {STYLE}',
 's5b': f'A single black cat sits in front of Bini. Bini looks puzzled, head tilted, with a big question mark floating above Bini\'s head (the question mark is the only symbol allowed). {SAME} {STYLE}',
 's6': f'Bini is creative: Bini paints a colourful flower on a canvas on an easel, musical notes float out of an open notebook next to Bini, and an open picture book with a dragon and a castle lies nearby. {SAME} {STYLE}',
 's6b': f'Bini stands in a huge, tall library with towering stacks and shelves of books, next to a big friendly tablet screen showing a chat: two blank speech bubbles, one left and one right. Little blank paper cards fly from the open books into the tablet screen, like words being learned. {SAME} {STYLE}',
 's6c': f'Bini stands next to a big friendly tablet showing a chat. In one speech bubble, small blank paper word-cards line up one after another, filling the bubble, and one more blank card is flying in to join the line. Bini looks thoughtful, one hand on the chin, with a small question mark above the head (the question mark is the only symbol allowed). {SAME} {STYLE}',
 's7': f'Bini, a smiling six-year-old child and a happy dog stand side by side, facing the viewer. One red heart floats above the child and one red heart floats above the dog. No heart above Bini. {SAME} {STYLE}',
 's8a': f'Bini gives a big thumbs up, smiling. Around Bini float three friendly icons: an open book, a paintbrush and a small rocket. {SAME} {STYLE}',
 's8b': 'A photorealistic photograph, as if taken on a phone, of a giraffe riding a red city bus through a busy city street, its long neck sticking out of the bus roof, people on the pavement. It looks like a real photo but could never really happen. No text, letters, numbers or words anywhere, including on the bus and on signs.',
 's9': f'Bini points straight at the viewer with a big friendly smile, as if talking to a class of children, with a little colourful paper confetti around. {SAME} {STYLE}',
}

def save(out, data):
    """Write to a hidden temp file in the same folder, then replace `out`, so a bad reply never damages an existing picture."""
    tmp = None
    try:
        with tempfile.NamedTemporaryFile(prefix='.tmp-', suffix='.part', dir=os.path.dirname(out) or '.', delete=False) as f:
            tmp = f.name; f.write(data)
        os.replace(tmp, out); tmp = None
    finally:
        if tmp and os.path.exists(tmp): os.unlink(tmp)

def gen(k, prompt, ref, out):
    parts = [{'text': prompt}]
    if ref:
        parts.append({'inlineData': {'mimeType': 'image/jpeg', 'data': base64.b64encode(open(ref, 'rb').read()).decode()}})
    body = {'contents': [{'parts': parts}],
            'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '16:9'}}}
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
        json.dump(body, f); bf = f.name
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
    try:
        for attempt in range(4):
            r = subprocess.run(['curl', '-q', '-sS', '--max-time', '180', '-K', '-', '-H', 'Content-Type: application/json',
                                '-w', '\n%{http_code}', '--data-binary', '@' + bf, url],
                               input=f'header = "x-goog-api-key: {k}"\n', capture_output=True, text=True)
            body_out, _, code = r.stdout.rpartition('\n')
            if r.returncode == 0 and code == '200':
                for p in json.loads(body_out)['candidates'][0]['content']['parts']:
                    data = base64.b64decode(p['inlineData']['data']) if 'inlineData' in p else b''
                    if data:  # an empty image never replaces a picture
                        save(out, data); return
                print('  no image in reply', hide(body_out, k)[:200], flush=True)
            else:
                status = code if len(code) == 3 and code.isdigit() else '???'
                print(f'  retry {attempt + 1}: curl {r.returncode} http {status} {hide(body_out, k)[:200]}', flush=True)
            time.sleep(10 * (attempt + 1))
        sys.exit('gave up on ' + out)
    finally:
        os.unlink(bf)

def main():
    k = key(); force = '--force' in sys.argv
    want = [a for a in sys.argv[1:] if not a.startswith('--')] or list(PICS)
    ref = os.path.join(HERE, 'pics', 'bini.jpg')
    for name in want:
        out = os.path.join(HERE, 'pics', name + '.jpg')
        if os.path.exists(out) and not force: continue
        gen(k, PICS[name], None if name in ('bini', 's8b') or 'No robot' in PICS[name] else ref, out)
        print(name, flush=True)

if __name__ == "__main__":
    main()
