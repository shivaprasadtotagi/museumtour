import React, { useRef, useState } from "react";

export default function PhotoPlate({ src, alt, magnify = false, className = "" }) {
  const ref = useRef(null);
  const [lens, setLens] = useState(null);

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
      className={`relative select-none ${className}`}
      onMouseMove={onMove}
      onMouseLeave={() => setLens(null)}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain block"
        style={{ maxHeight: 300, background: "#e8dcc4" }}
      />
      {magnify && lens && (
        <div
          className="magnifier-lens"
          style={{ left: lens.x - 65, top: lens.y - 65 }}
          aria-hidden="true"
        >
          <img
            src={src}
            alt=""
            style={{
              transform: `translate(${65 - (lens.x / lens.w) * 260}px, ${65 - (lens.y / lens.h) * 260}px)`,
              width: 260,
              height: 260,
              maxHeight: "none",
              objectFit: "contain"
            }}
          />
        </div>
      )}
    </div>
  );
}
