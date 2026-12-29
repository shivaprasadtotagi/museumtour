import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useExperience } from "../context/ExperienceContext.jsx";

/** Creates a soft circular glow sprite for particles. */
function makeGlowTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,250,230,1)");
  g.addColorStop(0.25, "rgba(249,225,160,0.85)");
  g.addColorStop(0.6, "rgba(231,201,136,0.22)");
  g.addColorStop(1, "rgba(231,201,136,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Immersive Three.js night-forest atmosphere:
 * 3D parallax fireflies, drifting golden dust, and faint orbital constellations.
 */
export default function ThreeBackdrop() {
  const mountRef = useRef(null);
  const { reducedMotion, isMobile, entered } = useExperience();

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "low-power" });
    } catch {
      return; // WebGL unavailable — CSS layers still carry the atmosphere
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.6));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040d1a, 0.028);
    const camera = new THREE.PerspectiveCamera(58, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.z = 18;

    const count = isMobile ? 140 : 360;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);
    const palette = [
      new THREE.Color("#f9e3a6"),
      new THREE.Color("#e7c988"),
      new THREE.Color("#9fe0c2"),
      new THREE.Color("#fff7e0"),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 2;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = 0.6 + Math.random() * 1.8;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const texture = makeGlowTexture();
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uTexture: { value: texture },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vColor = color;
          vec3 p = position;
          p.x += sin(uTime * 0.28 + aPhase) * 0.55;
          p.y += cos(uTime * 0.22 + aPhase * 1.7) * 0.45 + mod(uTime * 0.12 + aPhase, 3.0) * 0.04;
          vAlpha = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.4 + aPhase * 3.0));
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aSize * 24.0 * uPixelRatio / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexture;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          gl_FragColor = vec4(vColor, tex.a * vAlpha * 0.85);
        }
      `,
      vertexColors: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Subtle celestial orbit rings in the deep background
    const ringGroup = new THREE.Group();
    [7.5, 11.2, 15].forEach((radius, i) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.012, 6, 120);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 1 ? 0x88c7a7 : 0xe7c988,
        transparent: true,
        opacity: i === 1 ? 0.07 : 0.05,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI * (0.32 + i * 0.08);
      ring.rotation.y = i * 0.4;
      ringGroup.add(ring);
    });
    scene.add(ringGroup);

    let mx = 0;
    let my = 0;
    let scrollY = window.scrollY;
    const onPointer = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => { scrollY = window.scrollY; };
    const onResize = () => {
      if (!mountRef.current) return;
      const { clientWidth: w, clientHeight: h } = mountRef.current;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let raf = 0;
    const clock = new THREE.Clock();
    let visible = true;
    const onVisibility = () => { visible = !document.hidden; };
    document.addEventListener("visibilitychange", onVisibility);

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!visible) return;
      const t = clock.getElapsedTime();
      material.uniforms.uTime.value = t;
      if (!reducedMotion) {
        ringGroup.rotation.z = t * 0.012;
        ringGroup.rotation.y = t * 0.008;
      }
      const targetX = reducedMotion ? 0 : mx * 0.9;
      const targetY = reducedMotion ? 0 : -my * 0.6 + Math.sin(scrollY * 0.0009) * 0.85;
      camera.position.x += (targetX - camera.position.x) * 0.025;
      camera.position.y += (targetY - camera.position.y) * 0.025;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      ringGroup.traverse((obj) => {
        obj.geometry?.dispose();
        obj.material?.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, [reducedMotion, isMobile, entered]);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
}
