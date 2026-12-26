import React, { useMemo } from "react";
import { ButterflySvg, BirdSvg } from "./ScientificIllustrations.jsx";

function seeded(i, salt) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function AmbientLayer({ reducedMotion, professorMode }) {
  const motes = useMemo(() =>
    Array.from({ length: professorMode ? 14 : 34 }, (_, i) => ({
      id: i,
      left: `${seeded(i, 1) * 100}%`,
      top: `${90 + seeded(i, 2) * 20}%`,
      size: 1.5 + seeded(i, 3) * 3.2,
      dur: `${16 + seeded(i, 4) * 20}s`,
      delay: `${-seeded(i, 5) * 28}s`,
      dx: `${-45 + seeded(i, 6) * 90}px`,
      op: 0.25 + seeded(i, 7) * 0.45
    })), [professorMode]);

  return (
    <>
      <div className="cyber-grid" aria-hidden="true" />
      {reducedMotion || professorMode ? null : (
        <>
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="dust-layer" aria-hidden="true">
        {motes.map((m) => (
          <span
            key={m.id}
            className="dust-mote"
            style={{
              left: m.left,
              top: m.top,
              width: m.size,
              height: m.size,
              animationDuration: m.dur,
              animationDelay: m.delay,
              "--dx": m.dx,
              "--max-op": m.op
            }}
          />
        ))}
      </div>
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="butterfly"
        style={{ top: "26%", left: "6%", width: 48, height: 35, "--dur": "26s", animationDelay: "-6s" }}
        aria-hidden="true"
      >
        <ButterflySvg />
      </div>
      <div
        className="butterfly"
        style={{ top: "64%", left: "82%", width: 36, height: 26, "--dur": "31s", animationDelay: "-18s" }}
        aria-hidden="true"
      >
        <ButterflySvg />
      </div>
      <div
        className="bird-flight"
        style={{ top: "14%", left: 0, width: 86, height: 32, "--dur": "42s", animationDelay: "-12s" }}
        aria-hidden="true"
      >
        <BirdSvg />
      </div>
      </div>
        </>
      )}
    </>
  );
}
