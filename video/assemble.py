"""Put the Bini video together: pictures (slow zoom, crossfades) over the narration.

Usage: python3 -I video/assemble.py   ->  video/bini-what-is-ai.mp4
"""
import os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
LEAD, TAIL, FADE, FPS = 0.5, 0.7, 0.4, 30
# scene: pictures, and where inside the narration a picture changes (seconds, from the pauses)
SCENES = [('s1', ['s1']), ('s2', ['s2']), ('s3', ['s3']), ('s4', ['s4']),
          ('s5', ['s5a', 3.65, 's5b']), ('s6', ['s6']), ('s6b', ['s6b', 17.35, 's6c']), ('s7', ['s7']),
          ('s8', ['s8a', 7.2, 's8b']), ('s9', ['s9'])]

def dur(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                                capture_output=True, text=True, check=True).stdout)

segs, audio = [], []          # segs: (picture, seconds on screen)
for sid, pics in SCENES:
    a = os.path.join(HERE, 'audio', sid + '.mp3'); total = LEAD + dur(a) + TAIL
    audio.append((a, total))
    if len(pics) == 1: segs.append((pics[0], total))
    else: cut = LEAD + pics[1]; segs += [(pics[0], cut), (pics[2], total - cut)]

cmd, fil = ['ffmpeg', '-loglevel', 'error', '-y'], []
for i, (pic, d) in enumerate(segs):
    L = d + (FADE if i < len(segs) - 1 else 0)
    cmd += ['-loop', '1', '-framerate', str(FPS), '-t', f'{L:.3f}', '-i', os.path.join(HERE, 'pics', pic + '.jpg')]
    n = round(L * FPS)
    zin = i % 2 == 0   # alternate zooming in and out
    z = f"1+0.06*on/{n}" if zin else f"1.06-0.06*on/{n}"
    fil.append(f"[{i}]scale=3872:2160,crop=3840:2160,zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps={FPS},format=yuv420p,setsar=1[v{i}]")
prev, t = 'v0', 0.0
for i in range(1, len(segs)):
    t += segs[i - 1][1]
    fil.append(f'[{prev}][v{i}]xfade=transition=fade:duration={FADE}:offset={t:.3f}[x{i}]'); prev = f'x{i}'
total = sum(d for _, d in segs)
fil.append(f'[{prev}]fade=t=in:st=0:d=0.6,fade=t=out:st={total - 1:.3f}:d=1,scale=out_range=tv,format=yuv420p[vout]')
k = len(segs)
for j, (a, d) in enumerate(audio):
    cmd += ['-i', a]
    fil.append(f'[{k + j}]aresample=48000,aformat=channel_layouts=stereo,adelay={int(LEAD * 1000)}:all=1,apad,atrim=0:{d:.3f}[a{j}]')
fil.append(''.join(f'[a{j}]' for j in range(len(audio))) + f'concat=n={len(audio)}:v=0:a=1,afade=t=out:st={total - 1:.3f}:d=1[aout]')
out = os.path.join(HERE, 'bini-what-is-ai.mp4')
cmd += ['-filter_complex', ';'.join(fil), '-map', '[vout]', '-map', '[aout]', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-preset', 'medium', '-crf', '20',
        '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out]
subprocess.run(cmd, check=True)
print(f'{out}  {total:.1f}s planned')
for (pic, d), s in zip(segs, [sum(x[1] for x in segs[:i]) for i in range(len(segs))]):
    print(f'  {s:6.2f}s  {pic}')
