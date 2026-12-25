/* ==========================================================================
   EXHIBITION CONTENT — Historical, evolutionary & educational material
   ========================================================================== */

export const NAV_ITEMS = [
  { id: "entrance", label: "Museum Entrance" },
  { id: "galleries", label: "Explore Galleries" },
  { id: "collection", label: "Specimen Collection" },
  { id: "evolution", label: "Evolution" },
  { id: "laboratory", label: "Virtual Laboratory" },
  { id: "darwin", label: "Darwin's Study" },
  { id: "resources", label: "Student Resources" },
  { id: "about", label: "About the Museum" }
];

/* Invertebrate & vertebrate room groupings mapped to catalogue group ids */
export const INVERTEBRATE_GROUPS = [
  "porifera", "cnidaria", "platyhelminthes", "nematoda", "annelida",
  "onychophora", "crustacea", "insecta", "myriapoda", "arachnida",
  "gastropoda", "bivalvia", "cephalopoda", "amphineura", "echinodermata",
  "hemichordata", "protochordata"
];
export const VERTEBRATE_GROUPS = ["pisces", "amphibia", "reptilia", "aves", "mammalia"];

export const ROOMS = [
  { id: "invertebrates", numeral: "I", title: "Hall of Invertebrates", subtitle: "The Unchromate Multitude", plate: "medusa", accent: "#9fc5bc", description: "From cellular sponges to the jointed legions of arthropods, the invertebrate halls preserve the longest chapter of animal history." },
  { id: "vertebrates", numeral: "II", title: "Hall of Vertebrates", subtitle: "Backboned Lineages · Craniata", plate: "fish", accent: "#d9b476", description: "Fishes, amphibians, reptiles, birds and mammals displayed alongside skeletal and anatomical preparations." },
  { id: "evolution", numeral: "III", title: "Gallery of Evolution", subtitle: "Descent with Modification", plate: "chordate", accent: "#c5a46a", description: "Lamarck, Darwin, Wallace, de Vries and the Modern Synthesis — with interactive trees and selection simulations." },
  { id: "fossils", numeral: "IV", title: "Fossil Chamber", subtitle: "Records in Stone", plate: "shell", accent: "#b9a07b", description: "Ammonites, trilobites and the deep chronology of geological time, excavated layer by layer." },
  { id: "laboratory", numeral: "V", title: "Comparative Anatomy Laboratory", subtitle: "Structure & Homology", plate: "frog", accent: "#b79b74", description: "Toggle skeletal, circulatory, digestive and nervous layers across representative vertebrate plans." },
  { id: "darwin", numeral: "VI", title: "Darwin's Study", subtitle: "H.M.S. Beagle, 1831–1836", plate: "bird", accent: "#c99d65", description: "An antique desk, leather journals, handwritten notes and the voyage chart that reshaped natural history." }
];

export const EVOLUTION_TIMELINE = [
  {
    year: "1809",
    figure: "Jean-Baptiste Lamarck",
    theory: "Lamarckism",
    summary: "Proposed that anatomical changes acquired through use and disuse during an organism's lifetime could be inherited by offspring.",
    detail: "In his Philosophie Zoologique, Lamarck argued that environment drives needs, needs drive activity, and repeated activity modifies organs — changes then transmitted by heredity. Though epigenetics has revived interest in non-DNA sequence inheritance, the core Lamarckian mechanism is not supported as a general explanation of adaptation.",
    legacy: "First systematic theory of organic evolution; introduced the concept of adaptation to environment as a driving force."
  },
  {
    year: "1859",
    figure: "Charles Darwin",
    theory: "Darwinism (Natural Selection)",
    summary: "Variation is undirected; heritable variants that improve survival and reproduction increase in frequency over generations.",
    detail: "On the Origin of Species united variation, heredity, overproduction and differential fitness into a single mechanism. Darwin also developed sexual selection, co-evolution and the branching 'tree of life' with common descent as its central structure.",
    legacy: "Provided the unifying explanatory framework of modern biology, supported later by Mendelian genetics and molecular phylogenetics."
  },
  {
    year: "1858",
    figure: "Alfred Russel Wallace",
    theory: "Independent Discovery of Natural Selection",
    summary: "Independently formulated the principle of natural selection while working in the Malay Archipelago.",
    detail: "Wallace's essay 'On the Tendency of Varieties to Depart Indefinitely from the Original Type' was published jointly with Darwin's extracts in 1858. His biogeographical work in Indonesia — including the faunal boundary now called Wallace's Line — shaped evolutionary biology and animal geography.",
    legacy: "Co-discoverer of natural selection; founder of zoogeography and a leading authority on island faunas."
  },
  {
    year: "1901",
    figure: "Hugo de Vries",
    theory: "Mutation Theory",
    summary: "Introduced the term 'mutation' for sudden, discontinuous heritable changes in the germ line.",
    detail: "Working on Oenothera lamarckiana (evening primrose), de Vries proposed that new species arise in single jumps through mutations. Although many of his observed variants were later explained by chromosomal rearrangements and polyploidy rather than single-gene mutations, he correctly identified mutation as the raw material of variation.",
    legacy: "Bridged Darwinian selection with experimental genetics; stimulated the study of heredity and chromosomal change."
  },
  {
    year: "1930s–40s",
    figure: "Fisher, Haldane, Wright, Dobzhansky, Mayr, Simpson",
    theory: "Modern Synthetic Theory (Neo-Darwinism)",
    summary: "Integrated natural selection with Mendelian inheritance, population genetics, speciation and the fossil record.",
    detail: "Mutation supplies variation; recombination reshuffles it; genetic drift, gene flow and natural selection change allele frequencies in populations; reproductive isolation yields new species. The synthesis unified microevolution with macroevolution and remains the core framework of evolutionary biology.",
    legacy: "The operative theory used in contemporary zoology, conservation genetics and phylogenetics; later enriched by evo-devo, epigenetics and horizontal gene transfer."
  }
];

export const BRANCHING_TREE = {
  name: "Vertebrata",
  note: "A simplified cladogram of major vertebrate lineages, showing key derived characters.",
  children: [
    {
      name: "Agnatha (jawless fishes)",
      trait: "Craniates without jaws or paired appendages",
      example: "Petromyzon (lamprey)",
      children: []
    },
    {
      name: "Gnathostomata (jawed vertebrates)",
      trait: "Jaws from the first pharyngeal arch; paired fins/limbs",
      example: "Scoliodon, Amphioxus comparison",
      children: [
        {
          name: "Chondrichthyes (cartilaginous fishes)",
          trait: "Cartilaginous skeleton, placoid scales, ampullae of Lorenzini",
          example: "Scoliodon, Torpedo, Zygaena",
          children: []
        },
        {
          name: "Osteichthyes (bony vertebrates)",
          trait: "Endochondral bone; swim bladder / lungs",
          children: [
            {
              name: "Actinopterygii (ray-finned fishes)",
              trait: "Leptotrichial fin rays",
              example: "Clupea, Hippocampus, Protopterus (sarcopterygian sister)",
              children: []
            },
            {
              name: "Sarcopterygii → Tetrapoda",
              trait: "Lobed fins; later four limbs with digits",
              children: [
                { name: "Amphibia", trait: "Cutaneous respiration; metamorphosis", example: "Bufo, Ambystoma, Frog", children: [] },
                {
                  name: "Amniota",
                  trait: "Shelled egg / internal gestation with amnion",
                  children: [
                    { name: "Reptilia", trait: "Keratinised scales; uricotelic excretion", example: "Naja naja, Crocodylus, Testudo", children: [] },
                    { name: "Aves", trait: "Feathers, endothermy, pneumatic bones", example: "Gallus, kingfishers, raptors", children: [] },
                    { name: "Mammalia", trait: "Hair, mammary glands, heterodont teeth", example: "Rattus, Pteropus, Manis", children: [] }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

export const GEOLOGICAL_SCALE = [
  { name: "Precambrian", range: "4.54 – 541 Ma", label: "Origin of life; earliest multicellular eukaryotes and Ediacaran fauna", fossils: ["Stromatolites", "Ediacaran fronds"], color: "#6d5c49" },
  { name: "Cambrian", range: "541 – 485 Ma", label: "Cambrian explosion of animal phyla; trilobites dominate", fossils: ["Trilobites", "Anomalocaris"], color: "#7c6b53" },
  { name: "Ordovician", range: "485 – 443 Ma", label: "First vertebrates (jawless fish); great marine diversification", fossils: ["Orthocone nautiloids", "Graptolites"], color: "#8a7759" },
  { name: "Silurian", range: "443 – 419 Ma", label: "Jawed fishes; first vascular plants and terrestrial arthropods", fossils: ["Placoderms", "Eurypterids"], color: "#8a7d5c" },
  { name: "Devonian", range: "419 – 359 Ma", label: "Age of Fishes; first tetrapods and early ammonoids", fossils: ["Ammonoids", "Tiktaalik", "Trilobites"], color: "#94835d" },
  { name: "Carboniferous", range: "359 – 299 Ma", label: "Coal forests; giant insects; amniote egg evolves", fossils: ["Meganeura", "Crinoids"], color: "#59705a" },
  { name: "Permian", range: "299 – 252 Ma", label: "Synapsids and reptiles; ends in the greatest mass extinction", fossils: ["Dimetrodon", "Productid brachiopods"], color: "#9a6b53" },
  { name: "Triassic", range: "252 – 201 Ma", label: "Recovery; first dinosaurs, mammals and modern corals", fossils: ["Ammonites", "Early dinosaurs"], color: "#a8754d" },
  { name: "Jurassic", range: "201 – 145 Ma", label: "Dinosaur dominance; first birds and abundant ammonites", fossils: ["Ammonites", "Archaeopteryx", "Belemnites"], color: "#5c7770" },
  { name: "Cretaceous", range: "145 – 66 Ma", label: "Flowering plants; large reptiles; K–Pg extinction", fossils: ["Ammonites", "Trilobite last lineages", "Dinosaur becomes"], color: "#6a7c63" },
  { name: "Cenozoic", range: "66 Ma – Present", label: "Mammalian and avian radiation; herbaceous angiosperms; hominins", fossils: ["Foraminifera", "Mammalian faunas"], color: "#87745c" }
];

export const FOSSIL_SPECIMENS = [
  { name: "Ammonite", scientific: "Ammonoidea", age: "Devonian – Cretaceous", era: "Mesozoic (abundant)", plate: "shell", note: "Extinct cephalopods with chambered, coiled shells; index fossils for Mesozoic marine correlation. ridged sutures distinguish ammonites from nautiloids." },
  { name: "Trilobite", scientific: "Trilobita", age: "Cambrian – Permian", era: "Palaeozoic", plate: "crustacean", note: "Arthropods with a three-lobed calcitic exoskeleton; among the most informative early Palaeozoic index fossils, preserving detailed compound eyes." },
  { name: "Dinosaur (Becomes / Femur)", scientific: "Dinosauria", age: "Triassic – Cretaceous (non-avian)", era: "Mesozoic", plate: "reptile", note: "Archosaurian reptiles with erect limb posture; avian dinosaurs survive today as birds. Hollow, pneumatic bones are frequently preserved." },
  { name: "Nautiloid", scientific: "Nautiloidea", age: "Ordovician – Present", era: "Palaeozoic to Recent", plate: "shell", note: "Chambered cephalopods with simple sutures; Nautilus is a living relic lineage, providing a model for ammonoid buoyancy." },
  { name: "Crinoid", scientific: "Crinoidea", age: "Ordovician – Present", era: "Palaeozoic (abundant)", plate: "echinoderm", note: "Sea lilies with articulated stalk and calyx; stem ossicles form extensive Palaeozoic 'crinoid limestones'." }
];

export const COMPARATIVE_ANATOMY = {
  species: [
    {
      id: "fish", label: "Fish (Scoliodon / Clupea)", plate: "fish",
      systems: {
        skeletal: "Cartilaginous or bony endoskeleton; notochord persists in Chondrichthyes; ver-tebral column, paired pectoral and pelvic girdles, gill arches.",
        circulatory: "Single circuit: two-chambered heart (one atrium, one ventricle) → gills → body → heart. Blood is oxygenated only once per circuit.",
        digestive: "Mouth with jaws and teeth, short oesophagus, J-shaped stomach, spiral valve in sharks increases absorptive surface, separate liver and pancreas.",
        nervous: "Dorsal hollow nerve cord, differentiated brain with large optic lobes and cerebellum; lateral line system detects water vibrations."
      }
    },
    {
      id: "frog", label: "Frog (Amphibia)", plate: "frog",
      systems: {
        skeletal: "Urostyle formed from fused caudal vertebrae; elongated ilia and powerful hind-limb bones for jumping; pectoral girdle with firmisternal or arciferal arrangement.",
        circulatory: "Three-chambered heart (two atria, one ventricle) with double circulation; cutaneous respiration supplements pulmonary exchange; truncus arteriosus with conus arteriosus.",
        digestive: "Long, two-part agnathous tongue, oesophagus, stomach, coiled small intestine, cloaca; liver with gall bladder and pancreas.",
        nervous: "Brain with prominent optic lobes; ten pairs of cranial nerves; sympathetic and parasympathetic trunks; nictitating membrane and tympanic ear."
      }
    },
    {
      id: "rat", label: "Rat (Mammalia)", plate: "mammal",
      systems: {
        skeletal: "Seven cervical vertebrae (constant in nearly all mammals), heterodont dentition with continuously growing incisors, double occipital condyle, abdominal diaphragm.",
        circulatory: "Four-chambered heart with complete separation of oxygenated and deoxygenated blood; left aortic arch; hepatic portal and renal portal systems (reduced).",
        digestive: "Enamel-capped ever-growing incisors, diastema, muscular stomach, long small intestine with villi, caecum and colon; digestive system jar in museum collection.",
        nervous: "Greatly expanded cerebral hemispheres with corpus callosum; highly developed olfactory bulbs; twelve pairs of cranial nerves and span relay for motor control."
      }
    }
  ],
  systems: [
    { id: "skeletal", label: "Skeletal System", note: "Support, protection and leverage" },
    { id: "circulatory", label: "Circulatory System", note: "Transport and gas exchange" },
    { id: "digestive", label: "Digestive System", note: "Nutrition and absorption" },
    { id: "nervous", label: "Nervous System", note: "Integration and response" }
  ]
};

export const HOMOLOGOUS_STRUCTURES = [
  { structure: "Humerus → Radius/Ulna → Carpals → Phalanges", human: "Arm (grasping)", bat: "Wing (flight)", whale: "Flipper (swimming)", bird: "Wing (flight)", conclusion: "Same skeletal plan inherited from a common tetrapod ancestor, modified for divergent functions (divergent evolution)." },
  { structure: "Pectoral girdle", human: "Clavicle + scapula", bat: "Scapula + clavicle + coracoid", whale: "Reduced scapula, no clavicle", bird: "Scapula + coracoid + furcula", conclusion: "Homologous girdle elements adapted to locomotion in air, water and on land." },
  { structure: "Vestigial organs", human: "Appendix, coccyx, auricular muscles, plica semilunaris", bat: "—", whale: "Pelvic bones embedded in body wall; vestigial hind limbs", bird: "Wing claw remnants in hoatzin / embryonic wings", conclusion: "Reduced structures retained from ancestors; some acquire secondary functions (exaptive co-option)." }
];

export const DARWIN_JOURNALS = [
  {
    id: "beagle",
    date: "1831 – 1836",
    title: "Voyage of H.M.S. Beagle",
    subtitle: "Five years around the world as naturalist aboard a ten-gun brig",
    handwriting: "“I have always been a great admirer of the Plinian faces in the old museums; the collection at South America no less than the Geology has interested me deeply.”",
    body: "Darwin sailed from Plymouth in December 1831, surveying the coasts of South America, the Galápagos Islands, Tahiti, New Zealand, Australia and South Africa. He amassed thousands of specimens, noted the geographical replacement of related species, and observed that island forms resembled nearest mainland forms rather than ecologically identical species elsewhere.",
    significance: "Biogeographical patterns, fossil succession and variation among Galápagos mockingbirds and finches supplied the evidence that led, after years of breeding experiments and correspondence, to the theory of natural selection.",
    plates: ["bird", "shell", "reptile"]
  },
  {
    id: "finches",
    date: "1835 – 1845",
    title: "The Finches of the Galápagos",
    subtitle: "Adaptive radiation and the shape of a beak",
    handwriting: "“Seeing this gradation and diversity of structure in one small, intimately related group of birds, one might really fancy that from an original paucity of birds in this archipelago, one species had been taken and modified for different ends.”",
    body: "Darwin collected finches from several islands, later studied by John Gould, who recognized them as a distinct group of closely related species. Differences in beak depth and shape correspond to diet: stout crushing bills for hard seeds, slender probing bills for insects and cactus nectar.",
    significance: "A classic case of adaptive radiation; subsequently measured across decades by Peter and Rosemary Grant, who documented natural selection acting on beak size in response to drought and rainfall.",
    plates: ["bird"]
  },
  {
    id: "origin",
    date: "1859",
    title: "On the Origin of Species",
    subtitle: "One long argument for descent with modification",
    handwriting: "“It is not the strongest of the species that survives, nor the most intelligent, but the one most responsive to change.”",
    body: "Published on 24 November 1859 by John Murray, the first edition of 1,250 copies sold out on the first day. Darwin marshals evidence from artificial selection, homology, embryology, biogeography, the fossil record and the struggle for existence.",
    significance: "Replaced special creation with common descent and natural selection as the organising principle of zoology; its closing image is an entangled bank 'produced by the laws of growth and reproduction'.",
    plates: ["chordate", "fish", "bird"]
  },
  {
    id: "worm",
    date: "1881",
    title: "The Formation of Vegetable Mould through the Action of Worms",
    subtitle: "Darwin's last book — an experiment in plain earth",
    handwriting: "“The worm has played a far more important part in the history of the world than most persons would at first suppose.”",
    body: "Darwin spent decades measuring earthworm castings, burrows and the burial of stones and coins on his lawn at Down House, demonstrating how annelids slowly turn over and renew topsoil.",
    significance: "Founded modern soil ecology and demonstrated the power of patient, quantitative field observation — a fitting final laboratory note from the author of evolution.",
    plates: ["worm"]
  }
];

export const QUIZ_QUESTIONS = [
  {
    q: "Which phylum is characterised by choanocytes, ostia and a spongin or siliceous skeleton?",
    options: ["Cnidaria", "Porifera", "Echinodermata", "Platyhelminthes"], answer: 1,
    explanation: "Choanocytes (collar cells) generate water currents and capture food in Porifera — the earliest branching animal phylum."
  },
  {
    q: "What structural feature distinguishes Chondrichthyes from most Osteichthyes?",
    options: ["Swim bladder", "Cartilaginous skeleton with placoid scales", "Four-chambered heart", "Keratin feathers"], answer: 1,
    explanation: "Sharks and rays possess a skeleton of cartilage (secondarily derived), placoid scales and no swim bladder; their oily liver aids buoyancy."
  },
  {
    q: "Which anatomical trait is shared by crocodilians and birds, supporting their archosaurian relationship?",
    options: ["Three-chambered heart", "Four-chambered heart and unidirectional lung airflow", "External gills", "Urethral pouch"], answer: 1,
    explanation: "Both lineages have a four-chambered heart and unidirectional airflow through rigid lungs — inherited from their common archosaur ancestor."
  },
  {
    q: "Lamarck's mechanism of inheritance differed from Darwin's chiefly because it proposed that…",
    options: ["Variation is random and selection acts on populations", "Acquired characters from use and disuse are inherited", "Mutations arise in jumps", "Species do not change over time"], answer: 1,
    explanation: "Lamarck proposed use-and-disuse inheritance driven by need; Darwin proposed undirected heritable variation filtered by differential reproductive success."
  },
  {
    q: "Which structure is NOT homologous to the human arm?",
    options: ["Bat wing", "Whale flipper", "Bird wing", "Insect wing"], answer: 3,
    explanation: "Insect wings arise from body-wall outgrowths of the thorax and are analogous (convergent), not homologous to the tetrapod forelimb."
  },
  {
    q: "What is the chief adaptive significance of the axolotl's paedomorphosis?",
    options: ["It allows permanent aquatic life and extraordinary tissue regeneration", "It produces a keratinised egg shell", "It enables powered flight", "It eliminates the need for gills"], answer: 0,
    explanation: "Retention of larval gills and aquatic morphology into sexual maturity is neoteny; axolotls also regenerate limbs, tail and organs without scarring."
  },
  {
    q: "Which organ system in the rat is constant at seven cervical vertebrae in nearly all mammals?",
    options: ["Digestive", "Skeletal", "Respiratory", "Excretory"], answer: 1,
    explanation: "Seven cervical vertebrae are a deeply conserved mammalian trait, from shrews to giraffes and whales."
  },
  {
    q: "Who independently arrived at the principle of natural selection while working in the Malay Archipelago?",
    options: ["Hugo de Vries", "Alfred Russel Wallace", "Thomas Huxley", "Jean-Baptiste Lamarck"], answer: 1,
    explanation: "Wallace sent his essay to Darwin in 1858, prompting the joint publication of their papers by the Linnean Society."
  }
];

export const IDENTIFICATION_CHALLENGE = [
  { clue: "Four horseshoe-shaped gonads visible through a translucent bell; marginal tentacles; cosmopolitan coastal medusa.", answer: "Aurelia", options: ["Aurelia", "Physalia", "Pennatula", "Velella"], explanation: "Aurelia aurita, the moon jellyfish, is recognised by its four horseshoe gonads." },
  { clue: "A dry, warty anuran with parotoid glands behind the eyes; walks rather than leaps; spends much of the year on land.", answer: "Bufo", options: ["Bufo", "Hyla", "Rana", "Pipa"], explanation: "Bufo bufo, the common toad, has prominent parotoid glands and a more terrestrial habit than most frogs." },
  { clue: "Elongated proboscis, collar and trunk; pharyngeal gill slits; burrowing hemichordate linking echinoderms and chordates.", answer: "Balanoglossus", options: ["Amphioxus", "Balanoglossus", "Herdmania", "Nereis"], explanation: "Balanoglossus is an enteropneust hemichordate, the acorn worm." },
  { clue: "Eight muscular arms, blue haemocyanin blood, three hearts and chromatophore-rich skin.", answer: "Octopus", options: ["Sepia", "Loligo", "Octopus", "Aplysia"], explanation: "Octopus vulgaris has eight arms, three hearts and copper-based haemocyanin." },
  { clue: "Hollow dorsal nerve cord and notochord persisting throughout life, buried tail-first in clean coastal sand.", answer: "Amphioxus", options: ["Amphioxus", "Balanoglossus", "Petromyzon", "Scoliodon"], explanation: "Branchiostoma (amphioxus), the lancelet, retains all three chordate hallmarks as an adult." }
];

export const GLOSSARY = [
  ["Adaptation", "A heritable trait that increases an organism's fitness in a particular environment, shaped by selection over generations."],
  ["Analogous structures", "Structures with similar function but independent evolutionary origin, e.g. insect and bird wings (convergent evolution)."],
  ["Amniote", "Vertebrate whose embryo develops within an amnion — reptiles, birds and mammals — permitting reproduction away from free water."],
  ["Biogeography", "The study of the geographical distribution of species and the historical processes (dispersal, vicariance, extinction) producing it."],
  ["Cloaca", "Common terminal chamber for digestive, urinary and reproductive tracts in amphibians, reptiles, birds and monotremes."],
  ["Convergent evolution", "Independent evolution of similar adaptations in distantly related lineages facing comparable selective pressures."],
  ["Deuterostome", "Bilateral animal in which the blastopore becomes the anus and coelom forms by enterocoely; includes echinoderms and chordates."],
  ["Divergent evolution", "Accumulation of differences between related populations or lineages, often yielding distinct adaptations from a shared ancestor."],
  ["Endothermy", "Maintenance of body temperature chiefly through internally generated metabolic heat (birds and mammals)."],
  ["Fitness", "Relative reproductive contribution of a genotype or phenotype to subsequent generations — not merely strength or longevity."],
  ["Homologous structures", "Structures derived from a common ancestral form, though their current functions may differ, e.g. tetrapod forelimbs."],
  ["Heterochrony", "Evolutionary change in the timing or rate of developmental events; paedomorphosis retains juvenile traits in adults."],
  ["Index fossil", "A widely distributed, short-lived, easily recognised fossil used to date and correlate rock strata."],
  ["Lamarckism", "The hypothesis that characters acquired through use and disuse during an organism's lifetime can be inherited by offspring."],
  ["Metamorphosis", "A pronounced post-embryonic transformation of body form, as in tadpole-to-frog or larva-to-adult insects."],
  ["Modern Synthesis", "The early-twentieth-century integration of Darwinian selection with Mendelian genetics and population thinking."],
  ["Notochord", "Flexible dorsal axial rod of cephalochordates and vertebrate embryos that defines the chordate body plan."],
  ["Paedomorphosis", "Retention of ancestral juvenile characteristics in the sexually mature adult (neoteny or progenesis)."],
  ["Pseudocoelom", "Fluid-filled body cavity only partly lined by mesoderm, characteristic of nematodes and rotifers."],
  ["Selection pressure", "Any environmental factor that systematically affects survival or reproductive success of differing phenotypes."],
  ["Vestigial organ", "A reduced or non-functional structure inherited from an ancestor that was functional in earlier lineages."]
];

export const VIRTUAL_PRACTICALS = [
  {
    id: "frog-dissection",
    title: "Practical I · Frog Anatomical Systems",
    duration: "45 min · Museum Frog Series",
    objective: "Relate the seven frog preparations in the cabinet (arterial, venous, digestive, reproductive, brain, development, life history) to form and function.",
    steps: [
      "Examine the external morphology: moist glandular skin, nictitating membrane, tympanum and webbed digits. Note the absence of a neck and tail in the adult.",
      "Trace the arterial system from the truncus arteriosus: carotid, systemic and pulmocutaneous arches. Compare with the three-chambered heart.",
      "Follow the venous return through the sinus venosus and hepatic portal circulation, noting the renal portal system characteristic of anurans.",
      "Open the digestive tract: agnathous tongue, oesophagus, stomach, duodenum, coiled ileum and cloaca; identify liver, gall bladder and pancreas.",
      "Compare the 'Frog Development' and 'Life History of Frog' jars, identifying gill-bearing tadpoles, limb buds and metamorphic regression of the tail."
    ],
    checklist: ["External characters recorded", "Arterial & venous arches compared", "Digestive organs identified", "Metamorphic stages sequenced"]
  },
  {
    id: "mollusc-shell",
    title: "Practical II · Molluscan Shell Morphology",
    duration: "35 min · Shell Drawers & Shelf IV",
    objective: "Distinguish gastropod, bivalve and cephalopod plans using the museum's reference shells and jars.",
    steps: [
      "Orient a dextral gastropod shell (Pila, Cypraea, Murex, Conus): identify apex, spire, suture, body whorl, aperture and operculum.",
      "Compare the globose apple snail Pila globosa with the cowrie Cypraea, noting the reflected lip and mantle-enamelled surface.",
      "Examine bivalves (Unio, Mytilus, Cardium, Ostrea): umbo, growth lines, ligament, hinge teeth and adductor muscle scars.",
      "Contrast shell reduction in cephalopods (Octopus, Loligo, Sepia), where internalised or lost shells accompany active locomotion.",
      "Record which specimens appear on Shelf III and Shelf IV jar registers."
    ],
    checklist: ["Gastropod landmarks labelled", "Bivalve hinge and umbo located", "Cephalopod shell condition noted", "Shelf references cross-checked"]
  },
  {
    id: "comparative-skeleton",
    title: "Practical III · Comparative Vertebrate Skeleton",
    duration: "40 min · Hall of Vertebrates",
    objective: "Identify homologous elements across fish, amphibian and mammalian skeletons and infer functional modification.",
    steps: [
      "Compare the pectoral girdle of Scoliodon (coracoid bar), Frog (firmisternal/arciferal) and Rat (scapula + clavicle).",
      "Trace the humerus–radius/ulna–carpals–digits sequence in each specimen; note the urostyle of the frog and seven cervical vertebrae of the rat.",
      "Examine heterodont dentition in the rat: ever-growing incisors, diastema and cheek teeth, contrasting with homodont fish teeth.",
      "Map each modification to its locomotor or dietary adaptation, distinguishing homology from analogy."
    ],
    checklist: ["Homologous bones matched", "Girdle differences recorded", "Dentition compared", "Adaptations explained"]
  }
];

export const GUIDED_TOUR = [
  { stop: 1, target: "entrance", title: "The Antique Doors", text: "Begin at the carved mahogany doors of the Department of Zoology. Notice the engraved brass nameplate and the warmth of the hall beyond." },
  { stop: 2, target: "galleries", title: "The Great Hall", text: "Look upward to the suspended whale skeleton — a reminder of the scale of vertebrate life — and to the illuminated glass cabinets lining the walls." },
  { stop: 3, target: "room-invertebrates", title: "Hall of Invertebrates", text: "Open a wooden drawer to reveal sponges, jellyfish, insects and shells. Compare the radial symmetry of Cnidaria with the bilateral plan of Arthropoda." },
  { stop: 4, target: "room-vertebrates", title: "Hall of Vertebrates", text: "Follow the backboned lineage from cartilaginous fishes through amphibians and reptiles to birds and mammals." },
  { stop: 5, target: "evolution", title: "Gallery of Evolution", text: "Walk the timeline from Lamarck through Darwin and Wallace to the Modern Synthesis, then test natural selection in the simulation." },
  { stop: 6, target: "fossils", title: "Fossil Chamber", text: "Excavate a fossil and explore the geological time scale — deep time made tangible through ammonites and trilobites." },
  { stop: 7, target: "laboratory", title: "Comparative Anatomy Laboratory", text: "Toggle skeletal, circulatory, digestive and nervous systems across fish, frog and rat to see homology in action." },
  { stop: 8, target: "darwin", title: "Darwin's Study", text: "Turn the pages of the leather journals and trace the Beagle's voyage across the chart." },
  { stop: 9, target: "collection", title: "The Specimen Collection", text: "Search all 392 departmental names, cross-reference the 157 shelf jars, and inspect detailed scientific profiles with the magnifying glass." }
];

export const STUDY_NOTE_SECTIONS = [
  {
    title: "I. Classification of the Animal Kingdom",
    body: `The departmental catalogue arranges 392 recorded names under 22 taxonomic divisions, following the broad hierarchical framework used in nineteenth- and twentieth-century zoology teaching:

Kingdom → Phylum → Class → Order → Family → Genus → Species

Major phyla represented: Porifera, Cnidaria, Platyhelminthes, Nematoda, Annelida, Onychophora, Arthropoda (Crustacea, Insecta, Myriapoda, Arachnida), Mollusca (Gastropoda, Bivalvia, Cephalopoda, Amphineura), Echinodermata, Hemichordata and Chordata (Protochordata, Pisces, Amphibia, Reptilia, Aves, Mammalia).

Note: The museum's jar labels preserve historical genus-level and common-name labels; they are a record of collections, not a revised modern taxonomy.`
  },
  {
    title: "II. Evidence for Evolution",
    body: `1. Comparative anatomy — homologous structures (tetrapod forelimbs) reflect common descent; analogous structures (insect and bird wings) reflect convergent selection.
2. Embryology — shared pharyngeal pouches, notochord and post-anal tail in vertebrate embryos reveal common chordate ancestry.
3. Biogeography — island faunas resemble nearest mainland forms (Darwin's Galápagos; Wallace's Line).
4. Fossil succession — trilobites in Palaeozoic strata, ammonites in Mesozoic strata, and transitional forms such as Tiktaalik and Archaeopteryx.
5. Molecular homology — conserved genes (e.g. Hox clusters, cytochrome c) yield phylogenies congruent with morphological evidence.
6. Direct observation — antibiotic resistance, pesticide resistance and Grant's finch beak shifts document selection in real time.`
  },
  {
    title: "III. Theories of Evolution",
    body: `Lamarckism (1809): use and disuse plus inheritance of acquired characters — historically important, not supported as the general mechanism.
Darwinism (1859): undirected heritable variation + overproduction + differential reproductive success = natural selection; plus sexual selection.
Mutation Theory (de Vries, 1901): discontinuous heritable changes supply new variation; induced mutation is now a cornerstone of genetics.
Modern Synthesis (1930s–50s): population genetics unites mutation, recombination, gene flow, genetic drift, selection and reproductive isolation (speciation).
Contemporary extensions: evo-devo, epigenetics, horizontal gene transfer and ecological niche construction.`
  },
  {
    title: "IV. Comparative Vertebrate Circulation",
    body: `Fish: two-chambered heart, single circulation (heart → gills → body). Pressure drops across gill capillaries.
Amphibia: three-chambered heart (two atria, one ventricle), double circulation with some mixing; cutaneous respiration.
Non-crocodilian reptiles: three-chambered heart with partial ventricular septum; reduced mixing.
Crocodilians, birds, mammals: four-chambered heart, complete separation of pulmonary and systemic circuits, supporting high metabolic rates and endothermy in birds and mammals.`
  },
  {
    title: "V. Exam Checklist — Key Terms",
    body: `Homology vs analogy · Convergent vs divergent evolution · Paedomorphosis / neoteny · Deuterostome vs protostome · Pseudocoelom vs true coelom · Amniotic egg · Index fossil · Adaptive radiation · Genetic drift · Fitness · Selection pressure · Modern Synthesis · Vestigial organ · Allopatric vs sympatric speciation · Cryptic species · Species concepts (biological, morphological, phylogenetic).`
  }
];
