"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const requiredFiles = [
  "index.html",
  "calculator-engine.js",
  "manifest.webmanifest",
  "sw.js",
  "assets/icon.svg"
];

for (const relativePath of requiredFiles) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) {
    throw new Error("File aplikasi wajib tidak ditemukan: " + relativePath);
  }
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(path.join(output, "assets"), { recursive: true });

for (const relativePath of requiredFiles) {
  const source = path.join(root, relativePath);
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

console.log("Build CEK CUAN MARKETPLACE selesai. Output: dist/");
