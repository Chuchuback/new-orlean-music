#!/usr/bin/env python3
"""Download the curated Wikimedia Commons photo files into ./photos/."""
from pathlib import Path
from urllib.request import Request, urlopen
import json
import sys

ROOT = Path(__file__).resolve().parent
PHOTO_DIR = ROOT / "photos"
MANIFEST = ROOT / "photo_manifest.json"


def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    PHOTO_DIR.mkdir(exist_ok=True)
    ok, failed = 0, []
    for artist_id, item in manifest.items():
        target = PHOTO_DIR / f"{artist_id}.{item['extension']}"
        if target.exists() and target.stat().st_size > 1024:
            ok += 1
            continue
        request = Request(item["url"], headers={"User-Agent": "NOLAMusicArchivePhotoDownloader/1.0 (personal educational project)"})
        try:
            with urlopen(request, timeout=40) as response:
                data = response.read()
                content_type = response.headers.get("Content-Type", "")
            if not content_type.startswith("image/") or len(data) < 1024:
                raise ValueError(f"unexpected response: {content_type}, {len(data)} bytes")
            target.write_bytes(data)
            print(f"Downloaded {artist_id}: {target.name} ({len(data):,} bytes)")
            ok += 1
        except Exception as exc:
            failed.append((artist_id, str(exc)))
            print(f"FAILED {artist_id}: {exc}", file=sys.stderr)
    print(f"\nFinished: {ok}/{len(manifest)} photos available locally.")
    if failed:
        print("Some files could not be downloaded; the website will continue using online Commons URLs.")
        return 1
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
