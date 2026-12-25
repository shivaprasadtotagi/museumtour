"""Fetch verified, freely licensed specimen photographs for the museum catalogue.

Pipeline: curated profiles / common-name map -> GBIF species match (Animalia only)
-> Wikipedia REST summary -> Wikimedia Commons image + license/attribution.
Images are saved locally under public/specimen-photos/ so the site works offline.
Results are cached in scripts/photo_cache.json for repeatable regeneration.
"""

import concurrent.futures
import html
import json
import os
import re
import sys
import threading
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DUMP = ROOT / "scripts" / "_catalogue_dump.json"
CACHE_FILE = ROOT / "scripts" / "photo_cache.json"
OUT_FILE = ROOT / "src" / "data" / "specimenPhotos.js"
IMG_DIR = ROOT / "public" / "specimen-photos"
UA = "ZoologicalMuseumEducational/1.0 (college zoology teaching collection; contact: curator@example.org)"
CACHE_LOCK = threading.Lock()

# Curated representative taxa for common names, misspelled jar labels,
# and descriptive cabinet labels. Each value is a Wikipedia article title
# for a verified animal taxon; the resulting image is captioned as a
# *reference/representative* photograph rather than the physical jar.
COMMON_MAP = {
    # Porifera
    "Horny sponge": "Spongia officinalis",
    "Halichindria": "Halichondria panicea",
    # Cnidaria
    "physelia": "Physalia physalis",
    "Zooanthus": "Zoanthus",
    "Sea anemone": "Actiniaria",
    "Jellyfish": "Aurelia aurita",
    "Staghorn": "Acropora",
    "Mushroom coral": "Fungia",
    # Platyhelminthes / Nematoda / Annelida
    "Liver fluke": "Fasciola hepatica",
    "Tapeworm": "Taenia solium",
    "Guinea worm": "Dracunculus medinensis",
    "Chetopterus": "Chaetopterus",
    "Leech": "Hirudo medicinalis",
    "Ragworm": "Nereis virens",
    "Clam worm": "Nereis",
    # Crustacea
    "Crab": "Carcinus maenas",
    "Prawn": "Penaeus monodon",
    "Lobster": "Homarus gammarus",
    "Hermit crab": "Paguroidea",
    "King crab": "Paralithodes camtschaticus",
    "Crayfish": "Astacus astacus",
    "Barnacle": "Semibalanus balanoides",
    "Crab egg mass": "Carcinus maenas",
    "Squilla alima larva": "Squilla mantis",
    "Mantis shrimp": "Odontodactylus scyllarus",
    # Insecta
    "Dystiscus (Dytiscus)": "Dytiscus marginalis",
    "Cockroach": "Periplaneta americana",
    "Termite": "Isoptera",
    "Stick insect": "Phasmatodea",
    "Grasshopper": "Locusta migratoria",
    "Cricket": "Gryllus campestris",
    "Dragonfly": "Anax imperator",
    "Damsel fly": "Zygoptera",
    "Ant lion": "Myrmeleontidae",
    "Beetle": "Coleoptera",
    "Beetle (spelled “Bettle” on one jar)": "Coleoptera",
    "Ground beetle": "Carabidae",
    "Rhinoceros beetle": "Trypoxylus dichotomus",
    "Scorpion fly": "Panorpa communis",
    "Stone fly": "Plecoptera",
    "Caddis fly": "Trichoptera",
    "House fly": "Musca domestica",
    "Silk worm": "Bombyx mori",
    "Tasar silk worm": "Antheraea mylitta",
    "Beetle larva": "Coleoptera",
    "Termite queen": "Macrotermes",
    "Cocoon of silk worm": "Bombyx mori",
    "Cocoon of Tasar": "Antheraea mylitta",
    # Myriapoda / Arachnida
    "Centipede": "Scolopendra subspinipes",
    "Millipede": "Diplopoda",
    "Spider": "Araneae",
    "Scorpion": "Heterometrus spinifer",
    # Mollusca
    "Apple snail": "Pila globosa",
    "Cowrie snail": "Cypraea moneta",
    "Mussel": "Mytilus edulis",
    "Pearl oyster": "Pinctada margaritifera",
    "Razor clam": "Solen marginatus",
    "Amphineura": "Polyplacophora",
    # Echinodermata
    "Pentacerous": "Protoreaster nodosus",
    "Starfish": "Asteroidea",
    "Star Fish": "Asteroidea",
    "Sea urchin": "Echinoidea",
    "Sea cucumber": "Holothuroidea",
    "Feather star": "Crinoidea",
    "Brittle star": "Ophiuroidea",
    # Pisces
    "Synapterus": "Synaptura",
    "Herpadon": "Harpadon nehereus",
    "Rhynocbdella": None,
    "Chorinamous": None,
    "Lactrius": None,
    "Sciaenaglauca": None,
    "Tetradon": "Tetraodon",
    "Sardine": "Sardina pilchardus",
    "Tiger shark": "Galeocerdo cuvier",
    "Shark": "Selachimorpha",
    "Dogfish shark": "Squalus acanthias",
    "Saw fish": "Pristis pristis",
    "Stingray": "Dasyatis",
    "Electric ray": "Torpedo torpedo",
    "Flying fish": "Exocoetus",
    "Garfish": "Belone belone",
    "Needlefish": "Belonidae",
    "Pipe fish": "Syngnathidae",
    "Bombay duck": "Harpadon nehereus",
    "Catfish": "Siluriformes",
    "Eel": "Anguilla anguilla",
    "Mackerel": "Scomber scombrus",
    "Pomfret": "Pampus argenteus",
    "Porcupine fish": "Diodon holocanthus",
    "Basking fish": "Cetorhinus maximus",
    "Eagle ray": "Myliobatis aquila",
    "Ray fish": "Batoidea",
    "Gurnard": "Chelidonichthys lucerna",
    "Globe fish": "Tetraodon",
    "Sucker fish": "Echeneis naucrates",
    "Cornetfish": "Fistularia commersonii",
    "Therapon": "Terapon jarbua",
    "Tiger": "Galeocerdo cuvier",
    "Porcupine": "Diodon holocanthus",
    # Amphibia
    "Toad": "Bufo bufo",
    "Caecilian": "Ichthyophis",
    "Salamander": "Salamandra salamandra",
    "Axolotl": "Ambystoma mexicanum",
    "Tree frog": "Hyla arborea",
    # Reptilia
    "Dhaman (rat snake)": "Ptyas mucosa",
    "Gecko": "Gekko gecko",
    "Green snake": "Opheodrys aestivus",
    "Pit viper": "Crotalinae",
    "Rattlesnake": "Crotalus",
    "Sea snake": "Hydrophis curtus",
    "Striped keelback": "Hebius stolatum",
    "Tortoise": "Testudo graeca",
    "Vine snake": "Ahaetulla nasuta",
    "Viper": "Vipera",
    "Turtle": "Testudines",
    "Flying lizard": "Draco volans",
    "Garden lizard": "Calotes versicolor",
    "Rat snake": "Ptyas mucosa",
    "Shield-tail snake": "Uropeltidae",
    # Aves
    "Golden oriole": "Oriolus oriolus",
    "Indian roller": "Coracias benghalensis",
    "Bee-eater": "Merops orientalis",
    "Woodpecker": "Dendrocopos major",
    "Kingfisher": "Alcedo atthis",
    "White-breasted kingfisher": "Halcyon smyrnensis",
    "Waterhen": "Gallinula chloropus",
    "Partridge": "Perdix perdix",
    "Grey partridge": "Perdix perdix",
    "Oriental magpie-robin": "Copsychus saularis",
    "Sunbird": "Cinnyris asiaticus",
    "Moorhen": "Gallinula chloropus",
    "Laggar falcon": "Falco jugger",
    "Asian paradise flycatcher": "Terpsiphone paradisi",
    "Wagtail": "Motacilla alba",
    "Pitta": "Pitta brachyura",
    "Grey shrike": "Lanius excubitor",
    "Robin": "Erithacus rubecula",
    "Lapwing": "Vanellus vanellus",
    "Oriole": "Oriolus oriolus",
    "Pied kingfisher": "Ceryle rudis",
    "Rufous treepie": "Dendrocitta vagabunda",
    "Duck": "Anas platyrhynchos",
    "Greater painted snipe": "Rostratula benghalensis",
    "Common myna": "Acridotheres tristis",
    "Pied cuckoo": "Clamator jacobinus",
    "Shikra": "Accipiter badius",
    "Baya weaver": "Ploceus philippinus",
    "Jacana": "Metopidius indicus",
    "Red-vented bulbul": "Pycnonotus cafer",
    "Hoopoe": "Upupa epops",
    "Quail": "Coturnix coturnix",
    "Tailorbird": "Orthotomus sutorius",
    "Babbler": "Turdoides",
    "Paradise flycatcher": "Terpsiphone paradisi",
    "Spotted dove": "Spilopelia chinensis",
    "Brahminy kite": "Haliastur indus",
    "Fowl hen": "Gallus gallus",
    "Drongo": "Dicrurus macrocercus",
    "Owl": "Bubo bubo",
    "Parakeet": "Psittacula krameri",
    "Vulture": "Gyps",
    "Plover": "Charadriidae",
    "Bulbul": "Pycnonotus",
    "Sparrow": "Passer domesticus",
    "Crow": "Corvus splendens",
    "Black-winged kite": "Elanus caeruleus",
    "Goose": "Anser anser",
    "Ruddy shelduck": "Tadorna ferruginea",
    "Red-wattled lapwing": "Vanellus indicus",
    "Eagle owl": "Bubo bubo",
    "Teal / cotton": "Nettapus coromandelianus",
    "White goose": "Anser anser",
    "Pariah kite": "Milvus migrans",
    # Mammalia
    "Brown mongoose": "Herpestes fuscus",
    "Bat": "Chiroptera",
    "Squirrel": "Funambulus palmarum",
    "Pangolin": "Manis crassicaudata",
    "Wolf": "Canis lupus",
    "Mongoose": "Herpestes edwardsii",
    "Bear": "Ursus arctos",
    "Wild cat": "Felis silvestris",
}


def get_json(url, retries=3):
    last = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:
            last = e
            if "429" in str(e) or "503" in str(e) or "timed out" in str(e).lower():
                time.sleep(1.2 * (attempt + 1))
            else:
                break
    return None


def strip_html(s):
    s = re.sub(r"<[^>]+>", "", s or "")
    s = html.unescape(s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def binomial_from_scientific(scientific):
    clean = re.sub(r"\([^)]*\)", "", scientific or "").split(",")[0].strip()
    words = clean.split()
    return " ".join(words[:2]) if words else None


def gbif_match(text):
    q = urllib.parse.quote(text)
    data = get_json(f"https://api.gbif.org/v1/species/match?name={q}")
    if not data or data.get("status") != "ACCEPTED":
        return None
    if data.get("kingdom") != "Animalia":
        return None
    if (data.get("confidence") or 0) < 92:
        return None
    return data


def wiki_summary(title):
    q = urllib.parse.quote(title.replace(" ", "_"), safe="")
    return get_json(f"https://en.wikipedia.org/api/rest_v1/page/summary/{q}")


def commons_credit(file_url):
    path = urllib.parse.urlparse(file_url).path
    parts = [p for p in path.split("/") if p]
    if "thumb" in parts:
        idx = parts.index("thumb")
        filename = parts[idx + 3] if len(parts) > idx + 3 else ""
    else:
        filename = parts[-1] if parts else ""
    filename = urllib.parse.unquote(filename)
    if not filename.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff")):
        return None
    q = urllib.parse.quote("File:" + filename)
    data = get_json(
        "https://commons.wikimedia.org/w/api.php?action=query&format=json"
        f"&titles={q}&prop=imageinfo&iiprop=extmetadata|url"
    )
    if not data:
        return None
    pages = data.get("query", {}).get("pages", {})
    page = next(iter(pages.values())) if pages else None
    info = (page or {}).get("imageinfo", [{}])[0]
    meta = info.get("extmetadata", {})
    license_name = strip_html(meta.get("LicenseShortName", {}).get("value", ""))
    if not any(license_name.startswith(p) for p in ("CC BY", "CC0", "Public domain", "PD-", "GFDL", "Attribution")):
        return None
    artist = strip_html(meta.get("Artist", {}).get("value", ""))[:140]
    return {
        "artist": artist or "Wikimedia Commons contributor",
        "license": license_name,
        "sourceUrl": info.get("descriptionurl") or file_url,
        "commonsFile": filename
    }


def is_animal_summary(summary, title, expected_rank=None):
    if not summary or summary.get("type") != "standard":
        return False
    desc = (summary.get("description") or "").lower()
    if "disambiguation" in desc or "may refer to" in desc:
        return False
    if expected_rank == "genus" and "genus" not in desc and "species" not in desc:
        return False
    return True


def resolve_candidate(name, profiles, aliases):
    """Return (wiki_title, kind, note) or (None, None, reason)."""
    clean = name.replace(" (spelled “Bettle” on one jar)", "").strip()
    if name in COMMON_MAP:
        title = COMMON_MAP[name]
        return (title, ("common", name), "common-map") if title else (None, None, "excluded")
    if name in aliases or name in profiles:
        p = profiles.get(aliases.get(name, name))
        sci = binomial_from_scientific(p.get("scientificName"))
        if sci:
            kind = "exact" if sci.lower() == clean.lower() else "profile"
            return sci, kind, "profile"
    first = re.split(r"[ (]", clean)[0]
    if first in profiles:
        sci = binomial_from_scientific(profiles[first].get("scientificName"))
        if sci:
            return sci, "profile", "profile-stem"
    if clean in COMMON_MAP:
        title = COMMON_MAP[clean]
        return (title, ("common", clean), "common-map") if title else (None, None, "excluded")
    # Latin-looking single or binomial label
    if re.fullmatch(r"[A-Za-z]+(?: [a-z]+)?", clean):
        g = gbif_match(clean)
        if g:
            rank = g.get("rank")
            canonical = g.get("canonicalName", "")
            if rank == "SPECIES" and len(canonical.split()) >= 2:
                if canonical.lower() == clean.lower():
                    return canonical, "exact", "gbif-species"
                return canonical, "synonym", "gbif-synonym"
            if rank == "GENUS" and clean.lower() == canonical.lower():
                return canonical, "genus", "gbif-genus"
        # Try capitalised genus for lowercase-misspelled label (e.g. physelia -> Physalia)
        cap = clean[0].upper() + clean[1:]
        if cap != clean:
            g2 = gbif_match(cap)
            if g2 and g2.get("rank") == "GENUS" and g2.get("canonicalName", "").lower() == cap.lower():
                return cap, "genus", "gbif-genus-cap"
    return None, None, "unmatched"


def fetch_one(entry):
    accession, name, group_title = entry["accession"], entry["name"], entry["groupTitle"]
    key = accession
    if key in cache:
        return cache[key]
    result = {"name": name, "accession": accession, "group": group_title}
    title, kind, reason = resolve_candidate(name, profiles, aliases)
    if not title:
        result["status"] = reason or "unmatched"
        return result
    expected_rank = "genus" if kind == "genus" else None
    # Genus/above names sometimes redirect to a species article on Wikipedia;
    # allow if description clearly names a genus, species, family or order.
    summary = wiki_summary(title)
    if not is_animal_summary(summary, title, expected_rank):
        # Fallback for genus labels: try "Genus (biology)" article via GBIF accepted species
        result["status"] = "no-wiki-summary"
        result["candidate"] = title
        return result
    thumb = (summary.get("thumbnail") or {}).get("source")
    original = (summary.get("originalimage") or {}).get("source")
    if not thumb:
        result["status"] = "no-image"
        result["candidate"] = title
        return result
    credit = commons_credit(original or thumb)
    if not credit:
        result["status"] = "no-license"
        result["candidate"] = title
        return result
    ext = os.path.splitext(urllib.parse.urlparse(thumb).path)[1].lower()
    if ext not in (".jpg", ".jpeg", ".png", ".webp"):
        ext = ".jpg"
    fname = f"{accession.lower()}{ext}"
    dest = IMG_DIR / fname
    try:
        req = urllib.request.Request(thumb, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=25) as r:
            data = r.read()
        if len(data) < 1500:
            result["status"] = "tiny-image"
            return result
        dest.write_bytes(data)
    except Exception as e:
        result["status"] = "download-failed"
        result["error"] = str(e)[:120]
        return result
    result.update({
        "status": "ok",
        "src": f"specimen-photos/{fname}",
        "wikiTitle": summary.get("title", title),
        "description": strip_html(summary.get("description", "")),
        "kind": kind[0] if isinstance(kind, tuple) else kind,
        "label": kind[1] if isinstance(kind, tuple) else None,
        "artist": credit["artist"],
        "license": credit["license"],
        "sourceUrl": credit["sourceUrl"],
        "pageUrl": (summary.get("content_urls") or {}).get("desktop", {}).get("page", "")
    })
    return result


def main():
    dump = json.loads(DUMP.read_text(encoding="utf-8"))
    global profiles, aliases, cache
    profiles = dump["profiles"]
    aliases = dump["aliases"]
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    if CACHE_FILE.exists():
        cache = json.loads(CACHE_FILE.read_text(encoding="utf-8"))
    else:
        cache = {}
    entries = dump["specimens"]
    todo = [e for e in entries if e["accession"] not in cache]
    print(f"Total {len(entries)}, cached {len(entries)-len(todo)}, fetching {len(todo)}", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futures = {ex.submit(fetch_one, e): e for e in todo}
        done = 0
        for fut in concurrent.futures.as_completed(futures):
            e = futures[fut]
            try:
                res = fut.result()
            except Exception as exc:
                res = {"name": e["name"], "accession": e["accession"], "group": e["groupTitle"], "status": "exception", "error": str(exc)[:120]}
            with CACHE_LOCK:
                cache[e["accession"]] = res
                done += 1
                if done % 40 == 0 or done == len(todo):
                    CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=1), encoding="utf-8")
                    ok = sum(1 for v in cache.values() if v.get("status") == "ok")
                    print(f"  {done}/{len(todo)} processed · {ok} photos ready", flush=True)
    CACHE_FILE.write_text(json.dumps(cache, ensure_ascii=False, indent=1), encoding="utf-8")
    photos = {k: v for k, v in cache.items() if v.get("status") == "ok"}
    for v in photos.values():
        v["src"] = v["src"].lstrip("/")
    lines = [
        "/* Verified, freely licensed specimen photographs from Wikimedia Commons / Wikipedia.",
        "   Generated by scripts/fetch_specimen_photos.py; each entry carries artist, license,",
        "   and source attribution. Representative/reference photographs are explicitly",
        "   distinguished from exact species determinations in the specimen panel. */",
        "export const SPECIMEN_PHOTOS = " + json.dumps(photos, ensure_ascii=False, indent=2) + ";",
        ""
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    from collections import Counter
    counts = Counter(v["status"] for v in cache.values())
    print("Final:", dict(counts), "->", OUT_FILE, flush=True)


if __name__ == "__main__":
    main()
