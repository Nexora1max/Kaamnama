"use strict";

// KAAMNAMA AI — BUSINESS BRAIN

function renderInsights() {
  const low = D.products.filter(p =>
    n(p.stock_quantity) <= n(p.low_stock_limit)
  );

  const debts = D.customers
    .map(c => ({
      name: c.name,
      due: customerDue(c.id)
    }))
    .filter(c => c.due > 0)
    .sort((a, b) => b.due - a.due);

  const payables = D.suppliers
    .map(s => ({
      name: s.name,
      due: supplierDue(s.id)
    }))
    .filter(s => s.due > 0)
    .sort((a, b) => b.due - a.due);

  const cards = [
    ["Customer Udhaar", money(
      debts.reduce((sum, x) => sum + x.due, 0)
    )],
    ["Supplier Payables", money(
      payables.reduce((sum, x) => sum + x.due, 0)
    )],
    ["Stock Value", money(stockValue())],
    ["Low Stock", low.length]
  ];

  const insightCards = $("insightCards");

  if (insightCards) {
    insightCards.innerHTML = cards.map(([label, value]) => `
      <div class="stat-card">
        <span>${esc(label)}</span>
        <strong>${esc(value)}</strong>
      </div>
    `).join("");
  }

  tableRows(
    "debtRows",
    debts.map(c => `
      <tr>
        <td>${esc(c.name)}</td>
        <td>${money(c.due)}</td>
      </tr>
    `),
    2
  );

  tableRows(
    "payableRows",
    payables.map(s => `
      <tr>
        <td>${esc(s.name)}</td>
        <td>${money(s.due)}</td>
      </tr>
    `),
    2
  );

  tableRows(
    "topCustomersRows",
    debts.slice(0, 5).map(c => `
      <tr>
        <td>${esc(c.name)}</td>
        <td>${money(c.due)}</td>
      </tr>
    `),
    2
  );

  tableRows(
    "stockBrainRows",
    low.map(p => `
      <tr>
        <td>${esc(p.name)}</td>
        <td>${n(p.stock_quantity)}</td>
        <td>${n(p.low_stock_limit)}</td>
      </tr>
    `),
    3
  );

  tableRows(
    "expenseBrainRows",
    D.expenses.slice(0, 5).map(e => `
      <tr>
        <td>${esc(e.title || e.category || "Expense")}</td>
        <td>${money(e.amount)}</td>
      </tr>
    `),
    2
  );

  const salesBrain = $("salesBrain");

  if (salesBrain) {
    const total = D.sales.reduce(
      (sum, s) => sum + n(s.total), 0
    );

    salesBrain.textContent =
      "Total recorded sales: " + money(total);
  }

  const brainStats = $("brainStats");

  if (brainStats) {
    brainStats.textContent =
      `${D.sales.length} sales • ${D.customers.length} customers • ${low.length} low-stock products`;
  }
}