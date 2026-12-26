#!/usr/bin/env python3
"""Pre-generate mono MP3 pronunciation clips using Piper TTS + lameenc."""

import argparse
from concurrent.futures import ProcessPoolExecutor, as_completed
import json
import os
from pathlib import Path
import re
import sys
import time

try:
    from piper_tts import PiperVoice, SynthesisConfig
except ImportError:
    from piper import PiperVoice, SynthesisConfig

import lameenc

_WORKER_VOICE = None


def clean_for_tts(text: str) -> str:
    cleaned = str(text or "").strip()
    cleaned = cleaned.replace("’", "'").replace("‘", "'")
    cleaned = cleaned.replace("“", '"').replace("”", '"')
    cleaned = cleaned.replace("—", ", ").replace("–", ", ")
    cleaned = cleaned.replace(" / ", ", ")
    cleaned = re.sub(r"\s+", " ", cleaned)
    return cleaned.strip()


def _init_worker(model_path: str) -> None:
    global _WORKER_VOICE
    _WORKER_VOICE = PiperVoice.load(model_path)


def _synthesize_one(args: tuple[str, str, str, int, bool]) -> tuple[str, int, str]:
    phrase_hash, text, out_dir, bitrate, force = args
    dest = Path(out_dir) / phrase_hash[:2] / f"{phrase_hash}.mp3"
    if not force and dest.exists() and dest.stat().st_size > 400:
        return (phrase_hash, dest.stat().st_size, "skipped")

    clean_text = clean_for_tts(text)
    if not clean_text:
        raise ValueError(f"Empty TTS text for hash {phrase_hash}")

    word_count = len(re.findall(r"[A-Za-z0-9']+", clean_text))
    length_scale = 1.06 if word_count <= 2 else 1.00
    syn_config = SynthesisConfig(length_scale=length_scale, volume=0.95, normalize_audio=True)

    sample_rate = None
    pcm_parts: list[bytes] = []

    for i, chunk in enumerate(_WORKER_VOICE.synthesize(clean_text, syn_config=syn_config)):
        if sample_rate is None:
            sample_rate = int(chunk.sample_rate)
            # 100ms leading silence so iPhone speaker/Bluetooth never clips the first consonant
            lead_samples = int(sample_rate * 0.10)
            pcm_parts.append(b"\x00\x00" * lead_samples)
        elif i > 0:
            gap_samples = int(sample_rate * 0.18)
            pcm_parts.append(b"\x00\x00" * gap_samples)

        pcm_parts.append(chunk.audio_int16_bytes)

    if sample_rate is None or len(pcm_parts) < 2:
        raise RuntimeError(f"Piper returned no audio for {phrase_hash}: {text!r}")

    # 80ms trailing silence
    trail_samples = int(sample_rate * 0.08)
    pcm_parts.append(b"\x00\x00" * trail_samples)
    pcm_data = b"".join(pcm_parts)

    encoder = lameenc.Encoder()
    encoder.set_bit_rate(bitrate)
    encoder.set_in_sample_rate(sample_rate)
    encoder.set_channels(1)
    encoder.set_quality(2)
    encoder.silence()
    mp3_bytes = encoder.encode(pcm_data) + encoder.flush()

    if len(mp3_bytes) <= 400:
        raise RuntimeError(f"Generated MP3 too small ({len(mp3_bytes)} bytes) for {phrase_hash}: {text!r}")

    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = dest.with_suffix(f".mp3.tmp.{os.getpid()}")
    tmp_path.write_bytes(mp3_bytes)
    os.replace(tmp_path, dest)
    return (phrase_hash, len(mp3_bytes), "generated")


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate English pronunciation MP3s with Piper TTS.")
    parser.add_argument("--phrases", required=True, help="Path to phrases JSON from extract-english-phrases.mjs")
    parser.add_argument("--model", required=True, help="Path to Piper .onnx model file")
    parser.add_argument("--out-dir", required=True, help="Output directory (e.g., ./audio)")
    parser.add_argument("--workers", type=int, default=2, help="Number of worker processes")
    parser.add_argument("--bitrate", type=int, default=32, help="MP3 bitrate in kbps")
    parser.add_argument("--voice-name", default="en_US-amy-medium", help="Voice name recorded in manifest.json")
    parser.add_argument("--voices", default="", help="Optional comma-separated voice list for manifest metadata")
    parser.add_argument("--manifest-version", type=int, default=2, help="Manifest version number for cache-busting")
    parser.add_argument("--parity", choices=("all", "even", "odd"), default="all", help="Filter entries by last hash hex digit parity")
    parser.add_argument("--force", action="store_true", help="Overwrite existing MP3 files instead of skipping")
    parser.add_argument("--start", type=int, default=0, help="Start index in phrases list (inclusive)")
    parser.add_argument("--end", type=int, default=0, help="End index in phrases list (exclusive, 0 = end)")
    parser.add_argument("--limit", type=int, default=0, help="Optional limit for smoke testing (0 = all)")
    parser.add_argument("--skip-manifest", action="store_true", help="Do not write manifest.json")
    args = parser.parse_args()

    phrases_path = Path(args.phrases)
    model_path = str(Path(args.model).resolve())
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    if not Path(model_path).exists():
        print(f"Model file not found: {model_path}", file=sys.stderr)
        return 1

    entries = json.loads(phrases_path.read_text(encoding="utf-8"))
    if args.parity == "even":
        entries = [e for e in entries if int(e["hash"][-1], 16) % 2 == 0]
    elif args.parity == "odd":
        entries = [e for e in entries if int(e["hash"][-1], 16) % 2 == 1]
    entries = entries[args.start : args.end if args.end > 0 else None]
    if args.limit > 0:
        entries = entries[: args.limit]

    total = len(entries)
    print(f"Starting synthesis: {total} phrases (parity={args.parity}, range {args.start}..{args.end or 'end'}, force={args.force}), workers={args.workers}, bitrate={args.bitrate}kbps, voice={args.voice_name}", flush=True)
    start = time.time()

    tasks = [(entry["hash"], entry["text"], str(out_dir), args.bitrate, args.force) for entry in entries]
    generated = 0
    skipped = 0
    total_bytes = 0

    if args.workers <= 1:
        _init_worker(model_path)
        for idx, task in enumerate(tasks, 1):
            _, size, status = _synthesize_one(task)
            total_bytes += size
            if status == "generated":
                generated += 1
            else:
                skipped += 1
            if idx % 250 == 0 or idx == total:
                elapsed = time.time() - start
                print(f"[{idx}/{total}] generated={generated} skipped={skipped} elapsed={elapsed:.1f}s", flush=True)
    else:
        with ProcessPoolExecutor(
            max_workers=args.workers,
            initializer=_init_worker,
            initargs=(model_path,),
        ) as executor:
            futures = [executor.submit(_synthesize_one, task) for task in tasks]
            for idx, fut in enumerate(as_completed(futures), 1):
                _, size, status = fut.result()
                total_bytes += size
                if status == "generated":
                    generated += 1
                else:
                    skipped += 1
                if idx % 250 == 0 or idx == total:
                    elapsed = time.time() - start
                    print(f"[{idx}/{total}] generated={generated} skipped={skipped} elapsed={elapsed:.1f}s", flush=True)

    # Verify every phrase exists and is > 400 bytes
    missing = []
    valid_hashes = []
    for entry in entries:
        h = entry["hash"]
        mp3_path = out_dir / h[:2] / f"{h}.mp3"
        if not mp3_path.exists() or mp3_path.stat().st_size <= 400:
            missing.append((h, entry["text"]))
        else:
            valid_hashes.append(h)

    if missing:
        print(f"ERROR: {len(missing)} missing or invalid MP3 files (first 5: {missing[:5]})", file=sys.stderr)
        return 1

    valid_hashes.sort()
    if not args.skip_manifest:
        manifest = {
            "v": args.manifest_version,
            "voice": args.voice_name,
            "bitrate": args.bitrate,
            "count": len(valid_hashes),
        }
        voice_list = [v.strip() for v in args.voices.split(",") if v.strip()]
        if voice_list:
            female_count = sum(1 for h in valid_hashes if int(h[-1], 16) % 2 == 0)
            male_count = len(valid_hashes) - female_count
            manifest["voices"] = voice_list
            manifest["femaleCount"] = female_count
            manifest["maleCount"] = male_count
        manifest["hashes"] = valid_hashes
        manifest_path = out_dir / "manifest.json"
        manifest_path.write_text(json.dumps(manifest, separators=(",", ":")) + "\n", encoding="utf-8")
        print(f"Wrote manifest: {manifest_path} ({len(valid_hashes)} hashes, v={args.manifest_version})", flush=True)

    elapsed = time.time() - start
    print(f"Done in {elapsed:.1f}s! total={total} generated={generated} skipped={skipped} size={total_bytes / (1024 * 1024):.2f} MiB", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
