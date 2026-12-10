"use strict";

// KAAMNAMA AI CONFIGURATION

const SUPABASE_URL = "https://duzmojhlraxwbxpmtbaz.supabase.co";

const SUPABASE_KEY = "sb_publishable_ZUAuJlGOZS8WWsidTaLzqA_jPldhp1";

// GLOBAL STATE
let db = null;
let user = null;
let business = null;
let businessId = null;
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