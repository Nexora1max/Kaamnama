
"use strict";

// KAAMNAMA AI — MAIN APP MODULE

let appButtonsWired = false;
let appLoading = false;

// SAFE EVENT BINDING
function bindAppEvent(id, event, callback) {
  const element = $(id);

  if (!element) return;

  const marker = "bound" + event;

  if (element.dataset[marker]) return;

  element.addEventListener(event, callback);
  element.dataset[marker] = "true";
}

// INITIALIZATION
async function init() {
  if (!user) return;

  try {
    const client = await ensureSupabase();

    $("auth")?.classList.add("hidden");
    $("app")?.classList.add("hidden");
    $("setup")?.classList.add("hidden");

    const { data, error } = await client
      .from("business_profiles")
      .select("*")
      .eq("owner_id", user.id)
      .limit(1);

    if (error) throw error;

    if (!data || !data.length) {
      $("setup")?.classList.remove("hidden");
      return;
    }

    business = data[0];
    businessId = business.id;
    currency = business.currency || "PKR";

    await launch();

  } catch (error) {
    console.error("App initialization:", error);

    $("auth")?.classList.remove("hidden");

    msg("App initialization failed: " + error.message);
  }
}

// CREATE BUSINESS
async function createBusiness() {
  if (!user) {
    msg("Pehle login karo.");
    return;
  }

  const name = $("bname")?.value.trim();

  if (!name) {
    msg("Business name required.");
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

    msg("Business created successfully.");

    await launch();

  } catch (error) {
    console.error("Business creation:", error);
    msg("Business creation failed: " + error.message);

  } finally {
    if (button) button.disabled = false;
  }
}

// LAUNCH APP
async function launch() {
  if (!business) return;

  $("auth")?.classList.add("hidden");
  $("setup")?.classList.add("hidden");
  $("app")?.classList.remove("hidden");

  if ($("businessLabel")) {
    $("businessLabel").textContent =
      business.business_name || "My Business";
  }

  await loadAll();
}

// LOAD DATABASE RECORDS
async function loadAll() {
  if (!businessId) return;

  try {
    const client = await ensureSupabase();

    for (const table of Object.keys(D)) {
      const { data, error } = await client
        .from(table)
        .select("*")
        .eq("business_id", businessId);

      if (error) {
        console.error("Database table:", table, error);
        D[table] = [];
        continue;
      }

      D[table] = data || [];
    }

    render();

  } catch (error) {
    console.error("Database loading:", error);
    msg("Database loading failed: " + error.message);
  }
}

// RENDER ALL MODULES
function render() {
  const renderFunctions = [
    "renderDashboard",
    "renderAnalytics",
    "renderCustomers",
    "renderProducts",
    "renderSales",
    "renderPurchases",
    "renderSuppliers",
    "renderPayments",
    "renderExpenses",
    "renderInsights",
    "renderBusinessBrain",
    "renderStockForecast"
  ];

  renderFunctions.forEach(name => {
    if (typeof window[name] === "function") {
      try {
        window[name]();
      } catch (error) {
        console.error(name + " failed:", error);
      }
    }
  });
}

// NAVIGATION
function go(page) {
  const target = $("page-" + page);

  if (!target) {
    console.warn("Page not found:", page);
    return;
  }

  document.querySelectorAll(".page").forEach(element => {
    element.classList.remove("active");
  });

  target.classList.add("active");

  document.querySelectorAll(".nav[data-page]").forEach(element => {
    element.classList.toggle(
      "active",
      element.dataset.page === page
    );
  });

  const names = {
    overview: "Overview",
    analytics: "Analytics & Reports",
    customers: "Customers & Udhaar",
    products: "Products & Stock",
    sales: "Sales & Invoices",
    purchases: "Purchases",
    suppliers: "Suppliers",
    payments: "Payments",
    expenses: "Expenses",
    insights: "Business Brain",
    voice: "Voice Munshi"
  };

  if ($("pageTitle")) {
    $("pageTitle").textContent =
      names[page] || "Overview";
  }

  $("sidebar")?.classList.remove("open");
}

// TABLE HELPER
function tableRows(id, rows, columns) {
  const element = $(id);

  if (!element) return;

  element.innerHTML = rows.length
    ? rows.join("")
    : `<tr><td class="empty" colspan="${columns}">No records yet</td></tr>`;
}

// EDIT / DELETE BUTTONS
function action(table, id) {
  const safeId = esc(id);
  const safeTable = esc(table);

  return `
    <button class="btn"
      onclick="editRecord('${safeTable}','${safeId}')">
      Edit
    </button>

    <button class="btn red"
      onclick="deleteRecord('${safeTable}','${safeId}')">
      Delete
    </button>
  `;
}

// BUTTON EVENTS
function wireButtons() {
  if (appButtonsWired) return;

  appButtonsWired = true;

  bindAppEvent("authBtn", "click", authenticate);
  bindAppEvent("authToggle", "click", toggleAuth);

  bindAppEvent("password", "keydown", event => {
    if (event.key === "Enter") authenticate();
  });

  bindAppEvent("email", "keydown", event => {
    if (event.key === "Enter") $("password")?.focus();
  });

  bindAppEvent(
    "createBusinessBtn",
    "click",
    createBusiness
  );

  bindAppEvent("signOutBtn", "click", signOut);

  bindAppEvent("menuBtn", "click", () => {
    $("sidebar")?.classList.toggle("open");
  });

  bindAppEvent("cancelModal", "click", modalClose);

  bindAppEvent("modalbg", "click", event => {
    if (event.target === $("modalbg")) {
      modalClose();
    }
  });

  bindAppEvent("recordForm", "submit", event => {
    event.preventDefault();
    saveRecord(event);
  });

  bindAppEvent("searchCustomers", "input", render);
  bindAppEvent("searchProducts", "input", render);

  bindAppEvent("refreshInsights", "click", () => {
    render();
    msg("Business Brain refreshed.");
  });

  document.querySelectorAll(".nav[data-page]").forEach(element => {
    if (element.dataset.appNavBound) return;

    element.addEventListener("click", () => {
      go(element.dataset.page);
    });

    element.dataset.appNavBound = "true";
  });

  document.querySelectorAll("[data-form]").forEach(element => {
    if (element.dataset.appFormBound) return;

    element.addEventListener("click", () => {
      formOpen(element.dataset.form);
    });

    element.dataset.appFormBound = "true";
  });

  document.querySelectorAll("[data-go]").forEach(element => {
    if (element.dataset.appGoBound) return;

    element.addEventListener("click", () => {
      go(element.dataset.go);
    });

    element.dataset.appGoBound = "true";
  });

  document.querySelectorAll("[data-csv]").forEach(element => {
    if (element.dataset.appCsvBound) return;

    element.addEventListener("click", () => {
      csv(element.dataset.csv);
    });

    element.dataset.appCsvBound = "true";
  });

  // VOICE MUNSHI
  if (typeof initVoiceMunshi === "function") {
    initVoiceMunshi();
  }
}

// START APPLICATION
async function startApp() {
  if (appLoading) return;

  appLoading = true;

  try {
    wireButtons();

    await ensureSupabase();

    const sessionUser = await restoreSession();

    if (sessionUser) {
      user = sessionUser;
      await init();
    } else {
      $("app")?.classList.add("hidden");
      $("setup")?.classList.add("hidden");
      $("auth")?.classList.remove("hidden");
    }

  } catch (error) {
    console.error("Application startup:", error);

    if ($("authStatus")) {
      $("authStatus").textContent =
        "Login service failed: " + error.message;
    } else {
      msg("Application startup failed.");
    }

  } finally {
    appLoading = false;
  }
}

// START ON PAGE LOAD
startApp();
