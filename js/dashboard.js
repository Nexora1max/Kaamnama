"use strict";

// KAAMNAMA AI — DASHBOARD MODULE

// FINANCIAL CALCULATIONS

function customerPayments(customerId) {
  return D.payments
    .filter(p =>
      p.party_type === "customer" &&
      p.party_id === customerId
    )
    .reduce((sum, p) => sum + n(p.amount), 0);
}

function supplierPayments(supplierId) {
  return D.payments
    .filter(p =>
      p.party_type === "supplier" &&
      p.party_id === supplierId
    )
    .reduce((sum, p) => sum + n(p.amount), 0);
}

function customerDue(customerId) {
  const sales = D.sales
    .filter(s => s.customer_id === customerId)
    .reduce((sum, s) => sum + n(s.total), 0);

  return Math.max(0, sales - customerPayments(customerId));
}

function supplierDue(supplierId) {
  const purchases = D.purchases
    .filter(p => p.supplier_id === supplierId)
    .reduce((sum, p) => sum + n(p.total), 0);

  return Math.max(0, purchases - supplierPayments(supplierId));
}

function stockValue() {
  return D.products.reduce((sum, p) => {
    return sum + n(p.stock) * n(p.cost_price);
  }, 0);
}

// MAIN DASHBOARD RENDER

function render() {
  const revenue = D.sales.reduce(
    (sum, s) => sum + n(s.total), 0
  );

  const purchaseTotal = D.purchases.reduce(
    (sum, p) => sum + n(p.total), 0
  );

  const expenseTotal = D.expenses.reduce(
    (sum, e) => sum + n(e.amount), 0
  );

  const customerDues = D.customers.reduce(
    (sum, c) => sum + customerDue(c.id), 0
  );

  const supplierDues = D.suppliers.reduce(
    (sum, s) => sum + supplierDue(s.id), 0
  );

  const netResult = revenue - purchaseTotal - expenseTotal;

  // OVERVIEW STATS

  $("statRevenue").textContent = money(revenue);
  $("statCustomers").textContent = D.customers.length;
  $("statProducts").textContent = D.products.length;
  $("statSales").textContent = D.sales.length;
  $("statStock").textContent = money(stockValue());
  $("statExpenses").textContent = money(expenseTotal);
  $("statPayments").textContent = money(
    D.payments.reduce((sum, p) => sum + n(p.amount), 0)
  );
  $("statNet").textContent = money(netResult);

  // CUSTOMER TABLE

  tableRows(
    "customerRows",
    D.customers.map(c => `
      <tr>
        <td>${esc(c.name)}</td>
        <td>${esc(c.phone || "—")}</td>
        <td>${money(customerDue(c.id))}</td>
        <td>${action("customers", c.id)}</td>
      </tr>
    `),
    4
  );

  // PRODUCT TABLE

  tableRows(
    "productRows",
    D.products.map(p => `
      <tr>
        <td>${esc(p.name)}</td>
        <td>${esc(p.category || "—")}</td>
        <td>${n(p.stock)}</td>
        <td>${money(p.sale_price)}</td>
        <td>${action("products", p.id)}</td>
      </tr>
    `),
    5
  );

  // SALES TABLE

  tableRows(
    "salesRows",
    D.sales.map(s => `
      <tr>
        <td>${esc(s.invoice_no || s.id)}</td>
        <td>${esc(s.customer_name || "Walk-in")}</td>
        <td>${money(s.total)}</td>
        <td>${esc(s.status || "Completed")}</td>
        <td>${date(s.created_at)}</td>
      </tr>
    `),
    5
  );

  // PURCHASE TABLE

  tableRows(
    "purchaseRows",
    D.purchases.map(p => `
      <tr>
        <td>${esc(p.invoice_no || p.id)}</td>
        <td>${esc(p.supplier_name || "—")}</td>
        <td>${money(p.total)}</td>
        <td>${date(p.created_at)}</td>
      </tr>
    `),
    4
  );

  // SUPPLIER TABLE

  tableRows(
    "supplierRows",
    D.suppliers.map(s => `
      <tr>
        <td>${esc(s.name)}</td>
        <td>${esc(s.phone || "—")}</td>
        <td>${money(supplierDue(s.id))}</td>
        <td>${action("suppliers", s.id)}</td>
      </tr>
    `),
    4
  );

  // PAYMENT TABLE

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

  // EXPENSE TABLE

  tableRows(
    "expenseRows",
    D.expenses.map(e => `
      <tr>
        <td>${esc(e.title || e.category || "Expense")}</td>
        <td>${esc(e.category || "—")}</td>
        <td>${money(e.amount)}</td>
        <td>${date(e.created_at)}</td>
        <td>${action("expenses", e.id)}</td>
      </tr>
    `),
    5
  );

  // SEARCH FILTERS

  const customerSearch = v("searchCustomers").toLowerCase();
  document.querySelectorAll("#customerRows tr").forEach(row => {
    row.style.display =
      row.textContent.toLowerCase().includes(customerSearch)
        ? ""
        : "none";
  });

  const productSearch = v("searchProducts").toLowerCase();
  document.querySelectorAll("#productRows tr").forEach(row => {
    row.style.display =
      row.textContent.toLowerCase().includes(productSearch)
        ? ""
        : "none";
  });

  // OTHER MODULES

  if (typeof renderAnalytics === "function") {
    renderAnalytics();
  }

  if (typeof renderInsights === "function") {
    renderInsights();
  }
}