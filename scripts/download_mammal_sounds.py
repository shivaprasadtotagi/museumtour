"""Download freely licensed mammal vocalizations from Wikimedia Commons and map
them to Mammalia labels in the departmental catalogue, with full attribution.
Where no recording of the exact species exists under a free licence, the record
explicitly notes that the sound is a representative call of a related species.
"""

import json
import sys
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_specimen_photos as base

ROOT = base.ROOT
AUDIO_DIR = ROOT / "public" / "mammal-sounds"
OUT_FILE = ROOT / "src" / "data" / "mammalSounds.js"

# (accession, catalogue label, scientific name, Commons file title, representative note)
MAPPINGS = [
    ("ZM-0375", "Chiroptera (Bat)", "Chiroptera (representative: lesser horseshoe bat, Rhinolophus hipposideros)", "File:Petit rhinolophe.ogg", "Representative bat echolocation call of a lesser horseshoe bat."),
    ("ZM-0386", "Bat", "Chiroptera (representative: lesser horseshoe bat, Rhinolophus hipposideros)", "File:Petit rhinolophe.ogg", "Representative bat echolocation call of a lesser horseshoe bat."),
    ("ZM-0376", "Funambulus", "Funambulus palmarum (Indian three-striped palm squirrel)", "File:A three-striped palm squirrel (Funambulus palmarum) chirping 16January2015.oga", ""),
    ("ZM-0387", "Squirrel", "Funambulus palmarum (Indian three-striped palm squirrel)", "File:A three-striped palm squirrel (Funambulus palmarum) chirping 16January2015.oga", "Representative chirping call of the Indian palm squirrel."),
    ("ZM-0378", "Canis lupus (Wolf / Indian wolf)", "Canis lupus pallipes (Indian wolf)", "File:Wolf howls.ogg", "Representative howl of Canis lupus; the Indian wolf is the South Asian subspecies C. l. pallipes."),
    ("ZM-0389", "Wolf", "Canis lupus pallipes (Indian wolf)", "File:Wolf howls.ogg", "Representative howl of Canis lupus; the Indian wolf is the South Asian subspecies C. l. pallipes."),
    ("ZM-0379", "Herpestes", "Herpestidae (representative: banded mongoose, Mungos mungo)", "File:Segmental-concatenation-of-individual-signatures-and-context-cues-in-banded-mongoose-(Mungos-mungo)-1741-7007-10-97-S1.oga", "Representative mongoose vocalization of a banded mongoose, not the Indian grey/brown mongoose."),
    ("ZM-0385", "Brown mongoose", "Herpestidae (representative: banded mongoose, Mungos mungo)", "File:Segmental-concatenation-of-individual-signatures-and-context-cues-in-banded-mongoose-(Mungos-mungo)-1741-7007-10-97-S1.oga", "Representative mongoose vocalization of a banded mongoose, not the Indian brown mongoose."),
    ("ZM-0390", "Mongoose", "Herpestidae (representative: banded mongoose, Mungos mungo)", "File:Segmental-concatenation-of-individual-signatures-and-context-cues-in-banded-mongoose-(Mungos-mungo)-1741-7007-10-97-S1.oga", "Representative mongoose vocalization of a banded mongoose, not the Indian grey mongoose."),
    ("ZM-0380", "Ursus (Bear)", "Ursidae (representative: brown bear, Ursus arctos)", "File:Bear growl.ogg", "Representative ursid growl from a bear cub; species not specified in the source record."),
    ("ZM-0391", "Bear", "Ursidae (representative: brown bear, Ursus arctos)", "File:Bear growl.ogg", "Representative ursid growl from a bear cub; species not specified in the source record."),
    ("ZM-0381", "Melursus (Sloth bear)", "Melursus ursinus (sloth bear)", "File:Bear growl.ogg", "No freely licensed sloth bear vocalization was located; this is a representative bear (Ursidae) growl, NOT a verified sloth bear recording."),
    ("ZM-0382", "Felis", "Felidae (representative: domestic cat, Felis catus)", "File:Purr (10 sec loopable).ogg", "Representative felid purr recorded from a domestic cat."),
    ("ZM-0392", "Wild cat", "Felidae (representative: domestic cat, Felis catus)", "File:Purr (10 sec loopable).ogg", "Representative felid purr recorded from a domestic cat, not a European wildcat."),
    ("ZM-0384", "Guinea pig", "Cavia porcellus", "File:Guinea Pig Defense Sound.ogg", "")
]


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    unique_titles = list(dict.fromkeys(m[3] for m in MAPPINGS))
    url = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&titles="
           + urllib.parse.quote("|".join(unique_titles))
           + "&prop=imageinfo&iiprop=url|extmetadata|mime|size")
    data = base.get_json(url)
    infos = {p.get("title"): (p.get("imageinfo") or [{}])[0]
             for p in (data or {}).get("query", {}).get("pages", {}).values()}
    out = {}
    cache = {}
    for accession, label, scientific, title, note in MAPPINGS:
        ii = infos.get(title)
        if not ii or not ii.get("url"):
            print("MISSING", title)
            continue
        if title not in cache:
            src_url = ii["url"]
            ext = "." + src_url.split("?")[0].rsplit(".", 1)[-1].lower()
            if ext not in (".ogg", ".oga", ".mp3", ".wav", ".opus"):
                ext = ".ogg"
            fname = f"{accession.lower()}{ext}"
            req = base.urllib.request.Request(src_url, headers={"User-Agent": base.UA})
            body = base.urllib.request.urlopen(req, timeout=60).read()
            (AUDIO_DIR / fname).write_bytes(body)
            cache[title] = f"mammal-sounds/{fname}"
            print("OK", accession, fname, len(body))
        meta = ii.get("extmetadata", {})
        artist = base.strip_html(meta.get("Artist", {}).get("value", "")) or "Wikimedia Commons contributor"
        lic = base.strip_html(meta.get("LicenseShortName", {}).get("value", "")) or "CC BY-SA 4.0"
        desc_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}"
        out[accession] = {
            "label": label,
            "scientific": scientific,
            "src": cache[title],
            "artist": artist,
            "license": lic,
            "sourceUrl": desc_url,
            "note": note
        }
    lines = [
        "/* Freely licensed mammal calls from Wikimedia Commons, mapped to Mammalia labels.",
        "   Generated by scripts/download_mammal_sounds.py. Representative calls are noted;",
        "   recordings are reference field recordings, not sounds from physical specimens. */",
        "export const MAMMAL_SOUNDS = " + json.dumps(out, ensure_ascii=False, indent=2) + ";",
        ""
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print("wrote", OUT_FILE, len(out), "mammal sound records")


if __name__ == "__main__":
    main()
