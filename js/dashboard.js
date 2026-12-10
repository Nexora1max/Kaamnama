
"use strict";

// KAAMNAMA AI — DASHBOARD MODULE

function renderDashboard() {
  const customers = D.customers || [];
  const products = D.products || [];
  const sales = D.sales || [];
  const purchases = D.purchases || [];
  const payments = D.payments || [];
  const expenses = D.expenses || [];

  // TOTAL SALES
  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount), 0
  );

  // TOTAL EXPENSES
  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount), 0
  );

  // CUSTOMER DUES
  const customerDebt = customers.reduce((sum, customer) => {
    const salesDue = sales
      .filter(s => s.customer_id === customer.id)
      .reduce((a, s) => a + n(s.total_amount) - n(s.paid_amount), 0);

    const received = payments
      .filter(p =>
        p.payment_type === "received" &&
        p.customer_id === customer.id
      )
      .reduce((a, p) => a + n(p.amount), 0);

    return sum + n(customer.opening_balance) + salesDue - received;
  }, 0);

  // SUPPLIER PAYABLES
  const supplierPayable = (D.suppliers || []).reduce((sum, supplier) => {
    const purchaseDue = purchases
      .filter(p => p.supplier_id === supplier.id)
      .reduce((a, p) => a + n(p.total_amount) - n(p.paid_amount), 0);

    const paid = payments
      .filter(p =>
        p.payment_type === "paid" &&
        p.supplier_id === supplier.id
      )
      .reduce((a, p) => a + n(p.amount), 0);

    return sum + n(supplier.opening_balance) + purchaseDue - paid;
  }, 0);

  // STOCK VALUE
  const stockValue = products.reduce(
    (sum, p) => sum + n(p.stock_quantity) * n(p.purchase_price), 0
  );

  // LOW STOCK
  const lowStock = products.filter(
    p => n(p.stock_quantity) <= n(p.low_stock_limit)
  );

  // UPDATE STAT CARDS
  const values = {
    sSales: money(totalSales),
    sDebt: money(customerDebt),
    sStock: money(stockValue),
    sPayable: money(supplierPayable),
    sCustomers: customers.length,
    sProducts: products.length,
    sExpenses: money(totalExpenses),
    sLow: lowStock.length
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = $(id);
    if (element) element.textContent = value;
  });

  // RECENT SALES
  const recentElement = $("recentSales");

  if (recentElement) {
    const recent = [...sales]
      .sort((a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0)
      )
      .slice(0, 5);

    recentElement.innerHTML = recent.length
      ? recent.map(s => `
          <tr>
            <td>${esc(s.invoice_number || "-")}</td>
            <td>${money(s.total_amount)}</td>
            <td>${date(s.created_at)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="3">No sales yet</td></tr>`;
  }

  // LOW STOCK TABLE
  const lowElement = $("lowRows");

  if (lowElement) {
    lowElement.innerHTML = lowStock.length
      ? lowStock.map(p => `
          <tr>
            <td>${esc(p.name)}</td>
            <td>${n(p.stock_quantity)}</td>
            <td>${n(p.low_stock_limit)}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="3">No low-stock products</td></tr>`;
  }
}
