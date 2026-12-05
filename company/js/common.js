"use strict";

/* =====================================================
   common.js - Simple Shared Helpers for Company Portal
   Inspired by admin/js/dom.js for readability.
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

/** Create a DOM element with optional CSS class and text. */
function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (text !== undefined) {
    el.textContent = text;
  }
  return el;
}

/** Case-insensitive search helper. */
function matchesSearch(text, query) {
  return String(text || "").toLowerCase().includes(query.trim().toLowerCase());
}

/** Safely read JSON from localStorage. */
function readStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      return fallbackValue;
    }
    return JSON.parse(raw);
  } catch (error) {
    return fallbackValue;
  }
}

/** Safely save JSON to localStorage. */
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

/** Compute up to 2 uppercase initials from a name. */
function getInitials(name) {
  if (!name) {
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

/** Format ISO YYYY-MM-DD safely without producing "Invalid Date". */
function formatSafeDate(dateStr, fallbackText) {
  if (!dateStr) {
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

/** Hydrate company profile from localStorage. */
function loadCompanyProfile() {
  if (typeof siteData === "undefined" || !siteData.companies[0]) {
    return null;
  }
  const saved = readStorage(COMPANY_STORAGE_KEYS.profile, null);
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    Object.assign(siteData.companies[0], saved);
  }
  return siteData.companies[0];
}

/** Hydrate shared offers list from localStorage. */
function loadOffers() {
  if (typeof siteData === "undefined") {
    return [];
  }
  const saved = readStorage(COMPANY_STORAGE_KEYS.offers, null);
  if (Array.isArray(saved)) {
    siteData.offers = saved;
  }
  return siteData.offers;
}

/** Hydrate shared applicants list from localStorage. */
function loadApplicants() {
  if (typeof siteData === "undefined") {
    return [];
  }
  const saved = readStorage(COMPANY_STORAGE_KEYS.applicants, null);
  if (Array.isArray(saved)) {
    siteData.applicants = saved;
  }
  return siteData.applicants;
}

/** Add a notification entry to localStorage. */
function addCompanyNotification(type, title, message, actionLabel, actionHref, highlight) {
  if (typeof siteData === "undefined") {
    return;
  }
  const saved = readStorage(COMPANY_STORAGE_KEYS.notifications, null);
  const list = Array.isArray(saved) ? saved : siteData.notifications.slice();

  list.unshift({
    id: Date.now(),
    type: type || "offer",
    icon: type === "convention" ? "✓" : "⚡",
    iconBg: highlight ? "bg-green" : "bg-blue",
    highlight: Boolean(highlight),
    title: title,
    message: message,
    time: "Just now",
    timeClass: highlight ? "text-green" : "text-blue",
    actionLabel: actionLabel || "View ↗",
    actionHref: actionHref || "dashboard.html",
    read: false
  });

  writeStorage(COMPANY_STORAGE_KEYS.notifications, list);
}

/** Display an inline status message inside a page banner element. */
function showStatus(bannerSelector, message, type) {
  const banner = document.querySelector(bannerSelector);
  if (!banner) {
    return;
  }
  banner.textContent = message;
  banner.className = "status-banner visible is-" + (type || "info");
}

/** Keep sidebar user card and topbar city in sync on every Company page. */
function initCompanyShell() {
  const company = loadCompanyProfile();
  const account = (typeof siteData !== "undefined" && siteData.accounts)
    ? siteData.accounts[0]
    : null;

  const userName = account ? account.name : "Sonatrach HR";
  const avatarEl = document.querySelector(".sidebar .user-card .avatar");
  const nameEl = document.querySelector(".sidebar .user-card .user-name");
  if (avatarEl) {
    avatarEl.textContent = getInitials(userName);
  }
  if (nameEl) {
    nameEl.textContent = userName;
  }

  const cityEl = document.querySelector(".topbar-right .city");
  if (cityEl && company && company.city) {
    cityEl.textContent = company.city;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initCompanyShell();
});
