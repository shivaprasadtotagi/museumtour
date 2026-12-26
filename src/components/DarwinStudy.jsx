import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Feather, Compass, ChevronLeft, ChevronRight } from "lucide-react";
import { DARWIN_JOURNALS } from "../data/exhibits.js";
import Illustration from "./Illustration.jsx";
import HallArtwork from "./HallArtwork.jsx";
import { HALL_ART } from "../data/hallArt.js";
import { BeagleMap, DarwinFinches } from "./ScientificIllustrations.jsx";
import { museumAudio } from "../lib/audio.js";

export default function DarwinStudy({ reducedMotion }) {
  const [index, setIndex] = useState(0);
  const [turning, setTurning] = useState(false);
  const [bookOpen, setBookOpen] = useState(true);
  const entry = DARWIN_JOURNALS[index];

  const jumpTo = (target) => {
    if (turning || target === index) return;
    setTurning(true);
    museumAudio.playPageTurn();
    setTimeout(() => { setIndex(target); setTurning(false); }, reducedMotion ? 0 : 360);
  };

  const go = (delta) => jumpTo((index + delta + DARWIN_JOURNALS.length) % DARWIN_JOURNALS.length);

  return (
    <section id="darwin" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Voyage Archive · 1831–1836</span>
          </div>
          <p className="kicker">Room VI · H.M.S. Beagle, 1831–1836</p>
          <h2 className="section-title engraved-text mt-2">Darwin's Study</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            An antique research desk, leather-bound field journals and the voyage chart that reshaped natural history. Turn a page to read Darwin's observations.
          </p>
          <HallArtwork art={HALL_ART["darwins-study"]} height="h-48 sm:h-64" className="mt-7" />
        </div>

        <div className="brass-frame wood-oak p-4 sm:p-8">
          {/* Desk ledge: leather-bound volume spines */}
          <div className="flex flex-wrap items-end gap-2 mb-4 border-b-2 border-[#8a672f]/60 pb-4">
            {DARWIN_JOURNALS.map((j, i) => (
              <button
                key={j.id}
                type="button"
                onClick={() => { setBookOpen(true); if (i !== index) jumpTo(i); else museumAudio.playPageTurn(); }}
                className={`px-3 py-2 text-left transition font-fell text-[11px] tracking-[0.1em] ${
                  index === i ? "text-[#f1dfb9] translate-y-[-4px]" : "text-[#c9a35b]/65 hover:text-[#f1dfb9]"
                }`}
                style={{
                  background: index === i ? "linear-gradient(90deg,#6c2a21,#8f3a2e,#5c221a)" : "linear-gradient(90deg,#3d2017,#542d20,#321a12)",
                  border: "1px solid var(--brass-deep)",
                  boxShadow: "inset 0 0 0 2px rgba(201,163,91,.3), 0 4px 10px rgba(0,0,0,.5)",
                  minWidth: "110px"
                }}
              >
                <span className="block">{j.date}</span>
                <span className="font-serif italic normal-case tracking-normal text-[12px] block truncate">{j.title}</span>
              </button>
            ))}
            <button type="button" onClick={() => { setBookOpen(!bookOpen); museumAudio.playPageTurn(); }} className="brass-btn ml-auto !text-[11px]">
              <BookOpen size={14} /> {bookOpen ? "Close Volume" : "Open Volume"}
            </button>
          </div>

          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-7 items-start">
            {/* Open leather book */}
            <div className="relative" style={{ perspective: "1400px" }}>
              <div
                className="p-2 sm:p-3"
                style={{
                  background: "linear-gradient(135deg,#5c221a,#34130d 60%,#4a1c14)",
                  border: "2px solid var(--brass-deep)",
                  boxShadow: "0 18px 36px rgba(0,0,0,.6), inset 0 0 0 2px rgba(201,163,91,.35)"
                }}
              >
                <AnimatePresence mode="wait">
                  {bookOpen ? (
                    <motion.div
                      key={entry.id}
                      className={`page-turn parchment p-5 sm:p-7 relative ${turning ? "page-turning" : ""}`}
                      initial={reducedMotion ? {} : { opacity: 0, rotateY: -45 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={reducedMotion ? {} : { opacity: 0, rotateY: 45 }}
                      transition={{ duration: reducedMotion ? 0 : 0.45 }}
                      style={{ border: "1px solid #9a7540", boxShadow: "inset 12px 0 22px rgba(110,70,28,.18)" }}
                    >
                      <span className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-[#8a6734]/40 to-transparent" />
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-fell text-[11px] tracking-[0.2em] text-[#5a3a12]">JOURNAL · {entry.date}</span>
                        <span className="font-fell text-[11px] tracking-[0.14em] text-[#5a3a12]">FOLIO {index + 1} OF {DARWIN_JOURNALS.length}</span>
                      </div>
                      <h3 className="display text-2xl sm:text-3xl text-[#24160d]">{entry.title}</h3>
                      <p className="font-serif italic text-[16px] text-[#7a2418] mt-1">{entry.subtitle}</p>
                      <blockquote className="font-serif italic text-[18px] text-[#4a2c14] leading-relaxed border-l-3 border-[#8a672f] pl-4 my-5" style={{ borderLeftWidth: 3 }}>
                        <Feather size={14} className="inline mr-1 -mt-1 text-[#5a3a12]" />
                        {entry.handwriting}
                      </blockquote>
                      <p className="font-serif text-[16px] text-[#24160d] leading-relaxed">{entry.body}</p>
                      <p className="font-serif text-[15px] text-[#2a1a10] leading-relaxed mt-3"><strong>Scientific significance:</strong> {entry.significance}</p>
                      <div className="flex items-center justify-between mt-6 pt-3 border-t border-[#b79b74]">
                        <button type="button" onClick={() => go(-1)} className="parchment-btn !py-1.5 !px-3 !text-[11px]"><ChevronLeft size={14} /> Previous Folio</button>
                        <div className="flex gap-1.5">
                          {entry.plates.map((p) => <Illustration key={p} plate={p} className="w-12 h-12 border border-[#b79b74] p-0.5" />)}
                        </div>
                        <button type="button" onClick={() => go(1)} className="parchment-btn !py-1.5 !px-3 !text-[11px]">Next Folio <ChevronRight size={14} /></button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="parchment p-12 text-center">
                      <p className="kicker !text-[#5a3a12]">Leather-Bound Volume · Closed</p>
                      <h3 className="display text-2xl text-[#24160d] mt-2">{entry.title}</h3>
                      <p className="font-serif italic text-[#3d2a18] mt-2">Open the volume to turn its pages and read Darwin's notes.</p>
                      <button type="button" onClick={() => setBookOpen(true)} className="parchment-btn mt-5"><BookOpen size={14} /> Open Volume</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Beagle chart & finches */}
            <div className="space-y-4">
              <div className="glass-case p-2">
                <p className="kicker flex items-center gap-2 px-2 pt-1"><Compass size={14} /> Voyage of H.M.S. Beagle · 1831–1836</p>
                <BeagleMap className="w-full h-auto" />
              </div>
              <div className="glass-case p-3 parchment !border-[#8a672f]">
                <p className="kicker !text-[#5a3a12] text-center">Adaptive Radiation · Geospizinae</p>
                <DarwinFinches className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
