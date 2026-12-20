
"use strict";

// ===================================
// KAAMNAMA AI — PRODUCTS V6
// ===================================

// PRODUCT SUMMARY
function getProductSummary() {
  const products = Array.isArray(D.products)
    ? D.products : [];

  const totalStockValue = products.reduce(
    (sum, product) =>
      sum + (
        n(product.stock_quantity) *
        n(product.purchase_price)
      ),
    0
  );

  const lowStock = products.filter(product =>
    getStockStatus(product) !== "IN STOCK"
  ).length;

  return {
    totalProducts: products.length,
    totalStockValue,
    lowStock
  };
}

// FIND PRODUCT
function findProduct(id) {
  return D.products.find(
    product => String(product.id) === String(id)
  ) || null;
}

// ===================================
// PRODUCT RENDERING
// ===================================

function renderProducts() {
  const element = $("productsRows");
  if (!element) return;

  const products = Array.isArray(D.products)
    ? D.products : [];

  const search = $("searchProducts")
    ?.value.trim().toLowerCase() || "";

  const filtered = products.filter(product => {
    const name = String(product.name || "").toLowerCase();
    const sku = String(product.sku || "").toLowerCase();

    return name.includes(search) || sku.includes(search);
  });

  if (!filtered.length) {
    element.innerHTML = `
      <tr>
        <td colspan="7" class="empty">
          No products found.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = filtered.map(product => {
    const stock = n(product.stock_quantity);
    const purchasePrice = n(product.purchase_price);
    const salePrice = n(product.sale_price);

    const stockValue = stock * purchasePrice;

    const status = typeof getStockStatus === "function"
      ? getStockStatus(product)
      : stock <= 0
        ? "OUT OF STOCK"
        : stock <= n(product.low_stock_limit)
          ? "LOW STOCK"
          : "IN STOCK";

    return `
      <tr>
        <td>${esc(product.name || "-")}</td>

        <td>${esc(product.sku || "-")}</td>

        <td>${esc(money(purchasePrice))}</td>

        <td>${esc(money(salePrice))}</td>

        <td>${esc(stock)}</td>

        <td>${esc(money(stockValue))}</td>

        <td>
          ${action("products", product.id)}
        </td>
      </tr>
    `;
  }).join("");
}

// ===================================
// PRODUCT LOOKUP
// ===================================

function getProductById(id) {
  return findProduct(id);
}

console.log("KaamNama Products V6 loaded.");
