"use strict";

/**
 * Login helper (Lab 6, Task 3)
 * -----------------------------
 * findAccount() returns the first account whose username AND password
 * match, or undefined when there is no match.
 *
 * Test it in the browser console after loading data.js and auth.js:
 *   findAccount("yacine", "Admin2026!")  -> account object
 *   findAccount("yacine", "wrong")       -> undefined
 *
 * This is a simulation: a real site checks credentials on the server.
 */
function findAccount(username, password) {
  return siteData.accounts.find(function (account) {
    return account.username === username && account.password === password;
  });
}
