"use strict";

// Handles tab switching between Student and Enterprise profiles
function setupProfileTabs() {
  const tabs = document.querySelectorAll(".tab");
  const emailLabel = document.getElementById("email-label");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("is-active");
      });
      tab.classList.add("is-active");

      if (emailLabel && tab.dataset.label) {
        emailLabel.textContent = tab.dataset.label;
      }
    });
  });
}

// Toggles password visibility between dots and readable text
function setupPasswordToggle() {
  const passwordInput = document.getElementById("login-password");
  const toggleButton = document.getElementById("pw-toggle");

  if (!passwordInput || !toggleButton) return;

  toggleButton.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleButton.textContent = isHidden ? "Hide" : "Show";
  });
}

// Validates user credentials and handles login submission
function setupLoginForm() {
  const form = document.getElementById("login-form");
  const usernameInput = document.getElementById("login-username");
  const passwordInput = document.getElementById("login-password");
  const errorElement = document.getElementById("login-error");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Call the authentication helper from auth.js
    const matchedAccount = findAccount(username, password);

    if (matchedAccount) {
      // Clear any previous error and navigate to home page
      if (errorElement) {
        errorElement.textContent = "";
        errorElement.style.display = "none";
      }
      window.location.href = "home.html";
    } else {
      // Display error message without using browser alert()
      if (errorElement) {
        errorElement.textContent = "Invalid username or password. Please try again.";
        errorElement.style.display = "block";
      }
      passwordInput.value = "";
      passwordInput.focus();
    }
  });
}

// Initialize all features once DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  setupProfileTabs();
  setupPasswordToggle();
  setupLoginForm();
});
