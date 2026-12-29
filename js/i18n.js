
"use strict";

// ========================================
// KAAMNAMA AI — INTERNATIONAL LANGUAGE ENGINE
// ========================================

const LANGUAGES = {
  en: {
    name: "English",
    direction: "ltr"
  },
  ur: {
    name: "اردو",
    direction: "rtl"
  },
  ar: {
    name: "العربية",
    direction: "rtl"
  }
};

const TRANSLATIONS = {
  en: {
    overview: "Overview",
    analytics: "Analytics & Reports",
    customers: "Customers & Udhaar",
    products: "Products & Stock",
    sales: "Sales & Invoices",
    purchases: "Purchases",
    suppliers: "Suppliers",
    payments: "Payments",
    expenses: "Expenses",
    brain: "Business Brain",
    voice: "Voice Munshi",
    settings: "Settings",
    language: "Language",
    save: "Save",
    cancel: "Cancel",
    search: "Search",
    addNew: "Add New",
    edit: "Edit",
    delete: "Delete",
    loading: "Loading...",
    noRecords: "No records yet",
    businessName: "Business Name",
    businessType: "Business Type",
    phone: "Phone",
    address: "Address",
    currency: "Currency",
    createWorkspace: "Create Workspace",
    signOut: "Sign Out",
    totalSales: "Total Sales",
    totalExpenses: "Total Expenses",
    totalPayments: "Total Payments",
    netResult: "Net Result"
  },

  ur: {
    overview: "جائزہ",
    analytics: "تجزیات اور رپورٹس",
    customers: "گاہک اور ادھار",
    products: "مصنوعات اور اسٹاک",
    sales: "فروخت اور رسیدیں",
    purchases: "خریداری",
    suppliers: "سپلائرز",
    payments: "ادائیگیاں",
    expenses: "اخراجات",
    brain: "بزنس برین",
    voice: "وائس منشی",
    settings: "ترتیبات",
    language: "زبان",
    save: "محفوظ کریں",
    cancel: "منسوخ کریں",
    search: "تلاش کریں",
    addNew: "نیا شامل کریں",
    edit: "ترمیم",
    delete: "حذف کریں",
    loading: "لوڈ ہو رہا ہے...",
    noRecords: "ابھی کوئی ریکارڈ موجود نہیں",
    businessName: "کاروبار کا نام",
    businessType: "کاروبار کی قسم",
    phone: "فون",
    address: "پتہ",
    currency: "کرنسی",
    createWorkspace: "ورک اسپیس بنائیں",
    signOut: "لاگ آؤٹ",
    totalSales: "کل فروخت",
    totalExpenses: "کل اخراجات",
    totalPayments: "کل ادائیگیاں",
    netResult: "خالص نتیجہ"
  },

  ar: {
    overview: "نظرة عامة",
    analytics: "التحليلات والتقارير",
    customers: "العملاء والديون",
    products: "المنتجات والمخزون",
    sales: "المبيعات والفواتير",
    purchases: "المشتريات",
    suppliers: "الموردون",
    payments: "المدفوعات",
    expenses: "المصروفات",
    brain: "ذكاء الأعمال",
    voice: "المحاسب الصوتي",
    settings: "الإعدادات",
    language: "اللغة",
    save: "حفظ",
    cancel: "إلغاء",
    search: "بحث",
    addNew: "إضافة جديد",
    edit: "تعديل",
    delete: "حذف",
    loading: "جارٍ التحميل...",
    noRecords: "لا توجد سجلات حتى الآن",
    businessName: "اسم النشاط التجاري",
    businessType: "نوع النشاط التجاري",
    phone: "الهاتف",
    address: "العنوان",
    currency: "العملة",
    createWorkspace: "إنشاء مساحة العمل",
    signOut: "تسجيل الخروج",
    totalSales: "إجمالي المبيعات",
    totalExpenses: "إجمالي المصروفات",
    totalPayments: "إجمالي المدفوعات",
    netResult: "صافي النتيجة"
  }
};

// ========================================
// LANGUAGE STATE
// ========================================

let currentLanguage = "en";

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem("kaamnama_language");

    return LANGUAGES[saved] ? saved : "en";
  } catch {
    return "en";
  }
}

// ========================================
// TRANSLATION FUNCTION
// ========================================

function t(key) {
  const selected = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return selected[key] ??
    TRANSLATIONS.en[key] ??
    key;
}

// ========================================
// APPLY LANGUAGE
// ========================================

function applyLanguage(language) {
  if (!LANGUAGES[language]) {
    language = "en";
  }

  currentLanguage = language;

  const settings = LANGUAGES[language];

  document.documentElement.lang = language;
  document.documentElement.dir = settings.direction;

  document.body.dir = settings.direction;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = t(key);
  });

  document.querySelectorAll("[data-i18n-title]").forEach(element => {
    const key = element.dataset.i18nTitle;
    element.title = t(key);
  });

  document.querySelectorAll("[data-i18n-value]").forEach(element => {
    const key = element.dataset.i18nValue;
    element.value = t(key);
  });

  document.dispatchEvent(
    new CustomEvent("kaamnama:languageChanged", {
      detail: { language, direction: settings.direction }
    })
  );

  try {
    localStorage.setItem("kaamnama_language", language);
  } catch (error) {
    console.warn("Language preference could not be saved.");
  }

  return language;
}

// ========================================
// LANGUAGE OPTIONS
// ========================================

function getLanguageOptions() {
  return Object.entries(LANGUAGES).map(([code, details]) => ({
    code,
    name: details.name,
    direction: details.direction
  }));
}

// ========================================
// INITIAL LANGUAGE
// ========================================

function initLanguage() {
  applyLanguage(getSavedLanguage());
}

initLanguage();
