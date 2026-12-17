#!/usr/bin/env python3
"""Скачивает фото из photo_manifest.json в папку ./photos/.

Wikimedia Commons ограничивает частоту запросов, поэтому скрипт:
  * делает паузу между файлами;
  * при ответах 429/5xx ждёт и повторяет запрос (до 6 попыток, с нарастающей паузой);
  * пропускает файлы, которые уже скачаны, — его можно запускать сколько угодно раз;
  * пропускает записи {"skip": true} — так помечены картинки, убранные намеренно;
  * в конце пишет, какие файлы не получились и почему.

Запуск:  python3 download_photos.py
"""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
import json
import sys
import time

ROOT = Path(__file__).resolve().parent
PHOTO_DIR = ROOT / "photos"
MANIFEST = ROOT / "photo_manifest.json"

USER_AGENT = ("NOLAMusicGuide/1.2 (https://chuchuback.github.io/new-orlean-music/; "
              "personal educational project)")
COMMONS_WIDTH = 900         # Commons охотнее отдаёт уменьшенные копии, чем оригиналы
PAUSE_BETWEEN_FILES = 2.0   # секунд между файлами
TRIES = 6                   # попыток на файл
FIRST_WAIT = 10             # первая пауза после отказа, дальше удваивается
MAX_WAIT = 120


class Fatal(Exception):
    """Ошибка, которую повтор не исправит (например, файла нет)."""


def commons_thumb(url):
    """Ссылку Special:FilePath без размера превращаем в уменьшенную копию (?width=900)."""
    parts = urlsplit(url)
    if parts.netloc.endswith("wikimedia.org") and "Special:FilePath" in parts.path and "width=" not in parts.query:
        return url + ("&" if parts.query else "?") + f"width={COMMONS_WIDTH}"
    return url


def fetch(url):
    url = commons_thumb(url)
    wait = FIRST_WAIT
    for attempt in range(1, TRIES + 1):
        try:
            with urlopen(Request(url, headers={"User-Agent": USER_AGENT}), timeout=60) as response:
                return response.read(), response.headers.get("Content-Type", "")
        except HTTPError as exc:
            if exc.code == 403:
                raise Fatal("HTTP 403 — сайт не разрешает скачивать этот файл скриптом")
            if exc.code in (400, 404, 410):
                raise Fatal(f"HTTP {exc.code} — файл не найден, проверьте filename/url этой записи в photo_manifest.json")
            if attempt == TRIES:
                raise
            retry_after = exc.headers.get("Retry-After", "") if exc.headers else ""
            pause = int(retry_after) if retry_after.isdigit() else wait
            print(f"   HTTP {exc.code}: Commons просит подождать, пауза {pause} с (попытка {attempt}/{TRIES - 1})")
        except (URLError, TimeoutError, ConnectionError) as exc:
            if attempt == TRIES:
                raise
            pause = wait
            print(f"   нет ответа ({exc}), пауза {pause} с (попытка {attempt}/{TRIES - 1})")
        time.sleep(pause)
        wait = min(wait * 2, MAX_WAIT)


def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    PHOTO_DIR.mkdir(exist_ok=True)
    ok, failed, skipped = 0, [], []
    items = list(manifest.items())
    for n, (artist_id, item) in enumerate(items, 1):
        # Запись {"skip": true} — картинку убрали намеренно: не скачиваем
        # и не ищем замену. Своё фото можно положить в photos/<id>.jpg вручную.
        if item.get("skip") or not item.get("url"):
            skipped.append(artist_id)
            continue
        target = PHOTO_DIR / f"{artist_id}.{item.get('extension', 'jpg')}"
        if target.exists() and target.stat().st_size > 1024:
            ok += 1
            continue
        print(f"[{n}/{len(items)}] {artist_id} …")
        try:
            data, content_type = fetch(item["url"])
            if not content_type.startswith("image/") or len(data) < 1024:
                raise Fatal(f"пришла не картинка: {content_type or 'без типа'}, {len(data)} байт")
            target.write_bytes(data)
            print(f"   готово: {target.name} ({len(data):,} байт)")
            ok += 1
        except Exception as exc:  # noqa: BLE001 — нужен понятный итог по каждому файлу
            failed.append((artist_id, str(exc)))
            print(f"   НЕ ПОЛУЧИЛОСЬ: {exc}", file=sys.stderr)
        time.sleep(PAUSE_BETWEEN_FILES)

    print(f"\nГотово: {ok} из {len(manifest) - len(skipped)} фото лежат в папке photos.")
    if skipped:
        print("Пропущены намеренно (skip): " + ", ".join(skipped))
    if failed:
        print("Не скачались:")
        for artist_id, why in failed:
            print(f"  {artist_id}: {why}")
        print("Если причина — HTTP 429/5xx или нет ответа, просто запустите скрипт ещё раз через пару минут.")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
