import React, { useEffect, useState } from "react";
import { Clock, Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import { GEOLOGICAL_CLOCK } from "../data/geologicalClock.js";

const CX = 210, CY = 210, R_OUT = 178, R_IN = 112;

function polar(r, deg) {
  const rad = (deg - 90) * Math.PI / 180;
  return [CX + r * Math.cos(rad), CY + r * Math.sin(rad)];
}

function wedge(start, end) {
  const [x1, y1] = polar(R_OUT, start);
  const [x2, y2] = polar(R_OUT, end);
  const [x3, y3] = polar(R_IN, end);
  const [x4, y4] = polar(R_IN, start);
  return `M ${x1} ${y1} A ${R_OUT} ${R_OUT} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${R_IN} ${R_IN} 0 0 0 ${x4} ${y4} Z`;
}

export default function GeologicalClock({ reducedMotion }) {
  const [index, setIndex] = useState(11); // Cenozoic at 12 o'clock / XII
  const [running, setRunning] = useState(false);
  const era = GEOLOGICAL_CLOCK[index];
  const angle = index * (360 / GEOLOGICAL_CLOCK.length);

  useEffect(() => {
    if (!running || reducedMotion) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % GEOLOGICAL_CLOCK.length), 3800);
    return () => clearInterval(id);
  }, [running, reducedMotion]);

  const step = (d) => setIndex((i) => (i + d + GEOLOGICAL_CLOCK.length) % GEOLOGICAL_CLOCK.length);

  return (
    <section id="geo-clock" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Deep Time · Animated Clock</span>
          </div>
          <p className="kicker flex items-center justify-center gap-2"><Clock size={16} /> The Geological Time Clock</p>
          <h2 className="section-title engraved-text mt-2">Deep Time in Twelve Hours</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#f5ebce] max-w-2xl mx-auto mt-4 text-lg">
            Four and a half billion years of Earth history arranged as a brass clock face. Turn the hand or let it sweep through the eras to read the unfolding of animal life.
          </p>
        </div>

        <div className="brass-frame wood-oak p-4 sm:p-7 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-7 items-center">
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 420 420" className="w-full max-w-[430px] h-auto" role="img"
                 aria-label={`Geological clock showing ${era.name}, ${era.range}`}>
              <circle cx={CX} cy={CY} r="196" fill="#1b0e08" stroke="url(#clockGold)" strokeWidth="3" />
              <circle cx={CX} cy={CY} r="186" fill="none" stroke="#c9a35b" strokeWidth="1" opacity=".6" />
              <defs>
                <linearGradient id="clockGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f5dfa6" /><stop offset="50%" stopColor="#b8863b" /><stop offset="100%" stopColor="#f3d88a" />
                </linearGradient>
                <radialGradient id="clockFace">
                  <stop offset="0%" stopColor="#4a2a17" /><stop offset="100%" stopColor="#24120a" />
                </radialGradient>
              </defs>
              <circle cx={CX} cy={CY} r={R_OUT + 2} fill="url(#clockFace)" />
              {GEOLOGICAL_CLOCK.map((e, i) => {
                const start = i * 30, end = (i + 1) * 30;
                const active = i === index;
                const [lx, ly] = polar(145, (start + end) / 2);
                const [nx, ny] = polar(199, (start + end) / 2);
                return (
                  <g key={e.name} onClick={() => setIndex(i)} style={{ cursor: "pointer" }}>
                    <path d={wedge(start, end)} fill={e.color}
                          opacity={active ? 0.98 : 0.62}
                          stroke={active ? "#fff0bd" : "#c9a35b"}
                          strokeWidth={active ? 2.4 : 0.9}
                          className="transition-opacity duration-300" />
                    <text x={nx} y={ny + 4} textAnchor="middle"
                          fill={active ? "#fff3cf" : "#d8b96a"}
                          fontSize="12" fontFamily="Georgia, serif" fontWeight="700">
                      {e.clock}
                    </text>
                    <text x={lx} y={ly + 4} textAnchor="middle"
                          fill="#fff6dc" fontSize="10" fontFamily="Georgia, serif" fontWeight="700"
                          style={{ pointerEvents: "none" }}>
                      {e.name.split(" ")[0].toUpperCase()}
                    </text>
                  </g>
                );
              })}
              <circle cx={CX} cy={CY} r="104" fill="#221109" stroke="url(#clockGold)" strokeWidth="2.5" />
              <circle cx={CX} cy={CY} r="98" fill="none" stroke="#c9a35b" strokeWidth="0.8" opacity=".5" />
              {/* Rotating brass clock hand */}
              <g className="clock-hand" style={{ "--angle": `${angle}deg` }}>
                <line x1={CX} y1={CY + 14} x2={CX} y2={CY - 166} stroke="#fff0bd" strokeWidth="3.2" strokeLinecap="round" />
                <polygon points={`${CX - 7},${CY - 150} ${CX},${CY - 176} ${CX + 7},${CY - 150}`} fill="url(#clockGold)" />
                <circle cx={CX} cy={CY} r="9" fill="url(#clockGold)" stroke="#2a140d" strokeWidth="2" />
              </g>
              <text x={CX} y={CY - 48} textAnchor="middle" fill="#f3dfae" fontSize="11"
                    fontFamily="Georgia, serif" letterSpacing="2">ERA {era.clock}</text>
              <text x={CX} y={CY - 22} textAnchor="middle" fill="#fff6dc" fontSize="16" fontWeight="700"
                    fontFamily="Georgia, serif">{era.name}</text>
              <text x={CX} y={CY + 46} textAnchor="middle" fill="#e8c67a" fontSize="13"
                    fontFamily="Georgia, serif">{era.range}</text>
            </svg>

            <div className="flex items-center gap-2 mt-4 flex-wrap justify-center">
              <button type="button" onClick={() => step(-1)} className="brass-btn !py-1.5 !px-3 !text-[11px]" aria-label="Previous era"><ChevronLeft size={14} /></button>
              <button type="button" onClick={() => setRunning(!running)} className="brass-btn !py-1.5 !px-3 !text-[11px]">
                {running ? <Pause size={14} /> : <Play size={14} />} {running ? "Pause Clock" : "Run Clock"}
              </button>
              <button type="button" onClick={() => step(1)} className="brass-btn !py-1.5 !px-3 !text-[11px]" aria-label="Next era"><ChevronRight size={14} /></button>
            </div>
          </div>

          <div className="parchment brass-frame p-5 sm:p-7">
            <p className="kicker !text-[#8a672f]">Era {era.clock} · {era.range}</p>
            <h3 className="display text-3xl text-[#7a2418] mt-1">{era.name}</h3>
            <div className="border-t border-[#b79b74] mt-4 pt-4 space-y-3 font-serif text-[16px] text-[#2c1e13] leading-relaxed">
              <p><strong>Characteristic life:</strong> {era.life}</p>
              <p><strong>Key events:</strong> {era.events}</p>
            </div>
            <div className="border-t border-[#b79b74] mt-4 pt-3">
              <p className="font-fell text-[10px] tracking-[0.16em] text-[#5a3a12] uppercase mb-2">Select an era</p>
              <div className="flex flex-wrap gap-1.5">
                {GEOLOGICAL_CLOCK.map((e, i) => (
                  <button key={e.name} type="button" onClick={() => setIndex(i)}
                          className={`px-2 py-1 font-fell text-[10px] tracking-[0.08em] transition ${
                            i === index ? "nameplate" : "engraved-text hover:bg-[#5b3821]"
                          }`} style={{ border: "1px solid rgba(201,163,91,.45)" }}>
                    {e.clock}. {e.name}
                  </button>
                ))}
              </div>
            </div>
            <p className="font-serif italic text-[12px] text-[#5a3a12] mt-4">
              Sectors are evenly spaced like clock hours for legibility; their widths are not proportional to duration. Ages follow the International Chronostratigraphic Chart.
            </p>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
