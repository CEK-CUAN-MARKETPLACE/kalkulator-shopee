const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateSingleProduct, allocateOrderFee } = require("../calculator-engine.js");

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
  }), /HPP harus lebih dari Rp0/);
  assert.throws(() => calculateSingleProduct({
    hpp: "", orderFee: 1250, roundingStep: 1000
  }), /HPP harus lebih dari Rp0/);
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
