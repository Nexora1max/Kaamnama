
"use strict";

// KAAMNAMA AI — STOCK FORECAST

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
  const products = Array.isArray(D.products)
    ? D.products
    : [];

  return products.filter(product =>
    getStockStatus(product) !== "IN STOCK"
  );
}

// ESTIMATE STOCK COVERAGE
function estimateStockCoverage(product) {
  const stock = n(product?.stock_quantity);

  const sales = Array.isArray(D.sales)
    ? D.sales.filter(sale =>
        (sale.status || "").toLowerCase() === "completed"
      )
    : [];

  const productSales = sales.reduce((total, sale) => {
    const items = Array.isArray(sale.items)
      ? sale.items
      : Array.isArray(sale.sale_items)
        ? sale.sale_items
        : [];

    const sold = items
      .filter(item =>
        String(item.product_id) === String(product.id)
      )
      .reduce(
        (sum, item) => sum + n(item.quantity),
        0
      );

    return total + sold;
  }, 0);

  if (productSales <= 0) return null;

  const dailyAverage = productSales / 30;

  if (dailyAverage <= 0) return null;

  return Math.floor(stock / dailyAverage);
}

// BUILD STOCK FORECAST
function getStockForecastSummary() {
  const products = Array.isArray(D.products)
    ? D.products
    : [];

  const alerts = getStockAlerts();

  return {
    totalProducts: products.length,

    lowStockCount: alerts.filter(
      p => getStockStatus(p) === "LOW STOCK"
    ).length,

    outOfStockCount: alerts.filter(
      p => getStockStatus(p) === "OUT OF STOCK"
    ).length,

    products: products.map(product => ({
      id: product.id,
      name: product.name || "Unnamed Product",
      stock: n(product.stock_quantity),
      minimum: n(product.low_stock_limit),
      status: getStockStatus(product),
      estimatedDaysLeft:
        estimateStockCoverage(product)
    }))
  };
}

// RENDER STOCK FORECAST
function renderStockForecast() {
  const element = $("stockBrainRows");

  if (!element) return;

  const forecast = getStockForecastSummary();

  element.innerHTML = forecast.products.length
    ? forecast.products.map(product => `
        <tr>
          <td>${esc(product.name)}</td>
          <td>${product.stock}</td>
          <td>${product.minimum}</td>
          <td>${esc(product.status)}</td>
          <td>
            ${
              product.estimatedDaysLeft === null
                ? "Not enough sales data"
                : product.estimatedDaysLeft + " days (estimate)"
            }
          </td>
        </tr>
      `).join("")
    : `<tr><td colspan="5">No products found</td></tr>`;
}
