"use strict";

/**
 * Searches siteData.accounts for an account matching the provided credentials.
 * @param {string} username - The username to search.
 * @param {string} password - The password to verify.
 * @returns {object|undefined} The matching account object, or undefined if no match.
 */
function findAccount(username, password) {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.accounts)) {
    console.error("siteData.accounts is not defined or is not an array.");
    return undefined;
  }

  for (const account of siteData.accounts) {
    // Check if credentials match either by username or by email
    const isUserMatch = account.username === username || account.email === username;
    if (isUserMatch && account.password === password) {
      return account;
    }
  }

  return undefined;
}

// Console testing for Lab 6 Week 7:
console.log("=== Lab 6 Week 7: Testing findAccount() ===");
console.log("Test 1 (Valid - ahmed123):", findAccount("ahmed123", "password123"));
console.log("Test 2 (Valid - sara123):", findAccount("sara123", "password456"));
console.log("Test 3 (Wrong Password):", findAccount("ahmed123", "wrongpass"));
console.log("Test 4 (Non-existent User):", findAccount("nonexistent", "secret"));
