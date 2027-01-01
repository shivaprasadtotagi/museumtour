import React, { useState } from "react";
import { Bone, Eye } from "lucide-react";
import { ENDOSKELETON } from "../data/endoskeleton.js";
import { ENDOSKELETON_PHOTOS } from "../data/endoskeletonPhotos.js";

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

function SkeletonCard({ item, focus }) {
  // Map card label to photo key explicitly for accuracy
  const key = {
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
  }[item.label];
  const { bone, animal } = ENDOSKELETON_PHOTOS[key] || {};

  const showBone = focus !== "animal" && bone;
  const showAnimal = focus !== "bone" && animal;

  return (
    <article className="parchment brass-frame p-3 sm:p-4 exhibit-card">
      <div className="flex items-start justify-between gap-2 border-b border-[#b79b74] pb-2">
        <div>
          <p className="font-fell text-[10px] tracking-[0.16em] text-[#8a672f]">NO. {String(item.no).padStart(2, "0")} · {item.kind === "skull" ? "SKULL" : "COMPLETE SKELETON"}</p>
          <h4 className="display text-lg text-[#7a2418] leading-tight mt-0.5">{item.label}</h4>
          <p className="font-serif italic text-[13px] text-[#3d2a18]">{item.scientific}</p>
        </div>
        <Bone size={18} className="text-[#8a672f] shrink-0 mt-1" />
      </div>

      <div className={`grid gap-2 mt-3 ${showBone && showAnimal ? "grid-cols-2" : "grid-cols-1"}`}>
        {showBone && (
          <figure>
            <img src={bone.src} alt={`${item.label} — ${bone.title}`} loading="lazy" decoding="async"
                 className="w-full h-36 object-cover border border-[#9a7540] bg-[#e8dcc4]" />
            <figcaption className="font-fell text-[9px] tracking-[0.14em] text-[#5a3a12] uppercase mt-1">
              {item.kind === "skull" ? "Skull reference" : "Skeleton reference"}
            </figcaption>
            <Credit rec={bone} />
          </figure>
        )}
        {showAnimal && (
          <figure>
            <img src={animal.src} alt={`Whole animal reference for ${item.label}`} loading="lazy" decoding="async"
                 className="w-full h-36 object-cover border border-[#9a7540] bg-[#e8dcc4]" />
            <figcaption className="font-fell text-[9px] tracking-[0.14em] text-[#5a3a12] uppercase mt-1">Whole animal</figcaption>
            <Credit rec={animal} />
          </figure>
        )}
      </div>

      <p className="font-fell text-[9px] tracking-[0.12em] text-[#5a3a12] uppercase mt-3">{item.group}</p>
      <p className="font-serif text-[13px] text-[#3d2a18] leading-snug mt-1">{item.note}</p>
    </article>
  );
}

export default function EndoskeletonCabinets() {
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
            {ENDOSKELETON.sourceNote} Each record pairs a skull or skeleton reference with a whole-animal view to support comparative study of form and affinity.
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

        <div className="brass-frame wood-oak p-4 sm:p-6 mb-8">
          <div className="flex items-center justify-between gap-3 border-b border-[#8a672f]/60 pb-3 mb-4">
            <h3 className="display text-xl sm:text-2xl engraved-text">I. Complete Skeletons · 1–8</h3>
            <span className="font-fell text-xs tracking-[0.16em] text-[#ecdba8]">8 PREPARATIONS</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENDOSKELETON.complete.map((item) => <SkeletonCard key={item.no} item={item} focus={focus} />)}
          </div>
        </div>

        <div className="brass-frame wood-oak p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#8a672f]/60 pb-3 mb-4">
            <h3 className="display text-xl sm:text-2xl engraved-text">II. Comparative Skulls · 9–20</h3>
            <span className="font-fell text-xs tracking-[0.16em] text-[#ecdba8]">12 CRANIA</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENDOSKELETON.skulls.map((item) => <SkeletonCard key={item.no} item={item} focus={focus} />)}
          </div>
        </div>

        <p className="font-serif italic text-sm text-[#f5ebce]/80 text-center mt-6">
          All reference photographs are freely licensed Wikimedia Commons images with artist and licence credits on each card; they are comparative study images, not photographs of this department's physical specimens.
        </p>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
