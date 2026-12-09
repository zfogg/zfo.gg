import { defineConfig } from "vite-plus";
import react from "@vitejs/plugin-react";
import sitemap from "vite-plugin-sitemap";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { getBuildCommit } from "./scripts/commit-sha.mjs";

const commit = getBuildCommit();
console.log("[vite.config.js] Commit SHA:", commit.sha);

const __dirname = dirname(fileURLToPath(import.meta.url));
const nodeModulesPath = resolve(__dirname, "../node_modules");
const staging = process.env.ZFO_BUILD_STAGING === "1";
const outDir = staging ? ".build/bundle" : "dist";

// https://vite.dev/config/
export default defineConfig({
  define: {
    __COMMIT_SHA__: JSON.stringify(commit.sha),
  },
  preview: {
    middlewareMode: false,
  },
  build: {
    outDir,
    copyPublicDir: !staging,
    rollupOptions: {
      external: ["liquidfun-wasm", /^liquidfun-wasm\//],
    },
  },
  optimizeDeps: {
    exclude: ["liquidfun-wasm"],
  },
  server: {
    fs: {
      allow: [".", nodeModulesPath],
    },
  },
  plugins: [
    react(),
    sitemap({
      outDir,
      lastmod: commit.date,
      hostname: "https://zfo.gg",
      dynamicRoutes: [
        "/call-me",
        "/bitcoin",
        "/thing/gravity",
        "/thing/colorshifter",
        "/thing/erosion",
        "/thing/stressgraph",
      ],
    }),
  ],
});
