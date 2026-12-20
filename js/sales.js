
"use strict";

// ===================================
// KAAMNAMA AI — SALES V6
// ===================================

// SALES SUMMARY
function getSalesSummary() {
  const sales = Array.isArray(D.sales) ? D.sales : [];

  const totalSales = sales.reduce(
    (sum, sale) => sum + n(sale.total_amount),
    0
  );

  const totalPaid = sales.reduce(
    (sum, sale) => sum + n(sale.paid_amount),
    0
  );

  return {
    totalSales,
    totalPaid,
    totalDue: totalSales - totalPaid,
    totalInvoices: sales.length
  };
}

// FIND SALE
function findSale(id) {
  return D.sales.find(
    sale => String(sale.id) === String(id)
  ) || null;
}

// ===================================
// RENDER SALES
// ===================================

function renderSales() {
  const element = $("salesRows");
  if (!element) return;

  const sales = Array.isArray(D.sales) ? D.sales : [];

  const sorted = [...sales].sort((a, b) =>
    new Date(b.created_at || b.sale_date || 0) -
    new Date(a.created_at || a.sale_date || 0)
  );

  if (!sorted.length) {
    element.innerHTML = `
      <tr>
        <td colspan="7" class="empty">
          No sales records yet.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = sorted.map(sale => {
    const customer = D.customers.find(
      item => String(item.id) === String(sale.customer_id)
    );

    const total = n(sale.total_amount);
    const paid = n(sale.paid_amount);
    const due = total - paid;

    const saleDate = sale.sale_date || sale.created_at;

    return `
      <tr>
        <td>${esc(sale.invoice_number || "-")}</td>

        <td>${esc(customer?.name || "Walk-in")}</td>

        <td>${esc(money(total))}</td>

        <td>${esc(money(paid))}</td>

        <td>${esc(money(due))}</td>

        <td>${esc(date(saleDate))}</td>

        <td>
          <button
            class="btn"
            onclick="viewRecordDetails('sales','${esc(sale.id)}')">
            Details
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

console.log("KaamNama Sales V6 loaded.");
