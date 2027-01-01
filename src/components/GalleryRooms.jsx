import React from "react";
import { Bone, Search } from "lucide-react";
import HallArtwork from "./HallArtwork.jsx";
import { HALL_ART } from "../data/hallArt.js";

export function GalleryRooms({ onJumpToCollection }) {
  return (
    <section id="galleries" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" />Digital Exhibition · Galleries</span>
          </div>
          <p className="kicker">Exhibition Galleries</p>
          <h2 className="section-title engraved-text mt-2">Explore the Galleries</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            A nineteenth-century cabinet of natural history reimagined for the student of zoology: browse the specimen collection, open the endoskeleton cabinets, and move through the aquarium and deep-time clock.
          </p>
          <HallArtwork art={HALL_ART["grand-hall"]} height="h-48 sm:h-72" className="mt-7 max-w-4xl mx-auto" />
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button type="button" onClick={() => document.getElementById("endoskeleton")?.scrollIntoView({ behavior: "smooth" })} className="brass-btn">
              <Bone size={15} /> Endoskeleton Cabinets
            </button>
            <button type="button" onClick={onJumpToCollection} className="brass-btn">
              <Search size={15} /> Browse full collection
            </button>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
