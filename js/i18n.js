
"use strict";

// ==================================================
// KAAMNAMA AI — INTERNATIONAL LANGUAGE ENGINE V3
// English | Urdu | Arabic | RTL READY
// ==================================================

const LANGUAGES = {
  en: { name: "English", direction: "ltr" },
  ur: { name: "اردو", direction: "rtl" },
  ar: { name: "العربية", direction: "rtl" }
};

// ==================================================
// TRANSLATION DATABASE
// ==================================================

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
    languageRegion: "Language & Region",
    applicationLanguage: "Application Language",
    currentLanguage: "Current language",
    languageDescription: "Choose the language of your workspace.",
    languageDisplay: "Language Display",
    rtlDescription: "Urdu and Arabic use right-to-left layout.",
    ltrDescription: "English uses left-to-right layout.",

    save: "Save",
    saveChanges: "Save Changes",
    cancel: "Cancel",
    search: "Search",
    addNew: "Add New",
    addCustomer: "Add Customer",
    addProduct: "Add Product",
    addSale: "Add Sale",
    addPurchase: "Add Purchase",
    addSupplier: "Add Supplier",
    addPayment: "Add Payment",
    addExpense: "Add Expense",
    edit: "Edit",
    delete: "Delete",
    update: "Update",
    close: "Close",
    confirm: "Confirm",
    refresh: "Refresh",
    viewAll: "View All",
    loading: "Loading...",
    noRecords: "No records yet",
    actions: "Actions",
    details: "Details",
    name: "Name",
    email: "Email",
    phone: "Phone",
    address: "Address",
    date: "Date",
    amount: "Amount",
    total: "Total",
    paid: "Paid",
    due: "Due",
    status: "Status",
    description: "Description",
    notes: "Notes",
    quantity: "Quantity",
    price: "Price",
    purchasePrice: "Purchase Price",
    sellingPrice: "Selling Price",
    stock: "Stock",
    minimumStock: "Minimum Stock",
    invoice: "Invoice",
    customer: "Customer",
    supplier: "Supplier",
    product: "Product",
    category: "Category",

    businessName: "Business Name",
    businessType: "Business Type",
    currency: "Currency",
    createWorkspace: "Create Workspace",
    signOut: "Sign Out",
    welcome: "Welcome back",
    systemReady: "System Ready",
    businessAccount: "Business Account",

    totalSales: "Total Sales",
    totalExpenses: "Total Expenses",
    totalPayments: "Total Payments",
    totalCustomers: "Total Customers",
    totalProducts: "Total Products",
    totalSuppliers: "Total Suppliers",
    stockValue: "Stock Value",
    customerUdhaar: "Customer Udhaar",
    supplierPayables: "Supplier Payables",
    lowStockAlerts: "Low Stock Alerts",
    netResult: "Net Result",
    businessPerformance: "Business Performance",
    recentSales: "Recent Sales",
    lowStockProducts: "Low Stock Products",
    systemOverview: "System Overview",

    analyticsDescription: "Understand your business performance.",
    customersDescription: "Manage customer accounts and outstanding balances.",
    productsDescription: "Manage products, prices and inventory.",
    salesDescription: "Track sales and customer invoices.",
    purchasesDescription: "Track purchases and purchase records.",
    suppliersDescription: "Manage suppliers and outstanding payables.",
    paymentsDescription: "Track received and paid transactions.",
    expensesDescription: "Monitor business expenses.",
    brainDescription: "Business insights and performance analysis.",
    voiceDescription: "Use voice commands to work with your business.",
    settingsDescription: "Manage your application preferences.",

    success: "Success",
    error: "Error",
    required: "This field is required.",
    saved: "Changes saved successfully.",
    deleted: "Record deleted successfully.",
    updated: "Record updated successfully.",
    languageUpdated: "Language preference updated."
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
    languageRegion: "زبان اور علاقہ",
    applicationLanguage: "ایپلیکیشن کی زبان",
    currentLanguage: "موجودہ زبان",
    languageDescription: "اپنے ورک اسپیس کی زبان منتخب کریں۔",
    languageDisplay: "زبان کی نمائش",
    rtlDescription: "اردو اور عربی دائیں سے بائیں لکھی جاتی ہیں۔",
    ltrDescription: "انگریزی بائیں سے دائیں لکھی جاتی ہے۔",

    save: "محفوظ کریں",
    saveChanges: "تبدیلیاں محفوظ کریں",
    cancel: "منسوخ کریں",
    search: "تلاش کریں",
    addNew: "نیا شامل کریں",
    addCustomer: "نیا گاہک شامل کریں",
    addProduct: "نئی مصنوعات شامل کریں",
    addSale: "نئی فروخت شامل کریں",
    addPurchase: "نئی خریداری شامل کریں",
    addSupplier: "نیا سپلائر شامل کریں",
    addPayment: "نئی ادائیگی شامل کریں",
    addExpense: "نیا خرچ شامل کریں",
    edit: "ترمیم",
    delete: "حذف کریں",
    update: "اپ ڈیٹ کریں",
    close: "بند کریں",
    confirm: "تصدیق کریں",
    refresh: "ریفریش کریں",
    viewAll: "سب دیکھیں",
    loading: "لوڈ ہو رہا ہے...",
    noRecords: "ابھی کوئی ریکارڈ موجود نہیں",
    actions: "اعمال",
    details: "تفصیلات",
    name: "نام",
    email: "ای میل",
    phone: "فون",
    address: "پتہ",
    date: "تاریخ",
    amount: "رقم",
    total: "کل",
    paid: "ادا شدہ",
    due: "بقایا",
    status: "حالت",
    description: "تفصیل",
    notes: "نوٹس",
    quantity: "مقدار",
    price: "قیمت",
    purchasePrice: "خریداری کی قیمت",
    sellingPrice: "فروخت کی قیمت",
    stock: "اسٹاک",
    minimumStock: "کم از کم اسٹاک",
    invoice: "رسید",
    customer: "گاہک",
    supplier: "سپلائر",
    product: "مصنوعات",
    category: "قسم",

    businessName: "کاروبار کا نام",
    businessType: "کاروبار کی قسم",
    currency: "کرنسی",
    createWorkspace: "ورک اسپیس بنائیں",
    signOut: "لاگ آؤٹ",
    welcome: "خوش آمدید",
    systemReady: "سسٹم تیار ہے",
    businessAccount: "کاروباری اکاؤنٹ",

    totalSales: "کل فروخت",
    totalExpenses: "کل اخراجات",
    totalPayments: "کل ادائیگیاں",
    totalCustomers: "کل گاہک",
    totalProducts: "کل مصنوعات",
    totalSuppliers: "کل سپلائرز",
    stockValue: "اسٹاک کی مالیت",
    customerUdhaar: "گاہکوں کا ادھار",
    supplierPayables: "سپلائرز کی ادائیگیاں",
    lowStockAlerts: "کم اسٹاک کی وارننگ",
    netResult: "خالص نتیجہ",
    businessPerformance: "کاروباری کارکردگی",
    recentSales: "حالیہ فروخت",
    lowStockProducts: "کم اسٹاک والی مصنوعات",
    systemOverview: "سسٹم کا جائزہ",

    analyticsDescription: "اپنے کاروبار کی کارکردگی سمجھیں۔",
    customersDescription: "گاہکوں کے اکاؤنٹس اور بقایا رقم کا انتظام کریں۔",
    productsDescription: "مصنوعات، قیمتوں اور اسٹاک کا انتظام کریں۔",
    salesDescription: "فروخت اور گاہکوں کی رسیدوں کا ریکارڈ رکھیں۔",
    purchasesDescription: "خریداری اور اس کے ریکارڈ کا انتظام کریں۔",
    suppliersDescription: "سپلائرز اور بقایا ادائیگیوں کا انتظام کریں۔",
    paymentsDescription: "موصول اور ادا شدہ رقوم کا ریکارڈ رکھیں۔",
    expensesDescription: "کاروباری اخراجات کی نگرانی کریں۔",
    brainDescription: "کاروباری معلومات اور کارکردگی کا تجزیہ۔",
    voiceDescription: "آواز کے ذریعے اپنے کاروبار کو چلائیں۔",
    settingsDescription: "ایپلیکیشن کی ترجیحات کا انتظام کریں۔",

    success: "کامیابی",
    error: "خرابی",
    required: "یہ خانہ پُر کرنا ضروری ہے۔",
    saved: "تبدیلیاں کامیابی سے محفوظ ہو گئیں۔",
    deleted: "ریکارڈ کامیابی سے حذف ہو گیا۔",
    updated: "ریکارڈ کامیابی سے اپ ڈیٹ ہو گیا۔",
    languageUpdated: "زبان کی ترجیح اپ ڈیٹ ہو گئی۔"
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
    languageRegion: "اللغة والمنطقة",
    applicationLanguage: "لغة التطبيق",
    currentLanguage: "اللغة الحالية",
    languageDescription: "اختر لغة مساحة العمل الخاصة بك.",
    languageDisplay: "عرض اللغة",
    rtlDescription: "تستخدم العربية والأردية اتجاه الكتابة من اليمين إلى اليسار.",
    ltrDescription: "تستخدم الإنجليزية اتجاه الكتابة من اليسار إلى اليمين.",

    save: "حفظ",
    saveChanges: "حفظ التغييرات",
    cancel: "إلغاء",
    search: "بحث",
    addNew: "إضافة جديد",
    addCustomer: "إضافة عميل",
    addProduct: "إضافة منتج",
    addSale: "إضافة عملية بيع",
    addPurchase: "إضافة عملية شراء",
    addSupplier: "إضافة مورد",
    addPayment: "إضافة دفعة",
    addExpense: "إضافة مصروف",
    edit: "تعديل",
    delete: "حذف",
    update: "تحديث",
    close: "إغلاق",
    confirm: "تأكيد",
    refresh: "تحديث",
    viewAll: "عرض الكل",
    loading: "جارٍ التحميل...",
    noRecords: "لا توجد سجلات حتى الآن",
    actions: "الإجراءات",
    details: "التفاصيل",
    name: "الاسم",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    address: "العنوان",
    date: "التاريخ",
    amount: "المبلغ",
    total: "الإجمالي",
    paid: "المدفوع",
    due: "المستحق",
    status: "الحالة",
    description: "الوصف",
    notes: "ملاحظات",
    quantity: "الكمية",
    price: "السعر",
    purchasePrice: "سعر الشراء",
    sellingPrice: "سعر البيع",
    stock: "المخزون",
    minimumStock: "الحد الأدنى للمخزون",
    invoice: "الفاتورة",
    customer: "العميل",
    supplier: "المورد",
    product: "المنتج",
    category: "الفئة",

    businessName: "اسم النشاط التجاري",
    businessType: "نوع النشاط التجاري",
    currency: "العملة",
    createWorkspace: "إنشاء مساحة العمل",
    signOut: "تسجيل الخروج",
    welcome: "مرحباً بعودتك",
    systemReady: "النظام جاهز",
    businessAccount: "حساب تجاري",

    totalSales: "إجمالي المبيعات",
    totalExpenses: "إجمالي المصروفات",
    totalPayments: "إجمالي المدفوعات",
    totalCustomers: "إجمالي العملاء",
    totalProducts: "إجمالي المنتجات",
    totalSuppliers: "إجمالي الموردين",
    stockValue: "قيمة المخزون",
    customerUdhaar: "ديون العملاء",
    supplierPayables: "مستحقات الموردين",
    lowStockAlerts: "تنبيهات انخفاض المخزون",
    netResult: "صافي النتيجة",
    businessPerformance: "أداء الأعمال",
    recentSales: "المبيعات الأخيرة",
    lowStockProducts: "المنتجات منخفضة المخزون",
    systemOverview: "نظرة عامة على النظام",

    analyticsDescription: "افهم أداء أعمالك.",
    customersDescription: "إدارة حسابات العملاء والأرصدة المستحقة.",
    productsDescription: "إدارة المنتجات والأسعار والمخزون.",
    salesDescription: "متابعة المبيعات وفواتير العملاء.",
    purchasesDescription: "متابعة المشتريات وسجلاتها.",
    suppliersDescription: "إدارة الموردين والمبالغ المستحقة.",
    paymentsDescription: "متابعة المعاملات المالية المدفوعة والمستلمة.",
    expensesDescription: "متابعة مصروفات الأعمال.",
    brainDescription: "رؤى الأعمال وتحليل الأداء.",
    voiceDescription: "استخدم الأوامر الصوتية لإدارة أعمالك.",
    settingsDescription: "إدارة تفضيلات التطبيق.",

    success: "نجاح",
    error: "خطأ",
    required: "هذا الحقل مطلوب.",
    saved: "تم حفظ التغييرات بنجاح.",
    deleted: "تم حذف السجل بنجاح.",
    updated: "تم تحديث السجل بنجاح.",
    languageUpdated: "تم تحديث تفضيل اللغة."
  }
};

// ==================================================
// LANGUAGE STATE
// ==================================================

let currentLanguage = "en";

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem("kaamnama_language");
    return LANGUAGES[saved] ? saved : "en";
  } catch (error) {
    return "en";
  }
}

// ==================================================
// TRANSLATION FUNCTION
// ==================================================

function t(key) {
  const selected = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return selected[key] ??
    TRANSLATIONS.en[key] ??
    key;
}

// ==================================================
// TRANSLATE ELEMENT
// ==================================================

function translateElement(element) {
  if (!element || !element.dataset) return;

  if (element.dataset.i18n) {
    element.textContent = t(element.dataset.i18n);
  }

  if (element.dataset.i18nPlaceholder) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  }

  if (element.dataset.i18nTitle) {
    element.title = t(element.dataset.i18nTitle);
  }

  if (element.dataset.i18nValue) {
    element.value = t(element.dataset.i18nValue);
  }

  if (element.dataset.i18nAriaLabel) {
    element.setAttribute(
      "aria-label",
      t(element.dataset.i18nAriaLabel)
    );
  }
}

// ==================================================
// TRANSLATE ALL MARKED ELEMENTS
// ==================================================

function translateDOM(root = document) {
  if (!root || !root.querySelectorAll) return;

  const selectors = [
    "[data-i18n]",
    "[data-i18n-placeholder]",
    "[data-i18n-title]",
    "[data-i18n-value]",
    "[data-i18n-aria-label]"
  ];

  selectors.forEach(selector => {
    root.querySelectorAll(selector).forEach(translateElement);
  });

  // Also translate root itself when it is a marked element.
  if (root.nodeType === 1) {
    translateElement(root);
  }
}

// ==================================================
// APPLY LANGUAGE — GLOBAL RTL / LTR
// ==================================================

function applyLanguage(language) {
  const selectedLanguage = LANGUAGES[language]
    ? language
    : "en";

  currentLanguage = selectedLanguage;

  const settings = LANGUAGES[selectedLanguage];
  const direction = settings.direction;

  // Set actual HTML language and direction.
  document.documentElement.setAttribute(
    "lang",
    selectedLanguage
  );

  document.documentElement.setAttribute(
    "dir",
    direction
  );

  // Set body direction too.
  if (document.body) {
    document.body.setAttribute("dir", direction);
    document.body.style.direction = direction;
  }

  // Update text alignment direction globally.
  document.documentElement.style.direction = direction;

  // Translate current visible interface.
  translateDOM(document);

  // Save language preference.
  try {
    localStorage.setItem(
      "kaamnama_language",
      selectedLanguage
    );
  } catch (error) {
    console.warn("Language preference could not be saved.");
  }

  // Notify app.js and other modules.
  document.dispatchEvent(
    new CustomEvent("kaamnama:languageChanged", {
      detail: {
        language: selectedLanguage,
        direction: direction
      }
    })
  );

  return selectedLanguage;
}

// ==================================================
// LANGUAGE OPTIONS
// ==================================================

function getLanguageOptions() {
  return Object.entries(LANGUAGES).map(
    ([code, details]) => ({
      code,
      name: details.name,
      direction: details.direction
    })
  );
}

// ==================================================
// INITIALIZE LANGUAGE
// ==================================================

function initLanguage() {
  return applyLanguage(getSavedLanguage());
}

// ==================================================
// OBSERVE DYNAMICALLY CREATED ELEMENTS
// ==================================================

function observeLanguageChanges() {
  if (!document.body || typeof MutationObserver === "undefined") {
    return;
  }

  const observer = new MutationObserver(records => {
    records.forEach(record => {
      record.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          translateDOM(node);
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// ==================================================
// START ENGINE
// ==================================================

initLanguage();
observeLanguageChanges();
