
"use strict";

// ===================================
// KAAMNAMA AI — CONFIGURATION
// ===================================

const SUPABASE_URL =
  "https://duzmojhlraxwbxpmtbaz.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_ZUAuJlGOZS8WWsidTaLzqA_jPldhp1H";

// ===================================
// SUPABASE CLIENT
// ===================================

let db = null;

// ===================================
// USER & BUSINESS
// ===================================

let user = null;
let business = null;
let businessId = null;

// ===================================
// APP SETTINGS
// ===================================

let currency = "PKR";
let typeNow = "";
let editId = null;

// ===================================
// APP DATA
// ===================================

let D = {
  customers: [],
  products: [],
  sales: [],
  purchases: [],
  suppliers: [],
  payments: [],
  expenses: []
};

// ===================================
// DOM HELPER
// ===================================

function $(id) {
  return document.getElementById(id);
}

// ===================================
// NUMBER HELPERS
// ===================================

function n(value) {
  return Number(value) || 0;
}

function v(id) {
  return $(id)?.value?.trim() || "";
}

function num(id) {
  return n(v(id));
}

// ===================================
// HTML SECURITY
// ===================================

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// ===================================
// CURRENCY FORMAT
// ===================================

function money(value) {
  const amount = n(value);

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency || "PKR",
      maximumFractionDigits: 2
    }).format(amount);
  } catch (error) {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

// ===================================
// DATE FORMAT
// ===================================

function date(value) {
  if (!value) return "-";

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return "-";
  }

  return parsed.toLocaleDateString();
}

// ===================================
// NOTIFICATION
// ===================================

function msg(message) {
  const toast = $("toast");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
