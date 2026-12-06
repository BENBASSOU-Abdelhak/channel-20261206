"""Synthesize simple 8-bit style sound effects into public/sfx/chip-*.wav."""
import numpy as np, wave
from pathlib import Path
SR = 44100
OUT = Path(__file__).resolve().parent.parent / "public" / "sfx"

def sq(freq, dur, duty=0.5, vol=0.35):
    t = np.arange(int(SR*dur))/SR
    f = np.broadcast_to(np.asarray(freq, dtype=float), t.shape) if np.ndim(freq) else np.full(t.shape, float(freq))
    ph = np.cumsum(f)/SR
    return vol*np.where((ph % 1) < duty, 1.0, -1.0)

def noise(dur, vol=0.3, step=1):
    n = np.repeat(np.random.uniform(-1,1,int(SR*dur)//step+1), step)[:int(SR*dur)]
    return vol*n

def env(x, a=0.005, r=0.05):
    n=len(x); e=np.ones(n); A=int(SR*a); R=int(SR*r)
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[-R:]*=np.linspace(1,0,R)
    return x*e

def sil(d): return np.zeros(int(SR*d))
def sweep(f0,f1,dur): return np.linspace(f0,f1,int(SR*dur))

def save(name, x):
    x = np.clip(x, -1, 1); d = (x*32767).astype(np.int16)
    with wave.open(str(OUT/f"chip-{name}.wav"),"wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())

np.random.seed(7)
save("dial", np.concatenate([env(sq(f,0.07)) if i%2==0 else sil(0.04) for i,f in enumerate([1209,0,1336,0,1477,0,1209])]))
ring = np.concatenate([env(sq(np.where((np.arange(int(SR*0.35))//1500)%2==0,880,660),0.35,vol=0.25),r=0.02), sil(0.15)])
save("ring", np.concatenate([ring, ring]))
save("click", env(sq(1800,0.03),r=0.02))
save("scratch", env(sq(sweep(900,120,0.35),0.35,duty=0.25),r=0.08))
save("whoosh", env(noise(0.3,0.25,step=4)*np.linspace(0.2,1,int(SR*0.3)),a=0.05,r=0.15))
save("poof", env(noise(0.25,0.3,step=8),r=0.2) + env(sq(sweep(600,1200,0.25),0.25,vol=0.15),r=0.1))
yip = lambda: env(sq(sweep(700,380,0.11),0.11,duty=0.3,vol=0.4),r=0.03)
save("bark", np.concatenate([yip(), sil(0.08), yip()]))
save("murmur", np.concatenate([env(sq(np.random.choice([180,200,220,240]),0.06,duty=0.4,vol=0.12)) for _ in range(30)]))
step_ = lambda: env(noise(0.04,0.35,step=20),r=0.03)
save("steps", np.concatenate([np.concatenate([step_(), sil(0.18)]) for _ in range(4)]))
save("door", env(sq(sweep(140,60,0.18),0.18,vol=0.5),r=0.1) + env(noise(0.18,0.2,step=30),r=0.15))
save("erase", np.concatenate([env(sq(f,0.06,duty=0.125,vol=0.3)) for f in [1568,1319,1047,880,659,523,392,262]]))
sn = lambda: env(noise(0.06,0.25,step=2),a=0.01,r=0.03)
save("sniff", np.concatenate([np.concatenate([sn(), sil(0.07)]) for _ in range(6)]))
save("pop", env(sq(sweep(400,1400,0.06),0.06,vol=0.3),r=0.02))
save("coin", np.concatenate([env(sq(988,0.07)), env(sq(1319,0.25),r=0.2)]))
print(sorted(p.name for p in OUT.glob("chip-*.wav")))
