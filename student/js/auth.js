"use strict";

/**
 * finDZ — Authentication Helpers
 * --------------------------------
 * findAccount(username, password) searches siteData.accounts and
 * returns the matching account object, or undefined if not found.
 *
 * NOTE: Passwords in a JS file are visible in the browser's
 * View Source. This is a simulation only — real auth is done on
 * the server (PHP + database), which comes later in the course.
 *
 * Test in the browser console:
 *   findAccount("mazouz.abdelkodousse", "Ensia2026!")   → account object
 *   findAccount("mazouz.abdelkodousse", "wrongpass")    → undefined
 */

/**
 * Find an account by username and password.
 * @param {string} username
 * @param {string} password
 * @returns {object|undefined} The matching account, or undefined.
 */
function findAccount(username, password) {
  // Trim the username to remove accidental spaces (as required by Task 5)
  const trimmedUsername = username.trim();

  return siteData.accounts.find(function (account) {
    return account.username === trimmedUsername && account.password === password;
  });
}

/**
 * Check if a username is already taken (for sign-up validation).
 * @param {string} username
 * @returns {boolean}
 */
function usernameExists(username) {
  return siteData.accounts.some(function (account) {
    return account.username === username.trim();
  });
}

/**
 * Check if an email is already registered (for sign-up validation).
 * @param {string} email
 * @returns {boolean}
 */
function emailExists(email) {
  return siteData.accounts.some(function (account) {
    return account.email === email.trim().toLowerCase();
  });
}

/**
 * Add a new account to the accounts array (simulation only — not persisted).
 * Returns the new account with an auto-incremented id.
 * @param {object} accountData  — { name, address, email, username, password, role }
 * @returns {object} The new account
 */
function addAccount(accountData) {
  const newId = siteData.accounts.length + 1;
  const newAccount = Object.assign({ id: newId }, accountData);
  siteData.accounts.push(newAccount);
  return newAccount;
}
