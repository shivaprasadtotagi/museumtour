import React, { useEffect, useRef } from "react";
import { useExperience } from "../context/ExperienceContext.jsx";

const COLORS = ["#f9ebcb", "#e7c988", "#c49c55", "#fff8e7", "#9fe0c2", "#d9a6c8"];

/** Global full-screen celebration layer: fireworks, butterflies, petals, confetti & stars. */
export default function CelebrationFX() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const handledRef = useRef(new Set());
  const rafRef = useRef(0);
  const { fxQueue, reducedMotion, isMobile } = useExperience();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.8);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const drawStar = (x, y, r, alpha, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : r * 0.28;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawButterfly = (p, alpha) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot + Math.sin(p.age * 0.08) * 0.18);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "#f9e3a6";
      ctx.shadowBlur = 12;
      const flap = Math.abs(Math.sin(p.age * 0.18 + p.seed)) * 0.85 + 0.15;
      ctx.fillStyle = p.color || "#f0d08b";
      // left wings
      ctx.beginPath();
      ctx.ellipse(-p.size * 0.45 * flap, -p.size * 0.15, p.size * 0.45 * flap, p.size * 0.36, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-p.size * 0.3 * flap, p.size * 0.28, p.size * 0.28 * flap, p.size * 0.24, 0.4, 0, Math.PI * 2);
      ctx.fill();
      // right wings
      ctx.beginPath();
      ctx.ellipse(p.size * 0.45 * flap, -p.size * 0.15, p.size * 0.45 * flap, p.size * 0.36, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(p.size * 0.3 * flap, p.size * 0.28, p.size * 0.28 * flap, p.size * 0.24, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, w, h);
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.age += 1;
        p.vy += (p.gravity || 0);
        p.vx *= (p.drag || 0.995);
        p.vy *= (p.drag || 0.995);
        p.x += p.vx;
        p.y += p.vy;
        p.rot = (p.rot || 0) + (p.spin || 0);
        const life = 1 - p.age / p.maxAge;
        if (life <= 0) {
          list.splice(i, 1);
          continue;
        }
        const alpha = Math.max(0, Math.min(1, life * 1.4));
        if (p.kind === "spark") {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * life, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === "butterfly") {
          drawButterfly(p, alpha);
        } else if (p.kind === "star") {
          drawStar(p.x, p.y, p.size * (0.7 + 0.3 * Math.sin(p.age * 0.15)), alpha, p.color);
        } else if (p.kind === "petal") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
          ctx.restore();
        }
      }
      if (list.length === 0) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };

    const startLoop = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
    };

    const addFirework = (x, y) => {
      const n = isMobile ? 34 : 62;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 + Math.random() * 0.12;
        const speed = 1.6 + Math.random() * 4.4;
        particlesRef.current.push({
          kind: "spark",
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.035,
          drag: 0.975,
          size: 1.6 + Math.random() * 1.9,
          color: Math.random() > 0.35 ? color : "#fff8e7",
          age: 0,
          maxAge: 55 + Math.random() * 35,
        });
      }
    };

    const spawn = (evt) => {
      if (handledRef.current.has(evt.id)) return;
      handledRef.current.add(evt.id);
      const list = particlesRef.current;

      if (evt.type === "fireworks") {
        if (reducedMotion) return;
        const bursts = evt.bursts || (isMobile ? 3 : 5);
        for (let b = 0; b < bursts; b++) {
          setTimeout(() => {
            addFirework(w * (0.15 + Math.random() * 0.7), h * (0.14 + Math.random() * 0.42));
            startLoop();
          }, b * 320);
        }
      } else if (evt.type === "butterflies") {
        if (reducedMotion) return;
        const count = evt.count || (isMobile ? 8 : 16);
        for (let i = 0; i < count; i++) {
          list.push({
            kind: "butterfly",
            x: -40 - Math.random() * 160,
            y: h * (0.3 + Math.random() * 0.6),
            vx: 1.1 + Math.random() * 2.2,
            vy: -0.5 - Math.random() * 1.1,
            gravity: -0.002,
            drag: 1,
            size: 10 + Math.random() * 12,
            rot: -0.2 + Math.random() * 0.4,
            spin: 0,
            seed: Math.random() * 6,
            color: COLORS[i % COLORS.length],
            age: 0,
            maxAge: 420 + Math.random() * 160,
          });
        }
      } else if (evt.type === "petals") {
        if (reducedMotion) return;
        const count = isMobile ? 45 : 95;
        for (let i = 0; i < count; i++) {
          const isConfetti = i % 3 === 0;
          list.push({
            kind: isConfetti ? "confetti" : "petal",
            x: Math.random() * w,
            y: -30 - Math.random() * h * 0.7,
            vx: (Math.random() - 0.5) * 1.2,
            vy: 0.8 + Math.random() * 1.7,
            gravity: 0.004,
            drag: 0.999,
            size: isConfetti ? 5 + Math.random() * 5 : 6 + Math.random() * 7,
            rot: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.06,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
            age: 0,
            maxAge: 420 + Math.random() * 220,
          });
        }
      } else if (evt.type === "stars") {
        if (reducedMotion) return;
        const count = isMobile ? 32 : 65;
        for (let i = 0; i < count; i++) {
          list.push({
            kind: "star",
            x: w * (0.1 + Math.random() * 0.8),
            y: h * (0.55 + Math.random() * 0.4),
            vx: (Math.random() - 0.5) * 1.4,
            vy: -0.8 - Math.random() * 2.2,
            gravity: -0.004,
            drag: 0.996,
            size: 4 + Math.random() * 7,
            color: Math.random() > 0.3 ? "#f9ebcb" : "#e7c988",
            age: 0,
            maxAge: 150 + Math.random() * 100,
          });
        }
      }
      startLoop();
    };

    fxQueue.forEach(spawn);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
    // fxQueue is intentionally the trigger; spawn reads latest w/h via closure per effect run
  }, [fxQueue, reducedMotion, isMobile]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[70] pointer-events-none" aria-hidden="true" />;
}
