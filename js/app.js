
"use strict";

// ============================================
// KAAMNAMA AI — MAIN APPLICATION V9
// INTERNATIONAL SETTINGS INTEGRATION
// ============================================

let appLoading = false;
let currentPage = "overview";

const PAGE_NAMES = {
  overview: "Overview",
  analytics: "Analytics & Reports",
  customers: "Customers & Udhaar",
  products: "Products & Stock",
  sales: "Sales & Invoices",
  purchases: "Purchases",
  suppliers: "Suppliers",
  payments: "Payments",
  expenses: "Expenses",
  "business-brain": "Business Brain",
  "voice-munshi": "Voice Munshi",
  settings: "Settings"
};

const PAGE_TRANSLATION_KEYS = {
  overview: "overview",
  analytics: "analytics",
  customers: "customers",
  products: "products",
  sales: "sales",
  purchases: "purchases",
  suppliers: "suppliers",
  payments: "payments",
  expenses: "expenses",
  "business-brain": "brain",
  "voice-munshi": "voice",
  settings: "settings"
};

function translatedPageName(page) {
  const key = PAGE_TRANSLATION_KEYS[page];
  return key && typeof t === "function"
    ? t(key)
    : PAGE_NAMES[page] || "Overview";
}

// ============================================
// PAGE TABLE
// ============================================

function pageTable(title, description, searchId, tableId, columns, addType) {
  const addButton = addType && typeof formOpen === "function"
    ? `<button class="btn primary" onclick="formOpen('${addType}')">+ Add New</button>`
    : "";

  return `
    <section class="module-page">
      <div class="page-heading">
        <div>
          <h2>${title}</h2>
          <p>${description}</p>
        </div>
        ${addButton}
      </div>

      ${searchId ? `
        <div class="module-toolbar">
          <input id="${searchId}" type="search"
            placeholder="Search ${title}..." autocomplete="off">
        </div>
      ` : ""}

      <div class="table-wrap">
        <table>
          <tbody id="${tableId}">
            <tr>
              <td colspan="${columns}" class="empty">Loading...</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `;
}

// ============================================
// PAGE TEMPLATES
// ============================================

function getPageTemplate(page) {
  const templates = {

    analytics: `
      <section class="module-page">
        <h2>Analytics & Reports</h2>
        <p>Understand your business performance.</p>

        <div class="stats-grid">
          <div class="stat-card">
            <span>Total Sales</span>
            <strong id="aSales">0</strong>
          </div>
          <div class="stat-card">
            <span>Expenses</span>
            <strong id="aExpenses">0</strong>
          </div>
          <div class="stat-card">
            <span>Payments</span>
            <strong id="aPayments">0</strong>
          </div>
          <div class="stat-card">
            <span>Net Result</span>
            <strong id="aNet">0</strong>
          </div>
        </div>

        <div class="panel">
          <h3>Sales Performance</h3>
          <canvas id="chart"></canvas>
        </div>
      </section>
    `,

    customers: pageTable(
      "Customers & Udhaar",
      "Manage customer accounts and outstanding balances.",
      "searchCustomers", "customersRows", 7, "customers"
    ),

    products: pageTable(
      "Products & Stock",
      "Manage products, prices and inventory.",
      "searchProducts", "productsRows", 7, "products"
    ),

    sales: pageTable(
      "Sales & Invoices",
      "Track sales and customer invoices.",
      null, "salesRows", 7, "sales"
    ),

    purchases: pageTable(
      "Purchases",
      "Track purchases and purchase records.",
      null, "purchasesRows", 7, "purchases"
    ),

    suppliers: pageTable(
      "Suppliers",
      "Manage suppliers and outstanding payables.",
      null, "suppliersRows", 7, "suppliers"
    ),

    payments: pageTable(
      "Payments",
      "Track received and paid transactions.",
      null, "paymentsRows", 6, "payments"
    ),

    expenses: pageTable(
      "Expenses",
      "Monitor business expenses.",
      null, "expensesRows", 5, "expenses"
    ),

    "business-brain": `
      <section class="module-page">
        <div class="page-heading">
          <div>
            <h2>Business Brain</h2>
            <p>Business insights and performance analysis.</p>
          </div>
          <button class="btn primary" id="refreshInsights">
            Refresh
          </button>
        </div>

        <div id="brainStats"></div>
        <div id="insightCards"></div>

        <div class="panel">
          <h3>Top Customers</h3>
          <table><tbody id="topCustomersRows"></tbody></table>
        </div>

        <div class="panel">
          <h3>Stock Insights</h3>
          <table><tbody id="stockBrainRows"></tbody></table>
        </div>

        <div class="panel">
          <h3>Expense Insights</h3>
          <table><tbody id="expenseBrainRows"></tbody></table>
        </div>

        <div class="panel">
          <h3>Customer Outstanding</h3>
          <table><tbody id="debtRows"></tbody></table>
        </div>

        <div class="panel">
          <h3>Supplier Payables</h3>
          <table><tbody id="payableRows"></tbody></table>
        </div>
      </section>
    `,

    "voice-munshi": `
      <section class="module-page">
        <div class="page-heading">
          <div>
            <h2>Voice Munshi</h2>
            <p>Use voice commands to work with your business.</p>
          </div>
        </div>

        <div class="panel voice-panel">
          <label for="voiceLanguage">Recognition Language</label>

          <select id="voiceLanguage">
            <option value="ur-PK">Urdu</option>
            <option value="en-US">English</option>
          </select>

          <div id="voiceStatus">Ready</div>

          <textarea id="voiceText"
            placeholder="Your voice transcription will appear here..."></textarea>

          <div class="button-row">
            <button class="btn primary" id="voiceBtn">
              Start Listening
            </button>
            <button class="btn" id="voiceStopBtn">Stop</button>
            <button class="btn" id="voiceSaveBtn">Save Note</button>
          </div>
        </div>
      </section>
    `,

    settings: `
      <section class="module-page">
        <div class="page-heading">
          <div>
            <h2 data-i18n="settings">Settings</h2>
            <p>Manage your application preferences.</p>
          </div>
        </div>

        <div class="panel">
          <h3>🌍 Language & Region</h3>
          <p>Choose the language of your workspace.</p>

          <label for="appLanguage">Application Language</label>

          <select id="appLanguage">
            <option value="en">English</option>
            <option value="ur">اردو — Urdu</option>
            <option value="ar">العربية — Arabic</option>
          </select>

          <p id="languageStatus" aria-live="polite">
            Current language: English
          </p>

          <div class="divider"></div>

          <h3>Language display</h3>
          <p>
            Urdu and Arabic use right-to-left layout.
            English uses left-to-right layout.
          </p>
        </div>
      </section>
    `
  };

  return templates[page] ||
    `<section class="module-page"><h2>Page not found</h2></section>`;
}

// ============================================
// SETTINGS RENDERER
// ============================================

function renderSettings() {
  const selector = $("appLanguage");
  const status = $("languageStatus");

  if (!selector) return;

  const activeLanguage =
    typeof currentLanguage === "string"
      ? currentLanguage
      : "en";

  selector.value = activeLanguage;

  function updateStatus() {
    const language = LANGUAGES[activeLanguage] ||
      LANGUAGES.en;

    if (status) {
      status.textContent =
        "Current language: " + language.name;
    }
  }

  updateStatus();

  selector.addEventListener("change", () => {
    const selected = selector.value;

    if (typeof applyLanguage !== "function") {
      msg("Language engine is not loaded.");
      return;
    }

    applyLanguage(selected);

    if (status) {
      status.textContent =
        "Current language: " +
        (LANGUAGES[selected]?.name || "English");
    }

    go("settings");
    msg("Language preference updated.");
  });
}

// ============================================
// SETUP SCREEN
// ============================================

function showSetup() {
  const container = $("pageContainer");
  if (!container) return;

  $("auth")?.classList.add("hidden");
  $("app")?.classList.remove("hidden");
  $("sidebar")?.classList.add("setup-mode");

  container.innerHTML = `
    <section class="module-page setup-page">
      <h2>Create Your Business Workspace</h2>
      <p>Enter your business details to get started.</p>

      <form id="businessSetupForm">
        <label>Business Name</label>
        <input id="bname" required placeholder="Your business name">

        <label>Business Type</label>
        <input id="btype" placeholder="Wholesale, Retail, General">

        <label>Phone</label>
        <input id="bphone" type="tel" placeholder="Phone number">

        <label>Address</label>
        <input id="baddress" placeholder="Business address">

        <label>Currency</label>
        <select id="bcurrency">
          <option value="PKR">PKR — Pakistani Rupee</option>
          <option value="USD">USD — US Dollar</option>
          <option value="EUR">EUR — Euro</option>
          <option value="GBP">GBP — British Pound</option>
          <option value="SAR">SAR — Saudi Riyal</option>
          <option value="AED">AED — UAE Dirham</option>
        </select>

        <button class="btn primary" id="createBusinessBtn" type="submit">
          Create Workspace
        </button>
      </form>
    </section>
  `;

  $("businessSetupForm")?.addEventListener("submit", event => {
    event.preventDefault();
    createBusiness();
  });
}

// ============================================
// INITIALIZATION
// ============================================

async function init() {
  if (!user) return;

  try {
    const client = await ensureSupabase();

    $("auth")?.classList.add("hidden");

    const { data, error } = await client
      .from("business_profiles")
      .select("*")
      .eq("owner_id", user.id)
      .limit(1);

    if (error) throw error;

    if (!data || !data.length) {
      showSetup();
      return;
    }

    business = data[0];
    businessId = business.id;
    currency = business.currency || "PKR";

    await launch();

  } catch (error) {
    console.error("App initialization:", error);

    $("auth")?.classList.remove("hidden");

    setAuthStatus(
      "App initialization failed: " + error.message,
      true
    );
  }
}

// ============================================
// CREATE BUSINESS
// ============================================

async function createBusiness() {
  if (!user) {
    msg("Please login first.");
    return;
  }

  const name = $("bname")?.value.trim();

  if (!name) {
    msg("Business name is required.");
    return;
  }

  const button = $("createBusinessBtn");
  if (button) button.disabled = true;

  try {
    const client = await ensureSupabase();

    const payload = {
      owner_id: user.id,
      business_name: name,
      business_type: $("btype")?.value || "General",
      phone: $("bphone")?.value || "",
      address: $("baddress")?.value || "",
      currency: $("bcurrency")?.value || "PKR"
    };

    const { data, error } = await client
      .from("business_profiles")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;

    business = data;
    businessId = data.id;
    currency = data.currency || "PKR";

    msg("Business workspace created.");
    await launch();

  } catch (error) {
    console.error("Business creation:", error);
    msg("Business creation failed: " + error.message);

  } finally {
    if (button) button.disabled = false;
  }
}

// ============================================
// LAUNCH
// ============================================

async function launch() {
  if (!business) return;

  $("auth")?.classList.add("hidden");
  $("app")?.classList.remove("hidden");
  $("sidebar")?.classList.remove("setup-mode");

  if ($("businessLabel")) {
    $("businessLabel").textContent =
      business.business_name || "My Business";
  }

  if ($("userEmail")) {
    $("userEmail").textContent = user?.email || "User";
  }

  if ($("userAvatar")) {
    $("userAvatar").textContent =
      (user?.email || "U").charAt(0).toUpperCase();
  }

  await loadAll();

  go("overview");
}

// ============================================
// LOAD DATABASE
// ============================================

async function loadAll() {
  if (!businessId) return;

  const client = await ensureSupabase();

  for (const table of Object.keys(D)) {
    try {
      const { data, error } = await client
        .from(table)
        .select("*")
        .eq("business_id", businessId);

      if (error) throw error;

      D[table] = data || [];

    } catch (error) {
      console.error("Loading table:", table, error);
      D[table] = [];
    }
  }
}

// ============================================
// PAGE RENDERING
// ============================================

function renderCurrentPage() {
  const page = currentPage;

  if (page === "overview") {
    if (typeof renderDashboard === "function") {
      renderDashboard();
    }
    return;
  }

  const container = $("pageContainer");
  if (!container) return;

  container.innerHTML = getPageTemplate(page);

  // Translate static data-i18n elements.
  if (typeof applyLanguage === "function") {
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });
  }

  const renderers = {
    analytics: "renderAnalytics",
    customers: "renderCustomers",
    products: "renderProducts",
    sales: "renderSales",
    purchases: "renderPurchases",
    suppliers: "renderSuppliers",
    payments: "renderPayments",
    expenses: "renderExpenses",
    "business-brain": "renderBusinessBrain",
    "voice-munshi": "initVoiceMunshi",
    settings: "renderSettings"
  };

  const functionName = renderers[page];

  if (functionName && typeof window[functionName] === "function") {
    try {
      window[functionName]();
    } catch (error) {
      console.error(functionName + " failed:", error);
    }
  }

  if (
    page === "business-brain" &&
    typeof renderInsights === "function"
  ) {
    try {
      renderInsights();
    } catch (error) {
      console.error("renderInsights failed:", error);
    }
  }
}

// ============================================
// NAVIGATION
// ============================================

function go(page) {
  if (page === "insights") page = "business-brain";
  if (page === "voice") page = "voice-munshi";

  if (!PAGE_NAMES[page]) {
    console.warn("Unknown page:", page);
    return;
  }

  currentPage = page;

  if ($("pageTitle")) {
    $("pageTitle").textContent = translatedPageName(page);
  }

  document.querySelectorAll(".nav[data-page]").forEach(element => {
    const navPage = element.dataset.page;

    element.classList.toggle(
      "active",
      navPage === page
    );

    if (PAGE_TRANSLATION_KEYS[navPage]) {
      const original = PAGE_NAMES[navPage];
      const key = PAGE_TRANSLATION_KEYS[navPage];

      const iconText = element.textContent
        .trim()
        .match(/^[^\p{L}\p{N}]+/u)?.[0] || "";

      element.textContent =
        iconText + " " +
        (typeof t === "function" ? t(key) : original);
    }
  });

  $("sidebar")?.classList.remove("open");

  renderCurrentPage();
}

// ============================================
// TABLE HELPER
// ============================================

function tableRows(id, rows, columns) {
  const element = $(id);
  if (!element) return;

  element.innerHTML = rows.length
    ? rows.join("")
    : `<tr><td class="empty" colspan="${columns}">No records yet</td></tr>`;
}

// ============================================
// RECORD ACTIONS
// ============================================

function action(table, id) {
  const safeId = esc(id);
  const safeTable = esc(table);

  return `
    <button class="btn"
      onclick="typeof editRecord==='function'
      ? editRecord('${safeTable}','${safeId}')
      : msg('Edit function is not connected yet.')">
      Edit
    </button>

    <button class="btn red"
      onclick="typeof deleteRecord==='function'
      ? deleteRecord('${safeTable}','${safeId}')
      : msg('Delete function is not connected yet.')">
      Delete
    </button>
  `;
}

// ============================================
// EVENT BINDING
// ============================================

function wireButtons() {
  const menu = $("menuBtn");

  if (menu && !menu.dataset.appBound) {
    menu.addEventListener("click", () => {
      $("sidebar")?.classList.toggle("open");
    });

    menu.dataset.appBound = "true";
  }

  const logout = $("signOutBtn") || $("logoutBtn");

  if (logout && !logout.dataset.appBound) {
    logout.addEventListener("click", signOut);
    logout.dataset.appBound = "true";
  }

  document.querySelectorAll(".nav[data-page]").forEach(element => {
    if (element.dataset.appNavBound) return;

    element.addEventListener("click", () => {
      go(element.dataset.page);
    });

    element.dataset.appNavBound = "true";
  });

  document.addEventListener("input", event => {
    if (
      event.target.id === "searchCustomers" ||
      event.target.id === "searchProducts"
    ) {
      const renderer = event.target.id === "searchCustomers"
        ? renderCustomers
        : renderProducts;

      if (typeof renderer === "function") {
        renderer();
      }
    }
  });
}

// ============================================
// LANGUAGE CHANGE LISTENER
// ============================================

document.addEventListener(
  "kaamnama:languageChanged",
  event => {
    document.documentElement.lang = event.detail.language;
    document.documentElement.dir = event.detail.direction;

    if ($("pageTitle")) {
      $("pageTitle").textContent =
        translatedPageName(currentPage);
    }

    // Refresh visible page after language change.
    if ($("app") && !$("app").classList.contains("hidden")) {
      renderCurrentPage();
    }
  }
);

// ============================================
// APPLICATION START
// ============================================

async function startApp() {
  if (appLoading) return;

  appLoading = true;

  try {
    wireButtons();

    if (typeof initLanguage === "function") {
      initLanguage();
    }

    await ensureSupabase();

    const sessionUser = await restoreSession();

    if (sessionUser) {
      user = sessionUser;
      await init();
    } else {
      $("app")?.classList.add("hidden");
      $("auth")?.classList.remove("hidden");
    }

  } catch (error) {
    console.error("Application startup:", error);

    if (typeof setAuthStatus === "function") {
      setAuthStatus(
        "Application startup failed: " + error.message,
        true
      );
    } else {
      msg("Application startup failed.");
    }

  } finally {
    appLoading = false;
  }
}

startApp();
