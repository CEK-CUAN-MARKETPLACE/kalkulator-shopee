const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "produk-01-shopee", "index.html"), "utf8");
const data = JSON.parse(fs.readFileSync(path.join(root, "produk-01-shopee", "data", "shopee-rates.json"), "utf8"));

test("beginner-facing calculator asks only for product category, selling price, and HPP as core inputs", () => {
  for (const id of ["categorySearch", "price", "hpp"]) {
    assert.ok(html.includes(`id="${id}"`), `missing required input: ${id}`);
  }
  assert.ok(html.includes("Cek cuan satu produk"));
  assert.ok(html.includes("Biaya tambahan (opsional)"));
  assert.ok(html.includes("Pengaturan toko & program (atur sekali)"));
});

test("public UI uses Shopee as a platform reference and makes non-affiliation clear", () => {
  assert.ok(html.includes("https://upload.wikimedia.org/wikipedia/commons/f/fe/Shopee.svg"));
  assert.ok(html.includes('alt="Logo Shopee"'));
  assert.ok(html.includes("UNTUK SELLER"));
  assert.ok(html.includes("bukan aplikasi resmi atau afiliasi Shopee"));
});

test("normal seller flow has no date inputs or internal product sequence label", () => {
  assert.equal(/<input[^>]+type="date"/i.test(html), false);
  assert.equal(/tanggal upload pertama/i.test(html), false);
  assert.equal(/Produk\s*01/i.test(html), false);
});

test("small product update area contains no fabricated customer count or testimonials", () => {
  assert.ok(html.includes("KABAR CEK CUAN"));
  assert.ok(html.includes("pencarian subkategori"));
  assert.ok(html.includes("Panduan singkat"));
  assert.ok(html.includes('href="./panduan.html"'));
  assert.equal(html.includes("ridwanpangestu0706"), false);
  assert.equal(/\b\d+[,.]?\d*\s*(seller|pengguna|pembeli)\b/i.test(html), false);
  assert.equal(/dipakai oleh\s+\d+/i.test(html), false);
});

test("visual identity uses readable typography, calm palette and a responsive decorative hero mark", () => {
  assert.ok(html.includes("Plus Jakarta Sans"));
  assert.ok(html.includes("--pine:#174247"));
  assert.ok(html.includes("prefers-reduced-motion"));
  assert.ok(html.includes('class="hero-art"'));
});

test("guide page matches the compact store setup and refreshed brand style", () => {
  const guide = fs.readFileSync(path.join(root, "produk-01-shopee", "panduan.html"), "utf8");
  assert.ok(guide.includes("Plus Jakarta Sans"));
  assert.ok(guide.includes("Reguler</b> untuk toko Non-Star, Star, atau Star+"));
  assert.ok(guide.includes("Kembali ke kalkulator"));
  assert.equal(guide.includes("ridwanpangestu0706"), false);
});

test("navy dark theme is the default, with a saved light/dark preference on the calculator and guide", () => {
  const guide = fs.readFileSync(path.join(root, "produk-01-shopee", "panduan.html"), "utf8");
  assert.ok(html.includes('<html lang="id" data-theme="dark">'));
  assert.ok(html.includes('id="themeToggle"'));
  assert.ok(html.includes('localStorage.getItem("cekCuanTheme")'));
  assert.ok(html.includes('localStorage.setItem("cekCuanTheme", next)'));
  assert.ok(html.includes(':root[data-theme="dark"] .panel'));
  assert.ok(html.includes(':root[data-theme="dark"] .profit-box'));
  assert.ok(html.includes('themeMeta.setAttribute("content"'));
  assert.ok(guide.includes('<html lang="id" data-theme="dark">'));
  assert.ok(guide.includes('id="themeToggle"'));
  assert.ok(guide.includes('localStorage.setItem("cekCuanTheme",next)'));
  assert.ok(guide.includes(':root[data-theme="dark"] .card'));
});

test("category database is labelled partial secondary reference and is packaged with meaningful rows", () => {
  assert.equal(data.metadata.status, "secondary_reference_partial_coverage");
  assert.equal(data.rows.length, 312);
  assert.equal(data.metadata.uniqueCategorySubcategoryPaths, 276);
  assert.ok(html.includes("./data/shopee-rates.json"));
  assert.ok(html.includes("./calculator-core.mjs"));
});

test("beginner flow clearly tells users to select a category suggestion before expecting an admin rate", () => {
  assert.ok(html.includes('id="databaseStatus"'));
  assert.ok(html.includes("pilih salah satu saran untuk menampilkan tarif admin"));
});

test("category search remains usable with a manual category when the reference database cannot load", () => {
  assert.ok(html.includes("Lanjutkan dengan kategori manual"));
  assert.ok(html.includes("Isi tarif administrasi sesuai Seller Centre."));
  assert.ok(html.includes('new URL("./data/shopee-rates.json", document.baseURI)'));
  assert.ok(html.includes('cache: "no-store"'));
});

test("runtime script errors produce a visible status instead of silently leaving the calculator idle", () => {
  assert.ok(html.includes('window.addEventListener("error"'));
  assert.ok(html.includes("Aplikasi mengalami kendala saat memuat kalkulator."));
});