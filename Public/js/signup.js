"use strict";

/* =========================================================
   FinDZ — signup.js
   Handles student & company account registration,
   input validation, and redirect to appropriate dashboards.
   ========================================================= */

// Official list of all 69 Algerian Wilayas
const algerianWilayas = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi",
  "05 - Batna", "06 - Bejaia", "07 - Biskra", "08 - Bechar",
  "09 - Blida", "10 - Bouira", "11 - Tamanrasset", "12 - Tebessa",
  "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou", "16 - Algiers",
  "17 - Djelfa", "18 - Jijel", "19 - Setif", "20 - Saida",
  "21 - Skikda", "22 - Sidi Bel Abbes", "23 - Annaba", "24 - Guelma",
  "25 - Constantine", "26 - Medea", "27 - Mostaganem", "28 - M'Sila",
  "29 - Mascara", "30 - Ouargla", "31 - Oran", "32 - El Bayadh",
  "33 - Illizi", "34 - Bordj Bou Arreridj", "35 - Boumerdes", "36 - El Tarf",
  "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Ain Defla",
  "45 - Naama", "46 - Ain Temouchent", "47 - Ghardaia", "48 - Relizane",
  "49 - Timimoun", "50 - Bordj Badji Mokhtar", "51 - Ouled Djellal", "52 - Beni Abbes",
  "53 - In Salah", "54 - In Guezzam", "55 - Touggourt", "56 - Djanet",
  "57 - El M'Ghair", "58 - El Meniaa", "59 - Aflou", "60 - Barika",
  "61 - El Kantara", "62 - Bir El Ater", "63 - El Aricha", "64 - Ksar Chellala",
  "65 - Ain Ouessara", "66 - Messaad", "67 - Ksar El Boukhari", "68 - Bou Saada",
  "69 - El Abiodh Sidi Cheikh"
];

// Fills all Wilaya dropdown menus with the 69 Wilayas
function populateWilayaSelects() {
  const selects = document.querySelectorAll(".wilaya-select");

  selects.forEach(function (select) {
    algerianWilayas.forEach(function (wilayaName, index) {
      const option = document.createElement("option");
      option.value = String(index + 1).padStart(2, "0");
      option.textContent = wilayaName;
      select.append(option);
    });
  });
}

// Checks if an email is already used by an existing account
function isEmailAlreadyUsed(email) {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.accounts)) {
    return false;
  }
  return siteData.accounts.some(function (account) {
    return account.email.toLowerCase() === email.toLowerCase();
  });
}

// Checks if a username is already used by an existing account
function isUsernameAlreadyUsed(username) {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.accounts)) {
    return false;
  }
  return siteData.accounts.some(function (account) {
    return account.username.toLowerCase() === username.toLowerCase();
  });
}

// Checks that a phone number contains only digits, optionally starting with +213
function isValidPhoneNumber(phone) {
  const cleaned = phone.replace(/\s+/g, "");
  const digitsOnly = cleaned.startsWith("+213") ? cleaned.slice(4) : cleaned;

  if (!/^[0-9]+$/.test(digitsOnly)) {
    return false;
  }
  return digitsOnly.length >= 8 && digitsOnly.length <= 10;
}

// Helper function to display inline error message
function showError(element, message) {
  if (element) {
    element.textContent = message;
    element.style.display = "block";
  }
}

// Validates and registers a new account, then redirects to the dashboard
function registerUser(options) {
  const name = options.nameInput.value.trim();
  const username = options.usernameInput.value.trim();
  const email = options.emailInput.value.trim();
  const password = options.passwordInput.value;
  const confirmPassword = options.confirmPasswordInput.value;

  // Rule 1: Username minimum length (at least 3 characters)
  if (username.length < 3) {
    showError(options.errorElement, "Username must be at least 3 characters long.");
    options.usernameInput.focus();
    return;
  }

  // Rule 2: Username must not already exist in siteData.accounts
  if (isUsernameAlreadyUsed(username)) {
    showError(options.errorElement, "This username is already taken. Please choose another.");
    options.usernameInput.focus();
    return;
  }

  // Rule 3: Email must not already exist in siteData.accounts
  if (isEmailAlreadyUsed(email)) {
    showError(options.errorElement, "An account with this email already exists.");
    options.emailInput.focus();
    return;
  }

  // Rule 4: Validate phone number if present on the form
  if (options.phoneInput) {
    const phone = options.phoneInput.value.trim();
    if (!isValidPhoneNumber(phone)) {
      showError(options.errorElement, "Phone number must contain only numbers or start with +213.");
      options.phoneInput.focus();
      return;
    }
  }

  // Rule 5: Password minimum length (at least 6 characters)
  if (password.length < 6) {
    showError(options.errorElement, "Password must be at least 6 characters long.");
    options.passwordInput.focus();
    return;
  }

  // Rule 5: Passwords must match
  if (password !== confirmPassword) {
    showError(options.errorElement, "Passwords do not match. Please re-enter.");
    options.confirmPasswordInput.focus();
    return;
  }

  // Create new account and push to siteData.accounts
  const newAccount = {
    id: siteData.accounts.length + 1,
    name: name,
    username: username,
    email: email,
    password: password,
    role: options.role
  };

  siteData.accounts.push(newAccount);
  window.location.href = options.redirectUrl;
}

// Handles Student Registration form submission
function setupStudentSignup() {
  const form = document.getElementById("student-signup-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    registerUser({
      nameInput: document.getElementById("student-name"),
      usernameInput: document.getElementById("student-username"),
      emailInput: document.getElementById("student-email"),
      passwordInput: document.getElementById("student-password"),
      confirmPasswordInput: document.getElementById("student-confirm-password"),
      errorElement: document.getElementById("student-signup-error"),
      role: "student",
      redirectUrl: "../student/dashboard.html"
    });
  });
}

// Handles Company Registration form submission
function setupEnterpriseSignup() {
  const form = document.getElementById("enterprise-signup-form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    registerUser({
      nameInput: document.getElementById("enterprise-company-name"),
      usernameInput: document.getElementById("enterprise-username"),
      emailInput: document.getElementById("enterprise-email"),
      phoneInput: document.getElementById("enterprise-phone"),
      passwordInput: document.getElementById("enterprise-password"),
      confirmPasswordInput: document.getElementById("enterprise-confirm-password"),
      errorElement: document.getElementById("enterprise-signup-error"),
      role: "company",
      redirectUrl: "../company/dashboard.html"
    });
  });
}

// Initialize listeners and Wilaya options once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  populateWilayaSelects();
  setupStudentSignup();
  setupEnterpriseSignup();
});
