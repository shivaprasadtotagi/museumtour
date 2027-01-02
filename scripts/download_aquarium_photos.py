"""Download freely licensed Commons photographs for the college aquarium's six species."""

import json
import sys
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_specimen_photos as base

ROOT = base.ROOT
IMG_DIR = ROOT / "public" / "aquarium"
OUT_FILE = ROOT / "src" / "data" / "aquariumPhotos.js"

FILES = {
    "goldfish": "File:Carassius auratus auratus (goldfish) 2.jpg",
    "iridescent-shark": "File:Aquarium tropical de Pierrefitte-Nestalas 03082018 Pangasianodon hypophthalmus 1.jpg",
    "threespot-gourami": "File:Three-spot gourami in an aquarium.jpg",
    "red-widow-tetra": "File:Gymnocorymbus ternetzi naranja.jpg",
    "freshwater-angelfish": "File:Pterophyllum scalare (freshwater angelfish) 1 (15719206915).jpg",
    "marble-angelfish": "File:Angelfish - Marble (Pterophyllum scalare).jpg"
}


def main():
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    url = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&titles="
           + urllib.parse.quote("|".join(FILES.values()))
           + "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=900")
    data = base.get_json(url)
    by_title = {p.get("title"): (p.get("imageinfo") or [{}])[0]
                for p in (data or {}).get("query", {}).get("pages", {}).values()}
    out = {}
    for key, title in FILES.items():
        ii = by_title.get(title)
        if not ii or not ii.get("url"):
            print("MISSING", title)
            continue
        thumb = ii.get("thumburl") or ii["url"]
        ext = "." + thumb.split("?")[0].rsplit(".", 1)[-1].lower()
        if ext not in (".jpg", ".jpeg", ".png", ".webp"):
            ext = ".jpg"
        fname = key + ext
        req = base.urllib.request.Request(thumb, headers={"User-Agent": base.UA})
        body = base.urllib.request.urlopen(req, timeout=45).read()
        (IMG_DIR / fname).write_bytes(body)
        meta = ii.get("extmetadata", {})
        artist = base.strip_html(meta.get("Artist", {}).get("value", ""))[:140] or "Wikimedia Commons contributor"
        lic = base.strip_html(meta.get("LicenseShortName", {}).get("value", "")) or "CC BY-SA 4.0"
        src_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}"
        out[key] = {"src": f"aquarium/{fname}", "title": title.replace("File:", ""),
                    "artist": artist, "license": lic, "sourceUrl": src_url}
        print("OK", key, fname, len(body), lic)
    lines = [
        "/* Freely licensed Wikimedia Commons photographs for the college aquarium species. */",
        "export const AQUARIUM_PHOTOS = " + json.dumps(out, ensure_ascii=False, indent=2) + ";",
        ""
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")


if __name__ == "__main__":
    main()
