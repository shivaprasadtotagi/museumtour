"""Source freely licensed Commons photographs of skulls/skeletons and whole animals
for the 20 endoskeleton cabinet entries, with full attribution.
Also writes src/data/endoskeletonPhotos.js.
"""

import json
import sys
import time
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_specimen_photos as base

ROOT = base.ROOT
IMG_DIR = ROOT / "public" / "endoskeleton"
OUT_FILE = ROOT / "src" / "data" / "endoskeletonPhotos.js"

# (key, Commons search phrase for the bone/skull, Commons search phrase for the whole animal)
ENTRIES = [
    ("varanus", "Varanus skeleton", "Varanus monitor lizard"),
    ("iguana", "Iguana skeleton", "Iguana iguana green iguana"),
    ("rabbit", "rabbit skeleton", "Oryctolagus cuniculus rabbit"),
    ("snake", "snake skeleton", "Indian cobra Naja naja"),
    ("perch", "Skeleton of the Common Perch", "Perca fluviatilis perch"),
    ("pigeon", "Columba livia skeleton", "Columba livia rock pigeon"),
    ("dog", "Canis lupus familiaris skeleton", "Canis lupus familiaris dog"),
    ("human", "human skeleton anatomy", "Homo sapiens human"),
    ("crocodile", "Skull of crocodile", "Crocodylus porosus saltwater crocodile"),
    ("horse", "Horse skull", "Equus caballus horse"),
    ("goat", "Goat skull", "Capra aegagrus hircus goat"),
    ("dog-skull", "Canis skull", "Canis lupus familiaris dog"),
    ("duck", "Anas crecca Skull", "Anas platyrhynchos mallard duck"),
    ("sea-turtle", "Cheloniidae skull", "Chelonia mydas green sea turtle"),
    ("four-horned-antelope", "Tetracerus quadricornis skull", "Tetracerus quadricornis four-horned antelope"),
    ("human-skull", "human skull anatomy", "Homo sapiens human"),
    ("porcupine", "Hystrix cristata skull", "Hystrix cristata crested porcupine"),
    ("wild-boar", "Sus scrofa skull", "Sus scrofa wild boar"),
    ("bison", "Bison skull", "Bos gaurus gaur bison"),
    ("pig", "Sus scrofa domesticus skull", "Sus scrofa domesticus pig")
]


def api(params, tries=6):
    url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&" + urllib.parse.urlencode(params)
    for attempt in range(tries):
        d = base.get_json(url)
        if d and "error" not in d:
            return d
        time.sleep(2 + attempt * 2)
    return {}


def find_image(query, exclude=()):
    d = api({
        "generator": "search",
        "gsrsearch": query,
        "gsrnamespace": 6,
        "gsrlimit": 15,
        "prop": "imageinfo",
        "iiprop": "url|extmetadata|mime|size",
        "iiurlwidth": 900
    })
    pages = list((d.get("query", {}).get("pages", {}) or {}).values())
    for p in sorted(pages, key=lambda x: x.get("index", 99)):
        title = p.get("title", "")
        if any(e.lower() in title.lower() for e in exclude):
            continue
        ii = (p.get("imageinfo") or [{}])[0]
        mime = ii.get("mime", "")
        size = ii.get("size", 0)
        if mime not in ("image/jpeg", "image/png", "image/webp") or not (10000 < size < 6_000_000):
            continue
        meta = ii.get("extmetadata", {})
        lic = base.strip_html(meta.get("LicenseShortName", {}).get("value", ""))
        if not any(k in lic for k in ("CC ", "Public domain", "PD-", "CC0")):
            continue
        artist = base.strip_html(meta.get("Artist", {}).get("value", ""))[:140] or "Wikimedia Commons contributor"
        thumb = ii.get("thumburl") or ii.get("url")
        src_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}"
        return {"title": title.replace("File:", ""), "artist": artist, "license": lic,
                "sourceUrl": src_url, "thumb": thumb}
    return None


def download(rec, prefix):
    if not rec:
        return None
    ext = "." + (rec["thumb"].split("?")[0].rsplit(".", 1)[-1].lower() or "jpg")
    if ext not in (".jpg", ".jpeg", ".png", ".webp"):
        ext = ".jpg"
    fname = f"{prefix}{ext}"
    req = base.urllib.request.Request(rec["thumb"], headers={"User-Agent": base.UA})
    body = base.urllib.request.urlopen(req, timeout=45).read()
    (IMG_DIR / fname).write_bytes(body)
    print("OK", prefix, fname, len(body), rec["title"][:60])
    return {
        "src": f"endoskeleton/{fname}",
        "title": rec["title"],
        "artist": rec["artist"],
        "license": rec["license"],
        "sourceUrl": rec["sourceUrl"]
    }


def main():
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    out = {}
    for key, bone_q, animal_q in ENTRIES:
        bone = find_image(bone_q, exclude=("reconstruction", "diagram", "chart", "drawing", "engraving", "stamp", "logo"))
        time.sleep(0.6)
        animal = find_image(animal_q, exclude=("skeleton", "skull", "bone", "fossil", "map", "stamp", "diagram"))
        time.sleep(0.6)
        out[key] = {
            "bone": download(bone, key + "-bone"),
            "animal": download(animal, key + "-animal")
        }
        if not out[key]["bone"] or not out[key]["animal"]:
            print("MISS", key, "bone" if not out[key]["bone"] else "", "animal" if not out[key]["animal"] else "")
    lines = [
        "/* Freely licensed Wikimedia Commons photographs for the endoskeleton cabinets:",
        "   skull/skeleton plates paired with whole-animal reference photographs.",
        "   Generated by scripts/download_endoskeleton_photos.py; context images only,",
        "   not photographs of the departmental specimens. */",
        "export const ENDOSKELETON_PHOTOS = " + json.dumps(out, ensure_ascii=False, indent=2) + ";",
        ""
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print("wrote", OUT_FILE)


if __name__ == "__main__":
    main()
