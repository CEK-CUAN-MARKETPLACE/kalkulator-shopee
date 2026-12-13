/* CEK CUAN MARKETPLACE calculation engine.
 * The browser build exposes window.CekCuanCalculator.
 * Node tests can require this file directly.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.CekCuanCalculator = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function finiteNonNegative(name, value) {
    const number = Number(value);
    if (!Number.isFinite(number) || number < 0) {
      throw new RangeError(name + " harus berupa angka nol atau lebih.");
    }
    return number;
  }

  function calculateSingleProduct(input) {
    if (!input || typeof input !== "object") {
      throw new TypeError("Data perhitungan tidak valid.");
    }

    const hpp = finiteNonNegative("HPP per unit", input.hpp);
    if (hpp <= 0) {
      throw new RangeError("HPP per unit harus lebih dari Rp0.");
    }

    const quantity = Number(input.quantity ?? 1);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new RangeError("Kuantitas harus bilangan bulat lebih dari nol.");
    }

    const discount = finiteNonNegative("Diskon penjual", input.discount ?? 0);
    const targetPercent = finiteNonNegative("Target profit", input.targetPercent ?? 0);
    const adminPercent = finiteNonNegative("Biaya administrasi", input.adminPercent ?? 0);
    const shippingPercent = finiteNonNegative("Biaya layanan", input.shippingPercent ?? 0);
    const promoPercent = finiteNonNegative("Biaya promo", input.promoPercent ?? 0);
    const otherPercent = finiteNonNegative("Biaya tambahan", input.otherPercent ?? 0);
    const orderFee = finiteNonNegative("Biaya proses pesanan", input.orderFee ?? 0);
    const roundingStep = finiteNonNegative("Pembulatan harga", input.roundingStep ?? 1000);

    if (roundingStep <= 0) {
      throw new RangeError("Pembulatan harga harus lebih dari nol.");
    }

    const totalRatePercent =
      adminPercent + shippingPercent + promoPercent + otherPercent;
    if (totalRatePercent >= 100) {
      throw new RangeError("Total biaya persentase harus kurang dari 100%.");
    }

    const rate = totalRatePercent / 100;
    const targetRate = targetPercent / 100;
    const totalCost = hpp * quantity;
    const targetProfit = totalCost * targetRate;

    // Biaya proses dikenakan sekali per pesanan, bukan sekali per unit.
    // Seluruh tarif persentase masih diasumsikan memakai satu basis yang sama.
    const requiredBasePerUnit =
      (totalCost + targetProfit + orderFee) / (quantity * (1 - rate));
    const rawSellingPrice = requiredBasePerUnit + discount;
    const sellingPrice = Math.ceil((rawSellingPrice - 1e-9) / roundingStep) * roundingStep;
    const discountedPrice = Math.max(0, sellingPrice - discount);
    const salesValue = discountedPrice * quantity;
    const percentageFee = salesValue * rate;
    const netProceeds = salesValue - percentageFee - orderFee;
    const netProfit = netProceeds - totalCost;

    return {
      hpp,
      quantity,
      totalCost,
      discount,
      targetPercent,
      totalRatePercent,
      orderFee,
      roundingStep,
      sellingPrice,
      discountedPrice,
      salesValue,
      percentageFee,
      netProceeds,
      netProfit,
      targetProfit,
      profitPercent: (netProfit / totalCost) * 100,
      targetAchieved: netProfit + 1e-7 >= targetProfit
    };
  }

  /*
   * Allocates one order-level processing fee across SKU lines in proportion
   * to their post-discount line values. The largest-remainder method ensures
   * whole-rupiah allocations add up exactly to the order fee.
   *
   * Each item: { unitNetPrice: number, quantity: positive integer }
   */
  function allocateOrderFee(items, orderFee) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new TypeError("Masukkan minimal satu produk.");
    }
    const fee = finiteNonNegative("Biaya proses pesanan", orderFee);
    if (!Number.isInteger(fee)) {
      throw new RangeError("Biaya proses pesanan harus berupa rupiah bulat.");
    }

    const normalized = items.map((item, index) => {
      if (!item || typeof item !== "object") {
        throw new TypeError("Data produk ke-" + (index + 1) + " tidak valid.");
      }
      const unitNetPrice = finiteNonNegative("Harga bersih produk", item.unitNetPrice);
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new RangeError("Kuantitas produk harus bilangan bulat lebih dari nol.");
      }
      return { unitNetPrice, quantity, lineValue: unitNetPrice * quantity };
    });

    const totalOrderValue = normalized.reduce((sum, item) => sum + item.lineValue, 0);
    if (totalOrderValue <= 0) {
      throw new RangeError("Total nilai bersih pesanan harus lebih dari Rp0.");
    }

    const shares = normalized.map((item, index) => {
      const exact = (item.lineValue / totalOrderValue) * fee;
      const floor = Math.floor(exact);
      return { index, exact, floor, fraction: exact - floor };
    });

    let remainder = fee - shares.reduce((sum, share) => sum + share.floor, 0);
    const ranked = [...shares].sort((a, b) =>
      b.fraction - a.fraction || a.index - b.index
    );
    const extra = new Set(ranked.slice(0, remainder).map(share => share.index));

    return normalized.map((item, index) => {
      const share = shares[index];
      const allocatedFee = share.floor + (extra.has(index) ? 1 : 0);
      return {
        unitNetPrice: item.unitNetPrice,
        quantity: item.quantity,
        lineValue: item.lineValue,
        allocatedFee,
        allocatedFeePerUnit: allocatedFee / item.quantity
      };
    });
  }


  function calculateMultiProductOrder(items, orderFee) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new TypeError("Masukkan minimal satu produk.");
    }
    const normalized = items.map((item, index) => {
      if (!item || typeof item !== "object") {
        throw new TypeError("Data produk ke-" + (index + 1) + " tidak valid.");
      }
      const name = String(item.name ?? ("Produk " + (index + 1))).trim() || ("Produk " + (index + 1));
      const hpp = finiteNonNegative("HPP " + name, item.hpp);
      const sellingPrice = finiteNonNegative("Harga jual " + name, item.sellingPrice);
      const discount = finiteNonNegative("Diskon " + name, item.discount ?? 0);
      const ratePercent = finiteNonNegative("Tarif " + name, item.ratePercent ?? 0);
      const quantity = Number(item.quantity);
      if (sellingPrice <= 0) {
        throw new RangeError("Harga jual " + name + " harus lebih dari Rp0.");
      }
      if (discount > sellingPrice) {
        throw new RangeError("Diskon " + name + " tidak boleh melebihi harga jual.");
      }
      if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new RangeError("Kuantitas " + name + " harus bilangan bulat lebih dari nol.");
      }
      if (ratePercent >= 100) {
        throw new RangeError("Tarif " + name + " harus kurang dari 100%.");
      }
      return {
        name, hpp, sellingPrice, discount, ratePercent, quantity,
        unitNetPrice: sellingPrice - discount
      };
    });

    const allocations = allocateOrderFee(
      normalized.map(item => ({
        unitNetPrice: item.unitNetPrice,
        quantity: item.quantity
      })),
      orderFee
    );

    const lines = normalized.map((item, index) => {
      const allocation = allocations[index];
      const salesValue = item.unitNetPrice * item.quantity;
      const percentageFee = salesValue * item.ratePercent / 100;
      const netProceeds = salesValue - percentageFee - allocation.allocatedFee;
      const totalCost = item.hpp * item.quantity;
      const netProfit = netProceeds - totalCost;
      return {
        ...item,
        salesValue,
        percentageFee,
        allocatedOrderFee: allocation.allocatedFee,
        allocatedOrderFeePerUnit: allocation.allocatedFeePerUnit,
        netProceeds,
        totalCost,
        netProfit,
        profitPercent: totalCost > 0 ? netProfit / totalCost * 100 : null
      };
    });

    const summary = lines.reduce((total, line) => {
      total.salesValue += line.salesValue;
      total.percentageFee += line.percentageFee;
      total.allocatedOrderFee += line.allocatedOrderFee;
      total.netProceeds += line.netProceeds;
      total.totalCost += line.totalCost;
      total.netProfit += line.netProfit;
      return total;
    }, {
      salesValue: 0, percentageFee: 0, allocatedOrderFee: 0,
      netProceeds: 0, totalCost: 0, netProfit: 0
    });

    return {
      lines,
      summary: {
        ...summary,
        profitPercent: summary.totalCost > 0
          ? summary.netProfit / summary.totalCost * 100
          : null
      }
    };
  }


  const SHOPEE_XTRA_RATES = {
    old: {
      regular: [1, 2, 3.5, 5.5, 6, 6.5, 7.5, 8],
      special: [2.5, 3.5, 5, 7, 7.5, 8, 9, 9.5],
      regularCap: 40000,
      specialCap: 60000
    },
    new: {
      regular: [1.5, 5, 6.5, 8.5, 9, 9.5, 10.5, 11],
      special: [3.5, 7, 8.5, 10.5, 11, 11.5, 12.5, 13],
      regularCap: 60000,
      specialCap: 80000
    }
  };

  function parseISODate(value, label) {
    if (!value) return null;
    const date = new Date(String(value) + "T00:00:00");
    if (Number.isNaN(date.getTime())) {
      throw new RangeError(label + " tidak valid.");
    }
    return date;
  }

  function getShopeeXtraRule(input) {
    const transactionDate = parseISODate(input.transactionDate, "Tanggal transaksi");
    if (!transactionDate) {
      throw new RangeError("Tanggal transaksi wajib diisi untuk menghitung Gratis Ongkir XTRA.");
    }
    const mall = input.sellerStatus === "Shopee Mall";
    const newEffectiveDate = mall ? "2027-01-01" : "2026-12-01";
    const effective = transactionDate >= new Date(newEffectiveDate + "T00:00:00");
    const table = effective ? SHOPEE_XTRA_RATES.new : SHOPEE_XTRA_RATES.old;
    const size = input.productSize;
    if (size !== "regular" && size !== "special") {
      throw new RangeError("Pilih ukuran produk untuk tarif Gratis Ongkir XTRA.");
    }
    const category = String(input.xtraClass || "").toUpperCase();
    if (!/^[A-H]$/.test(category)) {
      throw new RangeError("Pilih kelas Gratis Ongkir XTRA A sampai H.");
    }
    const index = category.charCodeAt(0) - 65;
    const baseRatePercent = table[size][index];
    const rateOverride = input.rateOverride === "" || input.rateOverride == null
      ? null
      : finiteNonNegative("Tarif XTRA khusus", input.rateOverride);
    if (rateOverride !== null && rateOverride >= 100) {
      throw new RangeError("Tarif XTRA khusus harus kurang dari 100%.");
    }
    return {
      ratePercent: rateOverride === null ? baseRatePercent : rateOverride,
      baseRatePercent,
      rateOverrideApplied: rateOverride !== null,
      capPerUnit: size === "special" ? table.specialCap : table.regularCap,
      effective,
      effectiveDate: newEffectiveDate,
      size,
      category,
      capType: size
    };
  }

  function getShopeeExemptions(input) {
    const status = input.sellerStatus || "Non-Star";
    const firstUpload = parseISODate(input.firstProductUploadDate, "Tanggal upload produk pertama");
    const transactionDate = parseISODate(input.transactionDate, "Tanggal transaksi");
    const completedOrders = input.completedOrders === "" || input.completedOrders == null
      ? null
      : Number(input.completedOrders);

    if (completedOrders !== null && (!Number.isInteger(completedOrders) || completedOrders < 0)) {
      throw new RangeError("Jumlah pesanan selesai harus bilangan bulat nol atau lebih.");
    }

    const uploadedBeforeCutoff = Boolean(
      firstUpload && firstUpload < new Date("2026-08-01T00:00:00")
    );
    let withinSixMonths = false;
    if (uploadedBeforeCutoff && transactionDate) {
      const sixMonthsLater = new Date(firstUpload);
      sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 6);
      withinSixMonths = transactionDate >= firstUpload && transactionDate <= sixMonthsLater;
    }

    // The published table uses the 50-order and 6-month thresholds.
    // Eligibility stays active only while neither threshold has been exceeded.
    const nonStarAdminExempt =
      status === "Non-Star" &&
      uploadedBeforeCutoff &&
      completedOrders !== null &&
      completedOrders < 50 &&
      withinSixMonths;

    // The first 50 completed orders are free for qualifying Non-Star sellers
    // whose first product was uploaded before 1 August 2026.
    const orderProcessingExempt =
      status === "Non-Star" &&
      uploadedBeforeCutoff &&
      completedOrders !== null &&
      completedOrders < 50;

    return {
      firstUploadKnown: Boolean(firstUpload),
      completedOrdersKnown: completedOrders !== null,
      uploadedBeforeCutoff,
      withinSixMonths,
      nonStarAdminExempt,
      orderProcessingExempt
    };
  }

  function calculateShopeeAtPrice(input, sellingPrice) {
    const quantity = Number(input.quantity ?? 1);
    const hpp = finiteNonNegative("HPP per unit", input.hpp);
    const discount = finiteNonNegative("Diskon/voucher penjual per unit", input.discount ?? 0);
    const basePerUnit = Math.max(0, sellingPrice - discount);
    const baseTotal = basePerUnit * quantity;
    const status = input.sellerStatus || "Non-Star";
    if (!["Non-Star", "Star", "Star+", "Shopee Mall"].includes(status)) {
      throw new RangeError("Status toko Shopee tidak dikenali. Pilih Non-Star, Star, Star+, atau Shopee Mall; jangan gunakan status Custom untuk kalkulator Shopee.");
    }
    const adminRate = finiteNonNegative("Biaya administrasi", input.adminPercent ?? 0);
    const adminRateConfirmed = Boolean(input.adminRateConfirmed);
    const orderFeeValue = finiteNonNegative("Biaya proses pesanan", input.orderFee ?? 1250);
    const mallPaymentRate = finiteNonNegative("Biaya pembayaran Mall", input.mallPaymentPercent ?? 1.8);
    const mallPaymentCap = finiteNonNegative("Batas biaya pembayaran Mall", input.mallPaymentCapPerUnit ?? 50000);
    const preorderRate = finiteNonNegative("Biaya layanan Pre-order", input.preorderPercent ?? 3);
    // Promo XTRA defaults are editable because seller-specific terms should be checked in Seller Centre.
    const promoXtraRate = finiteNonNegative("Tarif Promo XTRA", input.promoXtraPercent ?? 4.5);
    const promoXtraCap = finiteNonNegative("Batas Promo XTRA per unit", input.promoXtraCapPerUnit ?? 60000);
    const promoXtraPlusRate = finiteNonNegative("Tarif Promo XTRA+", input.promoXtraPlusPercent ?? 6.5);
    const promoXtraPlusCap = finiteNonNegative("Batas Promo XTRA+ per unit", input.promoXtraPlusCapPerUnit ?? 80000);
    const liveXtraRate = finiteNonNegative("Shopee Live XTRA", input.liveXtraPercent ?? 0);
    const liveXtraCap = finiteNonNegative("Batas Shopee Live XTRA per unit", input.liveXtraCapPerUnit ?? 20000);
    const videoXtraRate = finiteNonNegative("Shopee Video XTRA", input.videoXtraPercent ?? 0);
    const videoXtraCap = finiteNonNegative("Batas Shopee Video XTRA per unit", input.videoXtraCapPerUnit ?? 20000);
    const spaylaterRate = finiteNonNegative("SPayLater XTRA", input.spaylaterPercent ?? 0);
    const affiliateEligible = Boolean(input.affiliateEligible);
    const affiliateRate = affiliateEligible
      ? finiteNonNegative("Komisi affiliate / AMS", input.affiliatePercent ?? 0)
      : 0;
    const affiliateAdditionalDeduction = affiliateEligible
      ? finiteNonNegative("Pengurang tambahan dasar affiliate per pesanan", input.affiliateAdditionalDeductionPerOrder ?? 0)
      : 0;
    const affiliateVatRate = affiliateEligible
      ? finiteNonNegative("PPN atas komisi affiliate / AMS", input.affiliateVatPercent ?? 11)
      : 0;
    if (affiliateVatRate >= 100) {
      throw new RangeError("Persentase PPN affiliate harus kurang dari 100%.");
    }
    const shippingSavingsFee = input.shippingSavingsJoined
      ? finiteNonNegative("Program Hemat Biaya Kirim per pesanan", input.shippingSavingsFeePerOrder ?? 0)
      : 0;
    const manualPerUnit = finiteNonNegative("Biaya program lain per unit", input.manualFeePerUnit ?? 0);
    const manualPerOrder = finiteNonNegative("Biaya program lain per pesanan", input.manualFeePerOrder ?? 0);

    if (quantity <= 0 || !Number.isInteger(quantity)) {
      throw new RangeError("Kuantitas harus bilangan bulat lebih dari nol.");
    }
    if (sellingPrice < 0) {
      throw new RangeError("Harga jual tidak boleh negatif.");
    }

    const exemptions = getShopeeExemptions(input);
    const effectiveAdminRate = exemptions.nonStarAdminExempt ? 0 : adminRate;
    if (!exemptions.nonStarAdminExempt && !adminRateConfirmed) {
      throw new RangeError("Konfirmasi bahwa tarif administrasi sudah diperiksa di Seller Centre.");
    }
    const adminFee = baseTotal * effectiveAdminRate / 100;

    const isMall = status === "Shopee Mall";
    const mallPaymentFeePerUnit = isMall
      ? Math.min(basePerUnit * mallPaymentRate / 100, mallPaymentCap)
      : 0;
    const mallPaymentFee = mallPaymentFeePerUnit * quantity;

    let xtraRule = null;
    let xtraFeePerUnit = 0;
    if (input.xtraJoined) {
      xtraRule = getShopeeXtraRule({ ...input, sellerStatus: status });
      xtraFeePerUnit = Math.min(basePerUnit * xtraRule.ratePercent / 100, xtraRule.capPerUnit);
    }
    const xtraFee = xtraFeePerUnit * quantity;

    const preorderFee = input.preorderEligible
      ? baseTotal * preorderRate / 100
      : 0;

    // Promo XTRA and Promo XTRA+ are mutually exclusive options in this calculator.
    if (input.promoXtraJoined && input.promoXtraPlusJoined) {
      throw new RangeError("Pilih salah satu: Promo XTRA atau Promo XTRA+.");
    }
    const promoXtraFeePerUnit = input.promoXtraJoined
      ? Math.min(basePerUnit * promoXtraRate / 100, promoXtraCap)
      : 0;
    const promoXtraFee = promoXtraFeePerUnit * quantity;
    const promoXtraPlusFeePerUnit = input.promoXtraPlusJoined
      ? Math.min(basePerUnit * promoXtraPlusRate / 100, promoXtraPlusCap)
      : 0;
    const promoXtraPlusFee = promoXtraPlusFeePerUnit * quantity;

    if (input.liveXtraEligible && (liveXtraRate <= 0 || liveXtraCap <= 0)) {
      throw new RangeError("Isi tarif dan batas Live XTRA sesuai rincian Seller Centre.");
    }
    const liveXtraFeePerUnit = input.liveXtraEligible
      ? Math.min(basePerUnit * liveXtraRate / 100, liveXtraCap)
      : 0;
    const liveXtraFee = liveXtraFeePerUnit * quantity;
    if (input.videoXtraEligible && (videoXtraRate <= 0 || videoXtraCap <= 0)) {
      throw new RangeError("Isi tarif dan batas Video XTRA sesuai rincian Seller Centre.");
    }
    const videoXtraFeePerUnit = input.videoXtraEligible
      ? Math.min(basePerUnit * videoXtraRate / 100, videoXtraCap)
      : 0;
    const videoXtraFee = videoXtraFeePerUnit * quantity;
    if (input.spaylaterEligible && spaylaterRate <= 0) {
      throw new RangeError("Isi tarif SPayLater XTRA sesuai tenor dan rincian Seller Centre.");
    }
    const spaylaterFee = input.spaylaterEligible
      ? baseTotal * spaylaterRate / 100
      : 0;
    if (affiliateEligible && affiliateRate <= 0) {
      throw new RangeError("Isi komisi affiliate / AMS yang berlaku untuk pesanan ini.");
    }
    // Shopee defines the affiliate commission base as net completed-purchase value.
    // baseTotal is the item value after seller discount; additional voucher/shipping/coin deductions are entered per order.
    const affiliateBaseValue = affiliateEligible
      ? Math.max(0, baseTotal - affiliateAdditionalDeduction)
      : 0;
    const affiliateFee = affiliateEligible
      ? affiliateBaseValue * affiliateRate / 100
      : 0;
    const affiliateVatFee = affiliateEligible
      ? affiliateFee * affiliateVatRate / 100
      : 0;
    const affiliateTotalFee = affiliateFee + affiliateVatFee;

    if (input.shippingSavingsJoined && shippingSavingsFee <= 0) {
      throw new RangeError("Isi biaya Program Hemat Biaya Kirim dari rincian akun. Tarif dapat berbeda antarpenjual.");
    }

    const totalVariableRate = effectiveAdminRate +
      (isMall ? mallPaymentRate : 0) +
      (input.xtraJoined ? xtraRule.ratePercent : 0) +
      (input.preorderEligible ? preorderRate : 0) +
      (input.promoXtraJoined ? promoXtraRate : 0) +
      (input.promoXtraPlusJoined ? promoXtraPlusRate : 0) +
      (input.liveXtraEligible ? liveXtraRate : 0) +
      (input.videoXtraEligible ? videoXtraRate : 0) +
      (input.spaylaterEligible ? spaylaterRate : 0) +
      (affiliateRate * (1 + affiliateVatRate / 100));
    if (totalVariableRate >= 100) {
      throw new RangeError("Total biaya persentase Shopee harus kurang dari 100%. Periksa tarif administrasi dan program.");
    }

    const orderProcessingFee = exemptions.orderProcessingExempt ? 0 : orderFeeValue;
    const manualProgramFee = manualPerUnit * quantity + manualPerOrder;
    const salesValue = baseTotal;
    const totalFee = adminFee + mallPaymentFee + xtraFee + preorderFee +
      promoXtraFee + promoXtraPlusFee + liveXtraFee + videoXtraFee +
      spaylaterFee + affiliateFee + affiliateVatFee + orderProcessingFee + shippingSavingsFee +
      manualProgramFee;
    const netProceeds = salesValue - totalFee;
    const totalCost = hpp * quantity;
    const netProfit = netProceeds - totalCost;

    return {
      sellingPricePerUnit: sellingPrice,
      hppPerUnit: hpp,
      quantity,
      discountPerUnit: discount,
      salesValue,
      basePerUnit,
      baseTotal,
      adminPercent: effectiveAdminRate,
      adminFee,
      adminRateConfirmed,
      adminExempt: exemptions.nonStarAdminExempt,
      mallPaymentPercent: isMall ? mallPaymentRate : 0,
      mallPaymentFeePerUnit,
      mallPaymentFee,
      xtraJoined: Boolean(input.xtraJoined),
      xtraRule,
      xtraFeePerUnit,
      xtraFee,
      preorderEligible: Boolean(input.preorderEligible),
      preorderPercent: input.preorderEligible ? preorderRate : 0,
      preorderFee,
      promoXtraJoined: Boolean(input.promoXtraJoined),
      promoXtraPercent: input.promoXtraJoined ? promoXtraRate : 0,
      promoXtraCapPerUnit: input.promoXtraJoined ? promoXtraCap : 0,
      promoXtraFeePerUnit,
      promoXtraFee,
      promoXtraPlusJoined: Boolean(input.promoXtraPlusJoined),
      promoXtraPlusPercent: input.promoXtraPlusJoined ? promoXtraPlusRate : 0,
      promoXtraPlusCapPerUnit: input.promoXtraPlusJoined ? promoXtraPlusCap : 0,
      promoXtraPlusFeePerUnit,
      promoXtraPlusFee,
      liveXtraEligible: Boolean(input.liveXtraEligible),
      liveXtraPercent: input.liveXtraEligible ? liveXtraRate : 0,
      liveXtraFeePerUnit,
      liveXtraFee,
      videoXtraEligible: Boolean(input.videoXtraEligible),
      videoXtraPercent: input.videoXtraEligible ? videoXtraRate : 0,
      videoXtraFeePerUnit,
      videoXtraFee,
      spaylaterEligible: Boolean(input.spaylaterEligible),
      spaylaterPercent: input.spaylaterEligible ? spaylaterRate : 0,
      spaylaterFee,
      affiliateEligible,
      affiliatePercent: affiliateRate,
      affiliateAdditionalDeduction,
      affiliateBaseValue,
      affiliateFee,
      affiliateVatPercent: affiliateVatRate,
      affiliateVatFee,
      affiliateTotalFee,
      shippingSavingsFee,
      totalVariableRate,
      orderProcessingFee,
      orderProcessingExempt: exemptions.orderProcessingExempt,
      manualProgramFee,
      totalFee,
      netProceeds,
      totalCost,
      netProfit,
      profitPercent: totalCost > 0 ? netProfit / totalCost * 100 : null,
      exemptions
    };
  }

  function calculateShopeeSingleProduct(input) {
    if (!input || typeof input !== "object") {
      throw new TypeError("Data perhitungan Shopee tidak valid.");
    }
    const hpp = finiteNonNegative("HPP per unit", input.hpp);
    if (hpp <= 0) throw new RangeError("HPP per unit harus lebih dari Rp0.");
    const quantity = Number(input.quantity ?? 1);
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new RangeError("Kuantitas harus bilangan bulat lebih dari nol.");
    }
    const targetPercent = finiteNonNegative("Target profit", input.targetPercent ?? 0);
    const step = finiteNonNegative("Pembulatan harga", input.roundingStep ?? 1000);
    if (step <= 0) throw new RangeError("Pembulatan harga harus lebih dari nol.");

    const transactionDate = parseISODate(input.transactionDate, "Tanggal transaksi");
    if (!transactionDate) throw new RangeError("Tanggal transaksi wajib diisi.");

    const targetProfit = hpp * quantity * targetPercent / 100;
    const discount = finiteNonNegative("Diskon/voucher penjual per unit", input.discount ?? 0);
    let low = Math.max(0, Math.floor(discount));
    let high = Math.max(1000, Math.ceil(hpp * (1 + targetPercent / 100) + discount + 5000));

    let probe = calculateShopeeAtPrice(input, high);
    while (probe.netProfit < targetProfit && high < 1e12) {
      high = Math.min(1e12, high * 2);
      probe = calculateShopeeAtPrice(input, high);
    }
    if (probe.netProfit < targetProfit) {
      throw new RangeError("Target profit tidak dapat dicapai dengan kombinasi biaya yang dimasukkan.");
    }

    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      const result = calculateShopeeAtPrice(input, mid);
      if (result.netProfit >= targetProfit) high = mid;
      else low = mid + 1;
    }

    const rawRequiredPrice = high;
    const sellingPrice = Math.ceil((rawRequiredPrice - 1e-9) / step) * step;
    const result = calculateShopeeAtPrice(input, sellingPrice);
    return {
      ...result,
      rawRequiredPrice,
      sellingPrice,
      roundingStep: step,
      targetPercent,
      targetProfit,
      targetAchieved: result.netProfit + 1e-7 >= targetProfit
    };
  }


  return { calculateSingleProduct, calculateShopeeSingleProduct, calculateShopeeAtPrice, getShopeeXtraRule, getShopeeExemptions, allocateOrderFee, calculateMultiProductOrder };
});
