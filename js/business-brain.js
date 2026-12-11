
"use strict";

// ===================================
// KAAMNAMA AI — BUSINESS BRAIN
// ===================================

// MAIN BUSINESS INSIGHTS
function generateBusinessInsights() {
  const sales = Array.isArray(D.sales) ? D.sales : [];
  const products = Array.isArray(D.products) ? D.products : [];
  const customers = Array.isArray(D.customers) ? D.customers : [];
  const expenses = Array.isArray(D.expenses) ? D.expenses : [];
  const suppliers = Array.isArray(D.suppliers) ? D.suppliers : [];

  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount), 0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount), 0
  );

  const netResult = totalSales - totalExpenses;

  const lowStock = products.filter(
    product => getStockStatus(product) === "LOW STOCK"
  );

  const insights = [];

  if (!sales.length) {
    insights.push({
      type: "info",
      title: "Start recording sales",
      message: "Record your first sale to unlock business insights."
    });
  }

  if (lowStock.length) {
    insights.push({
      type: "warning",
      title: "Low stock alert",
      message: `${lowStock.length} products need stock attention.`
    });
  }

  if (totalExpenses > totalSales) {
    insights.push({
      type: "warning",
      title: "Expenses are higher",
      message: "Recorded expenses are greater than recorded sales."
    });
  } else if (totalSales > 0) {
    insights.push({
      type: "success",
      title: "Sales exceed expenses",
      message: "Recorded sales are higher than recorded expenses."
    });
  }

  if (!customers.length) {
    insights.push({
      type: "info",
      title: "Add customers",
      message: "Add customers to organize business records."
    });
  }

  if (!suppliers.length) {
    insights.push({
      type: "info",
      title: "Add suppliers",
      message: "Add suppliers to manage purchases."
    });
  }

  return {
    totalSales,
    totalExpenses,
    netResult,
    lowStockCount: lowStock.length,
    totalCustomers: customers.length,
    totalProducts: products.length,
    insights
  };
}

// ===================================
// TOP CUSTOMERS
// ===================================

function getTopCustomers(limit = 5) {
  const customers = Array.isArray(D.customers) ? D.customers : [];
  const sales = Array.isArray(D.sales) ? D.sales : [];

  return customers
    .map(customer => {
      const customerSales = sales
        .filter(sale =>
          String(sale.customer_id) === String(customer.id)
        )
        .reduce(
          (sum, sale) => sum + n(sale.total_amount),
          0
        );

      return {
        id: customer.id,
        name: customer.name,
        totalSales: customerSales
      };
    })
    .sort((a, b) => b.totalSales - a.totalSales)
    .slice(0, Math.max(0, Number(limit) || 5));
}

// ===================================
// STOCK INSIGHTS
// ===================================

function getStockInsights() {
  const products = Array.isArray(D.products) ? D.products : [];

  return products.map(product => ({
    id: product.id,
    name: product.name,
    stock: n(product.stock_quantity),
    minimum: n(product.low_stock_limit),
    status: getStockStatus(product)
  }));
}

// ===================================
// EXPENSE CATEGORY INSIGHTS
// ===================================

function getExpenseInsights() {
  const categories = {};
  const expenses = Array.isArray(D.expenses) ? D.expenses : [];

  expenses.forEach(expense => {
    const category = expense.category || "Other";

    categories[category] =
      (categories[category] || 0) + n(expense.amount);
  });

  return Object.entries(categories)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

// ===================================
// CUSTOMER DEBT INSIGHTS
// ===================================

function getCustomerDebtInsights() {
  const customers = Array.isArray(D.customers) ? D.customers : [];

  return customers
    .map(customer => ({
      id: customer.id,
      name: customer.name,
      due: customerDue(customer)
    }))
    .filter(customer => customer.due > 0)
    .sort((a, b) => b.due - a.due);
}

// ===================================
// SUPPLIER PAYABLE INSIGHTS
// ===================================

function getSupplierPayableInsights() {
  const suppliers = Array.isArray(D.suppliers) ? D.suppliers : [];

  return suppliers
    .map(supplier => ({
      id: supplier.id,
      name: supplier.name,
      due: supplierDue(supplier)
    }))
    .filter(supplier => supplier.due > 0)
    .sort((a, b) => b.due - a.due);
}

// ===================================
// RENDER BUSINESS BRAIN
// ===================================

function renderBusinessBrain() {
  const data = generateBusinessInsights();

  // BUSINESS STATS
  const stats = $("brainStats");

  if (stats) {
    stats.innerHTML = `
      <div>Sales: ${money(data.totalSales)}</div>
      <div>Expenses: ${money(data.totalExpenses)}</div>
      <div>Net Result: ${money(data.netResult)}</div>
      <div>Low Stock: ${data.lowStockCount}</div>
    `;
  }

  // INSIGHT CARDS
  const insightCards = $("insightCards");

  if (insightCards) {
    insightCards.innerHTML = data.insights.length
      ? data.insights.map(item => `
          <div class="insight-card ${esc(item.type)}">
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.message)}</p>
          </div>
        `).join("")
      : `<p>No new business alerts.</p>`;
  }

  // TOP CUSTOMERS
  const topRows = $("topCustomersRows");

  if (topRows) {
    const top = getTopCustomers();

    topRows.innerHTML = top.length
      ? top.map(customer => `
          <tr>
            <td>${esc(customer.name || "-")}</td>
            <td>${money(customer.totalSales)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="2">No customer data</td></tr>`;
  }

  // STOCK INSIGHTS
  const stockRows = $("stockBrainRows");

  if (stockRows) {
    const stock = getStockInsights();

    stockRows.innerHTML = stock.length
      ? stock.map(item => `
          <tr>
            <td>${esc(item.name || "-")}</td>
            <td>${item.stock}</td>
            <td>${item.minimum}</td>
            <td>${esc(item.status)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="4">No products found</td></tr>`;
  }

  // EXPENSE INSIGHTS
  const expenseRows = $("expenseBrainRows");

  if (expenseRows) {
    const expenses = getExpenseInsights();

    expenseRows.innerHTML = expenses.length
      ? expenses.map(item => `
          <tr>
            <td>${esc(item.category)}</td>
            <td>${money(item.amount)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="2">No expenses found</td></tr>`;
  }

  // CUSTOMER DEBTS
  const debtRows = $("debtRows");

  if (debtRows) {
    const debts = getCustomerDebtInsights();

    debtRows.innerHTML = debts.length
      ? debts.map(item => `
          <tr>
            <td>${esc(item.name || "-")}</td>
            <td>${money(item.due)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="2">No customer dues</td></tr>`;
  }

  // SUPPLIER PAYABLES
  const payableRows = $("payableRows");

  if (payableRows) {
    const payables = getSupplierPayableInsights();

    payableRows.innerHTML = payables.length
      ? payables.map(item => `
          <tr>
            <td>${esc(item.name || "-")}</td>
            <td>${money(item.due)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="2">No supplier payables</td></tr>`;
  }
}
