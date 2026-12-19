import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const dir = "produk-05-seller-financial-management/";
test("Seller Financial Management release files are included", () => {
  const app = fs.readFileSync(dir + "index.html", "utf8");
  const guide = fs.readFileSync(dir + "panduan.html", "utf8");
  assert.match(app, /DecompressionStream/);
  assert.match(app, /Seller Financial Management/);
  assert.match(guide, /DecompressionStream/);
  assert.ok(fs.existsSync(dir + "bonus/template-daftar-hpp-seller.csv"));
});
