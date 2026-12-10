
"use strict";

// KAAMNAMA AI CONFIGURATION

const SUPABASE_URL = "https://duzmojhlraxwbxpmtbaz.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZUAuJlGOZS8WWsidTaLzqA_jPldhp1";

// SUPABASE CLIENT
let db = null;

// USER & BUSINESS
let user = null;
let business = null;
let businessId = null;

// APP SETTINGS
let currency = "PKR";
let typeNow = "";
let editId = null;

// APP DATA
let D = {
  customers: [],
  products: [],
  sales: [],
  purchases: [],
  suppliers: [],
  payments: [],
  expenses: []
};

// HELPER FUNCTIONS
function $(id) {
  return document.getElementById(id);
}

function n(value) {
  return Number(value) || 0;
}

function v(id) {
  return $(id)?.value?.trim() || "";
}

function num(id) {
  return n(v(id));
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "PKR",
    maximumFractionDigits: 2
  }).format(n(value));
}

function date(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
}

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
