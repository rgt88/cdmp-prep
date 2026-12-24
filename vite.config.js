import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" membuat semua path aset relatif, sehingga build yang sama berjalan di
// GitHub Pages (/nama-repo/), Vercel, Cloudflare Pages, maupun server lokal tanpa diubah.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
