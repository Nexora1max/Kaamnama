
"use strict";

// ===================================
// KAAMNAMA AI — CUSTOMERS V6
// ===================================

function getCustomerSummary() {
  const customers = Array.isArray(D.customers)
    ? D.customers : [];

  const sales = Array.isArray(D.sales)
    ? D.sales : [];

  const payments = Array.isArray(D.payments)
    ? D.payments : [];

  return {
    totalCustomers: customers.length,

    totalSales: sales.reduce(
      (sum, sale) => sum + n(sale.total_amount),
      0
    ),

    totalReceived: payments
      .filter(p => p.payment_type === "received")
      .reduce((sum, p) => sum + n(p.amount), 0)
  };
}

// ===================================
// CUSTOMER FINANCIAL CALCULATIONS
// ===================================

function getCustomerFinancials(customer) {
  const sales = D.sales.filter(
    sale => sale.customer_id === customer.id
  );

  const payments = D.payments.filter(
    payment =>
      payment.customer_id === customer.id &&
      payment.payment_type === "received"
  );

  const totalSales = sales.reduce(
    (sum, sale) => sum + n(sale.total_amount),
    0
  );

  const salePaid = sales.reduce(
    (sum, sale) => sum + n(sale.paid_amount),
    0
  );

  const received = payments.reduce(
    (sum, payment) => sum + n(payment.amount),
    0
  );

  const opening = n(customer.opening_balance);

  return {
    totalSales,
    paid: salePaid + received,
    due: opening + totalSales - salePaid - received
  };
}

// ===================================
// RENDER CUSTOMERS
// ===================================

function renderCustomers() {
  const element = $("customersRows");

  if (!element) return;

  const search = $("searchCustomers")
    ?.value.trim().toLowerCase() || "";

  const customers = Array.isArray(D.customers)
    ? D.customers : [];

  const filtered = customers.filter(customer => {
    const name = String(customer.name || "").toLowerCase();
    const phone = String(customer.phone || "").toLowerCase();

    return name.includes(search) || phone.includes(search);
  });

  if (!filtered.length) {
    element.innerHTML = `
      <tr>
        <td colspan="7" class="empty">
          No customers found.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = filtered.map(customer => {
    const financial = getCustomerFinancials(customer);

    return `
      <tr>
        <td>${esc(customer.name || "-")}</td>

        <td>${esc(customer.phone || "-")}</td>

        <td>${esc(money(customer.opening_balance))}</td>

        <td>${esc(money(financial.totalSales))}</td>

        <td>${esc(money(financial.paid))}</td>

        <td>
          <strong>
            ${esc(money(financial.due))}
          </strong>
        </td>

        <td>
          ${action("customers", customer.id)}
        </td>
      </tr>
    `;
  }).join("");
}

console.log("KaamNama Customers V6 loaded.");
