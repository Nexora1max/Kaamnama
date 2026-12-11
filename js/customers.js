
"use strict";

// ===================================
// KAAMNAMA AI — CUSTOMERS MODULE
// ===================================

// RENDER CUSTOMERS
function renderCustomers() {
  const tbody = $("customersRows");

  if (!tbody) return;

  const customers = Array.isArray(D.customers)
    ? D.customers
    : [];

  if (!customers.length) {
    tbody.innerHTML =
      `<tr><td colspan="6">No customers found</td></tr>`;
    return;
  }

  tbody.innerHTML = customers.map(customer => {
    const due = typeof customerDue === "function"
      ? customerDue(customer)
      : n(customer.opening_balance);

    return `
      <tr>
        <td>${esc(customer.name || "-")}</td>
        <td>${esc(customer.phone || "-")}</td>
        <td>${money(customer.opening_balance)}</td>
        <td>${money(due)}</td>

        <td>
          <button
            type="button"
            onclick="editRecord('customers','${esc(customer.id)}')">
            Edit
          </button>

          <button
            type="button"
            onclick="deleteRecord('customers','${esc(customer.id)}')">
            Delete
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// ===================================
// CUSTOMER SUMMARY
// ===================================

function getCustomerSummary() {
  const customers = Array.isArray(D.customers)
    ? D.customers
    : [];

  const totalOpeningBalance = customers.reduce(
    (sum, customer) =>
      sum + n(customer.opening_balance),
    0
  );

  const totalDue = customers.reduce(
    (sum, customer) => {
      const due = typeof customerDue === "function"
        ? customerDue(customer)
        : n(customer.opening_balance);

      return sum + due;
    },
    0
  );

  return {
    totalCustomers: customers.length,
    totalOpeningBalance,
    totalDue
  };
}
