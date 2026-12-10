
"use strict";

// KAAMNAMA AI — MAIN APP MODULE

// SHARED HELPERS
const $ = id => document.getElementById(id);

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

const n = v => Number(v) || 0;

const money = v => {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2
    }).format(n(v));
  } catch {
    return currency + " " + n(v).toFixed(2);
  }
};

const date = v => v ? new Date(v).toLocaleDateString() : "—";
const v = id => $(id)?.value ?? "";
const num = id => Number(v(id) || 0);

function msg(t) {
  $("toast").textContent = t;
  $("toast").classList.remove("hidden");
}

function setAuthStatus(t) {
  $("authStatus").textContent = t;
}

// INITIALIZATION
async function init() {
  if (!user) return;

  $("auth").classList.add("hidden");
  $("setup").classList.add("hidden");

  const { data, error } = await db
    .from("business_profiles")
    .select("*")
    .eq("owner_id", user.id)
    .limit(1);

  if (error) {
    $("auth").classList.remove("hidden");
    return msg(error.message);
  }

  if (!data.length) {
    $("setup").classList.remove("hidden");
    return;
  }

  business = data[0];
  businessId = business.id;
  currency = business.currency || "PKR";

  launch();
}

// CREATE BUSINESS
async function createBusiness() {
  const name = $("bname").value.trim();

  if (!name) return msg("Business name required.");

  $("createBusinessBtn").disabled = true;

  try {
    const payload = {
      owner_id: user.id,
      business_name: name,
      business_type: $("btype").value,
      phone: $("bphone").value,
      address: $("baddress").value,
      currency: $("bcurrency").value
    };

    const { data, error } = await db
      .from("business_profiles")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;

    business = data;
    businessId = data.id;
    currency = data.currency || "PKR";

    $("setup").classList.add("hidden");
    launch();

  } catch (e) {
    msg(e.message);
  } finally {
    $("createBusinessBtn").disabled = false;
  }
}

// LAUNCH APP
function launch() {
  $("app").classList.remove("hidden");
  $("businessLabel").textContent = business.business_name;
  loadAll();
}

// LOAD DATABASE RECORDS
async function loadAll() {
  for (const t of Object.keys(D)) {
    const { data, error } = await db
      .from(t)
      .select("*")
      .eq("business_id", businessId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(t, error);
      msg(t + ": " + error.message);
    } else {
      D[t] = data || [];
    }
  }

  render();
}

// NAVIGATION
function go(p) {
  document.querySelectorAll(".page").forEach(x =>
    x.classList.remove("active")
  );

  $("page-" + p).classList.add("active");

  document.querySelectorAll(".nav[data-page]").forEach(x =>
    x.classList.toggle("active", x.dataset.page === p)
  );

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

  $("pageTitle").textContent = names[p] || "Overview";
  $("sidebar").classList.remove("open");
}

// TABLE HELPER
function tableRows(id, rows, cols) {
  $(id).innerHTML = rows.length
    ? rows.join("")
    : `<tr><td class="empty" colspan="${cols}">No records yet</td></tr>`;
}

// EDIT / DELETE BUTTONS
function action(t, id) {
  return `
    <button class="btn" onclick="editRecord('${t}','${id}')">Edit</button>
    <button class="btn red" onclick="deleteRecord('${t}','${id}')">Delete</button>
  `;
}

// BUTTON EVENTS
function wireButtons() {
  $("authBtn").addEventListener("click", authenticate);
  $("authToggle").addEventListener("click", toggleAuth);

  $("password").addEventListener("keydown", e => {
    if (e.key === "Enter") authenticate();
  });

  $("email").addEventListener("keydown", e => {
    if (e.key === "Enter") $("password").focus();
  });

  $("createBusinessBtn").addEventListener(
    "click", createBusiness
  );

  $("signOutBtn").addEventListener("click", signOut);

  $("menuBtn").addEventListener("click", () =>
    $("sidebar").classList.toggle("open")
  );

  $("cancelModal").addEventListener("click", modalClose);

  $("modalbg").addEventListener("click", e => {
    if (e.target === $("modalbg")) modalClose();
  });

  $("recordForm").addEventListener("submit", saveRecord);

  $("searchCustomers").addEventListener("input", render);
  $("searchProducts").addEventListener("input", render);

  $("refreshInsights").addEventListener("click", () => {
    renderInsights();
    msg("Business Brain analysis refreshed.");
  });

  $("voiceBtn").addEventListener("click", voiceStart);
  $("voiceSaveBtn").addEventListener("click", voiceSavePayment);

  document.querySelectorAll(".nav[data-page]").forEach(x =>
    x.addEventListener("click", () => go(x.dataset.page))
  );

  document.querySelectorAll("[data-form]").forEach(x =>
    x.addEventListener("click", () => formOpen(x.dataset.form))
  );

  document.querySelectorAll("[data-go]").forEach(x =>
    x.addEventListener("click", () => go(x.dataset.go))
  );

  document.querySelectorAll("[data-csv]").forEach(x =>
    x.addEventListener("click", () => csv(x.dataset.csv))
  );
}

// START APPLICATION
async function startApp() {
  wireButtons();

  try {
    const supabaseLib = await window.supabaseReady;

    db = supabaseLib.createClient(
      SUPABASE_URL,
      SUPABASE_KEY
    );

    db.auth.onAuthStateChange((event, session) => {
      if (session?.user && !user) {
        user = session.user;
        setTimeout(() => init(), 0);
      }
    });

    const { data, error } = await db.auth.getSession();

    if (error) throw error;

    if (data.session?.user) {
      user = data.session.user;
      await init();
    }

  } catch (e) {
    console.error(e);

    setAuthStatus(
      "Login service failed to load. Check internet and refresh. Details: " +
      e.message
    );
  }
}

startApp();
