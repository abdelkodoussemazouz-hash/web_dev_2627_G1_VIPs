"use strict";

/**
 * finDZ — Login Page Script (Task 5)
 * ------------------------------------
 * Listens to the login form's submit event.
 * On success  → redirects to student/dashboard.html
 * On failure  → shows an inline error message (no alert())
 *               and clears the password field.
 *
 * Required load order in login.html:
 *   <script src="js/data.js"  defer></script>
 *   <script src="js/auth.js"  defer></script>
 *   <script src="js/login.js" defer></script>
 */

document.addEventListener("DOMContentLoaded", function () {
  const form     = document.getElementById("login-form");
  const errorEl  = document.getElementById("login-error");   // role="alert"
  const passEl   = document.getElementById("login-password");

  if (!form) return; // guard: only run on login.html

  form.addEventListener("submit", function (e) {
    // Task 5, step 1 — stop the default page reload
    e.preventDefault();

    const username = document.getElementById("login-username").value;
    const password = passEl.value;

    // Task 5, step 2 — call findAccount (defined in auth.js)
    const account = findAccount(username, password);

    if (account) {
      // Task 5, step 3 — found: navigate to the right dashboard
      errorEl.textContent = "";
      if (account.role === "student") {
        window.location.href = "student/dashboard.html";
      } else if (account.role === "company") {
        window.location.href = "company/dashboard.html";
      } else {
        window.location.href = "admin/dashboard.html";
      }
    } else {
      // Task 5, step 4 — not found: show inline error, clear password
      errorEl.textContent = "Incorrect username or password. Please try again.";
      passEl.value = "";
      passEl.focus();
    }
  });
});
