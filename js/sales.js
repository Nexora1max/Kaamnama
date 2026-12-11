
"use strict";

// ===================================
// KAAMNAMA AI — SALES MODULE
// ===================================

// RENDER SALES
function renderSales() {
  const tbody = $("salesRows");

  if (!tbody) return;

  const sales = Array.isArray(D.sales)
    ? [...D.sales]
    : [];

  const customers = Array.isArray(D.customers)
    ? D.customers
    : [];

  sales.sort((a, b) =>
    new Date(b.created_at || 0) -
    new Date(a.created_at || 0)
  );

  if (!sales.length) {
    tbody.innerHTML =
      `<tr><td colspan="6">No sales found</td></tr>`;
    return;
  }

  tbody.innerHTML = sales.map(sale => {
    const customer = customers.find(
      c => String(c.id) === String(sale.customer_id)
    );

    const total = n(sale.total_amount);
    const paid = n(sale.paid_amount);
    const due = Math.max(0, total - paid);

    return `
      <tr>
        <td>${esc(sale.invoice_number || "-")}</td>

        <td>
          ${esc(customer?.name || "Walk-in Customer")}
        </td>

        <td>${money(total)}</td>
        <td>${money(paid)}</td>
        <td>${money(due)}</td>
        <td>${date(sale.created_at)}</td>
      </tr>
    `;
  }).join("");
}

// ===================================
// SALES SUMMARY
// ===================================

function getSalesSummary() {
  const sales = Array.isArray(D.sales)
    ? D.sales
    : [];

  return {
    totalInvoices: sales.length,

    totalSales: sales.reduce(
      (sum, sale) =>
        sum + n(sale.total_amount),
      0
    ),

    totalReceived: sales.reduce(
      (sum, sale) =>
        sum + n(sale.paid_amount),
      0
    ),

    totalDue: sales.reduce(
      (sum, sale) =>
        sum + Math.max(
          0,
          n(sale.total_amount) - n(sale.paid_amount)
        ),
      0
    )
  };
}

// ===================================
// FIND SALE
// ===================================

function findSale(saleId) {
  const sales = Array.isArray(D.sales)
    ? D.sales
    : [];

  return sales.find(
    sale =>
      String(sale.id) === String(saleId)
  ) || null;
}
