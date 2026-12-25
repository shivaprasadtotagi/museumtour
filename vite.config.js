import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three")) return "three";
          if (id.includes("node_modules/framer-motion") || id.includes("node_modules/gsap") || id.includes("node_modules/motion-")) return "motion";
          if (id.includes("/src/data/catalogue.js") || id.includes("/src/data/profiles.js") || id.includes("/src/lib/specimenInfo.js")) return "catalogue";
          if (id.includes("/src/data/specimenPhotos.js")) return "photos";
        }
      }
    }
  }
});
