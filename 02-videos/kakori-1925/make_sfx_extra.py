#!/usr/bin/env python3
"""Extra SFX for kakori-1925: train brake screech (metal squeal + rumble). usage: make_sfx_extra.py <sfx_dir>"""
import numpy as np, wave, sys
SR = 48000; out = sys.argv[1]; rng = np.random.default_rng(25)
d = 1.3; x = np.arange(int(SR * d)) / SR
def bp(sig, lo, hi):
    X = np.fft.rfft(sig); f = np.fft.rfftfreq(len(sig), 1 / SR); X[(f < lo) | (f > hi)] = 0; return np.fft.irfft(X, len(sig))
f0 = 2600 - 700 * x / d + 60 * np.sin(2 * np.pi * 7 * x)
squeal = (np.sin(2 * np.pi * np.cumsum(f0) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f0) / SR)) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * x))
env = np.minimum(1, x / 0.08) * np.exp(-np.maximum(0, x - 0.7) * 5)
grind = bp(rng.standard_normal(len(x)), 1500, 6000) * 0.35; rumble = bp(rng.standard_normal(len(x)), 40, 300) * 0.9
y = (squeal * 0.55 + grind) * env + rumble * np.exp(-x * 1.5)
y = y / np.abs(y).max() * 0.708; n = int(0.003 * SR); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
w = wave.open(f'{out}/screech.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
print('screech ok')
