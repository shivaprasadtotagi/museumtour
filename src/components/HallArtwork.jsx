import React from "react";

export default function HallArtwork({ art, height = "h-44 sm:h-64", className = "", caption = true }) {
  if (!art) return null;
  return (
    <figure className={`brass-frame overflow-hidden bg-[#180b06] ${className}`}>
      <img
        src={art.src}
        alt={art.caption}
        loading="lazy"
        decoding="async"
        className={`w-full ${height} object-cover block`}
        style={{ filter: "sepia(0.26) saturate(0.85) brightness(0.9)" }}
      />
      {caption && (
        <figcaption className="px-3 py-2 bg-[#2a140d] border-t border-[#8a672f]/60 font-serif text-[12px] leading-snug text-[#e8cf99]/80 flex flex-wrap items-baseline gap-x-2">
          <span className="italic text-[#f1dfb9]">{art.caption}</span>
          <span className="text-[#c9a35b]/90">
            · Photo: {art.artist} ·{" "}
            <a href={art.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#f3b85c]">
              {art.license}, via Wikimedia Commons
            </a>
          </span>
        </figcaption>
      )}
    </figure>
  );
}
