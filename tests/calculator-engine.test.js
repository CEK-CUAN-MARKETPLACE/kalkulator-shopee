const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { calculateSingleProduct, allocateOrderFee, calculateMultiProductOrder } = require("../calculator-engine.js");

test("kalkulasi dasar mencapai target setelah pembulatan", () => {
  const result = calculateSingleProduct({
    hpp: 40000, discount: 0, targetPercent: 50,
    adminPercent: 24.5, shippingPercent: 0, promoPercent: 0,
    otherPercent: 0, orderFee: 1250, roundingStep: 1000
  });
  assert.equal(result.sellingPrice, 82000);
  assert.equal(result.discountedPrice, 82000);
  assert.equal(result.netProfit, 20660);
  assert.equal(result.targetProfit, 20000);
  assert.equal(result.targetAchieved, true);
});

test("diskon penjual ditambahkan ke harga tampil dan mengurangi dasar potongan", () => {
  const result = calculateSingleProduct({
    hpp: 40000, discount: 10000, targetPercent: 50,
    adminPercent: 24.5, orderFee: 1250, roundingStep: 1000
  });
  assert.equal(result.sellingPrice, 92000);
  assert.equal(result.discountedPrice, 82000);
  assert.equal(result.netProfit, 20660);
});

test("HPP nol atau kosong ditolak agar tidak menghasilkan profit palsu", () => {
  assert.throws(() => calculateSingleProduct({
    hpp: 0, orderFee: 1250, roundingStep: 1000
  }), /HPP per unit harus lebih dari Rp0/);
  assert.throws(() => calculateSingleProduct({
    hpp: "", orderFee: 1250, roundingStep: 1000
  }), /HPP per unit harus lebih dari Rp0/);
});

test("total biaya persentase 100% atau lebih ditolak", () => {
  assert.throws(() => calculateSingleProduct({
    hpp: 40000, adminPercent: 70, shippingPercent: 30,
    orderFee: 1250, roundingStep: 1000
  }), /kurang dari 100%/);
});

test("input negatif dan pembulatan nol ditolak", () => {
  assert.throws(() => calculateSingleProduct({ hpp: 40000, discount: -1 }), /Diskon penjual/);
  assert.throws(() => calculateSingleProduct({ hpp: 40000, roundingStep: 0 }), /Pembulatan harga/);
});

test("biaya proses pesanan dialokasikan sesuai contoh tiga produk", () => {
  const result = allocateOrderFee([
    { unitNetPrice: 8000, quantity: 1 },
    { unitNetPrice: 16000, quantity: 2 },
    { unitNetPrice: 20000, quantity: 2 }
  ], 1250);
  assert.deepEqual(result.map(item => item.allocatedFee), [125, 500, 625]);
  assert.equal(result.reduce((sum, item) => sum + item.allocatedFee, 0), 1250);
});

test("alokasi biaya selalu tepat sama dengan biaya proses pesanan", () => {
  const result = allocateOrderFee([
    { unitNetPrice: 11333, quantity: 3 },
    { unitNetPrice: 7999, quantity: 2 },
    { unitNetPrice: 5500, quantity: 7 }
  ], 1250);
  assert.equal(result.reduce((sum, item) => sum + item.allocatedFee, 0), 1250);
});

test("alokasi menolak kuantitas nol dan pesanan tanpa nilai", () => {
  assert.throws(() => allocateOrderFee([{ unitNetPrice: 1000, quantity: 0 }], 1250), /Kuantitas/);
  assert.throws(() => allocateOrderFee([{ unitNetPrice: 0, quantity: 1 }], 1250), /Total nilai bersih/);
});

test("simulasi multi-produk membagi Rp1.250 sesuai proporsi nilai bersih SKU", () => {
  const result = calculateMultiProductOrder([
    { name: "Produk A", hpp: 4000, sellingPrice: 10000, discount: 2000, quantity: 1, ratePercent: 0 },
    { name: "Produk B", hpp: 8000, sellingPrice: 20000, discount: 4000, quantity: 2, ratePercent: 0 },
    { name: "Produk C", hpp: 15000, sellingPrice: 30000, discount: 10000, quantity: 2, ratePercent: 0 }
  ], 1250);
  assert.deepEqual(result.lines.map(line => line.allocatedOrderFee), [125, 500, 625]);
  assert.equal(result.summary.allocatedOrderFee, 1250);
  assert.equal(result.summary.salesValue, 80000);
  assert.equal(result.summary.totalCost, 50000);
  assert.equal(result.summary.netProfit, 28750);
});

test("simulasi multi-produk menghitung potongan persentase dan profit tiap SKU", () => {
  const result = calculateMultiProductOrder([
    { name: "Produk A", hpp: 4000, sellingPrice: 10000, discount: 2000, quantity: 1, ratePercent: 10 },
    { name: "Produk B", hpp: 8000, sellingPrice: 20000, discount: 4000, quantity: 2, ratePercent: 5 }
  ], 1250);
  assert.equal(result.summary.allocatedOrderFee, 1250);
  assert.equal(result.lines.reduce((sum, line) => sum + line.percentageFee, 0), result.summary.percentageFee);
  assert.equal(result.lines.reduce((sum, line) => sum + line.netProfit, 0), result.summary.netProfit);
});

test("simulasi multi-produk menolak diskon di atas harga jual dan tarif 100%", () => {
  assert.throws(() => calculateMultiProductOrder([
    { name: "Salah diskon", hpp: 1000, sellingPrice: 10000, discount: 11000, quantity: 1, ratePercent: 0 }
  ], 1250), /tidak boleh melebihi harga jual/);
  assert.throws(() => calculateMultiProductOrder([
    { name: "Tarif", hpp: 1000, sellingPrice: 10000, discount: 0, quantity: 1, ratePercent: 100 }
  ], 1250), /kurang dari 100%/);
});

test("skrip inline halaman web memiliki sintaks JavaScript valid", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
    .map(match => match[1])
    .filter(script => script.trim().length > 0);
  assert.ok(scripts.length > 0, "Halaman harus memiliki skrip inline");
  scripts.forEach(script => new vm.Script(script));
});

test("referensi aset PWA pada root proyek tersedia", () => {
  const root = path.join(__dirname, "..");
  for (const asset of ["manifest.webmanifest", "sw.js", "calculator-engine.js", "assets/icon.svg"]) {
    assert.equal(fs.existsSync(path.join(root, asset)), true, asset + " harus tersedia");
  }
});

test("service worker dapat diparse tanpa kesalahan sintaks", () => {
  const serviceWorker = fs.readFileSync(path.join(__dirname, "../sw.js"), "utf8");
  new vm.Script(serviceWorker);
});

test("biaya proses hanya sekali untuk satu pesanan dengan beberapa unit produk sama", () => {
  const result = calculateSingleProduct({
    hpp: 40000, quantity: 2, discount: 0, targetPercent: 50,
    adminPercent: 24.5, orderFee: 1250, roundingStep: 1000
  });
  assert.equal(result.sellingPrice, 81000);
  assert.equal(result.salesValue, 162000);
  assert.equal(result.percentageFee, 39690);
  assert.equal(result.netProceeds, 121060);
  assert.equal(result.totalCost, 80000);
  assert.equal(result.netProfit, 41060);
  assert.equal(result.targetProfit, 40000);
});

test("script build dapat diparse dan menggunakan output dist", () => {
  const buildScript = fs.readFileSync(path.join(__dirname, "../scripts/build.js"), "utf8");
  assert.match(buildScript, /const output = path\.join\(root, "dist"\)/);
  new vm.Script(buildScript);
});

test("urutan aplikasi dimulai dari pengaturan toko dan nomor bagian berurutan", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const markers = [
    "01 — Pengaturan toko",
    "02 — Data produk",
    "03 — Biaya marketplace",
    "04 — Hasil perhitungan",
    "05 — Simulasi pesanan"
  ];
  const positions = markers.map(marker => html.indexOf(marker));
  assert.ok(positions.every(position => position >= 0), "Semua bagian bernomor harus tersedia");
  for (let index = 1; index < positions.length; index++) {
    assert.ok(positions[index - 1] < positions[index], "Urutan bagian harus menaik dari 01 sampai 05");
  }
  assert.ok(html.indexOf('id="profileCard"') < positions[1]);
});

test("form pengaturan toko memakai tipe penjual khusus untuk setiap marketplace", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const requiredLabels = [
    "Penjual Non-Star",
    "Penjual Star",
    "Penjual Star+",
    "Penjual Shopee Mall",
    "Marketplace / Non-Mall",
    "Mall",
    "Marketplace Seller / Non-LazMall",
    "LazMall Seller",
    "Merchant / Seller",
    "Blibli Official Store"
  ];
  for (const label of requiredLabels) {
    assert.ok(html.includes(label), "Label tipe penjual harus tersedia: " + label);
  }
  assert.ok(html.includes("function renderPlatform("), "Status harus dirender menurut marketplace");
  assert.ok(html.includes("firstProductUploadDate"), "Shopee harus mencatat tanggal upload produk pertama");
  assert.ok(html.includes("tokopediaIntegration"), "Tokopedia harus membedakan akun terintegrasi dan non-terintegrasi");
  assert.ok(html.includes("lazadaSellerOrigin"), "Lazada harus membedakan seller lokal dan cross-border");
  assert.ok(html.includes("blibliFulfillment"), "Blibli harus memisahkan metode fulfillment dari status toko");
});

test("panduan biaya menyebut perubahan tarif TikTok Shop dan Tokopedia 22 Desember 2026", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  assert.ok(html.includes("22 Desember 2026"));
  assert.ok(html.includes("Mall Service Fee 1,8%"));
  assert.ok(html.includes("Rp60.000/item"));
});

test("label biaya dan catatan pajak berubah/terpisah sesuai marketplace", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  assert.ok(html.includes("Komisi Dinamis (%)"));
  assert.ok(html.includes("Gratis Ongkir XTRA (%)"));
  assert.ok(html.includes("Free Shipping Max (%)"));
  assert.ok(html.includes("Komisi / biaya layanan merchant (%)"));
  assert.ok(html.includes('id="profileTaxInfo"'));
  assert.ok(html.includes("PPh 22 marketplace adalah pemungutan pajak terpisah"));
});
