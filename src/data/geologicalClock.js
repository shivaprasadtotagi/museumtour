/* Geological time scale arranged as a 12-sector clock face.
   Sectors are evenly spaced for legibility (not proportional to duration).
   Ages follow the International Chronostratigraphic Chart (Ga = billion years ago; Ma = million years ago). */
export const GEOLOGICAL_CLOCK = [
  {
    name: "Hadean–Archean", range: "4.54 – 2.50 Ga", clock: "I", color: "#5d4b46",
    life: "Earth's crust, oceans and the first microbial life; stromatolite-like microbial mats appear by ~3.5 Ga.",
    events: "Moon-forming impact (~4.5 Ga); earliest preserved rocks and detrital zircons; oxygenic photosynthesis evolves in cyanobacteria."
  },
  {
    name: "Proterozoic", range: "2.50 Ga – 541 Ma", clock: "II", color: "#736048",
    life: "Great Oxidation Event, eukaryotic cells, multicellular algae and the first Ediacaran soft-bodied animals.",
    events: "Banded iron formations; glacial 'Snowball Earth' episodes; rise of atmospheric oxygen enables complex life."
  },
  {
    name: "Cambrian", range: "541 – 485 Ma", clock: "III", color: "#8a7759",
    life: "Cambrian explosion: nearly all major animal phyla appear, including trilobites, brachiopods and early chordates.",
    events: "Rapid diversification of body plans; biomineralised skeletons and complex predator–prey ecosystems."
  },
  {
    name: "Ordovician", range: "485 – 443 Ma", clock: "IV", color: "#9c8662",
    life: "First jawless vertebrates; great marine diversification of molluscs, trilobites, corals and graptolites.",
    events: "End-Ordovician mass extinction (~444 Ma), the second largest in Earth history, during Gondwanan glaciation."
  },
  {
    name: "Silurian", range: "443 – 419 Ma", clock: "V", color: "#a29669",
    life: "First jawed fishes (placoderms), vascular land plants and terrestrial arthropods; jawless ostracoderms flourish.",
    events: "Recovery from Ordovician extinction; early forest ecosystems and the first tetrapod-like lobe-finned fishes."
  },
  {
    name: "Devonian", range: "419 – 359 Ma", clock: "VI", color: "#a68a5b",
    life: "Age of Fishes: placoderms, sharks and bony fishes; first tetrapods (Tiktaalik, Acanthostega) and early ammonoids.",
    events: "Colonisation of land by plants and arthropods; Late Devonian extinctions reef ecosystems collapse."
  },
  {
    name: "Carboniferous", range: "359 – 299 Ma", clock: "VII", color: "#5f7d65",
    life: "Vast coal forests; giant insects (Meganeura); first amniotes and early syntropods; marine crinoids and brachiopods.",
    events: "High atmospheric oxygen; burial of organic carbon lowers CO₂ and triggers Gondwanan glaciation."
  },
  {
    name: "Permian", range: "299 – 252 Ma", clock: "VIII", color: "#a26b50",
    life: "Synapsids ('mammal-like reptiles') dominate; reptiles diversify; last trilobites and tabulate corals persist.",
    events: "Pangaea assembles; end-Permian 'Great Dying' (~252 Ma) eliminates ~80–90% of marine species."
  },
  {
    name: "Triassic", range: "252 – 201 Ma", clock: "IX", color: "#b67c4c",
    life: "Recovery from mass extinction; first dinosaurs, pterosaurs, mammals, modern corals and ammonites.",
    events: "Pangaea begins to rift; end-Triassic extinction opens ecological space for dinosaur dominance."
  },
  {
    name: "Jurassic", range: "201 – 145 Ma", clock: "X", color: "#5f8580",
    life: "Dinosaur dominance; first birds (Archaeopteryx); abundant ammonites, belemnites and marine reptiles.",
    events: "Break-up of Pangaea; warm greenhouse climate with high sea levels and widespread epicontinental seas."
  },
  {
    name: "Cretaceous", range: "145 – 66 Ma", clock: "XI", color: "#71866b",
    life: "Flowering plants radiate alongside bees and butterflies; large non-avian dinosaurs; ammonites and mosasaurs.",
    events: "Chicxulub asteroid impact and Deccan volcanism cause the K–Pg extinction (~66 Ma), ending non-avian dinosaurs."
  },
  {
    name: "Cenozoic", range: "66 Ma – Present", clock: "XII", color: "#8f795e",
    life: "Mammalian and avian radiation after K–Pg; grasses, grassland faunas, hominins and modern marine faunas.",
    events: "Continents approach modern positions; Himalayan uplift, Miocene grasslands, Pleistocene ice ages and human evolution."
  }
];
