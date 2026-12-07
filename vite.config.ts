import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://tishara.github.io/Mylar-Monkey/ (case-sensitive)
export default defineConfig({
  base: "/Mylar-Monkey/",
  plugins: [react()],
});
