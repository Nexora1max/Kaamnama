
"use strict";

// KAAMNAMA AI — BUSINESS BRAIN

// MAIN BUSINESS INSIGHTS
function generateBusinessInsights() {
  const sales = D.sales || [];
  const products = D.products || [];
  const customers = D.customers || [];
  const expenses = D.expenses || [];
  const suppliers = D.suppliers || [];

  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount), 0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount), 0
  );

  const netResult = totalSales - totalExpenses;

  const lowStock = products.filter(
    p => n(p.stock_quantity) <= n(p.low_stock_limit)
  );

  const insights = [];

  if (sales.length === 0) {
    insights.push({
      type: "info",
      title: "Start recording sales",
      message: "Record your first sale to unlock business insights."
    });
  }

  if (lowStock.length > 0) {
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

  if (customers.length === 0) {
    insights.push({
      type: "info",
      title: "Add customers",
      message: "Add customers to organize your business records."
    });
  }

  if (suppliers.length === 0) {
    insights.push({
      type: "info",
      title: "Add suppliers",
      message: "Add suppliers to manage your purchases."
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

// TOP CUSTOMERS
function getTopCustomers(limit = 5) {
  return (D.customers || [])
    .map(customer => {
      const customerSales = (D.sales || [])
        .filter(s => String(s.customer_id) === String(customer.id))
        .reduce((sum, s) => sum + n(s.total_amount), 0);

      return {
        id: customer.id,
        name: customer.name,
        totalSales: customerSales
      };
    })
    .sort((a, b) => b.totalSales - a.totalSales)
    .slice(0, limit);
}

// STOCK INSIGHTS
function getStockInsights() {
  return (D.products || []).map(product => {
    const stock = n(product.stock_quantity);
    const minimum = n(product.low_stock_limit);

    return {
      id: product.id,
      name: product.name,
      stock,
      minimum,
      status: stock <= minimum ? "LOW STOCK" : "OK"
    };
  });
}

// EXPENSE CATEGORY INSIGHTS
function getExpenseInsights() {
  const categories = {};

  (D.expenses || []).forEach(expense => {
    const category = expense.category || "Other";

    categories[category] =
      (categories[category] || 0) + n(expense.amount);
  });

  return Object.entries(categories)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

// CUSTOMER DUES
function getCustomerDebtInsights() {
  return (D.customers || [])
    .map(customer => ({
      id: customer.id,
      name: customer.name,
      due: typeof customerDue === "function"
        ? customerDue(customer)
        : n(customer.opening_balance)
    }))
    .filter(customer => customer.due > 0)
    .sort((a, b) => b.due - a.due);
}

// SUPPLIER PAYABLES
function getSupplierPayableInsights() {
  return (D.suppliers || [])
    .map(supplier => ({
      id: supplier.id,
      name: supplier.name,
      due: typeof supplierDue === "function"
        ? supplierDue(supplier)
        : n(supplier.opening_balance)
    }))
    .filter(supplier => supplier.due > 0)
    .sort((a, b) => b.due - a.due);
}

// RENDER BUSINESS BRAIN
function renderBusinessBrain() {
  const data = generateBusinessInsights();

  const stats = $("brainStats");

  if (stats) {
    stats.innerHTML = `
      <div>Sales: ${money(data.totalSales)}</div>
      <div>Expenses: ${money(data.totalExpenses)}</div>
      <div>Net result: ${money(data.netResult)}</div>
      <div>Low stock: ${data.lowStockCount}</div>
    `;
  }

  const insightCards = $("insightCards");

  if (insightCards) {
    insightCards.innerHTML = data.insights.map(item => `
      <div class="insight-card ${esc(item.type)}">
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.message)}</p>
      </div>
    `).join("");
  }

  const topRows = $("topCustomersRows");

  if (topRows) {
    const top = getTopCustomers();

    topRows.innerHTML = top.length
      ? top.map(customer => `
          <tr>
            <td>${esc(customer.name)}</td>
            <td>${money(customer.totalSales)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="2">No customer data</td></tr>`;
  }

  const stockRows = $("stockBrainRows");

  if (stockRows) {
    stockRows.innerHTML = getStockInsights().map(item => `
      <tr>
        <td>${esc(item.name)}</td>
        <td>${item.stock}</td>
        <td>${item.minimum}</td>
        <td>${esc(item.status)}</td>
      </tr>
    `).join("");
  }

  const expenseRows = $("expenseBrainRows");

  if (expenseRows) {
    expenseRows.innerHTML = getExpenseInsights().map(item => `
      <tr>
        <td>${esc(item.category)}</td>
        <td>${money(item.amount)}</td>
      </tr>
    `).join("");
  }

  const debtRows = $("debtRows");

  if (debtRows) {
    debtRows.innerHTML = getCustomerDebtInsights().map(item => `
      <tr>
        <td>${esc(item.name)}</td>
        <td>${money(item.due)}</td>
      </tr>
    `).join("");
  }

  const payableRows = $("payableRows");

  if (payableRows) {
    payableRows.innerHTML = getSupplierPayableInsights().map(item => `
      <tr>
        <td>${esc(item.name)}</td>
        <td>${money(item.due)}</td>
      </tr>
    `).join("");
  }
}
