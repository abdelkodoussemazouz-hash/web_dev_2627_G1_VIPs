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
   messages, and profile edits in sync across all student pages.
   ============================================================ */
var STORAGE_KEY = "findz_student_state_v1";

function saveState() {
  try {
    var state = {
      savedIds: siteData.internships.filter(function (i) { return i.saved; }).map(function (i) { return i.id; }),
      appliedIds: siteData.internships.filter(function (i) { return i.applied; }).map(function (i) { return i.id; }),
      applications: siteData.applications,
      notifications: siteData.notifications,
      conversations: siteData.conversations,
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
    if (Array.isArray(state.conversations)) {
      siteData.conversations = state.conversations;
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

  /* Close sidebar when clicking outside on mobile */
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
    if (saved[idx] && saved[idx].daysLeft <= 5) {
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

  setTxt("#notif-count",            all.length);
  setTxt("#notif-count-unread",     unread);
  setTxt("#notif-count-convention", all.filter(function (n) { return n.type === "convention"; }).length);
  setTxt("#notif-count-interview",  all.filter(function (n) { return n.type === "interview";  }).length);
  setTxt("#notif-count-offer",      all.filter(function (n) { return n.type === "offer";      }).length);
  setTxt("#notif-count-academic",   all.filter(function (n) { return n.type === "academic";   }).length);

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

/* ---- 3e. Fill applications.html — column counts ----------- */
function fillApplicationsCounts() {
  var cols = { submitted: 0, interviewing: 0, offer: 0, signed: 0 };
  siteData.applications.forEach(function (a) {
    if (cols[a.status] !== undefined) cols[a.status]++;
  });
  var setCount = function (id, val) {
    var el = qs(id);
    if (el) el.textContent = val;
  };
  setCount("#count-submitted",    cols.submitted);
  setCount("#count-interviewing", cols.interviewing);
  setCount("#count-offer",        cols.offer);
  setCount("#count-signed",       cols.signed);
}

/* ---- 3f. Fill dashboard.html — KPI stats, tracker & saved -- */
function fillDashboard() {
  var apps         = siteData.applications;
  var submitted    = apps.filter(function (a) { return a.status === "submitted";    }).length;
  var interviewing = apps.filter(function (a) { return a.status === "interviewing"; }).length;
  var offers       = apps.filter(function (a) { return a.status === "offer";        }).length;
  var signed       = apps.filter(function (a) { return a.status === "signed";       }).length;

  var setTxt = function (sel, val) {
    qsAll(sel).forEach(function (el) { el.textContent = val; });
  };

  setTxt(".profile-name",       siteData.profile.name);
  setTxt("#dash-offers-total",  siteData.internships.length);
  setTxt("#dash-applications",  apps.length);
  setTxt("#dash-interviews",    interviewing);
  setTxt("#dash-offers",        offers);
  setTxt("#dash-signed",        signed);
  setTxt("#dash-pipeline-label", submitted + " Submitted · " + interviewing + " Interviewing");

  /* Render top 3 recent applications in Active Applications Tracker */
  var appsList = qs("#dash-apps-list");
  if (appsList) {
    appsList.innerHTML = "";
    var priorityOrder = { signed: 0, offer: 1, interviewing: 2, submitted: 3 };
    var sorted = apps.slice().sort(function (a, b) {
      return (priorityOrder[a.status] || 9) - (priorityOrder[b.status] || 9);
    }).slice(0, 3);

    sorted.forEach(function (app) {
      var offerObj = siteData.internships.find(function (i) { return i.id === app.internshipId; });
      var borderColors = { signed: "#059669", interviewing: "#2563EB", offer: "#F59E0B", submitted: "#4B51B5" };
      var badgeMap = {
        signed:       { cls: "badge-green",  dot: "green",  text: "Convention Signed ✓" },
        interviewing: { cls: "badge-indigo", dot: "indigo", text: "Interview " + (app.interviewDate || "") },
        offer:        { cls: "badge-amber",  dot: "amber",  text: "Offer Ready" },
        submitted:    { cls: "badge-blue",   dot: "blue",   text: app.statusLabel || "Submitted" }
      };
      var b = badgeMap[app.status] || badgeMap.submitted;

      var row = document.createElement("div");
      row.className = "inner-card flex items-center justify-between";
      row.style.cssText = "border-left: 4px solid " + (borderColors[app.status] || "#4B51B5") + "; padding: 16px 20px; gap: 12px; flex-wrap: wrap;";

      var left = document.createElement("div");
      left.className = "flex items-center gap-14";

      var av = document.createElement("div");
      av.className = "company-avatar";
      av.style.cssText = "background:" + (offerObj ? offerObj.color : "#2563EB") + "; width:42px; height:42px; font-size:14px;";
      av.textContent = offerObj ? offerObj.avatar : app.company.slice(0, 2).toUpperCase();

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

  /* Render Saved Opportunities quick-access box from siteData.internships */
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
        btn.textContent = offer.applied ? "View ↗" : "Apply ↗";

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
  var article = document.createElement("article");
  article.className = "internship-card";
  article.dataset.id = offer.id;
  if (offer.applied) article.classList.add("applied");

  /* Header: avatar + company + title + applied pill */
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
  }

  /* Meta line */
  var meta = document.createElement("p");
  meta.className = "card-meta";
  meta.textContent =
    "📍 " + offer.location + "  ·  ⏱️ " + offer.duration +
    " Months  ·  🎓 " + offer.level;

  /* Stipend line */
  var stipend = document.createElement("p");
  stipend.className = "card-stipend";
  stipend.textContent =
    "Monthly Stipend: " + offer.stipend.toLocaleString() + " DZD  ·  " + offer.convention;

  /* Tags + actions row */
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

  /* Save / Unsave toggle + persist to localStorage */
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

/** Render all items in currentInternships into #internship-list */
function renderInternships() {
  var container = qs("#internship-list");
  if (!container) return;
  container.innerHTML = "";

  /* Always update counter & average stipend, even when 0 results */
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

  /* Click row to mark single notification as read */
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
  if (offer.daysLeft <= 5) row.classList.add("urgent");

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
  offerEl.textContent = "PFE · " + offer.stipend.toLocaleString() + " DZD/month";

  var deadlineEl = document.createElement("div");
  deadlineEl.className = "saved-deadline";
  var urgentStyle = offer.daysLeft <= 5 ? "style='color:#F5B69E;'" : "";
  deadlineEl.innerHTML =
    "📍 " + offer.wilaya + " &nbsp;·&nbsp; ⏰ Deadline: " +
    "<strong " + urgentStyle + ">" + offer.daysLeft + " Days Left</strong>";

  info.append(companyEl, offerEl, deadlineEl);

  var btns = document.createElement("div");
  btns.className = "flex gap-8";

  var applyBtn = document.createElement("a");
  applyBtn.href = "internship-details.html?id=" + offer.id;
  applyBtn.className = "btn-primary";
  applyBtn.style.cssText = "padding:11px 20px;font-size:13px;";
  applyBtn.textContent = offer.applied ? "View Details ↗" : "Apply Now ↗";

  var removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn-ghost";
  removeBtn.style.cssText = "padding:11px 16px;font-size:13px;";
  removeBtn.title = "Remove from saved";
  removeBtn.setAttribute("aria-label", "Remove from saved");
  removeBtn.textContent = "✕";

  /* Remove from saved list + persist to localStorage */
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

/* ---- 4d. applications.html — render Kanban cards ----------- */
function createAppCard(app) {
  var card = document.createElement("div");
  card.className = "app-card";
  card.dataset.id = app.id;
  if (app.status === "signed") card.classList.add("accepted");

  if (app.status === "signed") {
    var row = document.createElement("div");
    row.className = "flex items-center gap-12 mb-8";

    var check = document.createElement("div");
    check.style.cssText =
      "width:36px;height:36px;border-radius:50%;background:#059669;" +
      "display:flex;align-items:center;justify-content:center;" +
      "font-size:16px;font-weight:900;color:#fff;flex-shrink:0;";
    check.textContent = "✓";

    var nameBlock = document.createElement("div");
    var cn = document.createElement("div"); cn.className = "app-company"; cn.textContent = app.company;
    var on = document.createElement("div"); on.className = "app-offer text-accent"; on.textContent = app.offer;
    nameBlock.append(cn, on);

    row.append(check, nameBlock);
    card.appendChild(row);
  } else {
    var companyEl = document.createElement("div");
    companyEl.className = "app-company";
    companyEl.textContent = app.company;

    var offerEl = document.createElement("div");
    offerEl.className = "app-offer text-accent";
    offerEl.textContent = app.offer;

    card.append(companyEl, offerEl);
  }

  var metaEl = document.createElement("div");
  metaEl.className = "app-meta";
  metaEl.textContent = app.location + " · " + app.stipend.toLocaleString() + " DZD";
  card.appendChild(metaEl);

  if (app.status === "submitted") {
    var dateEl = document.createElement("div");
    dateEl.className = "app-date";
    dateEl.textContent = app.submittedDaysAgo === 0 ? "Submitted today" : "Submitted " + app.submittedDaysAgo + " days ago";
    card.appendChild(dateEl);

    var badge = document.createElement("span");
    badge.className = "badge " + (app.badgeClass || "badge-blue") + " mt-8";
    var dot = document.createElement("span");
    dot.className = "badge-dot " + (app.dotClass || "blue");
    badge.append(dot, document.createTextNode(app.statusLabel || "Under Review"));
    card.appendChild(badge);

    var viewBtn = document.createElement("a");
    viewBtn.href = "internship-details.html?id=" + app.internshipId;
    viewBtn.className = "btn-ghost mt-8 w-full";
    viewBtn.style.cssText = "padding:9px;font-size:12px;text-align:center;display:block;";
    viewBtn.textContent = "View Details";
    card.appendChild(viewBtn);

  } else if (app.status === "interviewing") {
    var interviewEl = document.createElement("div");
    interviewEl.className = "app-interview-time";
    interviewEl.textContent = "📅 " + app.interviewDate;
    card.appendChild(interviewEl);

    var joinBtn = document.createElement("a");
    joinBtn.href = "#";
    joinBtn.className = "btn-primary mt-8 w-full";
    joinBtn.style.cssText = "padding:11px;font-size:13px;border-radius:21px;text-align:center;display:block;";
    joinBtn.textContent = "Join Video Room ↗";
    joinBtn.addEventListener("click", function (e) {
      e.preventDefault();
      toast("Connecting to video interview room…", "info");
    });
    card.appendChild(joinBtn);

  } else if (app.status === "offer") {
    var readyEl = document.createElement("div");
    readyEl.className = "app-date font-700";
    readyEl.style.color = "#48A886";
    readyEl.textContent = "Official Letter Ready";
    card.appendChild(readyEl);

    var expiresEl = document.createElement("div");
    expiresEl.className = "app-date";
    expiresEl.textContent = "Expires in " + app.expiresInDays + " days";
    card.appendChild(expiresEl);

    var reviewBtn = document.createElement("a");
    reviewBtn.href = "#";
    reviewBtn.className = "btn-primary mt-8 w-full";
    reviewBtn.style.cssText = "padding:11px;font-size:13px;border-radius:21px;text-align:center;display:block;";
    reviewBtn.textContent = "Review Offer Letter ↗";
    reviewBtn.addEventListener("click", function (e) {
      e.preventDefault();
      toast("Opening official offer letter…", "info");
    });
    card.appendChild(reviewBtn);

    var declineBtn = document.createElement("button");
    declineBtn.type = "button";
    declineBtn.className = "btn-ghost mt-8 w-full";
    declineBtn.style.cssText = "padding:10px;font-size:12px;";
    declineBtn.textContent = "Decline Politely";
    declineBtn.addEventListener("click", function () {
      if (window.confirm("Decline this offer? This cannot be undone.")) {
        siteData.applications = siteData.applications.filter(function (a) { return a.id !== app.id; });
        saveState();
        renderApplications();
        toast("Offer declined. The company has been notified.", "info");
      }
    });
    card.appendChild(declineBtn);

  } else if (app.status === "signed") {
    var refEl = document.createElement("div");
    refEl.className = "app-date text-green-l font-700";
    refEl.textContent = "Convention #" + app.conventionRef;
    card.appendChild(refEl);

    var certEl = document.createElement("div");
    certEl.className = "data-value";
    certEl.style.fontSize = "12px";
    certEl.textContent = "Rectorate Certified ✓";
    card.appendChild(certEl);

    var dlBtn = document.createElement("a");
    dlBtn.href = "#";
    dlBtn.className = "btn-primary mt-12 w-full";
    dlBtn.style.cssText = "padding:12px;font-size:13px;border-radius:22px;text-align:center;display:block;";
    dlBtn.textContent = "Download Certified PDF ↗";
    dlBtn.addEventListener("click", function (e) {
      e.preventDefault();
      toast("Downloading Convention #" + app.conventionRef + ".pdf…", "success");
    });
    card.appendChild(dlBtn);

    var contractBtn = document.createElement("button");
    contractBtn.type = "button";
    contractBtn.className = "btn-ghost mt-8 w-full";
    contractBtn.style.cssText = "padding:10px;font-size:12px;";
    contractBtn.textContent = "View Contract Details";
    contractBtn.addEventListener("click", function () {
      var details = card.querySelector(".contract-details");
      if (details) {
        details.style.display = details.style.display === "none" ? "block" : "none";
        contractBtn.textContent =
          details.style.display === "none" ? "View Contract Details" : "Hide Contract Details";
        return;
      }
      var d = document.createElement("div");
      d.className = "contract-details";
      Object.assign(d.style, {
        marginTop: "12px", padding: "14px 16px",
        background: "rgba(5,150,105,.1)", borderRadius: "10px",
        fontSize: "13px", lineHeight: "1.7", color: "#D1D5DB"
      });
      d.innerHTML =
        "<strong style='color:#fff;'>Convention #" + app.conventionRef + "</strong><br>" +
        "Duration: 6 months (Feb – Jul 2026)<br>" +
        "Stipend: " + app.stipend.toLocaleString() + " DZD/month<br>" +
        "Supervisor: Dr. Amine Taleb<br>" +
        "Location: " + app.location + "<br>" +
        "Status: <span style='color:#48A886;font-weight:700;'>Signed & Rectorate Certified ✓</span>";
      card.appendChild(d);
      contractBtn.textContent = "Hide Contract Details";
    });
    card.appendChild(contractBtn);
  }

  return card;
}

function renderApplications() {
  var cols = {
    submitted:   qs("#col-submitted"),
    interviewing:qs("#col-interviewing"),
    offer:       qs("#col-offer"),
    signed:      qs("#col-signed")
  };

  Object.values(cols).forEach(function (col) {
    if (!col) return;
    var area = col.querySelector(".kanban-cards");
    if (area) area.innerHTML = "";
  });

  siteData.applications.forEach(function (app) {
    var col = cols[app.status];
    if (!col) return;
    var area = col.querySelector(".kanban-cards");
    if (area) area.appendChild(createAppCard(app));
  });

  /* Show clean empty-state in any column with 0 cards */
  Object.values(cols).forEach(function (col) {
    if (!col) return;
    var area = col.querySelector(".kanban-cards");
    if (area && area.children.length === 0) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.style.padding = "20px 14px";
      empty.textContent = "No applications in this stage.";
      area.appendChild(empty);
    }
  });

  fillApplicationsCounts();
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

  /* Expose so headerSearch can trigger combined filter */
  window._applyInternshipFilters = applyFilters;
}

/* ---- Header search (all pages) ----------------------------- */
function initHeaderSearch() {
  var searchInput = qs(".header-search");
  if (!searchInput) return;

  searchInput.addEventListener("input", function () {
    var query = searchInput.value.trim().toLowerCase();

    /* On internships page — sync with filterSearch and apply all filters */
    if (qs("#internship-list")) {
      var filterSearch = qs(".filter-search");
      if (filterSearch) filterSearch.value = searchInput.value;
      if (typeof window._applyInternshipFilters === "function") {
        window._applyInternshipFilters();
      }
      return;
    }

    /* On messages page — sync with contact search */
    var contactSearch = qs("#contact-search");
    if (contactSearch) {
      contactSearch.value = searchInput.value;
      contactSearch.dispatchEvent(new Event("input"));
      return;
    }

    /* On other pages — filter visible rows/cards */
    qsAll(".saved-row, .app-card").forEach(function (el) {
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

/* ---- Internship Details page (dynamic ?id=X + apply/save) -- */
function initInternshipDetails() {
  var params = new URLSearchParams(window.location.search);
  var idParam = parseInt(params.get("id"), 10);
  var offer = siteData.internships.find(function (i) { return i.id === idParam; }) || siteData.internships[0];
  if (!offer) return;

  var setTxt = function (id, val) {
    var el = qs(id);
    if (el) el.textContent = val;
  };

  setTxt("#detail-header-sub",     offer.company + " · " + offer.sector);
  setTxt("#detail-header-loc",     offer.wilaya);
  setTxt("#detail-company",        offer.company);
  setTxt("#detail-lab",            offer.lab || offer.location);
  setTxt("#detail-title",          offer.title);
  setTxt("#detail-location",       "📍 Location: " + offer.location);
  setTxt("#detail-stipend",        "Monthly Compensation: " + offer.stipend.toLocaleString() + " DZD · " + offer.convention);
  setTxt("#detail-description",    offer.description);
  setTxt("#detail-level",          offer.level);
  setTxt("#detail-duration",       offer.duration + " Months");
  setTxt("#detail-wilaya",         offer.wilaya);
  setTxt("#detail-deadline",       offer.deadline + " (" + offer.daysLeft + " days left)");
  setTxt("#detail-match",          (offer.matchScore || 92) + "% Algorithmic Match");
  setTxt("#detail-mentor-name",    offer.mentorName || "Dr. Amine Taleb");
  setTxt("#detail-mentor-role",    offer.mentorRole || "Research Supervisor");
  setTxt("#detail-mentor-response",offer.mentorResponse || "Usually responds within 1 day");

  var av = qs("#detail-avatar");
  if (av) {
    av.textContent = offer.avatar;
    av.style.background = offer.color;
  }
  var mav = qs("#detail-mentor-avatar");
  if (mav) mav.textContent = offer.mentorAvatar || "AT";

  /* Deliverables list */
  var delivList = qs("#detail-deliverables");
  if (delivList && Array.isArray(offer.deliverables)) {
    delivList.innerHTML = "";
    offer.deliverables.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "cv-bullet";
      li.style.cssText = "font-size:14px; color:#CBD5E1;";
      li.textContent = item;
      delivList.appendChild(li);
    });
  }

  /* Skills badges */
  var skillsBox = qs("#detail-skills");
  if (skillsBox) {
    skillsBox.innerHTML = "";
    offer.skills.forEach(function (skill, idx) {
      var badge = document.createElement("span");
      badge.className = "badge " + (offer.badgeClasses[idx] || "badge-indigo");
      var dot = document.createElement("span");
      dot.className = "badge-dot " + (offer.dotClasses[idx] || "indigo");
      badge.append(dot, document.createTextNode(skill));
      skillsBox.appendChild(badge);
    });
  }

  /* Save button */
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

  /* Apply button */
  var applyBtn = qs("#detail-apply-btn");
  function syncApplyBtn() {
    if (!applyBtn) return;
    if (offer.applied) {
      applyBtn.textContent = "Application Submitted ✓";
      applyBtn.disabled = true;
      applyBtn.style.opacity = "0.75";
    } else {
      applyBtn.textContent = "Submit 1-Click Application ↗";
      applyBtn.disabled = false;
      applyBtn.style.opacity = "1";
    }
  }
  syncApplyBtn();

  if (applyBtn) {
    applyBtn.addEventListener("click", function (e) {
      e.preventDefault();
      if (!offer.applied) openApplyModal(offer, syncApplyBtn);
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
      var maxId = siteData.applications.reduce(function (m, a) { return a.id > m ? a.id : m; }, 0);
      siteData.applications.push({
        id: maxId + 1,
        internshipId: offer.id,
        company: offer.company,
        offer: offer.title,
        location: offer.wilaya,
        stipend: offer.stipend,
        status: "submitted",
        statusLabel: "Under HR Review",
        badgeClass: "badge-indigo",
        dotClass: "indigo",
        submittedDaysAgo: 0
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

/* ---- Messages page: interactive conversations + send ------- */
function initMessages() {
  var contactsList = qs("#contacts-list");
  var chatArea     = qs("#chat-messages");
  var msgInput     = qs(".message-input");
  var sendBtn      = qs(".send-btn");
  var contactSearch= qs("#contact-search");
  var attachBtn    = qs("#attach-btn");

  if (!contactsList || !chatArea || !msgInput) return;

  var activeConvId = siteData.conversations[0] ? siteData.conversations[0].id : 1;

  function renderContacts(filterText) {
    contactsList.innerHTML = "";
    var q = (filterText || "").trim().toLowerCase();
    var list = siteData.conversations.filter(function (c) {
      return !q || (c.name + " " + c.shortOrg).toLowerCase().includes(q);
    });

    if (list.length === 0) {
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No contacts match your search.";
      contactsList.appendChild(empty);
      return;
    }

    list.forEach(function (conv) {
      var item = document.createElement("div");
      item.className = "inner-card flex items-center gap-12 conversation-item" + (conv.id === activeConvId ? " active" : "");

      var av = document.createElement("div");
      av.className = "company-avatar";
      av.style.cssText = "background:" + conv.color + "; width:44px; height:44px; font-size:15px;";
      av.textContent = conv.avatar;

      var body = document.createElement("div");
      body.style.cssText = "flex:1; min-width:0;";

      var top = document.createElement("div");
      top.className = "flex items-center justify-between";
      var nm = document.createElement("div");
      nm.style.cssText = "font-size:14px; font-weight:800; color:#fff;";
      nm.textContent = conv.name;
      var tm = document.createElement("span");
      tm.style.cssText = "font-size:11px; color:var(--text-muted);";
      tm.textContent = conv.time;
      top.append(nm, tm);

      var org = document.createElement("div");
      org.className = "text-accent";
      org.style.cssText = "font-size:12px; font-weight:700;";
      org.textContent = conv.shortOrg;

      var lastMsg = conv.messages[conv.messages.length - 1];
      var preview = document.createElement("p");
      preview.className = "text-muted";
      preview.style.cssText = "font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;";
      preview.textContent = lastMsg ? lastMsg.text : "";

      body.append(top, org, preview);
      item.append(av, body);

      item.addEventListener("click", function () {
        activeConvId = conv.id;
        renderContacts(contactSearch ? contactSearch.value : "");
        renderChat(conv);
      });

      contactsList.appendChild(item);
    });
  }

  function renderChat(conv) {
    if (!conv) return;
    var av = qs("#chat-header-avatar");
    if (av) { av.textContent = conv.avatar; av.style.background = conv.color; }
    var nm = qs("#chat-header-name");
    if (nm) nm.textContent = conv.name;
    var rl = qs("#chat-header-role");
    if (rl) rl.textContent = conv.fullRole;
    var bg = qs("#chat-header-badge");
    if (bg) bg.textContent = conv.badge;
    var lk = qs("#chat-header-link");
    if (lk) lk.href = "internship-details.html?id=" + (conv.offerId || 1);

    msgInput.placeholder = "Type a message to " + conv.name + "...";

    chatArea.innerHTML = "";
    var lastDay = "";

    conv.messages.forEach(function (m) {
      if (m.day && m.day !== lastDay) {
        lastDay = m.day;
        var divider = document.createElement("div");
        divider.style.cssText = "text-align:center; margin:4px 0;";
        var pill = document.createElement("span");
        pill.style.cssText = "background:rgba(255,255,255,0.06); padding:4px 14px; border-radius:12px; font-size:11px; font-weight:700; color:var(--text-muted); letter-spacing:0.5px;";
        pill.textContent = m.day;
        divider.appendChild(pill);
        chatArea.appendChild(divider);
      }

      var row = document.createElement("div");
      row.className = "flex items-start gap-12";
      if (m.sender === "student") {
        row.style.cssText = "max-width:75%; margin-left:auto; flex-direction:row-reverse;";
      } else {
        row.style.cssText = "max-width:75%;";
      }

      var msgAv = document.createElement("div");
      if (m.sender === "student") {
        msgAv.className = "user-avatar";
        msgAv.textContent = siteData.profile.avatar;
      } else {
        msgAv.className = "company-avatar";
        msgAv.style.background = conv.color;
        msgAv.textContent = conv.avatar;
      }
      msgAv.style.cssText += "width:34px; height:34px; font-size:12px; margin-top:4px;";

      var content = document.createElement("div");
      if (m.sender === "student") content.style.textAlign = "right";

      var bubble = document.createElement("div");
      if (m.sender === "student") {
        bubble.className = "chat-bubble-student";
      } else {
        bubble.className = "inner-card";
        bubble.style.cssText = "padding:14px 18px; border-radius:4px 18px 18px 18px;";
      }
      var p = document.createElement("p");
      p.style.cssText = "font-size:13.5px; color:#fff; line-height:1.6;";
      p.textContent = m.text;
      bubble.appendChild(p);

      var timeEl = document.createElement("span");
      timeEl.style.cssText = "font-size:11px; color:var(--text-muted); margin-top:4px; display:inline-block;" +
        (m.sender === "student" ? "margin-right:6px;" : "margin-left:6px;");
      timeEl.textContent = m.time;

      content.append(bubble, timeEl);
      row.append(msgAv, content);
      chatArea.appendChild(row);
    });

    chatArea.scrollTop = chatArea.scrollHeight;
  }

  function sendMessage() {
    var text = msgInput.value.trim();
    if (!text) {
      msgInput.style.borderColor = "#E11D48";
      toast("Please type a message first.", "error");
      return;
    }
    msgInput.style.borderColor = "";

    var conv = siteData.conversations.find(function (c) { return c.id === activeConvId; });
    if (!conv) return;

    var now = new Date();
    var timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    conv.messages.push({ sender: "student", day: "TODAY", text: text, time: timeStr + " · Delivered ✓" });
    conv.time = timeStr;
    saveState();

    msgInput.value = "";
    renderChat(conv);
    renderContacts(contactSearch ? contactSearch.value : "");
    toast("Message sent ✓", "success");
  }

  msgInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  if (sendBtn) sendBtn.addEventListener("click", function (e) { e.preventDefault(); sendMessage(); });
  if (contactSearch) {
    contactSearch.addEventListener("input", function () { renderContacts(contactSearch.value); });
  }
  if (attachBtn) {
    attachBtn.addEventListener("click", function () {
      toast("Convention #DZ-SH-2026.pdf ready to attach.", "info");
    });
  }

  var initialConv = siteData.conversations.find(function (c) { return c.id === activeConvId; }) || siteData.conversations[0];
  renderContacts("");
  renderChat(initialConv);
}

/* ---- Profile: skill badge click + thesis button ------------ */
function initProfile() {
  qsAll("#profile-skills .badge").forEach(function (badge) {
    badge.style.cursor = "pointer";
    badge.addEventListener("click", function () {
      toast("Skill: " + badge.textContent.trim().replace("✓", "").trim() + " — Validated via ENSIA projects ✓", "info");
    });
    badge.addEventListener("mouseover", function () { badge.style.transform = "scale(1.06)"; badge.style.transition = "transform .15s ease"; });
    badge.addEventListener("mouseout",  function () { badge.style.transform = ""; });
  });

  var thesisBtn = qs("#download-thesis-btn");
  if (thesisBtn) {
    thesisBtn.addEventListener("click", function () {
      toast("Downloading PFE Thesis Brief PDF…", "success");
    });
  }
}

/* ---- CV page: tabs + live preview + char counter + print --- */
function initCV() {
  var p = siteData.profile;

  /* Pre-fill inputs from siteData.profile */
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

  /* Tab switching */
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

  /* Live preview sync */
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

  /* Character counter on textareas */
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

  /* Validation border on blur */
  qsAll("input[type=text], input[type=email], input[type=tel]").forEach(function (inp) {
    inp.addEventListener("blur", function () {
      inp.style.borderColor = inp.required && !inp.value.trim() ? "#E11D48" : "";
    });
  });

  /* Save & Update Live Preview button */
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

  /* Export PDF button */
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
  /* 1. Restore saved state from localStorage */
  loadState();
  currentInternships = siteData.internships.slice();

  /* 2. Global UI setup (every student page) */
  syncSidebarUser();
  initMobileMenu();
  initHeaderSearch();

  /* 3. Page-specific logic */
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
    renderApplications();
  }

  if (page === "profile.html") {
    fillProfile();
    initProfile();
  }

  if (page === "cv.html") {
    initCV();
  }

  if (page === "messages.html") {
    initMessages();
  }

  if (page === "internship-details.html") {
    initInternshipDetails();
  }
});
