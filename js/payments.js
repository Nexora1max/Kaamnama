
"use strict";

// ===================================
// KAAMNAMA AI — PAYMENTS MODULE
// ===================================

// RENDER PAYMENTS
function renderPayments() {
  const tbody = $("paymentsRows");

  if (!tbody) return;

  const payments = Array.isArray(D.payments)
    ? [...D.payments]
    : [];

  const customers = Array.isArray(D.customers)
    ? D.customers
    : [];

  const suppliers = Array.isArray(D.suppliers)
    ? D.suppliers
    : [];

  payments.sort((a, b) =>
    new Date(b.created_at || 0) -
    new Date(a.created_at || 0)
  );

  if (!payments.length) {
    tbody.innerHTML =
      `<tr><td colspan="5">No payments found</td></tr>`;
    return;
  }

  tbody.innerHTML = payments.map(payment => {
    const isReceived = payment.payment_type === "received";
    const isPaid = payment.payment_type === "paid";

    const customer = customers.find(
      c => String(c.id) === String(payment.customer_id)
    );

    const supplier = suppliers.find(
      s => String(s.id) === String(payment.supplier_id)
    );

    const type = isReceived
      ? "Received"
      : isPaid
        ? "Paid"
        : "Unknown";

    const name = isReceived
      ? customer?.name || "Customer"
      : isPaid
        ? supplier?.name || "Supplier"
        : "-";

    return `
      <tr>
        <td>${type}</td>
        <td>${esc(name)}</td>
        <td>${money(payment.amount)}</td>
        <td>${date(payment.created_at)}</td>
        <td>${esc(payment.notes || "-")}</td>
      </tr>
    `;
  }).join("");
}

// ===================================
// PAYMENT SUMMARY
// ===================================

function getPaymentSummary() {
  const payments = Array.isArray(D.payments)
    ? D.payments
    : [];

  const received = payments
    .filter(p => p.payment_type === "received")
    .reduce(
      (sum, p) => sum + n(p.amount),
      0
    );

  const paid = payments
    .filter(p => p.payment_type === "paid")
    .reduce(
      (sum, p) => sum + n(p.amount),
      0
    );

  return {
    totalPayments: payments.length,
    totalReceived: received,
    totalPaid: paid,
    netPayments: received - paid
  };
}

// ===================================
// FIND PAYMENT
// ===================================

function findPayment(paymentId) {
  const payments = Array.isArray(D.payments)
    ? D.payments
    : [];

  return payments.find(
    payment =>
      String(payment.id) === String(paymentId)
  ) || null;
}
