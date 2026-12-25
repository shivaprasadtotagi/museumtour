/* Generate six original Victorian study plates for cabinet labels that are
   illegible or unconfirmed. These are curatorial artistic interpretations —
   explicitly NOT species identifications or photographs of physical jars. */
import fs from "node:fs";
import path from "node:path";
import { MUSEUM_PLATES } from "../src/data/plates.js";

const OUT_DIR = "public/study-plates";
const DATA_FILE = "src/data/studyPlates.js";
fs.mkdirSync(OUT_DIR, { recursive: true });

function innerPlate(key) {
  const svg = MUSEUM_PLATES.get(key);
  return svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

const plates = [
  { accession: "ZM-0193", label: "Rhynocbdella", division: "Pisces", base: "fish", flip: true, tilt: -3, tint: "#e6d5b2", motif: "jar", note: "Slender fish study · jar outline" },
  { accession: "ZM-0196", label: "Chorinamous", division: "Pisces", base: "fish", flip: false, tilt: 2, tint: "#e8d8b8", motif: "grid", note: "Deep-bodied fish study · scale grid" },
  { accession: "ZM-0210", label: "Lactrius", division: "Pisces", base: "fish", flip: true, tilt: 1, tint: "#e3d0a9", motif: "detail", note: "Forked-tail fish study · detail inset" },
  { accession: "ZM-0226", label: "Sciaenaglauca", division: "Pisces", base: "fish", flip: false, tilt: -2, tint: "#e7d6b4", motif: "ruler", note: "Lateral-line fish study · measurement rule" },
  { accession: "ZM-0351", label: "Sisy / Lais (unclear)", division: "Aves", base: "bird", flip: false, tilt: -2, tint: "#e6d3ae", motif: "perch", note: "Passerine study · perch vignette" },
  { accession: "ZM-0355", label: "Isoel (unclear)", division: "Aves", base: "bird", flip: true, tilt: 2, tint: "#e9d9ba", motif: "circles", note: "Passerine study · comparative detail circles" }
];

function motifSvg(motif) {
  switch (motif) {
    case "jar":
      return `<g stroke="#8b6b40" stroke-width="0.9" fill="none" opacity="0.5">
        <path d="M108 216 L108 196 Q108 188 118 188 L282 188 Q292 188 292 196 L292 216"/>
        <rect x="106" y="216" width="188" height="160" rx="14"/>
        <path d="M118 228 L118 360 M282 228 L282 360" stroke-width="0.5"/>
        <path d="M110 342 Q200 336 290 342" stroke-dasharray="3 4"/>
      </g>`;
    case "grid":
      return `<g stroke="#9c7a48" stroke-width="0.45" opacity="0.32">
        ${Array.from({ length: 11 }, (_, i) => `<path d="M${80 + i * 24} 190 L${80 + i * 24} 380"/>`).join("")}
        ${Array.from({ length: 8 }, (_, i) => `<path d="M80 ${190 + i * 27} L320 ${190 + i * 27}"/>`).join("")}
      </g>`;
    case "detail":
      return `<g stroke="#8b6b40" stroke-width="0.8" fill="none" opacity="0.55">
        <circle cx="318" cy="212" r="28"/><circle cx="318" cy="212" r="24" stroke-dasharray="2 3"/>
        <path d="M240 266 L300 228" stroke-dasharray="3 3"/>
        <path d="M308 212 Q318 204 328 212 M308 218 Q318 226 328 218"/>
      </g>`;
    case "ruler":
      return `<g stroke="#8b6b40" opacity="0.55">
        <path d="M74 392 L326 392" stroke-width="0.9"/>
        ${Array.from({ length: 27 }, (_, i) => `<path d="M${74 + i * 9.7} 392 L${74 + i * 9.7} ${i % 5 === 0 ? 382 : 387}" stroke-width="0.6"/>`).join("")}
      </g>`;
    case "perch":
      return `<g stroke="#8b6b40" fill="none" opacity="0.35">
        <path d="M56 370 Q200 352 344 370" stroke-width="1.2"/>
        <path d="M92 362 Q104 342 116 358 M286 362 Q298 342 310 358" stroke-width="0.7"/>
      </g>`;
    default:
      return `<g stroke="#8b6b40" fill="none" opacity="0.5">
        <circle cx="112" cy="222" r="30"/><circle cx="112" cy="222" r="26" stroke-dasharray="2 3"/>
        <circle cx="288" cy="318" r="26"/><circle cx="288" cy="318" r="22" stroke-dasharray="2 3"/>
        <path d="M140 240 L176 268 M264 300 L238 278" stroke-dasharray="3 3"/>
      </g>`;
  }
}

function build(p) {
  const art = innerPlate(p.base);
  const flip = p.flip ? `translate(400 0) scale(-1 1)` : "";
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520" role="img" aria-label="Curatorial study plate for ${esc(p.label)}">
  <defs>
    <linearGradient id="sheet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6ecd6"/><stop offset="0.55" stop-color="${p.tint}"/><stop offset="1" stop-color="#d9c198"/>
    </linearGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.65">
      <stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5c3a18" stop-opacity="0.28"/>
    </radialGradient>
    <pattern id="fibres" width="7" height="7" patternUnits="userSpaceOnUse">
      <path d="M0 3 L7 3" stroke="#9c7a48" stroke-width="0.25" stroke-opacity="0.14"/>
    </pattern>
    <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="#6b4b31" stroke-width="0.55" stroke-opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="400" height="520" fill="url(#sheet)"/>
  <rect width="400" height="520" fill="url(#fibres)"/>
  <rect width="400" height="520" fill="url(#vignette)"/>
  <rect x="14" y="14" width="372" height="492" fill="none" stroke="#8a672f" stroke-width="1.4"/>
  <rect x="21" y="21" width="358" height="478" fill="none" stroke="#c9a35b" stroke-width="0.7"/>
  <path d="M28 40 L28 28 L40 28 M360 28 L372 28 L372 40 M28 480 L28 492 L40 492 M360 492 L372 492 L372 480" stroke="#8a672f" stroke-width="1.2" fill="none"/>
  <text x="200" y="58" text-anchor="middle" font-family="Georgia, serif" font-size="11" letter-spacing="3" fill="#6b4b31">CURATORIAL STUDY PLATE</text>
  <path d="M120 70 L280 70" stroke="#9c7a48" stroke-width="0.7"/>
  <text x="42" y="92" font-family="Georgia, serif" font-size="9" letter-spacing="1.5" fill="#8a672f">${esc(p.accession)} · ${esc(p.division.toUpperCase())}</text>
  <text x="358" y="92" text-anchor="end" font-family="Georgia, serif" font-style="italic" font-size="10" fill="#8c2f22">unconfirmed label</text>
  ${motifSvg(p.motif)}
  <g transform="translate(70 160) rotate(${p.tilt} 130 130) ${flip}">
    <svg x="0" y="0" width="260" height="260" viewBox="0 0 260 260">${art}</svg>
  </g>
  <g stroke="#8b6b40" stroke-width="0.6" opacity="0.45" fill="none">
    <path d="M50 414 L350 414 M50 428 L350 428 M50 442 L260 442"/>
  </g>
  <text x="200" y="462" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" fill="#5c442d">${esc(p.note)}</text>
  <text x="200" y="480" text-anchor="middle" font-family="Georgia, serif" font-size="7.5" letter-spacing="1.7" fill="#8a672f">ARTISTIC INTERPRETATION · NOT A VERIFIED SPECIMEN PHOTOGRAPH</text>
</svg>`;
}

const records = {};
for (const p of plates) {
  const f = `${p.accession.toLowerCase()}.svg`;
  fs.writeFileSync(path.join(OUT_DIR, f), build(p), "utf8");
  records[p.accession] = {
    src: `study-plates/${f}`,
    label: p.label,
    division: p.division,
    note: p.note
  };
}

const lines = [
  "/* Original curatorial study plates generated by scripts/generate_study_plates.mjs",
  "   for cabinet labels that are illegible or taxonomically unconfirmed.",
  "   Artistic interpretations only — NOT photographs and NOT species determinations. */",
  "export const STUDY_PLATES = " + JSON.stringify(records, null, 2) + ";",
  ""
];
fs.writeFileSync(DATA_FILE, lines.join("\n"), "utf8");
console.log("wrote", Object.keys(records).length, "study plates");
