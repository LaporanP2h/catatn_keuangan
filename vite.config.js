import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function copyRootPwaAssets() {
  return {
    name: "copy-root-pwa-assets",
    apply: "build",
    closeBundle() {
      const files = [
        "manifest.webmanifest",
        "sw.js",
        "icon-192.png",
        "icon-512.png",
        "icon-maskable-512.png"
      ];
      for (const file of files) {
        const source = resolve(process.cwd(), file);
        const destination = resolve(process.cwd(), "dist", file);
        if (!existsSync(source)) throw new Error(`PWA asset tidak ditemukan: ${file}`);
        copyFileSync(source, destination);
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), copyRootPwaAssets()]
});
