"use strict";

/* =====================================================
   common.js - SHARED HELPERS & STATE FOR COMPANY PORTAL
   Provides safe localStorage access, consistent shell
   hydration (user card & city), and toast feedback.
   ===================================================== */

const COMPANY_STORAGE_KEYS = {
  profile: "companyProfile",
  leads: "departmentLeads",
  offers: "offers",
  applicants: "companyApplicants",
  messages: "companyMessages",
  notifications: "companyNotifications",
  verification: "companyVerification"
};

/**
 * Safely parse JSON from localStorage without crashing on corrupt data.
 */
function loadFromStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      return fallbackValue;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallbackValue) && !Array.isArray(parsed)) {
      return fallbackValue;
    }
    if (
      fallbackValue !== null &&
      typeof fallbackValue === "object" &&
      !Array.isArray(fallbackValue) &&
      (parsed === null || typeof parsed !== "object" || Array.isArray(parsed))
    ) {
      return fallbackValue;
    }
    return parsed;
  } catch (error) {
    console.warn("Could not read localStorage key:", key, error);
    return fallbackValue;
  }
}

/**
 * Safely serialize and save a value to localStorage.
 */
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Could not save localStorage key:", key, error);
    return false;
  }
}

/**
 * Compute uppercase initials from a full name.
 */
function getInitials(name) {
  if (!name || typeof name !== "string") {
    return "SH";
  }
  const parts = name.trim().split(/\s+/);
  let initials = "";
  parts.forEach(function (part) {
    if (part.length > 0 && initials.length < 2) {
      initials += part[0];
    }
  });
  return initials.toUpperCase() || "SH";
}

/**
 * Hydrate siteData.companies[0] from saved companyProfile.
 */
function loadCompanyProfile() {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.companies) || !siteData.companies[0]) {
    return null;
  }
  const saved = loadFromStorage(COMPANY_STORAGE_KEYS.profile, null);
  if (saved && typeof saved === "object") {
    Object.assign(siteData.companies[0], saved);
  }
  return siteData.companies[0];
}

/**
 * Hydrate and return the shared offers array.
 */
function loadOffers() {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.offers)) {
    return [];
  }
  const saved = loadFromStorage(COMPANY_STORAGE_KEYS.offers, null);
  if (Array.isArray(saved)) {
    siteData.offers = saved;
  }
  return siteData.offers;
}

/**
 * Hydrate and return the shared applicants array.
 */
function loadApplicants() {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.applicants)) {
    return [];
  }
  const saved = loadFromStorage(COMPANY_STORAGE_KEYS.applicants, null);
  if (Array.isArray(saved)) {
    siteData.applicants = saved;
  }
  return siteData.applicants;
}

/**
 * Update sidebar user card and topbar city consistently on every Company page.
 */
function initCompanyShell() {
  const company = loadCompanyProfile();
  const account = (typeof siteData !== "undefined" && Array.isArray(siteData.accounts))
    ? siteData.accounts[0]
    : null;

  const displayName = (account && account.name) ? account.name : (company ? company.name + " HR" : "Sonatrach HR");
  const initials = getInitials(displayName);

  const userAvatarEl = document.querySelector(".sidebar .user-card .avatar");
  const userNameEl = document.querySelector(".sidebar .user-card .user-name");
  if (userAvatarEl) {
    userAvatarEl.textContent = initials;
  }
  if (userNameEl) {
    userNameEl.textContent = displayName;
  }

  const cityEl = document.querySelector(".topbar-right .city");
  if (cityEl && company && company.city) {
    cityEl.textContent = company.city;
  }
}

/**
 * Display a non-blocking toast notification.
 */
function showToast(message, type) {
  const variant = type || "success";
  const existing = document.getElementById("findz-company-toast");
  if (existing) {
    existing.remove();
  }

  const toastEl = document.createElement("div");
  toastEl.id = "findz-company-toast";
  toastEl.setAttribute("role", "status");
  toastEl.textContent = message;

  const colors = {
    success: "#059669",
    error: "#E11D48",
    info: "#3B3F94"
  };

  Object.assign(toastEl.style, {
    position: "fixed",
    bottom: "28px",
    right: "28px",
    maxWidth: "360px",
    background: colors[variant] || colors.info,
    color: "#FFFFFF",
    padding: "14px 22px",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.22)",
    fontFamily: "inherit",
    fontSize: "13.5px",
    fontWeight: "700",
    lineHeight: "1.4",
    boxShadow: "0 12px 32px rgba(10, 15, 29, 0.45)",
    zIndex: "9999",
    opacity: "0",
    transition: "opacity 0.25s ease"
  });

  document.body.appendChild(toastEl);
  requestAnimationFrame(function () {
    toastEl.style.opacity = "1";
  });

  setTimeout(function () {
    toastEl.style.opacity = "0";
    setTimeout(function () {
      toastEl.remove();
    }, 260);
  }, 3200);
}

/**
 * Format an ISO date string safely without producing "Invalid Date".
 */
function formatSafeDate(dateStr, fallbackText) {
  if (!dateStr || typeof dateStr !== "string") {
    return fallbackText || "Not set";
  }
  const date = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(date.getTime())) {
    return fallbackText || "Not set";
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initCompanyShell();
});
