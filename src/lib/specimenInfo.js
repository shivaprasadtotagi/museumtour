import { getProfile } from "../data/profiles.js";
import { MUSEUM_DATA } from "../data/catalogue.js";

/* Division-level scientific context for departmental jar labels that carry no
   species determination. Explicitly labelled as such in the information panel. */
const DIVISION_NOTES = {
  porifera: {
    commonName: "Sponge (division-level label)",
    habitat: "Predominantly marine, from the intertidal zone to the deep sea; a few freshwater species.",
    distribution: "Worldwide in suitable submerged habitats; especially diverse in tropical reefs and temperate rocky coasts.",
    morphology: "Asymmetrical or radially symmetrical colonies of cells organised around a system of inhalant ostia, canals and exhalant oscula; skeleton of spongin fibres and/or siliceous or calcareous spicules.",
    adaptations: "Choanocyte-driven filter feeding; cellular totipotency and regeneration; chemical defences; skeletal networks resist wave stress and predation.",
    evolutionarySignificance: "Porifera are the earliest-diverging animal phylum and illuminate the transition from unicellular choanoflagellate ancestors to multicellular animals.",
    conservation: "Varies by species; habitat destruction and over-collection affect some commercially harvested demosponges.",
    facts: ["Sponges lack true tissues and organs yet possess several specialised cell types.", "Water enters through thousands of ostia and exits via one or more oscula."],
    references: ["Hooper, J.N.A. & van Soest, R.W.M. (eds.) (2002). Systema Porifera. Kluwer.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed. Oxford University Press."]
  },
  cnidaria: {
    commonName: "Cnidarian (division-level label)",
    habitat: "Almost exclusively marine, in plankton, reefs, rocky shores and deep water; a few freshwater hydroids.",
    distribution: "Cosmopolitan, from polar to tropical seas.",
    morphology: "Radially symmetrical diploblastic animals with two tissue layers surrounding mesoglea, a gastrovascular cavity with one opening, and characteristic cnidocytes (stinging cells). Life cycle may include sessile polyp and free-swimming medusa stages.",
    adaptations: "Nematocysts for prey capture and defence; nerve net coordination; hydrostatic skeleton; symbiotic zooxanthellae in reef-building corals.",
    evolutionarySignificance: "Cnidarians mark the earliest evolution of true animal tissues, a nervous system and axial patterning shared with bilaterians.",
    conservation: "Reef-forming corals are severely threatened by ocean warming, acidification and bleaching; many are protected under CITES.",
    facts: ["Cnidocytes discharge mechanically in milliseconds — among the fastest cellular processes in animals.", "Coral reefs cover less than 1% of the seabed yet support roughly a quarter of marine species."],
    references: ["Ruppert, E.E., Fox, R.S. & Barnes, R.D. (2004). Invertebrate Zoology, 7th ed.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."]
  },
  platyhelminthes: {
    commonName: "Flatworm (division-level label)",
    habitat: "Marine and freshwater sediments, moist terrestrial habitats, or as internal parasites of animals.",
    distribution: "Worldwide; parasitic groups follow the distribution of their hosts.",
    morphology: "Bilaterally symmetrical, dorsoventrally flattened triploblastic acoelomates with a gastrovascular cavity (or absence of a gut in tapeworms), flame cells for osmoregulation and protonephridia.",
    adaptations: "Flattening increases surface-area-to-volume ratio for diffusion; parasitic forms possess scolex attachment organs, resistant tegument and hermaphroditic reproduction.",
    evolutionarySignificance: "Platyhelminthes clarify the evolution of bilateral symmetry, cephalisation and triploblasty; their simple excretory and nervous systems provide a baseline for comparing bilaterian body plans.",
    conservation: "Most free-living species are unassessed; parasitic species are managed through public health and veterinary measures.",
    facts: ["Many planarians regenerate a complete body from small fragments.", "Tapeworms lack a digestive tract entirely and absorb nutrients through their tegument."],
    references: ["Schmidt, G.D. & Roberts, L.S. (2005). Foundations of Parasitology, 7th ed.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."]
  },
  nematoda: {
    commonName: "Roundworm (division-level label)",
    habitat: "Soil, freshwater, marine sediments and the digestive or tissue spaces of plants and animals.",
    distribution: "Ubiquitous — the most abundant animals in many soils and marine benthic communities.",
    morphology: "Unsegmented, cylindrical, tapered bilaterians with a tough collagenous cuticle, pseudocoelom, longitudinal muscles only and a complete straight digestive tract with separate mouth and anus.",
    adaptations: "Cuticle moulting (ecdysis) permits growth; resistant eggs survive adverse conditions; high reproductive output and direct development in many parasitic species.",
    evolutionarySignificance: "Nematodes are a key ecdysozoan phylum; Caenorhabditis elegans became the first animal with a fully sequenced genome and a complete cell-lineage map.",
    conservation: "Most species are unassessed; soil nematode diversity is an indicator of ecosystem health.",
    facts: ["Nematodes have no circular muscles, so they move by dorsoventral undulation.", "Enormous numbers occur in a single handful of fertile soil."],
    references: ["Barnes, R.D. (ed.) (2004). Invertebrate Zoology, 7th ed.", "Blaxter, M. (2011). Nematodes: the worm and its relatives. PLOS Biology."]
  },
  annelida: {
    commonName: "Segmented worm (division-level label)",
    habitat: "Marine and freshwater bottoms, moist soil and damp leaf litter; some leeches are ectoparasitic.",
    distribution: "Worldwide.",
    morphology: "Bilaterally symmetrical, metameric coelomates with a segmented body, chaetae (in most polychaetes and oligochaetes), a closed circulatory system and a ventral nerve cord with segmental ganglia.",
    adaptations: "Metamerism permits regional specialisation and efficient burrowing via hydrostatic coelomic compartments; clitellum produces cocoons for terrestrial reproduction; leeches have suckers and anticoagulant saliva.",
    evolutionarySignificance: "Annelid metamerism and coelomic organisation illuminate the origin of segmented body plans; relationships with sipunculans and echiurans have reshaped annelid systematics.",
    conservation: "Wetland and soil degradation threaten some species; earthworms are vital ecosystem engineers.",
    facts: ["Darwin's final book studied how earthworms form vegetable mould and bury surface objects.", "The giant tube worm Riftia thrives at hydrothermal vents without a mouth or gut, relying on symbiotic bacteria."],
    references: ["Brusca, R.C. et al. (2023). Invertebrates, 4th ed.", "Darwin, C. (1881). The Formation of Vegetable Mould through the Action of Worms."]
  },
  onychophora: {
    commonName: "Velvet worm (division-level label)",
    habitat: "Humid tropical and subtropical forest floor, leaf litter, rotting wood and damp rock crevices.",
    distribution: "Disjunct Gondwanan distribution in the Neotropics, Afrotropics, Indo-Malaya and Australasia.",
    morphology: "Soft, velvety integument with numerous unjointed lobopod legs terminating in claws, paired antennae, jaws, slime papillae and a haemocoel with dorsal heart.",
    adaptations: "Adhesive slime ejected under pressure entangles prey; tracheal respiration; moist cuticle restricts them to humid microhabitats.",
    evolutionarySignificance: "Onychophorans are the living sister group of Arthropoda, preserving intermediate traits between annelid-like lobopods and jointed arthropod appendages.",
    conservation: "Many species are narrowly endemic and listed as Vulnerable or Endangered owing to deforestation and climate dryness.",
    facts: ["Their tiny jaws are modified lobopod claws.", "The name Peripatus was coined by Guilding in 1825."],
    references: ["Brusca, R.C. et al. (2023). Invertebrates, 4th ed.", "Oliveira, I.S. et al. (2012). Zoological Journal of the Linnean Society."]
  },
  crustacea: {
    commonName: "Crustacean (division-level label)",
    habitat: "Marine plankton and benthos, freshwater, and a few terrestrial habitats (woodlice, land crabs).",
    distribution: "Worldwide, from abyssal trenches to ephemeral pools.",
    morphology: "Arthropods with a chitinous exoskeleton, jointed appendages, typically two pairs of antennae, biramous limbs and a nauplius larval stage; gills or modified carapace surfaces for gas exchange.",
    adaptations: "Exoskeleton moulting (ecdysis) allows growth; jointed limbs permit swimming, walking and feeding specialisation; compound eyes and osmoregulatory organs support diverse habitats.",
    evolutionarySignificance: "Crustacea plus Hexapoda form Pancrustacea; the nauplius larva and biramous limb are key evidences of arthropod homology and developmental evolution.",
    conservation: "Many freshwater and cave species are threatened by habitat loss, pollution and invasive species; marine stocks are fisheries-managed.",
    facts: ["Barnacles are crustaceans that cement themselves head-first to rocks and feed with feathered cirri.", "The nauplius larva has three pairs of appendages and a single median eye."],
    references: ["Ruppert, E.E. et al. (2004). Invertebrate Zoology.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."]
  },
  insecta: {
    commonName: "Insect (division-level label)",
    habitat: "Almost every terrestrial and freshwater habitat; some secondarily marine.",
    distribution: "Worldwide; more than one million described species.",
    morphology: "Three tagmata (head, thorax, abdomen), three pairs of thoracic legs, usually two pairs of wings, one pair of antennae and a tracheal respiratory system opening through spiracles.",
    adaptations: "Wings enabled the first powered animal flight; complete or incomplete metamorphosis partitions life stages; exoskeleton and tracheae reduce water loss; diverse mouthparts and social organisation.",
    evolutionarySignificance: "Insects dominated terrestrial ecosystems from the Carboniferous onward and drive angiosperm pollination, decomposition and food webs; they are central to studies of flight, metamorphosis and eusociality.",
    conservation: "Widespread declines in insect abundance are documented in many regions owing to habitat loss, pesticides and climate change.",
    facts: ["Insects were the first animals to evolve powered flight, more than 300 million years ago.", "Silk moth cocoons in this collection represent sericultural specimens used in teaching."],
    references: ["Grimaldi, D. & Engel, M.S. (2005). Evolution of the Insects. Cambridge University Press.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."]
  },
  myriapoda: {
    commonName: "Centipede or millipede (division-level label)",
    habitat: "Damp soil, leaf litter, rotting logs and under stones.",
    distribution: "Worldwide except Antarctica; most diverse in tropical forests.",
    morphology: "Elongate, segmented arthropods with a head bearing antennae and mandibles, numerous trunk segments and many pairs of legs; centipedes (Chilopoda) have one pair per segment, millipedes (Diplopoda) two pairs on diplosegments.",
    adaptations: "Forcipules poison fangs in centipedes for predation; defensive coiling and repellent secretions in millipedes; tracheal respiration and water-resistant cuticle for terrestrial life.",
    evolutionarySignificance: "Myriapods are a major terrestrial arthropod lineage whose segmental and appendage patterning informs hypotheses on the evolution of the arthropod body plan.",
    conservation: "Many cave and island species are range-restricted and sensitive to habitat disturbance.",
    facts: ["Centipedes are carnivorous predators; millipedes are chiefly detritivores.", "Some millipedes can roll into a tight defensive spiral."],
    references: ["Brusca, R.C. et al. (2023). Invertebrates, 4th ed.", "Ruppert, E.E. et al. (2004). Invertebrate Zoology."]
  },
  arachnida: {
    commonName: "Arachnid (division-level label)",
    habitat: "Terrestrial leaf litter, grassland, forest, deserts, caves and human dwellings; some mites freshwater or marine.",
    distribution: "Worldwide.",
    morphology: "Two body tagmata (prosoma and opisthosoma), four pairs of walking legs, chelicerae and pedipalps, no antennae and no wings; book lungs and/or tracheae.",
    adaptations: "Silk production and venom in spiders and pseudoscorpions; pedipalp pincers and telson sting in scorpions; external or internal digestion of prey.",
    evolutionarySignificance: "Arachnids illustrate the chelicerate body plan, independent terrestrial invasion from aquatic ancestors and repeated evolution of silk and venom systems.",
    conservation: "Most species are unassessed; habitat loss and collection affect some large endemic species; scorpions are harvested for antivenom." ,
    facts: ["Scorpions fluoresce under ultraviolet light due to compounds in their cuticle.", "Harvestmen (Phalangium, 'harvest spiders') are arachnids but not spiders."],
    references: ["Brusca, R.C. et al. (2023). Invertebrates, 4th ed.", "Ruppert, E.E. et al. (2004). Invertebrate Zoology."]
  },
  gastropoda: {
    commonName: "Gastropod (division-level label)",
    habitat: "Marine intertidal and deep sea, freshwater and terrestrial habitats.",
    distribution: "Worldwide; the largest molluscan class with over 60,000 described species.",
    morphology: "Asymmetric head with tentacles and typically a radula, a broad muscular foot, and (in most species) a single spirally coiled shell; torsion rotates the mantle cavity anteriorly during development.",
    adaptations: "Operculum seals the shell against desiccation; pulmonate lung enables terrestrial life; radula rasps algae or prey; shell shape and sculpture vary with wave exposure and predation.",
    evolutionarySignificance: "Gastropod torsion and shell coiling are classic developmental and biomechanical models; pulmonates document the invasion of land by molluscs.",
    conservation: "Freshwater gastropods are among the most imperilled animal groups; island land snails have suffered severe extinctions.",
    facts: ["Torsion is a 180° rotation of the visceral mass and mantle cavity, distinct from the coiling of the shell.", "Pila globosa breathes through both a gill and a pulmonary sac."],
    references: ["Ruppert, E.E. et al. (2004). Invertebrate Zoology.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."]
  },
  bivalvia: {
    commonName: "Bivalve (division-level label)",
    habitat: "Marine and freshwater bottoms, burrowing in sediment or attached to hard substrata.",
    distribution: "Worldwide.",
    morphology: "Laterally compressed body enclosed between two hinged calcitic valves united by a ligament, with a ventral muscular foot, paired ctenidial gills and no radula or distinct head.",
    adaptations: "Filter feeding with mucous gill sheets; siphons permit burrowing while maintaining water flow; adductor muscles close the valves against predators and desiccation; byssal threads anchor mussels.",
    evolutionarySignificance: "Bivalves show reduction of the molluscan head and expansion of the gills for suspension feeding, a striking contrast with gastropods and cephalopods.",
    conservation: "Freshwater mussels are severely threatened by dams, siltation and invasive species; marine bivalves support major aquaculture industries.",
    facts: ["The umbo is the oldest, beak-like portion of each valve.", "Pearls form when a mollusc deposits nacre around an irritant within the mantle."],
    references: ["Ruppert, E.E. et al. (2004). Invertebrate Zoology.", "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."]
  },
  cephalopoda: {
    commonName: "Cephalopod (division-level label)",
    habitat: "Marine pelagic and benthic zones from shallow reefs to the abyss.",
    distribution: "Worldwide in oceans; absent from fresh water.",
    morphology: "Elongate body with a muscular mantle, head bearing large camera-type eyes, 8 or 10 arms (or more in nautiloids), a funnel for jet propulsion, closed circulatory system and reduced or internalised shell (except Nautilus).",
    adaptations: "Chromatophores and papillae for rapid camouflage; ink sac; jet propulsion; copper-based haemocyanin blood; distributed neural processing along the arms.",
    evolutionarySignificance: "Cephalopods evolved large brains, complex eyes and closed circulation independently of vertebrates, offering a premier case of convergent evolution and alternative intelligence.",
    conservation: "Most species are unassessed; overfishing and ocean change affect commercially important cephalopods.",
    facts: ["Three hearts circulate blue, copper-rich haemocyanin blood.", "The chambered Nautilus is the sole surviving externally shelled cephalopod."],
    references: ["Crook, R.J. (2021). Behavioral and Neural Biology of Cephalopods. Current Biology.", "Ruppert, E.E. et al. (2004). Invertebrate Zoology."]
  },
  amphineura: {
    commonName: "Chiton (division-level label)",
    habitat: "Rocky marine shores, from the intertidal zone to deep water, clinging to stones and shells.",
    distribution: "Worldwide, most diverse on temperate rocky coasts.",
    morphology: "Flattened oval body with a muscular foot, a head reduced without eyes or tentacles, a radula with mineralised teeth, and eight overlapping dorsal shell plates embedded in a girdle.",
    adaptations: "Eight articulated plates and a strong foot allow firm adhesion and conforming to irregular rock surfaces; teeth are reinforced with iron-bearing magnetite for rasping encrusting algae.",
    evolutionarySignificance: "Polyplacophorans retain a segmented series of shell plates and repeated gills, offering insight into the ancestral molluscan body plan.",
    conservation: "Most species are unassessed; intertidal habitat alteration and acidification are potential pressures.",
    facts: ["A chiton's girdle may bear scales, spines or bristles.", "Some chiton radular teeth are among the hardest biomineralised materials known."],
    references: ["Brusca, R.C. et al. (2023). Invertebrates, 4th ed.", "Ruppert, E.E. et al. (2004). Invertebrate Zoology."]
  },
  echinodermata: {
    commonName: "Echinoderm (division-level label)",
    habitat: "Marine seafloors from intertidal shores to the abyss; no freshwater or terrestrial species.",
    distribution: "Worldwide in all oceans.",
    morphology: "Pentaradial (five-rayed) adults derived from bilateral larvae, with a calcareous mesodermal skeleton of ossicles, a water vascular system driving tube feet and a complete digestive tract.",
    adaptations: "Hydraulic tube feet for adhesion, locomotion and feeding; eversible stomach in many sea stars; autotomy and regeneration; spines and pedicellariae for defence.",
    evolutionarySignificance: "Echinoderms are the closest invertebrate sister group of chordates (Ambulacraria); their adult radial symmetry evolves from bilateral larvae, a key case of developmental evolution.",
    conservation: "Sea star wasting disease and ocean warming affect some populations; some sea urchins are harvested for fisheries.",
    facts: ["There are no truly terrestrial or freshwater echinoderms.", "Tube feet operate hydraulically through the water vascular system and madreporite."],
    references: ["Ruppert, E.E. et al. (2004). Invertebrate Zoology.", "Binyon, J. (1972). Physiology of Echinoderms. Pergamon."]
  },
  hemichordata: {
    commonName: "Acorn worm (division-level label)",
    habitat: "Marine burrows in sand and mud from the intertidal zone to the deep sea; some colonial pterobranchs.",
    distribution: "Worldwide oceans.",
    morphology: "Body divided into proboscis, collar and trunk; numerous pharyngeal gill slits; a dorsal collar nerve cord and a stomochord; no notochord and no vertebral column.",
    adaptations: "Mucus-coated proboscis collects deposited organic matter; gill slits partition feeding currents and permit passive filtration; burrow linings stabilise sediment.",
    evolutionarySignificance: "Together with echinoderms, hemichordates form Ambulacraria, the sister group of Chordata; pharyngeal gill slits and dorsal nerve cords clarify the pre-vertebrate chordate blueprint.",
    conservation: "Most species are unassessed; sensitive to sediment disturbance and coastal pollution.",
    facts: ["The stomochord was once mistaken for a notochord, giving the group its historical name.", "Balanoglossus was described in 1865 and shaped nineteenth-century debates on chordate ancestry."],
    references: ["Cameron, C.B. (2005). Integrative and Comparative Biology.", "Barnes, R.D. (ed.) (2004). Invertebrate Zoology."]
  },
  protochordata: {
    commonName: "Protochordate (division-level label)",
    habitat: "Clean coarse marine sands (cephalochordates) or sessile on submerged surfaces (tunicates).",
    distribution: "Worldwide in temperate and tropical seas.",
    morphology: "Small marine chordates retaining a notochord, dorsal hollow nerve cord and pharyngeal gill slits throughout life or in the larval stage; tunicates possess a cellulose-like tunic.",
    adaptations: "Filter feeding through a mucous pharyngeal sheet; amphioxus burrows tail-first and can swim; tunicate larvae settle and metamorphose into sedentary adults.",
    evolutionarySignificance: "Cephalochordates and tunicates are the two invertebrate chordate lineages; amphioxus retains the ancestral chordate body plan and informs reconstructions of the vertebrate ancestor.",
    conservation: "Amphioxus populations decline with coastal sand extraction; most tunicate species are unassessed.",
    facts: ["Tunicates are the only animals known to synthesise cellulose.", "Amphioxus has no skull, jaws, paired limbs or true heart."],
    references: ["Putnam, N.H. et al. (2008). The amphioxus genome. Nature.", "Ruppert, E.E. et al. (2004). Invertebrate Zoology."]
  },
  pisces: {
    commonName: "Fish / marine specimen (division-level label)",
    habitat: "Freshwater, estuarine, coastal and open-ocean waters.",
    distribution: "Worldwide across nearly all aquatic habitats.",
    morphology: "Aquatic gill-breathing vertebrates with paired fins, a segmented vertebral column and usually scales, jaws and a swim bladder; includes cartilaginous fishes (Chondrichthyes) and ray-finned and lobe-finned bony fishes.",
    adaptations: "Streamlined bodies and fins for swimming; gills with counter-current exchange; lateral line mechanoreception, electroreception in sharks; buoyancy regulation via oily liver or swim bladder.",
    evolutionarySignificance: "Fishes encompass the oldest vertebrate radiations; lobe-finned fishes gave rise to tetrapods, while cartilaginous fishes illuminate the evolution of jaws and paired appendages.",
    conservation: "Overfishing, bycatch, habitat loss and pollution threaten many species; shark and ray populations are particularly vulnerable owing to slow life histories.",
    facts: ["Sharks replace their teeth continuously throughout life.", "The electric ray Torpedo generates voltage from modified branchial muscle."],
    references: ["Compagno, L.J.V. (1984). Sharks of the World. FAO.", "Nelson, J.S. (2016). Fishes of the World, 5th ed. Wiley."]
  },
  amphibia: {
    commonName: "Amphibian (division-level label)",
    habitat: "Freshwater and damp terrestrial habitats; biphasic life cycles in most species.",
    distribution: "Worldwide outside Antarctica and extreme deserts; most diverse in tropical rainforests.",
    morphology: "Moist, glandular, permeable skin without keratinised scales; typically an aquatic larval stage with gills metamorphosing into a lung-breathing, four-limbed adult; three-chambered heart and urostyle in anurans.",
    adaptations: "Cutaneous respiration and water uptake through vascularised skin; projectile tongue; vocal sacs; aestivation and hibernation; thyroid-controlled metamorphosis.",
    evolutionarySignificance: "Amphibians and their Devonian tetrapod relatives document the vertebrate transition from water to land; their permeable skin makes them sensitive environmental indicators.",
    conservation: "Amphibians are among the most threatened vertebrate classes, affected by chytridiomycosis, habitat loss, pesticides and climate change.",
    facts: ["The museum holds seven frog anatomical and life-history preparations, from arterial and venous systems to development series.", "Most salamanders can regenerate limbs, tail and portions of the heart and brain."],
    references: ["Duellman, W.E. & Trueb, L. (1994). Biology of Amphibians. Johns Hopkins University Press.", "AmphibiaWeb (2024). University of California, Berkeley."]
  },
  reptilia: {
    commonName: "Reptile (division-level label)",
    habitat: "Terrestrial, freshwater, marine and arboreal habitats across warm and temperate regions.",
    distribution: "Worldwide except Antarctica (marine forms reach polar seas).",
    morphology: "Amniote vertebrates with keratinised epidermal scales, horny beak or jaws, uricotelic nitrogen excretion and (in most) a three-chambered heart with partial ventricular septum; crocodilians have four heart chambers.",
    adaptations: "Waterproof integument and amniotic egg reduce dependence on free water; ectothermic thermoregulation via behaviour; venom and constriction in snakes; osteoderm armour in crocodilians and chelonians.",
    evolutionarySignificance: "Reptiles were the first fully terrestrial amniotes; birds and mammals both descend from Palaeozoic amniote lineages, and crocodilians are the closest living relatives of birds.",
    conservation: "Many reptiles are threatened by habitat loss, illegal trade and invasive predators; all crocodilians and chelonians are regulated under CITES.",
    facts: ["Crocodilians can replace each tooth repeatedly throughout life.", "Temperature-dependent sex determination occurs in many turtles and crocodilians."],
    references: ["Grigg, G. et al. (2015). Crocodiles: Biology, Husbandry and Diseases. CABI.", "Casewell, N.R. et al. (2013). BMC Evolutionary Biology."]
  },
  aves: {
    commonName: "Bird (division-level label)",
    habitat: "Terrestrial, aerial, freshwater and marine habitats worldwide.",
    distribution: "Cosmopolitan, including polar regions and remote oceanic islands.",
    morphology: "Feathered, endothermic amniotes with a four-chambered heart, pneumatic bones, a keratinous beak, no teeth, a syrinx for vocalisation and unidirectional airflow through rigid parabronchial lungs.",
    adaptations: "Feathers for insulation and flight; high metabolic rates sustained by efficient respiration and circulation; lightweight fused skeleton; complex migration, navigation and song learning.",
    evolutionarySignificance: "Birds are living theropod dinosaurs, emerging in the Jurassic; they demonstrate the evolution of flight, endothermy and unidirectional lungs from reptilian ancestors.",
    conservation: "Many island and migratory species are threatened by habitat loss, collisions, climate change and invasive predators; the passenger pigeon and dodo are historic extinction warnings.",
    facts: ["Darwin studied Galápagos mockingbirds and finches during the Beagle voyage.", "Air flows one way through avian lungs, extracting oxygen on both inhalation and exhalation."],
    references: ["Lovette, I.J. & Fitzpatrick, J.W. (eds.) (2016). Handbook of Bird Biology, 3rd ed. Wiley.", "Darwin, C. (1839). The Voyage of the Beagle."]
  },
  mammalia: {
    commonName: "Mammal (division-level label)",
    habitat: "Terrestrial, fossorial, arboreal, freshwater and marine habitats across all continents.",
    distribution: "Worldwide, from polar ice to deserts and deep oceans.",
    morphology: "Endothermic amniotes with hair or fur, mammary glands, three middle-ear ossicles, a single lower jaw bone (dentary), heterodont teeth and a muscular diaphragm; seven cervical vertebrae in almost all species.",
    adaptations: "Lactation and extended parental care; insulation and high metabolic rate; differentiated dentition for diverse diets; large, elaborated cerebral cortex and complex social behaviour.",
    evolutionarySignificance: "Mammals arose from Palaeozoic synapsids and diversified after the K–Pg extinction; convergent evolution in cetaceans, bats and fossorial mammals illustrates powerful selection on shared skeletal plans.",
    conservation: "Many large mammals are Endangered or Critically Endangered owing to habitat loss, overexploitation and climate change; all cetaceans are protected internationally.",
    facts: ["The seven frog and rat anatomical jars in this collection include the digestive system of rat — a standard mammalian teaching preparation.", "Bats are the only mammals capable of sustained powered flight."],
    references: ["Wilson, D.E. & Mittermeier, R.A. (eds.) (2009–2019). Handbook of the Mammals of the World. Lynx.", "Krinke, G.J. (ed.) (2000). The Laboratory Rat. Academic Press."]
  }
};

export function resolveSpecimenInfo(specimen) {
  const curated = getProfile(specimen.name);
  const group = MUSEUM_DATA.groups.find((g) => g.id === specimen.groupId);
  const division = DIVISION_NOTES[specimen.groupId] || {};

  if (curated) {
    return {
      ...curated,
      curated: true,
      accession: specimen.accession,
      label: specimen.name,
      groupTitle: specimen.groupTitle,
      groupDescription: group?.description || "",
      shelfRefs: specimen.shelfRefs || [],
      curatorNote: specimen.note || ""
    };
  }

  return {
    curated: false,
    commonName: division.commonName || `${specimen.groupTitle} specimen`,
    scientificName: specimen.name,
    taxonomy: `Kingdom Animalia · Division: ${specimen.groupTitle}${group ? ` (${group.heading.toLowerCase()})` : ""} · Departmental accession ${specimen.accession}`,
    labelNote: "Departmental jar or cabinet label only — no species-level determination is asserted. The account below describes the taxonomic division to which the label belongs, with representative examples from the collection.",
    habitat: division.habitat || "Not recorded on the departmental label.",
    distribution: division.distribution || "Not recorded on the departmental label.",
    morphology: division.morphology || group?.description || "Not recorded on the departmental label.",
    adaptations: division.adaptations || "Not recorded on the departmental label.",
    evolutionarySignificance: division.evolutionarySignificance || "Not recorded on the departmental label.",
    conservation: division.conservation || "Not assessed for this departmental label.",
    facts: division.facts || [],
    references: division.references || [],
    plate: specimen.plate || "shell",
    accession: specimen.accession,
    label: specimen.name,
    groupTitle: specimen.groupTitle,
    groupDescription: group?.description || "",
    shelfRefs: specimen.shelfRefs || [],
    curatorNote: specimen.note || ""
  };
}
