
"use strict";

// ===================================
// KAAMNAMA AI — BUSINESS BRAIN V6
// ===================================

// BUSINESS INSIGHTS
function generateBusinessInsights() {
  const sales = D.sales || [];
  const expenses = D.expenses || [];
  const products = D.products || [];

  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount), 0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount), 0
  );

  const lowStock = products.filter(
    product => getStockStatus(product) !== "IN STOCK"
  );

  return {
    totalSales,
    totalExpenses,
    netResult: totalSales - totalExpenses,
    lowStock,
    totalProducts: products.length
  };
}

// ===================================
// TOP CUSTOMERS
// ===================================

function getTopCustomers(limit = 5) {
  return (D.customers || []).map(customer => {
    const sales = (D.sales || []).filter(
      sale => String(sale.customer_id) === String(customer.id)
    );

    const total = sales.reduce(
      (sum, sale) => sum + n(sale.total_amount), 0
    );

    return {
      ...customer,
      totalSales: total
    };
  })
  .sort((a, b) => b.totalSales - a.totalSales)
  .slice(0, limit);
}

// ===================================
// STOCK INSIGHTS
// ===================================

function getStockInsights() {
  return (D.products || []).map(product => ({
    ...product,
    status: getStockStatus(product)
  }));
}

// ===================================
// EXPENSE INSIGHTS
// ===================================

function getExpenseInsights() {
  const categories = {};

  (D.expenses || []).forEach(expense => {
    const category = expense.category || "Other";

    categories[category] =
      (categories[category] || 0) + n(expense.amount);
  });

  return Object.entries(categories)
    .map(([category, amount]) => ({
      category,
      amount
    }))
    .sort((a, b) => b.amount - a.amount);
}

// ===================================
// CUSTOMER DEBT INSIGHTS
// ===================================

function getCustomerDebtInsights() {
  return (D.customers || []).map(customer => ({
    ...customer,
    due: typeof customerDue === "function"
      ? customerDue(customer.id)
      : n(customer.opening_balance)
  }))
  .filter(customer => customer.due > 0)
  .sort((a, b) => b.due - a.due);
}

// ===================================
// SUPPLIER PAYABLE INSIGHTS
// ===================================

function getSupplierPayableInsights() {
  return (D.suppliers || []).map(supplier => ({
    ...supplier,
    payable: typeof supplierDue === "function"
      ? supplierDue(supplier.id)
      : n(supplier.opening_balance)
  }))
  .filter(supplier => supplier.payable > 0)
  .sort((a, b) => b.payable - a.payable);
}

// ===================================
// BUSINESS BRAIN RENDER
// ===================================

function renderBusinessBrain() {
  const data = generateBusinessInsights();

  // MAIN STATS
  const stats = $("brainStats");

  if (stats) {
    stats.innerHTML = `
      <div class="card">
        <span>Total Sales</span>
        <h3>${esc(money(data.totalSales))}</h3>
      </div>

      <div class="card">
        <span>Total Expenses</span>
        <h3>${esc(money(data.totalExpenses))}</h3>
      </div>

      <div class="card">
        <span>Net Result</span>
        <h3>${esc(money(data.netResult))}</h3>
      </div>

      <div class="card">
        <span>Low Stock Products</span>
        <h3>${data.lowStock.length}</h3>
      </div>
    `;
  }

  // TOP CUSTOMERS
  const topCustomers = getTopCustomers(5);

  tableRows(
    "topCustomersRows",
    topCustomers.map(customer => `
      <tr>
        <td>${esc(customer.name || "-")}</td>
        <td>${esc(money(customer.totalSales))}</td>
      </tr>
    `),
    2
  );

  // STOCK TABLE — FOUR COLUMNS
  const stock = getStockInsights();

  tableRows(
    "stockBrainRows",
    stock.map(product => `
      <tr>
        <td>${esc(product.name || "-")}</td>
        <td>${esc(product.stock_quantity)}</td>
        <td>${esc(product.low_stock_limit)}</td>
        <td>${esc(product.status)}</td>
      </tr>
    `),
    4
  );

  // EXPENSE TABLE
  const expenses = getExpenseInsights();

  tableRows(
    "expenseBrainRows",
    expenses.map(item => `
      <tr>
        <td>${esc(item.category)}</td>
        <td>${esc(money(item.amount))}</td>
      </tr>
    `),
    2
  );

  // CUSTOMER DEBTS
  const debts = getCustomerDebtInsights();

  tableRows(
    "debtRows",
    debts.map(customer => `
      <tr>
        <td>${esc(customer.name || "-")}</td>
        <td>${esc(money(customer.due))}</td>
      </tr>
    `),
    2
  );

  // SUPPLIER PAYABLES
  const payables = getSupplierPayableInsights();

  tableRows(
    "payableRows",
    payables.map(supplier => `
      <tr>
        <td>${esc(supplier.name || "-")}</td>
        <td>${esc(money(supplier.payable))}</td>
      </tr>
    `),
    2
  );

  // INSIGHT CARDS
  const insights = $("insightCards");

  if (insights) {
    const messages = [];

    messages.push(
      `Total sales: ${money(data.totalSales)}`
    );

    messages.push(
      `Total expenses: ${money(data.totalExpenses)}`
    );

    messages.push(
      `Net result: ${money(data.netResult)}`
    );

    messages.push(
      `Low stock products: ${data.lowStock.length}`
    );

    if (debts.length) {
      messages.push(
        `${debts.length} customers have outstanding balances.`
      );
    }

    if (payables.length) {
      messages.push(
        `${payables.length} suppliers have outstanding payables.`
      );
    }

    insights.innerHTML = messages.map(message => `
      <div class="insight">
        ${esc(message)}
      </div>
    `).join("");
  }
}

console.log("KaamNama Business Brain V6 loaded.");
