
"use strict";

// =============================================
// KAAMNAMA AI — CONFIGURATION V10
// INTERNATIONAL CURRENCY + LANGUAGE ENGINE
// =============================================

// SUPABASE
const SUPABASE_URL =
  "https://duzmojhlraxwbxpmtbaz.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_ZUAuJlGOZS8WWsidTaLzqA_jPldhp1";

// =============================================
// SUPABASE CLIENT
// =============================================

let db = null;

// =============================================
// USER & BUSINESS
// =============================================

let user = null;
let business = null;
let businessId = null;

// =============================================
// APP SETTINGS
// =============================================

let currency = "PKR";
let typeNow = "";
let editId = null;

// =============================================
// APP DATA
// =============================================

let D = {
  customers: [],
  products: [],
  sales: [],
  purchases: [],
  suppliers: [],
  payments: [],
  expenses: []
};

// =============================================
// CURRENCY CONFIGURATION
// =============================================

const SUPPORTED_CURRENCIES = {
  PKR: { locale: "en-PK" },
  USD: { locale: "en-US" },
  SAR: { locale: "ar-SA" },
  AED: { locale: "ar-AE" },
  EUR: { locale: "de-DE" },
  GBP: { locale: "en-GB" }
};

function getActiveCurrency() {
  const code = String(currency || "PKR").toUpperCase();

  return SUPPORTED_CURRENCIES[code]
    ? code
    : "PKR";
}

// =============================================
// LANGUAGE LOCALE
// =============================================

function getAppLocale() {
  const language =
    typeof currentLanguage !== "undefined"
      ? currentLanguage
      : "en";

  const locales = {
    en: "en-US",
    ur: "ur-PK",
    ar: "ar-SA"
  };

  return locales[language] || "en-US";
}

// =============================================
// DOM HELPER
// =============================================

function $(id) {
  return document.getElementById(id);
}

// =============================================
// NUMBER HELPERS
// =============================================

function n(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function v(id) {
  return $(id)?.value?.trim() || "";
}

function num(id) {
  return n(v(id));
}

// =============================================
// HTML SECURITY
// =============================================

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// =============================================
// INTERNATIONAL CURRENCY FORMAT
// =============================================

function money(value) {
  const amount = n(value);
  const code = getActiveCurrency();

  const currencyLocale =
    SUPPORTED_CURRENCIES[code].locale;

  try {
    return new Intl.NumberFormat(currencyLocale, {
      style: "currency",
      currency: code,
      currencyDisplay: "symbol",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);

  } catch (error) {
    return `${code} ${amount.toFixed(2)}`;
  }
}

// =============================================
// NUMBER ONLY FORMAT
// =============================================

function formatNumber(value, decimals = 2) {
  const amount = n(value);

  try {
    return new Intl.NumberFormat(getAppLocale(), {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    }).format(amount);

  } catch (error) {
    return amount.toFixed(decimals);
  }
}

// =============================================
// INTERNATIONAL DATE FORMAT
// =============================================

function date(value) {
  if (!value) return "-";

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return "-";
  }

  try {
    return new Intl.DateTimeFormat(getAppLocale(), {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(parsed);

  } catch (error) {
    return parsed.toLocaleDateString();
  }
}

// =============================================
// CURRENCY UPDATE
// =============================================

function setCurrency(code) {
  const selected = String(code || "")
    .trim()
    .toUpperCase();

  if (!SUPPORTED_CURRENCIES[selected]) {
    msg("Unsupported currency");
    return false;
  }

  currency = selected;

  try {
    localStorage.setItem(
      "kaamnama_currency",
      selected
    );
  } catch (error) {
    // Storage may be unavailable.
  }

  document.dispatchEvent(
    new CustomEvent("kaamnama:currencyChanged", {
      detail: { currency: selected }
    })
  );

  return true;
}

// =============================================
// LOAD SAVED CURRENCY
// =============================================

function initCurrency() {
  try {
    const saved =
      localStorage.getItem("kaamnama_currency");

    if (
      saved &&
      SUPPORTED_CURRENCIES[saved.toUpperCase()]
    ) {
      currency = saved.toUpperCase();
    }
  } catch (error) {
    currency = currency || "PKR";
  }
}

// =============================================
// NOTIFICATION
// =============================================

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

// =============================================
// INITIALIZE
// =============================================

initCurrency();
