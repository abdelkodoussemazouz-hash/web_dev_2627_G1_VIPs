"use strict";

/**
 * finDZ — Student Portal Script
 * ==============================
 * Lab 6, Tasks 3–6 — Student section
 *
 * Load order in every student page:
 *   <script src="js/data.js"    defer></script>
 *   <script src="js/student.js" defer></script>
 */

/* ============================================================
   TINY HELPERS
   ============================================================ */

/** querySelector shorthand */
function qs(selector, root) {
  return (root || document).querySelector(selector);
}

/** querySelectorAll → real Array */
function qsAll(selector, root) {
  return Array.from((root || document).querySelectorAll(selector));
}

/** Compute days remaining from a YYYY-MM-DD deadline string */
function getDaysLeft(deadlineStr) {
  if (!deadlineStr) return null;
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var target = new Date(deadlineStr + "T00:00:00");
  if (isNaN(target.getTime())) return null;
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

/** Check if an internship offer is expired */
function isOfferExpired(offer) {
  if (!offer || !offer.deadline) return false;
  var days = getDaysLeft(offer.deadline);
  return days !== null && days < 0;
}

/** Show a brief toast at the bottom-right of the screen */
function toast(message, type) {
  type = type || "success";
  var old = document.getElementById("findz-toast");
  if (old) old.remove();

  var el = document.createElement("div");
  el.id = "findz-toast";
  el.textContent = message;
  var colours = { success: "#059669", error: "#E11D48", info: "#2563EB" };
  Object.assign(el.style, {
    position: "fixed", bottom: "28px", right: "28px",
    background: colours[type] || colours.info, color: "#fff",
    padding: "14px 24px", borderRadius: "12px",
    fontSize: "14px", fontWeight: "600",
    boxShadow: "0 8px 32px rgba(0,0,0,.35)",
    zIndex: "9999", opacity: "0", transition: "opacity .3s ease"
  });
  document.body.appendChild(el);
  requestAnimationFrame(function () { el.style.opacity = "1"; });
  setTimeout(function () {
    el.style.opacity = "0";
    setTimeout(function () { el.remove(); }, 300);
  }, 3000);
}

/* ============================================================
   STATE PERSISTENCE (localStorage)
   Keeps saved internships, applications, notifications,
   and profile edits in sync across all student pages.
   ============================================================ */
var STORAGE_KEY = "findz_student_state_v7";

function saveState() {
  try {
    var state = {
      savedIds: siteData.internships.filter(function (i) { return i.saved; }).map(function (i) { return i.id; }),
      appliedIds: siteData.internships.filter(function (i) { return i.applied; }).map(function (i) { return i.id; }),
      applications: siteData.applications,
      notifications: siteData.notifications,
      profile: {
        name:        siteData.profile.name,
        headline:    siteData.profile.headline,
        summary:     siteData.profile.summary,
        institution: siteData.profile.institution,
        email:       siteData.profile.email,
        phone:       siteData.profile.phone
      }
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* Ignore storage errors in private browsing */
  }
}

function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    var state = JSON.parse(raw);

    if (Array.isArray(state.savedIds)) {
      siteData.internships.forEach(function (offer) {
        offer.saved = state.savedIds.includes(offer.id);
      });
    }
    if (Array.isArray(state.appliedIds)) {
      siteData.internships.forEach(function (offer) {
        offer.applied = state.appliedIds.includes(offer.id);
      });
    }
    if (Array.isArray(state.applications)) {
      siteData.applications = state.applications;
    }
    if (Array.isArray(state.notifications)) {
      siteData.notifications = state.notifications;
    }
    if (state.profile) {
      Object.assign(siteData.profile, state.profile);
    }
  } catch (err) {
    /* Ignore corrupted storage */
  }
}

/* Sync sidebar user badge on every page with siteData.profile */
function syncSidebarUser() {
  var p = siteData.profile;
  if (!p) return;
  qsAll(".user-name").forEach(function (el) { el.textContent = p.name; });
  qsAll(".user-avatar").forEach(function (el) { el.textContent = p.avatar; });
}

/* Mobile sidebar toggle button */
function initMobileMenu() {
  var btn = qs(".mobile-menu-btn");
  var sidebar = qs(".sidebar");
  if (!btn || !sidebar) return;

  btn.addEventListener("click", function () {
    sidebar.classList.toggle("open");
  });

  document.addEventListener("click", function (e) {
    if (sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        !btn.contains(e.target)) {
      sidebar.classList.remove("open");
    }
  });
}

/* ============================================================
   TASK 3 — FILL PAGES FROM DATA
   ============================================================ */

/* ---- 3a. Fill profile.html --------------------------------- */
function fillProfile() {
  var p = siteData.profile;
  if (!p) return;

  var setTxt = function (sel, val) {
    qsAll(sel).forEach(function (el) { el.textContent = val; });
  };

  setTxt(".profile-name",       p.name);
  setTxt(".profile-degree",     p.degree);
  setTxt(".profile-university", p.university);
  setTxt("#profile-email",      p.email);
  setTxt("#profile-location",   p.location);

  var avatar = qs(".profile-avatar");
  if (avatar) {
    avatar.textContent = p.avatar;
    avatar.style.backgroundColor = p.avatarColor;
  }

  var skillCount = qs("#skill-count");
  if (skillCount) skillCount.textContent = p.skills.length;

  var idBadge = qs(".profile-id-badge");
  if (idBadge) {
    idBadge.textContent = p.studentId + " · Verified ✓";
    idBadge.classList.toggle("verified", !!p.studentId);
  }
}

/* ---- 3b. Fill internships.html — computed values ----------- */
function fillInternshipsStatic(list) {
  var items = list || siteData.internships;
  var countEl = qs("#internship-count");
  if (countEl) countEl.textContent = items.length;

  var avgEl = qs("#avg-stipend");
  if (avgEl) {
    if (items.length === 0) {
      avgEl.textContent = "0 DZD/month avg";
    } else {
      var total = items.reduce(function (sum, i) { return sum + i.stipend; }, 0);
      var avg   = Math.round(total / items.length);
      avgEl.textContent = avg.toLocaleString() + " DZD/month avg";
    }
  }
}

/* ---- 3c. Fill saved.html — count label & urgent class ------ */
function fillSaved() {
  var saved = siteData.internships.filter(function (i) { return i.saved; });
  var el    = qs("#saved-count");
  if (el) el.textContent = saved.length;

  qsAll(".saved-row").forEach(function (row, idx) {
    if (!saved[idx]) return;
    var days = getDaysLeft(saved[idx].deadline);
    if (days !== null && days <= 5) {
      row.classList.add("urgent");
    }
  });
}

/* ---- 3d. Fill notifications.html — counts ------------------ */
function fillNotifications() {
  var all    = siteData.notifications;
  var unread = all.filter(function (n) { return !n.read; }).length;

  var setTxt = function (id, val) {
    var el = qs(id);
    if (el) el.textContent = val;
  };

  setTxt("#notif-count",             all.length);
  setTxt("#notif-count-unread",      unread);
  setTxt("#notif-count-application", all.filter(function (n) { return n.type === "application"; }).length);
  setTxt("#notif-count-offer",       all.filter(function (n) { return n.type === "offer";       }).length);

  var label = qs("#notif-unread-label");
  if (label) {
    label.textContent = unread > 0 ? unread + " unread" : "All caught up ✓";
  }

  var markAllBtn = qs("#mark-all-read");
  if (markAllBtn) {
    if (unread === 0) {
      markAllBtn.textContent = "All Read ✓";
      markAllBtn.disabled = true;
    } else {
      markAllBtn.textContent = "Mark All as Read ✓";
      markAllBtn.disabled = false;
    }
  }
}

/* ---- 3e. Fill dashboard.html — KPI stats, tracker & saved -- */
function fillDashboard() {
  var apps       = siteData.applications;
  var submitted  = apps.filter(function (a) { return a.status === "submitted"; }).length;
  var offers     = apps.filter(function (a) { return a.status === "offer"; }).length;
  var confirmed  = apps.filter(function (a) { return a.status === "confirmed"; }).length;

  var setTxt = function (sel, val) {
    qsAll(sel).forEach(function (el) { el.textContent = val; });
  };

  setTxt(".profile-name",       siteData.profile.name);
  setTxt("#dash-offers-total",  siteData.internships.filter(function (i) { return !isOfferExpired(i); }).length);
  setTxt("#dash-applications",  apps.length);
  setTxt("#dash-in-progress",   submitted);
  setTxt("#dash-offers",        offers);
  setTxt("#dash-signed",        confirmed);
  setTxt("#dash-pipeline-label", submitted + " Submitted · " + confirmed + " Confirmed");

  /* Render top 3 active applications in Active Applications Tracker */
  var appsList = qs("#dash-apps-list");
  if (appsList) {
    appsList.innerHTML = "";
    var activeApps = apps.filter(function (a) {
      return a.status !== "rejected" && a.status !== "withdrawn" && a.status !== "expired";
    });
    var priorityOrder = { confirmed: 0, offer: 1, submitted: 2 };
    var sorted = activeApps.slice().sort(function (a, b) {
      return (priorityOrder[a.status] || 9) - (priorityOrder[b.status] || 9);
    }).slice(0, 3);

    sorted.forEach(function (app) {
      var offerObj = siteData.internships.find(function (i) { return i.id === app.internshipId; });
      var borderColors = {
        confirmed: "#059669",
        offer: "#F59E0B",
        submitted: "#4B51B5"
      };
      var badgeMap = {
        confirmed: { cls: "badge-green", dot: "green", text: "Confirmed ✓" },
        offer:     { cls: "badge-amber", dot: "amber", text: "Offer Ready" },
        submitted: { cls: "badge-blue",  dot: "blue",  text: app.substatus || "Submitted" }
      };
      var b = badgeMap[app.status] || badgeMap.submitted;

      var row = document.createElement("div");
      row.className = "inner-card flex items-center justify-between";
      row.style.cssText = "border-left: 4px solid " + (borderColors[app.status] || "#4B51B5") + "; padding: 16px 20px; gap: 12px; flex-wrap: wrap;";

      var left = document.createElement("div");
      left.className = "flex items-center gap-14";

      var av = document.createElement("div");
      av.className = "company-avatar";
      av.style.cssText = "background:" + (app.color || (offerObj ? offerObj.color : "#2563EB")) + "; width:42px; height:42px; font-size:14px;";
      av.textContent = app.avatar || (offerObj ? offerObj.avatar : app.company.slice(0, 2).toUpperCase());

      var textWrap = document.createElement("div");
      var comp = document.createElement("div");
      comp.style.cssText = "font-size:15px; font-weight:800; color:#fff;";
      comp.textContent = app.company;
      var tit = document.createElement("div");
      tit.style.cssText = "font-size:13px; font-weight:700; color:#F5B69E;";
      tit.textContent = app.offer;
      var meta = document.createElement("div");
      meta.className = "text-muted";
      meta.style.cssText = "font-size:12px; margin-top:2px;";
      meta.textContent = app.location + " · " + app.stipend.toLocaleString() + " DZD/month";
      textWrap.append(comp, tit, meta);
      left.append(av, textWrap);

      var right = document.createElement("div");
      right.className = "flex flex-col items-end gap-8";
      var badge = document.createElement("span");
      badge.className = "badge " + b.cls;
      var dot = document.createElement("span");
      dot.className = "badge-dot " + b.dot;
      badge.append(dot, document.createTextNode(b.text));

      var link = document.createElement("a");
      link.href = app.status === "offer" ? "applications.html" : "internship-details.html?id=" + app.internshipId;
      link.style.cssText = "font-size:12px; color:#F5B69E; font-weight:700;";
      link.textContent = app.status === "offer" ? "Review ↗" : "Details ↗";
      right.append(badge, link);

      row.append(left, right);
      appsList.appendChild(row);
    });
  }

  /* Render Saved Opportunities quick-access box */
  var savedItems = siteData.internships.filter(function (i) { return i.saved; });
  setTxt("#dash-saved-count", savedItems.length);

  var savedList = qs("#dash-saved-list");
  if (savedList) {
    savedList.innerHTML = "";
    if (savedItems.length === 0) {
      var empty = document.createElement("p");
      empty.className = "text-muted";
      empty.style.fontSize = "13px";
      empty.textContent = "No saved internships yet. Browse offers to bookmark them!";
      savedList.appendChild(empty);
    } else {
      savedItems.slice(0, 3).forEach(function (offer) {
        var card = document.createElement("div");
        card.className = "flex items-center justify-between inner-card";
        card.style.cssText = "padding: 12px 16px; gap: 10px;";

        var info = document.createElement("div");
        var name = document.createElement("div");
        name.style.cssText = "font-size:13.5px; font-weight:800; color:#fff;";
        name.textContent = offer.company;
        var sub = document.createElement("div");
        sub.className = "text-muted";
        sub.style.fontSize = "11.5px";
        sub.textContent = offer.wilaya + " · " + offer.stipend.toLocaleString() + " DZD";
        info.append(name, sub);

        var btn = document.createElement("a");
        btn.href = "internship-details.html?id=" + offer.id;
        btn.className = "btn-primary";
        btn.style.cssText = "padding: 7px 14px; font-size: 12px;";
        btn.textContent = offer.applied ? "View ↗" : (isOfferExpired(offer) ? "Closed" : "Apply ↗");

        card.append(info, btn);
        savedList.appendChild(card);
      });
    }
  }
}

/* ============================================================
   TASK 4 — BUILD LISTS WITH createElement + render()
   ============================================================ */

/* ---- 4a. internships.html — render internship cards -------- */
var currentInternships = [];

function createInternshipCard(offer) {
  var expired = isOfferExpired(offer);
  var article = document.createElement("article");
  article.className = "internship-card";
  article.dataset.id = offer.id;
  if (offer.applied) article.classList.add("applied");

  var header = document.createElement("div");
  header.className = "internship-card-header";

  var avatarEl = document.createElement("div");
  avatarEl.className = "company-avatar";
  avatarEl.textContent = offer.avatar;
  avatarEl.style.background = offer.color;

  var titles = document.createElement("div");
  titles.className = "internship-card-titles";

  var companyEl = document.createElement("div");
  companyEl.className = "company-name";
  companyEl.textContent = offer.company;

  var titleEl = document.createElement("div");
  titleEl.className = "offer-title";
  titleEl.textContent = offer.title;

  titles.append(companyEl, titleEl);
  header.append(avatarEl, titles);

  if (offer.applied) {
    var appliedPill = document.createElement("span");
    appliedPill.className = "applied-pill";
    appliedPill.textContent = "Applied ✓";
    header.appendChild(appliedPill);
  } else if (expired) {
    var expPill = document.createElement("span");
    expPill.className = "badge badge-amber";
    expPill.textContent = "Closed";
    header.appendChild(expPill);
  }

  var meta = document.createElement("p");
  meta.className = "card-meta";
  meta.textContent =
    "📍 " + offer.location + "  ·  ⏱️ " + offer.duration +
    " Months  ·  🎓 " + offer.level;

  var stipend = document.createElement("p");
  stipend.className = "card-stipend";
  stipend.textContent =
    "Monthly Stipend: " + offer.stipend.toLocaleString() + " DZD  ·  " + offer.convention;

  var tagsDiv = document.createElement("div");
  tagsDiv.className = "card-tags";

  offer.skills.forEach(function (skill, idx) {
    var badge = document.createElement("span");
    badge.className = "badge " + (offer.badgeClasses[idx] || "badge-indigo");
    var dot = document.createElement("span");
    dot.className = "badge-dot " + (offer.dotClasses[idx] || "indigo");
    badge.append(dot, document.createTextNode(skill));
    tagsDiv.appendChild(badge);
  });

  var actionDiv = document.createElement("div");
  actionDiv.className = "card-action flex gap-8";

  var detailsBtn = document.createElement("a");
  detailsBtn.href = "internship-details.html?id=" + offer.id;
  detailsBtn.className = "btn-primary";
  detailsBtn.style.cssText = "padding:9px 20px;font-size:13px;";
  detailsBtn.textContent = "Details ↗";

  var saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = offer.saved ? "btn-ghost btn-saved" : "btn-ghost";
  saveBtn.style.cssText = "padding:9px 16px;font-size:13px;";
  saveBtn.textContent = offer.saved ? "♥ Saved" : "♡ Save";

  saveBtn.addEventListener("click", function () {
    offer.saved = !offer.saved;
    saveState();
    saveBtn.textContent = offer.saved ? "♥ Saved" : "♡ Save";
    saveBtn.classList.toggle("btn-saved", offer.saved);
    toast(offer.saved
      ? offer.company + " saved!"
      : offer.company + " removed from saved.", offer.saved ? "success" : "info");
  });

  actionDiv.append(detailsBtn, saveBtn);
  tagsDiv.appendChild(actionDiv);

  article.append(header, meta, stipend, tagsDiv);
  return article;
}

function renderInternships() {
  var container = qs("#internship-list");
  if (!container) return;
  container.innerHTML = "";

  fillInternshipsStatic(currentInternships);

  if (currentInternships.length === 0) {
    var msg = document.createElement("div");
    msg.className = "empty-state";
    msg.style.gridColumn = "1 / -1";
    msg.textContent = "No internships match your search. Try different filters or click Reset.";
    container.appendChild(msg);
    return;
  }

  currentInternships.forEach(function (offer) {
    container.appendChild(createInternshipCard(offer));
  });
}

/* ---- 4b. notifications.html — render notification rows ----- */
function createNotifRow(notif) {
  var row = document.createElement("div");
  row.className = "saved-row";
  row.dataset.id   = notif.id;
  row.dataset.type = notif.type;
  row.style.cursor = "pointer";
  if (notif.urgent) row.classList.add("urgent");
  if (notif.read)   row.classList.add("read-notif");

  var avatarEl = document.createElement("div");
  avatarEl.className = "company-avatar";
  avatarEl.style.cssText =
    "background:" + notif.color + ";width:44px;height:44px;font-size:18px;flex-shrink:0;";
  avatarEl.textContent = notif.icon;

  var info = document.createElement("div");
  info.className = "saved-info";

  var title = document.createElement("div");
  title.className = "saved-company";
  title.style.fontSize = "16.5px";
  title.textContent = notif.title;

  var body = document.createElement("div");
  body.className = "saved-offer text-muted";
  body.style.cssText = "font-weight:500;font-size:13.5px;";
  body.textContent = notif.body;

  var timeEl = document.createElement("div");
  timeEl.className = "saved-deadline";
  timeEl.style.cssText = "color:" + notif.color + ";font-weight:700;margin-top:4px;";
  timeEl.textContent = notif.time + (notif.ref ? "  ·  " + notif.ref : "");

  info.append(title, body, timeEl);

  row.addEventListener("click", function (e) {
    if (e.target.closest("button")) return;
    if (!notif.read) {
      notif.read = true;
      saveState();
      fillNotifications();
      renderNotifications();
    }
  });

  var dismissBtn = document.createElement("button");
  dismissBtn.type = "button";
  dismissBtn.textContent = "×";
  dismissBtn.title = "Dismiss";
  dismissBtn.setAttribute("aria-label", "Dismiss notification");
  Object.assign(dismissBtn.style, {
    background: "none", border: "none", color: "#9CA3AF",
    fontSize: "20px", cursor: "pointer", padding: "0 6px",
    lineHeight: "1", alignSelf: "flex-start", flexShrink: "0"
  });
  dismissBtn.addEventListener("mouseover", function () { dismissBtn.style.color = "#E11D48"; });
  dismissBtn.addEventListener("mouseout",  function () { dismissBtn.style.color = "#9CA3AF"; });
  dismissBtn.addEventListener("click", function () {
    siteData.notifications = siteData.notifications.filter(function (n) { return n.id !== notif.id; });
    saveState();
    fillNotifications();
    renderNotifications();
    toast("Notification dismissed.", "info");
  });

  row.append(avatarEl, info, dismissBtn);
  return row;
}

var currentNotifFilter = "all";

function renderNotifications() {
  var container = qs("#notif-list");
  if (!container) return;
  container.innerHTML = "";

  var list = siteData.notifications.filter(function (n) {
    if (currentNotifFilter === "all")    return true;
    if (currentNotifFilter === "unread") return !n.read;
    return n.type === currentNotifFilter;
  });

  if (list.length === 0) {
    var empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No notifications in this category.";
    container.appendChild(empty);
    return;
  }

  list.forEach(function (n) { container.appendChild(createNotifRow(n)); });
}

/* ---- 4c. saved.html — render saved internship rows --------- */
function createSavedRow(offer) {
  var row = document.createElement("div");
  row.className = "saved-row";
  row.dataset.id = offer.id;

  var days = getDaysLeft(offer.deadline);
  var expired = isOfferExpired(offer);
  if (days !== null && days <= 5) row.classList.add("urgent");

  var avatarEl = document.createElement("div");
  avatarEl.className = "company-avatar";
  avatarEl.style.background = offer.color;
  avatarEl.textContent = offer.avatar;

  var info = document.createElement("div");
  info.className = "saved-info";

  var companyEl = document.createElement("div");
  companyEl.className = "saved-company";
  companyEl.textContent = offer.company + " · " + offer.title;

  var offerEl = document.createElement("div");
  offerEl.className = "saved-offer text-accent";
  offerEl.textContent = "Internship · " + offer.stipend.toLocaleString() + " DZD/month";

  var deadlineEl = document.createElement("div");
  deadlineEl.className = "saved-deadline";
  if (expired) {
    deadlineEl.innerHTML = "📍 " + offer.wilaya + " &nbsp;·&nbsp; <strong style='color:#FBBF24;'>Expired (" + offer.deadline + ")</strong>";
  } else {
    var urgentStyle = (days !== null && days <= 5) ? "style='color:#F5B69E;'" : "";
    deadlineEl.innerHTML =
      "📍 " + offer.wilaya + " &nbsp;·&nbsp; ⏰ Deadline: " +
      "<strong " + urgentStyle + ">" + (days !== null ? days + " Days Left" : offer.deadline) + "</strong>";
  }

  info.append(companyEl, offerEl, deadlineEl);

  var btns = document.createElement("div");
  btns.className = "flex gap-8";

  var applyBtn = document.createElement("a");
  applyBtn.href = "internship-details.html?id=" + offer.id;
  applyBtn.className = "btn-primary";
  applyBtn.style.cssText = "padding:11px 20px;font-size:13px;";
  applyBtn.textContent = offer.applied ? "View Details ↗" : (expired ? "Closed" : "Apply Now ↗");

  var removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn-ghost";
  removeBtn.style.cssText = "padding:11px 16px;font-size:13px;";
  removeBtn.title = "Remove from saved";
  removeBtn.setAttribute("aria-label", "Remove from saved");
  removeBtn.textContent = "✕";

  removeBtn.addEventListener("click", function () {
    offer.saved = false;
    saveState();
    row.style.transition = "opacity .25s ease, transform .25s ease";
    row.style.opacity    = "0";
    row.style.transform  = "translateX(20px)";
    setTimeout(function () {
      renderSaved();
      toast(offer.company + " removed from saved.", "info");
    }, 250);
  });

  btns.append(applyBtn, removeBtn);
  row.append(avatarEl, info, btns);
  return row;
}

function renderSaved() {
  var container = qs("#saved-list");
  if (!container) return;
  container.innerHTML = "";

  var saved = siteData.internships.filter(function (i) { return i.saved; });
  updateSavedCount();

  if (saved.length === 0) {
    var empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML =
      "You haven't saved any internships yet.<br>" +
      "<a href='internships.html' class='btn-primary mt-16'>Browse Internship Offers ↗</a>";
    container.appendChild(empty);
    return;
  }

  saved.forEach(function (offer) { container.appendChild(createSavedRow(offer)); });
}

function updateSavedCount() {
  var count = siteData.internships.filter(function (i) { return i.saved; }).length;
  var el = qs("#saved-count");
  if (el) el.textContent = count;
}

/* ============================================================
   4d. applications.html — 4-Column Kanban + Closed + Details Modal
   Columns:
     1. submitted (Received, Under HR Review, Technical Screening, Shortlisted)
     2. offer (Offer Received)
     3. convention_in_progress (Accepted, awaiting convention validation)
     4. confirmed (Offer accepted AND convention validated)
   Closed statuses: rejected, withdrawn, expired
   ============================================================ */
var appFilterStatus = "all";
var appSearchQuery  = "";
var appSortBy       = "newest";

function isClosedStatus(status) {
  return status === "rejected" || status === "withdrawn" || status === "expired";
}

function openApplicationDetailModal(app) {
  if (qs("#app-detail-modal")) qs("#app-detail-modal").remove();

  var overlay = document.createElement("div");
  overlay.id = "app-detail-modal";
  Object.assign(overlay.style, {
    position:"fixed", inset:"0", background:"rgba(10,12,20,.78)",
    backdropFilter:"blur(6px)", display:"flex", alignItems:"center",
    justifyContent:"center", zIndex:"8888", opacity:"0", transition:"opacity .25s ease",
    padding:"16px"
  });

  var modal = document.createElement("div");
  Object.assign(modal.style, {
    background:"rgba(22,27,45,.98)", border:"1.5px solid rgba(255,255,255,.14)",
    borderRadius:"22px", padding:"32px", width:"560px", maxWidth:"100%",
    maxHeight:"88vh", overflowY:"auto", color:"#fff", fontFamily:"inherit",
    boxShadow:"0 24px 64px rgba(0,0,0,.55)"
  });

  var timelineHtml = "";
  if (Array.isArray(app.timeline) && app.timeline.length > 0) {
    timelineHtml = app.timeline.map(function (step) {
      return "<div style='display:flex;gap:12px;align-items:flex-start;margin-bottom:10px;'>" +
        "<span style='width:10px;height:10px;border-radius:50%;background:#F5B69E;margin-top:5px;flex-shrink:0;'></span>" +
        "<div><div style='font-size:13px;font-weight:700;color:#fff;'>" + step.label + "</div>" +
        "<div style='font-size:11.5px;color:#94A3B8;'>" + step.date + "</div></div></div>";
    }).join("");
  }

  var cvHtml = app.cvVersion
    ? "<p style='font-size:13px;color:#CBD5E1;'><strong>Submitted CV:</strong> " + app.cvVersion + " (<a href='cv.html' style='color:#F5B69E;text-decoration:underline;'>View CV Builder</a>)</p>"
    : "";

  var convHtml = "";
  if (app.status === "confirmed") {
    convHtml = "<div style='margin-top:12px;padding:12px 14px;background:rgba(5,150,105,.12);border:1px solid rgba(5,150,105,.4);border-radius:12px;font-size:13px;'>" +
      "<strong style='color:#48A886;'>Convention Status:</strong> #" + (app.conventionRef || "N/A") +
      (app.conventionStatus ? "<br><span style='color:#CBD5E1;'>" + app.conventionStatus + "</span>" : "") + "</div>";
  }

  var offerModalBtns = app.status === "offer"
    ? "<button type='button' id='modal-accept-offer' class='btn-primary' style='padding:10px 18px;font-size:13px;'>Accept Offer ✓</button>" +
      "<button type='button' id='modal-decline-offer' class='btn-ghost' style='padding:10px 18px;font-size:13px;color:#FB7185;'>Decline Offer</button>"
    : "";

  modal.innerHTML =
    "<div style='display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:18px;'>" +
      "<div>" +
        "<div style='font-size:12px;font-weight:800;color:#F5B69E;text-transform:uppercase;letter-spacing:.8px;'>" + app.company + "</div>" +
        "<h2 style='font-size:20px;font-weight:800;margin-top:4px;'>" + app.offer + "</h2>" +
      "</div>" +
      "<button type='button' id='close-app-modal' class='btn-ghost' style='padding:6px 12px;font-size:14px;'>✕</button>" +
    "</div>" +
    "<div style='background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:14px 18px;margin-bottom:18px;font-size:13px;line-height:1.7;'>" +
      "<div><strong>Status:</strong> " + (app.substatus || app.status) + "</div>" +
      "<div><strong>Location:</strong> " + app.location + " · <strong>Compensation:</strong> " + app.stipend.toLocaleString() + " DZD/month</div>" +
      "<div><strong>Submitted on:</strong> " + (app.submittedDate || "—") + (app.deadline ? " · <strong>Deadline:</strong> " + app.deadline : "") + "</div>" +
      cvHtml +
    "</div>" +
    convHtml +
    "<div style='margin-top:18px;margin-bottom:18px;'>" +
      "<div style='font-size:12px;font-weight:800;color:#94A3B8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px;'>Next Steps</div>" +
      "<p style='font-size:13.5px;color:#CBD5E1;line-height:1.6;background:rgba(245,182,158,.08);border:1px solid rgba(245,182,158,.25);border-radius:12px;padding:12px 14px;'>" +
        (app.nextStep || "Monitor your notifications for updates from the host company.") +
      "</p>" +
    "</div>" +
    "<div>" +
      "<div style='font-size:12px;font-weight:800;color:#94A3B8;text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px;'>Chronological Timeline</div>" +
      timelineHtml +
    "</div>" +
    "<div style='display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;'>" +
      offerModalBtns +
      "<a href='internship-details.html?id=" + app.internshipId + "' class='btn-ghost' style='padding:10px 18px;font-size:13px;'>View Internship Offer ↗</a>" +
      "<button type='button' id='close-app-modal-2' class='btn-ghost' style='padding:10px 18px;font-size:13px;'>Close</button>" +
    "</div>";

  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  requestAnimationFrame(function () { overlay.style.opacity = "1"; });

  function closeAppModal() {
    overlay.style.opacity = "0";
    setTimeout(function () { overlay.remove(); }, 250);
  }
  qs("#close-app-modal").addEventListener("click", closeAppModal);
  qs("#close-app-modal-2").addEventListener("click", closeAppModal);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeAppModal(); });

  var modalAccept = qs("#modal-accept-offer");
  if (modalAccept) {
    modalAccept.addEventListener("click", function () {
      var todayStr = new Date().toISOString().slice(0, 10);
      app.status = "confirmed";
      app.substatus = "Offer Accepted";
      app.badgeClass = "badge-green";
      app.dotClass = "green";
      app.conventionRef = "Pending Validation";
      app.conventionStatus = "Awaiting Convention PDF Upload";
      app.nextStep = "You accepted this offer! Your convention PDF will appear for download once uploaded.";
      app.timeline = app.timeline || [];
      app.timeline.push({ date: todayStr, label: "Offer Accepted & Confirmed by Student" });
      saveState();
      closeAppModal();
      renderApplications();
      toast("Offer accepted & confirmed!", "success");
    });
  }

  var modalDecline = qs("#modal-decline-offer");
  if (modalDecline) {
    modalDecline.addEventListener("click", function () {
      if (window.confirm("Decline this offer from " + app.company + "? This cannot be undone.")) {
        var todayStr = new Date().toISOString().slice(0, 10);
        app.status = "withdrawn";
        app.substatus = "Withdrawn (Declined)";
        app.badgeClass = "badge-peach";
        app.dotClass = "peach";
        app.nextStep = "You declined this offer. You can browse other open internships.";
        app.timeline = app.timeline || [];
        app.timeline.push({ date: todayStr, label: "Offer Declined by Student" });
        saveState();
        closeAppModal();
        renderApplications();
        toast("Offer declined and moved to Closed.", "info");
      }
    });
  }
}

function createAppCard(app) {
  var card = document.createElement("div");
  card.className = "app-card";
  card.dataset.id = app.id;
  if (app.status === "confirmed") card.classList.add("accepted");

  /* ZONE 1 (Left): Avatar + Company + Internship Title + Status Badge */
  var main = document.createElement("div");
  main.className = "app-card-main";

  var av = document.createElement("div");
  av.className = "company-avatar";
  av.style.cssText = "background:" + (app.color || "#2563EB") + "; width:46px; height:46px; font-size:14px;";
  av.textContent = app.avatar || app.company.slice(0, 2).toUpperCase();

  var titles = document.createElement("div");
  titles.className = "app-card-titles";

  var companyEl = document.createElement("div");
  companyEl.className = "app-company";
  companyEl.textContent = app.company;

  var offerEl = document.createElement("div");
  offerEl.className = "app-offer text-accent";
  offerEl.textContent = app.offer;

  var badge = document.createElement("span");
  badge.className = "badge " + (app.badgeClass || "badge-blue") + " mt-4";
  badge.style.alignSelf = "flex-start";
  var dot = document.createElement("span");
  dot.className = "badge-dot " + (app.dotClass || "blue");
  badge.append(dot, document.createTextNode(app.substatus || app.status));

  titles.append(companyEl, offerEl, badge);
  main.append(av, titles);

  /* ZONE 2 (Middle): Location, Stipend, Submission Date, Deadline / Convention Info */
  var metaGroup = document.createElement("div");
  metaGroup.className = "app-card-meta-group";

  var metaEl = document.createElement("div");
  metaEl.className = "app-meta";
  metaEl.textContent = "📍 " + app.location + " · " + app.stipend.toLocaleString() + " DZD/month";
  metaGroup.appendChild(metaEl);

  var dateEl = document.createElement("div");
  dateEl.className = "app-date";
  dateEl.textContent = "Submitted: " + (app.submittedDate || "—");
  metaGroup.appendChild(dateEl);

  if (app.deadline && app.status !== "confirmed") {
    var dlEl = document.createElement("div");
    dlEl.className = "app-meta";
    dlEl.style.color = "#F5B69E";
    dlEl.textContent = "Deadline: " + app.deadline;
    metaGroup.appendChild(dlEl);
  }

  if (app.status === "confirmed") {
    var convMeta = document.createElement("div");
    convMeta.className = "app-date text-green-l font-700";
    convMeta.textContent = "Convention #" + (app.conventionRef || "Validated") +
      (app.conventionStatus ? " · " + app.conventionStatus : "");
    metaGroup.appendChild(convMeta);
  }

  /* ZONE 3 (Right): Inline Action Buttons */
  var actions = document.createElement("div");
  actions.className = "app-card-actions";

  if (app.status === "offer") {
    var reviewBtn = document.createElement("button");
    reviewBtn.type = "button";
    reviewBtn.className = "btn-ghost";
    reviewBtn.style.cssText = "padding:9px 16px;font-size:12.5px;";
    reviewBtn.textContent = "Review Offer";
    reviewBtn.addEventListener("click", function () { openApplicationDetailModal(app); });

    var acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.className = "btn-primary";
    acceptBtn.style.cssText = "padding:9px 18px;font-size:12.5px;";
    acceptBtn.textContent = "Accept Offer ✓";
    acceptBtn.addEventListener("click", function () {
      var todayStr = new Date().toISOString().slice(0, 10);
      app.status = "confirmed";
      app.substatus = "Offer Accepted";
      app.badgeClass = "badge-green";
      app.dotClass = "green";
      app.conventionRef = "Pending Validation";
      app.conventionStatus = "Awaiting Convention PDF Upload";
      app.nextStep = "You accepted this offer! Your convention PDF will appear for download once uploaded.";
      app.timeline = app.timeline || [];
      app.timeline.push({ date: todayStr, label: "Offer Accepted & Confirmed by Student" });
      saveState();
      renderApplications();
      toast("Offer accepted & confirmed!", "success");
    });

    var declineBtn = document.createElement("button");
    declineBtn.type = "button";
    declineBtn.className = "btn-ghost";
    declineBtn.style.cssText = "padding:9px 14px;font-size:12.5px;color:#FB7185;";
    declineBtn.textContent = "Decline";
    declineBtn.addEventListener("click", function () {
      if (window.confirm("Decline this offer from " + app.company + "? This cannot be undone.")) {
        var todayStr = new Date().toISOString().slice(0, 10);
        app.status = "withdrawn";
        app.substatus = "Withdrawn (Declined)";
        app.badgeClass = "badge-peach";
        app.dotClass = "peach";
        app.nextStep = "You declined this offer. You can browse other open internships.";
        app.timeline = app.timeline || [];
        app.timeline.push({ date: todayStr, label: "Offer Declined by Student" });
        saveState();
        renderApplications();
        toast("Offer declined and moved to Closed.", "info");
      }
    });

    actions.append(reviewBtn, acceptBtn, declineBtn);

  } else if (app.status === "confirmed") {
    if (app.conventionDoc) {
      var dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "btn-primary";
      dlBtn.style.cssText = "padding:9px 18px;font-size:12.5px;";
      dlBtn.textContent = "Download Convention PDF ↗";
      dlBtn.addEventListener("click", function () {
        toast("Downloading " + app.conventionDoc + "…", "success");
      });
      actions.appendChild(dlBtn);
    }

    var detailsBtn2 = document.createElement("button");
    detailsBtn2.type = "button";
    detailsBtn2.className = "btn-ghost";
    detailsBtn2.style.cssText = "padding:9px 16px;font-size:12.5px;";
    detailsBtn2.textContent = "Details & Timeline";
    detailsBtn2.addEventListener("click", function () { openApplicationDetailModal(app); });
    actions.appendChild(detailsBtn2);

  } else {
    var viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn-ghost";
    viewBtn.style.cssText = "padding:9px 16px;font-size:12.5px;";
    viewBtn.textContent = "Details & Timeline";
    viewBtn.addEventListener("click", function () { openApplicationDetailModal(app); });
    actions.appendChild(viewBtn);
  }

  card.append(main, metaGroup, actions);
  return card;
}

function renderApplications() {
  var cols = {
    submitted: qs("#col-submitted"),
    offer:     qs("#col-offer"),
    confirmed: qs("#col-confirmed"),
    closed:    qs("#col-closed")
  };
  var board = qs("#kanban-board");
  if (!board) return;

  /* 1. Compute global stats from siteData.applications */
  var allApps   = siteData.applications;
  var total     = allApps.length;
  var inProg    = allApps.filter(function (a) { return a.status === "submitted"; }).length;
  var offersCnt = allApps.filter(function (a) { return a.status === "offer"; }).length;
  var confCnt   = allApps.filter(function (a) { return a.status === "confirmed"; }).length;
  var closedCnt = allApps.filter(function (a) { return isClosedStatus(a.status); }).length;

  var setTxt = function (id, val) { var el = qs(id); if (el) el.textContent = val; };
  setTxt("#stat-total",        total);
  setTxt("#stat-progress",     inProg);
  setTxt("#stat-offers",       offersCnt);
  setTxt("#stat-confirmed",    confCnt);
  setTxt("#count-closed-pill", closedCnt);

  /* 2. Filter & Sort */
  var q = appSearchQuery.trim().toLowerCase();
  var filtered = allApps.filter(function (app) {
    var matchSearch = !q || (app.company + " " + app.offer + " " + (app.substatus || "")).toLowerCase().includes(q);
    if (!matchSearch) return false;
    if (appFilterStatus === "all")    return true;
    if (appFilterStatus === "closed") return isClosedStatus(app.status);
    return app.status === appFilterStatus;
  });

  filtered.sort(function (a, b) {
    if (appSortBy === "company") return a.company.localeCompare(b.company);
    var da = a.submittedDate || "";
    var db = b.submittedDate || "";
    if (appSortBy === "oldest") return da.localeCompare(db);
    return db.localeCompare(da);
  });

  /* 3. Populate horizontal stage bands (show all on "all", or only the selected one) */
  var isSingle = appFilterStatus !== "all";

  Object.keys(cols).forEach(function (key) {
    var col = cols[key];
    if (!col) return;
    col.style.display = (!isSingle || key === appFilterStatus) ? "" : "none";
    var area = col.querySelector(".kanban-cards");
    if (area) area.innerHTML = "";
  });

  var colCounts = { submitted: 0, offer: 0, confirmed: 0, closed: 0 };

  filtered.forEach(function (app) {
    var bucket = isClosedStatus(app.status) ? "closed" : app.status;
    var col = cols[bucket];
    if (!col) return;
    var area = col.querySelector(".kanban-cards");
    if (area) {
      area.appendChild(createAppCard(app));
      colCounts[bucket]++;
    }
  });

  Object.keys(cols).forEach(function (key) {
    var col = cols[key];
    if (!col || col.style.display === "none") return;
    var area = col.querySelector(".kanban-cards");
    if (area && area.children.length === 0) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.style.padding = "18px 16px";
      empty.textContent = "No applications in this stage.";
      area.appendChild(empty);
    }
  });

  setTxt("#count-submitted", colCounts.submitted);
  setTxt("#count-offer",     colCounts.offer);
  setTxt("#count-confirmed", colCounts.confirmed);
  setTxt("#count-closed",    colCounts.closed);
}

function initApplicationsControls() {
  var searchInp = qs("#app-search");
  var sortSel   = qs("#app-sort");
  var pills     = qsAll(".app-filter-pill");

  if (searchInp) {
    searchInp.addEventListener("input", function () {
      appSearchQuery = searchInp.value;
      renderApplications();
    });
  }

  if (sortSel) {
    sortSel.addEventListener("change", function () {
      appSortBy = sortSel.value;
      renderApplications();
    });
  }

  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pills.forEach(function (p) { p.classList.remove("btn-primary"); p.classList.add("btn-ghost"); });
      pill.classList.remove("btn-ghost");
      pill.classList.add("btn-primary");
      appFilterStatus = pill.dataset.status || "all";
      renderApplications();
    });
  });
}

/* ============================================================
   TASK 4 — EVENTS on internships.html
   ============================================================ */
function initInternshipFilters() {
  var filterSearch  = qs(".filter-search");
  var filterSelects = qsAll(".filter-select");
  var filterBtn     = qs("#apply-filters-btn");
  var resetBtn      = qs("#reset-filters-btn");
  var headerSearch  = qs(".header-search");

  function applyFilters() {
    var keyword = filterSearch ? filterSearch.value.trim().toLowerCase() : "";
    var wilaya  = filterSelects[0] ? filterSelects[0].value : "";
    var sector  = filterSelects[1] ? filterSelects[1].value : "";
    var level   = filterSelects[2] ? filterSelects[2].value : "";

    currentInternships = siteData.internships.filter(function (offer) {
      var text = (offer.company + " " + offer.title + " " + offer.skills.join(" ") +
                  " " + offer.location + " " + offer.sector + " " + offer.level).toLowerCase();

      var matchKw = keyword === "" || text.includes(keyword);
      var matchW  = wilaya  === "" || offer.wilaya.toLowerCase().includes(wilaya.toLowerCase());
      var matchS  = sector  === "" || offer.sector.toLowerCase().includes(sector.toLowerCase());
      var matchL  = level   === "" || offer.level.toLowerCase().includes(level.toLowerCase());

      return matchKw && matchW && matchS && matchL;
    });

    renderInternships();
  }

  if (filterSearch) {
    filterSearch.addEventListener("input", function () {
      if (headerSearch) headerSearch.value = filterSearch.value;
      applyFilters();
    });
    filterSearch.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        filterSearch.value = "";
        if (headerSearch) headerSearch.value = "";
        applyFilters();
      }
    });
  }

  filterSelects.forEach(function (sel) {
    sel.addEventListener("change", applyFilters);
  });

  if (filterBtn) {
    filterBtn.addEventListener("click", function (e) {
      e.preventDefault();
      applyFilters();
      toast(currentInternships.length + " internship(s) found.", "info");
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (filterSearch) filterSearch.value = "";
      if (headerSearch) headerSearch.value = "";
      filterSelects.forEach(function (sel) { sel.selectedIndex = 0; });
      applyFilters();
      toast("Filters reset.", "info");
    });
  }

  window._applyInternshipFilters = applyFilters;
}

/* ---- Header search (other pages) --------------------------- */
function initHeaderSearch() {
  var searchInput = qs(".header-search");
  if (!searchInput || searchInput.id === "app-search") return;

  searchInput.addEventListener("input", function () {
    var query = searchInput.value.trim().toLowerCase();

    if (qs("#internship-list")) {
      var filterSearch = qs(".filter-search");
      if (filterSearch) filterSearch.value = searchInput.value;
      if (typeof window._applyInternshipFilters === "function") {
        window._applyInternshipFilters();
      }
      return;
    }

    qsAll(".saved-row").forEach(function (el) {
      el.style.display = !query || el.textContent.toLowerCase().includes(query) ? "" : "none";
    });
  });

  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      searchInput.value = "";
      searchInput.dispatchEvent(new Event("input"));
    }
  });
}

/* ---- Notifications filter pills (events) ------------------- */
function initNotifFilters() {
  var pills = qsAll(".notif-filter-pill");
  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pills.forEach(function (p) { p.classList.remove("btn-primary"); p.classList.add("btn-ghost"); });
      pill.classList.remove("btn-ghost");
      pill.classList.add("btn-primary");
      currentNotifFilter = pill.dataset.filter || "all";
      renderNotifications();
    });
  });

  var markAllBtn = qs("#mark-all-read");
  if (markAllBtn) {
    markAllBtn.addEventListener("click", function () {
      siteData.notifications.forEach(function (n) { n.read = true; });
      saveState();
      fillNotifications();
      renderNotifications();
      toast("All notifications marked as read.", "success");
    });
  }
}

/* ============================================================
   INTERNSHIP DETAILS PAGE (internship-details.html)
   ============================================================ */
function initInternshipDetails() {
  var params = new URLSearchParams(window.location.search);
  var idParam = parseInt(params.get("id"), 10);
  var offer = siteData.internships.find(function (i) { return i.id === idParam; }) || siteData.internships[0];
  if (!offer) return;

  var setTxt = function (id, val) {
    var el = qs(id);
    if (el) el.textContent = val;
  };
  var hideIfEmpty = function (boxId, hasValue) {
    var box = qs(boxId);
    if (box) box.style.display = hasValue ? "" : "none";
  };

  setTxt("#detail-header-sub", offer.company + (offer.sector ? " · " + offer.sector : ""));
  setTxt("#detail-header-loc", offer.wilaya || offer.location || "Algeria");
  setTxt("#detail-company",    offer.company);
  setTxt("#detail-department", offer.department || "");
  hideIfEmpty("#detail-department", !!offer.department);

  setTxt("#detail-title",    offer.title);
  setTxt("#detail-location", offer.location ? "📍 Location: " + offer.location : "");
  hideIfEmpty("#detail-location", !!offer.location);

  var stipParts = [];
  if (offer.stipend) stipParts.push("Monthly Compensation: " + offer.stipend.toLocaleString() + " DZD");
  if (offer.convention) stipParts.push(offer.convention);
  setTxt("#detail-stipend", stipParts.join(" · "));
  hideIfEmpty("#detail-stipend", stipParts.length > 0);

  var av = qs("#detail-avatar");
  if (av) {
    av.textContent = offer.avatar;
    av.style.background = offer.color;
  }

  /* About the Mission */
  setTxt("#detail-description", offer.description || "");
  hideIfEmpty("#section-about", !!offer.description);

  /* Responsibilities & Tasks */
  var delivList = qs("#detail-deliverables");
  var hasDeliverables = Array.isArray(offer.deliverables) && offer.deliverables.length > 0;
  hideIfEmpty("#section-responsibilities", hasDeliverables);
  if (delivList && hasDeliverables) {
    delivList.innerHTML = "";
    offer.deliverables.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "cv-bullet";
      li.style.cssText = "font-size:14px; color:#CBD5E1;";
      li.textContent = item;
      delivList.appendChild(li);
    });
  }

  /* What You Will Learn */
  var learnList = qs("#detail-learn");
  var hasLearn = Array.isArray(offer.whatYouWillLearn) && offer.whatYouWillLearn.length > 0;
  hideIfEmpty("#section-learn", hasLearn);
  if (learnList && hasLearn) {
    learnList.innerHTML = "";
    offer.whatYouWillLearn.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "cv-bullet";
      li.style.cssText = "font-size:14px; color:#CBD5E1;";
      li.textContent = item;
      learnList.appendChild(li);
    });
  }

  /* Required Skills */
  var skillsBox = qs("#detail-skills");
  var hasSkills = Array.isArray(offer.skills) && offer.skills.length > 0;
  hideIfEmpty("#section-skills", hasSkills);
  if (skillsBox && hasSkills) {
    skillsBox.innerHTML = "";
    offer.skills.forEach(function (skill, idx) {
      var badge = document.createElement("span");
      badge.className = "badge " + ((offer.badgeClasses && offer.badgeClasses[idx]) || "badge-indigo");
      var dot = document.createElement("span");
      dot.className = "badge-dot " + ((offer.dotClasses && offer.dotClasses[idx]) || "indigo");
      badge.append(dot, document.createTextNode(skill));
      skillsBox.appendChild(badge);
    });
  }

  /* Metadata grid (hide missing fields) */
  setTxt("#detail-level",    offer.level || "");
  hideIfEmpty("#meta-level-box", !!offer.level);

  setTxt("#detail-duration", offer.duration ? offer.duration + " Months" : "");
  hideIfEmpty("#meta-duration-box", !!offer.duration);

  setTxt("#detail-wilaya",   offer.wilaya || "");
  hideIfEmpty("#meta-wilaya-box", !!offer.wilaya);

  var daysLeft = getDaysLeft(offer.deadline);
  var expired  = isOfferExpired(offer);
  hideIfEmpty("#meta-deadline-box", !!offer.deadline);
  var dlEl = qs("#detail-deadline");
  if (dlEl && offer.deadline) {
    if (expired) {
      dlEl.textContent = offer.deadline + " (Expired)";
      dlEl.style.color = "#FBBF24";
    } else if (daysLeft === 0) {
      dlEl.textContent = offer.deadline + " (Closes today)";
      dlEl.style.color = "#F5B69E";
    } else {
      dlEl.textContent = offer.deadline + " (" + daysLeft + " days left)";
      dlEl.style.color = daysLeft <= 5 ? "#F5B69E" : "#FFFFFF";
    }
  }
  var expiredBadge = qs("#detail-expired-badge");
  if (expiredBadge) expiredBadge.style.display = expired ? "inline-flex" : "none";

  /* Compact Internship Benefits */
  var benefitsList = qs("#detail-benefits");
  var benefitsArr = Array.isArray(offer.benefits) && offer.benefits.length > 0
    ? offer.benefits
    : (offer.convention ? [offer.convention] : []);
  hideIfEmpty("#section-benefits", benefitsArr.length > 0);
  if (benefitsList && benefitsArr.length > 0) {
    benefitsList.innerHTML = "";
    benefitsArr.forEach(function (b) {
      var li = document.createElement("li");
      li.className = "legal-text";
      li.textContent = "• " + b;
      benefitsList.appendChild(li);
    });
  }

  /* Meaningful Algorithmic Match (profile skills vs required offer skills) */
  var profileSkills = (siteData.profile && Array.isArray(siteData.profile.skills))
    ? siteData.profile.skills.map(function (s) { return s.name.toLowerCase(); })
    : [];
  if (hasSkills && profileSkills.length > 0) {
    var matchedCount = offer.skills.filter(function (req) {
      var r = req.toLowerCase();
      return profileSkills.some(function (ps) {
        return ps === r || ps.includes(r) || r.includes(ps);
      });
    }).length;
    var pct = Math.round((matchedCount / offer.skills.length) * 100);
    setTxt("#detail-match", pct + "% Skill Match");
    setTxt("#detail-match-sub", matchedCount + " of " + offer.skills.length + " required skills match your ENSIA profile");
    hideIfEmpty("#detail-match-box", true);
  } else {
    hideIfEmpty("#detail-match-box", false);
  }

  /* Mentor card (no fake response time; hide if mentorName not provided) */
  hideIfEmpty("#detail-mentor-card", !!offer.mentorName);
  if (offer.mentorName) {
    setTxt("#detail-mentor-name", offer.mentorName);
    setTxt("#detail-mentor-role", offer.mentorRole || "");
    hideIfEmpty("#detail-mentor-role", !!offer.mentorRole);
    var mav = qs("#detail-mentor-avatar");
    if (mav) mav.textContent = offer.mentorAvatar || offer.mentorName.slice(0, 2).toUpperCase();

    var contactBtn = qs("#detail-contact-mentor");
    if (contactBtn) {
      if (offer.mentorEmail) {
        contactBtn.href = "mailto:" + offer.mentorEmail + "?subject=" + encodeURIComponent("Internship Inquiry: " + offer.title);
        contactBtn.style.display = "";
      } else {
        contactBtn.style.display = "none";
      }
    }
  }

  /* Bookmark button */
  var saveBtn = qs("#detail-save-btn");
  function syncSaveBtn() {
    if (!saveBtn) return;
    saveBtn.textContent = offer.saved ? "♥ Saved in Bookmarks" : "Save Opportunity ♡";
    saveBtn.classList.toggle("btn-saved", offer.saved);
  }
  syncSaveBtn();

  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      offer.saved = !offer.saved;
      saveState();
      syncSaveBtn();
      toast(offer.saved ? offer.company + " saved!" : offer.company + " removed from saved.", offer.saved ? "success" : "info");
    });
  }

  /* Dynamic Application Status Button: Apply Now / Application Submitted / Application Closed */
  var applyBtn = qs("#detail-apply-btn");
  function syncApplyBtn() {
    if (!applyBtn) return;
    if (offer.applied) {
      applyBtn.textContent = "Application Submitted ✓";
      applyBtn.disabled = true;
      applyBtn.style.opacity = "0.75";
      applyBtn.style.cursor = "not-allowed";
    } else if (expired) {
      applyBtn.textContent = "Application Closed";
      applyBtn.disabled = true;
      applyBtn.style.opacity = "0.55";
      applyBtn.style.cursor = "not-allowed";
    } else {
      applyBtn.textContent = "Apply Now ↗";
      applyBtn.disabled = false;
      applyBtn.style.opacity = "1";
      applyBtn.style.cursor = "pointer";
    }
  }
  syncApplyBtn();

  if (applyBtn) {
    applyBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (!offer.applied && !expired) openApplyModal(offer, syncApplyBtn);
    });
  }
}

function openApplyModal(offer, onSuccess) {
  if (qs("#apply-modal")) return;

  var overlay = document.createElement("div");
  overlay.id = "apply-modal";
  Object.assign(overlay.style, {
    position:"fixed", inset:"0", background:"rgba(10,12,20,.75)",
    backdropFilter:"blur(6px)", display:"flex", alignItems:"center",
    justifyContent:"center", zIndex:"8888", opacity:"0", transition:"opacity .3s ease"
  });

  var modal = document.createElement("div");
  Object.assign(modal.style, {
    background:"rgba(22,24,38,.98)", border:"1.5px solid rgba(255,255,255,.12)",
    borderRadius:"20px", padding:"36px 40px", width:"480px", maxWidth:"90vw",
    color:"#fff", fontFamily:"inherit"
  });

  modal.innerHTML =
    "<h2 style='font-size:20px;font-weight:800;margin-bottom:6px;'>Submit Application ↗</h2>" +
    "<p style='font-size:14px;color:#9CA3AF;margin-bottom:24px;'>" + (offer ? offer.company : "Confirm your details before submitting.") + "</p>" +
    "<form id='apply-form' novalidate>" +
      "<div style='margin-bottom:16px;'>" +
        "<label for='cover-letter' style='display:block;font-size:13px;font-weight:600;color:#D1D5DB;margin-bottom:6px;'>Cover Letter (optional)</label>" +
        "<textarea id='cover-letter' name='cover_letter' placeholder='Why are you a great fit?' style='width:100%;min-height:100px;padding:12px 14px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.1);border-radius:10px;color:#fff;font-size:13px;resize:vertical;box-sizing:border-box;font-family:inherit;'></textarea>" +
      "</div>" +
      "<div style='margin-bottom:20px;'>" +
        "<label for='avail-date' style='display:block;font-size:13px;font-weight:600;color:#D1D5DB;margin-bottom:6px;'>Available From <span style='color:#E11D48;'>*</span></label>" +
        "<input type='date' id='avail-date' name='availability' style='width:100%;padding:11px 14px;background:rgba(255,255,255,.05);border:1.5px solid rgba(255,255,255,.1);border-radius:10px;color:#fff;font-size:13px;box-sizing:border-box;'>" +
        "<p id='date-error' style='color:#E11D48;font-size:12px;margin-top:4px;display:none;'>Please choose your availability date.</p>" +
      "</div>" +
      "<div style='display:flex;gap:12px;'>" +
        "<button type='submit' class='btn-primary' style='flex:1;padding:13px;font-size:14px;border-radius:14px;'>Submit Application ✓</button>" +
        "<button type='button' id='modal-cancel' class='btn-ghost' style='flex:1;padding:13px;font-size:14px;border-radius:14px;'>Cancel</button>" +
      "</div>" +
    "</form>";

  overlay.appendChild(modal);
  document.body.appendChild(overlay);
  requestAnimationFrame(function () { overlay.style.opacity = "1"; });

  qs("#apply-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var dateInput = qs("#avail-date");
    var dateError = qs("#date-error");
    if (!dateInput.value) {
      dateError.style.display = "block";
      dateInput.style.borderColor = "#E11D48";
      return;
    }

    if (offer && !offer.applied) {
      offer.applied = true;
      var todayStr = new Date().toISOString().slice(0, 10);
      var maxId = siteData.applications.reduce(function (m, a) { return a.id > m ? a.id : m; }, 0);
      siteData.applications.push({
        id:            maxId + 1,
        internshipId:  offer.id,
        company:       offer.company,
        avatar:        offer.avatar,
        color:         offer.color,
        offer:         offer.title,
        location:      offer.wilaya,
        stipend:       offer.stipend,
        status:        "submitted",
        substatus:     "Received",
        badgeClass:    "badge-blue",
        dotClass:      "blue",
        submittedDate: todayStr,
        deadline:      offer.deadline,
        cvVersion:     "ATS_CV_Mazouz_Abdelkodousse_2026.pdf",
        nextStep:      "Your application was received. HR will review your dossier shortly.",
        timeline:      [{ date: todayStr, label: "Application Submitted (Received)" }]
      });
      saveState();
      if (typeof onSuccess === "function") onSuccess();
    }

    closeModal(overlay);
    toast("Application submitted successfully! 🎉", "success");
  });

  qs("#modal-cancel").addEventListener("click", function () { closeModal(overlay); });
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(overlay); });

  function onEsc(e) {
    if (e.key === "Escape") { closeModal(overlay); document.removeEventListener("keydown", onEsc); }
  }
  document.addEventListener("keydown", onEsc);
}

function closeModal(overlay) {
  overlay.style.opacity = "0";
  setTimeout(function () { overlay.remove(); }, 300);
}

/* ---- Profile: skill badge click ---------------------------- */
function initProfile() {
  qsAll("#profile-skills .badge").forEach(function (badge) {
    badge.style.cursor = "pointer";
    badge.addEventListener("click", function () {
      toast("Skill: " + badge.textContent.trim().replace("✓", "").trim() + " — Validated via ENSIA projects ✓", "info");
    });
    badge.addEventListener("mouseover", function () { badge.style.transform = "scale(1.06)"; badge.style.transition = "transform .15s ease"; });
    badge.addEventListener("mouseout",  function () { badge.style.transform = ""; });
  });
}

/* ---- CV page: tabs + live preview + char counter + print --- */
function initCV() {
  var p = siteData.profile;

  var bindVal = function (id, val) {
    var el = qs(id);
    if (el && val !== undefined) el.value = val;
  };
  if (p) {
    bindVal("#cv-name",        p.name);
    bindVal("#cv-headline",    p.headline);
    bindVal("#cv-summary",     p.summary);
    bindVal("#cv-institution", p.institution);
    bindVal("#cv-email",       p.email);
    bindVal("#cv-phone",       p.phone);
  }

  var tabs   = qsAll(".tab-btn");
  var panels = qsAll(".cv-tab-panel");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      var target = "tab-" + tab.dataset.tab;
      panels.forEach(function (panel) {
        panel.style.display = panel.id === target ? "flex" : "none";
      });
    });
  });

  function syncPreview() {
    var getV = function (id, fallback) {
      var el = qs(id);
      return el && el.value.trim() ? el.value.trim() : fallback;
    };
    var setP = function (id, val) {
      var el = qs(id);
      if (el) el.textContent = val;
    };

    var name  = getV("#cv-name", "MAZOUZ ABDELKODOUSSE");
    var email = getV("#cv-email", "abdelkodousse.mazouz@ensia.edu.dz");
    var phone = getV("#cv-phone", "+213 (0) 550 12 34 56");

    setP("#cv-preview-name",        name.toUpperCase());
    setP("#cv-preview-headline",    getV("#cv-headline", "M2 Artificial Intelligence Candidate") + " · ENSIA");
    setP("#cv-preview-contact",     email + " · " + phone + " · Algiers, Algeria");
    setP("#cv-preview-institution", getV("#cv-institution", "ENSIA"));
    setP("#cv-preview-edu1-title",  getV("#cv-edu1-title", ""));
    setP("#cv-preview-edu1-detail", getV("#cv-edu1-detail", ""));
    setP("#cv-preview-edu2-title",  getV("#cv-edu2-title", ""));
    setP("#cv-preview-edu2-detail", getV("#cv-edu2-detail", ""));
    setP("#cv-preview-proj-title",  getV("#cv-proj-title", ""));
    setP("#cv-preview-proj-b1",     getV("#cv-proj-b1", ""));
    setP("#cv-preview-proj-b2",     getV("#cv-proj-b2", ""));
    setP("#cv-preview-langs",       getV("#cv-skill-langs", ""));
    setP("#cv-preview-fw",          getV("#cv-skill-fw", ""));
    setP("#cv-preview-tools",       getV("#cv-skill-tools", ""));
  }

  qsAll(".cv-tab-panel input, .cv-tab-panel textarea").forEach(function (inp) {
    inp.addEventListener("input", syncPreview);
  });

  qsAll("textarea").forEach(function (ta) {
    var counter = document.createElement("p");
    counter.style.cssText = "font-size:12px;color:#9CA3AF;margin-top:4px;text-align:right;";
    counter.textContent = ta.value.length + " / 400 characters";
    ta.parentNode.insertBefore(counter, ta.nextSibling);
    ta.addEventListener("input", function () {
      var len = ta.value.length;
      counter.textContent = len + " / 400 characters";
      counter.style.color = len > 360 ? "#E11D48" : "#9CA3AF";
    });
  });

  qsAll("input[type=text], input[type=email], input[type=tel]").forEach(function (inp) {
    inp.addEventListener("blur", function () {
      inp.style.borderColor = inp.required && !inp.value.trim() ? "#E11D48" : "";
    });
  });

  var saveBtn = qs("#cv-save-btn");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      var nameInp  = qs("#cv-name");
      var emailInp = qs("#cv-email");
      if ((nameInp && !nameInp.value.trim()) || (emailInp && !emailInp.value.trim())) {
        toast("Please fill in required fields (Name and Email).", "error");
        return;
      }
      if (p) {
        p.name        = nameInp.value.trim();
        p.headline    = qs("#cv-headline").value.trim();
        p.summary     = qs("#cv-summary").value.trim();
        p.institution = qs("#cv-institution").value.trim();
        p.email       = emailInp.value.trim();
        p.phone       = qs("#cv-phone").value.trim();
        saveState();
        syncSidebarUser();
      }
      syncPreview();
      toast("CV & profile saved! 📄", "success");
    });
  }

  var exportBtn = qs("#cv-export-btn");
  if (exportBtn) {
    exportBtn.addEventListener("click", function () {
      window.print();
    });
  }

  syncPreview();
}

/* ============================================================
   DOMContentLoaded — ENTRY POINT
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  loadState();
  currentInternships = siteData.internships.slice();

  syncSidebarUser();
  initMobileMenu();
  initHeaderSearch();

  var page = window.location.pathname.split("/").pop() || "dashboard.html";

  if (page === "dashboard.html") {
    fillDashboard();
  }

  if (page === "internships.html") {
    renderInternships();
    initInternshipFilters();
  }

  if (page === "saved.html") {
    renderSaved();
    fillSaved();
  }

  if (page === "notifications.html") {
    renderNotifications();
    initNotifFilters();
    fillNotifications();
  }

  if (page === "applications.html") {
    initApplicationsControls();
    renderApplications();
  }

  if (page === "profile.html") {
    fillProfile();
    initProfile();
  }

  if (page === "cv.html") {
    initCV();
  }

  if (page === "internship-details.html") {
    initInternshipDetails();
  }
});
