import test from "node:test";
import assert from "node:assert/strict";
import {searchTikTokCategories,formatTikTokCategory,calculateTikTokOrder,recommendTikTokPrice} from "../produk-02-tiktok-shop/calculator-core.mjs";

const row={categoryL1:"Shoes",categoryL2:"Women's Shoes",categoryL3:"Sneakers",marketplaceCommissionPercent:10,mallCommissionPercent:11.7};
const dynamicRows=[{category_l1_official:"Shoes",dynamic_commission_percent:8}];

test("Indonesian keyword finds English official category row",()=>{
 const found=searchTikTokCategories("sepatu",[row]);
 assert.equal(found.length,1);
 assert.match(formatTikTokCategory(found[0].row),/^Sepatu/);
});

test("Indonesian multiword keyword finds women shoes",()=>{
 const found=searchTikTokCategories("sepatu wanita",[row]);
 assert.equal(found.length,1);
});

test("calculates pre-22 December fee schedule and order-level fees",()=>{
 const r=calculateTikTokOrder({row,dynamicRows,transactionDate:"2026-12-21",price:100000,hpp:50000,quantity:2,sellerDiscount:5000,logisticsFee:1000});
 assert.equal(r.ok,true);
 assert.equal(r.totalBase,190000);
 assert.equal(r.items.find(x=>x.name==="Komisi platform").amount,19000);
 assert.equal(r.items.find(x=>x.name==="Komisi dinamis").amount,15200);
 assert.equal(r.items.find(x=>x.name==="Biaya pemrosesan pesanan").amount,1250);
 assert.equal(r.payout,153550);
 assert.equal(r.profit,53550);
});

test("refuses to apply expired rates after 21 December without manual rates",()=>{
 const r=calculateTikTokOrder({row,dynamicRows,transactionDate:"2026-12-22",price:100000,hpp:50000});
 assert.equal(r.ok,false);
 assert.match(r.error,/belum terverifikasi/i);
});

test("uses manual rates and cap for post-change transactions",()=>{
 const r=calculateTikTokOrder({row,dynamicRows,transactionDate:"2026-12-22",price:100000,hpp:50000,manualPlatformRate:9,manualDynamicRate:6,manualDynamicCap:40000});
 assert.equal(r.ok,true);
 assert.equal(r.platformRate,9);
 assert.equal(r.dynamicRate,6);
 assert.equal(r.items.find(x=>x.name==="Komisi dinamis").amount,6000);
});

test("dynamic commission cap is applied per unit, not once per order",()=>{
 const r=calculateTikTokOrder({row,dynamicRows,transactionDate:"2026-12-21",price:1000000,hpp:500000,quantity:2});
 assert.equal(r.ok,true);
 assert.equal(r.items.find(x=>x.name==="Komisi dinamis").amount,120000);
});

test("recommends a price that reaches target profit",()=>{
 const options={row,dynamicRows,transactionDate:"2026-12-21",hpp:50000,quantity:1,sellerDiscount:0,logisticsFee:0,packagingCost:0,adCostPerOrder:0,affiliatePercent:0,growthXtraPercent:0,preOrder:false};
 const price=recommendTikTokPrice({...options,targetProfitPercent:30,rounding:1000});
 assert.ok(price>50000);
 const r=calculateTikTokOrder({...options,price});
 assert.ok(r.ok && r.profit>=15000);
});

test("Mall service fee cap is applied per unit",()=>{
 const r=calculateTikTokOrder({row,dynamicRows,transactionDate:"2026-12-21",storeType:"Mall",price:5000000,hpp:1000000,quantity:2,mallFeeBasePerUnit:5000000,manualMallRate:1.8});
 assert.equal(r.ok,true);
 assert.equal(r.items.find(x=>x.name==="Biaya layanan Mall").amount,100000);
});

test("Mall price recommendation recalculates estimated Mall fee as price changes",()=>{
 const options={row,dynamicRows,transactionDate:"2026-12-21",storeType:"Mall",hpp:50000,quantity:1,mallFeeBasePerUnit:60000,targetProfitPercent:30,rounding:1000};
 const price=recommendTikTokPrice(options);
 assert.ok(price>50000);
 const result=calculateTikTokOrder({...options,price,mallFeeBasePerUnit:null});
 assert.ok(result.ok && result.profit>=15000);
});

test("separates platform commission savings from Growth Xtra fee and first-50 order exemption",()=>{
 const r=calculateTikTokOrder({row,dynamicRows,transactionDate:"2026-12-21",price:100000,hpp:50000,platformSavingsPercent:2,growthXtraPercent:3,processingFeeExempt:true});
 assert.equal(r.ok,true);
 assert.equal(r.platformRate,8);
 assert.equal(r.items.find(x=>x.name==="Biaya pemrosesan pesanan").amount,0);
 assert.equal(r.items.find(x=>x.name==="Growth Xtra (input manual)").amount,3000);
 assert.ok(r.maxSafeAffiliatePercent>=0);
});
