"use strict";

// KAAMNAMA AI — PRODUCTS MODULE

function renderProducts() {
  tableRows(
    "productRows",
    D.products.map(p => `
      <tr>
        <td>${esc(p.name)}</td>
        <td>${esc(p.category || "—")}</td>
        <td>${n(p.stock)}</td>
        <td>${money(p.cost_price)}</td>
        <td>${money(p.sale_price)}</td>
        <td>${action("products", p.id)}</td>
      </tr>
    `),
    6
  );
}

function getProduct(productId) {
  return D.products.find(p => p.id === productId) || null;
}

function getProductStock(productId) {
  const product = getProduct(productId);
  return product ? n(product.stock) : 0;
}

function getLowStockProducts() {
  return D.products.filter(p =>
    n(p.stock) <= n(p.low_stock_alert)
  );
}

function calculateProductValue(productId) {
  const product = getProduct(productId);
  if (!product) return 0;

  return n(product.stock) * n(product.cost_price);
}