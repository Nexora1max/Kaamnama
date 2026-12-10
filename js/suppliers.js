
"use strict";

// KAAMNAMA AI — SUPPLIERS MODULE

function renderSuppliers() {
  const tbody = $("suppliersRows");
  if (!tbody) return;

  const suppliers = D.suppliers || [];

  if (!suppliers.length) {
    tbody.innerHTML =
      `<tr><td colspan="5">No suppliers found</td></tr>`;
    return;
  }

  tbody.innerHTML = suppliers.map(supplier => {
    const due = typeof supplierDue === "function"
      ? supplierDue(supplier)
      : n(supplier.opening_balance);

    return `
      <tr>
        <td>${esc(supplier.name)}</td>
        <td>${esc(supplier.phone || "-")}</td>
        <td>${money(supplier.opening_balance)}</td>
        <td>${money(due)}</td>
        <td>
          <button onclick="editRecord('suppliers','${esc(supplier.id)}')">
            Edit
          </button>
          <button onclick="deleteRecord('suppliers','${esc(supplier.id)}')">
            Delete
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// SUPPLIER SUMMARY
function getSupplierSummary() {
  const suppliers = D.suppliers || [];

  return {
    totalSuppliers: suppliers.length,

    totalOpeningBalance: suppliers.reduce(
      (sum, supplier) => sum + n(supplier.opening_balance), 0
    ),

    totalPayable: suppliers.reduce((sum, supplier) => {
      return sum + (
        typeof supplierDue === "function"
          ? supplierDue(supplier)
          : n(supplier.opening_balance)
      );
    }, 0)
  };
}

// FIND SUPPLIER
function findSupplier(supplierId) {
  return suppliersafe(supplierId);
}

function suppliersafe(supplierId) {
  return (D.suppliers || []).find(
    supplier => String(supplier.id) === String(supplierId)
  ) || null;
}
