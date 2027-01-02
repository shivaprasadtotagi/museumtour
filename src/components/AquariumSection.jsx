import React from "react";
import { Waves, Droplets, Thermometer, Droplet, Fish, HeartHandshake } from "lucide-react";
import { AQUARIUM_SPECIES } from "../data/aquariumSpecies.js";
import { AQUARIUM_PHOTOS } from "../data/aquariumPhotos.js";

const BUBBLES = [
  { left: "6%", size: 6, dur: "9s", delay: "0s" },
  { left: "17%", size: 4, dur: "12s", delay: "-4s" },
  { left: "31%", size: 8, dur: "11s", delay: "-2s" },
  { left: "48%", size: 5, dur: "13s", delay: "-7s" },
  { left: "62%", size: 7, dur: "10s", delay: "-3s" },
  { left: "76%", size: 4, dur: "14s", delay: "-9s" },
  { left: "89%", size: 6, dur: "11s", delay: "-5s" }
];

export default function AquariumSection() {
  return (
    <section id="aquarium" className="room-section relative pt-24 pb-16 overflow-hidden"
      style={{ background: "radial-gradient(ellipse 90% 60% at 50% 25%, #174447 0%, #0f2a31 50%, #0a181d 100%)" }}>
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {BUBBLES.map((b, i) => (
          <span key={i} className="aquarium-bubble"
            style={{ left: b.left, width: b.size, height: b.size, animationDuration: b.dur, animationDelay: b.delay }} />
        ))}
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <span className="holo-chip" style={{ borderColor: "rgba(124,245,212,.65)" }}>
              <span className="holo-dot" /> College Aquarium · 6 Species
            </span>
          </div>
          <p className="kicker !text-[#9de3d4] flex items-center justify-center gap-2"><Waves size={16} /> The Water Galleries</p>
          <h2 className="section-title engraved-text mt-2"><span className="text-[#e3f5ec]">Museum Aquarium</span></h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#8ad4c6]">
            <span className="h-px w-20 bg-[#4f8f86]" /><span>❦</span><span className="h-px w-20 bg-[#4f8f86]" />
          </div>
          <p className="font-serif italic text-[#d6efe8] max-w-2xl mx-auto mt-4 text-lg">
            The college's small aquarium collection: six freshwater species with aquarist notes on temperature, water chemistry, tank provision, diet and behaviour.
          </p>
          <p className="font-serif text-[13px] text-[#f2dfb2] italic mt-2 max-w-2xl mx-auto">
            ✦ Species list supplied by the department; husbandry ranges are general reference guidance, not measurements of the college's tanks. Photographs are credited species references.
          </p>
        </div>

        <div className="brass-frame p-4 sm:p-6" style={{ background: "linear-gradient(180deg, rgba(15,58,62,.85), rgba(9,26,31,.95))", borderColor: "#4fb3a1" }}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#4f8f86]/50 pb-4 mb-5">
            <h3 className="display text-xl sm:text-2xl text-[#e6f7f0] flex items-center gap-2"><Droplets size={19} /> College Aquarium · Small Collection</h3>
            <span className="font-fell text-[10px] tracking-[0.16em] text-[#9de3d4] uppercase">{AQUARIUM_SPECIES.length} STOCK SPECIES</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AQUARIUM_SPECIES.map((sp) => {
              const photo = AQUARIUM_PHOTOS[sp.key];
              return (
                <article key={sp.key} className="parchment brass-frame p-3 sm:p-4 exhibit-card">
                  {photo && (
                    <img src={photo.src} alt={`${sp.name} — ${photo.title}`} decoding="async"
                         className="w-full h-40 object-cover border border-[#9a7540] bg-[#cfe5e2]" />
                  )}
                  <h4 className="display text-xl text-[#7a2418] leading-tight mt-3">{sp.name}</h4>
                  <p className="font-serif italic text-[14px] text-[#3d2a18]">{sp.scientific}</p>
                  <p className="font-fell text-[9px] tracking-[0.12em] text-[#8a672f] uppercase mt-1">{sp.family} · {sp.origin}</p>

                  <dl className="mt-3 space-y-1.5 text-[13px] font-serif text-[#24160d] border-t border-[#b79b74] pt-2.5">
                    <div className="flex gap-2"><Thermometer size={13} className="shrink-0 mt-1 text-[#5a3a12]" /><span><strong>Temperature:</strong> {sp.temperature}</span></div>
                    <div className="flex gap-2"><Droplet size={13} className="shrink-0 mt-1 text-[#5a3a12]" /><span><strong>pH:</strong> {sp.ph}</span></div>
                    <div className="flex gap-2"><Fish size={13} className="shrink-0 mt-1 text-[#5a3a12]" /><span><strong>Tank:</strong> {sp.tank}</span></div>
                    <div className="flex gap-2"><HeartHandshake size={13} className="shrink-0 mt-1 text-[#5a3a12]" /><span><strong>Temperament:</strong> {sp.temperament}</span></div>
                    <div className="ledger-entry pb-1"><strong>Diet:</strong> {sp.diet}</div>
                    <div className="ledger-entry pb-1"><strong>Adult size:</strong> {sp.size}</div>
                  </dl>
                  {sp.diagnostic && <p className="font-serif text-[12px] text-[#3d2a18] leading-snug mt-2"><strong>Identification:</strong> {sp.diagnostic}</p>}
                  <p className="font-serif text-[12px] text-[#3d2a18] leading-snug mt-2">✦ {sp.note}</p>
                  {photo && (
                    <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="block font-serif text-[10px] text-[#5a3a12] underline mt-2">
                      Photo: {photo.artist} · {photo.license}, via Wikimedia Commons
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
