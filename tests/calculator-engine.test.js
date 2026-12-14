const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { calculateSingleProduct, allocateOrderFee, calculateMultiProductOrder, calculateShopeeSingleProduct, calculateShopeeAtPrice, getShopeeXtraRule } = require("../calculator-engine.js");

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

test("Gratis Ongkir XTRA Non-Mall memakai tarif baru mulai 1 Desember 2026", () => {
  const regular = getShopeeXtraRule({
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    xtraClass: "F", productSize: "regular"
  });
  const special = getShopeeXtraRule({
    sellerStatus: "Star+", transactionDate: "2026-12-14",
    xtraClass: "F", productSize: "special"
  });
  assert.equal(regular.ratePercent, 9.5);
  assert.equal(regular.capPerUnit, 60000);
  assert.equal(special.ratePercent, 11.5);
  assert.equal(special.capPerUnit, 80000);
});

test("Gratis Ongkir XTRA Shopee Mall baru berubah mulai 1 Januari 2027", () => {
  const before = getShopeeXtraRule({
    sellerStatus: "Shopee Mall", transactionDate: "2026-12-31",
    xtraClass: "H", productSize: "regular"
  });
  const after = getShopeeXtraRule({
    sellerStatus: "Shopee Mall", transactionDate: "2027-01-01",
    xtraClass: "H", productSize: "regular"
  });
  assert.equal(before.ratePercent, 8);
  assert.equal(before.capPerUnit, 40000);
  assert.equal(before.effective, false);
  assert.equal(after.ratePercent, 11);
  assert.equal(after.capPerUnit, 60000);
  assert.equal(after.effective, true);
});

test("Gratis Ongkir XTRA dibatasi per unit produk, bukan satu kali per pesanan", () => {
  const result = calculateShopeeAtPrice({
    hpp: 100000, quantity: 2, discount: 0, targetPercent: 0,
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: true, xtraClass: "H", productSize: "special",
    preorderEligible: false, manualFeePerUnit: 0, manualFeePerOrder: 0
  }, 1000000);
  assert.equal(result.xtraRule.ratePercent, 13);
  assert.equal(result.xtraFeePerUnit, 80000);
  assert.equal(result.xtraFee, 160000);
});

test("Biaya Pembayaran Shopee Mall 1,8% dibatasi Rp50.000 per kuantitas", () => {
  const result = calculateShopeeAtPrice({
    hpp: 100000, quantity: 2, discount: 0, targetPercent: 0,
    sellerStatus: "Shopee Mall", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250, mallPaymentPercent: 1.8,
    xtraJoined: false, preorderEligible: false,
    manualFeePerUnit: 0, manualFeePerOrder: 0
  }, 5000000);
  assert.equal(result.mallPaymentFeePerUnit, 50000);
  assert.equal(result.mallPaymentFee, 100000);
});

test("Shopee mengenakan admin Non-Star untuk semua pesanan dan biaya proses Rp1.250 per transaksi selesai", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, discount: 0, targetPercent: 0,
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    // Legacy profile fields are deliberately ignored; they no longer create exemptions.
    firstProductUploadDate: "2026-07-15", completedOrders: 0,
    adminPercent: 9, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: false, preorderEligible: false
  }, 20000);
  assert.equal(result.adminPercent, 9);
  assert.equal(result.adminFee, 1800);
  assert.equal(result.orderProcessingFee, 1250);
  assert.equal(Object.hasOwn(result, "adminExempt"), false);
  assert.equal(Object.hasOwn(result, "orderProcessingExempt"), false);
  assert.equal(Object.hasOwn(result, "exemptions"), false);
});

test("kalkulator Shopee mencari harga jual dengan XTRA dan biaya admin yang terpisah", () => {
  const result = calculateShopeeSingleProduct({
    hpp: 40000, quantity: 1, discount: 0, targetPercent: 50,
    roundingStep: 1000, sellerStatus: "Non-Star",
    transactionDate: "2026-12-14",
    adminPercent: 9, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250, xtraJoined: true,
    xtraClass: "F", productSize: "regular",
    preorderEligible: false, manualFeePerUnit: 0, manualFeePerOrder: 0
  });
  assert.equal(result.sellingPrice, 76000);
  assert.equal(result.adminFee, 6840);
  assert.equal(result.xtraFee, 7220);
  assert.equal(result.orderProcessingFee, 1250);
  assert.equal(result.netProfit, 20690);
  assert.equal(result.targetAchieved, true);
});

test("biaya Pre-order dan biaya program manual ditampilkan sebagai komponen terpisah", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 2, discount: 1000, targetPercent: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: false, preorderEligible: true, preorderPercent: 3,
    manualFeePerUnit: 500, manualFeePerOrder: 750
  }, 20000);
  assert.equal(result.baseTotal, 38000);
  assert.equal(result.preorderFee, 1140);
  assert.equal(result.manualProgramFee, 1750);
  assert.equal(result.orderProcessingFee, 1250);
});

test("Promo XTRA dan XTRA+ punya tarif serta batas maksimum per kuantitas", () => {
  const base = {
    hpp: 100000, quantity: 2, discount: 0, targetPercent: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250, xtraJoined: false,
    preorderEligible: false, manualFeePerUnit: 0, manualFeePerOrder: 0
  };
  const promo = calculateShopeeAtPrice({
    ...base, promoXtraJoined: true, promoXtraPlusJoined: false
  }, 2000000);
  const promoPlus = calculateShopeeAtPrice({
    ...base, promoXtraJoined: false, promoXtraPlusJoined: true
  }, 2000000);
  assert.equal(promo.promoXtraFeePerUnit, 60000);
  assert.equal(promo.promoXtraFee, 120000);
  assert.equal(promoPlus.promoXtraPlusFeePerUnit, 80000);
  assert.equal(promoPlus.promoXtraPlusFee, 160000);
});

test("admin Shopee selalu harus dikonfirmasi sudah diperiksa di Seller Centre", () => {
  const base = {
    hpp: 10000, quantity: 1, discount: 0, targetPercent: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 9, adminRateConfirmed: false, orderFee: 1250
  };
  assert.throws(() => calculateShopeeAtPrice(base, 20000), /Konfirmasi bahwa tarif administrasi/);
  const confirmed = calculateShopeeAtPrice({...base, adminRateConfirmed: true}, 20000);
  assert.equal(confirmed.adminFee, 1800);
});

test("Live XTRA, Video XTRA, SPayLater dan affiliate hanya dihitung bila pesanan memenuhi syarat", () => {
  const base = {
    hpp: 10000, quantity: 2, discount: 0, targetPercent: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: false, preorderEligible: false
  };
  const result = calculateShopeeAtPrice({
    ...base,
    liveXtraEligible: true, liveXtraPercent: 3, liveXtraCapPerUnit: 20000,
    videoXtraEligible: true, videoXtraPercent: 2, videoXtraCapPerUnit: 20000,
    spaylaterEligible: true, spaylaterPercent: 2.5,
    affiliateEligible: true, affiliatePercent: 5
  }, 10000);
  assert.equal(result.liveXtraFee, 600);
  assert.equal(result.videoXtraFee, 400);
  assert.equal(result.spaylaterFee, 500);
  assert.equal(result.affiliateFee, 1000);
  const withoutAttribution = calculateShopeeAtPrice(base, 10000);
  assert.equal(withoutAttribution.liveXtraFee, 0);
  assert.equal(withoutAttribution.videoXtraFee, 0);
  assert.equal(withoutAttribution.spaylaterFee, 0);
  assert.equal(withoutAttribution.affiliateFee, 0);
});

test("Hemat Biaya Kirim dikenakan sekali per pesanan dan nilainya dapat disesuaikan", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 3, discount: 0, targetPercent: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: false, preorderEligible: false,
    shippingSavingsJoined: true, shippingSavingsFeePerOrder: 520
  }, 20000);
  assert.equal(result.shippingSavingsFee, 520);
  assert.equal(result.totalFee, 1770);
});

test("tarif XTRA khusus menggantikan tarif kelas dan menolak tarif tidak valid", () => {
  const rule = getShopeeXtraRule({
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    xtraClass: "F", productSize: "regular", rateOverride: "8.75"
  });
  assert.equal(rule.baseRatePercent, 9.5);
  assert.equal(rule.ratePercent, 8.75);
  assert.equal(rule.rateOverrideApplied, true);
  assert.throws(() => getShopeeXtraRule({
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    xtraClass: "F", productSize: "regular", rateOverride: "100"
  }), /kurang dari 100%/);
});

test("pesanan dengan kedua program Promo XTRA aktif ditolak untuk mencegah biaya dobel", () => {
  assert.throws(() => calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, discount: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, adminRateConfirmed: true,
    promoXtraJoined: true, promoXtraPlusJoined: true,
    xtraJoined: false, preorderEligible: false
  }, 20000), /Pilih salah satu/);
});

test("Shopee menolak hasil jika tarif administrasi belum dikonfirmasi", () => {
  assert.throws(() => calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 5,
    adminRateConfirmed: false, orderFee: 1250
  }, 20000), /sudah diperiksa di Seller Centre/);
});

test("Shopee tetap mengizinkan tarif administrasi 0% bila pengguna mengonfirmasi", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, orderFee: 1250
  }, 20000);
  assert.equal(result.adminFee, 0);
  assert.equal(result.adminRateConfirmed, true);
});

test("XTRA menolak kelas atau ukuran produk yang belum dipilih", () => {
  assert.throws(() => getShopeeXtraRule({
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    xtraClass: "", productSize: ""
  }), /Pilih ukuran produk/);
});

test("Program opsional tidak boleh menghitung tarif 0 tanpa nominal yang diisi", () => {
  const base = {
    hpp: 10000, quantity: 1, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, orderFee: 1250
  };
  assert.throws(() => calculateShopeeAtPrice({
    ...base, liveXtraEligible: true, liveXtraPercent: 0, liveXtraCapPerUnit: 20000
  }, 20000), /tarif dan batas Live XTRA/);
  assert.throws(() => calculateShopeeAtPrice({
    ...base, videoXtraEligible: true, videoXtraPercent: 0, videoXtraCapPerUnit: 20000
  }, 20000), /tarif dan batas Video XTRA/);
  assert.throws(() => calculateShopeeAtPrice({
    ...base, spaylaterEligible: true, spaylaterPercent: 0
  }, 20000), /tarif SPayLater/);
  assert.throws(() => calculateShopeeAtPrice({
    ...base, affiliateEligible: true, affiliatePercent: 0
  }, 20000), /komisi affiliate/);
  assert.throws(() => calculateShopeeAtPrice({
    ...base, shippingSavingsJoined: true, shippingSavingsFeePerOrder: 0
  }, 20000), /Program Hemat Biaya Kirim/);
});

test("Promo XTRA dan Promo XTRA+ tidak boleh dihitung bersamaan", () => {
  assert.throws(() => calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, orderFee: 1250,
    promoXtraJoined: true, promoXtraPlusJoined: true
  }, 20000), /Pilih salah satu/);
});

test("XTRA dapat memakai tarif override yang dimasukkan dari Seller Centre", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: true, xtraClass: "A", productSize: "regular",
    rateOverride: "7.25"
  }, 20000);
  assert.equal(result.xtraRule.baseRatePercent, 1.5);
  assert.equal(result.xtraRule.ratePercent, 7.25);
  assert.equal(result.xtraRule.rateOverrideApplied, true);
  assert.equal(result.xtraFee, 1450);
});

test("Live XTRA, Video XTRA, SPayLater, affiliate dan Hemat Biaya Kirim memakai nilai manual yang diisi", () => {
  const base = {
    hpp: 10000, quantity: 2, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, orderFee: 1250
  };
  const result = calculateShopeeAtPrice({
    ...base,
    liveXtraEligible: true, liveXtraPercent: 2, liveXtraCapPerUnit: 20000,
    videoXtraEligible: true, videoXtraPercent: 3, videoXtraCapPerUnit: 20000,
    spaylaterEligible: true, spaylaterPercent: 2.5,
    affiliateEligible: true, affiliatePercent: 5,
    shippingSavingsJoined: true, shippingSavingsFeePerOrder: 520
  }, 50000);
  assert.equal(result.liveXtraFee, 2000);
  assert.equal(result.videoXtraFee, 3000);
  assert.equal(result.spaylaterFee, 2500);
  assert.equal(result.affiliateFee, 5000);
  assert.equal(result.shippingSavingsFee, 520);
  assert.equal(result.affiliateVatFee, 550);
  assert.equal(result.totalFee,
    result.liveXtraFee + result.videoXtraFee + result.spaylaterFee +
    result.affiliateFee + result.affiliateVatFee +
    result.shippingSavingsFee + result.orderProcessingFee
  );
});

test("tanggal upload pertama dan jumlah pesanan lama tidak membebaskan biaya Non-Star", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, sellerStatus: "Non-Star",
    transactionDate: "2026-07-01",
    firstProductUploadDate: "2026-07-15",
    completedOrders: 10,
    adminPercent: 9, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: false, preorderEligible: false
  }, 20000);
  assert.equal(result.adminFee, 1800);
  assert.equal(result.orderProcessingFee, 1250);
});

test("XTRA class dan ukuran harus dipilih secara eksplisit, tidak boleh default ke A/ukuran biasa", () => {
  assert.throws(() => getShopeeXtraRule({
    sellerStatus: "Non-Star", transactionDate: "2026-12-14",
    xtraClass: "", productSize: ""
  }), /Pilih ukuran produk/);
});

test("Shopee menolak status Custom agar tidak menerapkan tarif Non-Star secara keliru", () => {
  assert.throws(() => calculateShopeeAtPrice({
    hpp: 10000, quantity: 1, sellerStatus: "Custom",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, xtraJoined: false
  }, 20000), /Status toko Shopee tidak dikenali/);
});

test("tarif dan batas Promo XTRA dapat disesuaikan dari tarif Seller Centre", () => {
  const base = {
    hpp: 10000, quantity: 2, discount: 0, targetPercent: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true, orderFee: 1250,
    xtraJoined: false, preorderEligible: false
  };
  const promo = calculateShopeeAtPrice({
    ...base, promoXtraJoined: true, promoXtraPercent: 5,
    promoXtraCapPerUnit: 300
  }, 20000);
  const promoPlus = calculateShopeeAtPrice({
    ...base, promoXtraPlusJoined: true, promoXtraPlusPercent: 7,
    promoXtraPlusCapPerUnit: 400
  }, 20000);
  assert.equal(promo.promoXtraFeePerUnit, 300);
  assert.equal(promo.promoXtraFee, 600);
  assert.equal(promoPlus.promoXtraPlusFeePerUnit, 400);
  assert.equal(promoPlus.promoXtraPlusFee, 800);
});

test("Promo XTRA dan XTRA+ memakai tarif dan batas khusus akun bila di-override", () => {
  const base = {
    hpp: 10000, quantity: 2, discount: 0, sellerStatus: "Star",
    transactionDate: "2026-12-14", adminPercent: 0,
    adminRateConfirmed: true, orderFee: 1250
  };
  const xtra = calculateShopeeAtPrice({
    ...base, promoXtraJoined: true, promoXtraPercent: 7,
    promoXtraCapPerUnit: 1000
  }, 20000);
  const xtraPlus = calculateShopeeAtPrice({
    ...base, promoXtraPlusJoined: true, promoXtraPlusPercent: 8,
    promoXtraPlusCapPerUnit: 1500
  }, 20000);
  assert.equal(xtra.promoXtraPercent, 7);
  assert.equal(xtra.promoXtraCapPerUnit, 1000);
  assert.equal(xtra.promoXtraFee, 2000);
  assert.equal(xtraPlus.promoXtraPlusPercent, 8);
  assert.equal(xtraPlus.promoXtraPlusCapPerUnit, 1500);
  assert.equal(xtraPlus.promoXtraPlusFee, 3000);
});

test("Affiliate/AMS menghitung komisi dari nilai pembelian bersih dan memisahkan PPN", () => {
  const result = calculateShopeeAtPrice({
    hpp: 10000, quantity: 2, discount: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true,
    orderFee: 1250, xtraJoined: false, preorderEligible: false,
    affiliateEligible: true, affiliatePercent: 5,
    affiliateAdditionalDeductionPerOrder: 2000,
    affiliateVatPercent: 11
  }, 10000);
  assert.equal(result.affiliateBaseValue, 18000);
  assert.equal(result.affiliateFee, 900);
  assert.equal(result.affiliateVatFee, 99);
  assert.equal(result.affiliateTotalFee, 999);
  assert.equal(result.totalFee, 2249);
});

test("Affiliate/AMS menolak komisi nol ketika order ditandai teratribusi dan membatasi tarif PPN", () => {
  const base = {
    hpp: 10000, quantity: 1, discount: 0,
    sellerStatus: "Star", transactionDate: "2026-12-14",
    adminPercent: 0, adminRateConfirmed: true,
    orderFee: 1250, affiliateEligible: true,
    affiliateAdditionalDeductionPerOrder: 0
  };
  assert.throws(() => calculateShopeeAtPrice({...base, affiliatePercent: 0}, 20000), /komisi affiliate/);
  assert.throws(() => calculateShopeeAtPrice({...base, affiliatePercent: 5, affiliateVatPercent: 100}, 20000), /PPN affiliate harus kurang dari 100%/);
});

test("AMS memakai nilai pembelian selesai bersih setelah pengurang ongkir, voucher dan koin", () => {
  const result = calculateShopeeAtPrice({
    hpp: 20000,
    quantity: 2,
    discount: 0,
    sellerStatus: "Star",
    transactionDate: "2026-12-14",
    adminPercent: 0,
    adminRateConfirmed: true,
    orderFee: 1250,
    affiliateEligible: true,
    affiliatePercent: 5,
    affiliateAdditionalDeductionPerOrder: 10000,
    affiliateVatPercent: 11
  }, 50000);
  assert.equal(result.baseTotal, 100000);
  assert.equal(result.affiliateBaseValue, 90000);
  assert.equal(result.affiliateFee, 4500);
  assert.equal(result.affiliateVatFee, 495);
  assert.equal(result.affiliateTotalFee, 4995);
  assert.equal(result.netProfit, 53755);
});

test("PPN atas komisi AMS bisa diubah mengikuti invoice atau bukti pungut", () => {
  const result = calculateShopeeAtPrice({
    hpp: 20000,
    quantity: 1,
    discount: 0,
    sellerStatus: "Star",
    transactionDate: "2026-12-14",
    adminPercent: 0,
    adminRateConfirmed: true,
    orderFee: 0,
    affiliateEligible: true,
    affiliatePercent: 5,
    affiliateVatPercent: 12
  }, 40000);
  assert.equal(result.affiliateFee, 2000);
  assert.equal(result.affiliateVatFee, 240);
  assert.equal(result.affiliateTotalFee, 2240);
});

test("Cloudflare Worker config matches CEK CUAN project name and serves dist assets", () => {
  const root = path.join(__dirname, "..");
  const configText = fs.readFileSync(path.join(root, "wrangler.jsonc"), "utf8");
  const config = JSON.parse(configText);
  assert.equal(config.name, "cek-cuan-marketplace");
  assert.equal(config.assets.directory, "./dist");
  assert.equal(config.compatibility_date, "2026-12-14");
  assert.equal(fs.existsSync(path.join(root, "scripts/build.js")), true);
});


test("panduan pengguna yang dipaketkan menjelaskan alur V2, bukan fitur profil dan multi-SKU V1", () => {
  const guide = fs.readFileSync(path.join(__dirname, "../panduan.html"), "utf8");
  assert.ok(guide.includes("PANDUAN PENGGUNA V2"));
  assert.ok(guide.includes("kategori/subkategori"));
  assert.ok(guide.includes("satu produk/SKU per simulasi"));
  assert.ok(guide.includes("112 label tambahan"));
  assert.ok(guide.includes("22 Desember 2026"));
  assert.equal(guide.includes("Simpan beberapa profil toko"), false);
  assert.equal(guide.includes("simulasi beberapa SKU dalam satu pesanan"), false);
});

test("build produksi menyertakan panduan V2 dan tidak menyertakan arsip kalkulator V1", () => {
  const root = path.join(__dirname, "..");
  const dist = path.join(root, "dist");
  const buildScript = fs.readFileSync(path.join(root, "scripts/build.js"), "utf8");
  assert.ok(buildScript.includes('"panduan.html"'));
  assert.equal(fs.existsSync(path.join(dist, "panduan.html")), true);
  assert.equal(fs.existsSync(path.join(dist, "legacy-calculator-v1.html")), false);
});

test("service worker menyimpan panduan V2 untuk akses offline", () => {
  const sw = fs.readFileSync(path.join(__dirname, "../sw.js"), "utf8");
  assert.ok(sw.includes('"./panduan.html"'));
});

test("materi penjualan dan pesan pembeli tidak menjanjikan fitur V1 yang tidak ada di V2", () => {
  const root = path.join(__dirname, "..");
  const sale = fs.readFileSync(path.join(root, "PAKET-PENJUALAN-LYNKID.md"), "utf8");
  const message = fs.readFileSync(path.join(root, "PESAN-PENGIRIMAN-PEMBELI.txt"), "utf8");
  for (const text of [sale, message]) {
    assert.ok(text.includes("satu SKU") || text.includes("satu produk"));
    assert.ok(text.includes("tautan publik") || text.includes("bersifat publik"));
    assert.equal(text.includes("Buat profil toko"), false);
    assert.equal(text.includes("Simpan beberapa profil toko"), false);
    assert.equal(text.includes("profil tersimpan di browser/perangkat"), false);
    assert.equal(text.includes("Biaya proses pesanan akan dibagi"), false);
  }
});
