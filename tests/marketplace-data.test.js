"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const readJson = (relativePath) => JSON.parse(
  fs.readFileSync(path.join(root, relativePath), "utf8")
);

test("TikTok Shop/Tokopedia official fee schedule contains 1,105 unique category paths", () => {
  const data = readJson("data/tiktok-tokopedia-platform-commission-official-2026-05-18.json");
  assert.equal(data.metadata.categoryRowCount, 1105);
  assert.equal(data.rows.length, 1105);
  const paths = data.rows.map((row) =>
    [row.cluster, row.categoryL1, row.categoryL2, row.categoryL3].join("|")
  );
  assert.equal(new Set(paths).size, 1105);
});

test("official TikTok Shop/Tokopedia default platform rates are valid and scenario columns remain separate", () => {
  const { rows } = readJson("data/tiktok-tokopedia-platform-commission-official-2026-05-18.json");
  for (const row of rows) {
    assert.ok(Number.isFinite(row.marketplaceCommissionPercent));
    assert.ok(Number.isFinite(row.mallCommissionPercent));
    assert.ok(row.marketplaceCommissionPercent >= 0 && row.marketplaceCommissionPercent < 100);
    assert.ok(row.mallCommissionPercent >= 0 && row.mallCommissionPercent < 100);
    assert.equal(row.commissionSavingsScenarioPercentColumns.length, 5);
    assert.equal(row.marketplaceFinalCommissionScenarioPercentColumns.length, 5);
    assert.equal(row.mallFinalCommissionScenarioPercentColumns.length, 5);
  }
});

test("official TikTok/Tokopedia schedule documents its effective period and next announced change", () => {
  const { metadata } = readJson("data/tiktok-tokopedia-platform-commission-official-2026-05-18.json");
  assert.equal(metadata.platformCommissionEffectiveFrom, "2026-05-18");
  assert.equal(metadata.platformCommissionScheduleValidThrough, "2026-12-21");
  assert.equal(metadata.announcedNextChangeDate, "2026-12-22");
  assert.equal(metadata.scenarioColumnSchema.status.includes("manual header interpretation required"), true);
});

test("official rates override a conflicting secondary rate for Baby & Maternity Beverages", () => {
  const official = readJson("data/tiktok-tokopedia-platform-commission-official-2026-05-18.json");
  const row = official.rows.find((item) =>
    item.categoryL1 === "Baby & Maternity" &&
    item.categoryL2 === "Formula Milk & Baby Food" &&
    item.categoryL3 === "Beverages"
  );
  assert.ok(row);
  assert.equal(row.marketplaceCommissionPercent, 5.25);
  assert.equal(row.mallCommissionPercent, 7.2);
});

test("official Dynamic Commission table has 30 clusters with a Rp60,000 cap per item", () => {
  const data = readJson("data/tiktok-tokopedia-dynamic-commission-2026-09-16.json");
  assert.equal(data.metadata.coverage_count, 30);
  assert.equal(data.rates.length, 30);
  assert.ok(data.rates.every((row) => row.cap_idr_per_item === 60000));
  assert.ok(data.rates.every((row) =>
    Number.isFinite(row.dynamic_commission_percent) &&
    row.dynamic_commission_percent >= 0 &&
    row.dynamic_commission_percent < 100
  ));
});

test("Shopee supplemental category names are search-only and cannot auto-fill a rate", () => {
  const data = readJson("data/shopee-supplemental-categories-secondary-2026-12-14.json");
  assert.equal(data.rows.length, 112);
  for (const row of data.rows) {
    assert.equal(row.autoFillAllowed, false);
    assert.equal(row.manualRateRequired, true);
    assert.equal(row.adminPercent, null);
    assert.equal(row.mallAdminPercent, null);
    assert.equal(row.xtraRegularPercent, null);
    assert.equal(row.xtraSpecialPercent, null);
    assert.ok(row.secondaryReference.sourceUrl);
  }
});

test("Shopee supplemental names do not duplicate the main category/subcategory keys", () => {
  const main = readJson("marketplace-fees-2026-11-25.json");
  const supplemental = readJson("data/shopee-supplemental-categories-secondary-2026-12-14.json");
  const keys = new Set(main.shopee.map((row) => row.category + "|" + row.subcategory));
  for (const row of supplemental.rows) {
    const key = row.category + "|" + row.subcategory;
    assert.equal(keys.has(key), false, "Supplemental entry must be distinct: " + key);
    keys.add(key);
  }
});

test("Shopee preview applies current admin/process fees without the old Non-Star exemption", () => {
  const html = fs.readFileSync(path.join(root, "preview-v2.html"), "utf8");
  assert.equal(html.includes("shopeeExempt"), false);
  assert.equal(html.includes("shopeeFirstUpload"), false);
  assert.equal(html.includes("shopeeCompletedOrders"), false);
  assert.ok(html.includes('add("Biaya administrasi",sales*adminRate/100,pct(adminRate));'));
  assert.ok(html.includes('processFee=1250;add("Biaya proses pesanan",processFee,"Rp1.250 per transaksi selesai");'));
  assert.ok(html.includes("terakhir diubah 15 November 2026"));
  assert.ok(html.includes("Estimasi sumber sekunder"));
});

test("preview loads the official schedule and keeps Shopee supplemental rows manual-only", () => {
  const html = fs.readFileSync(path.join(root, "preview-v2.html"), "utf8");
  assert.ok(html.includes("tiktok-tokopedia-platform-commission-official-2026-05-18.json"));
  assert.ok(html.includes("tiktok-tokopedia-dynamic-commission-2026-09-16.json"));
  assert.ok(html.includes("shopee-supplemental-categories-secondary-2026-12-14.json"));
  assert.ok(html.includes("secondary_reference_unverified"));
  assert.ok(html.includes("Tarif efektif 18 Mei–21 Desember 2026"));
  assert.ok(html.includes("22 Desember 2026"));
});
