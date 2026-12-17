import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import {
  searchShopeeCategories,
  calculateShopeeUnit,
  getShopeeRates,
  recommendShopeePrice
} from "../produk-01-shopee/calculator-core.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const db = JSON.parse(readFileSync(resolve(here, "../produk-01-shopee/data/shopee-rates.json"), "utf8"));
const sandalWanita = db.rows.find((row) => row.category === "Sepatu Wanita" && /Sandal/.test(row.subcategory));
const sandalPria = db.rows.find((row) => row.category === "Sepatu Pria" && row.subcategory === "Sandal");

test("search finds a women's sandal subcategory and keeps the exact path", () => {
  const matches = searchShopeeCategories("sandal wanita", db.rows, 8);
  assert.ok(matches.some((item) => item.row.category === "Sepatu Wanita"));
});

test("search presents different category paths for an ambiguous sandal query", () => {
  const matches = searchShopeeCategories("sandal", db.rows, 8);
  const paths = matches.map((item) => item.row.category);
  assert.ok(paths.includes("Sepatu Pria"));
  assert.ok(paths.includes("Sepatu Wanita"));
});

test("basic estimate includes 9% admin and one Rp1,250 completed-order fee", () => {
  const result = calculateShopeeUnit({
    row: sandalPria, storeType: "Non-Star", price: 100000, hpp: 55000,
    today: "2026-12-18"
  });
  assert.equal(result.ok, true);
  assert.equal(result.items.find((item) => item.name === "Biaya administrasi").amount, 9000);
  assert.equal(result.items.find((item) => item.name === "Biaya proses pesanan").amount, 1250);
  assert.equal(result.payout, 89750);
  assert.equal(result.profit, 34750);
});

test("Mall uses its own admin rate and separate capped payment fee", () => {
  const rates = getShopeeRates(sandalPria, "Mall", { today: "2026-12-18" });
  assert.equal(rates.adminRate, 10.2);
  const result = calculateShopeeUnit({
    row: sandalPria, storeType: "Mall", price: 100000, hpp: 50000,
    today: "2026-12-18"
  });
  assert.equal(result.items.find((item) => item.name === "Biaya pembayaran Shopee Mall").amount, 1800);
});

test("Free Shipping XTRA stays optional and applies the current non-Mall reference rate", () => {
  const without = calculateShopeeUnit({
    row: sandalPria, storeType: "Non-Star", price: 100000, hpp: 50000,
    xtraEnabled: false, today: "2026-12-18"
  });
  const withXtra = calculateShopeeUnit({
    row: sandalPria, storeType: "Non-Star", price: 100000, hpp: 50000,
    xtraEnabled: true, today: "2026-12-18"
  });
  assert.equal(withXtra.items.find((item) => item.name === "Gratis Ongkir XTRA").amount, 10500);
  assert.equal(withXtra.profit, without.profit - 10500);
});

test("seller-funded discount reduces the fee calculation base", () => {
  const result = calculateShopeeUnit({
    row: sandalPria, storeType: "Non-Star", price: 100000, sellerDiscount: 10000, hpp: 50000,
    today: "2026-12-18"
  });
  assert.equal(result.sellingBase, 90000);
  assert.equal(result.items.find((item) => item.name === "Biaya administrasi").amount, 8100);
});

test("unknown Mall category rate cannot silently fall back to the Non-Mall rate", () => {
  const row = { ...sandalPria, mallAdminPercent: null };
  const result = calculateShopeeUnit({
    row, storeType: "Mall", price: 100000, hpp: 50000,
    today: "2026-12-18"
  });
  assert.equal(result.ok, false);
});

test("recommended price achieves at least the requested gross-profit target", () => {
  const recommendation = recommendShopeePrice({
    row: sandalPria, storeType: "Non-Star", hpp: 55000,
    targetProfitPercent: 30, today: "2026-12-18", rounding: 1000
  });
  assert.ok(recommendation > 55000);
  const result = calculateShopeeUnit({
    row: sandalPria, storeType: "Non-Star", price: recommendation, hpp: 55000,
    today: "2026-12-18"
  });
  assert.ok(result.profit >= 16500);
});

test("empty query returns no noisy results", () => {
  assert.deepEqual(searchShopeeCategories(" ", db.rows), []);
});
