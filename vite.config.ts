import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/FORM27/" : "/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg"],
      manifest: {
        name: "FORM27 — Tu proceso, a tu ritmo",
        short_name: "FORM27",
        description: "Nutrición flexible, entrenamiento y progreso sostenible.",
        theme_color: "#101014",
        background_color: "#101014",
        display: "standalone",
        start_url: "/FORM27/",
        scope: "/FORM27/",
        icons: [{ src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }]
      }
    })
  ]
});
