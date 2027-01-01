import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";
import { WhaleSkeleton } from "./ScientificIllustrations.jsx";
import { HALL_ART } from "../data/hallArt.js";
import { museumAudio } from "../lib/audio.js";

function CarvedPanel() {
  return (
    <div className="door-carving absolute inset-6 md:inset-10 flex flex-col gap-5 md:gap-8 p-3 md:p-5">
      <div className="door-carving flex-1 opacity-80" />
      <div className="door-carving flex-1 opacity-80" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="display text-6xl md:text-8xl text-[#c9a35b]/10">❦</span>
      </div>
    </div>
  );
}

export default function EntranceDoors({ onEnter, reducedMotion, soundOn, setSoundOn }) {
  const [entering, setEntering] = useState(false);
  const rootRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const uiRef = useRef(null);
  const hallRef = useRef(null);
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onEnter();
  };

  useEffect(() => {
    if (reducedMotion) {
      /* Still allow the visitor to experience the nameplate briefly */
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(".door-handle", { opacity: 0.55 }, { opacity: 1, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(".entrance-nameplate", { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" });
      gsap.fromTo(".entrance-cta", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.1, delay: 0.35, ease: "power2.out" });
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
    if (soundOn) {
      museumAudio.setMuted(false);
      museumAudio.playDoorCreak(1.6);
      museumAudio.playFootsteps(4, 0.25);
    }
    if (reducedMotion) {
      finish();
      return;
    }
    const tl = gsap.timeline({
      onComplete: finish,
      defaults: { ease: "power2.inOut" }
    });
    tl.to(uiRef.current, { opacity: 0, y: -16, duration: 0.35 })
      .to(leftRef.current, { rotateY: -112, xPercent: -6, duration: 1.45 }, 0.1)
      .to(rightRef.current, { rotateY: 112, xPercent: 6, duration: 1.45 }, 0.1)
      .to(hallRef.current, { scale: 1.18, duration: 1.65, ease: "power1.inOut" }, 0.1)
      .to(rootRef.current, { opacity: 0, duration: 0.4 }, 1.4);
  };

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[90] overflow-hidden no-print"
      style={{ perspective: "1600px" }}
      aria-label="Museum entrance"
    >
      {/* Hall glimpsed beyond the doors */}
      <div
        ref={hallRef}
        className="absolute inset-0 wood-dark amber-glow flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(24,11,6,.62), rgba(24,11,6,.82)), url(${HALL_ART["whale-hall"].src})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <WhaleSkeleton className="w-[95vw] max-w-5xl opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f3b85c]/10 via-transparent to-black/70" />
        <div className="scan-overlay" aria-hidden="true" />
        <a
          href={HALL_ART["whale-hall"].sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 right-4 font-serif text-[11px] text-[#f5ebce] hover:text-[#f3b85c] underline"
        >
          Hall photograph: {HALL_ART["whale-hall"].artist} · {HALL_ART["whale-hall"].license}, via Wikimedia Commons
        </a>
      </div>

      {/* Left & right oak doors */}
      <div className="absolute inset-0 flex" style={{ transformStyle: "preserve-3d" }}>
        <div
          ref={leftRef}
          className="door-panel relative w-1/2 h-full border-r-2 border-[#120804]"
          style={{ transformOrigin: "left center", backfaceVisibility: "hidden", boxShadow: "12px 0 40px rgba(0,0,0,.65)" }}
        >
          <CarvedPanel />
          <div className="door-handle absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-[#c9a35b] bg-[#5b3a22] shadow-[0_0_18px_rgba(243,184,92,.35)] flex items-center justify-center">
            <span className="w-4 h-4 rounded-full border border-[#e8cf99]" />
          </div>
          <div className="absolute right-0 top-6 bottom-6 w-[3px] bg-gradient-to-b from-transparent via-[#c9a35b]/60 to-transparent" />
        </div>
        <div
          ref={rightRef}
          className="door-panel relative w-1/2 h-full border-l-2 border-[#120804]"
          style={{ transformOrigin: "right center", backfaceVisibility: "hidden", boxShadow: "-12px 0 40px rgba(0,0,0,.65)" }}
        >
          <CarvedPanel />
          <div className="door-handle absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-2 border-[#c9a35b] bg-[#5b3a22] shadow-[0_0_18px_rgba(243,184,92,.35)] flex items-center justify-center">
            <span className="w-4 h-4 rounded-full border border-[#e8cf99]" />
          </div>
          <div className="absolute left-0 top-6 bottom-6 w-[3px] bg-gradient-to-b from-transparent via-[#c9a35b]/60 to-transparent" />
        </div>
      </div>

      {/* Brass pediment, nameplate & controls */}
      <div ref={uiRef} className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center pointer-events-none">
        <div className="w-full max-w-3xl pointer-events-auto">
          <div className="flex justify-center mb-3">
            <span className="holo-chip"><span className="holo-dot" /> Archive Online · Est. 1850</span>
          </div>
          <p className="kicker mb-4">Department of Zoology · K.L.E. Society's R.L.S. Institute, Belagavi</p>
          <div className="entrance-nameplate nameplate px-5 py-4 md:px-10 md:py-6">
            <div className="flex items-center justify-center gap-3 text-[#5a3618] text-xs md:text-sm">❖ <span>ESTABLISHED FOR THE STUDY OF ANIMAL LIFE</span> ❖</div>
            <h1 className="display text-2xl sm:text-4xl md:text-5xl font-bold mt-2 mb-1">THE ZOOLOGICAL MUSEUM</h1>
            <p className="font-serif italic text-base md:text-xl text-[#4a2c14] tracking-wide">A Journey Through the Wonders of Life</p>
          </div>
          <div className="entrance-cta mt-9 flex flex-col items-center gap-3">
            <button type="button" onClick={handleEnter} className="brass-btn enter-glow text-base px-9 py-4">
              <span>✦</span> Enter the Museum <span>✦</span>
            </button>
            <p className="font-serif italic text-[#f7efd8] text-sm">
              Step inside to explore the galleries, aquarium, endoskeleton cabinets &amp; 392 specimen names
            </p>
          </div>
          <div className="mt-7 flex items-center justify-center gap-5 text-xs font-fell tracking-widest">
            <button
              type="button"
              onClick={() => {
                const next = !soundOn;
                setSoundOn(next);
                museumAudio.setMuted(!next);
              }}
              className="flex items-center gap-2 text-[#f5ebce] hover:text-[#f1dfb9] transition"
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
              {soundOn ? "Atmospheric Sound: On" : "Atmospheric Sound: Off"}
            </button>
            <span className="text-[#c9a35b]/40">|</span>
            <button type="button" onClick={finish} className="text-[#f7efd8] hover:text-[#f1dfb9] transition">
              Skip Entrance →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
