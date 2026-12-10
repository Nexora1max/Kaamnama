
"use strict";

// Authentication state
let authMode = "login";

// Switch between Login and Signup
function toggleAuth() {
  authMode = authMode === "login" ? "signup" : "login";

  $("authHeading").textContent =
    authMode === "login" ? "Welcome Back" : "Create Account";

  $("authBtn").textContent =
    authMode === "login" ? "Sign In" : "Sign Up";

  $("authToggle").textContent =
    authMode === "login" ? "Create Account" : "Back to Sign In";

  $("password").value = "";
  $("password").autocomplete =
    authMode === "login" ? "current-password" : "new-password";

  setAuthStatus("");
}

// Login and Signup
async function authenticate() {
  if (!db) {
    setAuthStatus("Connecting to secure login service...");
    return;
  }

  const email = $("email").value.trim();
  const password = $("password").value;

  if (!email || !password) {
    return setAuthStatus("Enter email and password.");
  }

  if (password.length < 6) {
    return setAuthStatus(
      "Password must be at least 6 characters."
    );
  }

  $("authBtn").disabled = true;
  $("authBtn").textContent =
    authMode === "login" ? "Signing In..." : "Creating Account...";

  setAuthStatus("Please wait...");

  try {
    const result = authMode === "login"
      ? await db.auth.signInWithPassword({ email, password })
      : await db.auth.signUp({ email, password });

    if (result.error) throw result.error;

    if (authMode === "signup" && !result.data.session) {
      setAuthStatus(
        "Account request successful. Check your email for confirmation, then sign in."
      );
      return;
    }

    user = result.data.user;
    await init();

  } catch (error) {
    setAuthStatus(error.message || "Authentication failed.");

  } finally {
    $("authBtn").disabled = false;
    $("authBtn").textContent =
      authMode === "login" ? "Sign In" : "Sign Up";
  }
}

// Logout
async function signOut() {
  if (db) await db.auth.signOut();
  location.reload();
}
