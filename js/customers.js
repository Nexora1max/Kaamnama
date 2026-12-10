"use strict";

// KAAMNAMA AI — CUSTOMERS MODULE

function renderCustomers() {
  tableRows(
    "customerRows",
    D.customers.map(c => `
      <tr>
        <td>${esc(c.name)}</td>
        <td>${esc(c.phone || "—")}</td>
        <td>${esc(c.email || "—")}</td>
        <td>${money(customerDue(c.id))}</td>
        <td>${action("customers", c.id)}</td>
      </tr>
    `),
    5
  );
}

function getCustomer(customerId) {
  return D.customers.find(c => c.id === customerId) || null;
}

function getCustomerSales(customerId) {
  return D.sales.filter(s => s.customer_id === customerId);
}

function getCustomerTotal(customerId) {
  return getCustomerSales(customerId).reduce(
    (sum, sale) => sum + n(sale.total), 0
  );
}

function getCustomerBalance(customerId) {
  return customerDue(customerId);
}