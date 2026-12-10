"use strict";

// KAAMNAMA AI — SUPPLIERS MODULE

function renderSuppliers() {
  tableRows(
    "supplierRows",
    D.suppliers.map(s => `
      <tr>
        <td>${esc(s.name)}</td>
        <td>${esc(s.phone || "—")}</td>
        <td>${esc(s.email || "—")}</td>
        <td>${money(supplierDue(s.id))}</td>
        <td>${action("suppliers", s.id)}</td>
      </tr>
    `),
    5
  );
}

function getSupplier(supplierId) {
  return D.suppliers.find(s => s.id === supplierId) || null;
}

function getSupplierPurchases(supplierId) {
  return D.purchases.filter(
    p => p.supplier_id === supplierId
  );
}

function getSupplierTotal(supplierId) {
  return getSupplierPurchases(supplierId).reduce(
    (sum, p) => sum + n(p.total), 0
  );
}

function getSupplierBalance(supplierId) {
  return supplierDue(supplierId);
}