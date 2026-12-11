
"use strict";

// KAAMNAMA AI AUTHENTICATION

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

  if (
    !window.supabase ||
    !window.supabase.createClient
  ) {
    throw new Error("Supabase library load nahi hui.");
  }

  db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  return db;
}

// AUTH STATUS
function setAuthStatus(message, isError = false) {
  const element =
    document.getElementById("authStatus") ||
    document.getElementById("authMessage") ||
    document.getElementById("authError");

  if (!element) {
    console.log(message);
    return;
  }

  element.textContent = message;

  element.style.color = isError
    ? "#ff6b81"
    : "";
}

// SWITCH LOGIN / SIGNUP
function toggleAuth() {
  if (authLoading) return;

  authMode =
    authMode === "login"
      ? "signup"
      : "login";

  const title = $("authTitle");
  const button = $("authBtn");
  const switchText = $("authSwitch");

  if (title) {
    title.textContent =
      authMode === "login"
        ? "Welcome Back"
        : "Create Account";
  }

  if (button) {
    button.textContent =
      authMode === "login"
        ? "Login"
        : "Create Account";
  }

  if (switchText) {
    switchText.textContent =
      authMode === "login"
        ? "Don't have an account? Sign Up"
        : "Already have an account? Login";
  }

  setAuthStatus("");
}

// GET AUTH INPUTS
function getAuthInput(ids) {
  for (const id of ids) {
    const element = $(id);

    if (element) {
      return element.value.trim();
    }
  }

  return "";
}

// SET LOADING STATE
function setAuthLoading(loading) {
  authLoading = loading;

  const button = $("authBtn");

  if (!button) return;

  button.disabled = loading;

  button.textContent = loading
    ? "Please wait..."
    : authMode === "login"
      ? "Login"
      : "Create Account";
}

// LOGIN / SIGNUP
async function authenticate() {
  if (authLoading) return;

  setAuthLoading(true);

  try {
    setAuthStatus("Connecting to server...");

    const client = await ensureSupabase();

    const email = getAuthInput([
      "authEmail",
      "email",
      "loginEmail"
    ]);

    const password = getAuthInput([
      "authPassword",
      "password",
      "loginPassword"
    ]);

    if (!email || !password) {
      throw new Error(
        "Email aur password enter karo."
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Valid email address enter karo.");
    }

    if (password.length < 6) {
      throw new Error(
        "Password kam az kam 6 characters ka hona chahiye."
      );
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

    if (result.error) {
      throw result.error;
    }

    user = result.data.user || null;

    if (authMode === "signup" && !result.data.session) {
      setAuthStatus(
        "Account created! Email confirmation check karo."
      );
      return;
    }

    if (!user) {
      throw new Error("User account nahi mila.");
    }

    setAuthStatus("Login successful!");

    if (typeof startApp === "function") {
      await startApp();
    } else if (typeof init === "function") {
      await init();
    } else {
      throw new Error("App initialization function nahi mili.");
    }

  } catch (error) {
    console.error("Authentication error:", error);

    setAuthStatus(
      error.message || "Authentication failed.",
      true
    );

  } finally {
    setAuthLoading(false);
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

// RESTORE EXISTING SESSION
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
