import React, { useRef, useState } from "react";
import { MUSEUM_PLATES } from "../data/plates.js";

export default function Illustration({
  plate = "mollusc",
  className = "",
  magnify = false,
  ink = false,
  caption,
  title
}) {
  const ref = useRef(null);
  const [lens, setLens] = useState(null);
  const svg = MUSEUM_PLATES.get(plate);

  const onMove = (e) => {
    if (!magnify || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) {
      setLens(null);
      return;
    }
    setLens({ x, y, w: r.width, h: r.height });
  };

  return (
    <div
      ref={ref}
      className={`relative select-none ${ink ? "ink-draw" : ""} ${className}`}
      onMouseMove={onMove}
      onMouseLeave={() => setLens(null)}
      title={title || (magnify ? "Move cursor across the plate to examine with the magnifying glass" : undefined)}
    >
      <div className="w-full h-full [&_svg]:w-full [&_svg]:h-full [&_svg]:block" dangerouslySetInnerHTML={{ __html: svg }} />
      {magnify && lens && (
        <div
          className="magnifier-lens"
          style={{ left: lens.x - 65, top: lens.y - 65 }}
          aria-hidden="true"
        >
          <div
            style={{
              transform: `translate(${65 - (lens.x / lens.w) * 260}px, ${65 - (lens.y / lens.h) * 260}px)`
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>
      )}
      {caption && (
        <p className="text-center font-fell text-[11px] tracking-[0.18em] text-[#5a3a12] uppercase mt-1">
          {caption}
        </p>
      )}
    </div>
  );
}
