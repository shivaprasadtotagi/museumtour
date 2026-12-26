import React, { useEffect, useState } from "react";
import { CompassRose } from "./ScientificIllustrations.jsx";

export default function BrassCompassLoader({ reducedMotion, onDone }) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), reducedMotion ? 150 : 1650);
    return () => clearTimeout(t);
  }, [reducedMotion]);
  useEffect(() => {
    if (gone) onDone?.();
  }, [gone, onDone]);

  if (gone) return null;
  return (
    <div
      className="fixed inset-0 z-[100] wood-dark flex flex-col items-center justify-center gap-5 no-print"
      onClick={() => setGone(true)}
      role="status"
      aria-label="Loading the museum"
    >
      <CompassRose className="w-28 h-28" />
      <p className="kicker text-center">R.L.S. Institute, Belagavi · Department of Zoology</p>
      <p className="display text-2xl tracking-[0.22em] engraved-text text-center">The Zoological Museum</p>
      <p className="font-serif italic text-brass-light/70 text-sm">Unlocking the cabinets…</p>
    </div>
  );
}
