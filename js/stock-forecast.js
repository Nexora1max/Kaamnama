
"use strict";

// ===================================
// KAAMNAMA AI — STOCK FORECAST V6
// ===================================

// CHECK STOCK STATUS
function getStockStatus(product) {
  const stock = n(product?.stock_quantity);
  const minimum = n(product?.low_stock_limit);

  if (stock <= 0) return "OUT OF STOCK";
  if (stock <= minimum) return "LOW STOCK";

  return "IN STOCK";
}

// GET STOCK ALERTS
function getStockAlerts() {
  return (D.products || []).filter(product =>
    getStockStatus(product) !== "IN STOCK"
  );
}

// ESTIMATE STOCK COVERAGE
function estimateStockCoverage(product) {
  const productId = String(product?.id || "");
  const currentStock = n(product?.stock_quantity);

  if (!productId || currentStock <= 0) return 0;

  const sales = (D.sales || []).filter(sale => {
    const saleDate = new Date(
      sale.created_at || sale.sale_date || 0
    );

    const daysAgo =
      (Date.now() - saleDate.getTime()) /
      (1000 * 60 * 60 * 24);

    return !Number.isNaN(saleDate.getTime()) &&
      daysAgo >= 0 && daysAgo <= 30;
  });

  let quantitySold = 0;

  sales.forEach(sale => {
    const items = sale.items || sale.sale_items || [];

    items.forEach(item => {
      if (String(item.product_id) === productId) {
        quantitySold += n(item.quantity);
      }
    });
  });

  if (quantitySold <= 0) return null;

  const dailyAverage = quantitySold / 30;

  return Math.floor(currentStock / dailyAverage);
}

// STOCK FORECAST SUMMARY
function getStockForecastSummary() {
  const products = D.products || [];

  const outOfStock = products.filter(
    p => getStockStatus(p) === "OUT OF STOCK"
  ).length;

  const lowStock = products.filter(
    p => getStockStatus(p) === "LOW STOCK"
  ).length;

  const inStock = products.filter(
    p => getStockStatus(p) === "IN STOCK"
  ).length;

  return {
    totalProducts: products.length,
    outOfStock,
    lowStock,
    inStock,
    alerts: outOfStock + lowStock
  };
}

// STOCK FORECAST RENDER
// Does not overwrite Business Brain's stockBrainRows.
function renderStockForecast() {
  const summary = getStockForecastSummary();

  const totalElement = $("forecastTotal");
  const lowElement = $("forecastLowStock");
  const outElement = $("forecastOutOfStock");

  if (totalElement) {
    totalElement.textContent = summary.totalProducts;
  }

  if (lowElement) {
    lowElement.textContent = summary.lowStock;
  }

  if (outElement) {
    outElement.textContent = summary.outOfStock;
  }

  // Use a separate table only if the page already has one.
  const rows = $("stockForecastRows");

  if (rows) {
    const alerts = getStockAlerts();

    rows.innerHTML = alerts.length
      ? alerts.map(product => `
          <tr>
            <td>${esc(product.name || "-")}</td>
            <td>${n(product.stock_quantity)}</td>
            <td>${n(product.low_stock_limit)}</td>
            <td>${esc(getStockStatus(product))}</td>
          </tr>
        `).join("")
      : `
          <tr>
            <td colspan="4" class="empty">
              No stock alerts.
            </td>
          </tr>
        `;
  }
}

console.log("KaamNama Stock Forecast V6 loaded.");
