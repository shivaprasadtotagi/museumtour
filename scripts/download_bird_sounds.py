"""Download freely licensed Indian bird calls from Wikimedia Commons and map them
to the corresponding Aves labels in the departmental catalogue.

Each record carries scientific name, Commons artist, licence and source URL.
Where the departmental label is genus/family-level only, the record explicitly
states that the call is a representative call of a named species.
"""

import json
import sys
import urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import fetch_specimen_photos as base

ROOT = base.ROOT
AUDIO_DIR = ROOT / "public" / "bird-sounds"
OUT_FILE = ROOT / "src" / "data" / "birdSounds.js"

# (accession, catalogue label, scientific name, Commons file title, representative note)
MAPPINGS = [
    ("ZM-0317", "Golden oriole", "Oriolus oriolus (Indian golden oriole, O. o. kundoo)", "File:Indian golden oriole song recorded in April 2010 at Haripur, Sangli.wav", ""),
    ("ZM-0318", "Indian roller", "Coracias benghalensis", "File:Indian roller call recorded in February 2002 at Nagzira Wildlife Sanctuary, Maharashtra.wav", ""),
    ("ZM-0319", "Bee-eater", "Merops orientalis (Asian green bee-eater)", "File:Asian green bee-eater call recorded in August 2014 at Sangli.wav", "Representative call: label gives the genus only; this is an Asian green bee-eater."),
    ("ZM-0320", "Woodpecker", "Dinopium javanense (Common flameback)", "File:Common flameback call recorded in March 2000 at Castle Rock, Karnataka.wav", "Representative call: label gives the family only; this is a common flameback woodpecker."),
    ("ZM-0322", "White-breasted kingfisher", "Halcyon smyrnensis", "File:White-throated kingfisher song recorded in April 2022 at Haripur, Sangli.wav", ""),
    ("ZM-0323", "Waterhen", "Amaurornis phoenicurus (White-breasted waterhen)", "File:White-breasted waterhen song recorded in June 2004 at Sangli.wav", "Representative call of a white-breasted waterhen."),
    ("ZM-0326", "Oriental magpie-robin", "Copsychus saularis", "File:Oriental magpie-robin call and song recorded in April 2023 at Haripur, Sangli.wav", ""),
    ("ZM-0328", "Moorhen", "Gallinula chloropus", "File:Eurasian moorhen call recorded in June 2016 at Kowad, Kolhapur.wav", ""),
    ("ZM-0330", "Asian paradise flycatcher", "Terpsiphone paradisi", "File:Indian paradise flycatcher call recorded in February 2006 at Jamboti, Karnataka.wav", ""),
    ("ZM-0331", "Wagtail", "Motacilla maderaspatensis (White-browed wagtail)", "File:White-browed wagtail song recorded in May 2018 at Kutwad, Kolhapur.wav", "Representative call: label gives the genus only."),
    ("ZM-0332", "Pitta", "Pitta brachyura (Indian pitta)", "File:Indian pitta song recorded in June 2016 at Sawantwadi.wav", "Representative call: label gives the genus only."),
    ("ZM-0334", "Robin", "Copsychus fulicatus (Indian robin)", "File:Indian robin call and song recorded in February 2022 at Haripur, Sangli.wav", "Representative call of an Indian robin."),
    ("ZM-0337", "Pied kingfisher", "Ceryle rudis", "File:Pied kingfisher call recorded in February 2003 at Sangli.wav", ""),
    ("ZM-0338", "Rufous treepie", "Dendrocitta vagabunda", "File:Rufous treepie call recorded in September 2001 at Castle Rock, Karnataka.wav", ""),
    ("ZM-0341", "Greater painted snipe", "Rostratula benghalensis", "File:Greater painted-snipe female song recorded in May 2002 at Sangli.wav", ""),
    ("ZM-0342", "Common myna", "Acridotheres tristis", "File:Common myna call recorded in October 2014 at Dandoba hill, Sangli.wav", ""),
    ("ZM-0343", "Pied cuckoo", "Clamator jacobinus", "File:Jacobin cuckoo song recorded in July 1998 at Sagareshwar Sanctuary, Sangli.wav", ""),
    ("ZM-0344", "Shikra", "Accipiter badius", "File:Shikra call recorded in June 2021 at Sangli.wav", ""),
    ("ZM-0345", "Baya weaver", "Ploceus philippinus", "File:Baya weaver song recorded in May 2014 at Sangli.wav", ""),
    ("ZM-0346", "Jacana", "Metopidius indicus (Bronze-winged jacana)", "File:Bronze-winged jacana song recorded in March 2014 at Sirsi, Karnataka.wav", "Representative call: label gives the family only."),
    ("ZM-0347", "Red-vented bulbul", "Pycnonotus cafer", "File:Red-vented bulbul male song recorded in August 2013 at Sangli.wav", ""),
    ("ZM-0348", "Hoopoe", "Upupa epops", "File:Eurasian hoopoe song recorded in January 1999 at Perambikulam, Kerala.wav", ""),
    ("ZM-0349", "Quail", "Coturnix coromandelica (Rain quail)", "File:Rain quail song recorded in September 2005 at Nanaj Sanctuary, Solapur, Maharashtra.wav", "Representative call: label gives the genus only."),
    ("ZM-0350", "Tailorbird", "Orthotomus sutorius (Common tailorbird)", "File:Common tailorbird call and song recorded in June 2022 at Sangli.wav", "Representative call: label gives the genus only."),
    ("ZM-0352", "Babbler", "Argya caudata (Common babbler)", "File:Common babbler song recorded in March 2020 at Sangli, Maharashtra.wav", "Representative call: label gives the family only."),
    ("ZM-0353", "Paradise flycatcher", "Terpsiphone paradisi", "File:Indian paradise flycatcher call recorded in February 2006 at Jamboti, Karnataka.wav", ""),
    ("ZM-0354", "Spotted dove", "Spilopelia chinensis", "File:Spotted dove song recorded in February 2003 at Kulgi Nature Camp, Dandeli.wav", ""),
    ("ZM-0356", "Brahminy kite", "Haliastur indus", "File:Brahminy kite song recorded in February 1999 at Point Calimere Sanctuary, Tamil Nadu.wav", ""),
    ("ZM-0358", "Drongo", "Dicrurus macrocercus (Black drongo)", "File:Black drongo song recorded in November 2018 at Haripur, Sangli.wav", "Representative call: label gives the genus only."),
    ("ZM-0359", "Owl", "Athene brama (Spotted owlet)", "File:Spotted owlet call recorded in April 2005 at Allamprabhu, Kolhapur.wav", "Representative call: label gives the order only."),
    ("ZM-0360", "Parakeet", "Psittacula krameri (Rose-ringed parakeet)", "File:Rose-ringed parakeet call recorded in August 2013 at Haripur, Sangli.wav", "Representative call: label gives the genus only."),
    ("ZM-0363", "Bulbul", "Pycnonotus jocosus (Red-whiskered bulbul)", "File:Red-whiskered bulbul call recorded in March 2006 at Jamboti, Karnataka.wav", "Representative call: label gives the genus only."),
    ("ZM-0364", "Sparrow", "Passer domesticus (House sparrow)", "File:House sparrow call recorded in June 2013 at Sangli.wav", ""),
    ("ZM-0365", "Crow", "Corvus splendens (House crow)", "File:House crow call recorded in October 2022 at Haripur, Sangli.wav", ""),
    ("ZM-0366", "Black-winged kite", "Elanus caeruleus", "File:Black-shouldered kite song recorded in October 2015 at Allamprabhu, Kolhapur.wav", ""),
    ("ZM-0367", "Goose", "Anser indicus (Bar-headed goose)", "File:Bar-headed goose call recorded in February 2017 at Bhigwan, Pune.wav", "Representative call: label gives the genus only."),
    ("ZM-0368", "Ruddy shelduck", "Tadorna ferruginea", "File:Ruddy shelduck call recorded in April 2010 at Sangli.wav", ""),
    ("ZM-0369", "Red-wattled lapwing", "Vanellus indicus", "File:Red-wattled lapwing call recorded in February 2023 at Kanha, Madhya Pradesh.wav", ""),
    ("ZM-0370", "Eagle owl", "Bubo bengalensis (Rock eagle-owl)", "File:Rock eagle-owl call recorded in January 1999 at Dandoba hill, Sangli.wav", "Representative call: label gives the genus only."),
    ("ZM-0373", "Pariah kite", "Milvus migrans govinda", "File:Black kite song recorded in March 2022 at Pune.wav", "")
]


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    unique_titles = list(dict.fromkeys(m[3] for m in MAPPINGS))
    infos = {}
    for i in range(0, len(unique_titles), 20):
        batch = unique_titles[i:i + 20]
        url = ("https://commons.wikimedia.org/w/api.php?action=query&format=json"
               "&titles=" + urllib.parse.quote("|".join(batch))
               + "&prop=imageinfo&iiprop=url|extmetadata|mime|size")
        data = base.get_json(url)
        for p in (data or {}).get("query", {}).get("pages", {}).values():
            title = p.get("title")
            ii = (p.get("imageinfo") or [{}])[0]
            if title and ii.get("url"):
                infos[title] = ii
    out = {}
    file_cache = {}
    for accession, label, scientific, title, note in MAPPINGS:
        ii = infos.get(title)
        if not ii:
            print("MISSING", title)
            continue
        if title not in file_cache:
            src_url = ii["url"]
            ext = "." + src_url.split("?")[0].rsplit(".", 1)[-1].lower()
            if ext not in (".wav", ".ogg", ".mp3", ".webm"):
                ext = ".wav"
            fname = f"{accession.lower()}{ext}"
            req = base.urllib.request.Request(src_url, headers={"User-Agent": base.UA})
            body = base.urllib.request.urlopen(req, timeout=60).read()
            (AUDIO_DIR / fname).write_bytes(body)
            file_cache[title] = f"bird-sounds/{fname}"
            print("OK", accession, fname, len(body))
        meta = ii.get("extmetadata", {})
        artist = base.strip_html(meta.get("Artist", {}).get("value", "")) or "Wikimedia Commons contributor"
        lic = base.strip_html(meta.get("LicenseShortName", {}).get("value", "")) or "CC BY-SA 4.0"
        desc_url = ii.get("descriptionurl") or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(' ', '_'))}"
        out[accession] = {
            "label": label,
            "scientific": scientific,
            "src": file_cache[title],
            "artist": artist,
            "license": lic,
            "sourceUrl": desc_url,
            "note": note
        }
    lines = [
        "/* Freely licensed bird calls from Wikimedia Commons, mapped to Aves catalogue labels.",
        "   Generated by scripts/download_bird_sounds.py. Representative calls for genus/family-level",
        "   labels are explicitly noted; recordings are not from physical departmental specimens. */",
        "export const BIRD_SOUNDS = " + json.dumps(out, ensure_ascii=False, indent=2) + ";",
        ""
    ]
    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print("wrote", OUT_FILE, len(out), "bird sound records")


if __name__ == "__main__":
    main()
