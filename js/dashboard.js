
"use strict";

/* =====================================================
   KAAMNAMA AI V10 — DIAMOND INTERNATIONAL DASHBOARD
   English | Urdu | Arabic
   Database-compatible dashboard
===================================================== */

function renderDashboard() {
  const container = document.getElementById("pageContainer");
  if (!container) return;

  // ============================================
  // LANGUAGE SYSTEM
  // ============================================

  const language =
    typeof currentLanguage === "string"
      ? currentLanguage
      : "en";

  const translations = {
    en: {
      eyebrow: "DIAMOND BUSINESS INTELLIGENCE",
      welcome: "Welcome to",
      overview: "Your business performance at a glance.",
      active: "V10 ACTIVE",
      totalSales: "Total Sales",
      salesRecorded: "recorded sales",
      customerDue: "Customer Udhaar",
      outstandingInvoices: "Outstanding invoice balances",
      stockValue: "Stock Value",
      purchasePrices: "Based on purchase prices",
      supplierDue: "Supplier Payables",
      outstandingPurchases: "Outstanding purchase balances",
      customers: "Total Customers",
      registeredCustomers: "Registered customers",
      products: "Total Products",
      catalogue: "Products in catalogue",
      suppliers: "Total Suppliers",
      registeredSuppliers: "Registered suppliers",
      lowStock: "Low Stock Alerts",
      minimumStock: "Products at or below minimum stock",
      performance: "Business Performance",
      liveData: "LIVE DATA",
      purchases: "Purchases",
      expenses: "Expenses",
      salesRecords: "Sales Records",
      purchaseRecords: "Purchase Records",
      payments: "Payment Records",
      recentSales: "Recent Sales",
      viewSales: "View Sales",
      invoice: "Invoice",
      date: "Date",
      total: "Total",
      paid: "Paid",
      due: "Due",
      noSales: "No sales recorded yet.",
      lowStockProducts: "Low Stock Products",
      viewProducts: "View Products",
      product: "Product",
      sku: "SKU",
      currentStock: "Current Stock",
      minimum: "Minimum Stock",
      noLowStock: "No low-stock products.",
      systemOverview: "System Overview",
      brain: "Business Brain",
      brainDescription:
        "Your business records are loaded from your database. Review customer balances, supplier payables and stock alerts.",
      openBrain: "Open Business Brain",
      noBusiness: "My Business",
      noRecords: "No records yet",
      refresh: "Refresh"
    },

    ur: {
      eyebrow: "ڈائمنڈ بزنس انٹیلیجنس",
      welcome: "خوش آمدید",
      overview: "آپ کے کاروبار کی کارکردگی ایک نظر میں۔",
      active: "V10 فعال",
      totalSales: "کل فروخت",
      salesRecorded: "درج شدہ فروخت",
      customerDue: "گاہکوں کا ادھار",
      outstandingInvoices: "باقی انوائس کی رقم",
      stockValue: "اسٹاک کی مالیت",
      purchasePrices: "خریداری کی قیمتوں کے مطابق",
      supplierDue: "سپلائرز کی واجب الادا رقم",
      outstandingPurchases: "باقی خریداری کی رقم",
      customers: "کل گاہک",
      registeredCustomers: "رجسٹرڈ گاہک",
      products: "کل مصنوعات",
      catalogue: "فہرست میں موجود مصنوعات",
      suppliers: "کل سپلائرز",
      registeredSuppliers: "رجسٹرڈ سپلائرز",
      lowStock: "کم اسٹاک الرٹس",
      minimumStock: "کم از کم حد یا اس سے کم اسٹاک",
      performance: "کاروباری کارکردگی",
      liveData: "لائیو ڈیٹا",
      purchases: "خریداری",
      expenses: "اخراجات",
      salesRecords: "فروخت کے ریکارڈ",
      purchaseRecords: "خریداری کے ریکارڈ",
      payments: "ادائیگیوں کے ریکارڈ",
      recentSales: "حالیہ فروخت",
      viewSales: "فروخت دیکھیں",
      invoice: "انوائس",
      date: "تاریخ",
      total: "کل رقم",
      paid: "ادا شدہ",
      due: "باقی",
      noSales: "ابھی تک کوئی فروخت درج نہیں ہوئی۔",
      lowStockProducts: "کم اسٹاک والی مصنوعات",
      viewProducts: "مصنوعات دیکھیں",
      product: "پروڈکٹ",
      sku: "ایس کے یو",
      currentStock: "موجودہ اسٹاک",
      minimum: "کم از کم اسٹاک",
      noLowStock: "کوئی کم اسٹاک والی پروڈکٹ نہیں۔",
      systemOverview: "سسٹم کا جائزہ",
      brain: "بزنس برین",
      brainDescription:
        "آپ کے کاروبار کا ڈیٹا ڈیٹابیس سے لوڈ ہو چکا ہے۔ گاہکوں کا ادھار، سپلائرز کی واجب الادا رقم اور اسٹاک الرٹس دیکھیں۔",
      openBrain: "بزنس برین کھولیں",
      noBusiness: "میرا کاروبار",
      noRecords: "ابھی کوئی ریکارڈ نہیں",
      refresh: "تازہ کریں"
    },

    ar: {
      eyebrow: "ذكاء الأعمال الماسي",
      welcome: "مرحباً بك في",
      overview: "أداء عملك في لمحة.",
      active: "الإصدار 10 نشط",
      totalSales: "إجمالي المبيعات",
      salesRecorded: "عمليات بيع مسجلة",
      customerDue: "ديون العملاء",
      outstandingInvoices: "أرصدة الفواتير المستحقة",
      stockValue: "قيمة المخزون",
      purchasePrices: "حسب أسعار الشراء",
      supplierDue: "مستحقات الموردين",
      outstandingPurchases: "أرصدة المشتريات المستحقة",
      customers: "إجمالي العملاء",
      registeredCustomers: "العملاء المسجلون",
      products: "إجمالي المنتجات",
      catalogue: "المنتجات في القائمة",
      suppliers: "إجمالي الموردين",
      registeredSuppliers: "الموردون المسجلون",
      lowStock: "تنبيهات انخفاض المخزون",
      minimumStock: "منتجات عند الحد الأدنى أو أقل",
      performance: "أداء الأعمال",
      liveData: "بيانات مباشرة",
      purchases: "المشتريات",
      expenses: "المصروفات",
      salesRecords: "سجلات المبيعات",
      purchaseRecords: "سجلات المشتريات",
      payments: "سجلات المدفوعات",
      recentSales: "أحدث المبيعات",
      viewSales: "عرض المبيعات",
      invoice: "الفاتورة",
      date: "التاريخ",
      total: "الإجمالي",
      paid: "المدفوع",
      due: "المستحق",
      noSales: "لا توجد مبيعات مسجلة حتى الآن.",
      lowStockProducts: "المنتجات منخفضة المخزون",
      viewProducts: "عرض المنتجات",
      product: "المنتج",
      sku: "رمز المنتج",
      currentStock: "المخزون الحالي",
      minimum: "الحد الأدنى للمخزون",
      noLowStock: "لا توجد منتجات منخفضة المخزون.",
      systemOverview: "نظرة عامة على النظام",
      brain: "ذكاء الأعمال",
      brainDescription:
        "تم تحميل سجلات عملك من قاعدة البيانات. راجع أرصدة العملاء ومستحقات الموردين وتنبيهات المخزون.",
      openBrain: "فتح ذكاء الأعمال",
      noBusiness: "عملي",
      noRecords: "لا توجد سجلات حتى الآن",
      refresh: "تحديث"
    }
  };

  const dictionary = translations[language] || translations.en;

  const tr = key =>
    dictionary[key] || translations.en[key] || key;

  // ============================================
  // BUSINESS DATA
  // ============================================

  const data =
    typeof D !== "undefined" && D
      ? D
      : {};

  const customers = Array.isArray(data.customers)
    ? data.customers
    : [];

  const products = Array.isArray(data.products)
    ? data.products
    : [];

  const sales = Array.isArray(data.sales)
    ? data.sales
    : [];

  const purchases = Array.isArray(data.purchases)
    ? data.purchases
    : [];

  const suppliers = Array.isArray(data.suppliers)
    ? data.suppliers
    : [];

  const payments = Array.isArray(data.payments)
    ? data.payments
    : [];

  const expenses = Array.isArray(data.expenses)
    ? data.expenses
    : [];

  const number = value => {
    const result = Number(value);
    return Number.isFinite(result) ? result : 0;
  };

  // ============================================
  // BUSINESS CALCULATIONS
  // ============================================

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
    (sum, item) =>
      sum + number(item.amount),
    0
  );

  const customerDue = sales.reduce(
    (sum, item) => {
      const total = number(
        item.total_amount ?? item.total
      );

      const paid = number(item.paid_amount);

      return sum + Math.max(0, total - paid);
    },
    0
  );

  const supplierDue = purchases.reduce(
    (sum, item) => {
      const total = number(
        item.total_amount ?? item.total
      );

      const paid = number(item.paid_amount);

      return sum + Math.max(0, total - paid);
    },
    0
  );

  const stockValue = products.reduce(
    (sum, item) => {
      const stock = number(
        item.stock_quantity ?? item.stock
      );

      const cost = number(
        item.purchase_price ?? item.cost_price
      );

      return sum + stock * cost;
    },
    0
  );

  const lowStock = products.filter(item => {
    const stock = number(
      item.stock_quantity ?? item.stock
    );

    const minimum = number(
      item.min_stock ?? item.minimum_stock
    );

    return stock <= minimum;
  });

  // ============================================
  // FORMATTING
  // ============================================

  const currencyCode =
    typeof currency === "string"
      ? currency
      : "PKR";

  const businessName =
    typeof business !== "undefined"
      ? business?.business_name || tr("noBusiness")
      : tr("noBusiness");

  const localeMap = {
    en: "en-US",
    ur: "ur-PK",
    ar: "ar-SA"
  };

  function formatMoney(value) {
    try {
      return new Intl.NumberFormat(
        localeMap[language] || "en-US",
        {
          style: "currency",
          currency: currencyCode,
          maximumFractionDigits: 0
        }
      ).format(value);

    } catch {
      return currencyCode + " " + Math.round(value);
    }
  }

  function safe(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]
    );
  }

  function formatDate(value) {
    if (!value) return "-";

    const parsed = new Date(value);

    if (Number.isNaN(parsed.getTime())) {
      return safe(value);
    }

    try {
      return new Intl.DateTimeFormat(
        localeMap[language] || "en-US"
      ).format(parsed);

    } catch {
      return parsed.toLocaleDateString();
    }
  }

  // ============================================
  // RECENT SALES
  // ============================================

  const recentSales = [...sales]
    .sort((a, b) =>
      new Date(b.created_at || b.date || 0) -
      new Date(a.created_at || a.date || 0)
    )
    .slice(0, 5);

  // ============================================
  // DASHBOARD HTML
  // ============================================

  container.innerHTML = `

    <div class="dashboard-welcome">

      <div>
        <span class="eyebrow">
          ${tr("eyebrow")}
        </span>

        <h2>
          ${tr("welcome")} ${safe(businessName)}
        </h2>

        <p>
          ${tr("overview")}
        </p>
      </div>

      <span class="tag">
        ${tr("active")}
      </span>

    </div>

    <!-- MAIN BUSINESS STATS -->

    <div class="grid">

      <div class="card">
        <div class="statlabel">
          ${tr("totalSales")}
        </div>

        <div class="stat">
          ${formatMoney(totalSales)}
        </div>

        <div class="note">
          ${sales.length} ${tr("salesRecorded")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("customerDue")}
        </div>

        <div class="stat">
          ${formatMoney(customerDue)}
        </div>

        <div class="note">
          ${tr("outstandingInvoices")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("stockValue")}
        </div>

        <div class="stat">
          ${formatMoney(stockValue)}
        </div>

        <div class="note">
          ${tr("purchasePrices")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("supplierDue")}
        </div>

        <div class="stat">
          ${formatMoney(supplierDue)}
        </div>

        <div class="note">
          ${tr("outstandingPurchases")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("customers")}
        </div>

        <div class="stat">
          ${customers.length}
        </div>

        <div class="note">
          ${tr("registeredCustomers")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("products")}
        </div>

        <div class="stat">
          ${products.length}
        </div>

        <div class="note">
          ${tr("catalogue")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("suppliers")}
        </div>

        <div class="stat">
          ${suppliers.length}
        </div>

        <div class="note">
          ${tr("registeredSuppliers")}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("lowStock")}
        </div>

        <div class="stat">
          ${lowStock.length}
        </div>

        <div class="note">
          ${tr("minimumStock")}
        </div>
      </div>

    </div>

    <!-- BUSINESS PERFORMANCE -->

    <div class="section">

      <h2>${tr("performance")}</h2>

      <span class="tag">
        ${tr("liveData")}
      </span>

    </div>

    <div class="grid">

      <div class="card">
        <div class="statlabel">
          ${tr("purchases")}
        </div>

        <div class="stat">
          ${formatMoney(totalPurchases)}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("expenses")}
        </div>

        <div class="stat">
          ${formatMoney(totalExpenses)}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("salesRecords")}
        </div>

        <div class="stat">
          ${sales.length}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("purchaseRecords")}
        </div>

        <div class="stat">
          ${purchases.length}
        </div>
      </div>

      <div class="card">
        <div class="statlabel">
          ${tr("payments")}
        </div>

        <div class="stat">
          ${payments.length}
        </div>
      </div>

    </div>

    <!-- RECENT SALES -->

    <div class="section">

      <h2>${tr("recentSales")}</h2>

      <button class="btn" data-go="sales">
        ${tr("viewSales")}
      </button>

    </div>

    <div class="tablewrap">

      <table>

        <thead>
          <tr>
            <th>${tr("invoice")}</th>
            <th>${tr("date")}</th>
            <th>${tr("total")}</th>
            <th>${tr("paid")}</th>
            <th>${tr("due")}</th>
          </tr>
        </thead>

        <tbody>

          ${
            recentSales.length
              ? recentSales.map(item => {

                  const total = number(
                    item.total_amount ?? item.total
                  );

                  const paid = number(
                    item.paid_amount
                  );

                  const due = Math.max(
                    0,
                    total - paid
                  );

                  return `
                    <tr>

                      <td>
                        ${safe(
                          item.invoice_number ||
                          item.id ||
                          "Sale"
                        )}
                      </td>

                      <td>
                        ${formatDate(
                          item.created_at || item.date
                        )}
                      </td>

                      <td>
                        ${formatMoney(total)}
                      </td>

                      <td>
                        ${formatMoney(paid)}
                      </td>

                      <td>
                        ${formatMoney(due)}
                      </td>

                    </tr>
                  `;

                }).join("")
              : `
                <tr>
                  <td colspan="5" class="empty">
                    ${tr("noSales")}
                  </td>
                </tr>
              `
          }

        </tbody>

      </table>

    </div>

    <!-- LOW STOCK -->

    <div class="section">

      <h2>${tr("lowStockProducts")}</h2>

      <button class="btn" data-go="products">
        ${tr("viewProducts")}
      </button>

    </div>

    <div class="tablewrap">

      <table>

        <thead>
          <tr>
            <th>${tr("product")}</th>
            <th>${tr("sku")}</th>
            <th>${tr("currentStock")}</th>
            <th>${tr("minimum")}</th>
          </tr>
        </thead>

        <tbody>

          ${
            lowStock.length
              ? lowStock.slice(0, 5).map(item => `
                  <tr>

                    <td>
                      ${safe(item.name)}
                    </td>

                    <td>
                      ${safe(item.sku || "-")}
                    </td>

                    <td>
                      <span class="tag warn">
                        ${number(
                          item.stock_quantity ?? item.stock
                        )}
                      </span>
                    </td>

                    <td>
                      ${number(
                        item.min_stock ??
                        item.minimum_stock
                      )}
                    </td>

                  </tr>
                `).join("")
              : `
                <tr>
                  <td colspan="4" class="empty">
                    ${tr("noLowStock")}
                  </td>
                </tr>
              `
          }

        </tbody>

      </table>

    </div>

    <!-- BUSINESS BRAIN -->

    <div class="section">
      <h2>${tr("systemOverview")}</h2>
    </div>

    <div class="card insight">

      <h3>${tr("brain")}</h3>

      <p class="recommendation-text">
        ${tr("brainDescription")}
      </p>

      <button
        class="btn primary"
        data-go="business-brain">

        ${tr("openBrain")}

      </button>

    </div>

  `;

  // ============================================
  // DASHBOARD NAVIGATION BUTTONS
  // ============================================

  container
    .querySelectorAll("[data-go]")
    .forEach(button => {

      button.addEventListener("click", () => {
        const destination = button.dataset.go;

        if (typeof go === "function") {
          go(destination);
        }
      });

    });

  // ============================================
  // RTL / LTR
  // ============================================

  const direction =
    language === "ur" || language === "ar"
      ? "rtl"
      : "ltr";

  container.dir = direction;
}
