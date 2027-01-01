import React from "react";
import { Waves, Droplets, Plus } from "lucide-react";

const BUBBLES = [
  { left: "6%", size: 6, dur: "9s", delay: "0s" },
  { left: "17%", size: 4, dur: "12s", delay: "-4s" },
  { left: "31%", size: 8, dur: "11s", delay: "-2s" },
  { left: "48%", size: 5, dur: "13s", delay: "-7s" },
  { left: "62%", size: 7, dur: "10s", delay: "-3s" },
  { left: "76%", size: 4, dur: "14s", delay: "-9s" },
  { left: "89%", size: 6, dur: "11s", delay: "-5s" }
];

const SLOTS = [1, 2, 3, 4, 5, 6];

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
              <span className="holo-dot" /> Digital Aquarium · College Collection
            </span>
          </div>
          <p className="kicker !text-[#9de3d4] flex items-center justify-center gap-2"><Waves size={16} /> The Water Galleries</p>
          <h2 className="section-title engraved-text mt-2"><span className="text-[#e3f5ec]">Museum Aquarium</span></h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#8ad4c6]">
            <span className="h-px w-20 bg-[#4f8f86]" /><span>❦</span><span className="h-px w-20 bg-[#4f8f86]" />
          </div>
          <p className="font-serif italic text-[#d6efe8] max-w-2xl mx-auto mt-4 text-lg">
            A reserved gallery for the college's small aquarium. Species names, photographs and notes will be added here.
          </p>
        </div>

        <div className="brass-frame p-5 sm:p-8" style={{ background: "linear-gradient(180deg, rgba(15,58,62,.85), rgba(9,26,31,.95))", borderColor: "#4fb3a1" }}>
          <div className="text-center border-b border-[#4f8f86]/50 pb-5 mb-6">
            <h3 className="display text-2xl sm:text-3xl text-[#e6f7f0] flex items-center justify-center gap-2">
              <Droplets size={22} /> College Aquarium · Small Collection
            </h3>
            <p className="font-serif italic text-[15px] text-[#b9e2d8] mt-2 max-w-2xl mx-auto">
              Space prepared for the aquarium's own species list — no specimen entries have been pre-filled.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SLOTS.map((n) => (
              <div key={n} className="parchment brass-frame p-5 flex flex-col items-center justify-center text-center min-h-[210px]"
                   style={{ borderStyle: "dashed", borderColor: "#8a672f" }}>
                <span className="nameplate w-9 h-9 flex items-center justify-center text-[12px] font-bold mb-3">{String(n).padStart(2, "0")}</span>
                <Plus size={20} className="text-[#8a672f] mb-2" />
                <p className="font-fell text-[11px] tracking-[0.16em] text-[#5a3a12] uppercase">Aquarium Species · Slot {String(n).padStart(2, "0")}</p>
                <p className="font-serif italic text-[13px] text-[#5a3a12] mt-1">Species name, photograph &amp; note to be added</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
