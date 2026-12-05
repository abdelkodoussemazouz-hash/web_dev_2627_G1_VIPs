"use strict";

/**
 * Admin login page (Lab 6, Task 5)
 * ----------------------------------
 * Stops the normal form submission, checks the two fields with
 * findAccount(), and either opens the dashboard or shows an error.
 */

const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = loginForm.elements.username.value.trim();
  const password = loginForm.elements.password.value;
  const account = findAccount(username, password);

  if (!account) {
    loginError.textContent = "Wrong username or password. Please try again.";
    loginForm.elements.password.value = "";
    loginForm.elements.password.focus();
    return;
  }

  loginError.textContent = "";
  window.location.href = "dashboard.html";
});
