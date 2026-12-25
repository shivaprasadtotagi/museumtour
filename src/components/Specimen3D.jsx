import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/* Procedural, rotatable 3D schematic of a vertebrate body plan.
   Layers are colour-coded teaching overlays, not anatomical scans. */
export default function Specimen3D({ species, layer, reducedMotion }) {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      el.innerHTML = '<p style="font-family:Georgia,serif;color:#e8cf99;padding:2rem;text-align:center">3D view unavailable on this device. Use the illustrated anatomical layer above instead.</p>';
      return;
    }
    const width = el.clientWidth || 420;
    const height = 300;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 8.2);
    camera.lookAt(0, 0, 0);

    const amb = new THREE.AmbientLight(0xffe6bd, 1.15);
    scene.add(amb);
    const key = new THREE.DirectionalLight(0xffd49a, 1.5);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xa87a43, 0.9);
    rim.position.set(-5, -2, -4);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const boneMat = new THREE.MeshStandardMaterial({ color: 0xe6d8bb, roughness: 0.62, metalness: 0.06 });
    const organMat = new THREE.MeshStandardMaterial({ color: 0x9c3d33, roughness: 0.45, metalness: 0.05 });
    const nerveMat = new THREE.MeshStandardMaterial({ color: 0xc9a35b, roughness: 0.4, metalness: 0.35 });
    const gutMat = new THREE.MeshStandardMaterial({ color: 0x8b6b45, roughness: 0.55 });

    /* Vertebral column (always present, scaled per species) */
    const scale = species === "fish" ? 0.82 : species === "frog" ? 0.9 : 1.05;
    const spine = new THREE.Group();
    for (let i = 0; i < 14; i++) {
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.24, 8), boneMat);
      v.rotation.x = Math.PI / 2;
      v.position.set(0, 0.18 * scale, -2.2 + i * 0.34 * scale);
      spine.add(v);
      if (species !== "fish" && i > 2 && i < 11) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.62 * scale, 0.032, 6, 18, Math.PI * 1.1), boneMat);
        rib.rotation.y = Math.PI / 2;
        rib.rotation.z = -Math.PI * 0.55;
        rib.position.set(0, 0.14 * scale, -2.2 + i * 0.34 * scale);
        spine.add(rib);
      }
    }
    /* Skull & jaw */
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.42 * scale, 16, 12), boneMat);
    skull.scale.set(0.85, 0.72, 1.25);
    skull.position.set(0, 0.32 * scale, 2.65 * scale);
    spine.add(skull);
    /* Limbs / fins */
    if (species === "fish") {
      const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.1, 3), boneMat);
      dorsal.rotation.x = Math.PI;
      dorsal.position.set(0, 0.95, -0.4);
      spine.add(dorsal);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.1, 3), boneMat);
      tail.rotation.x = -Math.PI / 2;
      tail.position.set(0, 0.1, -2.9);
      spine.add(tail);
    } else {
      [[-1, 1.5], [1, 1.5], [-1, -1.5], [1, -1.5]].forEach(([side, z]) => {
        const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 1.55 * scale, 8), boneMat);
        limb.rotation.z = side * 0.32;
        limb.position.set(side * 0.72 * scale, -0.62 * scale, z * scale * 0.6);
        spine.add(limb);
      });
    }
    root.add(spine);

    /* Layer-specific translucent outer / organ overlays */
    const overlay = new THREE.Group();
    root.add(overlay);
    if (layer === "circulatory") {
      const heart = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), organMat);
      heart.position.set(0.15, -0.15, 0.9 * scale);
      overlay.add(heart);
      const aorta = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.055, 8, 24, Math.PI * 1.5), organMat);
      aorta.rotation.y = Math.PI / 2;
      aorta.position.set(0.1, 0.05, 0.3);
      overlay.add(aorta);
      const vessel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 4.2 * scale, 8), organMat);
      vessel.rotation.x = Math.PI / 2;
      vessel.position.set(0, 0.02, -0.2);
      overlay.add(vessel);
    } else if (layer === "digestive") {
      const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), gutMat);
      stomach.position.set(-0.1, -0.2, 0.9 * scale);
      overlay.add(stomach);
      for (let i = 0; i < 6; i++) {
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 8, 14), gutMat);
        coil.rotation.y = Math.PI / 2;
        coil.position.set(-0.05, -0.35, -0.2 - i * 0.34 * scale);
        overlay.add(coil);
      }
      const liver = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10), new THREE.MeshStandardMaterial({ color: 0x6b3025, roughness: 0.6 }));
      liver.scale.set(0.9, 0.5, 1.2);
      liver.position.set(0.35, -0.1, 1.25 * scale);
      overlay.add(liver);
    } else if (layer === "nervous") {
      const brain = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), nerveMat);
      brain.scale.set(0.9, 0.75, 1.1);
      brain.position.set(0, 0.4 * scale, 2.65 * scale);
      overlay.add(brain);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 4.7 * scale, 8), nerveMat);
      cord.rotation.x = Math.PI / 2;
      cord.position.set(0, 0.3 * scale, 0.15);
      overlay.add(cord);
      for (let i = 0; i < 6; i++) {
        const n = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 1.0, 6), nerveMat);
        n.rotation.z = Math.PI / 2;
        n.position.set(0, 0.28 * scale, 1.2 - i * 0.55);
        overlay.add(n);
      }
    }

    /* Drag to rotate */
    let dragging = false, prevX = 0, prevY = 0, rotY = 0.35, rotX = 0.08;
    const down = (e) => { dragging = true; prevX = e.clientX; prevY = e.clientY; };
    const move = (e) => {
      if (!dragging) return;
      rotY += (e.clientX - prevX) * 0.008;
      rotX = Math.max(-0.5, Math.min(0.6, rotX + (e.clientY - prevY) * 0.006));
      prevX = e.clientX; prevY = e.clientY;
    };
    const up = () => { dragging = false; };
    renderer.domElement.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    let frame;
    const animate = () => {
      if (!reducedMotion && !dragging) rotY += 0.0035;
      root.rotation.y = rotY;
      root.rotation.x = rotX;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.domElement.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, [species, layer, reducedMotion]);

  return (
    <div
      ref={mount}
      className="w-full h-[300px] cursor-grab active:cursor-grabbing"
      style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(243,184,92,.14), transparent 65%)" }}
      title="Drag to rotate the schematic 3D model"
    />
  );
}
