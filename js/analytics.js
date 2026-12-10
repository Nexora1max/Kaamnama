
"use strict";

// KAAMNAMA AI — ANALYTICS MODULE

function renderAnalytics() {
  const sales = D.sales || [];
  const expenses = D.expenses || [];
  const payments = D.payments || [];

  // TOTALS
  const totalSales = sales.reduce(
    (sum, item) => sum + n(item.total_amount), 0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + n(item.amount), 0
  );

  const totalPayments = payments.reduce(
    (sum, item) => sum + n(item.amount), 0
  );

  const netResult = totalSales - totalExpenses;

  // UPDATE ANALYTICS CARDS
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

  // MONTHLY SALES CHART
  renderSalesChart();
}

// SALES CHART
function renderSalesChart() {
  const canvas = $("chart");

  if (!canvas) return;

  if (typeof Chart === "undefined") {
    console.warn("Chart.js library is not loaded.");
    return;
  }

  const monthlyData = {};

  (D.sales || []).forEach(sale => {
    const dateValue = sale.created_at
      ? new Date(sale.created_at)
      : new Date();

    if (Number.isNaN(dateValue.getTime())) return;

    const key =
      dateValue.getFullYear() + "-" +
      String(dateValue.getMonth() + 1).padStart(2, "0");

    monthlyData[key] =
      (monthlyData[key] || 0) + n(sale.total_amount);
  });

  const labels = Object.keys(monthlyData).sort();

  const values = labels.map(key => monthlyData[key]);

  // DESTROY OLD CHART
  if (window.kaamNamaSalesChart) {
    window.kaamNamaSalesChart.destroy();
  }

  window.kaamNamaSalesChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels: labels.length ? labels : ["No data"],

      datasets: [{
        label: "Sales",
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
          display: true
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
