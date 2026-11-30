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

    // Check if credentials are incorrect
    if (!matchedAccount) {
      if (errorElement) {
        errorElement.textContent = "Invalid username or password. Please try again.";
        errorElement.style.display = "block";
      }
      passwordInput.value = "";
      passwordInput.focus();
      return;
    }

    // Check which profile tab is active (Student or Enterprise)
    const activeTab = document.querySelector(".tab.is-active");
    const isStudentTab = activeTab ? activeTab.textContent.includes("Student") : true;

    // Reject if trying to log in under Student tab with a non-student account
    if (isStudentTab && matchedAccount.role !== "student") {
      if (errorElement) {
        errorElement.textContent = "Access denied: This account is not a student account.";
        errorElement.style.display = "block";
      }
      passwordInput.value = "";
      passwordInput.focus();
      return;
    }

    // Reject if trying to log in under Enterprise tab with a non-enterprise account
    if (!isStudentTab && matchedAccount.role !== "company") {
      if (errorElement) {
        errorElement.textContent = "Access denied: This account is not an enterprise account.";
        errorElement.style.display = "block";
      }
      passwordInput.value = "";
      passwordInput.focus();
      return;
    }

    // Clear any previous error and redirect to the dashboard
    if (errorElement) {
      errorElement.textContent = "";
      errorElement.style.display = "none";
    }

    if (matchedAccount.role === "student") {
      window.location.href = "../student/dashboard.html";
    } else {
      window.location.href = "../company/dashboard.html";
    }
  });
}

// Initialize all features once DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  setupProfileTabs();
  setupPasswordToggle();
  setupLoginForm();
});
