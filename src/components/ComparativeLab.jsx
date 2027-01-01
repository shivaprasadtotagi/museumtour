import React, { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";
import { Microscope, CheckSquare, Square, Rotate3d, BookOpen } from "lucide-react";
import { COMPARATIVE_ANATOMY, VIRTUAL_PRACTICALS } from "../data/exhibits.js";
import Illustration from "./Illustration.jsx";
import { museumAudio } from "../lib/audio.js";

const Specimen3D = lazy(() => import("./Specimen3D.jsx"));

export default function ComparativeLab({ reducedMotion }) {
  const [speciesId, setSpeciesId] = useState("frog");
  const [layer, setLayer] = useState("skeletal");
  const [practicalId, setPracticalId] = useState(VIRTUAL_PRACTICALS[0].id);
  const [checks, setChecks] = useState({});

  const species = COMPARATIVE_ANATOMY.species.find((s) => s.id === speciesId);
  const practical = VIRTUAL_PRACTICALS.find((p) => p.id === practicalId);
  const key = `${practicalId}-${speciesId}`;

  return (
    <section id="laboratory" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Virtual Practical · 3D Study</span>
          </div>
          <p className="kicker">Room V · Structure &amp; Homology</p>
          <h2 className="section-title engraved-text mt-2">Comparative Anatomy Laboratory</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            Compare organ systems across fish, amphibian and mammal; rotate the schematic 3D body plan and work through departmental practicals.
          </p>
        </div>

        <div className="brass-frame wood-oak p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex gap-1.5 flex-wrap" role="tablist" aria-label="Select comparative species">
              {COMPARATIVE_ANATOMY.species.map((s) => (
                <button key={s.id} type="button" role="tab" aria-selected={speciesId === s.id} onClick={() => { setSpeciesId(s.id); museumAudio.playPageTurn(); }} className={`brass-btn !text-[11px] !px-3 ${speciesId === s.id ? "!bg-[#8a5a31]" : ""}`}>
                  {s.label}
                </button>
              ))}
            </div>
            <span className="font-fell text-[11px] tracking-[0.16em] text-[#f5ebce]">LAYER TOGGLES · 4 SYSTEMS</span>
          </div>

          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
            {/* Engraved illustration + 3D */}
            <div className="space-y-4">
              <div className="glass-case p-3 sm:p-5">
                <div className="flex items-center justify-between font-fell text-[11px] tracking-[0.18em] text-[#f5ebce] mb-3">
                  <span>PLATE · {species.label.toUpperCase()}</span>
                  <span>{layer.toUpperCase()} LAYER</span>
                </div>
                <div className="parchment p-3">
                  <Illustration plate={species.plate} className="max-h-[230px] ink" />
                </div>
              </div>
              <div className="glass-case p-2">
                <p className="kicker flex items-center gap-2 px-2 pt-1"><Rotate3d size={14} /> Rotatable Schematic 3D Model · Demonstration</p>
                <Suspense fallback={<div className="h-[300px] flex items-center justify-center font-serif italic text-[#f7efd8]">Preparing anatomical model…</div>}>
                  <Specimen3D species={speciesId} layer={layer} reducedMotion={reducedMotion} />
                </Suspense>
                <p className="font-serif italic text-[12px] text-[#f5eccf] px-2 pb-1 text-center">Colour-coded teaching schematic — not a specimen scan or medical diagnostic model.</p>
              </div>
            </div>

            {/* System toggles & explanatory text */}
            <div>
              <div className="grid sm:grid-cols-2 gap-2 mb-4">
                {COMPARATIVE_ANATOMY.systems.map((sys) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => { setLayer(sys.id); museumAudio.playPageTurn(); }}
                    className={`text-left p-3 transition ${
                      layer === sys.id ? "nameplate !text-[#26150b]" : "border border-[#8a672f]/60 bg-[#2a140d]/65 hover:bg-[#5b3821]"
                    }`}
                  >
                    <span className="display text-sm block">{sys.label}</span>
                    <span className={`font-serif italic text-[13px] ${layer === sys.id ? "text-[#4a2c14]" : "text-[#efe0bc]/94"}`}>{sys.note}</span>
                  </button>
                ))}
              </div>
              <motion.div
                key={`${speciesId}-${layer}`}
                initial={reducedMotion ? {} : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="parchment brass-frame p-5 sm:p-6"
              >
                <p className="kicker !text-[#5a3a12]">{species.label} · {COMPARATIVE_ANATOMY.systems.find((s) => s.id === layer)?.label}</p>
                <h3 className="display text-2xl text-[#24160d] mt-1">{species.label}</h3>
                <p className="font-serif text-[17px] text-[#24160d] leading-relaxed mt-3">{species.systems[layer]}</p>
                <p className="font-serif italic text-[13px] text-[#5a3a12] mt-4 border-t border-[#b79b74] pt-3">
                  Compare this system across the three species using the tabs above; note which features reflect shared ancestry (homology) and which reflect adaptation to habitat.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Virtual practicals */}
        <div className="brass-frame wood-dark p-5 sm:p-8 mt-8">
          <div className="text-center mb-6">
            <p className="kicker flex items-center justify-center gap-2"><Microscope size={16} /> Virtual Practical Sessions</p>
            <h3 className="display text-2xl engraved-text mt-1">Departmental Workbench</h3>
            <p className="font-serif italic text-[#f7efd8] mt-2">Structured observation exercises designed for undergraduate zoology practicals.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            {VIRTUAL_PRACTICALS.map((p) => (
              <button key={p.id} type="button" onClick={() => setPracticalId(p.id)} className={`brass-btn !text-[11px] ${practicalId === p.id ? "!bg-[#8a5a31]" : ""}`}>{p.title.split("·")[0].trim()}</button>
            ))}
          </div>
          <div className="parchment brass-frame p-5 sm:p-7 grid lg:grid-cols-[1.25fr_0.75fr] gap-7">
            <div>
              <p className="kicker !text-[#5a3a12]">{practical.duration}</p>
              <h4 className="display text-2xl text-[#24160d] mt-1">{practical.title}</h4>
              <p className="font-serif text-[15px] text-[#3d2a18] italic mt-2">Objective: {practical.objective}</p>
              <ol className="mt-4 space-y-3">
                {(practical.steps || []).map((step, i) => (
                  <li key={i} className="flex gap-3 font-serif text-[16px] text-[#24160d] leading-relaxed">
                    <span className="nameplate w-7 h-7 shrink-0 flex items-center justify-center text-[12px]">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-l-2 border-[#8a672f]/40 pl-5">
              <p className="kicker !text-[#5a3a12] flex items-center gap-2"><BookOpen size={14} /> Observation Checklist</p>
              <p className="font-serif italic text-[13px] text-[#3d2a18] mt-1">Tick each item as you complete it in the gallery cabinets.</p>
              <ul className="mt-3 space-y-2">
                {practical.checklist.map((item, i) => {
                  const k = `${key}-${i}`;
                  const done = !!checks[k];
                  return (
                    <li key={i}>
                      <button type="button" onClick={() => setChecks((c) => ({ ...c, [k]: !c[k] }))} className="flex items-start gap-2 text-left font-serif text-[15px] text-[#24160d] hover:text-[#7a2418]">
                        {done ? <CheckSquare size={17} className="text-[#7a2418] shrink-0 mt-0.5" /> : <Square size={17} className="text-[#5a3a12] shrink-0 mt-0.5" />}
                        <span className={done ? "line-through opacity-80" : ""}>{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="font-fell text-[11px] tracking-[0.14em] text-[#5a3a12] mt-5">
                {practical.checklist.filter((_, i) => checks[`${key}-${i}`]).length} OF {practical.checklist.length} OBSERVATIONS COMPLETED
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
