import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync(new URL("../produk-04-affiliate-tracker/index.html", import.meta.url), "utf8");
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/)?.[1];

test("affiliate tracker page has its core creator-facing identity", () => {
  assert.match(html, /CEK CUAN AFFILIATE TRACKER/);
  assert.match(html, /Shopee Affiliate/);
  assert.match(html, /TikTok Shop Affiliate/);
  assert.match(html, /Catat Komisi/);
});

test("inline application JavaScript parses", () => {
  assert.ok(script, "inline app script exists");
  assert.doesNotThrow(() => new vm.Script(script));
});

test("commission lifecycle separates estimate, validation, approval, payout and reversal", () => {
  for (const status of ["estimasi", "pending", "approved", "paid", "cancel"]) {
    assert.ok(html.includes('value="' + status + '"') || html.includes('"' + status + '"'));
  }
  assert.match(html, /paidDate/);
  assert.match(html, /paidRows=/);
});

test("commission estimator uses user-entered order value and commission rate", () => {
  assert.match(html, /Math\.round\(sales\*rate\/100\)/);
  assert.match(html, /Cocokkan dengan dashboard platform/);
});

test("local data protection includes backup, restore and CSV template workflow", () => {
  assert.match(html, /localStorage/);
  assert.match(html, /Unduh Backup JSON/);
  assert.match(html, /Pulihkan Backup/);
  assert.match(html, /Template CSV/);
  assert.match(html, /Import CSV/);
});

test("the app discloses that it does not connect automatically to platform accounts", () => {
  assert.match(html, /Tidak terhubung otomatis ke akun Shopee atau TikTok Shop/);
  assert.match(html, /Data tersimpan di browser/);
});
