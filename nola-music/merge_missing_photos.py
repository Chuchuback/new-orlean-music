#!/usr/bin/env python3
"""Merge the 11 missing artist photo records into photo_manifest.json.

Place this file and photo_manifest_additions.json beside photo_manifest.json,
then run: python3 merge_missing_photos.py
"""
from pathlib import Path
import json
import shutil
import sys

folder = Path(__file__).resolve().parent
manifest_path = folder / "photo_manifest.json"
additions_path = folder / "photo_manifest_additions.json"

if not manifest_path.exists():
    sys.exit("Не найден photo_manifest.json. Положите скрипт рядом с манифестом.")
if not additions_path.exists():
    sys.exit("Не найден photo_manifest_additions.json. Положите его рядом со скриптом.")

manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
additions = json.loads(additions_path.read_text(encoding="utf-8"))

required = {"filename", "extension", "url", "page", "credit"}
for artist_id, item in additions.items():
    missing = required - set(item)
    if missing:
        sys.exit(f"В записи {artist_id} отсутствуют поля: {', '.join(sorted(missing))}")

new_ids = [artist_id for artist_id in additions if artist_id not in manifest]
existing_ids = [artist_id for artist_id in additions if artist_id in manifest]

if not new_ids:
    print("Все 11 ID уже есть в photo_manifest.json. Ничего не менял.")
    sys.exit(0)

backup_path = manifest_path.with_suffix(manifest_path.suffix + ".bak")
shutil.copy2(manifest_path, backup_path)

for artist_id in new_ids:
    manifest[artist_id] = additions[artist_id]

manifest_path.write_text(
    json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
    encoding="utf-8"
)

print(f"Добавлено записей: {len(new_ids)}")
print("ID: " + ", ".join(new_ids))
if existing_ids:
    print("Уже существовали, оставлены без изменений: " + ", ".join(existing_ids))
print(f"Резервная копия: {backup_path.name}")
print("Теперь запустите: python3 download_photos.py")
