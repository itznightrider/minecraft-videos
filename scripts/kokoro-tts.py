"""Local Kokoro-82M (kokoro-onnx) TTS helper with single-voice and blended-voice support."""

import argparse
import os
import sys

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro


def resolve_voice(voice_spec: str, voices_path: str):
    """Return either a voice ID string or a weighted NumPy style vector for blending."""
    if "," not in voice_spec and ":" not in voice_spec:
        return voice_spec

    voices_data = np.load(voices_path)
    total_weight = 0.0
    blended = None

    for part in voice_spec.split(","):
        part = part.strip()
        if not part:
            continue
        if ":" in part:
            name, weight_str = part.split(":", 1)
            name = name.strip()
            weight = float(weight_str.strip())
        else:
            name = part
            weight = 1.0

        if name not in voices_data:
            raise ValueError(f"Unknown Kokoro voice '{name}' in blend '{voice_spec}'")

        vec = voices_data[name].astype(np.float32)
        blended = vec * weight if blended is None else blended + (vec * weight)
        total_weight += weight

    if blended is None or total_weight <= 0:
        raise ValueError(f"Invalid Kokoro voice blend specification: '{voice_spec}'")

    return blended / total_weight


def main() -> int:
    parser = argparse.ArgumentParser(description="Synthesize speech using local kokoro-onnx.")
    parser.add_argument("--text", default="", help="Text to synthesize")
    parser.add_argument("--text-file", default="", help="Path to text file to synthesize")
    parser.add_argument("--out", required=True, help="Output WAV path")
    parser.add_argument(
        "--voice",
        default="am_michael",
        help="Voice ID (e.g. am_puck) or weighted blend (e.g. am_michael:0.55,am_puck:0.45)",
    )
    parser.add_argument("--speed", type=float, default=1.08, help="Speech rate multiplier")
    parser.add_argument("--lang", default="en-us", help="Phonemizer language code (default: en-us)")
    parser.add_argument(
        "--model-dir",
        default=os.path.join(os.path.expanduser("~"), ".cache", "kokoro-onnx"),
        help="Directory containing kokoro-v1.0.onnx and voices-v1.0.bin",
    )
    args = parser.parse_args()

    text = args.text
    if args.text_file:
        with open(args.text_file, "r", encoding="utf-8") as fh:
            text = fh.read().strip()
    if not text:
        print("Error: --text or --text-file is required", file=sys.stderr)
        return 1

    onnx_path = os.path.join(args.model_dir, "kokoro-v1.0.onnx")
    voices_path = os.path.join(args.model_dir, "voices-v1.0.bin")
    kokoro = Kokoro(onnx_path, voices_path)

    voice_input = resolve_voice(args.voice, voices_path)
    samples, sample_rate = kokoro.create(
        text,
        voice=voice_input,
        speed=args.speed,
        lang=args.lang,
    )

    out_dir = os.path.dirname(os.path.abspath(args.out))
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
    sf.write(args.out, samples, sample_rate)

    duration_sec = len(samples) / float(sample_rate)
    print(f"Kokoro TTS: {args.voice} -> {args.out} ({duration_sec:.2f}s @ {sample_rate}Hz)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
