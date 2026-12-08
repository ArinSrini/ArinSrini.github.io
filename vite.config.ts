import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "/" when the repo is ArinSrini.github.io (user site).
// For a project site, CI sets BASE_PATH=/<repo-name>/
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 900,
  },
});
