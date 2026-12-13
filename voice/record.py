"""Record the robot's fixed lines with Gemini TTS.

Usage: python3 -I voice/record.py [--only N] [--force]
Reads GEMINI_API_KEY from the environment, else from a .env file at the repo root (never printed).
Writes voice/clips/<hash>.mp3, voice/clips.json ({text: file}) and the `const CLIPS=...;` line in index.html.
"""
import base64, hashlib, json, os, re, subprocess, sys, tempfile, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = 'gemini-3.1-flash-tts-preview'
VOICE = 'Puck'
STYLE = 'Read this aloud in clear, natural Israeli Hebrew, with correct modern pronunciation, as a warm, cheerful robot talking to six-year-olds:'

ROOT = os.path.dirname(HERE)
KEY_HELP = ('GEMINI_API_KEY is not set. Put it in the environment (export GEMINI_API_KEY=...) '
            'or in a .env file at the repo root (copy .env.example to .env and fill it in).')

def key(root=None):
    """The Gemini key: environment first, then a KEY=value line in <root>/.env."""
    k = os.environ.get('GEMINI_API_KEY', '').strip()
    if k: return k
    path = os.path.join(root or ROOT, '.env')
    if os.path.isfile(path):
        for line in open(path, encoding='utf-8'):
            m = re.match(r'\s*(?:export\s+)?GEMINI_API_KEY\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s#]*))', line)
            if m and (m.group(1) or m.group(2) or m.group(3)):
                return (m.group(1) or m.group(2) or m.group(3)).strip()
    sys.exit(KEY_HELP)

def update_page(index, page=None):
    """Replace the one `const CLIPS={...};` line in index.html with the current map."""
    page = page or os.path.join(ROOT, 'index.html')
    src = open(page, encoding='utf-8').read()
    line = 'const CLIPS=' + json.dumps(index, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + ';'
    new, n = re.subn(r'^const CLIPS=.*;[ \t]*$', lambda m: line, src, flags=re.M)
    if n != 1: sys.exit(f'expected exactly one "const CLIPS=" line in {page}, found {n}')
    open(page, 'w', encoding='utf-8').write(new)

def hide(text, k):
    """Never print the key: replace it with *** in any text."""
    return text.replace(k, '***') if k else text

def spoken(text):
    # emoji are shown on screen, not read
    return re.sub(r'[\U0001F000-\U0001FAFF☀-➿️]', '', text).replace('  ', ' ').strip()

def tts(k, text):
    body = {'contents': [{'parts': [{'text': f'{STYLE}\n{spoken(text)}'}]}],
            'generationConfig': {'responseModalities': ['AUDIO'],
                                 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': VOICE}}}}}
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent'
    # curl with a hard time limit: some requests hang forever under urllib. The key goes in on stdin, never on the command line.
    for attempt in range(5):
        r = subprocess.run(['curl', '-q', '-sS', '--max-time', '60', '-K', '-', '-H', 'Content-Type: application/json', '-w', '\n%{http_code}', '--data-binary', json.dumps(body), url],
                           input=f'header = "x-goog-api-key: {k}"\n', capture_output=True, text=True)
        out, _, code = r.stdout.rpartition('\n')
        if r.returncode == 0 and code == '200':
            part = json.loads(out)['candidates'][0]['content']['parts'][0]['inlineData']
            return base64.b64decode(part['data']), part.get('mimeType', '')
        # the status field is printed only when it really is a status, so a cut-off reply can never land there
        status = code if len(code) == 3 and code.isdigit() else '???'
        print(f'  retry {attempt + 1}: curl {r.returncode} http {status} {hide(out, k)[:160]}', flush=True)
        time.sleep(10 * (attempt + 1))
    sys.exit('gave up after 5 tries')

def to_mp3(raw, mime, out):
    """Encode to a temp file next to `out`, and replace `out` only if ffmpeg succeeds."""
    rate = re.search(r'rate=(\d+)', mime)
    fmt = ['-f', 's16le', '-ar', rate.group(1) if rate else '24000', '-ac', '1'] if 'l16' in mime.lower() or 'pcm' in mime.lower() else []
    src = tmp = None
    try:
        with tempfile.NamedTemporaryFile(suffix='.pcm', delete=False) as f:
            f.write(raw); src = f.name
        with tempfile.NamedTemporaryFile(prefix='.tmp-', suffix='.part', dir=os.path.dirname(out) or '.', delete=False) as f:
            tmp = f.name
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-abort_on', 'empty_output', '-y', *fmt, '-i', src, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse',
                        '-codec:a', 'libmp3lame', '-q:a', '4', '-f', 'mp3', tmp], check=True)
        os.replace(tmp, out); tmp = None
    finally:
        for t in (src, tmp):
            if t and os.path.exists(t): os.unlink(t)

def main():
    lines = json.loads(subprocess.run(['node', os.path.join(HERE, 'lines.js')], capture_output=True, text=True, check=True).stdout)
    only = int(sys.argv[sys.argv.index('--only') + 1]) if '--only' in sys.argv else None
    force = '--force' in sys.argv
    os.makedirs(os.path.join(HERE, 'clips'), exist_ok=True)
    k = key(); index = {}
    for i, text in enumerate(lines):
        # named by the text, so adding or reordering lines never mixes up recordings
        name = hashlib.sha1(text.encode()).hexdigest()[:10] + '.mp3'; out = os.path.join(HERE, 'clips', name)
        index[text] = name
        if only is not None and i != only: continue
        if os.path.exists(out) and not force: continue
        raw, mime = tts(k, text); to_mp3(raw, mime, out)
        print(f'{name} {hide(mime, k)} {spoken(text)}', flush=True)
    # only lines whose recording exists on disk go in the maps
    index = {t: n for t, n in index.items() if os.path.exists(os.path.join(HERE, 'clips', n))}
    with open(os.path.join(HERE, 'clips.json'), 'w', encoding='utf-8') as f:
        json.dump(index, f, ensure_ascii=False, indent=0)
    update_page(index)
    print(f'{len(index)} of {len(lines)} lines recorded, clips.json and the CLIPS line in index.html updated')

if __name__ == '__main__':
    main()
