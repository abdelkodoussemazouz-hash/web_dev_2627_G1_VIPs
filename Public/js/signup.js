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

// Checks if an email or generated username is already registered in siteData.accounts
function isAccountAlreadyRegistered(email) {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.accounts)) {
    return false;
  }
  const username = email.split("@")[0].toLowerCase();
  return siteData.accounts.some(function (account) {
    return account.email.toLowerCase() === email.toLowerCase() ||
      account.username.toLowerCase() === username;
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

    // Rule 3: Email and username must not already exist in siteData.accounts
    if (isAccountAlreadyRegistered(email)) {
      showError(errorElement, "An account with this email or username already exists.");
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

// Handles Company Registration form submission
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

    // Rule 3: Email and username must not already exist in siteData.accounts
    if (isAccountAlreadyRegistered(email)) {
      showError(errorElement, "A company account with this email or username already exists.");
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

// Initialize listeners and Wilaya options once DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  populateWilayaSelects();
  setupStudentSignup();
  setupEnterpriseSignup();
});
