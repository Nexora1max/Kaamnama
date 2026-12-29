
"use strict";

// KAAMNAMA AI — AUTHENTICATION FIX

let authMode = "login";
let authLoading = false;

// SUPABASE INITIALIZATION
async function ensureSupabase() {
  if (db) return db;

  if (window.supabaseReady) {
    const ready = await window.supabaseReady;

    if (ready && typeof ready.from === "function") {
      db = ready;
      return db;
    }
  }

  if (!window.supabase?.createClient) {
    throw new Error("Supabase library load nahi hui.");
  }

  db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  return db;
}

// AUTH MESSAGE
function setAuthStatus(message, isError = false) {
  const element =
    $("authMessage") ||
    $("authStatus") ||
    $("authError");

  if (!element) {
    console.log(message);
    return;
  }

  element.textContent = message;
  element.style.color = isError ? "#ff6b81" : "";
}

// LOADING STATE
function setAuthLoading(loading) {
  authLoading = loading;

  const button = $("loginBtn") || $("authBtn");

  if (!button) return;

  button.disabled = loading;
  button.textContent = loading
    ? "Please wait..."
    : "Sign In";
}

// AUTH INPUTS
function getAuthInput(ids) {
  for (const id of ids) {
    const element = $(id);

    if (element) {
      return element.value.trim();
    }
  }

  return "";
}

// LOGIN / SIGNUP
async function authenticate(event) {
  if (event) event.preventDefault();

  if (authLoading) return;

  setAuthLoading(true);

  try {
    setAuthStatus("Connecting to server...");

    const client = await ensureSupabase();

    const email = getAuthInput([
      "loginEmail",
      "authEmail",
      "email"
    ]);

    const password = getAuthInput([
      "loginPassword",
      "authPassword",
      "password"
    ]);

    if (!email || !password) {
      throw new Error("Email aur password enter karo.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Valid email address enter karo.");
    }

    if (password.length < 6) {
      throw new Error("Password kam az kam 6 characters ka hona chahiye.");
    }

    let result;

    if (authMode === "signup") {
      result = await client.auth.signUp({
        email,
        password
      });
    } else {
      result = await client.auth.signInWithPassword({
        email,
        password
      });
    }

    if (result.error) throw result.error;

    user = result.data.user || null;

    if (authMode === "signup" && !result.data.session) {
      setAuthStatus(
        "Account created. Email confirmation check karo."
      );
      return;
    }

    if (!user) {
      throw new Error("User account nahi mila.");
    }

    setAuthStatus("Login successful. Workspace loading...");

    await init();

  } catch (error) {
    console.error("Authentication error:", error);
    setAuthStatus(error.message || "Login failed.", true);

  } finally {
    setAuthLoading(false);
  }
}

// SESSION RESTORE
async function restoreSession() {
  try {
    const client = await ensureSupabase();

    const { data, error } =
      await client.auth.getSession();

    if (error) throw error;

    user = data.session?.user || null;

    return user;

  } catch (error) {
    console.error("Session restore error:", error);
    user = null;
    return null;
  }
}

// LOGOUT
async function signOut() {
  try {
    const client = await ensureSupabase();

    const { error } = await client.auth.signOut();

    if (error) throw error;

    user = null;
    business = null;
    businessId = null;

    location.reload();

  } catch (error) {
    console.error("Logout error:", error);
    msg("Logout failed: " + error.message);
  }
}

// CONNECT LOGIN FORM
const loginForm = $("loginForm");

if (loginForm && !loginForm.dataset.authBound) {
  loginForm.addEventListener("submit", authenticate);
  loginForm.dataset.authBound = "true";
}

// CONNECT LOGOUT BUTTON
const logoutButton = $("logoutBtn") || $("signOutBtn");

if (logoutButton && !logoutButton.dataset.authBound) {
  logoutButton.addEventListener("click", signOut);
  logoutButton.dataset.authBound = "true";
}
