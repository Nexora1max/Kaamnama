
"use strict";

// ===================================
// KAAMNAMA AI — ANALYTICS MODULE
// ===================================

function renderAnalytics() {
  const sales = Array.isArray(D.sales) ? D.sales : [];
  const expenses = Array.isArray(D.expenses) ? D.expenses : [];
  const payments = Array.isArray(D.payments) ? D.payments : [];

  // TOTAL SALES
  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount),
    0
  );

  // TOTAL EXPENSES
  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount),
    0
  );

  // TOTAL PAYMENTS
  const totalPayments = payments.reduce(
    (sum, item) => sum + n(item.amount),
    0
  );

  // NET RESULT
  const netResult = totalSales - totalExpenses;

  // UPDATE CARDS
  const values = {
    aSales: money(totalSales),
    aExpenses: money(totalExpenses),
    aPayments: money(totalPayments),
    aNet: money(netResult)
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = $(id);
    if (element) {
      element.textContent = value;
    }
  });

  // RENDER CHART
  renderSalesChart();
}

// ===================================
// MONTHLY SALES CHART
// ===================================

function renderSalesChart() {
  const canvas = $("chart");

  if (!canvas) return;

  if (typeof Chart === "undefined") {
    console.warn("Chart.js is not loaded.");
    return;
  }

  const monthlyData = {};

  const sales = Array.isArray(D.sales) ? D.sales : [];

  sales.forEach(sale => {
    if (!sale.created_at) return;

    const dateValue = new Date(sale.created_at);

    if (Number.isNaN(dateValue.getTime())) return;

    const year = dateValue.getFullYear();
    const month = String(
      dateValue.getMonth() + 1
    ).padStart(2, "0");

    const key = `${year}-${month}`;

    monthlyData[key] =
      (monthlyData[key] || 0) + n(sale.total_amount);
  });

  const labels = Object.keys(monthlyData).sort();

  const values = labels.map(
    key => monthlyData[key]
  );

  // DESTROY PREVIOUS CHART
  if (window.kaamNamaSalesChart) {
    window.kaamNamaSalesChart.destroy();
    window.kaamNamaSalesChart = null;
  }

  // CREATE NEW CHART
  window.kaamNamaSalesChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels: labels.length ? labels : ["No sales"],

      datasets: [{
        label: "Monthly Sales",
        data: labels.length ? values : [0],
        backgroundColor: "#8b5cf6",
        borderRadius: 8,
        borderSkipped: false
      }]
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: true,
          labels: {
            color: "#cbd5e1"
          }
        },

        tooltip: {
          callbacks: {
            label: context =>
              "Sales: " + money(context.raw)
          }
        }
      },

      scales: {
        y: {
          beginAtZero: true,

          ticks: {
            color: "#91a0bd"
          },

          grid: {
            color: "rgba(145,160,189,0.12)"
          }
        },

        x: {
          ticks: {
            color: "#91a0bd"
          },

          grid: {
            display: false
          }
        }
      }
    }
  });
}
