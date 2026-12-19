"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const appFiles = [
  "index.html",
  "preview-v2.html",
  "panduan.html",
  "manifest.webmanifest",
  "sw.js",
  "assets/icon.svg",
  "marketplace-fees-2026-11-25.json",
  "data/fee-database-status-2026-12-14.json",
  "data/shopee-supplemental-categories-secondary-2026-12-14.json",
  "data/tiktok-tokopedia-platform-commission-official-2026-05-18.json",
  "data/tiktok-tokopedia-dynamic-commission-2026-09-16.json",
  "produk-01-shopee/index.html",
  "produk-01-shopee/calculator-core.mjs",
  "produk-01-shopee/data/shopee-rates.json",
  "produk-01-shopee/panduan.html",
  "produk-01-shopee/MULAI-DI-SINI.md",
  "produk-01-shopee/KETENTUAN-PENGGUNAAN.md",
  "produk-01-shopee/bonus/template-pembukuan-seller.csv",
  "produk-01-shopee/bonus/template-simulasi-sku.csv",
  "produk-01-shopee/bonus/checklist-optimasi-shopee.csv",
  "produk-01-shopee/bonus/template-listing-shopee.csv",
  "produk-01-shopee/bonus/bank-hook-konten-seller.md",
  "produk-02-tiktok-shop/index.html",
  "produk-02-tiktok-shop/calculator-core.mjs",
  "produk-02-tiktok-shop/panduan.html",
  "produk-03-uang-usaha/index.html",
  "produk-04-affiliate-tracker/index.html",
  "produk-05-seller-financial-management/index.html",
  "produk-05-seller-financial-management/panduan.html",
  "produk-05-seller-financial-management/bonus/template-daftar-hpp-seller.csv"
];

for (const relativePath of appFiles) {
  const absolutePath = path.join(root, relativePath);
  if (!fs.existsSync(absolutePath) || !fs.statSync(absolutePath).isFile()) {
    throw new Error("File aplikasi wajib tidak ditemukan: " + relativePath);
  }
}

for (const relativePath of [
  "marketplace-fees-2026-11-25.json",
  "data/fee-database-status-2026-12-14.json",
  "data/shopee-supplemental-categories-secondary-2026-12-14.json",
  "data/tiktok-tokopedia-platform-commission-official-2026-05-18.json",
  "data/tiktok-tokopedia-dynamic-commission-2026-09-16.json",
  "produk-01-shopee/data/shopee-rates.json"
]) {
  JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

fs.rmSync(output, { recursive: true, force: true });
for (const relativePath of appFiles) {
  const source = path.join(root, relativePath);
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

console.log("Build CEK CUAN selesai. " + appFiles.length + " file aplikasi, panduan, dan bonus disalin ke dist/.");
