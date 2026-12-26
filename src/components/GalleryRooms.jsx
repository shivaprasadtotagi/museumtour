import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search, Sparkles, Pickaxe, Layers, ArrowRight } from "lucide-react";
import { MUSEUM_DATA } from "../data/catalogue.js";
import { INVERTEBRATE_GROUPS, VERTEBRATE_GROUPS, GEOLOGICAL_SCALE, FOSSIL_SPECIMENS } from "../data/exhibits.js";
import Illustration from "./Illustration.jsx";
import HallArtwork from "./HallArtwork.jsx";
import { HALL_ART } from "../data/hallArt.js";
import { Ammonite, Trilobite } from "./ScientificIllustrations.jsx";
import { museumAudio } from "../lib/audio.js";

export function CabinetDrawer({ group, index, onSelect }) {
  const [open, setOpen] = useState(index === 0);
  const sample = group.items.slice(0, 4);
  return (
    <div className={`drawer-cabinet exhibit-card ${open ? "drawer-open" : ""}`}>
      <button
        type="button"
        onClick={() => { setOpen(!open); museumAudio.playPageTurn(); }}
        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3"
        style={{
          background: "linear-gradient(180deg,#7c4e2e,#4e2d19)",
          border: "1px solid #b58a4a",
          boxShadow: "inset 0 1px 0 rgba(255,220,165,.28), 0 6px 18px rgba(0,0,0,.42)"
        }}
        aria-expanded={open}
      >
        <span className="flex items-center gap-3 min-w-0">
          <span className="nameplate w-7 h-7 shrink-0 flex items-center justify-center text-[12px] font-bold">
            {group.numeral}
          </span>
          <span className="min-w-0">
            <span className="display text-sm tracking-[0.12em] engraved-text block truncate">{group.title}</span>
            <span className="font-serif italic text-[12px] text-[#f5eccf] block truncate">{group.heading.toLowerCase()}</span>
          </span>
        </span>
        <span className="flex items-center gap-2 shrink-0 text-[#f5ebce]">
          <span className="font-fell text-[11px] tracking-widest">{group.items.length} labels</span>
          <ChevronDown size={15} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="drawer-body parchment px-4 py-3" style={{ border: "1px solid #9a7540", borderTop: 0 }}>
              <p className="font-serif italic text-[13px] text-[#3d2a18] mb-2">{group.description}</p>
              <ul className="space-y-1 mb-2">
                {sample.map((raw, i) => {
                  const name = typeof raw === "string" ? raw : raw.name;
                  return (
                    <li key={i} className="flex items-center justify-between gap-2 ledger-entry py-1">
                      <button
                        type="button"
                        onClick={() => onSelect(name)}
                        className="font-serif text-[15px] italic text-[#24160d] hover:text-[#7a2418] text-left underline decoration-[#b79b74]/50 underline-offset-2"
                      >
                        {name}
                      </button>
                      <span className="font-fell text-[9px] tracking-widest text-[#5a3a12] shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </li>
                  );
                })}
                {group.items.length > 4 && (
                  <li className="font-fell text-[11px] tracking-[0.14em] text-[#5a3a12] pt-1">
                    … and {group.items.length - 4} further labels in the cabinet
                  </li>
                )}
              </ul>
              <button
                type="button"
                onClick={() => onSelect(sample[0])}
                className="parchment-btn !py-1.5 !px-3"
              >
                Inspect specimen <ArrowRight size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AnimatedJellyfish() {
  return (
    <svg viewBox="0 0 160 220" className="w-32 md:w-40 h-auto" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g className="animate-[jellyPulse_5s_ease-in-out_infinite]" style={{ transformOrigin: "80px 70px" }}>
        <path d="M20 76 C20 32 48 12 80 12 C112 12 140 32 140 76 Q112 88 80 84 Q48 88 20 76 Z" fill="rgba(244,226,196,.32)" stroke="#e8cf99" strokeWidth="1.4" />
        <path d="M46 68 Q80 84 114 68" fill="none" stroke="#c9a35b" strokeWidth="1" opacity=".8" />
        <g fill="none" stroke="#f1dfb9" strokeWidth="1" opacity=".55">
          <path d="M62 56 q6 -8 12 0 q6 8 12 0" /><path d="M88 56 q6 -8 12 0" />
        </g>
        {[34, 52, 70, 88, 106, 124].map((x, i) => (
          <path key={i} d={`M${x} 82 Q${x + (i % 2 ? 8 : -8)} 128 ${x + (i % 2 ? -4 : 6)} 176 Q${x + 6} 198 ${x - 2} 212`} fill="none" stroke="#e8cf99" strokeWidth="1.1" opacity=".65" />
        ))}
        <path d="M72 84 Q66 120 74 152 Q80 168 86 152 Q94 120 88 84" fill="rgba(243,184,92,.18)" stroke="#f1dfb9" strokeWidth="1" />
      </g>
    </svg>
  );
}

function VertebrateSkeletonStrip() {
  return (
    <svg viewBox="0 0 700 120" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg" aria-label="Comparative vertebrate skeletons engraving">
      <g stroke="#e6d8bb" fill="none" strokeLinecap="round" strokeWidth="1.5" opacity=".85">
        {/* Fish */}
        <path d="M40 60 Q100 36 160 60 Q100 84 40 60 Z M160 60 L192 38 L192 82 Z" />
        <path d="M70 60 q30 -10 60 0 M86 48 v24 M104 44 v32 M122 46 v28 M140 50 v20" strokeWidth="1" />
        {/* Frog */}
        <path d="M245 56 Q270 42 300 54 Q320 60 330 80 M270 52 L255 88 L228 98 M300 54 L326 86 L350 100" />
        <path d="M278 58 v18 M288 58 v18 M298 58 v18 M308 60 v18" strokeWidth="1" />
        {/* Bird */}
        <path d="M392 62 Q420 34 455 46 Q480 46 496 60 Q455 84 392 62 Z M430 56 L412 96 L448 96 M470 68 L482 100 M440 60 L420 22" />
        {/* Mammal */}
        <path d="M540 58 Q580 46 620 56 L650 50 Q662 56 654 64 L620 68 Q582 82 540 58 Z M560 62 L552 96 M578 66 L574 96 M612 66 L618 96 M636 64 L642 96" />
      </g>
      <g fontFamily="Georgia,serif" fontSize="9" letterSpacing="1.5" fill="#c9a35b" textAnchor="middle">
        <text x="115" y="112">PISCES</text><text x="290" y="112">AMPHIBIA</text><text x="445" y="112">AVES</text><text x="598" y="112">MAMMALIA</text>
      </g>
    </svg>
  );
}

export function GalleryRooms({ onOpenSpecimen, onJumpToCollection, reducedMotion }) {
  const [activeRoom, setActiveRoom] = useState("invertebrates");
  const [selectedEra, setSelectedEra] = useState(5);
  const [digDepth, setDigDepth] = useState(0);
  const [fossilFound, setFossilFound] = useState(false);

  const groups = activeRoom === "invertebrates"
    ? INVERTEBRATE_GROUPS.map((id) => MUSEUM_DATA.groups.find((g) => g.id === id)).filter(Boolean)
    : VERTEBRATE_GROUPS.map((id) => MUSEUM_DATA.groups.find((g) => g.id === id)).filter(Boolean);

  const totalInRoom = groups.reduce((a, g) => a + g.items.length, 0);

  return (
    <section id="galleries" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Six Halls · Digital Exhibition</span>
          </div>
          <p className="kicker">Exhibition Rooms I – VI</p>
          <h2 className="section-title engraved-text mt-2">Explore the Galleries</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            Six chambers arranged as a nineteenth-century cabinet of natural history: open a drawer, lift a glass lid, and follow the evidence of descent with modification.
          </p>
          <HallArtwork art={HALL_ART["grand-hall"]} height="h-48 sm:h-72" className="mt-7" />
        </div>

        {/* Room I & II — Twin Halls */}
        <div className="brass-frame wood-oak p-4 sm:p-7 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex gap-2" role="tablist" aria-label="Choose exhibition hall">
              <button
                type="button"
                role="tab"
                aria-selected={activeRoom === "invertebrates"}
                onClick={() => setActiveRoom("invertebrates")}
                className={`brass-btn !text-[12px] ${activeRoom === "invertebrates" ? "!bg-[#8a5a31]" : ""}`}
              >
                Hall of Invertebrates
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeRoom === "vertebrates"}
                onClick={() => setActiveRoom("vertebrates")}
                className={`brass-btn !text-[12px] ${activeRoom === "vertebrates" ? "!bg-[#8a5a31]" : ""}`}
              >
                Hall of Vertebrates
              </button>
            </div>
            <span className="font-fell text-xs tracking-[0.18em] text-[#f5ebce]">
              {groups.length} DIVISIONS · {totalInRoom} CATALOGUE LABELS
            </span>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.05fr] gap-6">
            {/* Illuminated glass cabinet */}
            <div className="glass-case p-3 sm:p-5 flex flex-col justify-between min-h-[380px]">
              <div className="flex items-center justify-between font-fell text-[11px] tracking-[0.2em] text-[#f5ebce]">
                <span>CASE {activeRoom === "invertebrates" ? "I · INVERTEBRATA" : "II · VERTEBRATA"}</span>
                <span className="text-[#c9a35b]">✦ ILLUMINATE ON HOVER</span>
              </div>
              <div className="relative flex-1 flex items-center justify-center py-4">
                {activeRoom === "invertebrates" ? (
                  <>
                    <AnimatedJellyfish />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-48 h-48 rounded-full bg-[#f3b85c]/10 blur-2xl candle-flicker" />
                    </div>
                  </>
                ) : (
                  <VertebrateSkeletonStrip />
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {(activeRoom === "invertebrates"
                  ? [["medusa", "Cnidaria"], ["beetle", "Insecta"], ["mollusc", "Mollusca"]]
                  : [["fish", "Pisces"], ["frog", "Amphibia"], ["mammal", "Mammalia"]]
                ).map(([plate, label]) => (
                  <button
                    key={plate}
                    type="button"
                    onClick={() => onOpenSpecimen(activeRoom === "invertebrates"
                      ? { medusa: "Aurelia", beetle: "Mantis religiosa", mollusc: "Pila globosa" }[plate]
                      : { fish: "Scoliodon", frog: "Bufo", mammal: "Rat" }[plate])}
                    className="parchment p-2 hover:shadow-[0_0_18px_rgba(243,184,92,.4)] transition-all duration-300 ease-out group"
                    title={`Inspect ${label}`}
                  >
                    <Illustration plate={plate} className="h-20" />
                    <span className="font-fell text-[9px] tracking-[0.18em] text-[#5a3a12] block text-center mt-1 group-hover:text-[#7a2418]">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wooden drawer cabinet */}
            <div className="space-y-2 max-h-[510px] overflow-y-auto pr-1">
              <p className="kicker mb-2">❖ Pull a labelled drawer to inspect its contents</p>
              {groups.map((g, i) => (
                <CabinetDrawer key={g.id} group={g} index={i} onSelect={onOpenSpecimen} />
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-serif italic text-sm text-[#f7efd8]">
              {activeRoom === "invertebrates"
                ? "From the cellular sponge Spongia to the armoured arthropod and the many-formed mollusc — the longest chapter of animal history."
                : "Backboned forms displayed with skeletal preparations, including the frog arterial and digestive series and the rat digestive system."}
            </p>
            <button type="button" onClick={onJumpToCollection} className="parchment-btn">
              <Search size={14} /> Browse full collection
            </button>
          </div>
        </div>

        {/* Fossil Chamber */}
        <div id="fossils" className="brass-frame wood-dark p-5 sm:p-8 relative overflow-hidden">
          <div className="absolute inset-0 amber-glow pointer-events-none" />
          <div className="relative">
            <div className="text-center mb-8">
              <p className="kicker">Room IV · Records in Stone</p>
              <h3 className="section-title engraved-text mt-1">The Fossil Chamber</h3>
              <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-2">
                Deep time read through index fossils. Select a geological period to see its characteristic life, or carefully excavate the strata below.
              </p>
              <HallArtwork art={HALL_ART["fossil-chamber"]} height="h-36 sm:h-48" className="mt-5" />
            </div>

            <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8">
              <div>
                <p className="kicker mb-3"><Layers size={14} className="inline mr-1" /> Geological Time Scale · Ma (millions of years ago)</p>
                <div className="flex gap-1 overflow-x-auto pb-2" role="tablist" aria-label="Geological periods">
                  {GEOLOGICAL_SCALE.map((era, i) => (
                    <button
                      key={era.name}
                      type="button"
                      role="tab"
                      aria-selected={selectedEra === i}
                      onClick={() => setSelectedEra(i)}
                      title={`${era.name}: ${era.range}`}
                      className="relative shrink-0 w-14 md:w-16 h-24 transition-all focus-visible:outline-2"
                      style={{
                        background: era.color,
                        opacity: selectedEra === i ? 1 : 0.55,
                        border: selectedEra === i ? "2px solid var(--brass-light)" : "1px solid rgba(201,163,91,.45)",
                        transform: selectedEra === i ? "translateY(-5px)" : "none"
                      }}
                    >
                      <span className="absolute bottom-1 inset-x-0 font-fell text-[7px] tracking-wider text-[#faf2df] text-center leading-tight">
                        {era.name}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="parchment mt-4 p-5 brass-frame">
                  <p className="kicker !text-[#5a3a12]">{GEOLOGICAL_SCALE[selectedEra].range}</p>
                  <h4 className="display text-2xl text-[#24160d] mt-1">{GEOLOGICAL_SCALE[selectedEra].name}</h4>
                  <p className="font-serif text-[17px] text-[#2a1a10] mt-2">{GEOLOGICAL_SCALE[selectedEra].label}</p>
                  <p className="font-fell text-[11px] tracking-[0.16em] text-[#5a3a12] mt-3">
                    INDEX FOSSILS: {GEOLOGICAL_SCALE[selectedEra].fossils.join(" · ")}
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 mt-5">
                  {FOSSIL_SPECIMENS.slice(0, 3).map((f) => (
                    <div key={f.name} className="glass-case p-3 parchment !border-[#8a672f]">
                      <div className="h-24 flex items-center justify-center">
                        {f.name === "Trilobite" ? <Trilobite className="h-24" /> : f.name === "Ammonite" ? <Ammonite className="h-24" /> : <Illustration plate="reptile" className="h-24" />}
                      </div>
                      <h5 className="display text-sm text-[#24160d] text-center mt-1">{f.name}</h5>
                      <p className="font-serif italic text-xs text-[#3d2a18] text-center">{f.scientific}</p>
                      <p className="font-serif text-[13px] text-[#2a1a10] mt-2 leading-snug">{f.note}</p>
                      <p className="font-fell text-[9px] tracking-[0.14em] text-[#5a3a12] mt-2">{f.age}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Excavation animation */}
              <div className="glass-case p-4 sm:p-5 flex flex-col items-center justify-between">
                <div className="text-center">
                  <p className="kicker"> excavation tray · demonstration</p>
                  <h4 className="display text-lg engraved-text mt-1">Uncover the Stratum</h4>
                </div>
                <div className="relative w-full h-64 my-4 overflow-hidden" style={{ background: "#1a100a", border: "1px solid var(--brass-deep)" }}>
                  <div className="absolute inset-x-0 bottom-0 transition-all duration-700" style={{ height: `${Math.max(0, 100 - digDepth * 25)}%`, background: "repeating-linear-gradient(0deg,#6e4b2c 0 22px,#5a3b22 22px 26px,#7d5633 26px 48px,#4a2f1b 48px 52px)", borderTop: "2px solid #c9a35b" }} />
                  <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${fossilFound ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
                    <Ammonite className="h-40 drop-shadow-[0_0_18px_rgba(243,184,92,.5)]" />
                  </div>
                  {!fossilFound && digDepth > 0 && (
                    <div className="absolute inset-x-0 top-1/2 text-center font-serif italic text-sm text-[#f5ebce]">
                      {digDepth === 1 ? "Loosen the upper soil…" : digDepth === 2 ? "Brushing away shale…" : "A chambered whorl appears…"}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    museumAudio.playPageTurn();
                    if (digDepth >= 3) { setDigDepth(0); setFossilFound(false); }
                    else if (digDepth === 2) { setDigDepth(3); setFossilFound(true); }
                    else setDigDepth(digDepth + 1);
                  }}
                  className="brass-btn w-full"
                >
                  <Pickaxe size={16} /> {fossilFound ? "Reset Excavation" : `Brush Stratum ${Math.min(digDepth + 1, 4)} of 4`}
                </button>
                <p className="font-serif italic text-xs text-[#f7efd8] text-center mt-3">
                  Ammonoids were marine cephalopods whose chambered forms provide fine-scale Mesozoic index fossils.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
