
"use strict";

/* =====================================================
   KAAMNAMA AI V8 — DIAMOND DASHBOARD DATA FIX
===================================================== */

function renderDashboard() {
  const container = document.getElementById("pageContainer");
  if (!container) return;

  // ACCESS GLOBAL LEXICAL VARIABLES FROM CONFIG.JS
  const data = typeof D !== "undefined" ? D : {};

  const customers = data.customers || [];
  const products = data.products || [];
  const sales = data.sales || [];
  const purchases = data.purchases || [];
  const suppliers = data.suppliers || [];
  const payments = data.payments || [];
  const expenses = data.expenses || [];

  const number = value => Number(value) || 0;

  const totalSales = sales.reduce(
    (sum, item) =>
      sum + number(item.total_amount ?? item.total),
    0
  );

  const totalPurchases = purchases.reduce(
    (sum, item) =>
      sum + number(item.total_amount ?? item.total),
    0
  );

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + number(item.amount),
    0
  );

  const customerDue = sales.reduce(
    (sum, item) =>
      sum + Math.max(
        0,
        number(item.total_amount ?? item.total) -
        number(item.paid_amount)
      ),
    0
  );

  const supplierDue = purchases.reduce(
    (sum, item) =>
      sum + Math.max(
        0,
        number(item.total_amount ?? item.total) -
        number(item.paid_amount)
      ),
    0
  );

  const stockValue = products.reduce(
    (sum, item) =>
      sum +
      number(item.stock_quantity ?? item.stock) *
      number(item.purchase_price ?? item.cost_price),
    0
  );

  const lowStock = products.filter(item => {
    const stock = number(item.stock_quantity ?? item.stock);
    const minimum = number(item.min_stock ?? item.minimum_stock);
    return stock <= minimum;
  });

  // USE CONFIG.JS GLOBAL VARIABLES
  const currencyCode =
    typeof currency !== "undefined" ? currency : "PKR";

  const businessName =
    typeof business !== "undefined"
      ? business?.business_name || "My Business"
      : "My Business";

  function formatMoney(value) {
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currencyCode,
        maximumFractionDigits: 0
      }).format(value);
    } catch {
      return currencyCode + " " + Math.round(value);
    }
  }

  function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function formatDate(value) {
    if (!value) return "-";

    const parsed = new Date(value);

    if (Number.isNaN(parsed.getTime())) {
      return safe(value);
    }

    return parsed.toLocaleDateString();
  }

  const recentSales = [...sales]
    .sort((a, b) =>
      new Date(b.created_at || b.date || 0) -
      new Date(a.created_at || a.date || 0)
    )
    .slice(0, 5);

  container.innerHTML = `

    <div class="dashboard-welcome">
      <div>
        <span class="eyebrow">DIAMOND BUSINESS INTELLIGENCE</span>
        <h2>Welcome to ${safe(businessName)}</h2>
        <p>Your business performance at a glance.</p>
      </div>
      <span class="tag">V8 ACTIVE</span>
    </div>

    <div class="grid">

      <div class="card">
        <div class="statlabel">Total Sales</div>
        <div class="stat">${formatMoney(totalSales)}</div>
        <div class="note">${sales.length} recorded sales</div>
      </div>

      <div class="card">
        <div class="statlabel">Customer Udhaar</div>
        <div class="stat">${formatMoney(customerDue)}</div>
        <div class="note">Outstanding invoice balances</div>
      </div>

      <div class="card">
        <div class="statlabel">Stock Value</div>
        <div class="stat">${formatMoney(stockValue)}</div>
        <div class="note">Based on purchase prices</div>
      </div>

      <div class="card">
        <div class="statlabel">Supplier Payables</div>
        <div class="stat">${formatMoney(supplierDue)}</div>
        <div class="note">Outstanding purchase balances</div>
      </div>

      <div class="card">
        <div class="statlabel">Total Customers</div>
        <div class="stat">${customers.length}</div>
        <div class="note">Registered customers</div>
      </div>

      <div class="card">
        <div class="statlabel">Total Products</div>
        <div class="stat">${products.length}</div>
        <div class="note">Products in catalogue</div>
      </div>

      <div class="card">
        <div class="statlabel">Total Suppliers</div>
        <div class="stat">${suppliers.length}</div>
        <div class="note">Registered suppliers</div>
      </div>

      <div class="card">
        <div class="statlabel">Low Stock Alerts</div>
        <div class="stat">${lowStock.length}</div>
        <div class="note">Products at or below minimum stock</div>
      </div>

    </div>

    <div class="section">
      <h2>Business Performance</h2>
      <span class="tag">LIVE DATA</span>
    </div>

    <div class="grid">

      <div class="card">
        <div class="statlabel">Purchases</div>
        <div class="stat">${formatMoney(totalPurchases)}</div>
      </div>

      <div class="card">
        <div class="statlabel">Expenses</div>
        <div class="stat">${formatMoney(totalExpenses)}</div>
      </div>

      <div class="card">
        <div class="statlabel">Sales Records</div>
        <div class="stat">${sales.length}</div>
      </div>

      <div class="card">
        <div class="statlabel">Purchase Records</div>
        <div class="stat">${purchases.length}</div>
      </div>

    </div>

    <div class="section">
      <h2>Recent Sales</h2>
      <button class="btn" data-go="sales">View Sales</button>
    </div>

    <div class="tablewrap">
      <table>
        <thead>
          <tr>
            <th>Invoice</th>
            <th>Date</th>
            <th>Total</th>
            <th>Paid</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          ${
            recentSales.length
              ? recentSales.map(item => {
                  const total = number(
                    item.total_amount ?? item.total
                  );
                  const paid = number(item.paid_amount);
                  const due = Math.max(0, total - paid);

                  return `
                    <tr>
                      <td>${safe(item.invoice_number || item.id || "Sale")}</td>
                      <td>${formatDate(item.created_at || item.date)}</td>
                      <td>${formatMoney(total)}</td>
                      <td>${formatMoney(paid)}</td>
                      <td>${formatMoney(due)}</td>
                    </tr>
                  `;
                }).join("")
              : `<tr><td colspan="5" class="empty">No sales recorded yet.</td></tr>`
          }
        </tbody>
      </table>
    </div>

    <div class="section">
      <h2>Low Stock Products</h2>
      <button class="btn" data-go="products">View Products</button>
    </div>

    <div class="tablewrap">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>SKU</th>
            <th>Current Stock</th>
            <th>Minimum Stock</th>
          </tr>
        </thead>
        <tbody>
          ${
            lowStock.length
              ? lowStock.slice(0, 5).map(item => `
                  <tr>
                    <td>${safe(item.name)}</td>
                    <td>${safe(item.sku || "-")}</td>
                    <td><span class="tag warn">${number(item.stock_quantity ?? item.stock)}</span></td>
                    <td>${number(item.min_stock ?? item.minimum_stock)}</td>
                  </tr>
                `).join("")
              : `<tr><td colspan="4" class="empty">No low-stock products.</td></tr>`
          }
        </tbody>
      </table>
    </div>

    <div class="section">
      <h2>System Overview</h2>
    </div>

    <div class="card insight">
      <h3>Business Brain</h3>
      <p class="recommendation-text">
        Your business records are loaded from your database.
        Review customer balances, supplier payables and stock alerts.
      </p>
      <button class="btn primary" data-go="business-brain">
        Open Business Brain
      </button>
    </div>

  `;
}
