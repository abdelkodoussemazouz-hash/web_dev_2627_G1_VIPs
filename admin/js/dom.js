"use strict";

/**
 * Small DOM helpers shared by the admin page scripts.
 * Load after data.js and before the page script.
 */

/** Create an element, optionally with a class and some text. */
function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

/** Case-insensitive search: does `text` contain `query`? */
function matchesSearch(text, query) {
  return text.toLowerCase().includes(query.trim().toLowerCase());
}

/** Build the link to the admin-only details page. */
function detailsUrl(type, id) {
  return `details.html?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}`;
}

const ADMIN_STATE_KEY = "findz_admin_state";

/** Apply saved session state (bans and approvals) onto siteData. */
function loadAdminState() {
  if (typeof siteData === "undefined") return;
  try {
    const raw = sessionStorage.getItem(ADMIN_STATE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);

    if (saved.users) {
      siteData.users.forEach(function (user) {
        const entry = saved.users[user.id];
        if (!entry) return;
        user.banned = Boolean(entry.banned);
        user.prevStatus = entry.prevStatus || user.status;
        user.prevStatusTone = entry.prevStatusTone || user.statusTone;
        user.status = entry.status;
        user.statusTone = entry.statusTone;
      });
    }

    if (saved.companies) {
      siteData.companies.forEach(function (company) {
        const entry = saved.companies[company.id];
        if (!entry) return;
        company.banned = Boolean(entry.banned);
        company.prevStatus = entry.prevStatus || company.status;
        company.status = entry.status;
      });
    }

    if (saved.offers) {
      siteData.offers.forEach(function (offer) {
        if (saved.offers[offer.id]) {
          offer.status = saved.offers[offer.id];
        }
      });
    }
  } catch (err) {
    /* Ignore storage errors in restricted environments. */
  }
}

/** Save current user, company, and offer moderation state in sessionStorage. */
function saveAdminState() {
  if (typeof siteData === "undefined") return;
  try {
    const state = { users: {}, companies: {}, offers: {} };

    siteData.users.forEach(function (user) {
      state.users[user.id] = {
        banned: Boolean(user.banned),
        status: user.status,
        statusTone: user.statusTone,
        prevStatus: user.prevStatus || user.status,
        prevStatusTone: user.prevStatusTone || user.statusTone
      };
    });

    siteData.companies.forEach(function (company) {
      state.companies[company.id] = {
        banned: Boolean(company.banned),
        status: company.status,
        prevStatus: company.prevStatus || company.status
      };
    });

    siteData.offers.forEach(function (offer) {
      state.offers[offer.id] = offer.status;
    });

    sessionStorage.setItem(ADMIN_STATE_KEY, JSON.stringify(state));
  } catch (err) {
    /* Ignore storage errors in restricted environments. */
  }
}

/** Toggle ban state on a user record (and any matching company by NIF). */
function applyUserBan(user, banned, syncMatch = true) {
  if (!user.prevStatus) {
    user.prevStatus = user.status;
    user.prevStatusTone = user.statusTone;
  }

  user.banned = banned;
  user.status = banned ? "Banned" : user.prevStatus;
  user.statusTone = banned ? "rose" : user.prevStatusTone;

  if (syncMatch && user.nif) {
    const matchingCompany = siteData.companies.find((c) => c.nif === user.nif);
    if (matchingCompany) {
      applyCompanyBan(matchingCompany, banned, false);
    }
  }
}

/** Toggle ban state on a company verification record (and matching user by NIF). */
function applyCompanyBan(company, banned, syncMatch = true) {
  if (!company.prevStatus) {
    company.prevStatus = company.status;
  }

  company.banned = banned;
  company.status = banned ? "banned" : company.prevStatus;

  if (syncMatch && company.nif) {
    const matchingUser = siteData.users.find((u) => u.nif === company.nif);
    if (matchingUser) {
      applyUserBan(matchingUser, banned, false);
    }
  }
}

loadAdminState();
