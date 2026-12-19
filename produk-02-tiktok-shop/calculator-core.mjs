export const ORDER_PROCESSING_FEE = 1250;
export const LEGACY_VALID_THROUGH = "2026-12-21";

const money = (v) => Math.max(0, Number.isFinite(Number(v)) ? Number(v) : 0);
const norm = (v) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();

const LOCAL_L1 = {
  "Phones & Electronics":"Telepon & Elektronik",
  "Computers & Office Equipment":"Komputer & Peralatan Kantor",
  "Automotive & Motorcycle":"Otomotif & Sepeda Motor",
  "Household Appliances":"Peralatan Rumah Tangga",
  "Home Improvement":"Perbaikan Rumah",
  "Food & Beverages":"Makanan & Minuman",
  "Tools & Hardware":"Perkakas & Perangkat Keras",
  "Health":"Kesehatan",
  "Sports & Outdoor":"Olahraga & Aktivitas Luar Ruangan",
  "Home Supplies":"Perlengkapan Rumah Tangga",
  "Beauty & Personal Care":"Kecantikan & Perawatan Pribadi",
  "Pet Supplies":"Perlengkapan Hewan Peliharaan",
  "Toys & Hobbies":"Mainan & Hobi",
  "Kitchenware":"Peralatan Dapur",
  "Furniture":"Furnitur",
  "Menswear & Underwear":"Pakaian Pria & Pakaian Dalam",
  "Jewelry Accessories & Derivatives":"Aksesoris Perhiasan & Turunannya",
  "Fashion Accessories":"Aksesoris Fesyen",
  "Luggage & Bags":"Koper & Tas",
  "Baby & Maternity":"Bayi & Ibu Hamil",
  "Shoes":"Sepatu",
  "Bookings & Vouchers":"Pemesanan & Voucher",
  "Womenswear & Underwear":"Pakaian Wanita & Pakaian Dalam",
  "Home Textiles & Furnishings":"Tekstil & Perabot Rumah Tangga",
  "Books, Magazines & Audio":"Buku, Majalah & Audio",
  "Collectibles":"Barang Koleksi",
  "Muslim Fashion":"Busana Muslim",
  "Kids Fashion":"Busana Anak-Anak",
  "Virtual Products":"Produk Virtual",
  "Office Equipment & Supplies":"Peralatan dan Perlengkapan Kantor"
};
const LOCAL_SEARCH = {
  "alas kaki":"shoes","sepatu wanita":"shoes women","sepatu pria":"shoes mens","sepatu olahraga":"sports shoes","sandal wanita":"shoes women","sandal pria":"shoes mens","baju wanita":"womenswear","pakaian wanita":"womenswear",
  "baju pria":"menswear","pakaian pria":"menswear","fashion muslim":"muslim fashion",
  "hijab":"muslim fashion","tas":"luggage bags","koper":"luggage bags","celana wanita":"womenswear","dress":"womenswear","kaos pria":"menswear","baju anak":"kids fashion",
  "elektronik":"phones electronics","hp":"phones electronics","handphone":"phones electronics",
  "laptop":"computers office equipment","komputer":"computers office equipment",
  "perabot":"home textiles furnishings","kecantikan":"beauty personal care",
  "skincare":"beauty personal care","makeup":"beauty personal care",
  "makanan":"food beverages","minuman":"food beverages","otomotif":"automotive motorcycle",
  "motor":"automotive motorcycle","aksesoris":"fashion accessories",
  "perhiasan":"jewelry accessories derivatives","mainan":"toys hobbies",
  "buku":"books magazines audio","bayi":"baby maternity","hewan":"pet supplies",
  "dapur":"kitchenware"
};

export function formatTikTokCategory(row) {
  if (!row) return "";
  return [LOCAL_L1[row.categoryL1] || row.categoryL1,row.categoryL2,row.categoryL3]
    .filter(x => x && x !== "—").join(" › ");
}

export function searchTikTokCategories(query, rows = [], limit = 10) {
  const q = norm(query);
  if (q.length < 2) return [];
  const tokens = q.split(" ");
  const expanded = norm(LOCAL_SEARCH[q] || q).split(" ");
  return rows.map(row => {
    const local = LOCAL_L1[row.categoryL1] || row.categoryL1;
    const hay = norm([row.categoryL1,local,row.categoryL2,row.categoryL3].join(" "));
    if (!tokens.every(t => hay.includes(t)) && !expanded.every(t => hay.includes(t))) return null;
    const leaf = norm(row.categoryL3 || row.categoryL2 || row.categoryL1);
    const score = (leaf === q ? 120 : leaf.startsWith(q) ? 90 : leaf.includes(q) ? 60 : 0) + tokens.length * 10;
    return {row,label:formatTikTokCategory(row),score};
  }).filter(Boolean).sort((a,b)=>b.score-a.score || a.label.localeCompare(b.label)).slice(0,limit);
}

export function getTikTokRates(row, dynamicRows = [], transactionDate = "2026-12-19") {
  const dynamic = dynamicRows.find(x => norm(x.category_l1_official) === norm(row?.categoryL1));
  const validLegacy = transactionDate <= LEGACY_VALID_THROUGH;
  return {
    scheduleValid: validLegacy,
    platformRate: validLegacy ? row?.marketplaceCommissionPercent : null,
    mallPlatformRate: validLegacy ? row?.mallCommissionPercent : null,
    dynamicRate: validLegacy ? dynamic?.dynamic_commission_percent : null,
    dynamicCap: validLegacy ? 60000 : null,
    sourceNote: validLegacy
      ? "Tarif referensi resmi periode 18 Mei–21 Desember 2026. Cocokkan dengan Seller Center."
      : "Jadwal lama berakhir 21 Desember 2026. Tarif baru wajib diverifikasi dan dimasukkan dari Seller Center."
  };
}

export function calculateTikTokOrder({
  row, dynamicRows = [], transactionDate = "2026-12-19", storeType = "Marketplace",
  price, hpp, quantity = 1, sellerDiscount = 0, packagingCost = 0,
  adCostPerOrder = 0, affiliatePercent = 0, growthXtraPercent = 0,
  platformSavingsPercent = 0, preOrder = false, logisticsFee = 0,
  processingFee = ORDER_PROCESSING_FEE, processingFeeExempt = false,
  additionalCostPerOrder = 0, mallFeeBasePerUnit = null, preOrderRate = 3,
  manualPlatformRate = null, manualDynamicRate = null, manualDynamicCap = null,
  manualMallRate = null
}) {
  const qty = Math.max(1, Math.floor(money(quantity)));
  const unitPrice = money(price);
  const discount = Math.min(unitPrice, money(sellerDiscount));
  const basePerUnit = Math.max(0, unitPrice - discount);
  const totalBase = basePerUnit * qty;
  const unitHpp = money(hpp);
  const packaging = money(packagingCost);
  const ads = money(adCostPerOrder);
  const affiliate = money(affiliatePercent);
  const growth = money(growthXtraPercent);
  const savings = money(platformSavingsPercent);
  const rates = getTikTokRates(row, dynamicRows, transactionDate);
  const platformDefault = storeType === "Mall" ? rates.mallPlatformRate : rates.platformRate;
  const platformBaseRate = manualPlatformRate === "" || manualPlatformRate == null ? platformDefault : money(manualPlatformRate);
  const platformRate = platformBaseRate == null ? null : Math.max(0, platformBaseRate - savings);
  const dynamicRate = manualDynamicRate === "" || manualDynamicRate == null ? rates.dynamicRate : money(manualDynamicRate);
  const dynamicCap = manualDynamicCap === "" || manualDynamicCap == null ? rates.dynamicCap : money(manualDynamicCap);
  const mallRate = manualMallRate === "" || manualMallRate == null ? 1.8 : money(manualMallRate);

  if (!row) return {ok:false,error:"Pilih kategori produk terlebih dahulu."};
  if (unitPrice <= 0 || unitHpp <= 0) return {ok:false,error:"Isi harga jual dan HPP/modal per unit."};
  if (platformRate == null || dynamicRate == null || dynamicCap == null) {
    return {ok:false,error:"Tarif setelah 22 Desember 2026 belum terverifikasi. Isi komisi platform, komisi dinamis, dan batas komisi dinamis dari Seller Center."};
  }
  if ([platformBaseRate,dynamicRate,affiliate,growth,savings,mallRate,preOrderRate].some(v => v != null && (v < 0 || v > 100))) {
    return {ok:false,error:"Persentase harus berada di antara 0% dan 100%."};
  }

  const items = [];
  const add = (name, amount, note) => items.push({name,amount:Math.round(amount),note});
  add("Komisi platform", totalBase * platformRate / 100, platformRate + "% × harga setelah diskon seller × " + qty + " unit");
  add("Komisi dinamis", Math.min(totalBase * dynamicRate / 100, dynamicCap * qty), dynamicRate + "%; batas Rp" + dynamicCap.toLocaleString("id-ID") + " per unit");
  if (storeType === "Mall") {
    const mallBase = mallFeeBasePerUnit == null || mallFeeBasePerUnit === "" ? basePerUnit : money(mallFeeBasePerUnit);
    add("Biaya layanan Mall", Math.min(mallBase * qty * mallRate / 100, 50000 * qty), mallRate + "%; maksimal Rp50.000 per unit; basis pembayaran pelanggan dapat berbeda");
  }
  if (growth > 0) add("Growth Xtra (input manual)", totalBase * growth / 100, growth + "% sesuai biaya efektif yang terlihat di Seller Center");
  if (preOrder) add("Biaya layanan Pre-order", totalBase * money(preOrderRate) / 100, money(preOrderRate) + "% dari harga setelah diskon seller");
  if (affiliate > 0) add("Komisi affiliate", totalBase * affiliate / 100, affiliate + "% dari harga setelah diskon seller");
  add("Biaya pemrosesan pesanan", processingFeeExempt ? 0 : money(processingFee), processingFeeExempt ? "Dianggap bebas biaya untuk 50 pesanan pertama yang memenuhi syarat" : "Rp1.250 per pesanan, bukan per unit");
  if (money(logisticsFee) > 0) add("Biaya layanan logistik", money(logisticsFee), "Input manual per pesanan sesuai Seller Center");
  if (money(additionalCostPerOrder) > 0) add("Pajak / biaya tambahan", money(additionalCostPerOrder), "Input manual per pesanan, misalnya PPh 22 jika benar-benar dipungut");

  const totalHpp = unitHpp * qty;
  const feeTotal = items.reduce((s,x)=>s+x.amount,0);
  const affiliateFee = items.find(x => x.name === "Komisi affiliate")?.amount || 0;
  const profitBeforeAffiliate = totalBase - (feeTotal - affiliateFee) - totalHpp - packaging - ads;
  const maxSafeAffiliatePercent = totalBase > 0 ? Math.min(100, Math.max(0, profitBeforeAffiliate / totalBase * 100)) : 0;
  const payout = Math.max(0,totalBase-feeTotal);
  const profitBeforeAds = payout-totalHpp-packaging;
  const profit = profitBeforeAds-ads;
  const marginPercent = totalBase > 0 ? profit/totalBase*100 : 0;
  return {ok:true,qty,unitPrice,sellerDiscount:discount,totalBase,platformRate,platformBaseRate,platformSavingsPercent:savings,dynamicRate,dynamicCap,items,feeTotal,payout,totalHpp,packagingCost:packaging,adCostPerOrder:ads,profitBeforeAds,profit,marginPercent,affiliateFee,profitBeforeAffiliate,maxSafeAffiliatePercent,sourceNote:rates.sourceNote};
}

export function recommendTikTokPrice(options) {
  const target = money(options.hpp) * Math.max(0,Number(options.targetProfitPercent)||0)/100 * Math.max(1,Math.floor(money(options.quantity)||1));
  const step = Math.max(1,money(options.rounding)||1000);
  const evaluate = (candidate) => calculateTikTokOrder({...options,price:candidate, mallFeeBasePerUnit: options.storeType === "Mall" ? null : options.mallFeeBasePerUnit});
  let low=0, high=Math.max(10000,money(options.hpp)*2+money(options.sellerDiscount)+10000);
  let result=evaluate(high), tries=0;
  while(result.ok && result.profit<target && tries<50){high*=2;result=evaluate(high);tries++;}
  if(!result.ok || result.profit<target) return null;
  for(let i=0;i<90;i++){const mid=(low+high)/2;const r=evaluate(mid);if(r.ok&&r.profit>=target)high=mid;else low=mid;}
  const rounded=Math.ceil(high/step)*step;
  let finalPrice=rounded, checked=evaluate(finalPrice), safety=0;
  while(checked.ok && checked.profit<target && safety<100){finalPrice+=step;checked=evaluate(finalPrice);safety++;}
  return checked.ok&&checked.profit>=target?finalPrice:null;
}
