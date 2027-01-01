"""Downsample 24-bit 44.1/48 kHz bird-call WAVs to 16-bit ~16 kHz mono.
Keeps bird calls clear while cutting audio payload from ~82 MB to ~18 MB
so playback starts quickly and the site stays responsive.
"""

import glob
import os
import struct
import wave

DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "bird-sounds")


def convert(path, target_rate=16000):
    with wave.open(path, "rb") as w:
        if w.getsampwidth() != 3 or w.getnchannels() != 1:
            return None
        rate = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    factor = max(1, round(rate / target_rate))
    triples = [int.from_bytes(raw[i:i + 3], "little", signed=True) for i in range(0, len(raw) - 2, 3)]
    out = bytearray()
    for i in range(0, len(triples), factor):
        block = triples[i:i + factor]
        avg = sum(block) // len(block)
        s16 = max(-32768, min(32767, avg >> 8))
        out.extend(struct.pack("<h", s16))
    tmp = path + ".tmp"
    with wave.open(tmp, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(rate // factor)
        w.writeframes(bytes(out))
    os.replace(tmp, path)
    return len(out)


def main():
    files = sorted(glob.glob(os.path.join(DIR, "*.wav")))
    before = sum(os.path.getsize(f) for f in files)
    for f in files:
        convert(f)
    after = sum(os.path.getsize(f) for f in files)
    print(f"Optimized {len(files)} WAVs: {before/1e6:.1f} MB -> {after/1e6:.1f} MB")


if __name__ == "__main__":
    main()
