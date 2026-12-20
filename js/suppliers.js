
"use strict";

// ===================================
// KAAMNAMA AI — SUPPLIERS V6
// ===================================

// SUPPLIER SUMMARY
function getSupplierSummary() {
  const suppliers = Array.isArray(D.suppliers)
    ? D.suppliers : [];

  const totalPurchases = D.purchases.reduce(
    (sum, purchase) => sum + n(purchase.total_amount),
    0
  );

  return {
    totalSuppliers: suppliers.length,
    totalPurchases
  };
}

// FIND SUPPLIER
function findSupplier(id) {
  return D.suppliers.find(
    supplier => String(supplier.id) === String(id)
  ) || null;
}

// ===================================
// SUPPLIER FINANCIALS
// ===================================

function getSupplierFinancials(supplier) {
  const purchases = D.purchases.filter(
    purchase =>
      String(purchase.supplier_id) === String(supplier.id)
  );

  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + n(purchase.total_amount),
    0
  );

  const opening = n(supplier.opening_balance);

  let payable;

  if (typeof supplierDue === "function") {
    payable = supplierDue(supplier.id);
  } else {
    const purchasePaid = purchases.reduce(
      (sum, purchase) => sum + n(purchase.paid_amount),
      0
    );

    const payments = D.payments.filter(
      payment =>
        String(payment.supplier_id) === String(supplier.id) &&
        payment.payment_type === "paid"
    );

    const additionalPaid = payments.reduce(
      (sum, payment) => sum + n(payment.amount),
      0
    );

    payable = opening + totalPurchases -
      purchasePaid - additionalPaid;
  }

  return {
    totalPurchases,
    payable,
    paid: opening + totalPurchases - payable
  };
}

// ===================================
// RENDER SUPPLIERS
// ===================================

function renderSuppliers() {
  const element = $("suppliersRows");
  if (!element) return;

  const suppliers = Array.isArray(D.suppliers)
    ? D.suppliers : [];

  if (!suppliers.length) {
    element.innerHTML = `
      <tr>
        <td colspan="7" class="empty">
          No suppliers found.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = suppliers.map(supplier => {
    const financial = getSupplierFinancials(supplier);

    return `
      <tr>
        <td>${esc(supplier.name || "-")}</td>

        <td>${esc(supplier.phone || "-")}</td>

        <td>${esc(money(supplier.opening_balance))}</td>

        <td>${esc(money(financial.totalPurchases))}</td>

        <td>${esc(money(financial.paid))}</td>

        <td>
          <strong>${esc(money(financial.payable))}</strong>
        </td>

        <td>
          ${action("suppliers", supplier.id)}
        </td>
      </tr>
    `;
  }).join("");
}

console.log("KaamNama Suppliers V6 loaded.");
