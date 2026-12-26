import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitBranch, Clock, Play, RotateCcw, FastForward, ChevronDown, ChevronRight, Dna, Info } from "lucide-react";
import { EVOLUTION_TIMELINE, BRANCHING_TREE, HOMOLOGOUS_STRUCTURES } from "../data/exhibits.js";
import { HomologousLimbs } from "./ScientificIllustrations.jsx";
import { museumAudio } from "../lib/audio.js";

/* Deterministic-ish normal random via Box-Muller */
function randn() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function initialPop() {
  return Array.from({ length: 90 }, () => 9.0 + randn() * 1.25);
}

function TreeBranch({ node, depth = 0, onSelect, selected }) {
  const [open, setOpen] = useState(depth < 2);
  const active = selected === node.name;
  return (
    <div className={`ml-${depth ? 4 : 0}`} style={{ marginLeft: depth * 22 }}>
      <div className="flex items-start gap-1.5 my-1">
        {node.children?.length ? (
          <button type="button" onClick={() => setOpen(!open)} className="text-[#c9a35b] mt-0.5" aria-label={open ? "Collapse branch" : "Expand branch"}>
            {open ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
          </button>
        ) : <span className="w-[15px] shrink-0" />}
        <button
          type="button"
          onClick={() => { onSelect(node); museumAudio.playPageTurn(); }}
          className={`text-left px-3 py-1.5 border transition ${
            active ? "nameplate !text-[#26150b]" : "border-[#8a672f]/60 bg-[#3a2114]/70 hover:bg-[#5b3821]"
          }`}
        >
          <span className={`font-serif text-[15px] ${active ? "font-semibold" : "italic text-[#f1e5ca]"}`}>{node.name}</span>
          {node.trait && <span className={`block text-[12px] ${active ? "text-[#4a2c14]" : "text-[#c9a35b]/80"}`}>{node.trait}</span>}
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && node.children?.length && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-l border-[#c9a35b]/40 pl-1"
          >
            {node.children.map((c) => <TreeBranch key={c.name} node={c} depth={depth + 1} onSelect={onSelect} selected={selected} />)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function EvolutionGallery({ reducedMotion }) {
  const [activeTimeline, setActiveTimeline] = useState(1);
  const [selectedNode, setSelectedNode] = useState(BRANCHING_TREE.children[1]);
  const [env, setEnv] = useState(55);
  const [pop, setPop] = useState(initialPop);
  const [history, setHistory] = useState([9.0]);

  const optimum = 8.2 + (env / 100) * 3.0;
  const mean = useMemo(() => pop.reduce((a, b) => a + b, 0) / pop.length, [pop]);

  const step = (times = 1) => {
    let current = pop;
    const means = [...history];
    for (let k = 0; k < times; k++) {
      const weighted = current.map((d) => {
        const z = (d - optimum) / 1.15;
        return Math.max(0.02, Math.exp(-0.5 * z * z));
      });
      const total = weighted.reduce((a, b) => a + b, 0);
      const next = [];
      for (let i = 0; i < 90; i++) {
        /* Weighted sampling of survivors, then reproduction with heritability */
        let r = Math.random() * total;
        let idx = 0;
        while (idx < weighted.length - 1 && (r -= weighted[idx]) > 0) idx++;
        const parent = current[idx];
        const offspring = mean + 0.75 * (parent - mean) + randn() * 0.42;
        next.push(Math.min(14, Math.max(5, offspring)));
      }
      current = next;
      means.push(current.reduce((a, b) => a + b, 0) / current.length);
    }
    setPop(current);
    setHistory(means.slice(-30));
  };

  const reset = () => { setPop(initialPop()); setHistory([9.0]); };

  /* Histogram bins */
  const bins = useMemo(() => {
    const b = Array.from({ length: 16 }, () => 0);
    pop.forEach((d) => {
      const i = Math.min(15, Math.max(0, Math.floor((d - 5) / 0.6)));
      b[i]++;
    });
    return b;
  }, [pop]);

  return (
    <section id="evolution" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Evolutionary Model · Interactive</span>
          </div>
          <p className="kicker">Room III · Descent with Modification</p>
          <h2 className="section-title engraved-text mt-2">Gallery of Evolution</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-3xl mx-auto mt-4 text-lg">
            “There is grandeur in this view of life, with its several powers, having been originally breathed into a few forms or into one…” — Charles Darwin, 1859
          </p>
        </div>

        {/* Timeline */}
        <div className="brass-frame wood-oak p-4 sm:p-7 mb-8">
          <p className="kicker flex items-center gap-2 mb-4"><Clock size={15} /> Historical Theories · 1809 to the Present</p>
          <div className="flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Evolutionary theories timeline">
            {EVOLUTION_TIMELINE.map((item, i) => (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={activeTimeline === i}
                onClick={() => { setActiveTimeline(i); museumAudio.playPageTurn(); }}
                className={`shrink-0 w-44 sm:w-52 text-left p-3 transition ${
                  activeTimeline === i ? "nameplate !text-[#26150b]" : "border border-[#8a672f]/60 bg-[#2a140d]/60 hover:bg-[#5b3821]"
                }`}
              >
                <span className={`font-fell text-[12px] tracking-[0.16em] block ${activeTimeline === i ? "text-[#4a2c14]" : "text-[#c9a35b]"}`}>{item.year}</span>
                <span className="display text-sm block mt-1 leading-tight">{item.figure}</span>
                <span className="font-serif italic text-[13px] block opacity-80">{item.theory}</span>
              </button>
            ))}
          </div>
          <motion.div
            key={activeTimeline}
            initial={reducedMotion ? {} : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="parchment brass-frame p-5 sm:p-7"
          >
            <p className="kicker !text-[#5a3a12]">{EVOLUTION_TIMELINE[activeTimeline].year} · {EVOLUTION_TIMELINE[activeTimeline].theory}</p>
            <h3 className="display text-2xl text-[#24160d] mt-1">{EVOLUTION_TIMELINE[activeTimeline].figure}</h3>
            <p className="font-serif text-[17px] text-[#2a1a10] mt-3 leading-relaxed">{EVOLUTION_TIMELINE[activeTimeline].summary}</p>
            <p className="font-serif text-[16px] text-[#24160d] mt-3 leading-relaxed">{EVOLUTION_TIMELINE[activeTimeline].detail}</p>
            <p className="font-serif italic text-[14px] text-[#7a2418] mt-3 border-l-2 border-[#8a672f] pl-3">Legacy: {EVOLUTION_TIMELINE[activeTimeline].legacy}</p>
          </motion.div>
        </div>

        {/* Natural selection simulation + branching tree */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Simulation */}
          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><Dna size={15} /> Natural Selection Simulation · Demonstration</p>
            <h3 className="display text-xl engraved-text mt-1">Beak Depth &amp; Seed Hardness</h3>
            <p className="font-serif text-[14px] text-[#f5ebce] mt-1">
              A simplified quantitative-genetics model inspired by Peter &amp; Rosemary Grant's long-term study of <em>Geospiza fortis</em> in the Galápagos. Heritability h² = 0.75.
            </p>

            <div className="parchment p-4 mt-4">
              <div className="flex items-center justify-between gap-3 mb-2">
                <label htmlFor="env-slider" className="font-fell text-[11px] tracking-[0.16em] text-[#3d2a18]">ENVIRONMENTAL SELECTION PRESSURE</label>
                <span className="font-serif italic text-[13px] text-[#7a2418]">Optimum beak ≈ {optimum.toFixed(1)} mm</span>
              </div>
              <input
                id="env-slider"
                type="range"
                min="0"
                max="100"
                value={env}
                onChange={(e) => setEnv(Number(e.target.value))}
                className="w-full accent-[#8c2f22]"
              />
              <div className="flex justify-between font-serif italic text-[12px] text-[#3d2a18]">
                <span>Soft small seeds (drought-free)</span><span>Hard large seeds (drought)</span>
              </div>

              {/* Histogram */}
              <svg viewBox="0 0 420 130" className="w-full mt-4" role="img" aria-label="Histogram of beak depth distribution">
                <line x1="24" y1="108" x2="410" y2="108" stroke="#8a672f" strokeWidth="1" />
                <line x1={24 + ((optimum - 5) / 0.6) * 24.1} y1="10" x2={24 + ((optimum - 5) / 0.6) * 24.1} y2="108" stroke="#8c2f22" strokeWidth="1.5" strokeDasharray="4 3" />
                {bins.map((count, i) => (
                  <rect key={i} x={26 + i * 24} y={108 - count * 2.6} width="20" height={count * 2.6} fill="#9c7542" stroke="#5c442d" strokeWidth="0.6" />
                ))}
                <text x="216" y="125" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" fill="#5c442d">Beak depth (mm) · 5 → 14.6</text>
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-2 border-t border-[#b79b74] pt-3">
                <span className="font-fell text-[12px] tracking-[0.12em] text-[#24160d]">
                  GENERATION {history.length} · MEAN {mean.toFixed(2)} mm
                </span>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => step(1)} className="parchment-btn !py-1.5 !px-3 !text-[11px]"><Play size={13} /> 1 Gen</button>
                  <button type="button" onClick={() => step(10)} className="parchment-btn !py-1.5 !px-3 !text-[11px]"><FastForward size={13} /> +10 Gens</button>
                  <button type="button" onClick={reset} className="parchment-btn !py-1.5 !px-2 !text-[11px]" aria-label="Reset simulation"><RotateCcw size={13} /></button>
                </div>
              </div>
              <svg viewBox="0 0 420 65" className="w-full mt-3" role="img" aria-label="Mean beak depth across generations">
                <polyline
                  fill="none" stroke="#8c2f22" strokeWidth="2"
                  points={history.map((m, i) => `${10 + (i / Math.max(1, history.length - 1)) * 400},${55 - ((m - 7.5) / 5) * 45}`).join(" ")}
                />
                <text x="10" y="12" fontFamily="Georgia,serif" fontSize="9" fill="#8a672f">Mean beak depth over generations →</text>
              </svg>
            </div>
            <p className="font-serif italic text-[12px] text-[#f5eccf] mt-2 flex items-start gap-1.5"><Info size={13} className="shrink-0 mt-0.5" /> Educational demonstration: selection acts on existing heritable variation; individuals do not change within a lifetime.</p>
          </div>

          {/* Branching tree */}
          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><GitBranch size={15} /> Interactive Cladogram</p>
            <h3 className="display text-xl engraved-text mt-1">Branching Evolutionary Tree</h3>
            <p className="font-serif text-[14px] text-[#f5ebce] mt-1">Select a lineage to read its derived characters and representative specimens. A simplified teaching cladogram, not a complete phylogeny.</p>
            <div className="glass-case p-3 sm:p-4 mt-4 max-h-[430px] overflow-y-auto">
              <TreeBranch node={BRANCHING_TREE} onSelect={setSelectedNode} />
            </div>
            <div className="parchment p-4 mt-3">
              <p className="kicker !text-[#5a3a12]">Selected Lineage</p>
              <h4 className="display text-lg text-[#24160d]">{selectedNode?.name}</h4>
              <p className="font-serif text-[15px] text-[#2a1a10] mt-1">{selectedNode?.trait || "Root of the vertebrate cladogram — craniates with a dorsal nerve cord, notochord and pharyngeal slits."}</p>
              {selectedNode?.example && <p className="font-serif italic text-[14px] text-[#5a3a12] mt-1">Museum examples: {selectedNode.example}</p>}
            </div>
          </div>
        </div>

        {/* Homologous structures & vestigial organs */}
        <div className="brass-frame wood-dark p-5 sm:p-8">
          <div className="text-center mb-6">
            <p className="kicker">Evidence from Comparative Anatomy</p>
            <h3 className="display text-2xl engraved-text mt-1">Homology &amp; Vestigial Organs</h3>
          </div>
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-7 items-start">
            <div className="parchment p-4 brass-frame">
              <div className="[&_svg]:w-full [&_svg]:h-auto"><HomologousLimbs /></div>
              <p className="font-serif text-[14px] text-[#2a1a10] mt-2">
                The same ancestral tetrapod bone plan — <em>humerus, radius/ulna, carpals, phalanges</em> — is modified for grasping, flight and swimming. Such structures are <strong>homologous</strong>; insect and bird wings are <strong>analogous</strong> (convergent).
              </p>
            </div>
            <div className="parchment p-4 brass-frame overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#8a672f]">
                    {["Structure", "Human", "Bat", "Whale", "Bird"].map((h) => (
                      <th key={h} className="font-fell text-[11px] tracking-[0.14em] text-[#3d2a18] uppercase px-2 py-2">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {HOMOLOGOUS_STRUCTURES.map((r, i) => (
                    <React.Fragment key={i}>
                      <tr className="border-b border-[#b79b74]/60">
                        <td className="font-serif italic text-[14px] text-[#7a2418] px-2 py-2">{r.structure}</td>
                        <td className="font-serif text-[13px] text-[#24160d] px-2 py-2">{r.human}</td>
                        <td className="font-serif text-[13px] text-[#24160d] px-2 py-2">{r.bat}</td>
                        <td className="font-serif text-[13px] text-[#24160d] px-2 py-2">{r.whale}</td>
                        <td className="font-serif text-[13px] text-[#24160d] px-2 py-2">{r.bird}</td>
                      </tr>
                      <tr><td colSpan="5" className="font-serif italic text-[13px] text-[#3d2a18] px-2 pb-3 pt-1 border-b-2 border-[#8a672f]/40">{r.conclusion}</td></tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
