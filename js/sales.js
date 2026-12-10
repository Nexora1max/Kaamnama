"use strict";

// KAAMNAMA AI — SALES MODULE

function renderSales() {
  tableRows(
    "salesRows",
    D.sales.map(s => `
      <tr>
        <td>${esc(s.invoice_no || s.id)}</td>
        <td>${esc(s.customer_name || "Walk-in")}</td>
        <td>${money(s.total)}</td>
        <td>${esc(s.status || "Completed")}</td>
        <td>${date(s.created_at)}</td>
      </tr>
    `),
    5
  );
}

function getSale(saleId) {
  return D.sales.find(s => s.id === saleId) || null;
}

function getSalesTotal() {
  return D.sales.reduce(
    (sum, sale) => sum + n(sale.total), 0
  );
}

function getSalesCount() {
  return D.sales.length;
}

function getSalesByCustomer(customerId) {
  return D.sales.filter(
    sale => sale.customer_id === customerId
  );
}

function getCompletedSales() {
  return D.sales.filter(
    sale => sale.status === "completed"
  );
}