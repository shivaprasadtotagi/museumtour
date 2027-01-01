import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import { ArrowDown, Landmark, Search, Compass, Printer, ExternalLink } from "lucide-react";
import { MUSEUM_DATA } from "./data/catalogue.js";
import { PROFILES } from "./data/profiles.js";
import { NAV_ITEMS } from "./data/exhibits.js";
import { COLLEGE } from "./data/college.js";
import { useReducedMotion } from "./lib/useReducedMotion.js";
import { museumAudio } from "./lib/audio.js";
import BrassCompassLoader from "./components/BrassCompassLoader.jsx";
import EntranceDoors from "./components/EntranceDoors.jsx";
import SignboardNav from "./components/SignboardNav.jsx";
import AmbientLayer from "./components/AmbientLayer.jsx";
import { WhaleSkeleton, CompassRose } from "./components/ScientificIllustrations.jsx";
import { GalleryRooms } from "./components/GalleryRooms.jsx";
import EndoskeletonCabinets from "./components/EndoskeletonCabinets.jsx";
import CollectionRoom from "./components/CollectionRoom.jsx";
import SpecimenPanel from "./components/SpecimenPanel.jsx";
import EvolutionGallery from "./components/EvolutionGallery.jsx";
import ComparativeLab from "./components/ComparativeLab.jsx";
import AquariumSection from "./components/AquariumSection.jsx";
import GeologicalClock from "./components/GeologicalClock.jsx";
import StudentResources from "./components/StudentResources.jsx";

const GOLD_SPARKS = [
  { left: "16%", top: "18%", s: 10, t: "3.6s", d: "0s" },
  { left: "82%", top: "15%", s: 11, t: "4.2s", d: "1.1s" },
  { left: "74%", top: "52%", s: 8, t: "3.4s", d: "2.0s" },
  { left: "24%", top: "54%", s: 9, t: "4.0s", d: "0.7s" }
];

function scrollToId(id, reducedMotion) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}

export default function App() {
  const { reducedMotion, override, setOverride } = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [professorMode, setProfessorMode] = useState(false);
  const [activeSection, setActiveSection] = useState("entrance");
  const [selectedSpecimen, setSelectedSpecimen] = useState(null);
  const heroRef = useRef(null);

  const jump = useCallback((id) => scrollToId(id, reducedMotion), [reducedMotion]);

  /* Scroll-spy for engraved signboard */
  useEffect(() => {
    if (!entered) return;
    const ids = NAV_ITEMS.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.id;
          setActiveSection(id);
        }
      },
      { rootMargin: "-18% 0px -60% 0px", threshold: [0, 0.15, 0.4] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [entered]);

  /* Cinematic parallax on the Great Hall */
  useEffect(() => {
    if (!entered || reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-whale", { yPercent: 18, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.to(".hero-light", { yPercent: 25, opacity: 0.35, ease: "none", scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 0.8 } });
    }, heroRef);
    return () => ctx.revert();
  }, [entered, reducedMotion]);

  /* Escape closes the parchment specimen panel, arrow keys step through records */
  useEffect(() => {
    if (!selectedSpecimen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedSpecimen(null);
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const list = MUSEUM_DATA.specimens;
        const i = list.findIndex((s) => s.accession === selectedSpecimen.accession);
        const next = list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length];
        setSelectedSpecimen(next);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedSpecimen]);

  const stepSpecimen = (delta) => {
    const list = MUSEUM_DATA.specimens;
    const i = list.findIndex((s) => s.accession === selectedSpecimen?.accession);
    if (i < 0) return;
    setSelectedSpecimen(list[(i + delta + list.length) % list.length]);
  };

  const openSpecimenByName = useCallback((name) => {
    const found = MUSEUM_DATA.specimens.find((s) => s.name === name)
      || MUSEUM_DATA.specimens.find((s) => s.name.toLowerCase().includes(name.toLowerCase()));
    if (found) setSelectedSpecimen(found);
  }, []);

  const onEnter = () => {
    setEntered(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 30);
  };

  return (
    <div className={professorMode ? "professor-mode" : ""}>
      {!loaded && <BrassCompassLoader reducedMotion={reducedMotion} onDone={() => setLoaded(true)} />}
      {loaded && !entered && (
        <EntranceDoors
          onEnter={onEnter}
          reducedMotion={reducedMotion}
          soundOn={soundOn}
          setSoundOn={setSoundOn}
        />
      )}

      {entered && (
        <>
          <SignboardNav
            activeSection={activeSection}
            soundOn={soundOn}
            setSoundOn={setSoundOn}
            professorMode={professorMode}
            setProfessorMode={setProfessorMode}
            reducedMotion={reducedMotion}
            setReducedMotion={setOverride}
          />
          <AmbientLayer reducedMotion={reducedMotion} professorMode={professorMode} />

          <main>
            {/* Great Hall — cinematic hero */}
            <section id="entrance" ref={heroRef} className="room-section wood-dark relative min-h-screen flex items-center justify-center pt-24 pb-14 overflow-hidden">
              <div className="hero-light absolute inset-0 amber-glow candle-flicker pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#150905] to-transparent pointer-events-none" />
              <div className="relative max-w-5xl mx-auto px-4 text-center">
                <div className="flex justify-center mb-3">
                  <span className="holo-chip"><span className="holo-dot" /> Digital Cabinet · Live Archive</span>
                </div>
                <p className="kicker mb-4">Department of Zoology · {COLLEGE.shortName}, Belagavi</p>
                <div className="nameplate inline-block px-6 py-3 sm:px-10 sm:py-4">
                  <p className="font-fell text-[10px] sm:text-xs tracking-[0.24em] text-[#4a2c14]">❖ ESTABLISHED FOR THE STUDY OF ANIMAL LIFE ❖</p>
                  <h1 className="display text-2xl sm:text-5xl md:text-6xl font-semibold mt-1">THE ZOOLOGICAL MUSEUM</h1>
                  <p className="font-serif italic text-base sm:text-xl text-[#4a2c14]">A Journey Through the Wonders of Life</p>
                  <p className="font-fell text-[10px] sm:text-[11px] tracking-[0.22em] text-[#5a3618] mt-2">ZOOLOGY DEPARTMENT · EST. {COLLEGE.departmentEstablished}</p>
                </div>

                <div className="hero-whale mt-6 -mb-4 opacity-85">
                  <WhaleSkeleton className="w-full max-w-4xl mx-auto" />
                </div>

                <p className="font-serif text-lg sm:text-xl text-[#f1e5ca]/85 max-w-3xl mx-auto text-center mt-2">
                  Welcome to the departmental collection of animal form and affinity. Within these mahogany cabinets are {MUSEUM_DATA.specimens.length} catalogued names across {MUSEUM_DATA.groups.length} taxonomic divisions, together with {MUSEUM_DATA.preparations.length} anatomical and life-history preparations — a nineteenth-century museum of discovery reimagined for the student of zoology.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
                  <button type="button" onClick={() => jump("galleries")} className="brass-btn enter-glow">
                    <Landmark size={16} /> Explore the Galleries
                  </button>
                  <button type="button" onClick={() => jump("collection")} className="brass-btn">
                    <Search size={16} /> Search the Collection
                  </button>
                  <button type="button" onClick={() => jump("resources")} className="brass-btn">
                    <Compass size={16} /> Begin the Guided Tour
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mt-10">
                  {[
                    [MUSEUM_DATA.specimens.length, "Catalogued Names"],
                    [MUSEUM_DATA.groups.length, "Taxonomic Divisions"],
                    [Object.keys(PROFILES).length, "Scientific Profiles"],
                    [MUSEUM_DATA.preparations.length, "Anatomical Preps"]
                  ].map(([n, label]) => (
                    <div key={label} className="gold-plaque">
                      {GOLD_SPARKS.map((sp, i) => (
                        <span
                          key={i}
                          className="gold-spark"
                          aria-hidden="true"
                          style={{ left: sp.left, top: sp.top, "--s": `${sp.s}px`, "--t": sp.t, "--d": sp.d }}
                        >
                          ✦
                        </span>
                      ))}
                      <span className="gold-numeral">{n}</span>
                      <span className="stat-label">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 grid sm:grid-cols-3 gap-3 max-w-4xl mx-auto text-left">
                  {[
                    ["Observe", "Study verified specimen photographs, hand-drawn plates, and cabinet labels."],
                    ["Compare", "Move from invertebrates to vertebrates and trace form, function, and adaptation."],
                    ["Discover", "Visit the aquarium, endoskeleton cabinets, evolution gallery and interactive laboratory demonstrations."]
                  ].map(([title, text], i) => (
                    <div key={title} className="glass-label px-4 py-4 glow-frame">
                      <p className="font-fell text-[11px] tracking-[0.2em] text-[#6d4a1a]">0{i+1} / {title.toUpperCase()}</p>
                      <p className="font-serif text-[15px] text-[#2a1a10] mt-2 leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>

                <button type="button" onClick={() => jump("galleries")} className="mt-8 inline-flex flex-col items-center gap-1 text-[#c9a35b]/80 hover:text-[#f1dfb9] transition font-fell text-[10px] tracking-[0.22em]">
                  DESCEND INTO THE HALLS <ArrowDown size={17} className="animate-bounce" />
                </button>
              </div>
              <div className="room-divider absolute bottom-0 inset-x-0" />
            </section>

            <div className="bg-[#1a0d08] border-y border-[#8a672f]/70 py-3 overflow-hidden">
              <div className="marquee-track">
                {[0,1].map((k) => (
                  <div key={k} className="flex items-center gap-8 px-6 font-fell text-[12px] sm:text-[13px] tracking-[0.22em] text-[#ecdba8]">
                    <span>✦ PORIFERA TO MAMMALIA</span>
                    <span className="text-[#c9a35b]">❧</span>
                    <span>392 CATALOGUED NAMES</span>
                    <span className="text-[#c9a35b]">❧</span>
                    <span>DARWIN · WALLACE · LAMARCK</span>
                    <span className="text-[#c9a35b]">❧</span>
                    <span>OBSERVE · COMPARE · CLASSIFY</span>
                    <span className="text-[#c9a35b]">❧</span>
                    <span>ORIGINAL 19TH-CENTURY CABINET TRADITION</span>
                    <span className="text-[#c9a35b]">❧</span>
                    <span>HAND-DRAWN PLATES · VERIFIED PHOTOGRAPHS</span>
                    <span className="text-[#c9a35b]">❧</span>
                  </div>
                ))}
              </div>
            </div>

            <GalleryRooms
              onOpenSpecimen={openSpecimenByName}
              onJumpToCollection={() => jump("collection")}
              reducedMotion={reducedMotion}
            />
            <CollectionRoom onOpenSpecimen={setSelectedSpecimen} selectedSpecimen={selectedSpecimen} />
            <EndoskeletonCabinets reducedMotion={reducedMotion} />
            <EvolutionGallery reducedMotion={reducedMotion} />
            <ComparativeLab reducedMotion={reducedMotion} />
            <AquariumSection />
            <GeologicalClock reducedMotion={reducedMotion} />
            <StudentResources onStartTour={jump} professorMode={professorMode} setProfessorMode={setProfessorMode} />

            {/* About the Museum */}
            <section id="about" className="room-section wood-dark pt-24 pb-16 relative">
              <div className="absolute inset-0 amber-glow pointer-events-none" />
              <div className="relative max-w-5xl mx-auto px-4 sm:px-8">
                <div className="text-center mb-9">
                  <div className="flex justify-center mb-3">
                    <span className="holo-chip"><span className="holo-dot" /> {COLLEGE.shortName} · Belagavi</span>
                  </div>
                  <p className="kicker">Curatorial Notice &amp; Sources</p>
                  <h2 className="section-title engraved-text mt-2">About the Museum</h2>
                  <div className="flex items-center justify-center gap-3 mt-3 text-[#c9a35b]">
                    <span className="h-px w-20 bg-[#8a672f]" /><span>❦</span><span className="h-px w-20 bg-[#8a672f]" />
                  </div>
                </div>
                <div className="parchment brass-frame p-6 sm:p-10 grid md:grid-cols-[1fr_170px] gap-8 items-start">
                  <div className="space-y-4 font-serif text-[16px] text-[#2c1e13] leading-relaxed">
                    <h3 className="display text-2xl text-[#8c2f22]">The Departmental Cabinet</h3>
                    <p>
                      This digital museum is a Victorian-styled interpretation of the zoological teaching collection of the <strong>{COLLEGE.department}</strong>, {COLLEGE.fullName}, {COLLEGE.location}. The backbone of the collection is two departmental inventories: a consolidated 22-division species list of {MUSEUM_DATA.specimens.length} names, together with combined cabinet and anatomical preparation lists.
                    </p>
                    <p>
                      Original spellings, genus-only labels, duplicate jars and uncertain readings are retained faithfully in the jar register and catalogue. Scientific profiles have been written for representative specimens to support undergraduate and postgraduate study; where a jar bears only a departmental label without a species determination, the information panel explicitly offers division-level context rather than asserting an identification.
                    </p>
                    <p>
                      The evolutionary galleries, natural-selection simulation, rotatable 3D schematic and excavation tray are <strong>labelled educational demonstrations</strong> based on standard zoological literature, not records of physical objects in the college cabinets. All illustrations in this site are original hand-drawn public-domain SVG engravings created for this exhibition; fonts are self-hosted under the SIL Open Font License.
                    </p>
                    <div className="border-t border-[#b79b74] pt-4">
                      <p className="kicker !text-[#8a672f]">Primary Inventories Transcribed</p>
                      <ul className="list-disc pl-5 mt-2 text-[15px]">
                        <li><em>Zoology_Catalogue_Species_List (1).pdf</em> — 22 taxonomic groups, {MUSEUM_DATA.specimens.length} names including cross-referenced cabinet labels.</li>
                        <li><em>Zoology Museum Specimen Catalogue.pdf</em> — combined cabinet list and 20 anatomical / life-history preparations.</li>
                      </ul>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button type="button" onClick={() => window.print()} className="parchment-btn"><Printer size={14} /> Print Catalogue</button>
                      <button type="button" onClick={() => jump("entrance")} className="parchment-btn"><ExternalLink size={14} /> Return to Entrance</button>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <CompassRose className="w-32 h-32" />
                    <p className="font-fell text-[10px] tracking-[0.2em] text-[#8a672f] text-center">NATURAL HISTORY<br />DEPARTMENTAL CABINET</p>
                  </div>
                </div>

                {/* Institutional record from the official college website */}
                <div className="parchment brass-frame p-6 sm:p-10 mt-7">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b79b74] pb-4">
                    <div>
                      <p className="kicker !text-[#8a672f]">Institutional Record</p>
                      <h3 className="display text-2xl text-[#7a2418] mt-1">{COLLEGE.fullName}</h3>
                      <p className="font-serif italic text-[15px] text-[#4a2c14] mt-1">{COLLEGE.department} · {COLLEGE.location}</p>
                    </div>
                    <div className="flex gap-2">
                      {[[COLLEGE.established, "Institute Est."], [COLLEGE.departmentEstablished, "Zoology Est."]].map(([n, label]) => (
                        <div key={label} className="gold-plaque !py-2 !px-4 min-w-[100px]">
                          <span className="gold-numeral !text-2xl">{n}</span>
                          <span className="font-fell text-[9px] tracking-[0.14em] uppercase text-[#f6e4ba]">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mt-5 font-serif text-[15px] text-[#2c1e13] leading-relaxed">
                    <div className="space-y-3">
                      <h4 className="font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase">The Institute</h4>
                      <p>
                        An autonomous institution run by the {COLLEGE.society} in Belagavi, established on {COLLEGE.establishedDate} and named after {COLLEGE.namedAfter}. It was inaugurated by {COLLEGE.inauguratedBy}. Affiliated to {COLLEGE.affiliatingUniversity}, granted autonomy by the UGC from {COLLEGE.autonomySince}, recognised under UGC 2(f) and 12(B) ({COLLEGE.ugcRecognition.split(", ")[1]}), and {COLLEGE.accreditation}. The institute holds the vision “{COLLEGE.vision}”.
                      </p>
                      <h4 className="font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase pt-2">Department of Zoology</h4>
                      <p>
                        Founded in {COLLEGE.departmentEstablished}, the department imparts education in zoology as a basic and applied science, with skill-based undergraduate programmes and an emphasis on resource conservation and love for nature. Teaching uses enquiry-based and project-based learning.
                      </p>
                      <p><strong>Programmes:</strong> {COLLEGE.programmes.join(" · ")}.</p>
                      <p><strong>Research:</strong> {COLLEGE.researchAreas}</p>
                      <p><strong>Collaboration:</strong> {COLLEGE.collaboration}</p>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase">Institute at a Glance</h4>
                      <dl className="space-y-1 text-[14px]">
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Status</dt><dd className="text-right">{COLLEGE.status}</dd></div>
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Affiliating University</dt><dd className="text-right">{COLLEGE.affiliatingUniversity}</dd></div>
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Autonomy (UGC)</dt><dd className="text-right">Since {COLLEGE.autonomySince.split(" (")[0]}</dd></div>
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Campus</dt><dd className="text-right">{COLLEGE.campusArea}</dd></div>
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Institution type</dt><dd className="text-right">{COLLEGE.type}</dd></div>
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Departments / Programmes</dt><dd className="text-right">{COLLEGE.stats.departments} · {COLLEGE.stats.ugProgrammes} UG, {COLLEGE.stats.pgProgrammes} PG</dd></div>
                        <div className="flex justify-between gap-2 ledger-entry pb-1"><dt>Faculty / Students</dt><dd className="text-right">{COLLEGE.stats.faculty} · {COLLEGE.stats.students}</dd></div>
                      </dl>
                      <h4 className="font-fell text-[12px] tracking-[0.18em] text-[#5a3a12] uppercase pt-2">Official Sources &amp; Contact</h4>
                      <div className="border-t border-[#b79b74] pt-3">
                        <div className="flex flex-wrap gap-2 mt-2">
                          <a href={COLLEGE.links.home} target="_blank" rel="noopener noreferrer" className="parchment-btn !text-[11px]"><ExternalLink size={13} /> College Website</a>
                          <a href={COLLEGE.links.profile} target="_blank" rel="noopener noreferrer" className="parchment-btn !text-[11px]"><ExternalLink size={13} /> Institute Profile</a>
                          <a href={COLLEGE.links.zoology} target="_blank" rel="noopener noreferrer" className="parchment-btn !text-[11px]"><ExternalLink size={13} /> Zoology Department</a>
                          <a href={COLLEGE.links.museums} target="_blank" rel="noopener noreferrer" className="parchment-btn !text-[11px]"><ExternalLink size={13} /> Campus Museums</a>
                        </div>
                        <p className="text-[14px] mt-2">{COLLEGE.location} · {COLLEGE.contact.phones.join(" / ")}</p>
                        <p className="text-[14px]">{COLLEGE.contact.emails.join(" · ")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer className="wood-dark border-t-2 border-[#8a672f] py-8 text-center no-print">
            <p className="display text-lg engraved-text tracking-[0.16em]">THE ZOOLOGICAL MUSEUM</p>
            <p className="font-serif italic text-sm text-[#f0e1bd]/90 mt-1">A Journey Through the Wonders of Life</p>
            <p className="font-fell text-[11px] tracking-[0.12em] text-[#ecdba8] mt-3">
              {COLLEGE.department} · <a href={COLLEGE.links.home} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#f3d88a]">{COLLEGE.fullName}</a>
            </p>
            <p className="font-serif text-[13px] text-[#e8cf99]/75 mt-1">{COLLEGE.location}</p>
            <p className="font-fell text-[10px] tracking-[0.16em] text-[#c9a35b]/75 mt-3">
              ❖ {MUSEUM_DATA.specimens.length} SPECIMEN NAMES · {MUSEUM_DATA.groups.length} DIVISIONS · {MUSEUM_DATA.preparations.length} ANATOMICAL PREPARATIONS ❖
            </p>
          </footer>

          <SpecimenPanel
            specimen={selectedSpecimen}
            onClose={() => setSelectedSpecimen(null)}
            onPrev={() => stepSpecimen(-1)}
            onNext={() => stepSpecimen(1)}
            reducedMotion={reducedMotion}
          />
        </>
      )}
    </div>
  );
}
