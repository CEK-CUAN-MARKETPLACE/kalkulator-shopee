"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const readJson = (relativePath) => JSON.parse(read(relativePath));
const page = read("index.html");
const script = [...page.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim().length > 0)
  .join("\n");

const requiredDataFiles = [
  "marketplace-fees-2026-11-25.json",
  "data/shopee-supplemental-categories-secondary-2026-12-14.json",
  "data/tiktok-tokopedia-platform-commission-official-2026-05-18.json",
  "data/tiktok-tokopedia-dynamic-commission-2026-09-16.json"
];

test("halaman utama adalah produk V2 yang sama dengan URL V2 lama, bukan halaman kalkulator lama", () => {
  assert.equal(page, read("preview-v2.html"));
  assert.match(page, /<title>CEK CUAN MARKETPLACE<\/title>/);
  assert.match(page, /APLIKASI SELLER · VERSI 1\.0/);
  assert.doesNotMatch(page, /PREVIEW V2|REVIEW ONLY|Tidak mengubah aplikasi utama/);
});

test("skrip kalkulator V2 memiliki sintaks JavaScript valid", () => {
  assert.ok(script.length > 10000, "Logika kalkulator utama harus ada di halaman produk");
  new vm.Script(script);
});

test("halaman V2 memuat database kategori yang digunakan saat boot", () => {
  for (const file of requiredDataFiles) {
    assert.ok(page.includes("./" + file), "Referensi database hilang: " + file);
    assert.ok(fs.existsSync(path.join(root, file)), "File database tidak ada: " + file);
    assert.doesNotThrow(() => readJson(file), "JSON harus valid: " + file);
  }
});

test("database Shopee utama tetap diberi status sumber sekunder, tidak diklaim resmi", () => {
  const data = readJson("marketplace-fees-2026-11-25.json");
  assert.equal(data.metadata.status, "secondary_reference_snapshot");
  assert.equal(data.shopee.length, 312);
  assert.equal(data.metadata.counts.shopee, 312);
});

test("112 kategori tambahan Shopee hanya untuk pencarian dan wajib tarif manual", () => {
  const data = readJson("data/shopee-supplemental-categories-secondary-2026-12-14.json");
  assert.equal(data.rows.length, 112);
  for (const row of data.rows) {
    assert.equal(row.autoFillAllowed, false);
    assert.equal(row.manualRateRequired, true);
    assert.equal(row.adminPercent, null);
    assert.equal(row.mallAdminPercent, null);
  }
});

test("tabel komisi Platform resmi memiliki 1.105 baris dan tidak melampaui masa berlakunya", () => {
  const data = readJson("data/tiktok-tokopedia-platform-commission-official-2026-05-18.json");
  assert.equal(data.rows.length, 1105);
  assert.equal(data.metadata.categoryRowCount, 1105);
  assert.equal(data.metadata.platformCommissionEffectiveFrom, "2026-05-18");
  assert.equal(data.metadata.platformCommissionScheduleValidThrough, "2026-12-21");
  assert.equal(data.metadata.announcedNextChangeDate, "2026-12-22");
  assert.ok(data.metadata.scenarioColumnSchema.status.includes("manual header interpretation required"));
  for (const row of data.rows) {
    assert.ok(Number.isFinite(row.marketplaceCommissionPercent));
    assert.ok(Number.isFinite(row.mallCommissionPercent));
    assert.equal(row.platformCommissionEffectiveUntil, "2026-12-21");
  }
});

test("komisi Dinamis resmi memiliki 30 kelompok dengan batas Rp60.000 per item", () => {
  const data = readJson("data/tiktok-tokopedia-dynamic-commission-2026-09-16.json");
  assert.equal(data.rates.length, 30);
  assert.equal(data.metadata.coverage_count, 30);
  assert.ok(data.rates.every(row => row.cap_idr_per_item === 60000));
  assert.ok(data.rates.every(row => Number.isFinite(row.dynamic_commission_percent)));
});

test("V2 menolak penggunaan tarif TikTok/Tokopedia lama mulai 22 Desember 2026", () => {
  assert.ok(script.includes('function dateRateExpired()'));
  assert.ok(script.includes('d>="2026-12-22"'));
  assert.ok(script.includes("Tarif lama tidak dipakai setelah 21 Desember 2026"));
  assert.ok(script.includes("Isi Komisi Platform, Komisi Dinamis, dan batas dinamis sesuai tarif baru Seller Center"));
});

test("V2 meminta tarif manual untuk Lazada dan kategori yang belum memiliki tarif pasti", () => {
  assert.ok(script.includes('return m==="Lazada"||dateRateExpired()||automaticRate(r)===null'));
  assert.ok(script.includes("Isi tarif baru dari Seller Center"));
  assert.ok(script.includes("Isi manual dari kontrak atau Seller Center"));
});

test("perhitungan memisahkan komisi Platform, Komisi Dinamis, logistik, dan pajak", () => {
  assert.ok(script.includes('add("Komisi Platform"'));
  assert.ok(script.includes('add("Komisi Dinamis"'));
  assert.ok(script.includes('add("Biaya layanan logistik"'));
  assert.ok(script.includes('const taxOn=checked("pph22On")'));
  assert.ok(script.includes("operatingProfit=sales-feeTotal-(hpp*qty)"));
});

test("perhitungan Shopee V2 memisahkan admin, XTRA, promo, Live, pre-order, dan biaya pesanan", () => {
  for (const component of [
    "Biaya administrasi",
    "Biaya Pembayaran Mall",
    "Gratis Ongkir XTRA",
    "Promo XTRA",
    "Promo XTRA+",
    "Shopee Live XTRA",
    "Layanan Pre-order",
    "Biaya proses pesanan"
  ]) assert.ok(script.includes(component), "Komponen Shopee hilang: " + component);
});

test("halaman produk mendaftar manifest dan service worker, serta menggunakan tanggal lokal perangkat", () => {
  assert.ok(page.includes('rel="manifest" href="./manifest.webmanifest"'));
  assert.ok(page.includes('navigator.serviceWorker.register("./sw.js")'));
  assert.ok(script.includes("function localDateValue()"));
  assert.ok(script.includes("value=localDateValue()"));
  assert.equal(script.includes("new Date().toISOString().slice(0,10)"), false);
});

test("service worker memakai cache V8 dan tidak memaksa unduh database marketplace besar saat instalasi", () => {
  const worker = read("sw.js");
  new vm.Script(worker);
  assert.match(worker, /cek-cuan-marketplace-v8/);
  assert.ok(worker.includes('"./marketplace-fees-2026-11-25.json"'));
  assert.ok(worker.includes('"./data/shopee-supplemental-categories-secondary-2026-12-14.json"'));
  assert.doesNotMatch(worker, /tiktok-tokopedia-platform-commission-official/);
  assert.doesNotMatch(worker, /tiktok-tokopedia-dynamic-commission/);
});

test("database TikTok Shop/Tokopedia dimuat setelah marketplace tersebut dipilih", () => {
  assert.match(page, /async function loadTikTokData\(\)/);
  assert.match(page, /if\(m==="TikTok Shop"\|\|m==="Tokopedia"\)loadTikTokData\(\)/);
  assert.match(page, /Optional Shopee search labels load after the calculator is already usable/);
});

test("build menyalin halaman V2 dan semua database yang dibutuhkan ke dist", () => {
  for (const file of requiredDataFiles.concat(["data/fee-database-status-2026-12-14.json", "index.html", "preview-v2.html", "manifest.webmanifest", "sw.js", "assets/icon.svg"])) {
    assert.ok(fs.existsSync(path.join(root, "dist", file)), "File belum masuk paket dist: " + file);
  }
  assert.equal(read("dist/index.html"), page);
  for (const file of requiredDataFiles.concat(["data/fee-database-status-2026-12-14.json"])) assert.doesNotThrow(() => readJson("dist/" + file));
});

test("metadata database menjelaskan produksi V2 tanpa menyatakan seluruh tarif sudah terverifikasi", () => {
  const status = readJson("data/fee-database-status-2026-12-14.json");
  assert.equal(status.production_touched, true);
  assert.equal(status.environment, "production-web-v1");
  assert.match(status.marketplaces.Shopee.status, /secondary estimates/);
  assert.match(status.marketplaces.Lazada.status, /partial/);
  assert.match(status.marketplaces.Blibli.status, /pending/);
});

function extractFunction(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "Fungsi " + name + " harus ada di aplikasi");
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}") {
      depth--;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error("Blok fungsi " + name + " tidak lengkap");
}

test("halaman utama menyediakan tautan langsung ke panduan pengguna", () => {
  assert.match(page, /href="\.\/panduan\.html"[^>]*>Panduan Pengguna/);
});

test("validasi UI menolak angka negatif dan angka yang melebihi batas input", () => {
  const helper = extractFunction(page, "collectNumericInputIssues");
  const fields = [
    { id: "hpp", value: "40000", disabled: false, labels: [{ textContent: "HPP" }], getAttribute: key => key === "min" ? "0" : null },
    { id: "discount", value: "-1", disabled: false, labels: [{ textContent: "Diskon penjual" }], getAttribute: key => key === "min" ? "0" : null },
    { id: "rate", value: "101", disabled: false, labels: [{ textContent: "Tarif komisi" }], getAttribute: key => key === "max" ? "100" : null },
    { id: "optional", value: "", disabled: false, labels: [], getAttribute: () => null }
  ];
  const context = { document: { querySelectorAll: () => fields } };
  vm.runInNewContext(helper + "; globalThis.collectIssuesForTest = collectNumericInputIssues;", context);
  const issues = context.collectIssuesForTest();
  assert.equal(issues.length, 2);
  assert.ok(issues.some(issue => issue.includes("Diskon penjual") && issue.includes("tidak boleh kurang")));
  assert.ok(issues.some(issue => issue.includes("Tarif komisi") && issue.includes("tidak boleh lebih")));
});

test("kalkulator menolak tanggal transaksi yang kosong sebelum memakai tarif berdasarkan tanggal", () => {
  const helper = extractFunction(page, "collectNumericInputIssues");
  const collector = extractFunction(page, "collectIssues");
  const context = {
    document: { querySelectorAll: () => [] },
    val: id => id === "dateUsed" ? "" : "",
    chosen: null,
    num: id => id === "hpp" ? 10000 : id === "qty" ? 1 : 0,
    checked: () => false,
    baseRate: () => 0,
    dateRateExpired: () => false,
    getDynamicRow: () => null,
    rateNumber: () => null,
    shopeeXtra: () => ({ rate: 0 })
  };
  vm.runInNewContext(helper + "\n" + collector + "; globalThis.issuesForTest = collectIssues();", context);
  assert.ok(context.issuesForTest.includes("Tanggal transaksi wajib diisi dengan tanggal yang valid."));
  context.val = id => id === "dateUsed" ? "2026-12-15" : "";
  context.chosen = {};
  vm.runInNewContext(helper + "\n" + collector + "; globalThis.issuesForTest = collectIssues();", context);
  assert.equal(context.issuesForTest.includes("Tanggal transaksi wajib diisi dengan tanggal yang valid."), false);
});


function evaluateShopeeEligibility() {
  const helperNames = [
    "isValidISODate",
    "addCalendarMonthsISO",
    "getShopeeNonStarEligibility"
  ];
  const source = helperNames.map(name => extractFunction(page, name)).join("\n");
  const context = {};
  vm.runInNewContext(source + ";globalThis.eligibilityForTest = getShopeeNonStarEligibility; globalThis.addMonthsForTest = addCalendarMonthsISO;", context);
  return context;
}

test("penjual Non-Star sebelum 1 Agustus 2026 dapat biaya proses gratis untuk pesanan ke-50", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-07-01",
    completedOrdersBefore: "49",
    transactionDate: "2026-12-15",
    sellerStatus: "Non-Star",
    adminFeeConfirmed: true
  });
  assert.equal(result.valid, true);
  assert.equal(result.currentOrderNumber, 50);
  assert.equal(result.processFeeFree, true);
  assert.equal(result.adminFeeFree, true);
  assert.equal(result.adminFreeThrough, "2027-01-01");
});

test("pembebasan admin 0% perlu konfirmasi Seller Centre, tetapi pembebasan biaya proses dihitung terpisah", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-07-01",
    completedOrdersBefore: "10",
    transactionDate: "2026-12-15",
    sellerStatus: "Non-Star",
    adminFeeConfirmed: false
  });
  assert.equal(result.eligibleForAdminFeeFree, true);
  assert.equal(result.adminFeeFree, false);
  assert.equal(result.processFeeFree, true);
});

test("pesanan ke-51 sudah tidak mendapat pembebasan biaya proses maupun admin", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-07-01",
    completedOrdersBefore: "50",
    transactionDate: "2026-12-15",
    sellerStatus: "Non-Star",
    adminFeeConfirmed: true
  });
  assert.equal(result.currentOrderNumber, 51);
  assert.equal(result.processFeeFree, false);
  assert.equal(result.adminFeeFree, false);
});

test("masa admin 6 bulan dapat berakhir lebih dulu meskipun pesanan belum mencapai 50", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-07-01",
    completedOrdersBefore: "10",
    transactionDate: "2027-01-02",
    sellerStatus: "Non-Star",
    adminFeeConfirmed: true
  });
  assert.equal(result.processFeeFree, true);
  assert.equal(result.eligibleForAdminFeeFree, false);
  assert.equal(result.adminFeeFree, false);
});

test("penjual dengan upload pertama pada atau setelah 1 Agustus 2026 tidak mendapat pengecualian baru-seller", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-08-01",
    completedOrdersBefore: "0",
    transactionDate: "2026-12-15",
    sellerStatus: "Non-Star",
    adminFeeConfirmed: true
  });
  assert.equal(result.processFeeFree, false);
  assert.equal(result.adminFeeFree, false);
});

test("pengecualian baru-seller hanya berlaku untuk status Non-Star", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-07-01",
    completedOrdersBefore: "0",
    transactionDate: "2026-07-15",
    sellerStatus: "Shopee Mall",
    adminFeeConfirmed: true
  });
  assert.equal(result.processFeeFree, false);
  assert.equal(result.adminFeeFree, false);
});

test("UI Shopee menyediakan input tanggal upload pertama, jumlah pesanan, konfirmasi admin, dan override XTRA", () => {
  assert.match(page, /id="shopeeFirstUpload"/);
  assert.match(page, /id="shopeeCompletedBefore"/);
  assert.match(page, /id="shopeeAdminExemptionConfirmed"/);
  assert.match(page, /id="shopeeXtraRateManual"/);
  assert.match(page, /currentShopeeNonStarEligibility\(\)/);
  assert.match(page, /eligibleForProcessFeeFree/);
});


test("hasil menolak admin 0% jika checkbox dikonfirmasi tetapi batas 6 bulan atau 50 pesanan sudah lewat", () => {
  const context = evaluateShopeeEligibility();
  const result = context.eligibilityForTest({
    firstUploadDate: "2026-07-01",
    completedOrdersBefore: "50",
    transactionDate: "2026-12-15",
    sellerStatus: "Non-Star",
    adminFeeConfirmed: true
  });
  assert.equal(result.eligibleForAdminFeeFree, false);
  assert.equal(result.adminFeeFree, false);
  assert.equal(result.processFeeFree, false);
});

test("XTRA override 0% tetap ditampilkan sebagai baris biaya bernilai nol", () => {
  assert.match(page, /if\(x\.rate===0\)rows\.push/);
  assert.match(page, /Tarif 0% dari override Seller Centre/);
});


function evaluateShopeeFeeBreakdown(eligibility) {
  const calculator = extractFunction(page, "feeBreakdown");
  const values = {
    market: "Shopee",
    seller: "Non-Star",
    qty: "1",
    hpp: "10000",
    discount: "0",
    shopeePromoType: "none",
    logisticsCost: "0",
    otherFixedCost: "0",
    commissionSaving: "0"
  };
  const context = {
    val: id => values[id] ?? "",
    num: id => Number(values[id] ?? 0),
    checked: () => false,
    baseRate: () => 10,
    currentShopeeNonStarEligibility: () => eligibility,
    money: n => "Rp" + Math.round(n || 0).toLocaleString("id-ID"),
    pct: n => Number(n || 0).toLocaleString("id-ID") + "%"
  };
  vm.runInNewContext(calculator + ";globalThis.calculateFeeForTest=feeBreakdown;", context);
  return context.calculateFeeForTest(20000);
}

test("Shopee fee breakdown independently applies admin and first-50 process exemptions", () => {
  const bothFree = evaluateShopeeFeeBreakdown({adminFeeFree:true,processFeeFree:true});
  assert.equal(bothFree.feeTotal, 0);
  assert.equal(bothFree.profit, 10000);
  assert.ok(bothFree.rows.some(row => row.name === "Biaya administrasi" && row.amount === 0));
  assert.ok(bothFree.rows.some(row => row.name === "Biaya proses pesanan" && row.amount === 0));

  const adminCharged = evaluateShopeeFeeBreakdown({adminFeeFree:false,processFeeFree:true});
  assert.equal(adminCharged.feeTotal, 2000);
  assert.ok(!adminCharged.rows.some(row => row.name === "Biaya proses pesanan" && row.amount > 0));

  const bothCharged = evaluateShopeeFeeBreakdown({adminFeeFree:false,processFeeFree:false});
  assert.equal(bothCharged.feeTotal, 3250);
  assert.ok(bothCharged.rows.some(row => row.name === "Biaya proses pesanan" && row.amount === 1250));
});
