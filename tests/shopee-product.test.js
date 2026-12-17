const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadCalculator() {
  const file = path.join(__dirname, "..", "produk-01-shopee", "index.html");
  const html = fs.readFileSync(file, "utf8");
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, "product page must contain its calculator script");

  const elements = Object.create(null);
  const getElement = id => {
    if (!elements[id]) {
      elements[id] = {
        id, value: "", checked: false, textContent: "", innerHTML: "",
        className: "", addEventListener() {}
      };
    }
    return elements[id];
  };

  for (const tag of html.matchAll(/<(input|select|button)[^>]*\bid="([^"]+)"[^>]*>/g)) {
    const attrs = tag[0];
    const el = getElement(tag[2]);
    const value = attrs.match(/\bvalue="([^"]*)"/);
    if (value) el.value = value[1];
    if (/\btype="checkbox"/.test(attrs)) el.checked = false;
  }

  const document = {
    getElementById: getElement,
    querySelectorAll: () => Object.values(elements),
    createElement: () => ({ value: "", textContent: "" })
  };
  const storage = Object.create(null);
  const localStorage = {
    getItem: key => storage[key] ?? null,
    setItem: (key, value) => { storage[key] = String(value); }
  };
  const context = { document, localStorage, navigator: { clipboard: { writeText: async () => {} } }, Date, Math, Number, console };
  vm.createContext(context);
  vm.runInContext(match[1] + "\nglobalThis.__api = { fees, solve, valid };", context);
  return { api: context.__api, el: getElement };
}

function baseScenario() {
  const loaded = loadCalculator();
  const { el, api } = loaded;
  el("seller").value = "Non-Star";
  el("adminRate").value = "5";
  el("hpp").value = "40000";
  el("target").value = "30";
  el("qty").value = "1";
  el("processFee").value = "1250";
  el("rounding").value = "1000";
  el("discount").value = "0";
  return loaded;
}

test("recommended price reaches target profit after fees and rounding", () => {
  const { api } = baseScenario();
  const price = api.solve();
  const result = api.fees(price);
  assert.equal(price, 57000);
  assert.ok(result.profit >= 12000);
});

test("order processing fee is charged once per order, not per unit", () => {
  const { api, el } = baseScenario();
  el("qty").value = "3";
  const result = api.fees(57000);
  assert.equal(result.items.find(x => x.name === "Biaya proses pesanan").amount, 1250);
});

test("administration fee uses selling value after seller discount", () => {
  const { api, el } = baseScenario();
  el("discount").value = "10000";
  const result = api.fees(60000);
  assert.equal(result.items.find(x => x.name === "Administrasi Shopee").amount, 2500);
});

test("program cap is applied per unit", () => {
  const { api, el } = baseScenario();
  el("qty").value = "2";
  el("discount").value = "5000";
  el("ongkirOn").checked = true;
  el("ongkirRate").value = "10";
  el("ongkirCap").value = "2000";
  el("ongkirBase").value = "net";
  const result = api.fees(57000);
  assert.equal(result.items.find(x => x.name === "Gratis Ongkir XTRA").amount, 4000);
});

test("program basis can use original price when selected", () => {
  const { api, el } = baseScenario();
  el("discount").value = "5000";
  el("ongkirOn").checked = true;
  el("ongkirRate").value = "10";
  el("ongkirCap").value = "0";
  el("ongkirBase").value = "gross";
  const result = api.fees(57000);
  assert.equal(result.items.find(x => x.name === "Gratis Ongkir XTRA").amount, 5700);
});

test("Mall payment fee is rejected for a non-Mall seller", () => {
  const { api, el } = baseScenario();
  el("mallPayOn").checked = true;
  assert.ok(api.valid().some(message => message.includes("Shopee Mall")));
});

test("withholding tax is shown separately and does not reduce operating profit", () => {
  const { api, el } = baseScenario();
  const before = api.fees(57000);
  el("taxOn").checked = true;
  el("taxRate").value = "0.5";
  const after = api.fees(57000);
  assert.equal(after.profit, before.profit);
  assert.equal(after.tax, after.sales * 0.005);
});
