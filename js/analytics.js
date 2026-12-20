
"use strict";

// ===================================
// KAAMNAMA AI — ANALYTICS V6
// ===================================

function renderAnalytics() {
  const sales = Array.isArray(D.sales) ? D.sales : [];
  const expenses = Array.isArray(D.expenses) ? D.expenses : [];
  const payments = Array.isArray(D.payments) ? D.payments : [];

  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount),
    0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount),
    0
  );

  const totalPayments = payments.reduce(
    (sum, item) => sum + n(item.amount),
    0
  );

  const netResult = totalSales - totalExpenses;

  const values = {
    aSales: money(totalSales),
    aExpenses: money(totalExpenses),
    aPayments: money(totalPayments),
    aNet: money(netResult)
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = $(id);
    if (element) element.textContent = value;
  });

  renderSalesChart();
}

// ===================================
// MONTHLY SALES CSS CHART
// ===================================

function renderSalesChart() {
  const chart = $("chart");
  if (!chart) return;

  const sales = Array.isArray(D.sales) ? D.sales : [];
  const monthlyData = {};

  sales.forEach(sale => {
    const dateValue = sale.created_at || sale.sale_date;
    if (!dateValue) return;

    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) return;

    const year = parsed.getFullYear();
    const month = String(
      parsed.getMonth() + 1
    ).padStart(2, "0");

    const key = `${year}-${month}`;

    monthlyData[key] =
      (monthlyData[key] || 0) + n(sale.total_amount);
  });

  const labels = Object.keys(monthlyData).sort();
  const recent = labels.slice(-6);

  if (!recent.length) {
    chart.innerHTML = `
      <div class="empty">
        No sales data available yet.
      </div>
    `;
    return;
  }

  const values = recent.map(key => monthlyData[key]);
  const maxValue = Math.max(...values, 1);

  chart.innerHTML = recent.map((key, index) => {
    const amount = values[index];

    const height = Math.max(
      5,
      (amount / maxValue) * 100
    );

    const monthName = new Date(
      Number(key.slice(0, 4)),
      Number(key.slice(5, 7)) - 1
    ).toLocaleDateString("en", {
      month: "short"
    });

    return `
      <div class="chartbar">
        <div class="chartvalue">
          ${esc(money(amount))}
        </div>

        <div
          class="bar"
          style="height:${height}%"
          title="${esc(money(amount))}"
        ></div>

        <div class="chartlabel">
          ${esc(monthName)}
        </div>
      </div>
    `;
  }).join("");
}

console.log("KaamNama Analytics V6 loaded.");
