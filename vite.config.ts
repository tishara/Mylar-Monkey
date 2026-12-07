import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

declare const process: { env: Record<string, string | undefined> };

// Netlify serves the site from the root (/). GitHub Pages serves it from
// https://tishara.github.io/Mylar-Monkey/ (case-sensitive). Netlify sets NETLIFY=true during builds.
export default defineConfig({
  base: process.env.NETLIFY ? "/" : "/Mylar-Monkey/",
  plugins: [react()],
});
