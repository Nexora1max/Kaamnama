"use strict";

// KAAMNAMA AI — PURCHASES MODULE

function renderPurchases() {
  tableRows(
    "purchaseRows",
    D.purchases.map(p => `
      <tr>
        <td>${esc(p.invoice_no || p.id)}</td>
        <td>${esc(p.supplier_name || "—")}</td>
        <td>${money(p.total)}</td>
        <td>${date(p.created_at)}</td>
      </tr>
    `),
    4
  );
}

function getPurchase(purchaseId) {
  return D.purchases.find(p => p.id === purchaseId) || null;
}

function getPurchasesTotal() {
  return D.purchases.reduce(
    (sum, purchase) => sum + n(purchase.total), 0
  );
}

function getPurchasesBySupplier(supplierId) {
  return D.purchases.filter(
    purchase => purchase.supplier_id === supplierId
  );
}

function getPurchaseCount() {
  return D.purchases.length;
}