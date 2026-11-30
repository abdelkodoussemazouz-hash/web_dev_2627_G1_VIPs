"use strict";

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
console.log("Test 1 (Valid - yacine):", findAccount("yacine", "passwordyacine123"));
console.log("Test 2 (Valid - zizou123):", findAccount("zizou123", "zizou123"));
console.log("Test 3 (Wrong Password):", findAccount("yacine", "wrongpass"));
console.log("Test 4 (Non-existent User):", findAccount("nonexistent", "secret"));