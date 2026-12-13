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

  return { calculateSingleProduct, allocateOrderFee, calculateMultiProductOrder };
});
