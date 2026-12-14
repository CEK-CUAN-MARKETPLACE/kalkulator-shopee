"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");

// The production app is the reviewed V2 page. Keep every JSON source it loads
// beside the app so GitHub Pages, Netlify, and Cloudflare Workers serve the
// same dataset rather than a UI with missing category data.
const productionFiles = [
  "index.html",
  "preview-v2.html",
  "panduan.html",
  "manifest.webmanifest",
  "sw.js",
  "assets/icon.svg",
  "marketplace-fees-2026-11-25.json",
  "data/shopee-supplemental-categories-secondary-2026-12-14.json",
  "data/tiktok-tokopedia-platform-commission-official-2026-05-18.json",
  "data/tiktok-tokopedia-dynamic-commission-2026-09-16.json"
];

for (const relativePath of productionFiles) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) {
    throw new Error("File produksi wajib tidak ditemukan: " + relativePath);
  }
}

fs.rmSync(output, { recursive: true, force: true });

for (const relativePath of productionFiles) {
  const source = path.join(root, relativePath);
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

console.log("Build CEK CUAN MARKETPLACE V2 selesai. File app dan semua database masuk ke dist/.");
