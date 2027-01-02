import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, ChevronLeft, ChevronRight, ScrollText, Microscope, BookOpen, Shield, Sparkles, Globe2, Dna, Leaf, Printer, Camera, Image, Feather, Volume2, Square } from "lucide-react";
import Illustration from "./Illustration.jsx";
import PhotoPlate from "./PhotoPlate.jsx";
import { SPECIMEN_PHOTOS } from "../data/specimenPhotos.js";
import { STUDY_PLATES } from "../data/studyPlates.js";
import { BIRD_SOUNDS } from "../data/birdSounds.js";
import { MAMMAL_SOUNDS } from "../data/mammalSounds.js";
import { resolveSpecimenInfo } from "../lib/specimenInfo.js";
import { museumAudio } from "../lib/audio.js";

function photoCaption(photo, labelName) {
  switch (photo.kind) {
    case "exact":
      return `Verified photograph of ${photo.wikiTitle}.`;
    case "genus":
      return photo.representative
        ? `Representative photograph of ${photo.wikiTitle} for the genus ${photo.representative} (cabinet label: “${labelName}”).`
        : `Representative photograph for the genus ${photo.wikiTitle} — cabinet label: “${labelName}”.`;
    case "common":
      return `Reference photograph for “${photo.label || labelName}” (shown: ${photo.wikiTitle}) — not a photograph of the departmental jar.`;
    case "representative":
      return `Representative/reference photograph of ${photo.wikiTitle} for cabinet label “${photo.label || labelName}” — not a photograph of the departmental jar.`;
    default:
      return `Representative photograph of ${photo.wikiTitle} for cabinet label “${labelName}”.`;
  }
}

function AnimalSoundCard({ sound, kind }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => audioRef.current?.pause();
  }, []);
  useEffect(() => {
    setPlaying(false);
    audioRef.current?.pause();
  }, [sound.src]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
  };

  return (
    <div className="mt-4 border border-[#b79b74] p-4" style={{ background: "rgba(255,250,236,.5)" }}>
      <p className="kicker !text-[#5a3a12] flex items-center gap-2"><Volume2 size={14} /> {kind} Call · {sound.label}</p>
      <p className="font-serif italic text-[14px] text-[#7a2418] mt-1">{sound.scientific}</p>
      {sound.note && <p className="font-serif text-[12px] text-[#5a3a12] mt-1">✦ {sound.note}</p>}
      <div className="flex flex-wrap items-center gap-2 mt-2">
        <button type="button" onClick={toggle} className="parchment-btn !py-1.5 !px-3 !text-[11px]">
          {playing ? <Square size={12} /> : <Volume2 size={13} />} {playing ? "Stop Call" : "Play Call"}
        </button>
        <audio
          ref={audioRef}
          src={sound.src}
          preload="none"
          controls
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          className="h-9 flex-1 min-w-[150px]"
        />
      </div>
      <p className="font-serif text-[11px] text-[#5a3a12] mt-2 leading-snug">
        Recording: {sound.artist} ·{" "}
        <a href={sound.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#7a2418]">
          {sound.license}, via Wikimedia Commons
        </a>{" "}
        · Reference field recording, not a sound from a departmental specimen.
      </p>
    </div>
  );
}

function Field({ icon: Icon, label, children }) {
  return (
    <div className="border-t border-[#b79b74]/60 pt-3">
      <h4 className="flex items-center gap-2 font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase">
        <Icon size={14} /> {label}
      </h4>
      <div className="font-serif text-[16px] text-[#24160d] leading-relaxed mt-1">{children}</div>
    </div>
  );
}


const RANK_ORDER = ["Domain", "Kingdom", "Phylum", "Subphylum", "Division", "Superclass", "Class", "Subclass", "Clade", "Infraclass", "Order", "Suborder", "Superfamily", "Family", "Subfamily", "Genus", "Species"];
function TaxonomyBlock({ taxonomy }) {
  const parts = String(taxonomy || "").split("·").map((p) => p.trim()).filter(Boolean);
  const rows = parts.map((part) => {
    const found = RANK_ORDER.find((r) => part.toLowerCase().startsWith(r.toLowerCase() + " ") || part.toLowerCase() === r.toLowerCase());
    if (found) {
      const value = part.slice(found.length).trim().replace(/^[:\-]\s*/, "");
      return { rank: found, value: value || part };
    }
    return { rank: "Note", value: part };
  });
  return (
    <div className="mt-2">
      <div className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
        {rows.map((row, i) => (
          <div key={i} className="flex gap-2 text-[14px] leading-snug border-b border-[#d8c7a3]/70 pb-1">
            <span className="font-fell text-[10px] tracking-[0.12em] text-[#6d4a1a] uppercase min-w-[84px] pt-0.5">{row.rank}</span>
            <span className="font-serif text-[#24160d]">{row.value}</span>
          </div>
        ))}
      </div>
      <p className="font-serif italic text-[12px] text-[#5a3a12] mt-2">Hierarchy: Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species (sub-ranks shown where relevant).</p>
    </div>
  );
}
export default function SpecimenPanel({ specimen, onClose, onPrev, onNext, reducedMotion }) {
  const [magnify, setMagnify] = useState(false);
  const [view, setView] = useState("photo");
  const info = specimen ? resolveSpecimenInfo(specimen) : null;
  const photo = specimen ? SPECIMEN_PHOTOS[specimen.accession] : null;
  const studyPlate = specimen ? STUDY_PLATES[specimen.accession] : null;

  useEffect(() => {
    setView(photo ? "photo" : studyPlate ? "study" : "engraving");
    setMagnify(false);
  }, [specimen?.accession]);

  return (
    <AnimatePresence>
      {specimen && info && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
        >
          <div className="absolute inset-0 bg-black/80" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Specimen record: ${specimen.name}`}
            className="parchment relative w-full max-w-5xl max-h-[92vh] overflow-y-auto brass-frame"
            style={{ willChange: "transform, opacity" }}
            initial={reducedMotion ? {} : { y: 24, scale: 0.985, opacity: 0.96 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reducedMotion ? {} : { y: 14, scale: 0.99, opacity: 0.96 }}
            transition={{ duration: reducedMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 parchment px-5 sm:px-8 py-3 flex items-center justify-between gap-3" style={{ borderBottom: "2px solid var(--brass-deep)" }}>
              <div className="flex items-center gap-3 min-w-0">
                <span className="nameplate px-2.5 py-1 text-[12px] shrink-0">{info.accession}</span>
                <span className="font-fell text-[12px] tracking-[0.16em] text-[#5a3a12] truncate">
                  {info.curated ? "CURATED SCIENTIFIC PROFILE" : "DEPARTMENTAL LABEL RECORD"}
                </span>
                <span className="holo-chip hidden sm:inline-flex !py-1 !text-[9px]" aria-hidden="true">
                  <span className="holo-dot" /> Record Scan
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button type="button" onClick={() => setMagnify(!magnify)} className={`parchment-btn !py-1.5 !px-2.5 !text-[11px] ${magnify ? "!bg-[#e6cda1]" : ""}`} title="Toggle magnifying glass on the plate">
                  <Search size={14} /> {magnify ? "Lens On" : "Magnify"}
                </button>
                <button type="button" onClick={() => window.print()} className="parchment-btn !py-1.5 !px-2.5 !text-[11px] no-print" title="Print this record">
                  <Printer size={14} />
                </button>
                <button type="button" onClick={onPrev} className="parchment-btn !py-1.5 !px-2" aria-label="Previous specimen"><ChevronLeft size={15} /></button>
                <button type="button" onClick={onNext} className="parchment-btn !py-1.5 !px-2" aria-label="Next specimen"><ChevronRight size={15} /></button>
                <button type="button" onClick={onClose} className="parchment-btn !py-1.5 !px-2" aria-label="Close specimen record"><X size={15} /></button>
              </div>
            </div>

            <div className="p-5 sm:p-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-7">
              {/* Left: plate & taxonomic card */}
              <div>
                <div className="glass-case parchment !border-[#8a672f] p-3">
                  <div className="scan-overlay" aria-hidden="true" />
                  <div className="flex flex-wrap items-center justify-between gap-2 font-fell text-[9px] tracking-[0.18em] text-[#5a3a12] mb-2">
                    <span>
                      {view === "photo" ? "SPECIMEN PHOTOGRAPH" : view === "study" ? "CURATORIAL STUDY PLATE" : `PLATE · ${info.plate.toUpperCase()}`}
                    </span>
                    <span>{magnify ? "✦ MOVE CURSOR OVER IMAGE" : "MAGNIFY AVAILABLE"}</span>
                  </div>
                  {view === "photo" && photo ? (
                    <PhotoPlate
                      src={photo.src}
                      alt={`${photo.wikiTitle} — ${photoCaption(photo, specimen.name)}`}
                      magnify={magnify}
                      className="min-h-[200px]"
                    />
                  ) : view === "study" && studyPlate ? (
                    <PhotoPlate
                      src={studyPlate.src}
                      alt={`Curatorial study plate for ${studyPlate.label}`}
                      magnify={magnify}
                      className="min-h-[200px]"
                    />
                  ) : (
                    <Illustration plate={info.plate} magnify={magnify} className="min-h-[200px] max-h-[300px]" />
                  )}
                  <p className="font-serif italic text-center text-[13px] text-[#3d2a18] mt-2">
                    {info.commonName} — <span className="italic">{info.scientificName}</span>
                  </p>
                  <div className="border-t border-[#b79b74] mt-2 pt-2 space-y-1.5">
                    <div className="flex flex-wrap gap-1.5">
                      {photo && (
                        <button type="button" onClick={() => setView("photo")} className={`parchment-btn flex-1 !py-1 !px-2 !text-[9px] ${view === "photo" ? "!bg-[#e6cda1]" : ""}`}>
                          <Camera size={12} /> Photograph
                        </button>
                      )}
                      {studyPlate && (
                        <button type="button" onClick={() => setView("study")} className={`parchment-btn flex-1 !py-1 !px-2 !text-[9px] ${view === "study" ? "!bg-[#e6cda1]" : ""}`}>
                          <Feather size={12} /> Study Plate
                        </button>
                      )}
                      <button type="button" onClick={() => setView("engraving")} className={`parchment-btn flex-1 !py-1 !px-2 !text-[9px] ${view === "engraving" ? "!bg-[#e6cda1]" : ""}`}>
                        <Image size={12} /> Engraving
                      </button>
                    </div>
                    {view === "photo" && photo ? (
                      <>
                        <p className="font-serif italic text-[12px] text-[#3d2a18] leading-snug">
                          {photoCaption(photo, specimen.name)}
                        </p>
                        <p className="font-serif text-[12px] text-[#5a3a12] leading-snug">
                          Photo: {photo.artist} · <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#7a2418]">{photo.license}, via Wikimedia Commons</a>
                        </p>
                      </>
                    ) : view === "study" && studyPlate ? (
                      <p className="font-serif italic text-[12px] text-[#7a2418] leading-snug">
                        Original curatorial study plate for the unconfirmed label “{studyPlate.label}” — an artistic interpretation, not a verified photograph or taxonomic determination.
                      </p>
                    ) : (
                      <p className="font-serif italic text-[12px] text-[#7a2418] leading-snug">
                        No verified, freely licensed photograph could be matched to this cabinet label; showing the departmental engraved plate instead.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 border border-[#b79b74] p-4" style={{ background: "rgba(255,250,236,.45)" }}>
                  <p className="kicker !text-[#5a3a12]">Departmental Record</p>
                  <dl className="mt-2 space-y-1.5 font-serif text-[15px]">
                    <div className="flex justify-between gap-2 ledger-entry pb-1"><dt className="text-[#3d2a18]">Label as recorded</dt><dd className="italic text-right">{specimen.name}</dd></div>
                    <div className="flex justify-between gap-2 ledger-entry pb-1"><dt className="text-[#3d2a18]">Accession</dt><dd>{info.accession}</dd></div>
                    <div className="flex justify-between gap-2 ledger-entry pb-1"><dt className="text-[#3d2a18]">Division</dt><dd className="text-right">{info.groupTitle}</dd></div>
                  </dl>
                  {info.curatorNote && <p className="font-serif italic text-[13px] text-[#7a2418] mt-3">✎ {info.curatorNote}</p>}
                </div>
                {(BIRD_SOUNDS[specimen.accession] || MAMMAL_SOUNDS[specimen.accession]) && (
                  <AnimalSoundCard
                    sound={BIRD_SOUNDS[specimen.accession] || MAMMAL_SOUNDS[specimen.accession]}
                    kind={BIRD_SOUNDS[specimen.accession] ? "Bird" : "Mammal"}
                  />
                )}
              </div>

              {/* Right: full scientific profile */}
              <div className="space-y-4">
                <div>
                  <p className="kicker !text-[#5a3a12]">Specimen Information · {info.accession}</p>
                  <h2 className="display text-2xl sm:text-3xl text-[#24160d] leading-tight mt-1">{info.commonName}</h2>
                  <p className="font-serif italic text-xl text-[#7a2418] mt-0.5">{info.scientificName}</p>
                </div>

                {info.labelNote && (
                  <p className="font-serif italic text-[14px] text-[#3d2a18] border-l-3 border-[#8a672f] pl-3" style={{ borderLeftWidth: 3 }}>
                    ✎ {info.labelNote}
                  </p>
                )}

                <Field icon={ScrollText} label="Taxonomic Classification"><TaxonomyBlock taxonomy={info.taxonomy} /></Field>
                <Field icon={Globe2} label="Habitat & Distribution"><strong>Habitat:</strong> {info.habitat}<br /><strong>Distribution:</strong> {info.distribution}</Field>
                <Field icon={Microscope} label="Morphological Characteristics">{info.morphology}</Field>
                <Field icon={Leaf} label="Adaptations">{info.adaptations}</Field>
                <Field icon={Dna} label="Evolutionary Significance">{info.evolutionarySignificance}</Field>
                <Field icon={Shield} label="Conservation Status">{info.conservation}</Field>

                {info.facts?.length > 0 && (
                  <div className="border-t border-[#b79b74]/60 pt-3">
                    <h4 className="flex items-center gap-2 font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase"><Sparkles size={14} /> Scientific Notes</h4>
                    <ul className="list-disc pl-5 font-serif text-[15px] text-[#24160d] space-y-1 mt-1">
                      {info.facts.map((f, i) => <li key={i}>{f}</li>)}
                    </ul>
                  </div>
                )}

                {info.references?.length > 0 && (
                  <div className="border-t border-[#b79b74]/60 pt-3">
                    <h4 className="flex items-center gap-2 font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase"><BookOpen size={14} /> Selected References</h4>
                    <ul className="font-serif text-[13px] text-[#3d2a18] space-y-1 mt-1">
                      {info.references.map((r, i) => <li key={i}>• {r}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
