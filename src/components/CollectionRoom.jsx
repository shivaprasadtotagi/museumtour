import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, X, LayoutGrid, List, FlaskConical, Archive, ScrollText } from "lucide-react";
import { MUSEUM_DATA } from "../data/catalogue.js";
import { INVERTEBRATE_GROUPS, VERTEBRATE_GROUPS } from "../data/exhibits.js";
import { getProfile, PROFILES } from "../data/profiles.js";
import Illustration from "./Illustration.jsx";
import HallArtwork from "./HallArtwork.jsx";
import { HALL_ART } from "../data/hallArt.js";
import { SPECIMEN_PHOTOS } from "../data/specimenPhotos.js";
import { STUDY_PLATES } from "../data/studyPlates.js";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function CollectionRoom({ onOpenSpecimen, selectedSpecimen }) {
  const [query, setQuery] = useState("");
  const [activeGroups, setActiveGroups] = useState([]);
  const [hallFilter, setHallFilter] = useState("all");
  const [letter, setLetter] = useState("");
  const [view, setView] = useState("plaques");
  const [shelfTab, setShelfTab] = useState("shelf-1");
  const [onlyProfiles, setOnlyProfiles] = useState(false);
  const [visibleCount, setVisibleCount] = useState(72);

  const toggleGroup = (id) => {
    setHallFilter("custom");
    setActiveGroups((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    setVisibleCount(72);
  };

  const setHall = (kind) => {
    setHallFilter(kind);
    setActiveGroups(kind === "all" ? [] : kind === "invertebrates" ? INVERTEBRATE_GROUPS : VERTEBRATE_GROUPS);
    setVisibleCount(72);
  };

  const reset = () => {
    setQuery(""); setHallFilter("all"); setActiveGroups([]); setLetter(""); setOnlyProfiles(false); setVisibleCount(72);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MUSEUM_DATA.specimens.filter((s) => {
      if (activeGroups.length && !activeGroups.includes(s.groupId)) return false;
      if (letter && s.name.toUpperCase().replace(/^[^A-Z]/, "")[0] !== letter) return false;
      if (onlyProfiles && !getProfile(s.name)) return false;
      if (q) {
        const hay = `${s.name} ${s.groupTitle} ${s.accession} ${s.note} ${(s.shelfRefs || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, activeGroups, letter, onlyProfiles]);

  const shelf = MUSEUM_DATA.shelves.find((s) => s.id === shelfTab) || MUSEUM_DATA.shelves[0];

  return (
    <section id="collection" className="room-section wood-dark pt-24 pb-16 relative">
      <div className="absolute inset-0 amber-glow pointer-events-none" />
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="text-center mb-9">
          <p className="kicker">The Departmental Cabinet · {MUSEUM_DATA.specimens.length} Catalogued Names</p>
          <h2 className="section-title engraved-text mt-2">Specimen Collection</h2>
          <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
            <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
          </div>
          <p className="font-serif italic text-[#e8cf99]/75 max-w-2xl mx-auto mt-4 text-lg">
            Every name transcribed from the departmental inventories, with accession numbers, shelf cross-references and illustrated scientific profiles. Select any label to open its parchment record.
          </p>
          <HallArtwork art={HALL_ART["specimen-jars"]} height="h-40 sm:h-52" className="mt-7" />
        </div>

        {/* Search & filter console */}
        <div className="brass-frame wood-oak p-4 sm:p-6 mb-6">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="relative flex-1 min-w-[240px]">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8a672f]" />
              <input
                id="museum-search"
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setVisibleCount(72); }}
                placeholder="Search a genus, common name, accession (ZM-0001) or shelf…"
                className="w-full parchment pl-10 pr-9 py-2.5 font-serif text-[16px] focus:outline-none"
                style={{ border: "2px solid var(--brass-deep)" }}
                aria-label="Search specimens"
              />
              {query && <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a672f]" aria-label="Clear search"><X size={16} /></button>}
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {[["all", "All 22 Divisions"], ["invertebrates", "Invertebrates"], ["vertebrates", "Vertebrates"]].map(([id, label]) => (
                <button key={id} type="button" onClick={() => setHall(id)} className={`brass-btn !text-[10px] !px-3 ${hallFilter === id ? "!bg-[#8a5a31]" : ""}`}>{label}</button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setOnlyProfiles(!onlyProfiles)}
              className={`brass-btn !text-[10px] !px-3 ${onlyProfiles ? "!bg-[#8a5a31]" : ""}`}
              title="Show only specimens with a full written scientific profile"
            >
              <ScrollText size={14} /> Full Profiles ({Object.keys(PROFILES).length})
            </button>
            <div className="flex border border-[var(--brass-deep)]">
              <button type="button" onClick={() => setView("plaques")} className={`brass-btn !border-0 !py-2 !px-3 ${view === "plaques" ? "!bg-[#8a5a31]" : ""}`} aria-label="Plaque view"><LayoutGrid size={15} /></button>
              <button type="button" onClick={() => setView("ledger")} className={`brass-btn !border-0 !py-2 !px-3 ${view === "ledger" ? "!bg-[#8a5a31]" : ""}`} aria-label="Ledger view"><List size={15} /></button>
            </div>
          </div>

          {/* Taxonomy drawer buttons */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {MUSEUM_DATA.groups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => toggleGroup(g.id)}
                className={`px-2.5 py-1 font-fell text-[10px] tracking-[0.08em] transition ${
                  activeGroups.includes(g.id) ? "nameplate" : "engraved-text hover:bg-[#5b3821]"
                }`}
                style={{ border: "1px solid rgba(201,163,91,.4)" }}
                title={`${g.title} — ${g.items.length} labels`}
              >
                {g.numeral}. {g.title.replace("Arthropoda — ", "").replace("Mollusca — ", "")}
              </button>
            ))}
          </div>

          {/* A–Z index */}
          <div className="flex flex-wrap items-center gap-0.5 border-t border-[#8a672f]/60 pt-3">
            <button type="button" onClick={() => setLetter("")} className={`px-2 py-0.5 font-fell text-[11px] ${!letter ? "nameplate" : "text-[#e8cf99]/70 hover:text-[#f1dfb9]"}`}>ALL</button>
            {ALPHABET.map((c) => (
              <button key={c} type="button" onClick={() => setLetter(letter === c ? "" : c)} className={`px-1.5 py-0.5 font-fell text-[11px] ${letter === c ? "nameplate" : "text-[#e8cf99]/70 hover:text-[#f1dfb9]"}`}>{c}</button>
            ))}
            <button type="button" onClick={reset} className="ml-auto font-fell text-[10px] tracking-widest text-[#e8cf99]/70 hover:text-[#f1dfb9]">RESET FILTERS ✕</button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="font-fell text-xs tracking-[0.2em] text-[#e8cf99]/85">
            {results.length} OF {MUSEUM_DATA.specimens.length} NAMES
            {activeGroups.length === 1 ? ` · ${MUSEUM_DATA.groups.find((g) => g.id === activeGroups[0])?.title}` : ""}
            {letter ? ` · INITIAL ${letter}` : ""}
          </p>
          <p className="font-serif italic text-sm text-[#e8cf99]/60">Click any name to open its parchment record with the magnifying glass</p>
        </div>

        {results.length === 0 ? (
          <div className="parchment brass-frame p-10 text-center">
            <p className="display text-2xl text-[#2c1e13]">No labels match this inquiry</p>
            <p className="font-serif italic text-[#5c442d] mt-2">Try a genus name, clear the division filter, or reset all filters.</p>
            <button type="button" onClick={reset} className="parchment-btn mt-4">Reset Filters</button>
          </div>
        ) : view === "plaques" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {results.slice(0, visibleCount).map((s, idx) => (
              <motion.button
                key={s.accession}
                type="button"
                initial={idx < 12 ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx, 12) * 0.015 }}
                onClick={() => onOpenSpecimen(s)}
                className={`parchment text-left px-4 py-3 brass-frame hover:!shadow-[0_0_24px_rgba(243,184,92,.3)] transition group ${
                  selectedSpecimen?.accession === s.accession ? "ring-2 ring-[#8c2f22]" : ""
                }`}
              >
                <div className="flex gap-3 items-start">
                  {SPECIMEN_PHOTOS[s.accession] || STUDY_PLATES[s.accession] ? (
                    <img
                      src={(SPECIMEN_PHOTOS[s.accession] || STUDY_PLATES[s.accession]).src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-16 shrink-0 object-cover border border-[#9a7540] p-0.5 bg-[#e8dcc4]"
                    />
                  ) : (
                    <Illustration plate={getProfile(s.name)?.plate || MUSEUM_DATA.groups.find((g) => g.id === s.groupId)?.plate || "shell"} className="w-16 h-16 shrink-0 border border-[#9a7540] p-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between font-fell text-[9px] tracking-[0.16em] text-[#8a672f] mb-1">
                      <span>{s.accession}</span>
                      <span>{SPECIMEN_PHOTOS[s.accession] ? "✦ PHOTO" : STUDY_PLATES[s.accession] ? "✦ STUDY PLATE" : getProfile(s.name) ? "✦ PROFILE" : s.shelfRefs.length ? "JAR REGISTER" : "LABEL"}</span>
                    </div>
                    <p className="font-serif italic font-semibold text-[18px] text-[#2c1e13] group-hover:text-[#8c2f22] leading-snug">{s.name}</p>
                    <p className="font-fell text-[9px] tracking-[0.12em] text-[#5c442d] mt-1 truncate uppercase">{s.groupTitle}</p>
                    {s.shelfRefs.length > 0 && <p className="font-serif text-[12px] text-[#8a672f] mt-1 truncate">{s.shelfRefs.join(" · ")}</p>}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <div className="parchment brass-frame overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#8a672f]" style={{ background: "rgba(201,163,91,.18)" }}>
                  {["Accession", "Name as recorded", "Division", "Shelf Register", "Notes"].map((h) => (
                    <th key={h} className="font-fell text-[10px] tracking-[0.16em] text-[#5c442d] uppercase px-4 py-3 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.slice(0, visibleCount).map((s) => (
                  <tr key={s.accession} onClick={() => onOpenSpecimen(s)} className="ledger-entry cursor-pointer hover:bg-[#e8d5b0]/40 transition">
                    <td className="font-fell text-[11px] text-[#8a672f] px-4 py-2 whitespace-nowrap">
                      <span className="flex items-center gap-2">
                        {(SPECIMEN_PHOTOS[s.accession] || STUDY_PLATES[s.accession]) && <img src={(SPECIMEN_PHOTOS[s.accession] || STUDY_PLATES[s.accession]).src} alt="" loading="lazy" decoding="async" className="w-9 h-9 object-cover border border-[#9a7540] bg-[#e8dcc4]" />}
                        {s.accession}
                      </span>
                    </td>
                    <td className="font-serif italic font-semibold text-[17px] text-[#2c1e13] px-4 py-2">{s.name}</td>
                    <td className="font-serif text-[14px] text-[#5c442d] px-4 py-2">{s.groupTitle}</td>
                    <td className="font-serif text-[13px] text-[#8a672f] px-4 py-2 whitespace-nowrap">{s.shelfRefs.join("; ") || "—"}</td>
                    <td className="font-serif italic text-[13px] text-[#8c2f22] px-4 py-2 max-w-xs truncate">{s.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {visibleCount < results.length && (
          <div className="text-center mt-6">
            <button type="button" onClick={() => setVisibleCount((c) => c + 96)} className="brass-btn">
              Reveal Further Drawer Labels ({results.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {/* Shelf registers & anatomical preparations */}
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 mt-12">
          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><Archive size={15} /> Shelf-by-Shelf Jar Register</p>
            <h3 className="display text-xl engraved-text mt-1 mb-3">Verbatim Jar Order · 157 Jars</h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {MUSEUM_DATA.shelves.map((s) => (
                <button key={s.id} type="button" onClick={() => setShelfTab(s.id)} className={`brass-btn !text-[10px] !px-3 ${shelfTab === s.id ? "!bg-[#8a5a31]" : ""}`}>
                  Shelf {s.numeral} · {s.items.length} jars
                </button>
              ))}
            </div>
            <div className="glass-case p-3 sm:p-4 parchment !border-[#8a672f]">
              <h4 className="display text-lg text-[#2c1e13]">{shelf.title}</h4>
              <p className="font-serif italic text-[14px] text-[#5c442d] mb-3">{shelf.subtitle}</p>
              <ol className="grid sm:grid-cols-2 gap-x-5 gap-y-1">
                {shelf.items.map((label, i) => {
                  const match = MUSEUM_DATA.specimens.find((s) => s.name.toLowerCase() === label.toLowerCase() ||
                    s.name.toLowerCase().startsWith(label.split(" (")[0].toLowerCase()) && label.split(" (")[0].length > 4);
                  return (
                    <li key={i} className="ledger-entry py-1 flex items-baseline gap-2">
                      <span className="font-fell text-[10px] text-[#8a672f] w-7 shrink-0">{String(i + 1).padStart(2, "0")}.</span>
                      {match ? (
                        <button type="button" onClick={() => onOpenSpecimen(match)} className="font-serif italic text-[15px] text-[#2c1e13] hover:text-[#8c2f22] text-left underline decoration-[#b79b74]/50 underline-offset-2">
                          {label}
                        </button>
                      ) : (
                        <span className="font-serif italic text-[15px] text-[#3a2819]">{label}</span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="brass-frame wood-oak p-4 sm:p-6">
            <p className="kicker flex items-center gap-2"><FlaskConical size={15} /> Anatomical &amp; Life-History Preparations</p>
            <h3 className="display text-xl engraved-text mt-1 mb-3">Dissections &amp; Development Series</h3>
            <div className="glass-case p-3 sm:p-4 parchment !border-[#8a672f] max-h-[480px] overflow-y-auto">
              <ul className="space-y-2">
                {MUSEUM_DATA.preparations.map((p, i) => {
                  const match = MUSEUM_DATA.specimens.find((s) => s.name.toLowerCase() === p.name.toLowerCase());
                  return (
                    <li key={i} className="ledger-entry pb-2 flex items-start justify-between gap-3">
                      <div>
                        {match ? (
                          <button type="button" onClick={() => onOpenSpecimen(match)} className="font-serif italic text-[16px] text-[#2c1e13] hover:text-[#8c2f22] text-left">{p.name}</button>
                        ) : (
                          <span className="font-serif italic text-[16px] text-[#2c1e13]">{p.name}</span>
                        )}
                        <p className="font-serif text-[12px] text-[#5c442d]">{p.note}</p>
                      </div>
                      <span className="font-fell text-[9px] tracking-widest text-[#8a672f] shrink-0 mt-1">{p.group.toUpperCase()}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="mt-4 flex items-center gap-3 parchment p-3">
              <Illustration plate="frog" className="w-16 h-16 shrink-0" />
              <p className="font-serif text-[13px] text-[#3a2819]">
                <strong>Curatorial note:</strong> The seven frog preparations and the rat digestive system are preserved teaching series; original label spellings and uncertain readings are retained faithfully.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="room-divider mt-12" />
    </section>
  );
}
