#!/usr/bin/env python3
"""Find musician photos through general image search, fill manifests, then optionally download.

Run from repository root:
  python3 tools/populate_photo_manifests.py --download

The artist roster is read from each branch's photos/README.txt, not duplicated here.
"""
from __future__ import annotations

import argparse
import csv
import html
import json
import re
import sys
import time
import unicodedata
from pathlib import Path
from urllib.parse import quote, urlencode, urlsplit
from html.parser import HTMLParser
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import subprocess

ROOT = Path(__file__).resolve().parents[1]
BRANCHES_CONFIG = json.loads((ROOT / "tools" / "branches.json").read_text(encoding="utf-8"))["branches"]
BRANCHES = tuple(item["folder"] for item in BRANCHES_CONFIG if item.get("roster"))
DOWNLOAD_BRANCHES = tuple(item["folder"] for item in BRANCHES_CONFIG if item.get("download_script"))
API = "https://commons.wikimedia.org/w/api.php"
USER_AGENT = "NOLAMusicGuide/1.3 (educational music-history project; contact via GitHub)"
ACCEPTED_LICENSES = (
    "cc0", "cc by", "cc by-sa", "public domain", "public domain mark",
    "pd-old", "pd-art", "pd-japan", "free art license",
)
BLOCKED_LICENSES = ("cc by-nc", "cc by-nd", "non-commercial", "noncommercial", "no derivatives")
BAD_TITLE = re.compile(
    r"(album|vinyl|2lp|record.?cover|cd.?cover|discography|lyrics|songs?.?and.?albums|musiccircle|genius|apple.?music|amazon.?music|premium.?high.?res|stock.?photo|watermark|"
    r"getty|alamy|shutterstock|istock|dreamstime|ebay|mercari|yahoo.?auction|discogs|artstation|deviantart|fan.?art|auction|"
    r"logo|poster|flyer|advert|sheet.?music|score|book.?cover|stamp|ticket|screenshot.?of.?website)",
    re.I,
)
STOP = {
    "the", "and", "band", "group", "jazz", "musician", "singer", "pianist",
    "trio", "quartet", "quintet", "ensemble", "orchestra", "sessions",
    "project", "jr", "senior",
}

def plain(value: str) -> str:
    value = re.sub(r"<[^>]*>", " ", value or "")
    return re.sub(r"\s+", " ", html.unescape(value)).strip()

def normalize(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = "".join(ch for ch in value if not unicodedata.combining(ch))
    return re.sub(r"[^a-z0-9]+", " ", value.casefold()).strip()

def name_tokens(value: str) -> list[str]:
    return [t for t in normalize(value).split() if len(t) > 1 and t not in STOP]

def roster(branch: str):
    readme = ROOT / branch / "photos" / "README.txt"
    pattern = re.compile(r"^\s*([a-z0-9_-]+)\s*[—–-]\s*(.*?)\s*/\s*(.*?)\s*$")
    for line in readme.read_text(encoding="utf-8").splitlines():
        m = pattern.match(line)
        if m:
            artist_id, native, english = m.groups()
            # Skip the human-readable table header (id — name / name).
            if artist_id.casefold() in {"id", "artist", "artist_id"}:
                continue
            if native.strip().casefold() in {"name", "имя"}:
                continue
            yield artist_id, native.strip(), english.strip()

class BingImageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.items = []

    def handle_starttag(self, tag, attrs):
        if tag != "a":
            return
        attrs = dict(attrs)
        if "iusc" not in attrs.get("class", "").split() or not attrs.get("m"):
            return
        try:
            item = json.loads(html.unescape(attrs["m"]))
        except (ValueError, TypeError):
            return
        image_url = item.get("murl", "")
        if not image_url.startswith(("https://", "http://")):
            return
        title = plain(item.get("t", "")) or image_url.rsplit("/", 1)[-1]
        self.items.append({
            "title": title,
            "categories": [],
            "imageinfo": [{
                "url": image_url,
                "thumburl": image_url,
                "width": int(item.get("w") or 0),
                "height": int(item.get("h") or 0),
                "source_page": item.get("purl", "") or image_url,
                "extmetadata": {
                    "Artist": {"value": plain(item.get("desc", "")) or "Источник изображения"},
                    "ImageDescription": {"value": title + " " + plain(item.get("desc", ""))},
                    "LicenseShortName": {"value": "не проверялась"},
                },
            }],
        })


def api_search(term: str) -> list[dict]:
    """Search Wikimedia Commons file namespace and return full attribution metadata."""
    params = {
        "action": "query",
        "generator": "search",
        "gsrsearch": term,
        "gsrnamespace": 6,
        "gsrlimit": 30,
        "prop": "imageinfo|categories",
        "iiprop": "url|size|extmetadata",
        "iiurlwidth": 1200,
        "cllimit": 30,
        "format": "json",
        "formatversion": 2,
    }
    params["maxlag"] = 5
    request = Request(
        API + "?" + urlencode(params),
        headers={"User-Agent": USER_AGENT, "Accept": "application/json"},
    )
    wait = 5
    for attempt in range(6):
        try:
            with urlopen(request, timeout=20) as response:
                data = json.loads(response.read().decode("utf-8"))
            break
        except HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt == 5:
                raise
            retry_after = exc.headers.get("Retry-After", "") if exc.headers else ""
            pause = int(retry_after) if retry_after.isdigit() else wait
            print(f"    Commons HTTP {exc.code}; retry in {pause}s ({attempt + 1}/5)")
            time.sleep(pause)
            wait = min(wait * 2, 60)
        except URLError:
            if attempt == 5:
                raise
            time.sleep(wait)
            wait = min(wait * 2, 60)
    else:
        return []
    pages = data.get("query", {}).get("pages", [])
    results = []
    for page in pages:
        info = (page.get("imageinfo") or [{}])[0]
        if not info:
            continue
        page["categories"] = page.get("categories") or []
        info["source_page"] = info.get("descriptionurl", "")
        results.append({
            "title": page.get("title", ""),
            "categories": page["categories"],
            "imageinfo": [info],
        })
    return results

def licence_name(meta: dict) -> str | None:
    name = plain(meta.get("LicenseShortName", {}).get("value", ""))
    low = name.casefold()
    if not name or any(term in low for term in BLOCKED_LICENSES):
        return None
    if any(term in low for term in ACCEPTED_LICENSES):
        return name
    # Some Commons PD templates have no LicenseShortName, but declare usage terms.
    usage = plain(meta.get("UsageTerms", {}).get("value", ""))
    if "public domain" in usage.casefold():
        return usage
    return None

def score_candidate(native: str, english: str, page: dict, info: dict) -> tuple[float, str]:
    meta = info.get("extmetadata", {})
    title = normalize(page.get("title", "").removeprefix("File:"))
    desc = normalize(plain(meta.get("ImageDescription", {}).get("value", "")))
    cats = normalize(" ".join(c.get("title", "") for c in page.get("categories", [])))
    # Verify the artist against the file title/description, not merely a broad category.
    identity_text = " ".join((title, desc))
    scores = []
    matched_terms = []
    for alias in (english, native):
        tokens = name_tokens(alias)
        if not tokens:
            continue
        hits = [t for t in tokens if t in identity_text]
        title_hits = [t for t in tokens if t in title]
        exact_phrase = normalize(alias)
        score = len(hits) / max(1, len(tokens))
        if exact_phrase and exact_phrase in title:
            score = 1.0
        if len(tokens) == 1 and not title_hits:
            score = 0.0
        scores.append(score)
        matched_terms.extend(hits)
    return (max(scores, default=0.0), ", ".join(sorted(set(matched_terms))))

def candidate_entry(page: dict, info: dict, licence: str, score: float) -> dict | None:
    title = page.get("title", "")
    filename = title.removeprefix("File:")
    suffix = Path(urlsplit(info.get("url", "")).path).suffix.lower().lstrip(".")
    if suffix == "jpeg":
        suffix = "jpg"
    if suffix not in {"jpg", "png", "webp"}:
        suffix = Path(filename).suffix.lower().lstrip(".")
    if suffix == "jpeg":
        suffix = "jpg"
    if suffix not in {"jpg", "png", "webp"}:
        suffix = "jpg"
    if not Path(filename).suffix:
        filename = filename + "." + suffix
    if suffix not in {"jpg", "png", "webp"} or BAD_TITLE.search(filename):
        return None
    width = info.get("width", 0)
    height = info.get("height", 0)
    # Some image-search providers omit dimensions; let the downloader's
    # MIME-type and minimum-size checks reject unusable results instead.
    if width and height and max(width, height) < 300:
        return None
    meta = info.get("extmetadata", {})
    author = plain(meta.get("Artist", {}).get("value", ""))
    if not author:
        author = plain(meta.get("Credit", {}).get("value", ""))
    url = info.get("thumburl") or info.get("url")
    if not url:
        return None
    page_url = info.get("source_page") or info.get("descriptionurl") or info.get("url")
    if not page_url or not author or not licence:
        return None
    return {
        "filename": filename,
        "extension": suffix,
        "url": url,
        "page": page_url,
        "credit": f"{author} · {licence}",
    }

def find_photo(native: str, english: str):
    # Search name variants plus portrait/jazz context. Commons often indexes
    # musician portraits under event, archive, or photographer descriptions.
    queries = []
    # Search Commons only. Each candidate must expose an accepted free
    # license and attribution metadata; no stock, auction, fan-art or cover sites.
    for term in (
        f'"{english}"',
        f'"{english}" portrait',
        f'"{native}"',
    ):
        term = term.strip()
        if term and term not in queries:
            queries.append(term)
    best = None
    seen = set()
    # Query Commons sequentially to respect its API rate limits. Retry 429/5xx
    # in api_search; stop once a fully verified name match is found.
    for term in queries:
        try:
            pages = api_search(term)
        except Exception as exc:
            print(f"    Commons search error for {term!r}: {exc}")
            continue
        print(f"    Commons search {term!r}: {len(pages)} results")
        for page in pages:
            title = page.get("title", "")
            if title in seen:
                continue
            seen.add(title)
            imageinfo = page.get("imageinfo") or []
            if not imageinfo:
                continue
            info = imageinfo[0]
            licence = licence_name(info.get("extmetadata", {}))
            if not licence:
                continue
            score, matched = score_candidate(native, english, page, info)
            entry = candidate_entry(page, info, licence, score)
            if entry is None or score < 0.72:
                continue
            candidate_text = (title + " " + plain(info.get("extmetadata", {}).get("ImageDescription", {}).get("value", "")) + " " + entry.get("page", "")).casefold()
            if BAD_TITLE.search(candidate_text):
                continue
            candidate = (score, matched, entry)
            if best is None or candidate[0] > best[0]:
                best = candidate
        if best and best[0] >= 1.0:
            break
        time.sleep(1.5)
    return best

def populate():
    all_report = []
    for branch in BRANCHES:
        manifest_path = ROOT / branch / "photo_manifest.json"
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        artists = list(roster(branch))
        print(f"\n{branch}: {len(artists)} artists, {len(manifest)} existing manifest entries")
        for number, (artist_id, native, english) in enumerate(artists, 1):
            if artist_id in manifest:
                existing = manifest[artist_id]
                if isinstance(existing, dict) and existing.get("skip") is True:
                    all_report.append([branch, artist_id, english, "intentionally skipped", "", ""])
                    print("    skip=true — намеренно пропущено, запись не меняю")
                else:
                    all_report.append([branch, artist_id, english, "already existed", "", existing.get("page", "") if isinstance(existing, dict) else ""])
                continue
            print(f"[{number}/{len(artists)}] {artist_id}: {english}")
            match = find_photo(native, english)
            if match:
                confidence, matched, entry = match
                manifest[artist_id] = entry
                status = "added"
                all_report.append([branch, artist_id, english, status, f"{confidence:.2f}", entry["page"]])
                print(f"    {status}: {entry['filename']} (score {confidence:.2f}; {matched})")
            else:
                all_report.append([branch, artist_id, english, "not-found-with-accepted-license", "", ""])
                print("    подходящее изображение не найдено в результатах поиска")
            manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{branch}: манифест теперь {len(manifest)} / {len(artists)}")
    report_path = ROOT / "tools" / "photo_manifest_report.csv"
    report_path.parent.mkdir(exist_ok=True)
    with report_path.open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["branch", "id", "artist", "status", "match_score", "source_page"])
        writer.writerows(all_report)
    return all_report

def download_all():
    failed = []
    for branch in DOWNLOAD_BRANCHES:
        print(f"\n===== downloading {branch} =====")
        result = subprocess.run([sys.executable, "download_photos.py"], cwd=ROOT / branch)
        if result.returncode:
            failed.append(branch)
    report = ROOT / "tools" / "photo_download_status.txt"
    if failed:
        report.write_text(
            "Some photo downloads need attention in: " + ", ".join(failed) +
            "\\nSee the workflow log for individual artist IDs and HTTP errors.\\n",
            encoding="utf-8"
        )
        print("Some downloads failed; preserving successful files and manifests: " + ", ".join(failed))
    else:
        report.write_text("All photo downloaders completed successfully.\\n", encoding="utf-8")
        print("All photo downloaders completed successfully.")
    # Do not fail the job for individual bad URLs: commit all successful downloads and manifests.
    return 0

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--download", action="store_true", help="после заполнения манифестов скачать файлы для всех веток из tools/branches.json")
    args = parser.parse_args()
    populate()
    if args.download:
        return download_all()
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
