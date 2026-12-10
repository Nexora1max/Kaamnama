
"use strict";

// STOCK STATUS
function getStockStatus(product) {
  const available = Number(product?.stock_quantity || 0);
  const minimum = Number(product?.low_stock_limit || 0);

  return available <= minimum ? "LOW STOCK" : "OK";
}

// GET LOW STOCK PRODUCTS
function getStockAlerts() {
  if (!Array.isArray(D.products)) return [];

  return D.products.filter(product =>
    getStockStatus(product) === "LOW STOCK"
  );
}

// STOCK SUMMARY
function getStockForecastSummary() {
  const products = Array.isArray(D.products) ? D.products : [];
  const lowStock = getStockAlerts();

  return {
    totalProducts: products.length,
    lowStockCount: lowStock.length,
    lowStockProducts: lowStock.map(product => ({
      id: product.id,
      name: product.name,
      available: Number(product.stock_quantity || 0),
      minimum: Number(product.low_stock_limit || 0)
    }))
  };
}
