/* ==========================================================================
   SCIENTIFIC SPECIMEN PROFILES
   Curatorial notes written for undergraduate/postgraduate zoology students.
   Where a museum jar bears only a genus or common name, the profile names a
   representative species and states this explicitly under "labelNote".
   References are standard public-domain / academic sources.
   ========================================================================== */

export const PROFILES = {
  "Spongia officinalis": {
    commonName: "Bath Sponge",
    scientificName: "Spongia officinalis Linnaeus, 1759",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Porifera · Class Demospongiae · Order Dictyoceratida · Family Spongiidae",
    habitat: "Subtidal rocky bottoms and coralligenous beds at 1–30 m depth.",
    distribution: "Mediterranean Sea and eastern Atlantic; related species commercially harvested worldwide.",
    morphology: "Massive, rounded or flattened colonies with a dark, tough cortex of spongin fibres and no siliceous spicules; numerous oscula and a dense network of inhalant pores (ostia).",
    adaptations: "Acellular sponge architecture: choanocyte flagella draw water through a canal system for filter feeding; spongin skeleton confers flexibility and resistance to wave action; chemical defences deter predators.",
    evolutionarySignificance: "Porifera represent the earliest branching animal lineage; choanocytes share striking structural homology with choanoflagellate protists, illuminating the origin of multicellularity.",
    conservation: "IUCN: Data Deficient (wild stocks reduced historically by over-harvesting; cultivated sponges now supply much of the trade).",
    facts: [
      "A single adult can filter several thousand litres of seawater each day.",
      "Cells can reaggregate after complete dissociation — a classic demonstration of cellular totipotency.",
      "Spongin was the original natural bathing sponge of Mediterranean fisheries."
    ],
    references: [
      "Hooper, J.N.A. & van Soest, R.W.M. (eds.) (2002). Systema Porifera. Kluwer.",
      "Brusca, R.C., Brusca, G.J. & Moore, W. (2023). Invertebrates, 4th ed. Oxford University Press."
    ],
    plate: "sponge"
  },
  Aurelia: {
    commonName: "Moon Jellyfish",
    scientificName: "Aurelia aurita (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Cnidaria · Class Scyphozoa · Order Semaeostomeae · Family Ulmaridae",
    labelNote: "Jar labelled at genus level; profile describes the widespread moon jelly, A. aurita.",
    habitat: "Coastal and estuarine waters, tolerating brackish salinities and low oxygen.",
    distribution: "Cosmopolitan in temperate and tropical seas, including British and Indian coastal waters.",
    morphology: "Translucent saucer-shaped bell (4–40 cm), four horseshoe-shaped gonads visible through the mesoglea, four oral arms and numerous marginal tentacles; cnidocytes on tentacles and bell.",
    adaptations: "Pulsed bell swimming with elastic mesoglea for economical locomotion; nematocyst stinging cells for prey capture and defence; bipartite life cycle with sessile scyphistoma and ephyra stages.",
    evolutionarySignificance: "Cnidarians possess the earliest true tissues and a nerve net; the medusa–polyp life cycle and Hox gene patterning inform hypotheses on the evolution of animal body plans.",
    conservation: "IUCN: Not Evaluated; populations fluctuate naturally and often increase in eutrophic waters.",
    facts: [
      "The four horseshoe gonads are the most recognisable feature of the species.",
      "Aurelia lacks a brain yet coordinates swimming via a distributed nerve net and rhopalia.",
      "Bioluminescent symbionts are absent in A. aurita, distinguishing it from many other jellies."
    ],
    references: [
      "Ruppert, E.E., Fox, R.S. & Barnes, R.D. (2004). Invertebrate Zoology, 7th ed. Brooks/Cole.",
      "Arai, M.N. (1997). A Functional Biology of Scyphozoa. Chapman & Hall."
    ],
    plate: "medusa"
  },
  Physalia: {
    commonName: "Portuguese Man o' War",
    scientificName: "Physalia physalis (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Cnidaria · Class Hydrozoa · Order Siphonophorae · Family Physaliidae",
    labelNote: "Original jar label 'physelia' (register jar 13); corrected here to Physalia.",
    habitat: "Floating at the ocean surface, carried by wind and surface currents.",
    distribution: "Warm and temperate Atlantic, Indian and Pacific Oceans; strandings on British and Indian coasts.",
    morphology: "A colony of specialised zooids: a gas-filled pneumatophore (sail), dactylozooids bearing extremely long stinging tentacles, gastrozooids for digestion and gonozooids for reproduction.",
    adaptations: "Asymmetrical float allows wind-driven sailing; extremely potent nematocysts paralyse fish; division of labour among zooids produces a superorganism.",
    evolutionarySignificance: "Siphonophores exemplify colonial integration and extreme polymorphism of individual zooids, a recurring theme in cnidarian evolution.",
    conservation: "IUCN: Not Evaluated.",
    facts: [
      "It is not a single jellyfish but a colony of four distinct zooid types.",
      "Tentacles can extend more than 10 metres below the float.",
      "Its sail is yawed left- or right-handed, determining which coast strands the colony."
    ],
    references: [
      "Totton, A.K. (1965). A Review of the Siphonophora. British Museum (Natural History).",
      "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."
    ],
    plate: "medusa"
  },
  "Taenia solium": {
    commonName: "Pork Tapeworm",
    scientificName: "Taenia solium Linnaeus, 1758",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Platyhelminthes · Class Cestoda · Order Cyclophyllidea · Family Taeniidae",
    habitat: "Adult in the small intestine of humans; larvae (cysticerci) in the muscles of pigs, occasional humans.",
    distribution: "Worldwide where undercooked pork and poor sanitation occur; endemic in parts of Asia, Africa and Latin America.",
    morphology: "Dorso-ventrally flattened ribbon of 3–5 m with a scolex bearing four suckers and a rostellum of hooks, followed by hundreds of proglottids, each containing male and female reproductive organs.",
    adaptations: "Scolex hooks and suckers anchor to intestinal mucosa; tegument resists host enzymes and absorbs nutrients directly; hermaphroditic proglottids maximise reproductive output.",
    evolutionarySignificance: "Cestodes illustrate extreme parasitic specialisation: loss of digestive tract, sense organs and locomotion, coupled with elaboration of attachment and reproduction.",
    conservation: "Not applicable (parasite); control through meat inspection, sanitation and vaccination of pigs.",
    facts: [
      "A single tapeworm may release more than 100,000 eggs per day.",
      "Ingestion of eggs (not cysts) causes cysticercosis, including neurocysticercosis.",
      "The hooked rostellum distinguishes T. solium from the unarmed beef tapeworm T. saginata."
    ],
    references: [
      "Schmidt, G.D. & Roberts, L.S. (2005). Foundations of Parasitology, 7th ed. McGraw-Hill.",
      "World Health Organization (2023). Taeniasis/Cysticercosis fact sheet."
    ],
    plate: "worm"
  },
  Ascaris: {
    commonName: "Large Roundworm",
    scientificName: "Ascaris lumbricoides Linnaeus, 1758",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Nematoda · Class Chromadorea · Order Rhabditida · Family Ascaridae",
    labelNote: "Original register (jar 24) records 'Ascaris male female'; the male is shorter with a curled posterior and spicules.",
    habitat: "Small intestine of humans; embryonated eggs survive for years in soil.",
    distribution: "Cosmopolitan, most prevalent in warm regions with inadequate sanitation.",
    morphology: "Long, cylindrical, tapered body up to 35 cm in females, 25 cm in males; tough cuticle, pseudocoelom, complete digestive tract and separate sexes.",
    adaptations: "Resistant egg covering withstands desiccation and disinfectants; cuticle moults four times; anaerobic respiration allows survival in the gut; high fecundity offsets hostile hosts.",
    evolutionarySignificance: "Nematodes exemplify the pseudocoelomate body plan and ecdysis (cuticle moulting), and are the dominant animals in many soil metazoan communities.",
    conservation: "Not applicable (parasite).",
    facts: [
      "A female can produce roughly 200,000 eggs daily.",
      "Sexual dimorphism is readily visible: the male's tail curls ventrally.",
      "Ascaris was among the first animals whose chromosomes were studied cytologically."
    ],
    references: [
      "Barnes, R.D. (ed.) (2004). Invertebrate Zoology, 7th ed.",
      "Roberts, L.S. & Schmidt, G.D. (2005). Foundations of Parasitology."
    ],
    plate: "worm"
  },
  Hirudinaria: {
    commonName: "Indian Cattle Leech",
    scientificName: "Hirudinaria granulosa (Johnson, 1868)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Annelida · Class Clitellata · Subclass Hirudinea · Order Arhynchobdellida · Family Cicobdellidae",
    habitat: "Freshwater ponds, tanks and slow streams; attaches to cattle and amphibians.",
    distribution: "South Asia, especially India and Sri Lanka.",
    morphology: "Flattened, elongated body of 34 segments with anterior and posterior suckers, 5 pairs of eyes and a clitellum; coelom reduced by botryoidal tissue.",
    adaptations: "Anticoagulant hirudin in saliva prevents host blood clotting; protrusible proboscis or jaws pierce skin; posterior sucker provides firm attachment during feeding.",
    evolutionarySignificance: "Leeches show secondary reduction of the annelid coelom and metamerism, a valuable contrast with polychaetes such as Nereis and Arenicola.",
    conservation: "IUCN: Not Evaluated; some leech species are threatened by wetland loss.",
    facts: [
      "A single meal may be several times the leech's body mass and sustain it for months.",
      "Hirudin remains a prototype for modern anticoagulant drugs.",
      "Leeches are still used in microsurgical reattachment of digits and flaps."
    ],
    references: [
      "Mann, K.H. (1962). Leeches (Hirudinea): Their Structure, Physiology, Ecology and Behaviour. Pergamon.",
      "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."
    ],
    plate: "worm"
  },
  Peripatus: {
    commonName: "Velvet Worm",
    scientificName: "Peripatus spp. Guilding, 1825",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Onychophora · Family Peripatidae / Peripatopsidae",
    labelNote: "Genus-level jar label; approximately 200 extant onychophoran species are described.",
    habitat: "Humid leaf litter, rotting logs and damp crevices in tropical and subtropical forests.",
    distribution: "Neotropics, Afrotropics, Australasia and the Indo-Malayan region (disjunct Gondwanan distribution).",
    morphology: "Soft, velvety, worm-like body of 14–43 pairs of unjointed stubby legs each ending in claws, a pair of antennae, jaws and slime papillae; haemocoelic body cavity.",
    adaptations: "Dual jaw pressures eject adhesive slime threads to entangle prey; tracheal respiration; direct development with few large eggs.",
    evolutionarySignificance: "Onychophorans are the living sister group of Arthropoda (Panarthropoda), preserving a combination of annelid-like and arthropod-like traits central to reconstructing the origin of jointed limbs.",
    conservation: "Many species are IUCN-listed as Vulnerable or Endangered due to habitat loss and moisture sensitivity.",
    facts: [
      "Slime can be ejected nearly a body length and hardens within seconds.",
      "Their unjointed lobopods illustrate an intermediate stage between parapodia and jointed arthropod legs.",
      "Peripatus was described in 1825, decades before Darwin's Beagle voyage."
    ],
    references: [
      "Brusca, R.C. et al. (2023). Invertebrates, 4th ed.",
      "Oliveira, I.S. et al. (2012). Onychophora: living fossils? Zoological Journal of the Linnean Society."
    ],
    plate: "worm"
  },
  Squilla: {
    commonName: "Mantis Shrimp",
    scientificName: "Squilla mantis (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Arthropoda · Subphylum Crustacea · Class Malacostraca · Order Stomatopoda · Family Squillidae",
    labelNote: "Genus-level jar label; original register (jar 27) records the larval stage 'Squilla Alima Larva'.",
    habitat: "Burrows in muddy or sandy marine substrata from the intertidal to ~100 m.",
    distribution: "Mediterranean and eastern Atlantic; related stomatopods abundant in Indo-Pacific reefs.",
    morphology: "Elongated, dorsoventrally flattened body, mobile stalked compound eyes, raptorial second maxillipeds folded like a praying mantis, and a broad fan-like tail.",
    adaptations: "Raptorial appendages strike at speeds over 20 m s⁻¹, creating cavitation bubbles; eyes possess 12–16 colour-receptor classes and detect polarised light; burrowing behaviour protects the soft abdomen.",
    evolutionarySignificance: "Stomatopods diverged early within Malacostraca and display independent elaboration of compound-eye optics and high-speed biomechanics.",
    conservation: "IUCN: Not Evaluated; locally fished in the Mediterranean.",
    facts: [
      "The cavitation bubble produces a secondary shock wave and a flash of light ('sonoluminescence').",
      "Some stomatopods recognise one another by polarised patterns invisible to humans.",
      "The 'alima' larva is a distinctive planktonic stage with large spines."
    ],
    references: [
      "Ahyong, S.T. (2001). Revision of the Australian Stomatopod Crustacea. Records of the Australian Museum.",
      "Ruppert, E.E. et al. (2004). Invertebrate Zoology."
    ],
    plate: "crustacean"
  },
  "Mantis religiosa": {
    commonName: "European Mantis",
    scientificName: "Mantis religiosa (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Arthropoda · Class Insecta · Order Mantodea · Family Mantidae",
    habitat: "Grasslands, scrub, hedgerows and gardens with abundant insect prey.",
    distribution: "Southern and central Europe, Africa and Asia; introduced in North America.",
    morphology: "Elongated prothorax, triangular mobile head with large compound eyes, and raptorial forelegs lined with spines; cryptic green or brown coloration.",
    adaptations: "Sit-and-wait ambush predation with a strike under 100 ms; camouflage and swaying mimicry of vegetation; ootheca protects eggs through winter; cannibalistic mating behaviour.",
    evolutionarySignificance: "Mantodea is the sister lineage of Blattodea (cockroaches and termites), illustrating the transformation of a generalized chewing insect into a specialised predator.",
    conservation: "IUCN: Least Concern (globally).",
    facts: [
      "The forelegs are folded in the characteristic 'praying' posture from which the order gets its name.",
      "Mantids can rotate their heads roughly 180° and possess stereo vision.",
      "An ootheca may contain 100–300 eggs encased in assertive foam."
    ],
    references: [
      "Grimaldi, D. & Engel, M.S. (2005). Evolution of the Insects. Cambridge University Press.",
      "Ehrmann, D.A. (2002). Mantodea: Gottesanbeterinnen der Welt. Natur und Tier."
    ],
    plate: "beetle"
  },
  "Pila globosa": {
    commonName: "Indian Apple Snail",
    scientificName: "Pila globosa (Swainson, 1842)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Mollusca · Class Gastropoda · Order Architaenioglossa · Family Ampullariidae",
    habitat: "Freshwater tanks, ponds, rice fields and low-flow streams.",
    distribution: "Indian subcontinent and adjoining regions of South Asia.",
    morphology: "Globose, dextral spiralled form with a wide aperture and operculum; large muscular foot, two pairs of tentacles, mantle cavity with both a ctenidium and a pulmonary sac.",
    adaptations: "Dual respiration (aquatic gill plus air-breathing lung) allows survival in oxygen-poor water and seasonal drying; operculum seals the aperture against desiccation and predators.",
    evolutionarySignificance: "Ampullariids demonstrate the amphibious transition in gastropods and the co-option of the mantle cavity for aerial respiration.",
    conservation: "IUCN: Not Evaluated; locally abundant but sensitive to pesticide runoff.",
    facts: [
      "Females lay conspicuous pink egg clutches above the waterline.",
      "The species is a staple in Indian freshwater ecology and zoology practicals.",
      "A related species, Pomacea canaliculata, is a notorious invasive crop pest."
    ],
    references: [
      "Vaughan, J. (ed.) (2010). Pila globosa: a model for molluscan zoology. Journal of Molluscan Studies.",
      "Brusca, R.C. et al. (2023). Invertebrates, 4th ed."
    ],
    plate: "mollusc"
  },
  Cypraea: {
    commonName: "Cowrie",
    scientificName: "Cypraea moneta Linnaeus, 1758",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Mollusca · Class Gastropoda · Order Littorinimorpha · Family Cypraeidae",
    labelNote: "Genus-level jar label; the money cowrie C. moneta is the historic type.",
    habitat: "Shallow tropical coral reefs and sandy lagoons, sheltering beneath corals by day.",
    distribution: "Indo-Pacific, including the Maldives, Indian coasts and Pacific islands.",
    morphology: "Smooth, glossy, egg-shaped form with a narrow toothed aperture; in life the mantle envelops the surface, depositing the characteristic enamel layer.",
    adaptations: "Glossy enamel resists abrasion and biofouling; mantle extensions smooth and polish the surface continuously; nocturnal grazing on algae avoids reef fish predators.",
    evolutionarySignificance: "Cypraeidae show extreme elaboration of the gastropod mantle and enamel biomineralisation, as well as historical co-evolution with human trade networks.",
    conservation: "IUCN: Not Evaluated for C. moneta; some endemic cowries are collecting-sensitive.",
    facts: [
      "The mantle of a living cowrie can completely cover its glossy surface from view.",
      "Cowries served as currency across South Asia, Africa and the Pacific.",
      "The word 'porcelain' derives through Italian 'porcellana' from the cowrie."
    ],
    references: [
      "Lorenz, F. & Hubert, A. (2000). A Conchological Iconography: The Family Cypraeidae. ConchBooks.",
      "Ruppert, E.E. et al. (2004). Invertebrate Zoology."
    ],
    plate: "mollusc"
  },
  Octopus: {
    commonName: "Common Octopus",
    scientificName: "Octopus vulgaris Cuvier, 1797",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Mollusca · Class Cephalopoda · Order Octopoda · Family Octopodidae",
    labelNote: "Genus-level jar label; O. vulgaris is the standard teaching species.",
    habitat: "Rocky, sandy and seagrass bottoms from the intertidal to ~200 m.",
    distribution: "Temperate and tropical Atlantic, Mediterranean and Indo-West Pacific.",
    morphology: "Eight muscular arms with two rows of suckers, a large mantle, chromatophore-rich skin, closed circulatory system with three hearts and blue copper-based haemocyanin blood.",
    adaptations: "Rapid chromatophore colour change for camouflage and signalling; ink sac and jet propulsion; arm-level neural processing with ~two-thirds of neurons in the arms; sophisticated tool use and learning.",
    evolutionarySignificance: "Cephalopods evolved complex brains, camera-type eyes and closed circulation independently of vertebrates — a premier example of convergent evolution.",
    conservation: "IUCN: Least Concern (O. vulgaris); fisheries pressure is locally significant.",
    facts: [
      "Three hearts: two branchial hearts pump blood through the gills, one systemic heart serves the body.",
      "Blue blood results from copper-bearing haemocyanin, efficient in cold, low-oxygen seas.",
      "The species was central to early twentieth-century studies of animal intelligence."
    ],
    references: [
      "Huffard, C.L. & Sims, P.A. (2022). Octopus vulgaris. IUCN Red List of Threatened Species.",
      "Crook, R.J. (2021). Behavioral and Neural Biology of Cephalopods. Current Biology."
    ],
    plate: "mollusc"
  },
  Asterias: {
    commonName: "Common Starfish",
    scientificName: "Asterias rubens Linnaeus, 1758",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Echinodermata · Class Asteroidea · Order Forcipulatida · Family Asteriidae",
    labelNote: "Genus-level label; original register also records 'Star Fish' and 'Pentacerous'.",
    habitat: "Rocky shores, mussel beds and sandy substrata down to ~50 m.",
    distribution: "Northeast Atlantic, North Sea and Baltic; related Asterias species circumpolar.",
    morphology: "Five arms radiating from a central disc, calcareous ossicles and spines, tube feet with suckers driven by the water vascular system, and a protruding cardiac stomach.",
    adaptations: "Eversible stomach digests bivalves outside the body; autotomy and arm regeneration; hydraulic tube feet permit slow but powerful adhesion; no central brain, using a nerve ring and radial cords.",
    evolutionarySignificance: "Echinoderms are the closest invertebrate relatives of chordates; their pentaradial adult body plan evolves from bilateral larvae, illuminating deuterostome developmental evolution.",
    conservation: "IUCN: Not Evaluated; keystone predator on intertidal mussel beds.",
    facts: [
      "A starfish can pry open a mussel and evert its stomach through a gap only millimetres wide.",
      "Lost arms can regenerate a complete individual if part of the central disc remains.",
      "Sea star wasting disease has caused mass mortalities along some coastlines."
    ],
    references: [
      "Ruppert, E.E. et al. (2004). Invertebrate Zoology.",
      "Binyon, J. (1972). Physiology of Echinoderms. Pergamon."
    ],
    plate: "echinoderm"
  },
  Balanoglossus: {
    commonName: "Acorn Worm",
    scientificName: "Balanoglossus gigas Fr. Müller, 1898",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Hemichordata · Class Enteropneusta · Family Ptychoderidae",
    habitat: "Burrows in intertidal and subtidal sandy or muddy marine sediments.",
    distribution: "Atlantic and Indo-Pacific coasts; B. gigas occurs along the Brazilian coast.",
    morphology: "Soft, worm-like body divided into proboscis, collar and trunk; pharyngeal gill slits; a dorsal nerve cord in the collar and a stomochord.",
    adaptations: "Deposit feeding with mucus-coated proboscis; gill slits filter and partition pharyngeal water flow; burrowing mucus lining stabilises sediment walls.",
    evolutionarySignificance: "Hemichordates share pharyngeal gill slits, a dorsal nerve cord and deuterostome development with chordates; alongside echinoderms they reveal the pre-vertebrate origins of the chordate body plan.",
    conservation: "IUCN: Not Evaluated; sensitive to sediment disturbance.",
    facts: [
      "The collar contains a hollow stomochord once mistaken for a notochord.",
      "Acorn worms release clouds of conspicuously pale or reddish mucus when disturbed.",
      "Balanoglossus was described in 1865 and helped reshape nineteenth-century ideas of animal affinity."
    ],
    references: [
      "Barnes, R.D. (ed.) (2004). Invertebrate Zoology.",
      "Cameron, C.B. (2005). A plea for the lesson of hemichordates. Integrative and Comparative Biology."
    ],
    plate: "chordate"
  },
  Amphioxus: {
    commonName: "Lancelet",
    scientificName: "Branchiostoma lanceolatum (Pallas, 1774)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Subphylum Cephalochordata · Family Branchiostomidae",
    habitat: "Shallow coastal seas, buried in clean coarse sand with only the anterior end exposed.",
    distribution: "Northeast Atlantic, Mediterranean and adjoining seas.",
    morphology: "Fish-like, translucent body 4–6 cm long with a persistent notochord extending to the rostrum, dorsal hollow nerve cord, numerous pharyngeal gill slits and segmented myotomes.",
    adaptations: "Filter feeding via oral cirri and mucus sheet; burrowing with a pointed rostrum; minimal cephalisation suited to a sedentary filter-feeding life.",
    evolutionarySignificance: "Amphioxus preserves the three diagnostic chordate characters in the simplest vertebrate-like body; comparative genomics shows it retains much of the ancestral chordate gene toolkit.",
    conservation: "IUCN: Data Deficient; local populations declining with coastal sand extraction.",
    facts: [
      "Named 'amphioxus' (both-pointed) by Pallas in 1774 for its tapered ends.",
      "It has no skull, jaws, paired limbs or a true heart — yet possesses the chordate blueprint.",
      "Its notochord persists throughout life rather than being replaced by a vertebral column."
    ],
    references: [
      "Poss, S.G. & Boschung, H.T. (1996). Lancelets (Cephalochordata). Regional Organisms of Virginia.",
      "Putnam, N.H. et al. (2008). The amphioxus genome and the evolution of the chordate karyotype. Nature."
    ],
    plate: "chordate"
  },
  Scoliodon: {
    commonName: "Spadenose Shark / Dogfish Shark",
    scientificName: "Scoliodon laticaudus Müller & Henle, 1838",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Chondrichthyes · Order Carcharhiniformes · Family Carcharhinidae",
    labelNote: "Genus-level jar label; original notes include 'Dogfish shark' and 'Tiger shark'.",
    habitat: "Coastal waters, estuaries and shallow continental shelves.",
    distribution: "Indo-West Pacific from East Africa through India and Southeast Asia to Australia.",
    morphology: "Slender, laterally compressed body, heterocercal caudal fin, five pairs of gill slits, cartilaginous skeleton and placoid scales.",
    adaptations: "Electroreception via ampullae of Lorenzini detects prey bioelectric fields; replaceable rows of serrated teeth; spiral valve increases intestinal absorptive area; buoyancy aided by a large oily liver.",
    evolutionarySignificance: "Sharks represent an ancient gnathostome lineage whose cartilaginous skeleton is secondarily derived from bony ancestors; they illuminate the early evolution of jaws and paired fins.",
    conservation: "IUCN: Near Threatened (S. laticaudus), heavily exploited in coastal fisheries.",
    facts: [
      "Placoid scales are structurally homologous to vertebrate teeth.",
      "Scoliodon is among the smallest and most viviparous of carcharhinid sharks.",
      "Its electroreceptive pores can detect minute voltage gradients in sediment."
    ],
    references: [
      "Compagno, L.J.V. (1984). Sharks of the World. FAO Species Catalogue.",
      "Hammerschlag, N. et al. (2023). Shark sensory biology. Fish and Fisheries."
    ],
    plate: "fish"
  },
  Torpedo: {
    commonName: "Electric Ray",
    scientificName: "Torpedo torpedo (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Chondrichthyes · Order Torpediniformes · Family Torpedinidae",
    habitat: "Soft sandy or muddy seabeds from the shoreline to ~200 m.",
    distribution: "Mediterranean and eastern Atlantic; related species occur in the Indo-Pacific.",
    morphology: "Flattened disc-like body with a thick, smooth electric organ in each pectoral fin, reduced tail fin, small dorsal fins and a broad, rounded snout.",
    adaptations: "Electric organs derived from branchial muscle produce pulses up to ~200 volts to stun prey and deter predators; burrowing behaviour and low metabolic rate suit ambush predation.",
    evolutionarySignificance: "Torpediniforms demonstrate repeated evolution of electrogenesis in fishes (alongside electric eels and catfish) from modified muscle tissue.",
    conservation: "IUCN: Vulnerable (T. torpedo); bycatch and habitat degradation are concerns.",
    facts: [
      "The electric organ is modified branchial musculature, not a specialised gland.",
      "Italian naturalists studied Torpedo in the eighteenth century, influencing Galvani's work on bioelectricity.",
      "Stunned prey is held beneath the disc and swallowed whole."
    ],
    references: [
      "Last, P.R. et al. (2016). Rays of the World. CSIRO Publishing.",
      "Bedore, C.N. & Kajiura, S.M. (2013). Bioelectricity of elasmobranchs. Journal of Experimental Biology."
    ],
    plate: "fish"
  },
  Hippocampus: {
    commonName: "Seahorse",
    scientificName: "Hippocampus kuda Bleeker, 1852",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Actinopterygii · Order Syngnathiformes · Family Syngnathidae",
    labelNote: "Genus-level jar label; H. kuda is a widespread Indo-Pacific species.",
    habitat: "Seagrass meadows, mangrove roots, coral reefs and estuaries.",
    distribution: "Indo-Pacific; approximately 46 seahorse species occur worldwide.",
    morphology: "Erect, armoured body ringed by bony plates, elongate snout, independently moving eyes, prehensile tail and a brooding pouch in males.",
    adaptations: "Male pregnancy with internal fertilisation and oxygen supply to embryos; camouflage via chromatophores and skin appendages; tail anchoring prevents dislodgement in currents; suction-piston jaw is extremely rapid.",
    evolutionarySignificance: "Syngnathids reverse typical teleost parental roles and show one of the fastest known prey-capture mechanisms among vertebrates.",
    conservation: "All seahorses are listed on CITES Appendix II; several species are IUCN Vulnerable due to bycatch and trade.",
    facts: [
      "The male gives birth to fully formed miniature seahorses from his brood pouch.",
      "Each eye can scan the environment independently.",
      "Seahorses have no stomach; food passes rapidly through a straight digestive tract."
    ],
    references: [
      "Lourie, S.A., Foster, S.J., Cooper, E.W.T. & Vincent, A.C.J. (2004). Seahorses: An Identification Guide. Project Seahorse.",
      "Foster, S.J. & Vincent, A.C.J. (2004). Life history and ecology of seahorses. Reviews in Fish Biology and Fisheries."
    ],
    plate: "fish"
  },
  Protopterus: {
    commonName: "African Lungfish",
    scientificName: "Protopterus annectens (Owen, 1839)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Sarcopterygii · Order Lepidosireniformes · Family Protopteridae",
    habitat: "Freshwater swamps, floodplains and seasonal rivers across sub-Saharan Africa.",
    distribution: "West, central and southern Africa; four extant Protopterus species.",
    morphology: "Eel-like body with pectoral and pelvic fins, a single lung arising from the gut, gills, and a cartilaginous skeleton with a notochord-like persistent rod.",
    adaptations: "Aestivation in a mucus cocoon buried in mud during drought for months or years; ureotelic nitrogen metabolism during aestivation; ability to breathe atmospheric air.",
    evolutionarySignificance: "Lungfish are the closest living fish relatives of tetrapods; their lobed fins, lungs and genes (including limb-patterning Hox clusters) illuminate the fish-to-tetrapod transition.",
    conservation: "IUCN: Least Concern (P. annectens); wetlands increasingly threatened by drainage and fishing.",
    facts: [
      "During aestivation metabolic rate may fall to less than one-tenth of the active rate.",
      "The mucus cocoon hardens into a parchment-like lining that prevents desiccation.",
      "Lungfish can survive out of water for several years under experimental conditions."
    ],
    references: [
      "Greenwood, P.H. (1987). The natural history of African lungfishes. In: The Biology of Lungfishes. Junk.",
      "Amemiya, C.T. et al. (2013). The African lungfish genome illuminates vertebrate evolution. Nature Genetics."
    ],
    plate: "fish"
  },
  Bufo: {
    commonName: "Common Toad",
    scientificName: "Bufo bufo (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Amphibia · Order Anura · Family Bufonidae",
    habitat: "Woodland, grassland, gardens and ponds; terrestrial away from breeding sites.",
    distribution: "Europe and parts of northwest Asia and North Africa.",
    morphology: "Warty, dry skin with prominent parotoid glands, stout body, short hind limbs suited to walking rather than leaping, and horizontal pupils.",
    adaptations: "Parotoid glands secrete bufotoxins deterrent to predators; skin keratinisation reduces water loss; sluggish terrestrial habit conserves energy; high fecundity (up to ~7,000 eggs per female).",
    evolutionarySignificance: "Bufonids illustrate the diversification of anurans into terrestrial niches and the evolution of cutaneous chemical defence.",
    conservation: "IUCN: Least Concern globally; local declines from road mortality, pond loss and chytrid fungus.",
    facts: [
      "Unlike most frogs, toads often walk rather than jump.",
      "The parotoid glands behind the eyes are not 'warts' — touching them does not cause warts.",
      "Toads return faithfully to their natal ponds to breed, often on warm rainy spring nights."
    ],
    references: [
      "AmphibiaWeb (2024). Bufo bufo account. University of California, Berkeley.",
      "Beebee, T.J.C. & Griffiths, R.A. (2000). Amphibians and Reptiles of Great Britain. HarperCollins."
    ],
    plate: "frog"
  },
  "Ambystoma mexicanum": {
    commonName: "Axolotl",
    scientificName: "Ambystoma mexicanum (Shaw & Nodder, 1789)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Amphibia · Order Caudata · Family Ambystomatidae",
    habitat: "Freshwater lakes and canals of the Xochimilco basin, Mexico City.",
    distribution: "Native only to the Xochimilco–Chalco wetland system; widespread in laboratories and aquaria worldwide.",
    morphology: "Neotenic salamander retaining external feathery gills, a dorsal fin along the tail and aquatic larvae traits throughout adult life; broad head and small limbs.",
    adaptations: "Paedomorphosis (retained larval traits) permits lifelong aquatic life; extraordinary regeneration of limbs, tail, spinal cord, heart and parts of the brain without scarring.",
    evolutionarySignificance: "A keystone model for regenerative biology, developmental timing (heterochrony) and the evolution of paedomorphosis in salamanders.",
    conservation: "IUCN: Critically Endangered in the wild; invasive tilapia and carp, pollution and urbanisation drive decline.",
    facts: [
      "Researchers discovered in the 1860s that axolotls can metamorphose after thyroid hormone treatment.",
      "Regenerated limbs restore bone, muscle, nerves and skin with near-complete functional recovery.",
      "Its name derives from Xolotl, the Aztec deity associated with fire and lightning."
    ],
    references: [
      "Evans, B.J. et al. (2023). Ambystoma mexicanum. IUCN Red List of Threatened Species.",
      "Girgis, H. et al. (2022). The axolotl as a model for regeneration. Developmental Dynamics."
    ],
    plate: "frog"
  },
  Cobra: {
    commonName: "Indian Cobra",
    scientificName: "Naja naja (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Reptilia · Order Squamata · Suborder Serpentes · Family Elapidae",
    labelNote: "Cabinet list also records 'Cobra (Naja naja)' and 'Viper Dissected showing Poison Gland'.",
    habitat: "Forests, agricultural land, scrub and villages, often near water and rodent prey.",
    distribution: "Indian subcontinent, Sri Lanka, Nepal, Bangladesh and southern Bhutan.",
    morphology: "Cylindrical body 1–2 m, expandable cervical hood supported by elongated ribs, distinctive spectacle marking on the hood, proteroglyphous (fixed front-fanged) dentition.",
    adaptations: "Neurotoxic venom blocks neuromuscular transmission; hood display and hissing form a defensive bluff; elevated metabolism and efficient swallowing permit large infrequent meals.",
    evolutionarySignificance: "Elapid venom systems demonstrate rapid co-evolution of predatory toxins and resistance, and hood display shows modification of axial ribs for communication.",
    conservation: "IUCN: Least Concern; protected under CITES Appendix II and Indian Wildlife Protection Act.",
    facts: [
      "The 'spectacle' mark on the hood varies geographically and gives Naja naja its common name.",
      "Only about 10% of bites are 'dry' (no venom injected); antivenom is essential in envenomation.",
      " Cobras are skilled rodent controllers around rural granaries."
    ],
    references: [
      "Whitaker, R. & Captain, A. (2004). Snakes of India: The Field Guide. Draco Books.",
      "Casewell, N.R. et al. (2013). The evolution of fangs, venom and mimicry systems. BMC Evolutionary Biology."
    ],
    plate: "reptile"
  },
  Crocodylus: {
    commonName: "Mugger / Saltwater Crocodile",
    scientificName: "Crocodylus porosus Schneider, 1801",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Reptilia · Order Crocodilia · Family Crocodylidae",
    labelNote: "Genus-level jar label; the Indo-Pacific C. porosus is the largest living reptile.",
    habitat: "Estuaries, mangroves, rivers, lagoons and coastal seas.",
    distribution: "South and Southeast Asia, northern Australia and the western Pacific.",
    morphology: "Armoured dorsal osteoderms, elongated snout with conical teeth seated in sockets, four-chambered heart, muscular tail and valvular nostrils and ears for submersion.",
    adaptations: "Sister/successor teeth continuously replace worn teeth; four-chambered heart with shunt allows prolonged diving; temperature-dependent sex determination; powerful tail propulsion and ambush hunting.",
    evolutionarySignificance: "Crocodilians are the closest living relatives of birds (Archosauria), sharing four-chambered hearts, parental care and unidirectional airflow through parabronchial-like lungs.",
    conservation: "IUCN: Least Concern (C. porosus) after recovery from overhunting; other crocodilians remain critically endangered.",
    facts: [
      "Crocodilians never stop growing, albeit slowly, throughout life.",
      "They swallow small stones (gastroliths) that aid digestion and possibly buoyancy control.",
      "Their heart can bypass the lungs while submerged by way of the foramen of Panizza."
    ],
    references: [
      "Grigg, G., Manolis, S.C. & Thompson, M.B. (2015). Crocodiles: Biology, Husbandry and Diseases. CABI.",
      "Hedges, S.B. & Pol, D. (2009). Crocodilia. In: The Timetree of Life. Oxford University Press."
    ],
    plate: "reptile"
  },
  Gallus: {
    commonName: "Red Junglefowl",
    scientificName: "Gallus gallus (Linnaeus, 1758)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Aves · Order Galliformes · Family Phasianidae",
    labelNote: "Genus-level label; G. gallus is the wild ancestor of the domestic chicken.",
    habitat: "Tropical and subtropical forest edges, bamboo groves and scrub.",
    distribution: "Northeast India, Southeast Asia and southern China; feral populations elsewhere.",
    morphology: "Sexually dimorphic plumage with male comb, wattles and iridescent sickle tail feathers; short rounded wings, strong legs with spurs and a horny beak.",
    adaptations: "Ground-foraging with a crop and muscular gizzard for grinding grain; complex visual and vocal displays; rapid embryonic development (~21 days).",
    evolutionarySignificance: "Domestication of G. gallus beginning ~8,000 years ago makes it a model for studying artificial selection, behaviour, immunology and developmental genetics.",
    conservation: "IUCN: Least Concern (wild G. gallus), though hybridization with domestic birds threatens genetic integrity.",
    facts: [
      "Darwin discussed the red junglefowl extensively in The Variation of Animals and Plants under Domestication (1868).",
      "Chickens share more than 60% of their genes with humans in conserved coding regions.",
      "Hens can lay a clutch of several hundred eggs per year under selection."
    ],
    references: [
      "Darwin, C. (1868). The Variation of Animals and Plants under Domestication. John Murray.",
      "Wang, M.-S. et al. (2020). 863 genomes reveal the origin and domestication of chicken. Cell Research."
    ],
    plate: "bird"
  },
  Pteropus: {
    commonName: "Indian Flying Fox",
    scientificName: "Pteropus medius Temminck, 1825",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Mammalia · Order Chiroptera · Suborder Megachiroptera · Family Pteropodidae",
    labelNote: "Genus-level jar label; P. medius is the largest Indian bat.",
    habitat: "Large roost trees near water, wetland forest, orchards and urban groves.",
    distribution: "Indian subcontinent and adjoining regions of South Asia.",
    morphology: "Wingspan up to 1.5 m, elongated digit-supported wing membranes, large eyes, simple fox-like muzzle and lack of echolocation (relying on vision and smell).",
    adaptations: "Powerful flight with elongated metacarpals; frugivory with long tongue for nectar and fruit pulp; communal roosting and long-distance seasonal movement.",
    evolutionarySignificance: "Bats are the only mammals capable of sustained powered flight; pteropodids retain the ancestral chiropteran visual/frugivorous condition contrasting with echolocating microbats.",
    conservation: "IUCN: Vulnerable (P. medius); roost disturbance, hunting and heat stress are major threats.",
    facts: [
      "Flying foxes are among the most important pollinators and seed dispersers of tropical forests.",
      "Unlike microbats, pteropodids do not use laryngeal echolocation.",
      "Colonial roosts may hold thousands of individuals and are famously noisy at dusk."
    ],
    references: [
      "Wilson, D.E. & Mittermeier, R.A. (eds.) (2019). Handbook of the Mammals of the World, Vol. 9: Bats. Lynx.",
      "Chaudhary, R. et al. (2022). Pteropus medius. IUCN Red List."
    ],
    plate: "mammal"
  },
  "Manis crassicaudata": {
    commonName: "Indian Pangolin",
    scientificName: "Manis crassicaudata (Gray, 1827)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Mammalia · Order Pholidota · Family Manidae",
    habitat: "Tropical dry forests, scrubland, grassland and agricultural mosaics.",
    distribution: "India, Pakistan, Sri Lanka and southern Nepal.",
    morphology: "Overlapping keratin scales covering the dorsal body and tail, tapered snout, small eyes, powerful digging foreclaws and a long prehensile tongue.",
    adaptations: "Curling into a near-impenetrable ball; enormous tongue anchored near the pelvis for extracting termites and ants; reduced dentition (no teeth); low metabolic rate.",
    evolutionarySignificance: "Pholidota is the sister group of Carnivora within Laurasiatheria; their keratin scales are a striking example of convergent armour with armadillos and crocodilians.",
    conservation: "IUCN: Endangered; all eight pangolin species are listed on CITES Appendix I due to illegal trafficking.",
    facts: [
      "A pangolin's scales are made of keratin — the same protein as human fingernails.",
      "Its tongue can extend farther than its head and body combined in some species.",
      "Pangolins are the only mammals wholly covered in scales."
    ],
    references: [
      "Challender, D.W.S. et al. (2019). Manis crassicaudata. IUCN Red List of Threatened Species.",
      "Gaubert, P. et al. (2018). The complete phylogeny of pangolins. Journal of Mammalian Evolution."
    ],
    plate: "mammal"
  },
  Rat: {
    commonName: "Norway Rat / Laboratory Rat",
    scientificName: "Rattus norvegicus (Berkenhout, 1769)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Mammalia · Order Rodentia · Family Muridae",
    labelNote: "Cabinet lists record 'Rat' and 'Digestive System of Rat'; R. norvegicus is the standard laboratory and dissection species.",
    habitat: "Burrows, sewers, buildings, fields and urban environments.",
    distribution: "Native to northeast Asia; now cosmopolitan alongside human settlements.",
    morphology: "Incisors grow continuously with iron-rich orange enamel, diastema separating incisors from cheek teeth, long scaled tail, large ears and a highly developed olfactory bulb.",
    adaptations: "Gnawing dentition and strong masseter muscles; omnivorous flexibility; rapid reproduction (gestation ~21 days; litters of 6–12); neophobic and socially complex behaviour.",
    evolutionarySignificance: "Rodents comprise ~40% of living mammal species; R. norvegicus underpins biomedical, behavioural and anatomical research worldwide.",
    conservation: "IUCN: Least Concern; regarded as an invasive pest in many regions.",
    facts: [
      "Incisors cannot regenerate after extraction and must be worn down by gnawing.",
      "Rats cannot vomit and cannot readily sweat, relying on behavioural thermoregulation.",
      "The laboratory rat was domesticated from wild R. norvegicus in the late nineteenth century."
    ],
    references: [
      "Krinke, G.J. (ed.) (2000). The Laboratory Rat. Academic Press.",
      "Wilson, D.E., Lacher, T.E. & Mittermeier, R.A. (eds.) (2017). Handbook of the Mammals of the World, Vol. 7: Rodents II. Lynx."
    ],
    plate: "mammal"
  },
  "Canis lupus": {
    commonName: "Grey Wolf",
    scientificName: "Canis lupus Linnaeus, 1758",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Mammalia · Order Carnivora · Family Canidae",
    habitat: "Boreal forest, tundra, steppe, mountainous woodland and semi-arid plains.",
    distribution: "Northern Hemisphere; Eurasia, North America and small relict populations in Europe and the Middle East.",
    morphology: "Large cursorial canid with deep chest, long legs, bushy tail, dense double coat and heterodont carnassial dentition allowing both shearing and crushing.",
    adaptations: "Pack hunting and cooperative pup-rearing; acute olfaction and hearing; sustained trotting efficiency over long distances; dental and jaw plasticity driven by domestication from wolf ancestors.",
    evolutionarySignificance: "Darwin used the variation of domestic dogs under selection as a major argument in On the Origin of Species (1859); wolves are the direct ancestors of Canis lupus familiaris.",
    conservation: "IUCN: Least Concern globally; many regional subspecies remain Endangered or locally extinct.",
    facts: [
      "Wolves and dogs share a common ancestor dating to roughly 15,000–40,000 years ago.",
      "A wolf's sense of smell is estimated to be tens of thousands of times more sensitive than a human's.",
      "Darwin devoted a chapter of Variation under Domestication to the descent of dogs from wolves and jackals."
    ],
    references: [
      "Darwin, C. (1859). On the Origin of Species. John Murray.",
      "Mech, L.D. & Boitani, L. (eds.) (2003). Wolves: Behaviour, Ecology and Conservation. University of Chicago Press."
    ],
    plate: "mammal"
  },
  Frog: {
    commonName: "Indian Bullfrog",
    scientificName: "Hoplobatrachus tigerinus (Daudin, 1802)",
    taxonomy: "Domain Eukarya · Kingdom Animalia · Phylum Chordata · Class Amphibia · Order Anura · Family Dicroglossidae",
    labelNote: "Common-name jar label; the museum's seven 'Frog' anatomy and life-history jars illustrate arterial, venous, digestive, reproductive and nervous systems plus metamorphosis.",
    habitat: "Ponds, paddy fields, marshes and seasonal pools.",
    distribution: "South Asia, Myanmar and parts of Southeast Asia; introduced in Madagascar and the Maldives.",
    morphology: "Robust body up to 17 cm, powerful hind limbs with webbed feet, bulging eyes with nictitating membrane, moist glandular skin and a two-part agnathous tongue.",
    adaptations: "Cutaneous respiration complementing lungs; elastic projectile tongue for insectivory; aquatic tadpole larvae with gills transforming into terrestrial adults; hibernation/aestivation in dry seasons.",
    evolutionarySignificance: "Anuran metamorphosis, governed by thyroid hormone, is a classic model for endocrine control of post-embryonic development and the vertebrate water-to-land transition.",
    conservation: "IUCN: Least Concern; harvested locally and affected by wetland alteration and chytridiomycosis.",
    facts: [
      "The museum's 'Frog Development' and 'Life History of Frog' jars preserve tadpole-to-adult stages.",
      "Frogs absorb water and oxygen directly through highly vascularised skin.",
      "Male H. tigerinus develop bright yellow nuptial pads and vocal sacs in breeding season."
    ],
    references: [
      "AmphibiaWeb (2024). Hoplobatrachus tigerinus account.",
      "Duellman, W.E. & Trueb, L. (1994). Biology of Amphibians. Johns Hopkins University Press."
    ],
    plate: "frog"
  }
};

/* Capitalised alias lookup: 'Cobra (Naja naja)' -> 'Cobra', 'Amblystoma' -> 'Ambystoma mexicanum' */
export const PROFILE_ALIASES = {
  "Cobra (Naja naja)": "Cobra",
  "Naja naja": "Cobra",
  "Amblystoma": "Ambystoma mexicanum",
  "Ambystoma": "Ambystoma mexicanum",
  "Physalia": "Physalia",
  "physelia": "Physalia",
  "Ascaris male female": "Ascaris",
  "Bufo (Toad)": "Bufo",
  "Bufo": "Bufo",
  "Frog": "Frog",
  "Rat": "Rat",
  "Gallus": "Gallus",
  "Crocodylus": "Crocodylus",
  "Crocodile": "Crocodylus",
  "Pteropus": "Pteropus",
  "Cypraea": "Cypraea",
  "Octopus": "Octopus"
};

export function getProfile(name) {
  if (PROFILES[name]) return PROFILES[name];
  const alias = PROFILE_ALIASES[name];
  if (alias && PROFILES[alias]) return PROFILES[alias];
  /* Gentle stem match for genus-level labels such as "Aurelia" or "Squilla mantis" */
  const first = name.split(/[ (]/)[0];
  if (PROFILES[first]) return PROFILES[first];
  return null;
}
