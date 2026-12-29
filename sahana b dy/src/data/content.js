/**
 * Everything personal and editable lives here.
 * You can also edit messages and upload photographs directly inside the website
 * using the "Customize" button in the top navigation (saved in localStorage).
 */

export const TARGET_ISO = "2027-01-01T00:00:00+05:30"; // Midnight IST

export const DEFAULT_CONTENT = {
  name: "Sahana",
  friendName: "Shivaprasad",
  year: 2027,

  opening: {
    line1: "The world celebrates a new beginning…",
    line2: "But nature has another reason to celebrate.",
    line3: "On the very first day of the year, someone extraordinary was born.",
    cta: "Enter Sahana's Universe",
  },

  countdown: {
    greetingTitle: "Happy Birthday, Sahana!",
    greetingSubtitle: "Happy New Year 2027!",
    greetingQuote: "A new year for the world. A beautiful new chapter for you.",
  },

  // Each creature in The Zoologist's Universe reveals a message on click.
  creatures: {
    butterfly: {
      label: "Butterfly",
      latin: "Lepidoptera · metamorphosis",
      message: "May you continue to transform and grow.",
    },
    owl: {
      label: "Owl",
      latin: "Strigiformes · nocturnal wisdom",
      message: "May your curiosity lead you to extraordinary discoveries.",
    },
    firefly: {
      label: "Firefly",
      latin: "Lampyridae · bioluminescence",
      message: "Keep illuminating the world in your own way.",
    },
    turtle: {
      label: "Sea turtle",
      latin: "Chelonioidea · ancient voyager",
      message: "Great journeys take patience and determination.",
    },
    jellyfish: {
      label: "Glowing jellyfish",
      latin: "Scyphozoa · oceanic light",
      message: "May your brilliance drift gracefully through every deep unknown.",
    },
    bird: {
      label: "Colourful bird",
      latin: "Aves · the open sky",
      message: "May your ideas take flight and find skies without limits.",
    },
    whale: {
      label: "Ocean creature",
      latin: "Balaenoptera · deep song",
      message: "May you always hear the quiet music of wonder beneath the surface.",
    },
    dna: {
      label: "DNA double helix",
      latin: "Deoxyribonucleic acid · the code of life",
      message: "May every strand of your research weave something extraordinary.",
    },
    microbe: {
      label: "Microscopic organism",
      latin: "Protozoa · hidden universes",
      message: "May you keep finding entire worlds where others see only specks of light.",
    },
  },

  classification: {
    specimenNo: "SPECIMEN No. 0101 · 2027",
    kingdom: "Curiosity",
    phylum: "Intelligence",
    class: "Research Scholars",
    order: "Dream Chasers",
    family: "Extraordinary Humans",
    genus: "Sahana",
    species: "One of a Kind",
    conservation: "Absolutely Irreplaceable",
    adaptations: "Patience, dedication and scientific curiosity",
    habitat: "Laboratories, libraries and the fascinating world of Zoology",
    annotations: [
      "Field note: rarely seen without a notebook & a question.",
      "Observed illuminating the lab since Jan 01, 2000s ✦",
      "This specimen thrives on discovery, chai & quiet wonder.",
    ],
  },

  phd: {
    heading: "To the Scientist in You",
    message1:
      "Behind every great discovery is a curious mind that refuses to stop asking questions. May your research lead to meaningful discoveries, your hard work turn into achievements, and your passion for Zoology take you to extraordinary places.",
    message2:
      "Wishing you successful experiments, accepted research papers, peaceful thesis writing and countless reasons to celebrate.",
  },

  lab: {
    microscope: {
      title: "Under the Lens",
      text: "Hidden birthday wish: May every slide you study reveal a little more magic in the world — and may life focus gently on your happiness.",
    },
    journal: {
      title: "From the Research Journal",
      text: "Entry 01·01·2027: Subject = Sahana. Observation = brilliant, persistent, kind, and utterly one of a kind. Conclusion = the world is better with you in it.",
    },
    petri: {
      title: "Cultured with Care",
      text: "A colony of care, curiosity and celebration has bloomed — in the exact shape of a heart. Happy Birthday, Sahana!",
    },
    dna: {
      title: "Sequence for 2027",
      text: "May 2027 encode: accepted manuscripts ✦ smooth experiments ✦ peaceful nights ✦ joyful days ✦ discoveries that make you proud.",
    },
    jar: {
      title: "Specimen Jar of Wonders",
      text: "Carefully preserved: every dream, every milestone, every quiet act of courage. Released now as glowing butterflies into your year ahead.",
    },
    publishSuccess: "Manuscript accepted: Sahana's Extraordinary Journey — 2027 Edition.",
  },

  // Editable field-journal photographs. Leave src empty to show the upload placeholder.
  gallery: [
    {
      id: "photo-1",
      src: "",
      caption: "A moment worth preserving",
      date: "Field entry · 01",
      note: "Add your favourite photograph of Sahana here",
    },
    {
      id: "photo-2",
      src: "",
      caption: "Curiosity in its natural habitat",
      date: "Field entry · 02",
      note: "Click the frame or use Customize to upload",
    },
    {
      id: "photo-3",
      src: "",
      caption: "Where wonder meets hard work",
      date: "Field entry · 03",
      note: "A laboratory, a library, or a quiet smile",
    },
    {
      id: "photo-4",
      src: "",
      caption: "The extraordinary human",
      date: "Field entry · 04",
      note: "A memory from the journey so far",
    },
    {
      id: "photo-5",
      src: "",
      caption: "Into the next chapter",
      date: "Field entry · 05",
      note: "Leave this one for a 2027 memory",
    },
    {
      id: "photo-6",
      src: "",
      caption: "Collected moments of light",
      date: "Field entry · 06",
      note: "Every photograph makes this journal yours",
    },
  ],

  cake: {
    wishSurprise: "May every wish you make take flight on golden wings. Happy Birthday, Sahana!",
  },

  letter: {
    salutation: "Dear Sahana,",
    paragraphs: [
      "Being born on the first day of the year makes your birthday even more special. While the world celebrates new beginnings, today is also a celebration of your journey, your dreams and the wonderful person you are.",
      "May 2027 bring you happiness, exciting discoveries, academic success, beautiful memories and everything you have been working towards.",
      "Keep exploring, keep questioning and keep believing in yourself.",
    ],
    closing: "Happy Birthday and Happy New Year, Sahana!",
    signature: "— Your friend, Shivaprasad",
  },

  finale: {
    starName: "SAHANA",
    quote1: "Millions of species. Billions of people. Only one Sahana.",
    quote2: "May your next orbit around the Sun be your most beautiful one yet.",
    greeting1: "Happy Birthday, Sahana!",
    greeting2: "Welcome to 2027.",
  },
};

export const CHAPTERS = [
  { id: "opening", label: "Prologue", num: "00" },
  { id: "countdown", label: "Midnight", num: "01" },
  { id: "universe", label: "The Universe", num: "02" },
  { id: "classification", label: "Specimen", num: "03" },
  { id: "scholar", label: "The Scientist", num: "04" },
  { id: "laboratory", label: "The Laboratory", num: "05" },
  { id: "gallery", label: "Field Journal", num: "06" },
  { id: "cake", label: "Make a Wish", num: "07" },
  { id: "letter", label: "A Letter", num: "08" },
  { id: "finale", label: "The Stars", num: "09" },
];
