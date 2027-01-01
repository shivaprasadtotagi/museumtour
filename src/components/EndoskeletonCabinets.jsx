import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bone, Eye, ChevronDown } from "lucide-react";
import { ENDOSKELETON } from "../data/endoskeleton.js";
import { ENDOSKELETON_PHOTOS } from "../data/endoskeletonPhotos.js";
import { museumAudio } from "../lib/audio.js";

const PHOTO_KEYS = {
  "Varanus skeleton": "varanus",
  "Iguana skeleton": "iguana",
  "Rabbit skeleton": "rabbit",
  "Snake skeleton": "snake",
  "Common perch skeleton": "perch",
  "Pigeon skeleton": "pigeon",
  "Dog skeleton": "dog",
  "Human skeleton": "human",
  "Crocodile skull": "crocodile",
  "Horse skull": "horse",
  "Goat skull": "goat",
  "Dog skull": "dog-skull",
  "Duck skull": "duck",
  "Sea turtle skull": "sea-turtle",
  "Four-horned antelope skull": "four-horned-antelope",
  "Human skull": "human-skull",
  "Crested porcupine skull": "porcupine",
  "Wild boar (skull implied)": "wild-boar",
  "Bison skull": "bison",
  "Pig skull": "pig"
};

function Credit({ rec }) {
  if (!rec) return null;
  return (
    <span className="block text-[10px] leading-snug text-[#5a3a12] mt-0.5">
      <a href={rec.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#7a2418]">
        {rec.title} · {rec.artist} · {rec.license}
      </a>
    </span>
  );
}

function EndoDrawer({ item, focus, defaultOpen, reducedMotion }) {
  const [open, setOpen] = useState(defaultOpen);
  const { bone, animal } = ENDOSKELETON_PHOTOS[PHOTO_KEYS[item.label]] || {};
  const showBone = focus !== "animal" && bone;
  const showAnimal = focus !== "bone" && animal;

  return (
    <div className="exhibit-card mb-2">
      <button
        type="button"
        onClick={() => { setOpen(!open); museumAudio.playPageTurn(); }}
        className="w-full text-left px-3 sm:px-4 py-3 flex items-center justify-between gap-3"
        style={{
          background: "linear-gradient(180deg,#7c4e2e,#4e2d19)",
          border: "1px solid #b58a4a",
          boxShadow: "inset 0 1px 0 rgba(255,220,165,.28), 0 6px 18px rgba(0,0,0,.42)"
        }}
        aria-expanded={open}
      >
        <span className="flex items-center gap-3 min-w-0">
          <span className="nameplate w-8 h-8 shrink-0 flex items-center justify-center text-[12px] font-bold">
            {String(item.no).padStart(2, "0")}
          </span>
          <span className="min-w-0">
            <span className="display text-sm tracking-[0.1em] engraved-text block truncate">{item.label}</span>
            <span className="font-serif italic text-[12px] text-[#f5eccf] block truncate">{item.scientific}</span>
          </span>
        </span>
        <span className="flex items-center gap-2 shrink-0 text-[#f5ebce]">
          <span className="font-fell text-[10px] tracking-widest uppercase hidden sm:inline">
            {item.kind === "skull" ? "Skull" : "Skeleton"}
          </span>
          <ChevronDown size={16} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="parchment px-4 py-4" style={{ border: "1px solid #9a7540", borderTop: 0 }}>
              <p className="font-fell text-[10px] tracking-[0.16em] text-[#8a672f] uppercase">{item.group} · No. {item.no}</p>
              <p className="font-serif text-[14px] text-[#3d2a18] leading-snug mt-1">{item.note}</p>
              <div className={`grid gap-3 mt-3 ${showBone && showAnimal ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                {showBone && (
                  <figure>
                    <img src={bone.src} alt={`${item.label} — ${bone.title}`} loading="lazy" decoding="async"
                         className="w-full h-44 object-cover border border-[#9a7540] bg-[#e8dcc4]" />
                    <figcaption className="font-fell text-[9px] tracking-[0.14em] text-[#5a3a12] uppercase mt-1">
                      {item.kind === "skull" ? "Skull reference" : "Skeleton reference"}
                    </figcaption>
                    <Credit rec={bone} />
                  </figure>
                )}
                {showAnimal && (
                  <figure>
                    <img src={animal.src} alt={`Whole animal reference for ${item.label}`} loading="lazy" decoding="async"
                         className="w-full h-44 object-cover border border-[#9a7540] bg-[#e8dcc4]" />
                    <figcaption className="font-fell text-[9px] tracking-[0.14em] text-[#5a3a12] uppercase mt-1">Whole animal</figcaption>
                    <Credit rec={animal} />
                  </figure>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function EndoskeletonCabinets({ reducedMotion }) {
  const [focus, setFocus] = useState("both");
  return (
    <section id="endoskeleton" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Endoskeleton Cabinets · Comparative Osteology</span>
          </div>
          <p className="kicker">Departmental Osteological Collection</p>
          <h2 className="section-title engraved-text mt-2">{ENDOSKELETON.title}</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            {ENDOSKELETON.sourceNote} Open a cabinet drawer to compare the skull or skeleton with a whole-animal reference.
          </p>

          <figure className="brass-frame overflow-hidden bg-[#180b06] mt-6 max-w-4xl mx-auto">
            <div className="scan-overlay" aria-hidden="true" />
            <img src="collection-index/zoology-museum.jpg" alt="AI-generated visualization of the R.L.S. Institute Zoology Museum with skeletons and bison skull"
                 loading="lazy" decoding="async" className="w-full h-auto block" />
            <figcaption className="px-3 py-2 bg-[#2a140d] border-t border-[#8a672f]/60 font-serif text-[12px] text-[#f5ebce]">
              <span className="italic">AI-generated visualization of the R.L.S. Institute Zoology Museum — endoskeleton and skull displays</span>
              <span className="text-[#c9a35b]/90"> · Project-supplied AI-generated image (not a documentary photograph)</span>
            </figcaption>
          </figure>

          <div className="flex justify-center gap-2 mt-5 flex-wrap">
            {[["both", "Skull + Animal"], ["bone", "Skull / Skeleton Only"], ["animal", "Whole Animal Only"]].map(([id, label]) => (
              <button key={id} type="button" onClick={() => setFocus(id)}
                      className={`brass-btn !text-[11px] !px-3 ${focus === id ? "!bg-[#8a5a31]" : ""}`}>
                <Eye size={13} /> {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="brass-frame wood-oak p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#8a672f]/60 pb-3 mb-4">
              <h3 className="display text-xl engraved-text flex items-center gap-2"><Bone size={17} /> Complete Skeletons</h3>
              <span className="font-fell text-xs tracking-[0.16em] text-[#ecdba8]">1–8</span>
            </div>
            {ENDOSKELETON.complete.map((item, i) => (
              <EndoDrawer key={item.no} item={item} focus={focus} defaultOpen={i === 0} reducedMotion={reducedMotion} />
            ))}
          </div>

          <div className="brass-frame wood-oak p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#8a672f]/60 pb-3 mb-4">
              <h3 className="display text-xl engraved-text flex items-center gap-2"><Bone size={17} /> Comparative Skulls</h3>
              <span className="font-fell text-xs tracking-[0.16em] text-[#ecdba8]">9–20</span>
            </div>
            {ENDOSKELETON.skulls.map((item, i) => (
              <EndoDrawer key={item.no} item={item} focus={focus} defaultOpen={i === 0} reducedMotion={reducedMotion} />
            ))}
          </div>
        </div>

        <p className="font-serif italic text-sm text-[#f5ebce]/80 text-center mt-6">
          All reference photographs are freely licensed Wikimedia Commons images with artist and licence credits inside each drawer; they are comparative study images, not photographs of this department's physical specimens.
        </p>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
