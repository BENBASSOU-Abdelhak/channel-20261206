"""Transcribe a voiceover with whisperX and save word-level timestamps.

Usage:
  .venv/bin/python scripts/transcribe.py path/to/voiceover.wav [--model small] [--language en]

Writes <input>.words.json next to the audio: a list of
{"word", "start", "end", "score"} (seconds), plus the segment text.
"""
import argparse
import json
from pathlib import Path

import whisperx


def main():
    p = argparse.ArgumentParser()
    p.add_argument("audio")
    p.add_argument("--model", default="small")
    p.add_argument("--language", default=None, help="e.g. en, fr; auto-detect if omitted")
    p.add_argument("--out", default=None)
    a = p.parse_args()

    device, compute_type = "cpu", "int8"
    audio = whisperx.load_audio(a.audio)

    model = whisperx.load_model(a.model, device, compute_type=compute_type, language=a.language)
    result = model.transcribe(audio, batch_size=8)
    lang = result["language"]

    align_model, meta = whisperx.load_align_model(language_code=lang, device=device)
    aligned = whisperx.align(result["segments"], align_model, meta, audio, device,
                             return_char_alignments=False)

    words = [
        {"word": w["word"], "start": w.get("start"), "end": w.get("end"), "score": w.get("score")}
        for seg in aligned["segments"] for w in seg.get("words", [])
    ]
    out = Path(a.out) if a.out else Path(a.audio).with_suffix(".words.json")
    out.write_text(json.dumps({
        "language": lang,
        "text": " ".join(s["text"].strip() for s in aligned["segments"]),
        "words": words,
    }, indent=2, ensure_ascii=False))

    for w in words:
        s = f"{w['start']:.2f}" if w["start"] is not None else "  ?  "
        e = f"{w['end']:.2f}" if w["end"] is not None else "  ?  "
        print(f"{s} -> {e}  {w['word']}")
    print(f"\nSaved {len(words)} words to {out}")


if __name__ == "__main__":
    main()
