import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_CONTENT, TARGET_ISO } from "../data/content.js";
import { ambientAudio } from "../lib/audio.js";

const STORAGE_KEY = "sahana-universe-content-v1";
const MOTION_KEY = "sahana-universe-reduced-motion";

const ExperienceContext = createContext(null);

function deepMerge(base, override) {
  if (!override || typeof override !== "object") return base;
  if (Array.isArray(override)) return override;
  const out = { ...base };
  for (const key of Object.keys(override)) {
    if (override[key] && typeof override[key] === "object" && !Array.isArray(override[key]) && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) {
      out[key] = deepMerge(base[key], override[key]);
    } else if (override[key] !== undefined && override[key] !== null) {
      out[key] = override[key];
    }
  }
  return out;
}

function loadOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** Downscale an uploaded image to keep localStorage safe & rendering fast. */
export function fileToDataUrl(file, maxSide = 1000) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Could not decode image"));
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function ExperienceProvider({ children }) {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [overrides, setOverrides] = useState(loadOverrides);
  const [systemReduced, setSystemReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false
  );
  const [motionOverride, setMotionOverride] = useState(() => {
    try {
      const v = localStorage.getItem(MOTION_KEY);
      return v === "on" ? true : v === "off" ? false : null;
    } catch {
      return null;
    }
  });
  const [isMobile, setIsMobile] = useState(() => (typeof window !== "undefined" ? window.innerWidth < 768 : false));
  const [celebration, setCelebration] = useState(false);
  const [fxQueue, setFxQueue] = useState([]);
  const fxId = useRef(0);

  const reducedMotion = motionOverride === null ? systemReduced : motionOverride;
  const content = useMemo(() => deepMerge(DEFAULT_CONTENT, overrides), [overrides]);
  const targetTime = useMemo(() => new Date(TARGET_ISO).getTime(), []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setSystemReduced(e.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reducedMotion);
    try {
      localStorage.setItem(MOTION_KEY, reducedMotion ? "on" : "off");
    } catch {
      /* ignore */
    }
  }, [reducedMotion]);

  const saveOverrides = useCallback((updater) => {
    setOverrides((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.warn("Could not save customization:", err);
      }
      return next;
    });
  }, []);

  const updateContent = useCallback((path, value) => {
    saveOverrides((prev) => {
      const clone = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let cur = clone;
      keys.slice(0, -1).forEach((k) => {
        if (!cur[k] || typeof cur[k] !== "object") cur[k] = {};
        cur = cur[k];
      });
      cur[keys[keys.length - 1]] = value;
      return clone;
    });
  }, [saveOverrides]);

  const setGalleryItem = useCallback((id, patch) => {
    saveOverrides((prev) => {
      const base = prev.gallery || DEFAULT_CONTENT.gallery;
      const gallery = base.map((item) => (item.id === id ? { ...item, ...patch } : item));
      return { ...prev, gallery };
    });
  }, [saveOverrides]);

  const resetContent = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setOverrides({});
  }, []);

  const toggleSound = useCallback(() => {
    const next = ambientAudio.toggle();
    setSoundOn(next);
    if (next) ambientAudio.chime();
    return next;
  }, []);

  const enableSound = useCallback(() => {
    if (!ambientAudio.enabled) {
      const ok = ambientAudio.enable();
      setSoundOn(ok);
    }
  }, []);

  /** Fire a global visual effect: 'fireworks' | 'butterflies' | 'petals' | 'stars' */
  const triggerFx = useCallback((type, opts = {}) => {
    const id = ++fxId.current;
    setFxQueue((q) => [...q, { id, type, ...opts }]);
    if (type === "fireworks" || type === "petals") ambientAudio.celebrate();
    else ambientAudio.chime(true);
  }, []);

  const enterUniverse = useCallback(() => {
    setEntered(true);
    enableSound();
    ambientAudio.celebrate();
    triggerFx("butterflies", { count: 14 });
    // Smoothly land on the countdown chapter after the cinematic iris transition
    setTimeout(() => {
      document.getElementById("countdown")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }, 1250);
  }, [enableSound, reducedMotion, triggerFx]);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }, [reducedMotion]);

  const value = useMemo(
    () => ({
      entered,
      setEntered,
      soundOn,
      toggleSound,
      enableSound,
      reducedMotion,
      setMotionOverride,
      isMobile,
      content,
      updateContent,
      setGalleryItem,
      resetContent,
      targetTime,
      celebration,
      setCelebration,
      fxQueue,
      triggerFx,
      enterUniverse,
      scrollTo,
    }),
    [
      entered, soundOn, toggleSound, enableSound, reducedMotion, isMobile,
      content, updateContent, setGalleryItem, resetContent, targetTime,
      celebration, fxQueue, triggerFx, enterUniverse, scrollTo,
    ]
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used inside ExperienceProvider");
  return ctx;
}
