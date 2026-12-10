"use strict";

// KAAMNAMA AI — PAYMENTS MODULE

function renderPayments() {
  tableRows(
    "paymentRows",
    D.payments.map(p => `
      <tr>
        <td>${esc(p.party_name || "—")}</td>
        <td>${esc(p.party_type || "—")}</td>
        <td>${money(p.amount)}</td>
        <td>${date(p.created_at)}</td>
        <td>${action("payments", p.id)}</td>
      </tr>
    `),
    5
  );
}

function getPayment(paymentId) {
  return D.payments.find(p => p.id === paymentId) || null;
}

function getPaymentsTotal() {
  return D.payments.reduce(
    (sum, p) => sum + n(p.amount), 0
  );
}

function getCustomerPaymentTotal(customerId) {
  return D.payments
    .filter(p =>
      p.party_type === "customer" &&
      p.party_id === customerId
    )
    .reduce((sum, p) => sum + n(p.amount), 0);
}

function getSupplierPaymentTotal(supplierId) {
  return D.payments
    .filter(p =>
      p.party_type === "supplier" &&
      p.party_id === supplierId
    )
    .reduce((sum, p) => sum + n(p.amount), 0);
}