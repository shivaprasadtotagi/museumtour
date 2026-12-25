"""Second pass: resolve remaining cabinet labels via genus-level GBIF search,
Wikipedia genus articles, and representative accepted species in the same genus.
Only freely licensed Commons photographs are saved. Run after fetch_specimen_photos.py.
"""

import concurrent.futures
import json
import re
import sys
import threading
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_specimen_photos as base

ROOT = base.ROOT
CACHE_FILE = base.CACHE_FILE
OUT_FILE = base.OUT_FILE
IMG_DIR = base.IMG_DIR
BACKBONE = "d7dddbf4-2cf0-4f39-9b2a-bb099caae36c"
LOCK = threading.Lock()

EXTRA_COMMON = {
    "Guinea pig": "Cavia porcellus",
    "Ribbon fish": "Trachipterus",
    "Flatfish": "Pleuronectiformes",
    "Lungfish": "Lepidosiren paradoxa",
    "Striped keelback": "Striped keelback",
    "Hirudinaria": "Hirudinaria",
    "Peripatus spp.": "Peripatus",
}

# Wikipedia alternative titles for group/common names whose scientific article
# title differs from the cabinet wording.
# Verified, animal taxon Wikipedia titles for obscure, obsolete, disambiguated
# or misspelled cabinet labels. Every resulting image is captioned as a
# representative/reference photograph, never as the physical departmental jar.
WIKI_TITLE_OVERRIDES = {
    "Chalina": ["Haliclona", "Chalinidae"],
    "Adamsia": ["Adamsia palliata", "Actiniaria"],
    "Hyalonema": ["Hexactinellida", "Euplectella"],
    "Spongodes": ["Dendronephthya", "Nephtheidae"],
    "Eunice": ["Eunice (polychaete)", "Eunice aphroditois", "Eunicidae"],
    "Hirudinaria": ["Hirudinaria granulosa", "Hirudo medicinalis"],
    "Palaemon": ["Palaemon (shrimp)", "Palaemon elegans", "Palaemon serratus"],
    "Calappa": ["Calappa (crab)", "Calappa philargius", "Calappidae"],
    "Sabella": ["Sabella (polychaete)", "Sabella spallanzanii", "Sabellidae"],
    "Nepa": ["Nepa cinerea", "Nepidae"],
    "Julus": ["Julus", "Julidae", "Cylindroiulus"],
    "Palamnaeus": ["Heterometrus spinifer", "Scorpionidae"],
    "Doris": ["Doris (gastropod)", "Doris verrucosa", "Doridacea"],
    "Cassidaria": ["Cassis", "Cassidae"],
    "Limnea": ["Lymnaea stagnalis", "Lymnaeidae"],
    "Patella": ["Patella (gastropod)", "Patella vulgata", "Patellidae"],
    "Solen": ["Solen (bivalve)", "Solen marginatus", "Solenidae"],
    "Xancus": ["Turbinella pyrum", "Turbinellidae"],
    "Unio": ["Unio (bivalve)", "Unio pictorum", "Unionidae"],
    "Cardium": ["Cardium (bivalve)", "Cerastoderma edule", "Cardiidae"],
    "Echinus": ["Echinus (genus)", "Echinus esculentus", "Echinidae"],
    "Sepia": ["Sepia (genus)", "Sepia officinalis", "Sepiidae"],
    "Mytilus": ["Mytilus (bivalve)", "Mytilus edulis", "Mytilidae"],
    "Rhinobatus": ["Rhinobatos rhinobatos", "Rhinobatos", "Rhinobatidae"],
    "Echeneis": ["Echeneis naucrates", "Echeneidae"],
    "Equula": ["Leiognathus", "Leiognathidae"],
    "Fistularia serrata": ["Fistularia commersonii", "Fistularia"],
    "Amia": ["Amia calva", "Amiidae"],
    "Chanos": ["Chanos chanos", "Chanidae"],
    "Eterogobius": ["Gobiidae", "Exyrias"],
    "Heterogobius": ["Gobiidae", "Exyrias"],
    "Holocentrum": ["Holocentrus", "Holocentridae"],
    "Pristipoma": ["Haemulidae", "Pristipomoides"],
    "Scyllium": ["Scyliorhinus", "Scyliorhinidae"],
    "Zygaena": ["Sphyrna", "Sphyrnidae"],
    "Cacopus": ["Anura", "Microhylidae"],
    "Draco": ["Draco (lizard)", "Draco volans", "Agamidae"],
    "Testudo": ["Testudo (tortoise)", "Testudo graeca", "Testudinidae"],
    "Dryophis": ["Ahaetulla nasuta", "Ahaetulla"],
    "Ophiosaurus": ["Ophisaurus", "Anguidae"],
    "Tropidonotus": ["Natrix natrix", "Natricidae"],
    "Uropeltidae": ["Uropeltis", "Uropeltidae"],
    "Shield-tail snake": ["Uropeltis", "Uropeltidae"],
    "Sea snake": ["Hydrophis platurus", "Hydrophiinae"],
    "Ursus": ["Ursus (genus)", "Ursus arctos", "Ursidae"],
    "Gorgonium": ["Gorgoniidae", "Sea fan"],
    "Synapterus": ["Synaptura"],
    "Synaptura": ["Synaptura"],
    "Uropeltidae": ["Uropeltis ellioti", "Uropeltis woodmasoni"],
    "Shield-tail snake": ["Uropeltis ellioti", "Uropeltis woodmasoni"],
}

ALT_TITLES = {
    "Uropeltidae": ["Uropeltidae", "Shield-tail snake"],
    "Chiroptera": ["Bat", "Chiroptera"],
    "Viperidae": ["Viper", "Viperidae"],
    "Crotalinae": ["Pit viper", "Crotalinae"],
    "Pleuronectiformes": ["Flatfish", "Pleuronectiformes"],
    "Selachimorpha": ["Shark", "Selachimorpha"],
    "Batoidea": ["Ray (fish)", "Batoidea"],
    "Siluriformes": ["Catfish", "Siluriformes"],
    "Cavia porcellus": ["Guinea pig", "Cavia porcellus"],
    "Lepidosiren paradoxa": ["South American lungfish", "Lungfish"],
}


def gbif_genus_key(name):
    q = urllib.parse.quote(name)
    data = base.get_json(
        f"https://api.gbif.org/v1/species/search?q={q}&rank=GENUS&status=ACCEPTED"
        f"&datasetKey={BACKBONE}&limit=10"
    )
    if not data:
        return None
    for r in data.get("results", []):
        if r.get("kingdom") == "Animalia" and (r.get("canonicalName") or "").lower() == name.lower():
            return r.get("key")
    return None


def gbif_species_in_genus(genus_key):
    data = base.get_json(
        f"https://api.gbif.org/v1/species/search?genusKey={genus_key}&rank=SPECIES"
        f"&status=ACCEPTED&datasetKey={BACKBONE}&limit=15"
    )
    if not data:
        return []
    return [r.get("canonicalName") for r in data.get("results", [])
            if r.get("kingdom") == "Animalia" and r.get("canonicalName")]


def save_summary(summary, entry, kind, label=None, representative=None):
    thumb = (summary.get("thumbnail") or {}).get("source")
    original = (summary.get("originalimage") or {}).get("source")
    if not thumb:
        return None
    credit = base.commons_credit(original or thumb)
    if not credit:
        return None
    ext = base.os.path.splitext(urllib.parse.urlparse(thumb).path)[1].lower()
    if ext not in (".jpg", ".jpeg", ".png", ".webp"):
        ext = ".jpg"
    fname = f"{entry['accession'].lower()}{ext}"
    dest = IMG_DIR / fname
    try:
        req = base.urllib.request.Request(thumb, headers={"User-Agent": base.UA})
        with base.urllib.request.urlopen(req, timeout=25) as r:
            data = r.read()
        if len(data) < 1500:
            return None
        dest.write_bytes(data)
    except Exception:
        return None
    return {
        "status": "ok",
        "name": entry["name"],
        "accession": entry["accession"],
        "group": entry["groupTitle"],
        "src": f"specimen-photos/{fname}",
        "wikiTitle": summary.get("title", ""),
        "description": base.strip_html(summary.get("description", "")),
        "kind": kind,
        "label": label,
        "representative": representative,
        "artist": credit["artist"],
        "license": credit["license"],
        "sourceUrl": credit["sourceUrl"],
        "pageUrl": (summary.get("content_urls") or {}).get("desktop", {}).get("page", "")
    }


def try_titles(titles, entry, kind, label=None, representative=None, require_taxon=False):
    for title in titles:
        s = base.wiki_summary(title)
        if not base.is_animal_summary(s, title, "genus" if require_taxon else None):
            continue
        res = save_summary(s, entry, kind, label=label, representative=representative)
        if res:
            return res
    return None


def resolve_gap(entry, profiles, aliases):
    name = entry["name"]
    clean = re.sub(r"\s*\(.*?\)\s*$", "", name).strip()
    prev = cache.get(entry["accession"], {})
    candidate = prev.get("candidate", "")

    # 0. Explicit curated representative taxa for obsolete / ambiguous labels
    if name in WIKI_TITLE_OVERRIDES or clean in WIKI_TITLE_OVERRIDES:
        titles = WIKI_TITLE_OVERRIDES.get(name) or WIKI_TITLE_OVERRIDES.get(clean)
        res = try_titles(titles, entry, "representative", label=name)
        if res:
            return res

    # 1. Common-name overrides and alternative Wikipedia article titles
    common = EXTRA_COMMON.get(name)
    if common:
        titles = ALT_TITLES.get(common, [common])
        res = try_titles(titles, entry, "common", label=name)
        if res:
            return res

    if name in ALT_TITLES:
        res = try_titles(ALT_TITLES[name], entry, "common", label=name)
        if res:
            return res

    # 2. Candidate from earlier pass (species/profile/common map)
    if candidate:
        cand = re.sub(r"\s+spp\..*$", "", candidate).strip()
        titles = ALT_TITLES.get(cand, [cand])
        res = try_titles(titles, entry, "profile" if len(cand.split()) > 1 else "genus", label=name)
        if res:
            return res

    # 3. Single Latin word: genus article, then representative species of that genus
    if re.fullmatch(r"[A-Z][a-z]+", clean):
        res = try_titles([clean], entry, "genus", representative=clean, require_taxon=True)
        if res:
            return res
        gkey = gbif_genus_key(clean)
        if gkey:
            for sp in gbif_species_in_genus(gkey):
                s = base.wiki_summary(sp)
                if not base.is_animal_summary(s, sp):
                    continue
                res = save_summary(s, entry, "genus", representative=clean)
                if res:
                    return res

    # 4. Direct Wikipedia title on the cabinet label
    titles = ALT_TITLES.get(clean, [clean, name])
    res = try_titles(titles, entry, "common", label=name)
    if res:
        return res

    return {**prev, "name": name, "accession": entry["accession"], "group": entry["groupTitle"],
            "status": "still-unmatched"}


def regenerate():
    photos = {k: v for k, v in cache.items() if v.get("status") == "ok"}
    for v in photos.values():
        v["src"] = v["src"].lstrip("/")
    lines = [
        "/* Verified, freely licensed specimen photographs from Wikimedia Commons / Wikipedia.",
        "   Generated by scripts/fetch_specimen_photos.py and scripts/fill_photo_gaps.py;",
        "   each entry carries artist, license and source attribution. Representative/reference",
        "   photographs are explicitly distinguished from exact species determinations. */",
        "export const SPECIMEN_PHOTOS = " + json.dumps(photos, ensure_ascii=False, indent=2) + ";",
        ""
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    return len(photos)


def main():
    dump = json.loads(base.DUMP.read_text(encoding="utf-8"))
    base.profiles = dump["profiles"]
    base.aliases = dump["aliases"]
    global cache
    cache = json.loads(CACHE_FILE.read_text(encoding="utf-8"))
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    gaps = [e for e in dump["specimens"] if cache.get(e["accession"], {}).get("status") != "ok"
            and cache.get(e["accession"], {}).get("status") != "excluded"]
    print(f"Filling {len(gaps)} gaps", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
        futures = {ex.submit(resolve_gap, e, base.profiles, base.aliases): e for e in gaps}
        done = 0
        for fut in concurrent.futures.as_completed(futures):
            e = futures[fut]
            try:
                res = fut.result()
            except Exception as exc:
                res = {"name": e["name"], "accession": e["accession"], "group": e["groupTitle"],
                       "status": "still-unmatched", "error": str(exc)[:120]}
            with LOCK:
                cache[e["accession"]] = res
                done += 1
                if done % 25 == 0 or done == len(gaps):
                    CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=1), encoding="utf-8")
                    print(f"  {done}/{len(gaps)} · {regenerate()} photos ready", flush=True)
    CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=1), encoding="utf-8")
    from collections import Counter
    print("Final:", dict(Counter(v["status"] for v in cache.values())), "->", regenerate(), "photos", flush=True)


if __name__ == "__main__":
    main()
