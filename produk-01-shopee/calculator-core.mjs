export const ORDER_PROCESSING_FEE = 1250;
export const SHOPEE_MALL_PAYMENT_RATE = 1.8;
export const SHOPEE_MALL_PAYMENT_CAP = 50000;

export function jakartaDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value || "";
  return get("year") + "-" + get("month") + "-" + get("day");
}

function normalise(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function searchShopeeCategories(query, rows = [], limit = 8) {
  const q = normalise(query);
  if (q.length < 2) return [];
  const tokens = q.split(" ").filter(Boolean);
  const results = [];

  for (const row of rows) {
    const types = String(row.productTypes || "")
      .split(/\s*,\s*/)
      .map((item) => item.trim())
      .filter(Boolean);
    const labels = [...new Set([...types, row.subcategory].filter(Boolean))];
    const combined = normalise([
      row.category,
      row.subcategory,
      row.productTypes
    ].join(" "));
    if (!tokens.every((token) => combined.includes(token))) continue;

    let bestLabel = row.subcategory || row.category;
    let bestScore = 0;
    for (const label of labels) {
      const value = normalise(label);
      let score = 0;
      if (value === q) score += 150;
      else if (value.startsWith(q)) score += 110;
      else if (value.includes(q)) score += 85;
      score += tokens.filter((token) => value.includes(token)).length * 18;
      if (score > bestScore) {
        bestScore = score;
        bestLabel = label;
      }
    }
    const categoryText = normalise(row.category);
    const subcategoryText = normalise(row.subcategory);
    if (subcategoryText === q) bestScore += 45;
    if (categoryText === q) bestScore += 35;
    if (tokens.every((token) => categoryText.includes(token) || subcategoryText.includes(token))) {
      bestScore += 20;
    }
    results.push({
      row,
      matchedType: bestLabel,
      score: bestScore
    });
  }

  return results
    .sort((a, b) => b.score - a.score || a.row.category.localeCompare(b.row.category) || a.row.subcategory.localeCompare(b.row.subcategory))
    .slice(0, Math.max(1, limit));
}

export function getShopeeRates(row, storeType = "Non-Star", options = {}) {
  const today = options.today || jakartaDateKey();
  const isMall = storeType === "Mall";
  const adminRate = isMall ? row?.mallAdminPercent : row?.adminPercent;
  let xtraRate = null;
  let xtraCap = 60000;
  let xtraEffectiveNote = "Tarif referensi XTRA ukuran biasa, efektif 1 Desember 2026 untuk Non-Mall.";

  if (isMall && today < "2027-01-01") {
    xtraRate = row?.xtraMallUntil2026_12_31RegularPercent ?? null;
    xtraCap = 40000;
    xtraEffectiveNote = "Tarif referensi Mall sebelum 1 Januari 2027; batas Rp40.000 per produk ukuran biasa.";
  } else {
    xtraRate = row?.xtraRegularPercent ?? null;
    xtraEffectiveNote = isMall
      ? "Tarif referensi XTRA Mall mulai 1 Januari 2027."
      : "Tarif referensi XTRA Non-Mall mulai 1 Desember 2026.";
  }

  return {
    adminRate: Number.isFinite(adminRate) ? adminRate : null,
    xtraRate: Number.isFinite(xtraRate) ? xtraRate : null,
    xtraCap,
    mallPaymentRate: isMall ? SHOPEE_MALL_PAYMENT_RATE : 0,
    mallPaymentCap: isMall ? SHOPEE_MALL_PAYMENT_CAP : 0,
    xtraEffectiveNote
  };
}

function amountForRate(base, rate, cap = 0) {
  if (!Number.isFinite(rate) || rate <= 0 || base <= 0) return 0;
  const raw = base * rate / 100;
  return cap > 0 ? Math.min(raw, cap) : raw;
}

function moneyNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(0, number) : 0;
}

export function calculateShopeeUnit({
  row,
  storeType = "Non-Star",
  price,
  hpp,
  sellerDiscount = 0,
  packagingCost = 0,
  adCostPerOrder = 0,
  affiliatePercent = 0,
  xtraEnabled = false,
  specialSize = false,
  manualAdminRate = null,
  today
}) {
  const originalPrice = moneyNumber(price);
  const discount = Math.min(originalPrice, moneyNumber(sellerDiscount));
  const sellingBase = Math.max(0, originalPrice - discount);
  const productCost = moneyNumber(hpp);
  const packaging = moneyNumber(packagingCost);
  const ads = moneyNumber(adCostPerOrder);
  const affiliate = moneyNumber(affiliatePercent);
  const rates = getShopeeRates(row, storeType, { today });
  const override = manualAdminRate === null || manualAdminRate === undefined || manualAdminRate === ""
    ? null
    : moneyNumber(manualAdminRate);
  const adminRate = override ?? rates.adminRate;

  if (adminRate === null) {
    return {
      ok: false,
      error: "Tarif administrasi untuk kategori dan tipe toko ini belum tersedia. Masukkan tarif dari Seller Centre."
    };
  }
  if (adminRate > 100 || affiliate > 100) {
    return { ok: false, error: "Persentase tidak boleh melebihi 100%." };
  }

  const items = [];
  const add = (name, amount, note) => items.push({ name, amount: Math.round(amount), note });
  add("Biaya administrasi", amountForRate(sellingBase, adminRate), adminRate + "% dari harga setelah diskon penjual");

  const processFee = ORDER_PROCESSING_FEE;
  add("Biaya proses pesanan", processFee, "Rp1.250 per pesanan selesai; dihitung sekali per pesanan");

  if (xtraEnabled && rates.xtraRate !== null) {
    const cap = specialSize ? (storeType === "Mall" && (today || jakartaDateKey()) < "2027-01-01" ? 60000 : 80000) : rates.xtraCap;
    const rate = specialSize
      ? (storeType === "Mall" && (today || jakartaDateKey()) < "2027-01-01" ? row?.xtraMallUntil2026_12_31SpecialPercent : row?.xtraSpecialPercent)
      : rates.xtraRate;
    if (Number.isFinite(rate)) {
      add("Gratis Ongkir XTRA", amountForRate(sellingBase, rate, cap), rate + "%; batas " + "Rp" + cap.toLocaleString("id-ID") + " per produk");
    }
  }

  if (rates.mallPaymentRate > 0) {
    add("Biaya pembayaran Shopee Mall", amountForRate(sellingBase, rates.mallPaymentRate, rates.mallPaymentCap), "1,8%; maksimal Rp50.000 per produk");
  }

  if (affiliate > 0) {
    add("Komisi affiliate", amountForRate(sellingBase, affiliate), affiliate + "% dari harga setelah diskon penjual");
  }

  const marketplaceDeductions = items.reduce((sum, item) => sum + item.amount, 0);
  const payout = Math.max(0, sellingBase - marketplaceDeductions);
  const profitBeforeAds = payout - productCost - packaging;
  const profit = profitBeforeAds - ads;
  const marginPercent = sellingBase > 0 ? profit / sellingBase * 100 : 0;
  const actualRoas = ads > 0 ? sellingBase / ads : null;
  const breakEvenAdBudget = Math.max(0, profitBeforeAds);
  const breakEvenRoas = breakEvenAdBudget > 0 ? sellingBase / breakEvenAdBudget : null;

  return {
    ok: true,
    originalPrice,
    sellerDiscount: discount,
    sellingBase,
    adminRate,
    rates,
    items,
    marketplaceDeductions,
    payout,
    hpp: productCost,
    packagingCost: packaging,
    adCostPerOrder: ads,
    profitBeforeAds,
    profit,
    marginPercent,
    actualRoas,
    breakEvenRoas,
    breakEvenAdBudget,
    estimatedTotalOutflow: marketplaceDeductions + productCost + packaging + ads
  };
}

export function recommendShopeePrice({
  row,
  storeType = "Non-Star",
  hpp,
  targetProfitPercent = 30,
  sellerDiscount = 0,
  packagingCost = 0,
  adCostPerOrder = 0,
  affiliatePercent = 0,
  xtraEnabled = false,
  specialSize = false,
  manualAdminRate = null,
  rounding = 1000,
  today
}) {
  const target = moneyNumber(hpp) * Math.max(0, Number(targetProfitPercent) || 0) / 100;
  const step = Math.max(1, moneyNumber(rounding) || 1000);
  const evaluate = (candidate) => calculateShopeeUnit({
    row, storeType, price: candidate, hpp, sellerDiscount, packagingCost,
    adCostPerOrder, affiliatePercent, xtraEnabled, specialSize, manualAdminRate, today
  });
  let low = 0;
  let high = Math.max(10000, moneyNumber(hpp) * 2 + moneyNumber(sellerDiscount) + 10000);
  let result = evaluate(high);
  let tries = 0;
  while (result.ok && result.profit < target && tries < 50) {
    high *= 2;
    result = evaluate(high);
    tries += 1;
  }
  if (!result.ok || result.profit < target) return null;

  for (let i = 0; i < 90; i += 1) {
    const mid = (low + high) / 2;
    const current = evaluate(mid);
    if (current.ok && current.profit >= target) high = mid;
    else low = mid;
  }
  const rounded = Math.ceil(high / step) * step;
  const checked = evaluate(rounded);
  return checked.ok && checked.profit >= target ? rounded : Math.ceil((rounded + step) / step) * step;
}
