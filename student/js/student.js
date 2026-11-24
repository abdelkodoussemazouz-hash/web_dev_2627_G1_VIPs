"use strict";

/**
 * finDZ — Student Portal Script
 * ==============================
 * Lab 6, Tasks 3–6 — Student section
 *
 * WEEK 7 (Tasks 1–3): Fill pages from siteData — no events, no createElement.
 * WEEK 8 (Tasks 4–6): Build lists with createElement, add events, simulate login.
 *
 * Load order in every student page:
 *   <script src="../js/data.js"  defer></script>
 *   <script src="../js/auth.js"  defer></script>
 *   <script src="js/student.js" defer></script>
 *
 * NOTE: student pages are inside student/ so data.js is at ../js/data.js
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
   TASK 3 — FILL PAGES FROM DATA (no createElement, no events)

   Each function fills the static HTML of ONE page by writing
   textContent, attributes, and classList based on siteData.
   ============================================================ */

/* ---- 3a. Fill profile.html --------------------------------- */
function fillProfile() {
  var p = siteData.profile;
  if (!p) return;

  /* textContent fills */
  var setTxt = function (sel, val) {
    var el = qs(sel);
    if (el) el.textContent = val;
  };

  setTxt(".profile-name",        p.name);
  setTxt(".profile-degree",      p.degree);
  setTxt(".profile-university",  p.university);
  setTxt(".user-name",           p.name);

  /* attributes */
  var avatar = qs(".profile-avatar");
  if (avatar) {
    avatar.textContent = p.avatar;
    avatar.style.backgroundColor = p.avatarColor;
  }

  /* computed value — total skills count */
  var skillCount = qs("#skill-count");
  if (skillCount) skillCount.textContent = p.skills.length;

  /* classList — mark verified if studentId present */
  var idBadge = qs(".profile-id-badge");
  if (idBadge) idBadge.classList.toggle("verified", !!p.studentId);
}

/* ---- 3b. Fill internships.html — STATIC TEXT only (cards stay as HTML)
            Week 7: just fill the counter.
            Week 8: replaced by renderInternships() below. ----------- */
function fillInternshipsStatic() {
  /* Computed value: total offer count */
  var countEl = qs("#internship-count");
  if (countEl) countEl.textContent = siteData.internships.length;

  /* Average stipend — a computed value shown in the header subtitle */
  var avgEl = qs("#avg-stipend");
  if (avgEl) {
    var total = siteData.internships.reduce(function (sum, i) { return sum + i.stipend; }, 0);
    var avg   = Math.round(total / siteData.internships.length);
    avgEl.textContent = avg.toLocaleString() + " DZD/month avg";
  }
}

/* ---- 3c. Fill saved.html — count label -------------------- */
function fillSaved() {
  var saved = siteData.internships.filter(function (i) { return i.saved; });
  var el    = qs("#saved-count");
  if (el) el.textContent = saved.length;

  /* classList — mark urgent rows (deadline ≤ 5 days) */
  qsAll(".saved-row").forEach(function (row, idx) {
    if (saved[idx] && saved[idx].daysLeft <= 5) {
      row.classList.add("urgent");
    }
  });
}

/* ---- 3d. Fill notifications.html — count label ------------ */
function fillNotifications() {
  var unread = siteData.notifications.filter(function (n) { return !n.read; }).length;
  var el     = qs("#notif-count");
  if (el) el.textContent = unread;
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

/* ============================================================
   TASK 4 — BUILD LISTS WITH createElement + render()

   Each render() function:
   1. Clears its container.
   2. Loops over data (filtered or full).
   3. Creates one element per item and appends it.
   The CSS classes are IDENTICAL to the hand-written HTML so the
   existing CSS keeps working without any changes.
   ============================================================ */

/* ---- 4a. internships.html — render internship cards -------- */
var currentInternships = siteData.internships.slice(); // working copy

function createInternshipCard(offer) {
  /* <article class="internship-card"> */
  var article = document.createElement("article");
  article.className = "internship-card";
  article.dataset.id = offer.id;

  /* Mark as already-applied */
  if (offer.applied) article.classList.add("applied");

  /* Header: avatar + company + title */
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

  /* Action area: Details button + Save toggle */
  var actionDiv = document.createElement("div");
  actionDiv.className = "card-action";

  var detailsBtn = document.createElement("a");
  detailsBtn.href = "internship-details.html";
  detailsBtn.className = "btn-primary";
  detailsBtn.style.cssText = "padding:9px 20px;font-size:13px;";
  detailsBtn.textContent = "Details ↗";

  var saveBtn = document.createElement("button");
  saveBtn.className = "btn-ghost";
  saveBtn.style.cssText = "padding:9px 16px;font-size:13px;";
  saveBtn.textContent = offer.saved ? "♥ Saved" : "♡ Save";
  if (offer.saved) saveBtn.style.color = "#E11D48";

  /* TASK 4 — event: Save / Unsave toggle */
  saveBtn.addEventListener("click", function () {
    offer.saved = !offer.saved;
    saveBtn.textContent = offer.saved ? "♥ Saved" : "♡ Save";
    saveBtn.style.color = offer.saved ? "#E11D48" : "";
    toast(offer.saved
      ? offer.company + " saved!"
      : offer.company + " removed from saved.", offer.saved ? "success" : "info");
  });

  actionDiv.append(detailsBtn, saveBtn);
  tagsDiv.appendChild(actionDiv);

  article.append(header, meta, stipend, tagsDiv);

  /* Hover effect */
  article.addEventListener("mouseover", function () {
    article.style.transform = "translateY(-3px)";
    article.style.transition = "transform .2s ease";
  });
  article.addEventListener("mouseout", function () {
    article.style.transform = "";
  });

  return article;
}

/** Render all items in currentInternships into #internship-list */
function renderInternships() {
  var container = qs("#internship-list");
  if (!container) return;
  container.innerHTML = "";

  if (currentInternships.length === 0) {
    var msg = document.createElement("p");
    msg.style.cssText = "color:#9CA3AF;padding:40px;text-align:center;font-size:15px;";
    msg.textContent = "No internships match your search. Try different filters.";
    container.appendChild(msg);
    return;
  }

  currentInternships.forEach(function (offer) {
    container.appendChild(createInternshipCard(offer));
  });

  /* Update the counter */
  var countEl = qs("#internship-count");
  if (countEl) countEl.textContent = currentInternships.length;
}

/* ---- 4b. notifications.html — render notification rows ----- */
function createNotifRow(notif) {
  /* Reuse the same saved-row class so CSS works unchanged */
  var row = document.createElement("div");
  row.className = "saved-row";
  row.dataset.id   = notif.id;
  row.dataset.type = notif.type;
  if (notif.urgent) row.classList.add("urgent");
  if (notif.read)   row.classList.add("read-notif");

  if (notif.urgent) {
    row.style.border     = "1.5px solid " + notif.color;
    row.style.background = "rgba(5,150,105,.08)";
  }
  row.style.padding = "20px 24px";

  /* Avatar circle */
  var avatarEl = document.createElement("div");
  avatarEl.className = "company-avatar";
  avatarEl.style.cssText =
    "background:" + notif.color + ";width:44px;height:44px;font-size:18px;flex-shrink:0;";
  avatarEl.textContent = notif.icon;

  /* Text block */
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

  /* Dismiss × button (event) */
  var dismissBtn = document.createElement("button");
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
    row.style.transition = "opacity .3s ease";
    row.style.opacity = "0";
    setTimeout(function () { row.remove(); }, 300);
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
    if (currentNotifFilter === "all")        return true;
    if (currentNotifFilter === "convention") return n.type === "convention";
    if (currentNotifFilter === "interview")  return n.type === "interview";
    if (currentNotifFilter === "academic")   return n.type === "academic";
    return true;
  });

  list.forEach(function (n) { container.appendChild(createNotifRow(n)); });
}

/* ---- 4c. saved.html — render saved internship rows --------- */
function createSavedRow(offer) {
  var row = document.createElement("div");
  row.className = "saved-row";
  row.dataset.id = offer.id;
  if (offer.daysLeft <= 5) row.classList.add("urgent");

  /* Avatar */
  var avatarEl = document.createElement("div");
  avatarEl.className = "company-avatar";
  avatarEl.style.background = offer.color;
  avatarEl.textContent = offer.avatar;

  /* Info */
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

  /* Buttons */
  var btns = document.createElement("div");
  btns.className = "flex gap-8";

  var applyBtn = document.createElement("a");
  applyBtn.href = "internship-details.html";
  applyBtn.className = "btn-primary";
  applyBtn.style.cssText = "padding:11px 20px;font-size:13px;";
  applyBtn.textContent = "Apply Now ↗";

  var removeBtn = document.createElement("button");
  removeBtn.className = "btn-ghost";
  removeBtn.style.cssText = "padding:11px 16px;font-size:13px;";
  removeBtn.title = "Remove from saved";
  removeBtn.textContent = "✕";

  /* Event: remove from saved list */
  removeBtn.addEventListener("click", function () {
    offer.saved = false;
    row.style.transition = "opacity .3s ease, transform .3s ease";
    row.style.opacity    = "0";
    row.style.transform  = "translateX(20px)";
    setTimeout(function () {
      row.remove();
      toast(offer.company + " removed from saved.", "info");
      updateSavedCount();
    }, 300);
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
  saved.forEach(function (offer) { container.appendChild(createSavedRow(offer)); });
  updateSavedCount();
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
    /* Signed card has a checkmark header */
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

  /* Meta */
  var metaEl = document.createElement("div");
  metaEl.className = "app-meta";
  metaEl.textContent = app.location + " · " + app.stipend.toLocaleString() + " DZD";
  card.appendChild(metaEl);

  /* Status-specific content */
  if (app.status === "submitted") {
    var dateEl = document.createElement("div");
    dateEl.className = "app-date";
    dateEl.textContent = "Submitted " + app.submittedDaysAgo + " days ago";
    card.appendChild(dateEl);

    var badge = document.createElement("span");
    badge.className = "badge " + app.badgeClass + " mt-8";
    var dot = document.createElement("span");
    dot.className = "badge-dot " + app.dotClass;
    badge.append(dot, document.createTextNode(app.statusLabel));
    card.appendChild(badge);

    var viewBtn = document.createElement("a");
    viewBtn.href = "internship-details.html";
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
    declineBtn.className = "btn-ghost mt-8 w-full";
    declineBtn.style.cssText = "padding:10px;font-size:12px;";
    declineBtn.textContent = "Decline Politely";
    declineBtn.addEventListener("click", function () {
      if (window.confirm("Decline this offer? This cannot be undone.")) {
        card.style.transition = "opacity .4s ease, transform .4s ease";
        card.style.opacity = "0";
        card.style.transform = "scale(.95)";
        setTimeout(function () {
          card.remove();
          toast("Offer declined. The company has been notified.", "info");
        }, 400);
      }
    });
    card.appendChild(declineBtn);

  } else if (app.status === "signed") {
    var refEl = document.createElement("div");
    refEl.className = "app-date text-green font-700";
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
        "Stipend: 45,000 DZD/month<br>" +
        "Supervisor: Dr. Amine Taleb<br>" +
        "Location: Boumerdès Central Lab<br>" +
        "Status: <span style='color:#059669;font-weight:700;'>Signed & Rectorate Certified ✓</span>";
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

  /* Clear each column's cards area */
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

  /* Update counts in column headers */
  var statusCounts = { submitted:0, interviewing:0, offer:0, signed:0 };
  siteData.applications.forEach(function (a) {
    if (statusCounts[a.status] !== undefined) statusCounts[a.status]++;
  });
  var setCount = function (id, val) { var e = qs(id); if (e) e.textContent = val; };
  setCount("#count-submitted",    statusCounts.submitted);
  setCount("#count-interviewing", statusCounts.interviewing);
  setCount("#count-offer",        statusCounts.offer);
  setCount("#count-signed",       statusCounts.signed);
}

/* ============================================================
   TASK 4 — EVENTS on internships.html

   Filter bar: input (keyword) + change (selects) + click (button)
   ============================================================ */
function initInternshipFilters() {
  var filterSearch  = qs(".filter-search");
  var filterSelects = qsAll(".filter-select");
  var filterBtn     = qs(".filter-bar .btn-primary");

  /* Apply filters: returns subset of siteData.internships */
  function applyFilters() {
    var keyword = filterSearch ? filterSearch.value.trim().toLowerCase() : "";
    var wilaya  = filterSelects[0] ? filterSelects[0].value : "";
    var sector  = filterSelects[1] ? filterSelects[1].value : "";
    var level   = filterSelects[2] ? filterSelects[2].value : "";

    currentInternships = siteData.internships.filter(function (offer) {
      var text = (offer.company + " " + offer.title + " " + offer.skills.join(" ") +
                  " " + offer.location + " " + offer.sector + " " + offer.level).toLowerCase();

      var matchKw  = keyword === "" || text.includes(keyword);
      var matchW   = wilaya  === "" || wilaya.startsWith("📍") || offer.wilaya.toLowerCase().includes(wilaya.split("(")[0].toLowerCase().trim());
      var matchS   = sector  === "" || sector.startsWith("🏢") || offer.sector.toLowerCase().includes(sector.toLowerCase().trim());
      var matchL   = level   === "" || level.startsWith("🎓")  || offer.level.toLowerCase().includes(level.toLowerCase().trim());

      return matchKw && matchW && matchS && matchL;
    });

    renderInternships();
    if (currentInternships.length === 0) {
      toast("No internships match your filters.", "info");
    } else {
      toast(currentInternships.length + " internship(s) found.", "info");
    }
  }

  /* Real-time keyword filter on 'input' event */
  if (filterSearch) {
    filterSearch.addEventListener("input", applyFilters);
    /* Escape clears the search */
    filterSearch.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { filterSearch.value = ""; applyFilters(); }
    });
  }

  /* Selects fire 'change' event */
  filterSelects.forEach(function (sel) {
    sel.addEventListener("change", applyFilters);
  });

  /* "Apply Search Filters" button — also fires applyFilters */
  if (filterBtn) {
    filterBtn.addEventListener("click", function (e) {
      e.preventDefault();
      applyFilters();
    });
  }
}

/* ---- Header search (all pages) ----------------------------- */
function initHeaderSearch() {
  var searchInput = qs(".header-search");
  if (!searchInput) return;

  searchInput.addEventListener("input", function () {
    var query = searchInput.value.trim().toLowerCase();
    /* On internships page — re-filter and re-render */
    if (qs("#internship-list")) {
      currentInternships = !query
        ? siteData.internships.slice()
        : siteData.internships.filter(function (o) {
            return (o.company + " " + o.title + " " + o.skills.join(" "))
              .toLowerCase().includes(query);
          });
      renderInternships();
      return;
    }
    /* On other pages — simple text hide/show */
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

  /* Mark all as read */
  var markAllBtn = qs("#mark-all-read");
  if (markAllBtn) {
    markAllBtn.addEventListener("click", function () {
      siteData.notifications.forEach(function (n) { n.read = true; });
      qsAll(".saved-row").forEach(function (row) {
        row.style.opacity = "0.5";
        row.style.transition = "opacity .3s ease";
      });
      markAllBtn.textContent = "All Read ✓";
      markAllBtn.disabled = true;
      toast("All notifications marked as read.", "success");
    });
  }
}

/* ---- Apply modal (internship-details.html) ----------------- */
function initApplyModal() {
  qsAll(".btn-primary").forEach(function (btn) {
    if (btn.textContent.includes("Apply") || btn.textContent.includes("Submit")) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openApplyModal();
      });
    }
  });
}

function openApplyModal() {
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
    "<p style='font-size:14px;color:#9CA3AF;margin-bottom:24px;'>Confirm your details before submitting.</p>" +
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

  /* submit event */
  qs("#apply-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var dateInput = qs("#avail-date");
    var dateError = qs("#date-error");
    if (!dateInput.value) {
      dateError.style.display = "block";
      dateInput.style.borderColor = "#E11D48";
      return;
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

/* ---- Messages page: send on Enter / click ------------------ */
function initMessages() {
  var msgInput = qs(".message-input");
  var sendBtn  = qs(".send-btn");
  var chatArea = qs(".chat-messages");

  if (!msgInput) return;

  function sendMessage() {
    var text = msgInput.value.trim();
    if (!text) {
      msgInput.style.borderColor = "#E11D48";
      toast("Please type a message first.", "error");
      return;
    }
    msgInput.style.borderColor = "";

    if (chatArea) {
      var bubble = document.createElement("div");
      Object.assign(bubble.style, {
        alignSelf:"flex-end", background:"#2563EB", color:"#fff",
        padding:"12px 16px", borderRadius:"16px 16px 4px 16px",
        fontSize:"14px", maxWidth:"70%", marginTop:"10px", wordBreak:"break-word"
      });
      bubble.textContent = text;
      chatArea.appendChild(bubble);
      chatArea.scrollTop = chatArea.scrollHeight;
    }
    msgInput.value = "";
    toast("Message sent ✓", "success");
  }

  msgInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  });
  if (sendBtn) sendBtn.addEventListener("click", function (e) { e.preventDefault(); sendMessage(); });
}

/* ---- Profile: skill badge click feedback ------------------- */
function initProfile() {
  qsAll(".badge").forEach(function (badge) {
    badge.style.cursor = "pointer";
    badge.addEventListener("click", function () {
      toast("Skill: " + badge.textContent.trim().replace("✓","").trim() + " — Validated via ENSIA projects ✓", "info");
    });
    badge.addEventListener("mouseover", function () { badge.style.transform = "scale(1.08)"; badge.style.transition = "transform .15s ease"; });
    badge.addEventListener("mouseout",  function () { badge.style.transform = ""; });
  });
}

/* ---- CV page: char counter + field validation -------------- */
function initCV() {
  qsAll("textarea").forEach(function (ta) {
    var counter = document.createElement("p");
    counter.style.cssText = "font-size:12px;color:#9CA3AF;margin-top:4px;text-align:right;";
    counter.textContent = "0 / 400 characters";
    ta.parentNode.insertBefore(counter, ta.nextSibling);
    ta.addEventListener("input", function () {
      var len = ta.value.length;
      counter.textContent = len + " / 400 characters";
      counter.style.color = len > 360 ? "#E11D48" : "#9CA3AF";
    });
  });

  qsAll("input[type=text], input[type=email], input[type=url]").forEach(function (inp) {
    inp.addEventListener("blur",  function () { inp.style.borderColor = inp.required && !inp.value.trim() ? "#E11D48" : "rgba(255,255,255,.1)"; });
    inp.addEventListener("focus", function () { inp.style.borderColor = "#2563EB"; inp.style.transition = "border-color .2s ease"; });
  });

  qsAll(".btn-primary").forEach(function (btn) {
    if (btn.textContent.includes("Save") || btn.textContent.includes("Export")) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        var orig = btn.textContent;
        btn.textContent = "Saving…";
        btn.disabled = true;
        setTimeout(function () { btn.textContent = orig; btn.disabled = false; toast("CV saved! 📄", "success"); }, 1500);
      });
    }
  });
}

/* ============================================================
   TASK 6 — SIGN-UP VALIDATION (register.html, student scope)
   Written in this file for reference; register.html loads it too
   if the team decides to put sign-up logic here.
   Business rules (also in README.md):
   • Username must not already exist in accounts.
   • Email must not already exist in accounts.
   • Password must be at least 8 characters.
   • Confirm-password must match password.
   ============================================================ */
function initSignUp() {
  var form = qs("#signup-form");
  if (!form) return;

  var errorEl = qs("#signup-error");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var username = qs("#signup-username").value.trim();
    var email    = qs("#signup-email").value.trim().toLowerCase();
    var password = qs("#signup-password").value;
    var confirm  = qs("#signup-confirm").value;

    function showError(msg) { if (errorEl) { errorEl.textContent = msg; } }

    if (usernameExists(username)) {
      showError("Username '" + username + "' is already taken. Please choose another.");
      return;
    }
    if (emailExists(email)) {
      showError("An account with this email already exists.");
      return;
    }
    if (password.length < 8) {
      showError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      showError("Passwords do not match.");
      qs("#signup-confirm").value = "";
      return;
    }

    /* All valid: add to accounts and go to login */
    addAccount({ name: username, address: "", email: email, username: username, password: password, role: "student", avatar: username.slice(0,2).toUpperCase(), avatarColor: "#2563EB", university: "ENSIA", year: "" });
    toast("Account created! Please log in.", "success");
    setTimeout(function () { window.location.href = "../login.html"; }, 1500);
  });
}

/* ============================================================
   DOMContentLoaded — ENTRY POINT
   Detect current page by filename and run the right functions.
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  var page = window.location.pathname.split("/").pop() || "index.html";

  /* Runs on EVERY student page */
  initHeaderSearch();

  /* Page-specific */
  if (page === "internships.html") {
    renderInternships();      /* Task 4: build list with createElement */
    initInternshipFilters();  /* Task 4: filter events */
    fillInternshipsStatic();  /* Task 3: computed values */
  }

  if (page === "saved.html") {
    renderSaved();            /* Task 4: build list with createElement */
    fillSaved();              /* Task 3: computed values / classList */
  }

  if (page === "notifications.html") {
    renderNotifications();    /* Task 4: build list with createElement */
    initNotifFilters();       /* Task 4: filter pill events */
    fillNotifications();      /* Task 3: computed values */
  }

  if (page === "applications.html") {
    renderApplications();     /* Task 4: build Kanban with createElement */
    fillApplicationsCounts(); /* Task 3: computed values */
  }

  if (page === "profile.html") {
    fillProfile();            /* Task 3: fill from siteData */
    initProfile();            /* Task 4: badge click events */
  }

  if (page === "cv.html") {
    initCV();                 /* Task 4/6: form events, validation */
  }

  if (page === "messages.html") {
    initMessages();           /* Task 4: send message event */
  }

  if (page === "internship-details.html") {
    initApplyModal();         /* Task 4: apply modal + submit event */
  }

  if (page === "register.html") {
    initSignUp();             /* Task 6: sign-up validation */
  }
});
