
"use strict";

// KAAMNAMA AI — PAYMENTS MODULE

function renderPayments() {
  const tbody = $("paymentsRows");
  if (!tbody) return;

  const payments = [...(D.payments || [])].sort(
    (a, b) =>
      new Date(b.created_at || 0) - new Date(a.created_at || 0)
  );

  if (!payments.length) {
    tbody.innerHTML =
      `<tr><td colspan="5">No payments found</td></tr>`;
    return;
  }

  tbody.innerHTML = payments.map(payment => {
    const isReceived = payment.payment_type === "received";

    const customer = (D.customers || []).find(
      c => String(c.id) === String(payment.customer_id)
    );

    const supplier = (D.suppliers || []).find(
      s => String(s.id) === String(payment.supplier_id)
    );

    return `
      <tr>
        <td>${isReceived ? "Received" : "Paid"}</td>
        <td>${esc(
          isReceived
            ? customer?.name || "Customer"
            : supplier?.name || "Supplier"
        )}</td>
        <td>${money(payment.amount)}</td>
        <td>${date(payment.created_at)}</td>
        <td>${esc(payment.notes || "-")}</td>
      </tr>
    `;
  }).join("");
}

// PAYMENT SUMMARY
function getPaymentSummary() {
  const payments = D.payments || [];

  const received = payments
    .filter(p => p.payment_type === "received")
    .reduce((sum, p) => sum + n(p.amount), 0);

  const paid = payments
    .filter(p => p.payment_type === "paid")
    .reduce((sum, p) => sum + n(p.amount), 0);

  return {
    totalPayments: payments.length,
    totalReceived: received,
    totalPaid: paid,
    netPayments: received - paid
  };
}

// FIND PAYMENT
function findPayment(paymentId) {
  return (D.payments || []).find(
    payment => String(payment.id) === String(paymentId)
  ) || null;
}
