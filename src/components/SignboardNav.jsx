import React, { useEffect, useState } from "react";
import { Menu, X, Volume2, VolumeX, Presentation, Wind } from "lucide-react";
import { NAV_ITEMS } from "../data/exhibits.js";
import { museumAudio } from "../lib/audio.js";

export default function SignboardNav({
  activeSection,
  soundOn,
  setSoundOn,
  professorMode,
  setProfessorMode,
  reducedMotion,
  setReducedMotion
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 no-print transition-all duration-300 ${
        scrolled ? "py-1.5" : "py-2.5"
      }`}
      style={{
        background: "linear-gradient(180deg, #2a140d 0%, #1d0e08 100%)",
        borderBottom: "2px solid var(--brass-deep)",
        boxShadow: "0 6px 22px rgba(0,0,0,.6), inset 0 -1px 0 rgba(232,207,153,.3)"
      }}
    >
      <div className="max-w-[1500px] mx-auto px-3 sm:px-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go("entrance")}
          className="flex items-center gap-2.5 shrink-0 text-left"
          aria-label="Return to Museum Entrance"
        >
          <img src="/museum-logo.png" alt="The Zoological Museum crest" className="w-11 h-11 object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,.55)]" />
          <span className="hidden sm:block">
            <span className="display text-sm md:text-base tracking-[0.16em] engraved-text block leading-tight">
              THE ZOOLOGICAL MUSEUM
            </span>
            <span className="font-serif italic text-[12px] text-[#efe0bc]/94 block leading-tight">
              A Journey Through the Wonders of Life
            </span>
            <span className="font-fell text-[9px] tracking-[0.16em] text-[#d8b96a] uppercase block leading-tight mt-0.5">
              K.L.E.'s R.L.S. Institute · Belagavi
            </span>
          </span>
        </button>

        {/* Engraved wooden signboard with brass lettering */}
        <nav className="hidden xl:flex items-center gap-0.5 wood-oak px-2 py-1" style={{ border: "1px solid var(--brass-deep)", boxShadow: "inset 0 0 0 1px rgba(232,207,153,.22), 0 3px 10px rgba(0,0,0,.5)" }} aria-label="Museum navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`px-2.5 py-1.5 font-fell text-[12px] tracking-[0.1em] whitespace-nowrap transition-all ${
                activeSection === item.id
                  ? "nameplate !bg-gradient-to-b !from-[#e2c17d] !to-[#a77e3c] !text-[#26150b]"
                  : "engraved-text hover:!text-[#fff0c8]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <span className="holo-chip hidden lg:inline-flex" aria-hidden="true">
            <span className="holo-dot" /> Digital Archive
          </span>
          <button
            type="button"
            onClick={() => setProfessorMode(!professorMode)}
            title="Professor Mode — larger illustrations for classroom demonstration"
            className={`brass-btn !px-2.5 !py-1.5 !text-[11px] ${professorMode ? "!bg-[#8a5a31]" : ""}`}
          >
            <Presentation size={15} />
            <span className="hidden md:inline">Professor Mode</span>
          </button>
          <button
            type="button"
            onClick={() => setReducedMotion(!reducedMotion)}
            title={reducedMotion ? "Enable atmospheric animation" : "Reduce motion"}
            className="brass-btn !px-2.5 !py-1.5 !text-[11px]"
            aria-label={reducedMotion ? "Enable animations" : "Reduce motion"}
          >
            <Wind size={15} />
            <span className="hidden lg:inline">{reducedMotion ? "Motion On" : "Still Mode"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !soundOn;
              setSoundOn(next);
              museumAudio.setMuted(!next);
            }}
            title={soundOn ? "Mute museum soundscape" : "Enable museum soundscape"}
            className="brass-btn !px-2.5 !py-1.5 !text-[11px]"
            aria-label={soundOn ? "Mute sound" : "Unmute sound"}
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="xl:hidden brass-btn !px-2.5 !py-1.5"
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="xl:hidden mt-2 mx-3 wood-oak p-3 grid grid-cols-2 gap-1.5"
          style={{ border: "1px solid var(--brass-deep)" }}
          aria-label="Mobile museum navigation"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`py-2 px-2 font-fell text-[12px] tracking-[0.1em] text-center ${
                activeSection === item.id ? "nameplate !text-[#26150b]" : "engraved-text"
              }`}
              style={{ border: "1px solid rgba(201,163,91,.3)" }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
      <span className="holo-rail" aria-hidden="true" />
    </header>
  );
}
