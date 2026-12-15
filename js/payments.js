"use strict";

// KAAMNAMA AI — PAYMENTS MODULE

function renderPayments() {
  const tbody = $("paymentsRows");
  if (!tbody) return;

  const payments = Array.isArray(D.payments) ? [...D.payments] : [];
  const customers = Array.isArray(D.customers) ? D.customers : [];
  const suppliers = Array.isArray(D.suppliers) ? D.suppliers : [];

  payments.sort((a, b) =>
    new Date(b.created_at || 0) - new Date(a.created_at || 0)
  );

  if (!payments.length) {
    tbody.innerHTML = `<tr><td colspan="5">No payments found</td></tr>`;
    return;
  }

  tbody.innerHTML = payments.map(p => {
    const received = p.payment_type === "received";
    const paid = p.payment_type === "paid";

    const customer = customers.find(
      c => String(c.id) === String(p.customer_id)
    );

    const supplier = suppliers.find(
      s => String(s.id) === String(p.supplier_id)
    );

    const name = received
      ? customer?.name || "Customer"
      : paid
        ? supplier?.name || "Supplier"
        : "-";

    return `
      <tr>
        <td>${received ? "Customer payment (Received)" : paid ? "Supplier payment (Paid)" : "Unknown"}</td>
        <td>${money(p.amount)}</td>
        <td>${esc(received ? name : "-")}</td>
        <td>${esc(paid ? name : "-")}</td>
        <td>${date(p.created_at)}</td>
      </tr>
    `;
  }).join("");
}

function getPaymentSummary() {
  const payments = Array.isArray(D.payments) ? D.payments : [];

  const received = payments
    .filter(p => p.payment_type === "received")
    .reduce((s, p) => s + n(p.amount), 0);

  const paid = payments
    .filter(p => p.payment_type === "paid")
    .reduce((s, p) => s + n(p.amount), 0);

  return {
    totalPayments: payments.length,
    totalReceived: received,
    totalPaid: paid,
    netPayments: received - paid
  };
}

function findPayment(id) {
  return (D.payments || []).find(
    p => String(p.id) === String(id)
  ) || null;
}