import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" keeps asset paths relative, so dist/ works on Vercel, Netlify or a GitHub Pages subpath.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
