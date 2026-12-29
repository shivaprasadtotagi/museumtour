import React from "react";

/** A luminous golden butterfly with gently flapping wings. */
export function GoldenButterfly({ size = 72, className = "", style = {}, glow = true, id = "bf" }) {
  const grad = `${id}-wing`;
  const glowId = `${id}-glow`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={grad} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff7df" />
          <stop offset="0.4" stopColor="#f0d08b" />
          <stop offset="1" stopColor="#b8863d" />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop stopColor="#f9e3a6" stopOpacity="0.75" />
          <stop offset="1" stopColor="#f9e3a6" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>
      {glow && <circle cx="32" cy="32" r="26" fill={`url(#${glowId})`} className="animate-pulse-glow" />}
      <g filter={`url(#${id}-blur)`} opacity="0.6">
        <path d="M32 31C23 14 10 13 10 25c0 10 12 13 22 6Z" fill={`url(#${grad})`} className="wing-left" />
        <path d="M32 31c9-17 22-18 22-6 0 10-12 13-22 6Z" fill={`url(#${grad})`} className="wing-right" />
      </g>
      <g className="wing-left" style={{ transformOrigin: "32px 32px" }}>
        <path d="M31 30C22 13 8 13 9 25c1 11 13 13 22 6Z" fill={`url(#${grad})`} stroke="#fff3d2" strokeWidth="0.6" />
        <path d="M31 33C22 35 13 42 16 50c3 7 13 4 15-14Z" fill={`url(#${grad})`} stroke="#fff3d2" strokeWidth="0.6" />
        <path d="M27 25c-5-4-9-4-12-1M26 30c-5 0-9 2-11 5M26 41c-4 2-6 5-6 8" stroke="#8c6226" strokeWidth="0.7" opacity="0.65" />
        <circle cx="17" cy="24" r="1.5" fill="#fff9e7" opacity="0.85" />
        <circle cx="21" cy="46" r="1.2" fill="#fff9e7" opacity="0.75" />
      </g>
      <g className="wing-right" style={{ transformOrigin: "32px 32px" }}>
        <path d="M33 30c9-17 23-17 22-5-1 11-13 13-22 6Z" fill={`url(#${grad})`} stroke="#fff3d2" strokeWidth="0.6" />
        <path d="M33 33c9 2 18 9 15 17-3 7-13 4-15-14Z" fill={`url(#${grad})`} stroke="#fff3d2" strokeWidth="0.6" />
        <path d="M37 25c5-4 9-4 12-1M38 30c5 0 9 2 11 5M38 41c4 2 6 5 6 8" stroke="#8c6226" strokeWidth="0.7" opacity="0.65" />
        <circle cx="47" cy="24" r="1.5" fill="#fff9e7" opacity="0.85" />
        <circle cx="43" cy="46" r="1.2" fill="#fff9e7" opacity="0.75" />
      </g>
      <path d="M32 22v24" stroke="#5f431d" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="32" cy="21" r="2.2" fill="#fff4d1" />
      <path d="M31 20c-2-4-5-6-8-7M33 20c2-4 5-6 8-7" stroke="#e7c988" strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="23" cy="13" r="0.9" fill="#fff7df" />
      <circle cx="41" cy="13" r="0.9" fill="#fff7df" />
    </svg>
  );
}

/** Small glowing firefly / bokeh particle */
export function FireflySprite({ size = 16, color = "#f9e3a6" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="ffg">
          <stop stopColor="#fff9e7" />
          <stop offset="0.35" stopColor={color} stopOpacity="0.9" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill="url(#ffg)" />
      <circle cx="12" cy="12" r="1.6" fill="#fffdf3" />
    </svg>
  );
}

/** Layered midnight forest silhouettes with fern foreground. */
export function ForestSilhouette({ layer = "back", className = "" }) {
  const back = "M0 100V54l28-20 22 18 34-34 30 32 36-40 30 38 40-30 34 30 36-42 32 40 34-24 30 26 38-36 32 34 42-28 36 30 46-38 40 36 36-22 32 20V100Z";
  const mid = "M0 100V68l34-30 20 22 30-38 26 32 40-46 28 42 38-36 26 34 44-48 28 44 40-32 30 38 44-44 28 40 38-28 34 36 40-40 30 34 38-24V100Z";
  const front = "M0 100V78l52-26 26 20 40-38 34 36 46-44 30 40 48-32 34 38 48-46 34 42 46-30 36 36 52-40 34 38 44-24V100Z";
  const path = layer === "back" ? back : layer === "mid" ? mid : front;
  const fill = layer === "back" ? "#0a2330" : layer === "mid" ? "#072321" : "#041813";
  return (
    <svg viewBox="0 0 900 100" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={path} fill={fill} />
    </svg>
  );
}

/** Decorative fern frond for corners and pressed-flower collages. */
export function FernFrond({ className = "", style = {}, color = "#c7a76b", opacity = 0.5 }) {
  const leaves = Array.from({ length: 11 }, (_, i) => {
    const y = 18 + i * 16;
    const len = 20 + Math.sin((i / 10) * Math.PI) * 26;
    return (
      <g key={i}>
        <path d={`M40 ${y} Q ${40 - len * 0.55} ${y - 10} ${40 - len} ${y - 16} Q ${40 - len * 0.4} ${y + 2} 40 ${y + 4}Z`} fill={color} opacity={opacity} />
        <path d={`M40 ${y + 6} Q ${40 + len * 0.55} ${y - 4} ${40 + len} ${y - 10} Q ${40 + len * 0.4} ${y + 8} 40 ${y + 10}Z`} fill={color} opacity={opacity * 0.85} />
      </g>
    );
  });
  return (
    <svg viewBox="0 0 80 210" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M40 205 Q 42 100 40 6" stroke={color} strokeWidth="1.3" opacity={opacity + 0.2} />
      {leaves}
    </svg>
  );
}

/** Delicate pressed botanical flower for field journal pages. */
export function PressedFlower({ className = "", style = {}, color = "#b89b63" }) {
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} fill="none" aria-hidden="true">
      <path d="M50 112 Q48 82 50 54" stroke="#7a6a49" strokeWidth="1.2" opacity="0.75" />
      <path d="M50 88 Q30 82 24 70 Q40 68 50 82Z" fill={color} opacity="0.38" stroke={color} strokeWidth="0.6" />
      <path d="M50 78 Q70 74 77 62 Q60 61 50 72Z" fill={color} opacity="0.32" stroke={color} strokeWidth="0.6" />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="36"
          rx="8"
          ry="20"
          fill={color}
          fillOpacity="0.32"
          stroke={color}
          strokeWidth="0.7"
          transform={`rotate(${deg} 50 54)`}
        />
      ))}
      <circle cx="50" cy="54" r="6" fill="#e7c988" fillOpacity="0.7" stroke="#8e6f38" strokeWidth="0.8" />
      <circle cx="50" cy="54" r="2" fill="#7a5c2c" />
    </svg>
  );
}

/** Botanical leaf silhouette falling through the air. */
export function FallingLeaf({ className = "", style = {}, color = "#88a878" }) {
  return (
    <svg viewBox="0 0 40 60" className={className} style={style} aria-hidden="true">
      <path d="M20 56 C 4 42, 2 18, 20 4 C 38 18, 36 42, 20 56Z" fill={color} fillOpacity="0.55" stroke="#e7c988" strokeWidth="0.5" />
      <path d="M20 56 L20 6 M20 40 L9 28 M20 32 L31 22 M20 22 L12 14" stroke="#e7c988" strokeWidth="0.6" opacity="0.65" />
    </svg>
  );
}

/* ------------------------------------------------------------------
 * Creature illustrations for "The Zoologist's Universe"
 * Each is line-art / luminous, drawer-style, animated with CSS.
 * ------------------------------------------------------------------ */

export function CreatureArt({ type, size = 118 }) {
  const common = { width: size, height: size, viewBox: "0 0 120 120", fill: "none", "aria-hidden": true };
  const gold = "#e7c988";
  const pale = "#f9ebcb";
  const ivory = "#f7f1e3";

  switch (type) {
    case "butterfly":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="bfu" x1="10" y1="10" x2="110" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff5d8" /><stop offset="0.55" stopColor="#e7c988" /><stop offset="1" stopColor="#9e8bd8" />
            </linearGradient>
          </defs>
          <g className="wing-left" style={{ transformOrigin: "60px 60px" }}>
            <path d="M58 56C42 20 14 16 14 40c0 21 24 27 44 17Z" fill="url(#bfu)" fillOpacity="0.7" stroke={pale} strokeWidth="1.2" />
            <path d="M58 64C42 66 22 80 26 98c4 16 24 10 32-32Z" fill="url(#bfu)" fillOpacity="0.55" stroke={pale} strokeWidth="1.2" />
            <circle cx="32" cy="36" r="3" fill="#fff8e7" /><circle cx="37" cy="84" r="2.4" fill="#fff8e7" />
          </g>
          <g className="wing-right" style={{ transformOrigin: "60px 60px" }}>
            <path d="M62 56c16-36 44-40 44-16 0 21-24 27-44 17Z" fill="url(#bfu)" fillOpacity="0.7" stroke={pale} strokeWidth="1.2" />
            <path d="M62 64c16 2 36 16 32 34-4 16-24 10-32-32Z" fill="url(#bfu)" fillOpacity="0.55" stroke={pale} strokeWidth="1.2" />
            <circle cx="88" cy="36" r="3" fill="#fff8e7" /><circle cx="83" cy="84" r="2.4" fill="#fff8e7" />
          </g>
          <path d="M60 42v44" stroke="#8c6b36" strokeWidth="3" strokeLinecap="round" />
          <path d="M59 42c-4-11-10-16-17-18M61 42c4-11 10-16 17-18" stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "owl":
      return (
        <svg {...common}>
          <path d="M28 42 C28 18 44 12 60 12s32 6 32 30c0 42-14 66-32 66S28 84 28 42Z" fill="#0e3b36" fillOpacity="0.55" stroke={gold} strokeWidth="1.5" />
          <path d="M28 40 L20 20 L40 32 M92 40 L100 20 L80 32" fill="#0e3b36" stroke={gold} strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="45" cy="48" r="13" fill="#f9ebcb" fillOpacity="0.9" />
          <circle cx="75" cy="48" r="13" fill="#f9ebcb" fillOpacity="0.9" />
          <circle cx="45" cy="48" r="6" fill="#07211f" /><circle cx="75" cy="48" r="6" fill="#07211f" />
          <circle cx="47" cy="46" r="2" fill="#fff" /><circle cx="77" cy="46" r="2" fill="#fff" />
          <path d="M60 56 l-5 9 h10Z" fill={gold} />
          <path d="M42 76 q18 14 36 0 M44 82 q16 12 32 0 M46 88 q14 10 28 0" stroke={gold} strokeWidth="1" opacity="0.75" />
          <path d="M38 104 v8 M44 104 v8 M76 104 v8 M82 104 v8" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M28 58 q-10 8 -4 22 M92 58 q10 8 4 22" stroke={gold} strokeWidth="1" opacity="0.6" />
        </svg>
      );
    case "firefly":
      return (
        <svg {...common}>
          <defs>
            <radialGradient id="fireflyGlow"><stop stopColor="#fffbe8" /><stop offset="0.35" stopColor="#f5d988" stopOpacity="0.85" /><stop offset="1" stopColor="#f5d988" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx="60" cy="62" r="46" fill="url(#fireflyGlow)" className="animate-pulse-glow" />
          <ellipse cx="60" cy="40" rx="22" ry="14" fill="#cfe6dc" fillOpacity="0.28" stroke={pale} strokeWidth="1" className="wing-left" style={{ transformOrigin: "60px 44px" }} />
          <ellipse cx="60" cy="40" rx="22" ry="14" fill="#cfe6dc" fillOpacity="0.28" stroke={pale} strokeWidth="1" className="wing-right" style={{ transformOrigin: "60px 44px" }} />
          <ellipse cx="60" cy="66" rx="15" ry="9" fill="#cfe6dc" fillOpacity="0.2" stroke={pale} strokeWidth="0.8" className="wing-left" style={{ transformOrigin: "60px 62px" }} />
          <ellipse cx="60" cy="66" rx="15" ry="9" fill="#cfe6dc" fillOpacity="0.2" stroke={pale} strokeWidth="0.8" className="wing-right" style={{ transformOrigin: "60px 62px" }} />
          <ellipse cx="60" cy="58" rx="6" ry="16" fill="#123b34" stroke={gold} strokeWidth="1.2" />
          <circle cx="60" cy="44" r="4.5" fill="#1b4e42" stroke={gold} strokeWidth="1" />
          <ellipse cx="60" cy="76" rx="8" ry="9" fill="#fff3c4" className="animate-pulse-glow" />
          <path d="M57 38 q-6-12-12-14 M63 38 q6-12 12-14" stroke={gold} strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case "turtle":
      return (
        <svg {...common}>
          <path d="M22 62c0-24 18-38 40-38 24 0 38 14 36 38-2 16-16 24-38 24S22 78 22 62Z" fill="#0d4538" fillOpacity="0.65" stroke={gold} strokeWidth="1.6" />
          <path d="M40 38 L50 58 L34 66 M50 58 L60 30 L74 56 L60 82 L40 66 M74 56 L96 62" stroke={gold} strokeWidth="1" opacity="0.75" />
          <path d="M22 62 C12 54 4 58 6 68 c2 10 12 12 18 10Z" fill="#14594a" stroke={gold} strokeWidth="1.3" />
          <circle cx="13" cy="65" r="2" fill="#f9ebcb" />
          <path d="M34 84 q-8 16 -2 20 q8 2 12-12 M72 84 q-2 16 6 20 q8-2 6-16 M44 86 q-4 18 0 20 M82 80 q12 8 10 16" stroke={gold} strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M96 62 q10-4 12 6" stroke={gold} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M28 44 q14-22 34-24" stroke={pale} strokeWidth="0.8" opacity="0.5" />
        </svg>
      );
    case "jellyfish":
      return (
        <svg {...common}>
          <defs>
            <radialGradient id="jellyGlow"><stop stopColor="#bfe9ff" stopOpacity="0.6" /><stop offset="1" stopColor="#8ec9dd" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx="60" cy="52" r="50" fill="url(#jellyGlow)" className="animate-pulse-glow" />
          <path d="M22 58 C22 28 40 16 60 16s38 12 38 42c-10 8-26 10-38 10S32 66 22 58Z" fill="#73c4d6" fillOpacity="0.32" stroke="#c8f0ff" strokeWidth="1.4" />
          <path d="M32 56 q28 12 56 0 M38 40 q22 8 44 0" stroke="#e6fbff" strokeWidth="0.9" opacity="0.65" />
          {[32, 42, 52, 62, 72, 82, 90].map((x, i) => (
            <path
              key={x}
              d={`M${x} 66 q${i % 2 ? 8 : -8} 18 0 32 q${i % 2 ? -7 : 7} 12 2 22`}
              stroke={i % 2 ? "#d4a8e8" : "#aee9f5"}
              strokeWidth="1.1"
              opacity="0.8"
              className="animate-sway"
              style={{ animationDelay: `${i * 0.25}s`, transformOrigin: `${x}px 66px` }}
            />
          ))}
          <circle cx="60" cy="40" r="3" fill="#fff" opacity="0.8" />
        </svg>
      );
    case "bird":
      return (
        <svg {...common}>
          <path d="M22 72 C36 36 62 24 94 34 c-10 6-14 14-12 24 10 4 16 10 18 18-16 4-34 6-48 16-12 8-22 4-30-20Z" fill="#0d5a4c" fillOpacity="0.6" stroke={gold} strokeWidth="1.4" />
          <path d="M36 62 C52 44 72 36 92 40" stroke="#75d7b8" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
          <path d="M48 70 C64 58 82 54 98 62" stroke="#e7c988" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
          <path d="M60 80 C74 72 88 72 100 78" stroke="#b58be0" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
          <circle cx="90" cy="33" r="2" fill="#fff8e7" />
          <path d="M94 34 l12 -4 -10 8" fill={gold} />
          <path d="M22 72 L6 96 l24 -12" fill="#0d5a4c" stroke={gold} strokeWidth="1.1" />
          <path d="M40 92 l-4 14 M52 88 l2 14" stroke={gold} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "whale":
      return (
        <svg {...common}>
          <path d="M14 68 C22 44 52 30 78 38 c14 4 24 14 28 26-10 16-34 24-58 20-16-3-26-8-34-16Z" fill="#0d3c4d" fillOpacity="0.72" stroke={gold} strokeWidth="1.4" />
          <path d="M14 68 C8 56 2 56 2 70 c0 14 8 18 14 16" fill="#0d3c4d" stroke={gold} strokeWidth="1.2" />
          <path d="M58 40 q-6-18 4-24 q10 10 4 26" fill="#0d3c4d" stroke={gold} strokeWidth="1.2" />
          <path d="M28 72 q26 8 64-6" stroke="#a6d8e8" strokeWidth="1" opacity="0.7" />
          <path d="M34 82 q24 8 52-2" stroke="#a6d8e8" strokeWidth="0.8" opacity="0.5" />
          <circle cx="26" cy="64" r="2" fill="#f9ebcb" />
          <path d="M40 30 q4 -10 0 -16 M48 28 q4 -10 0 -16 M56 28 q4 -10 0 -16" stroke="#a6d8e8" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case "dna":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="dnaG" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#e7c988" /><stop offset="1" stopColor="#88d8c0" />
            </linearGradient>
          </defs>
          {Array.from({ length: 9 }, (_, i) => {
            const y = 16 + i * 11;
            const x1 = 60 + Math.sin(i * 0.75) * 24;
            const x2 = 60 - Math.sin(i * 0.75) * 24;
            return (
              <g key={i}>
                <line x1={x1} y1={y} x2={x2} y2={y} stroke="url(#dnaG)" strokeWidth="1.4" opacity="0.8" />
                <circle cx={x1} cy={y} r="2.4" fill="#f9ebcb" />
                <circle cx={x2} cy={y} r="2.4" fill="#88d8c0" />
              </g>
            );
          })}
          <path d="M84 16 C36 32 36 48 60 60 C84 72 84 88 36 104" stroke="#e7c988" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M36 16 C84 32 84 48 60 60 C36 72 36 88 84 104" stroke="#88d8c0" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "microbe":
    default:
      return (
        <svg {...common}>
          <circle cx="60" cy="60" r="38" fill="#12584a" fillOpacity="0.45" stroke={gold} strokeWidth="1.4" strokeDasharray="5 4" />
          <path d="M28 56 C40 36 76 34 90 56 C96 70 76 86 58 84 C40 82 22 72 28 56Z" fill="#4fb59a" fillOpacity="0.28" stroke="#a7e8d5" strokeWidth="1.4" />
          <circle cx="50" cy="58" r="7" fill="#f9ebcb" fillOpacity="0.4" stroke={pale} strokeWidth="0.8" />
          <circle cx="72" cy="62" r="4" fill="#f9ebcb" fillOpacity="0.35" />
          {[38, 46, 56, 66, 76, 84].map((x, i) => (
            <path key={x} d={`M${x} ${i % 2 ? 88 : 32} q${i % 2 ? 6 : -6} 10 0 18`} stroke={gold} strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
          ))}
          <circle cx="22" cy="30" r="3" fill={gold} opacity="0.6" />
          <circle cx="98" cy="88" r="2.4" fill="#a7e8d5" opacity="0.7" />
          <circle cx="96" cy="24" r="1.8" fill={gold} opacity="0.6" />
        </svg>
      );
  }
}

/** Animated vintage microscope illustration */
export function MicroscopeArt({ size = 220, className = "" }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 200 220" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="brass" x1="20" y1="20" x2="180" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff2cf" /><stop offset="0.45" stopColor="#d6b06d" /><stop offset="1" stopColor="#7e5c2e" />
        </linearGradient>
        <radialGradient id="scopeGlow">
          <stop stopColor="#f9e3a6" stopOpacity="0.5" /><stop offset="1" stopColor="#f9e3a6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="110" r="92" fill="url(#scopeGlow)" className="animate-pulse-glow" />
      {/* Base */}
      <path d="M38 196 q0-12 16-14 h96 q16 2 16 14 v6 H38Z" fill="url(#brass)" stroke="#f9ebcb" strokeWidth="1.2" />
      <ellipse cx="100" cy="202" rx="78" ry="6" fill="#040d1a" opacity="0.5" />
      {/* Stage */}
      <path d="M52 144 h92 v9 H52Z" fill="#123f36" stroke="url(#brass)" strokeWidth="1.6" />
      <rect x="86" y="139" width="30" height="5" rx="1" fill="#0c2a24" stroke="#e7c988" strokeWidth="1" />
      <circle cx="101" cy="141" r="2" fill="#a7e8d5" className="animate-pulse-glow" />
      {/* Arm */}
      <path d="M138 184 C162 150 160 96 132 70 L118 82 C138 104 140 146 122 176Z" fill="url(#brass)" stroke="#fff2cf" strokeWidth="1.1" />
      {/* Body tube */}
      <g transform="rotate(24 95 80)">
        <rect x="84" y="34" width="24" height="76" rx="5" fill="url(#brass)" stroke="#fff2cf" strokeWidth="1.2" />
        <rect x="80" y="24" width="32" height="14" rx="4" fill="#0d3d34" stroke="#e7c988" strokeWidth="1.2" />
        <path d="M86 110 h20 l-4 22 h-12Z" fill="url(#brass)" stroke="#fff2cf" strokeWidth="1" />
        <circle cx="96" cy="60" r="4" fill="#0c2b25" stroke="#f9ebcb" strokeWidth="0.8" />
      </g>
      {/* Focus knobs */}
      <circle cx="151" cy="126" r="11" fill="url(#brass)" stroke="#fff2cf" strokeWidth="1" />
      <circle cx="151" cy="126" r="4" fill="#0d3d34" />
      <circle cx="158" cy="106" r="6" fill="url(#brass)" stroke="#fff2cf" strokeWidth="0.8" />
      {/* Mirror */}
      <ellipse cx="100" cy="168" rx="14" ry="6" transform="rotate(-16 100 168)" fill="#bfe6e0" fillOpacity="0.7" stroke="url(#brass)" strokeWidth="1.5" />
      <path d="M100 158 v10" stroke="url(#brass)" strokeWidth="2" />
      {/* Sparkles */}
      <path d="M48 52 v10 M43 57 h10 M160 52 v8 M156 56 h8" stroke="#f9ebcb" strokeWidth="1" opacity="0.8" />
    </svg>
  );
}
