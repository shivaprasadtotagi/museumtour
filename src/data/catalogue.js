/* ==========================================================================
   ZOOLOGICAL MUSEUM — CATALOGUE DATA
   Transcribed from:
     • "Zoology_Catalogue_Species_List (1).pdf" (consolidated 22-group name list)
     • "Zoology Museum Specimen Catalogue.pdf" (shelf-by-shelf jar inventory
       and combined cabinet list, including anatomical & life-history jars)
   Names, spellings and label variants are preserved as recorded.
   ========================================================================== */

export const MUSEUM_DATA = (function () {
  const groups = [
    {
      id: "porifera",
      numeral: "I",
      title: "Porifera",
      heading: "SPONGES",
      plate: "sponge",
      description:
        "Calcareous, siliceous and horny sponges from the cabinet of invertebrate preparations, preserved in spirit.",
      items: [
        "Spongia officinalis",
        "Hyalonema",
        "Tethya",
        "Chalina",
        "Spongodes",
        "Horny sponge",
        "Leucosolenia",
        "Halichondria",
        { name: "Halichindria", note: "Jar-label spelling recorded on Shelf I (jar 7)." }
      ]
    },
    {
      id: "cnidaria",
      numeral: "II",
      title: "Cnidaria (Coelenterata)",
      heading: "JELLYFISH, CORALS & SEA ANEMONES",
      plate: "medusa",
      description:
        "Medusae, pennatulids, anemones and reef-building corals; among the oldest specimens in the collection.",
      items: [
        "Aurelia",
        "Metridium",
        "Adamsia",
        "Edwardsia",
        "Physalia",
        { name: "physelia", note: "Jar-label spelling recorded on Shelf I (jar 13)." },
        "Fungia",
        "Pennatula",
        "Zoanthus",
        { name: "Zooanthus", note: "Jar-label spelling recorded on Shelf I (jars 10 & 16)." },
        "Velella",
        "Gorgonium",
        "Campanularia",
        "Porpita",
        "Corallium",
        "Sea anemone",
        "Jellyfish",
        "Staghorn",
        "Mushroom coral"
      ]
    },
    {
      id: "platyhelminthes",
      numeral: "III",
      title: "Platyhelminthes",
      heading: "FLATWORMS & TAPEWORMS",
      plate: "worm",
      description:
        "Free-living and parasitic flatworms, including the tapeworm and liver fluke preparations.",
      items: [
        "Taenia solium",
        "Ligula",
        "Liver fluke",
        "Tapeworm"
      ]
    },
    {
      id: "nematoda",
      numeral: "IV",
      title: "Nematoda / Aschelminthes",
      heading: "ROUNDWORMS",
      plate: "worm",
      description:
        "Roundworm preparations, including the separated male and female Ascaris jar upon Shelf I.",
      items: [
        "Ascaris",
        "Ascaris male female",
        "Guinea worm"
      ]
    },
    {
      id: "annelida",
      numeral: "V",
      title: "Annelida",
      heading: "SEGMENTED WORMS",
      plate: "worm",
      description:
        "Marine polychaetes, lugworms and leeches arranged upon the lower invertebrate shelf.",
      items: [
        "Nereis",
        "Hirudinaria",
        "Arenicola",
        "Amphitrite",
        "Terebella",
        "Eunice",
        "Chaetopterus",
        { name: "Chetopterus", note: "Jar-label spelling recorded on Shelf I (jar 29)." },
        "Sabella",
        "Leech",
        "Ragworm",
        "Clam worm"
      ]
    },
    {
      id: "onychophora",
      numeral: "VI",
      title: "Onychophora",
      heading: "VELVET WORMS",
      plate: "worm",
      description:
        "A single rare representation of the ancient velvet-worm stock, linking annelids and arthropods.",
      items: ["Peripatus"]
    },
    {
      id: "crustacea",
      numeral: "VII",
      title: "Arthropoda — Crustacea",
      heading: "CRABS, PRAWNS & BARNACLES",
      plate: "crustacean",
      description:
        "Decapods, stomatopods, parasitic isopods and cirripedes from the marine and freshwater cabinets.",
      items: [
        "Palaemon",
        "Macrobrachium",
        "Albunea",
        "Calappa",
        "Homarus",
        "Squilla",
        "Mysis",
        "Sacculina",
        "Cymothoa",
        "Balanus",
        "Lepas",
        "Crab",
        "Prawn",
        "Lobster",
        "Hermit crab",
        "King crab",
        "Crayfish",
        "Barnacle",
        "Crab egg mass",
        "Squilla alima larva",
        "Mantis shrimp",
        "Limulus"
      ]
    },
    {
      id: "insecta",
      numeral: "VIII",
      title: "Arthropoda — Insecta",
      heading: "INSECTS & SILK-MOTH COCOONS",
      plate: "beetle",
      description:
        "An extensive series of pinned and bottled insects, aquatic larvae and sericultural specimens.",
      items: [
        "Mantis religiosa",
        "Belostoma",
        "Lethocerus",
        "Nepa",
        "Ranatra",
        "Dytiscus",
        { name: "Dystiscus (Dytiscus)", note: "Jar-label variant on Shelf II (jar 10)." },
        "Anthophora",
        "Cockroach",
        "Termite",
        "Stick insect",
        "Grasshopper",
        "Cricket",
        "Dragonfly",
        "Damsel fly",
        "Ant lion",
        "Beetle",
        { name: "Beetle (spelled “Bettle” on one jar)", note: "Noted upon Shelf III (jar 4)." },
        "Ground beetle",
        "Rhinoceros beetle",
        "Scorpion fly",
        "Stone fly",
        "Caddis fly",
        "House fly",
        "Silk worm",
        "Tasar silk worm",
        "Beetle larva",
        "Termite queen",
        "Cocoon of silk worm",
        "Cocoon of Tasar"
      ]
    },
    {
      id: "myriapoda",
      numeral: "IX",
      title: "Arthropoda — Myriapoda",
      heading: "CENTIPEDES & MILLIPEDES",
      plate: "beetle",
      description:
        "Many-legged terrestrial arthropods, including the large scolopendrid centipede of Shelf III.",
      items: [
        "Scolopendra",
        "Julus",
        "Spirostreptus",
        "Polydesmus",
        "Centipede",
        "Millipede"
      ]
    },
    {
      id: "arachnida",
      numeral: "X",
      title: "Arthropoda — Arachnida",
      heading: "SCORPIONS & SPIDERS",
      plate: "beetle",
      description:
        "Spiders, harvestmen and scorpions in spirit, with the harvestman Phalangium much in evidence.",
      items: ["Palamnaeus", "Heterometrus", "Phalangium", "Spider", "Scorpion"]
    },
    {
      id: "gastropoda",
      numeral: "XI",
      title: "Mollusca — Gastropoda",
      heading: "UNIVALVE SHELLS & SEA SLUGS",
      plate: "shell",
      description:
        "Cowries, cones, olives, whelks and nudibranchs; a favourite cabinet of the curious.",
      items: [
        "Pila globosa",
        "Cypraea",
        "Murex",
        "Aplysia",
        "Doris",
        "Cassidaria",
        "Conus",
        "Oliva",
        "Limnea",
        "Patella",
        "Trochus",
        "Turritella",
        "Xancus",
        "Apple snail",
        "Cowrie snail"
      ]
    },
    {
      id: "bivalvia",
      numeral: "XII",
      title: "Mollusca — Bivalvia",
      heading: "BIVALVES & OYSTERS",
      plate: "shell",
      description:
        "Freshwater mussels, pearl oysters, cockles and razor clams from the shell drawers.",
      items: [
        "Mytilus",
        "Pinctada",
        "Solen",
        "Unio",
        "Cardium",
        "Ostrea",
        "Mussel",
        "Pearl oyster",
        "Razor clam"
      ]
    },
    {
      id: "cephalopoda",
      numeral: "XIII",
      title: "Mollusca — Cephalopoda",
      heading: "OCTOPUS, SQUID & CUTTLEFISH",
      plate: "shell",
      description:
        "Cephalopod preparations including the octopus of the Pisces shelf and the ink-bearing Sepia.",
      items: ["Octopus", "Loligo", "Sepia"]
    },
    {
      id: "amphineura",
      numeral: "XIV",
      title: "Mollusca — Amphineura",
      heading: "CHITONS",
      plate: "shell",
      description:
        "Eight-plated chitons, illustrating the most primitive of the living molluscan classes.",
      items: ["Chiton", "Amphineura"]
    },
    {
      id: "echinodermata",
      numeral: "XV",
      title: "Echinodermata",
      heading: "STARFISH, URCHINS & FEATHER STARS",
      plate: "echinoderm",
      description:
        "Radially symmetrical marine forms: asteroids, echinoids, holothurians and crinoids.",
      items: [
        "Asterias",
        "Echinus",
        "Holothuria",
        "Pentaceros",
        { name: "Pentacerous", note: "Jar-label spelling recorded on Shelf IV (jar 18)." },
        "Starfish",
        "Star Fish",
        "Sea urchin",
        "Sea cucumber",
        "Feather star",
        "Brittle star"
      ]
    },
    {
      id: "hemichordata",
      numeral: "XVI",
      title: "Hemichordata",
      heading: "ACORN WORMS",
      plate: "chordate",
      description:
        "Balanoglossus, the acorn worm, formerly classed among the worms but allied to the chordates.",
      items: ["Balanoglossus"]
    },
    {
      id: "protochordata",
      numeral: "XVII",
      title: "Protochordata / Tunicata",
      heading: "AMPHIOXUS & SEA SQUIRTS",
      plate: "chordate",
      description:
        "The lancelet and the tunicates, including the transparent pelagic Salpa shelved with the Reptilia.",
      items: ["Amphioxus", "Herdmania", "Salpa"]
    },
    {
      id: "pisces",
      numeral: "XVIII",
      title: "Pisces",
      heading: "FISH & MARINE SPECIMENS",
      plate: "fish",
      description:
        "The largest cabinet in the museum: elasmobranchs, teleosts, lungfish and sundry labelled jars.",
      items: [
        "Petromyzon",
        "Scoliodon",
        "Galeocerdo cuvier",
        "Echeneis",
        "Chimaera",
        "Rhinobatus",
        "Rhinobatos",
        "Dasyatis",
        "Trygon",
        "Torpedo",
        "Exocoetus",
        "Belone",
        "Hippocampus",
        "Pseudorhombus",
        "Platycephalus",
        "Scomber",
        "Rastrelliger",
        "Synapterus",
        "Synaptura",
        "Clupea",
        "Cynoglossus",
        "Syngnathus",
        "Equula",
        "Sardine",
        "Serranus",
        "Sciaena",
        "Teuthis",
        "Pterois",
        "Uranoscopus",
        "Upeneus",
        "Fistularia serrata",
        "Stromateus",
        "Mene",
        "Muraena",
        "Herpadon",
        "Macrones",
        "Chirocentrus dorab",
        "Rhynocbdella",
        "Hemiramphus",
        "Tetradon",
        "Chorinamous",
        "Mugil",
        "Amia",
        "Anabas",
        "Chanos",
        "Gobius",
        "Antennarius",
        "Barbus",
        "Diodon",
        "Heniochus",
        "Heterogobius",
        "Eterogobius",
        "Holocentrum",
        "Labeo",
        "Lactrius",
        "Caranx",
        "Chaetodon",
        "Garra",
        "Monacanthus",
        "Polynemus",
        "Pristipoma",
        "Protopterus",
        "Puntius",
        "Triacanthus",
        "Sillago",
        "Scyllium",
        "Arius",
        "Ophiocephalus",
        "Ostracion",
        "Periophthalmus",
        "Sciaenaglauca",
        "Ribbon fish",
        "Flatfish",
        "Lungfish",
        "Tiger shark",
        "Shark",
        "Dogfish shark",
        "Saw fish",
        "Stingray",
        "Electric ray",
        "Flying fish",
        "Garfish",
        "Needlefish",
        "Pipe fish",
        "Bombay duck",
        "Catfish",
        "Eel",
        "Mackerel",
        "Pomfret",
        "Porcupine fish",
        "Basking fish",
        "Eagle ray",
        "Ray fish",
        "Gurnard",
        "Globe fish",
        "Sucker fish",
        "Cornetfish",
        "Therapon",
        "Scorpaena",
        "Zygaena",
        { name: "Tiger", note: "Jar label upon the Pisces shelf (jar 12)." },
        { name: "Porcupine", note: "Jar label upon the Pisces shelf (jar 29)." }
      ]
    },
    {
      id: "amphibia",
      numeral: "XIX",
      title: "Amphibia",
      heading: "FROGS, TOADS & SALAMANDERS",
      plate: "frog",
      description:
        "Batrachians and urodeles, accompanied by a notable series of frog anatomical and developmental jars.",
      items: [
        "Ichthyophis",
        "Salamandra",
        "Ambystoma",
        "Amblystoma",
        "Ambystoma mexicanum",
        "Hyla",
        "Bombinator",
        "Cryptobranchus",
        "Amphiuma",
        "Necturus",
        "Pipa",
        "Bufo",
        "Cacopus",
        "Frog",
        "Toad",
        "Caecilian",
        "Salamander",
        "Axolotl",
        "Tree frog"
      ]
    },
    {
      id: "reptilia",
      numeral: "XX",
      title: "Reptilia",
      heading: "SNAKES, LIZARDS & CHELONIANS",
      plate: "reptile",
      description:
        "An extensive ophidian and lacertilian series, with crocodile, tortoise and the dissected viper.",
      items: [
        "Testudo",
        "Geochelone",
        "Chelonia",
        "Lissemys",
        "Draco",
        "Calotes versicolor",
        "Ptyas mucosa",
        "Viperidae",
        "Crocodylus",
        "Naja naja",
        "Hydrophis",
        "Dendrophis",
        "Dryophis",
        "Echis",
        "Mabuya",
        "Ophiosaurus",
        "Phrynosoma",
        "Typhlops",
        "Uromastyx",
        "Varanus",
        "Tropidonotus",
        "Heloderma",
        "Uropeltidae",
        "Cobra",
        "Crocodile",
        "Dhaman (rat snake)",
        "Gecko",
        "Green snake",
        "Pit viper",
        "Rattlesnake",
        "Sea snake",
        "Striped keelback",
        "Tortoise",
        "Vine snake",
        "Viper",
        "Turtle",
        "Flying lizard",
        "Garden lizard",
        "Rat snake",
        "Shield-tail snake"
      ]
    },
    {
      id: "aves",
      numeral: "XXI",
      title: "Aves",
      heading: "BIRDS OF THE REGION",
      plate: "bird",
      description:
        "A catalogue of regional birds — kingfishers, flycatchers, raptors and waterfowl — from the wildlife checklist.",
      items: [
        "Golden oriole",
        "Indian roller",
        "Bee-eater",
        "Woodpecker",
        "Kingfisher",
        "White-breasted kingfisher",
        "Waterhen",
        "Partridge",
        "Grey partridge",
        "Oriental magpie-robin",
        "Sunbird",
        "Moorhen",
        "Laggar falcon",
        "Asian paradise flycatcher",
        "Wagtail",
        "Pitta",
        "Grey shrike",
        "Robin",
        "Lapwing",
        "Oriole",
        "Pied kingfisher",
        "Rufous treepie",
        "Duck",
        "Gallus",
        "Greater painted snipe",
        "Common myna",
        "Pied cuckoo",
        "Shikra",
        "Baya weaver",
        "Jacana",
        "Red-vented bulbul",
        "Hoopoe",
        "Quail",
        "Tailorbird",
        "Sisy / Lais (unclear)",
        "Babbler",
        "Paradise flycatcher",
        "Spotted dove",
        "Isoel (unclear)",
        "Brahminy kite",
        "Fowl hen",
        "Drongo",
        "Owl",
        "Parakeet",
        "Vulture",
        "Plover",
        "Bulbul",
        "Sparrow",
        "Crow",
        "Black-winged kite",
        "Goose",
        "Ruddy shelduck",
        "Red-wattled lapwing",
        "Eagle owl",
        "Teal / cotton",
        "White goose",
        "Pariah kite"
      ]
    },
    {
      id: "mammalia",
      numeral: "XXII",
      title: "Mammalia",
      heading: "MAMMALS",
      plate: "mammal",
      description:
        "Mammalian specimens and study preparations from the departmental cabinets and wildlife checklist.",
      items: [
        "Pteropus",
        "Chiroptera",
        "Funambulus",
        "Manis crassicaudata",
        "Canis lupus",
        "Herpestes",
        "Ursus",
        "Melursus",
        "Felis",
        "Rat",
        "Guinea pig",
        "Brown mongoose",
        "Bat",
        "Squirrel",
        "Pangolin",
        "Wolf",
        "Mongoose",
        "Bear",
        "Wild cat"
      ]
    }
  ];

  /* Exact shelf-by-shelf jar transcription, Part I of the specimen catalogue. */
  const shelves = [
    {
      id: "shelf-1",
      numeral: "I",
      title: "Aschelminthes and Annelida",
      subtitle: "Recorded jar specimens from the Aschelminthes, Annelida, and associated invertebrate shelf",
      items: [
        "Chalina", "Spongodes", "Chalina", "Horny sponge", "Leucosolenia", "Chalina",
        "Halichindria", "Staghorn", "Jellyfish", "Zooanthus", "Fungia", "Pennatula",
        "physelia", "Sea anemone", "Pennatula", "Zooanthus", "Jelly fish", "Velella",
        "Gorgonium", "Jellyfish", "Guinea worm", "Tapeworm", "Liver fluke",
        "Ascaris male female", "Arenicola", "Amphitrite", "Terebella", "Eunice", "Chetopterus"
      ]
    },
    {
      id: "shelf-2",
      numeral: "II",
      title: "Arthropoda",
      subtitle: "Second shelf — crustaceans, insects and allied forms",
      items: [
        "Albunea", "Ant lion", "Beetle", "Belostoma", "Calappa", "Cockroach", "Crab",
        "Crab Egg mass", "Damsel Fly", "Dystiscus (Dytiscus)", "Ground Beetle",
        "Hermit Crab", "Jelly fish", "Limulus", "Lobster", "Murex", "Pennatula",
        "Phalangium", "Polydesmus", "Porpita", "Prawn", "Rhinoceros beetle",
        "Sacculina", "Scorpion Fly", "Spider", "Squilla", "Squilla Alima Larva",
        "Stick insect", "Unio"
      ]
    },
    {
      id: "shelf-3",
      numeral: "III",
      title: "Third Shelf",
      subtitle: "Mixed invertebrate jars, larvae, cocoons and shells",
      items: [
        "Albunea", "Amphineura (Chiton)", "Aplysia", "Beetle (spelled “Bettle” on one jar)",
        "Beetle Larva", "Caddis Fly", "Campanularia", "Cocoon of Silk worm",
        "Cocoon of Tasar", "Crab", "Crayfish", "Cricket", "Cypraea (Cyprea)",
        "Dragon fly", "Eggs of ...", "Feather Star", "Grasshopper", "Hermit Crab",
        "King Crab", "Ligula", "Loligo", "Mysis", "Nepa", "Phalangium", "Prawn",
        "Ranatra", "Scolopendra", "Sea Urchin", "Spider", "Squilla", "Stick insect",
        "Stone fly", "Termite (Queen)", "Unio", "Xancus"
      ]
    },
    {
      id: "shelf-4",
      numeral: "IV",
      title: "Fourth Shelf",
      subtitle: "Molluscan shells, echinoderms and amphioxus",
      items: [
        "Amphioxus", "Balanus", "Cardium", "Cassidaria", "Conus", "Cypraea (Cyprea)",
        "Doris", "Draco", "Feather Star", "Hermit Crab", "Lepas", "Limnea", "Limulus",
        "Mytilus", "Oliva (Olvia)", "Ostrea", "Patella", "Pentacerous", "Sea anemone",
        "Sea urchin", "Sepia", "Shells of Mollusc", "Star Fish", "Trochus", "Turritella"
      ]
    },
    {
      id: "shelf-5",
      numeral: "V",
      title: "Pisces (Shelf List)",
      subtitle: "Fish, rays, marine jars and anatomical preparations",
      items: [
        "Herpadon", "Ribbon Fish", "Scorpaena", "Flatfish", "Macrones", "Muraena",
        "Chirocentrus dorab", "Rhynocbdella", "Hemiramphus", "Platycephalus", "Eel",
        "Tiger", "Syngnathus", "Pipe Fish", "Anencephallic Monster", "Cobra",
        "Saw Fish", "Octopus", "Tetradon", "Chorinamous", "Clupea", "Pomfret",
        "Mugil", "Amia", "Synaptura", "Electric ray", "Cynoglossus", "Turtle",
        "Porcupine", "Digestive System", "Zygaena", "Ostracion", "Sardine", "Pterois",
        "Serranus", "Arius", "Sting Ray", "Ophiocephalus", "Pseudorhombus"
      ]
    }
  ];

  /* Anatomy and life-history jars recorded in Part II of the cabinet list. */
  const preparations = [
    { name: "Arterial System of Frog", group: "Amphibia", note: "Frog anatomical series" },
    { name: "Brain of Frog", group: "Amphibia", note: "Frog anatomical series" },
    { name: "Digestive System of Frog", group: "Amphibia", note: "Frog anatomical series" },
    { name: "Frog Development", group: "Amphibia", note: "Life-history series" },
    { name: "Life History of Frog", group: "Amphibia", note: "Life-history series" },
    { name: "Reproductive System of Frog", group: "Amphibia", note: "Frog anatomical series" },
    { name: "Venous System of Frog", group: "Amphibia", note: "Frog anatomical series" },
    { name: "Digestive System of Rat", group: "Mammalia", note: "Mammalian anatomy" },
    { name: "Viper Dissected showing Poison Gland", group: "Reptilia", note: "Ophidian anatomy" },
    { name: "Development of Lizard", group: "Reptilia", note: "Life-history series" },
    { name: "Wall Lizard", group: "Reptilia", note: "Representative of Lizard" },
    { name: "Squilla Alima Larva", group: "Crustacea", note: "Larval stage" },
    { name: "Beetle Larva", group: "Insecta", note: "Larval stage" },
    { name: "Cocoon of Silk worm", group: "Insecta", note: "Sericultural specimen" },
    { name: "Cocoon of Tasar", group: "Insecta", note: "Sericultural specimen" },
    { name: "Crab Egg mass", group: "Crustacea", note: "Embryological specimen" },
    { name: "Eggs of ...", group: "Insecta", note: "Label illegible on Shelf III, jar 15" },
    { name: "Shells of Mollusc", group: "Mollusca", note: "Shelf IV, jar 22" },
    { name: "Anencephallic Monster", group: "Pisces", note: "Teratological specimen, Pisces shelf, jar 15" },
    { name: "Digestive System", group: "Pisces", note: "Pisces shelf, jar 30" }
  ];

  /* Flatten catalogue with stable accession numbers. */
  let counter = 0;
  const specimens = [];
  groups.forEach((group) => {
    group.items.forEach((raw) => {
      const entry = typeof raw === "string" ? { name: raw } : raw;
      counter += 1;
      specimens.push({
        accession: "ZM-" + String(counter).padStart(4, "0"),
        name: entry.name,
        note: entry.note || "",
        groupId: group.id,
        groupTitle: group.title,
        plate: group.plate
      });
    });
  });

  /* Build a shelf-reference index: normalised name -> ["I · jar 1", ...] */
  const normalize = (s) =>
    s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  const shelfIndex = {};
  shelves.forEach((shelf) => {
    shelf.items.forEach((label, idx) => {
      const key = normalize(label);
      if (!shelfIndex[key]) shelfIndex[key] = [];
      shelfIndex[key].push("Shelf " + shelf.numeral + " · Jar " + (idx + 1));
    });
  });

  specimens.forEach((spec) => {
    const key = normalize(spec.name);
    spec.shelfRefs = shelfIndex[key] || [];
    if (!spec.shelfRefs.length) {
      /* Match a leading word or parenthetical variant where a jar label differs. */
      const first = key.split(" (")[0];
      if (first.length > 5 && shelfIndex[first]) spec.shelfRefs = shelfIndex[first];
    }
  });

  return { groups, shelves, preparations, specimens };
})();
