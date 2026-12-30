import React from "react";
import { COLLECTION_INDEX_FRONT } from "../data/collectionIndex.js";

export default function CollectionIndexGallery() {
  const item = COLLECTION_INDEX_FRONT;
  return (
    <figure className="brass-frame overflow-hidden bg-[#180b06] mt-7" aria-label="Specimen index front display">
      <div className="scan-overlay" aria-hidden="true" />
      <img
        src={item.src}
        alt={`${item.title} — ${item.caption}`}
        loading="lazy"
        decoding="async"
        className="w-full h-auto block"
      />
      <figcaption className="px-3 py-2 bg-[#2a140d] border-t border-[#8a672f]/60 font-serif text-[12px] leading-snug text-[#f5ebce] flex flex-wrap items-baseline gap-x-2">
        <span className="italic text-[#f1dfb9]">{item.caption}</span>
        <span className="text-[#c9a35b]/90">· Project-supplied AI-generated visualization of the R.L.S. Institute museum</span>
      </figcaption>
    </figure>
  );
}
