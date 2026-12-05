import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the same build works at a domain root (pages.dev, an nsite
// gateway) and under a project subpath (github.io/<repo>/).
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    target: "es2022",
  },
});
