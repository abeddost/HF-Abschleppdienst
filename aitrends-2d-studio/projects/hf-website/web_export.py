"""web_export.py — turn the rendered loops and stills into website media.

For every Ablauf loop (rendered as L + C seconds, choreography periodic in L):
  1. build a sound track timed to the animation (procedural SFX from audio/sfx.py),
  2. crossfade the last C seconds into the first C, so picture and sound loop seamlessly,
  3. encode a small H.264/AAC MP4 (+faststart) and a WebP poster into the website's public/media.
Stills for the service tiles are converted to WebP.

  .venv/bin/python projects/hf-website/web_export.py
"""
import os, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
STUDIO = os.path.abspath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, os.path.join(STUDIO, "audio"))
from dsp import SR, secs, t_axis, noise, lp, hp, bp, sine, osc, stereo, fade, normalize, place, write_wav, db  # noqa: E402
from sfx import make  # noqa: E402

BUILD = os.path.join(HERE, "build")
OUT = os.path.abspath(os.path.join(STUDIO, "..", "public", "media"))
L, C = 6.0, 1.0                     # loop length, crossfade length (seconds)
TARGET_LUFS = -18.0                 # web playback level, same for every loop
N = secs(L + C)


def bed(x, gain_db):
    """a continuous ambience bed, trimmed/padded to the render length"""
    y = np.zeros((N, 2), np.float32); place(y, x[:N], 0, db(gain_db)); return y


def cue(track, name, at, gain_db, **kw):
    """place a one-shot at `at` (loop time); repeat it one loop later so the crossfade region matches"""
    s = make(name, **kw)
    for t0 in (at, at + L):
        if t0 < L + C: place(track, s, secs(t0), db(gain_db))


def engine(n, seed=3):
    """diesel truck drone: low saw + rumble, slight throb"""
    t = t_axis(n)
    x = lp(osc("saw", 46, n), 260) * 0.6 + lp(noise(n, seed, "brown"), 160) * 1.6
    x = x * (0.85 + 0.15 * np.sin(2 * np.pi * 9 * t))
    tyres = bp(noise(n, seed + 1, "pink"), 300, 1400) * 0.25
    return normalize(stereo(x + tyres, 0, 0.6), -3)


def bird(n, seed=0, f0=3200.0):
    """a short two-note chirp"""
    r = np.random.default_rng(seed); out = np.zeros(n, np.float32)
    for k in range(3):
        a = secs(0.11 * k); m = secs(0.08); t = t_axis(m)
        f = f0 * (1 + 0.25 * (k % 2)) + 900 * t / 0.08
        ph = 2 * np.pi * np.cumsum(f) / SR
        out[a:a + m] += (np.sin(ph) * np.sin(np.pi * t / 0.08) ** 2).astype(np.float32) * (0.7 + 0.3 * r.random())
    return normalize(stereo(out, -0.3), -6)


def sound_for(loop):
    tr = np.zeros((N, 2), np.float32)
    if loop == "a1":                                   # night roadside: rain, hazard relay, the call
        tr += bed(make("rain", dur=L + C, heavy=0.35), -21)
        tr += bed(make("wind", dur=L + C), -30)
        for k in range(6):
            cue(tr, "tick", k + 0.0, -15, pitch=1.0)    # hazard on
            cue(tr, "tick", k + 0.5, -19, pitch=0.8)    # hazard off
        cue(tr, "phonering", 0.15, -22, dur=0.75)
        cue(tr, "carpass", 2.2, -26, dur=3.0)
    elif loop == "a2":                                 # the location is sent
        tr += bed(make("rain", dur=L + C, heavy=0.2), -30)
        cue(tr, "whoosh", 0.55, -20, dur=0.45)
        cue(tr, "pop", 1.0, -9)
        cue(tr, "blip", 1.5, -15)
        cue(tr, "ding", 1.62, -14, dur=1.6)
        cue(tr, "swish", 4.95, -24)
    elif loop == "a3":                                 # driving: engine, tyres, lamps passing
        tr += bed(engine(N), -11)
        tr += bed(make("wind", dur=L + C), -26)
        for k in range(4):
            cue(tr, "whoosh", 0.35 + k * 1.5, -24, dur=0.8, seed=k + 1)
    elif loop == "a4":                                 # dawn at the workshop: calm, birds, success chime
        tr += bed(make("wind", dur=L + C), -27)
        tr += bed(make("city", dur=L + C), -31)
        for at, f in ((0.4, 3300), (2.6, 3900), (4.7, 3500)):
            b = bird(secs(0.4), seed=int(at * 10), f0=f)
            for t0 in (at, at + L):
                if t0 < L + C: place(tr, b, secs(t0), db(-24))
        cue(tr, "ding", 1.45, -17, dur=2.0, pitch=0.75)
        cue(tr, "footstep", 4.25, -26)
    return tr


def loop_audio(tr):
    """out = tr[C:L] ++ crossfade(tr[L:L+C] -> tr[0:C]); then normalise gently"""
    a, x, y = tr[secs(C):secs(L)], tr[secs(L):secs(L + C)], tr[:secs(C)]
    k = np.linspace(0, 1, len(x), dtype=np.float32)[:, None]
    out = np.concatenate([a, x * (1 - k) + y * k])
    peak = np.abs(out).max()
    return out / peak * db(-3) if peak > 0 else out


def to_webp(src, dst, quality=80):
    from PIL import Image
    Image.open(src).convert("RGB").save(dst, "WEBP", quality=quality, method=6)


def ff(*args):
    subprocess.run(["ffmpeg", "-y", "-v", "error", *args], check=True)


def export_loop(name, web):
    raw = os.path.join(BUILD, "loops", f"{name}_raw.mp4")
    wav = os.path.join(BUILD, "loops", f"{name}.wav")
    write_wav(wav, loop_audio(sound_for(name)))
    # level every loop to the same loudness with one fixed gain (keeps the loop seam intact)
    m = subprocess.run(["ffmpeg", "-v", "info", "-i", wav, "-af", "loudnorm=print_format=summary", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs = float(next(l for l in m.splitlines() if "Input Integrated" in l).split(":")[1].split()[0])
    gain = TARGET_LUFS - lufs
    mp4 = os.path.join(OUT, f"{web}.mp4")
    vf = (f"[0:v]trim=start={C}:end={L},setpts=PTS-STARTPTS[a];"
          f"[0:v]trim=start={L}:end={L + C},setpts=PTS-STARTPTS[x];"
          f"[0:v]trim=start=0:end={C},setpts=PTS-STARTPTS[y];"
          f"[x][y]xfade=transition=fade:duration={C}:offset=0[b];"
          f"[a][b]concat=n=2:v=1:a=0,format=yuv420p[v]")
    ff("-i", raw, "-i", wav, "-filter_complex", vf, "-map", "[v]", "-map", "1:a",
       "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-profile:v", "high", "-pix_fmt", "yuv420p",
       "-af", f"volume={gain:.2f}dB,alimiter=limit=0.89", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", "-shortest", mp4)
    png = os.path.join(BUILD, "loops", f"{name}_poster.png")
    ff("-i", mp4, "-frames:v", "1", png)
    to_webp(png, os.path.join(OUT, f"{web}.webp"), 76)
    return mp4


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, web in (("a1", "ablauf-1-anrufen"), ("a2", "ablauf-2-standort"), ("a3", "ablauf-3-anfahrt"), ("a4", "ablauf-4-ziel")):
        p = export_loop(name, web); print("wrote", os.path.relpath(p, STUDIO), f"{os.path.getsize(p) / 1024:.0f} KB")
    # the service tiles now use realistic photos (Higgsfield), not studio stills


if __name__ == "__main__":
    main()
