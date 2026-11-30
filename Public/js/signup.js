"use strict";

/* =========================================================
   FinDZ — signup.js
   Handles student & enterprise account registration,
   input validation, and redirect to appropriate dashboards.
   ========================================================= */

// Checks if an email is already registered in siteData.accounts
function isEmailAlreadyRegistered(email) {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.accounts)) {
    return false;
  }
  return siteData.accounts.some(function (account) {
    return account.email.toLowerCase() === email.toLowerCase();
  });
}

// Helper function to display inline error message
function showError(element, message) {
  if (element) {
    element.textContent = message;
    element.style.display = "block";
  }
}

// Handles Student Registration form submission
function setupStudentSignup() {
  const form = document.getElementById("student-signup-form");
  const nameInput = document.getElementById("student-name");
  const emailInput = document.getElementById("student-email");
  const passwordInput = document.getElementById("student-password");
  const confirmPasswordInput = document.getElementById("student-confirm-password");
  const errorElement = document.getElementById("student-signup-error");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Rule 1: Password minimum length (at least 6 characters)
    if (password.length < 6) {
      showError(errorElement, "Password must be at least 6 characters long.");
      passwordInput.focus();
      return;
    }

    // Rule 2: Passwords must match
    if (password !== confirmPassword) {
      showError(errorElement, "Passwords do not match. Please re-enter.");
      confirmPasswordInput.focus();
      return;
    }

    // Rule 3: Email must not already exist in siteData.accounts
    if (isEmailAlreadyRegistered(email)) {
      showError(errorElement, "An account with this email already exists.");
      emailInput.focus();
      return;
    }

    // Create new student account and push to siteData.accounts
    const newAccount = {
      id: siteData.accounts.length + 1,
      name: name,
      email: email,
      username: email.split("@")[0],
      password: password,
      role: "student"
    };

    siteData.accounts.push(newAccount);

    // Redirect straight to student dashboard
    window.location.href = "../student/dashboard.html";
  });
}

// Handles Enterprise Registration form submission
function setupEnterpriseSignup() {
  const form = document.getElementById("enterprise-signup-form");
  const companyInput = document.getElementById("enterprise-company-name");
  const emailInput = document.getElementById("enterprise-email");
  const passwordInput = document.getElementById("enterprise-password");
  const confirmPasswordInput = document.getElementById("enterprise-confirm-password");
  const errorElement = document.getElementById("enterprise-signup-error");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const companyName = companyInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Rule 1: Password minimum length (at least 6 characters)
    if (password.length < 6) {
      showError(errorElement, "Password must be at least 6 characters long.");
      passwordInput.focus();
      return;
    }

    // Rule 2: Passwords must match
    if (password !== confirmPassword) {
      showError(errorElement, "Passwords do not match. Please re-enter.");
      confirmPasswordInput.focus();
      return;
    }

    // Rule 3: Email must not already exist in siteData.accounts
    if (isEmailAlreadyRegistered(email)) {
      showError(errorElement, "An enterprise account with this email already exists.");
      emailInput.focus();
      return;
    }

    // Create new company account and push to siteData.accounts
    const newAccount = {
      id: siteData.accounts.length + 1,
      name: companyName,
      email: email,
      username: email.split("@")[0],
      password: password,
      role: "company"
    };

    siteData.accounts.push(newAccount);

    // Redirect straight to company dashboard
    window.location.href = "../company/dashboard.html";
  });
}

// Initialize listeners once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  setupStudentSignup();
  setupEnterpriseSignup();
});
