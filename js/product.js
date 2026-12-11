
"use strict";

// ===================================
// KAAMNAMA AI — PRODUCTS MODULE
// ===================================

// RENDER PRODUCTS
function renderProducts() {
  const tbody = $("productsRows");

  if (!tbody) return;

  const products = Array.isArray(D.products)
    ? D.products
    : [];

  if (!products.length) {
    tbody.innerHTML =
      `<tr><td colspan="7">No products found</td></tr>`;
    return;
  }

  tbody.innerHTML = products.map(product => {
    const stock = n(product.stock_quantity);
    const status = typeof getStockStatus === "function"
      ? getStockStatus(product)
      : (stock <= n(product.low_stock_limit)
          ? "LOW STOCK"
          : "OK");

    const isLow = status === "LOW STOCK";

    return `
      <tr>
        <td>${esc(product.name || "-")}</td>
        <td>${esc(product.sku || "-")}</td>
        <td>${money(product.purchase_price)}</td>
        <td>${money(product.sale_price)}</td>
        <td>${stock}</td>

        <td>
          <span class="${isLow ? "low-stock" : "stock-ok"}">
            ${isLow ? "LOW STOCK" : "IN STOCK"}
          </span>
        </td>

        <td>
          <button
            type="button"
            onclick="editRecord('products','${esc(product.id)}')">
            Edit
          </button>

          <button
            type="button"
            onclick="deleteRecord('products','${esc(product.id)}')">
            Delete
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// ===================================
// PRODUCT SUMMARY
// ===================================

function getProductSummary() {
  const products = Array.isArray(D.products)
    ? D.products
    : [];

  return {
    totalProducts: products.length,

    totalStockUnits: products.reduce(
      (sum, product) =>
        sum + n(product.stock_quantity),
      0
    ),

    totalStockValue: products.reduce(
      (sum, product) =>
        sum +
        n(product.stock_quantity) *
        n(product.purchase_price),
      0
    ),

    lowStockCount: products.filter(
      product => typeof getStockStatus === "function"
        ? getStockStatus(product) === "LOW STOCK"
        : n(product.stock_quantity) <= n(product.low_stock_limit)
    ).length
  };
}

// ===================================
// FIND PRODUCT
// ===================================

function findProduct(productId) {
  const products = Array.isArray(D.products)
    ? D.products
    : [];

  return products.find(
    product =>
      String(product.id) === String(productId)
  ) || null;
}
