
"use strict";

// ===================================
// KAAMNAMA AI — PAYMENTS V6
// ===================================

// PAYMENT SUMMARY
function getPaymentSummary() {
  const payments = Array.isArray(D.payments)
    ? D.payments : [];

  const received = payments
    .filter(p => p.payment_type === "received")
    .reduce((sum, p) => sum + n(p.amount), 0);

  const paid = payments
    .filter(p => p.payment_type === "paid")
    .reduce((sum, p) => sum + n(p.amount), 0);

  return {
    totalReceived: received,
    totalPaid: paid,
    netPayments: received - paid
  };
}

// FIND PAYMENT
function findPayment(id) {
  return D.payments.find(
    payment => String(payment.id) === String(id)
  ) || null;
}

// ===================================
// RENDER PAYMENTS
// ===================================

function renderPayments() {
  const element = $("paymentsRows");
  if (!element) return;

  const payments = Array.isArray(D.payments)
    ? D.payments : [];

  const sorted = [...payments].sort((a, b) =>
    new Date(b.created_at || b.payment_date || 0) -
    new Date(a.created_at || a.payment_date || 0)
  );

  if (!sorted.length) {
    element.innerHTML = `
      <tr>
        <td colspan="6" class="empty">
          No payment records yet.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = sorted.map(payment => {
    const isReceived = payment.payment_type === "received";

    const customer = D.customers.find(
      item => String(item.id) ===
      String(payment.customer_id)
    );

    const supplier = D.suppliers.find(
      item => String(item.id) ===
      String(payment.supplier_id)
    );

    const type = isReceived
      ? "Customer Received"
      : "Supplier Paid";

    const party = isReceived
      ? customer?.name || "-"
      : supplier?.name || "-";

    return `
      <tr>
        <td>
          <span class="tag">
            ${type}
          </span>
        </td>

        <td>${esc(money(payment.amount))}</td>

        <td>${isReceived ? esc(party) : "-"}</td>

        <td>${!isReceived ? esc(party) : "-"}</td>

        <td>
          ${esc(date(
            payment.payment_date || payment.created_at
          ))}
        </td>

        <td>
          ${action("payments", payment.id)}
        </td>
      </tr>
    `;
  }).join("");
}

console.log("KaamNama Payments V6 loaded.");
