import React from "react";

const bone = "#e6d8bb";
const ink = "#4a3120";
const brass = "#c9a35b";

/* Suspended cetacean skeleton — the centrepiece of the Great Hall */
export function WhaleSkeleton({ className = "" }) {
  const ribs = Array.from({ length: 13 }, (_, i) => {
    const x = 305 + i * 23;
    const top = 128 + (i > 8 ? (i - 8) * 4 : 0);
    const bottom = 212 + Math.sin((i / 12) * Math.PI) * 46 - (i > 8 ? (i - 8) * 6 : 0);
    return (
      <g key={i}>
        <path
          d={`M${x} ${top} C${x - 18} ${top + 34} ${x - 22} ${bottom - 26} ${x - 6} ${bottom}`}
          fill="none"
          stroke={bone}
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.92"
        />
        <path
          d={`M${x + 6} ${top + 2} C${x + 26} ${top + 40} ${x + 28} ${bottom - 18} ${x + 14} ${bottom - 8}`}
          fill="none"
          stroke="#b9a684"
          strokeWidth="1.4"
          opacity="0.55"
        />
      </g>
    );
  });
  const spine = Array.from({ length: 26 }, (_, i) => {
    const x = 250 + i * 20;
    const y = 128 + (i > 16 ? (i - 16) * 3.2 : 0) + (i < 4 ? (4 - i) * 2 : 0);
    return <ellipse key={i} cx={x} cy={y} rx="7" ry="5.5" fill={bone} opacity="0.9" />;
  });
  return (
    <svg viewBox="0 0 900 340" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Suspended whale skeleton">
      <defs>
        <linearGradient id="boneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff5dc" />
          <stop offset="100%" stopColor="#b69f76" />
        </linearGradient>
      </defs>
      {/* Suspension chains */}
      <g stroke={brass} strokeWidth="1.6" strokeDasharray="5 4" opacity="0.7">
        <line x1="285" y1="0" x2="285" y2="120" />
        <line x1="500" y1="0" x2="500" y2="128" />
        <line x1="710" y1="0" x2="710" y2="146" />
      </g>
      <g className="suspended-whale">
        {/* Skull & rostrum */}
        <path d="M52 132 C74 114 130 106 196 112 L256 124 L256 136 L196 142 C140 148 86 146 52 132 Z" fill="url(#boneGrad)" stroke="#8b7350" strokeWidth="1.3" />
        <path d="M62 140 C96 150 154 158 228 150 L252 146" fill="none" stroke={bone} strokeWidth="4" strokeLinecap="round" />
        <path d="M92 118 L92 142 M120 112 L120 148 M150 110 L150 146 M180 110 L180 144" stroke="#8b7350" strokeWidth="0.9" opacity="0.6" />
        <ellipse cx="112" cy="124" rx="18" ry="9" fill="#3a2719" opacity="0.65" />
        {/* Eye orbit */}
        <circle cx="202" cy="130" r="7" fill="#2a180f" stroke={bone} strokeWidth="2" />
        {/* Spine & ribs */}
        <path d="M250 128 C400 128 600 130 770 160" fill="none" stroke="#c7b28c" strokeWidth="3" />
        {spine}
        {ribs}
        {/* Sternum */}
        <path d="M312 224 Q420 264 520 220" fill="none" stroke={bone} strokeWidth="3.5" opacity="0.8" />
        {/* Pectoral flipper */}
        <path d="M312 190 L268 232 L216 246 M268 232 L236 264 M268 232 L258 272" fill="none" stroke={bone} strokeWidth="4" strokeLinecap="round" />
        <g fill="#d8c7a4">
          <ellipse cx="248" cy="244" rx="7" ry="4" transform="rotate(-25 248 244)" />
          <ellipse cx="230" cy="251" rx="6" ry="3.5" transform="rotate(-25 230 251)" />
        </g>
        {/* Tail vertebrae + flukes */}
        <path d="M770 160 L840 172 M770 160 L838 146" fill="none" stroke={bone} strokeWidth="4" strokeLinecap="round" />
        <path d="M838 146 Q878 112 892 128 Q876 154 848 160 Q880 172 892 200 Q872 212 838 172 Z" fill="url(#boneGrad)" stroke="#8b7350" strokeWidth="1.2" />
        {/* Subtle shadow */}
        <ellipse cx="480" cy="310" rx="340" ry="12" fill="#000" opacity="0.22" />
      </g>
    </svg>
  );
}

export function Ammonite({ className = "" }) {
  return (
    <svg viewBox="0 0 240 240" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Engraving of a fossil ammonite">
      <g fill="none" stroke={ink} strokeLinecap="round" strokeLinejoin="round">
        <path d="M128 120 C128 96 152 84 170 98 C190 114 184 148 156 164 C122 182 76 166 62 130 C46 90 70 48 116 40 C166 32 208 68 212 118 C216 172 176 214 124 218" strokeWidth="2" />
        <path d="M128 120 C128 108 142 100 152 108 C164 118 160 136 144 142 C124 150 98 140 92 120 C86 96 104 72 130 68 C160 64 186 88 190 118 C194 152 168 184 134 190 C96 196 66 168 62 132" strokeWidth="1.4" />
        <path d="M98 118 L62 104 M108 102 L80 76 M126 92 L120 56 M148 92 L158 58 M168 106 L196 86 M176 128 L212 124 M166 150 L200 164 M146 166 L166 198 M122 174 L122 212 M98 162 L70 186 M88 140 L48 146" strokeWidth="1.1" />
        <path d="M128 120 C136 114 144 118 146 126 C148 134 140 140 132 138 C124 136 122 128 128 120 Z" fill="#d8c39b" strokeWidth="1.2" />
        <g stroke="#8a6c45" strokeWidth="0.6" opacity="0.7">
          <path d="M112 108 q8 6 16 2 M96 126 q12 8 24 4 M140 148 q14 -2 20 -10 M74 148 q14 4 22 -2 M116 70 q12 8 22 4 M170 92 q10 8 12 18 M100 178 q16 6 26 0" />
        </g>
      </g>
    </svg>
  );
}

export function Trilobite({ className = "" }) {
  const seg = Array.from({ length: 9 }, (_, i) => {
    const y = 88 + i * 13;
    const w = 62 - Math.abs(i - 4) * 3;
    return (
      <g key={i} stroke={ink} fill="none" strokeWidth="1.2">
        <path d={`M${120 - w} ${y} Q120 ${y + 9} ${120 + w} ${y}`} />
        <path d={`M${120 - 22} ${y - 2} L${120 - w + 4} ${y + 8} M${120 + 22} ${y - 2} L${120 + w - 4} ${y + 8}`} strokeWidth="0.7" />
      </g>
    );
  });
  return (
    <svg viewBox="0 0 240 260" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Engraving of a trilobite fossil">
      <g stroke={ink} fill="none" strokeLinecap="round">
        <path d="M62 86 C62 44 90 26 120 26 C150 26 178 44 178 86 Q120 100 62 86 Z" fill="#e2d0aa" strokeWidth="1.6" />
        <path d="M84 84 C84 56 98 44 120 44 C142 44 156 56 156 84" strokeWidth="1.1" />
        <ellipse cx="88" cy="60" rx="8" ry="5" fill="#4a3120" /><ellipse cx="152" cy="60" rx="8" ry="5" fill="#4a3120" />
        {seg}
        <path d="M74 206 Q120 238 166 206 Q152 190 120 190 Q88 190 74 206 Z" fill="#e2d0aa" strokeWidth="1.4" />
        <path d="M98 46 L98 198 M142 46 L142 198" strokeWidth="1.2" opacity="0.65" />
      </g>
    </svg>
  );
}

export function DarwinFinches({ className = "" }) {
  const birds = [
    { x: 46, beak: "M62 88 L92 92 L62 96", label: "Ground finch", sub: "Crushing seeds" },
    { x: 116, beak: "M132 88 L162 86 L132 96", label: "Tree finch", sub: "Insects & grubs" },
    { x: 186, beak: "M202 88 L224 102 L202 96", label: "Cactus finch", sub: "Nectar & pulp" },
    { x: 256, beak: "M272 88 L302 90 L272 96", label: "Woodpecker finch", sub: "Tool-assisted" }
  ];
  return (
    <svg viewBox="0 0 360 220" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Darwin's Galápagos finches showing beak diversity">
      <path d="M10 170 Q180 158 350 172" stroke={ink} strokeWidth="2.5" fill="none" />
      <path d="M24 168 l-8 16 M326 170 l10 14" stroke={ink} strokeWidth="1.3" fill="none" />
      {birds.map((b, i) => (
        <g key={i} stroke={ink} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${b.x} 88 C${b.x} 70 ${b.x + 14} 60 ${b.x + 30} 64 C${b.x + 42} 68 ${b.x + 44} 82 ${b.x + 36} 96 C${b.x + 26} 110 ${b.x + 8} 106 ${b.x} 88 Z`} fill="#e6d4b0" strokeWidth="1.2" />
          <circle cx={b.x + 28} cy="78" r="2.2" fill={ink} />
          <path d={b.beak} fill="#c4a878" strokeWidth="1.3" />
          <path d={`M${b.x + 8} 98 Q${b.x + 20} 146 ${b.x + 42} 162`} strokeWidth="1" />
          <text x={b.x + 16} y="194" textAnchor="middle" fontFamily="Georgia,serif" fontSize="9" fill="#5c442d">{b.label}</text>
          <text x={b.x + 16} y="207" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="8" fill="#8a672f">{b.sub}</text>
        </g>
      ))}
      <text x="180" y="26" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" letterSpacing="2.5" fill="#6b4b31">GALÁPAGOS FINCHES · GEOSPIZINAE</text>
    </svg>
  );
}

export function BeagleMap({ className = "" }) {
  return (
    <svg viewBox="0 0 560 400" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chart of HMS Beagle's voyage 1831–1836">
      <defs>
        <pattern id="seaHatch" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0" stroke="#9c855c" strokeWidth="0.4" opacity="0.3" />
        </pattern>
      </defs>
      <rect x="6" y="6" width="548" height="388" fill="#efe2c2" stroke="#8a672f" strokeWidth="2" />
      <rect x="14" y="14" width="532" height="372" fill="url(#seaHatch)" stroke="#b59a68" strokeWidth="0.8" />
      {/* Latitude / longitude grid */}
      <g stroke="#9c855c" strokeWidth="0.5" opacity="0.5" strokeDasharray="3 4">
        <line x1="14" y1="100" x2="546" y2="100" /><line x1="14" y1="200" x2="546" y2="200" /><line x1="14" y1="300" x2="546" y2="300" />
        <line x1="130" y1="14" x2="130" y2="386" /><line x1="280" y1="14" x2="280" y2="386" /><line x1="430" y1="14" x2="430" y2="386" />
      </g>
      {/* South America coast (stylised) */}
      <path
        d="M110 18 C120 44 148 60 164 84 C186 106 214 128 216 166 C220 200 198 226 188 254 C180 282 178 316 162 342 C150 362 142 376 134 386 L104 386 C112 350 120 316 128 286 C136 254 148 226 146 194 C144 162 124 140 108 116 C92 92 76 64 80 18 Z"
        fill="#d9c298" stroke="#6c4f2e" strokeWidth="1.6"
      />
      {/* Africa edge */}
      <path d="M492 100 C476 130 470 170 478 210 C484 246 500 274 492 310 L546 310 L546 100 Z" fill="#d9c298" stroke="#6c4f2e" strokeWidth="1.2" />
      {/* Australia edge */}
      <path d="M440 286 C462 276 496 280 520 300 L534 344 L470 366 C446 348 432 318 440 286 Z" fill="#d9c298" stroke="#6c4f2e" strokeWidth="1.2" />
      {/* Galápagos */}
      <g fill="#6c4f2e"><circle cx="196" cy="212" r="2.8" /><circle cx="202" cy="215" r="2" /><circle cx="191" cy="217" r="2" /></g>
      <text x="210" y="220" fontFamily="Georgia,serif" fontStyle="italic" fontSize="10" fill="#5c442d">Galápagos</text>
      {/* Voyage route */}
      <path
        d="M460 84 C410 70 340 62 270 68 C210 72 164 88 150 120 C132 158 148 186 196 212 C230 230 250 250 246 292 C242 336 210 360 166 368 C200 372 280 366 350 340 C420 316 470 298 500 292"
        fill="none" stroke="#8c2f22" strokeWidth="2.2" strokeDasharray="7 5"
      />
      <g fill="#8c2f22">
        <circle cx="460" cy="84" r="4" /><circle cx="196" cy="212" r="4" /><circle cx="166" cy="368" r="4" /><circle cx="500" cy="292" r="4" />
      </g>
      <g fontFamily="Georgia,serif" fontSize="9.5" fill="#4a3120">
        <text x="466" y="78">Plymouth</text><text x="104" y="126">Rio de Janeiro</text><text x="152" y="380">Cape Horn</text><text x="460" y="288">Sydney</text>
      </g>
      {/* Compass rose */}
      <g transform="translate(76,320)" stroke="#8a672f" fill="none" strokeWidth="1">
        <circle r="26" /><circle r="19" strokeDasharray="2 2" />
        <path d="M0 -32 L6 -6 L32 0 L6 6 L0 32 L-6 6 L-32 0 L-6 -6 Z" fill="#d9c298" />
        <text x="0" y="-36" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" fill="#6b4b31">N</text>
      </g>
      <text x="280" y="36" textAnchor="middle" fontFamily="Georgia,serif" fontSize="13" letterSpacing="3" fill="#5c442d">CHART OF THE VOYAGE OF H.M.S. BEAGLE · 1831–1836</text>
    </svg>
  );
}

export function HomologousLimbs({ className = "" }) {
  const limbs = [
    { name: "Human", sub: "Grasping", humerus: "M60 40 L60 90", fore: "M60 90 L44 132 M60 90 L78 132", hand: "M44 132 L30 152 M44 132 L44 158 M44 132 L56 152 M78 132 L70 158 M78 132 L88 154" },
    { name: "Bat", sub: "Flight", humerus: "M160 40 L154 82", fore: "M154 82 L128 118 M154 82 L194 118", hand: "M128 118 L96 108 M128 118 L106 146 M128 118 L132 162 M194 118 L224 108 M194 118 L222 146 M194 118 L190 162" },
    { name: "Whale", sub: "Swimming", humerus: "M270 44 L264 86", fore: "M264 86 L240 118 M264 86 L296 118", hand: "M240 118 L226 134 M240 118 L240 140 M240 118 L254 134 M296 118 L286 140 M296 118 L304 136" },
    { name: "Bird", sub: "Flight", humerus: "M370 40 L364 84", fore: "M364 84 L342 118 M364 84 L392 118", hand: "M342 118 L320 130 M342 118 L336 150 M392 118 L404 148 M392 118 L416 132" }
  ];
  return (
    <svg viewBox="0 0 440 200" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Homologous forelimb bones of human, bat, whale and bird">
      {limbs.map((l, i) => (
        <g key={i} strokeLinecap="round" fill="none">
          <path d={l.humerus} stroke="#8c2f22" strokeWidth="7" />
          <path d={l.fore} stroke="#b5893c" strokeWidth="5" />
          <path d={l.hand} stroke="#4a6b5c" strokeWidth="3.5" />
          <text x={i * 110 + 60} y="184" textAnchor="middle" fontFamily="Georgia,serif" fontSize="11" fill="#4a3120">{l.name}</text>
          <text x={i * 110 + 60} y="197" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="9" fill="#8a672f">{l.sub}</text>
        </g>
      ))}
      <text x="220" y="18" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" letterSpacing="2" fill="#6b4b31">HUMERUS · RADIUS/ULNA · CARPALS · DIGITS</text>
    </svg>
  );
}

export function CompassRose({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Antique brass compass rose">
      <g stroke={brass} fill="none" strokeWidth="1.2">
        <circle cx="60" cy="60" r="54" /><circle cx="60" cy="60" r="46" strokeDasharray="2 3" /><circle cx="60" cy="60" r="30" />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI) / 8;
          return <line key={i} x1={60 + Math.cos(a) * 46} y1={60 + Math.sin(a) * 46} x2={60 + Math.cos(a) * 54} y2={60 + Math.sin(a) * 54} />;
        })}
        <g className="compass-rose" style={{ transformOrigin: "60px 60px" }}>
          <path d="M60 8 L68 52 L112 60 L68 68 L60 112 L52 68 L8 60 L52 52 Z" fill="#c9a35b" fillOpacity="0.28" />
          <path d="M60 8 L68 52 L60 60 Z M112 60 L68 68 L60 60 Z M60 112 L52 68 L60 60 Z M8 60 L52 52 L60 60 Z" fill="#e8cf99" fillOpacity="0.7" />
          <path d="M60 26 L64 56 L94 60 L64 64 L60 94 L56 64 L26 60 L56 56 Z" fill="none" stroke="#f1dfb9" strokeWidth="0.8" />
        </g>
        <circle cx="60" cy="60" r="4" fill={brass} />
      </g>
      <g fontFamily="Georgia,serif" fontSize="9" fill="#f1dfb9" textAnchor="middle">
        <text x="60" y="20">N</text><text x="106" y="63">E</text><text x="60" y="109">S</text><text x="15" y="63">W</text>
      </g>
    </svg>
  );
}

export function ButterflySvg() {
  return (
    <svg viewBox="0 0 60 44" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g className="butterfly-wing">
        <path d="M30 22 C20 4 4 2 4 14 C4 24 16 26 28 24 Z" fill="#b6763f" stroke="#4a2c1a" strokeWidth="1" />
        <path d="M30 24 C18 26 8 32 12 40 C16 46 26 40 30 26 Z" fill="#8c4b2b" stroke="#4a2c1a" strokeWidth="1" />
        <path d="M30 22 C40 4 56 2 56 14 C56 24 44 26 32 24 Z" fill="#c68b4a" stroke="#4a2c1a" strokeWidth="1" />
        <path d="M30 24 C42 26 52 32 48 40 C44 46 34 40 30 26 Z" fill="#9c5733" stroke="#4a2c1a" strokeWidth="1" />
        <circle cx="14" cy="14" r="3" fill="#f1dfb9" opacity="0.55" /><circle cx="46" cy="14" r="3" fill="#f1dfb9" opacity="0.55" />
      </g>
      <ellipse cx="30" cy="24" rx="2" ry="10" fill="#3a2316" />
      <path d="M29 14 Q24 6 22 5 M31 14 Q36 6 38 5" stroke="#3a2316" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function BirdSvg() {
  return (
    <svg viewBox="0 0 80 30" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4 18 Q16 4 26 16 Q36 4 46 16 Q56 8 70 14" fill="none" stroke="#e8cf99" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M70 14 L78 11" stroke="#e8cf99" strokeWidth="1.4" fill="none" />
    </svg>
  );
}
