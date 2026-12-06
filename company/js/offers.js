"use strict";

/* =====================================================
   offers.js - Beginner-Friendly Offers Management
   Uses inline preview box and inline status banners.
   ===================================================== */

loadOffers();
const applicants = loadApplicants();

const offersList = document.querySelector("#offers-list");
const offersHeading = document.querySelector("#offers-heading");
const offerCount = document.querySelector("#offer-count");

const searchInput = document.querySelector("#offer-search");
const deptFilter = document.querySelector("#dept-filter");
const statusFilter = document.querySelector("#status-filter");
const sortSelect = document.querySelector("#offer-sort");

const previewBox = document.querySelector("#offer-preview-box");
const previewTitle = document.querySelector("#preview-title");
const previewMeta = document.querySelector("#preview-meta");
const previewGrid = document.querySelector("#preview-grid");
const closePreviewBtn = document.querySelector("#close-preview-btn");

function saveOffers() {
  writeStorage(COMPANY_STORAGE_KEYS.offers, siteData.offers);
}

function getStatusBadgeClass(status) {
  if (status === "Active") return "badge-green";
  if (status === "Draft") return "badge-purple";
  if (status === "Closed") return "badge-amber";
  return "badge-muted";
}

function populateDepartmentFilter() {
  const previous = deptFilter.value || "All";
  const departments = [];

  siteData.offers.forEach(function (offer) {
    if (offer.department && departments.indexOf(offer.department) === -1) {
      departments.push(offer.department);
    }
  });

  deptFilter.innerHTML = "";
  const allOpt = makeElement("option", "", "All Departments");
  allOpt.value = "All";
  deptFilter.append(allOpt);

  departments.sort().forEach(function (dept) {
    const opt = makeElement("option", "", dept);
    opt.value = dept;
    deptFilter.append(opt);
  });

  deptFilter.value = departments.indexOf(previous) !== -1 ? previous : "All";
}

function showOfferPreview(offer) {
  const stipend = Number(offer.stipend) || 0;
  previewTitle.textContent = offer.title || "Untitled Offer";
  previewMeta.textContent =
    (offer.department || "General") + " · " +
    (offer.location || "Algeria") + " · " +
    stipend.toLocaleString("en-US") + " " + (offer.currency || "DZD") + "/mo";

  previewGrid.innerHTML = "";

  const details = [
    ["MISSION", offer.mission || "Not specified yet."],
    ["ACADEMIC PROFILE", [offer.degree, offer.specialty].filter(Boolean).join(" · ") || "Not specified"],
    ["SKILLS", offer.skills || "Not specified"],
    ["DATES & DURATION", (offer.duration || "TBD") + " · Deadline: " + formatSafeDate(offer.deadline, "No deadline")],
    ["CONDITIONS", [offer.insurance, offer.accommodation].filter(Boolean).join(" · ") || "Standard convention"]
  ];

  details.forEach(function (item) {
    const card = makeElement("div", "offer-preview-item");
    card.append(makeElement("b", "", item[0]), makeElement("p", "", item[1]));
    previewGrid.append(card);
  });

  previewBox.hidden = false;
  previewBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

if (closePreviewBtn) {
  closePreviewBtn.addEventListener("click", function () {
    previewBox.hidden = true;
  });
}

function makeButton(label, styleClass, handler) {
  const btn = makeElement("button", "btn " + styleClass + " btn-small", label);
  btn.type = "button";
  btn.addEventListener("click", handler);
  return btn;
}

function changeStatus(offer, nextStatus) {
  offer.status = nextStatus;
  saveOffers();
  renderOffers();
  showStatus("#offers-status", "Offer status changed to " + nextStatus + ".", "success");
}

function sortOffers(list) {
  const mode = sortSelect ? sortSelect.value : "deadline";
  return list.slice().sort(function (a, b) {
    if (mode === "applicants") {
      return getOfferApplicantCounts(b.id, applicants).total - getOfferApplicantCounts(a.id, applicants).total;
    }
    if (mode === "stipend") return (Number(b.stipend) || 0) - (Number(a.stipend) || 0);
    if (mode === "title") return (a.title || "").localeCompare(b.title || "");
    return (a.deadline || "9999-12-31").localeCompare(b.deadline || "9999-12-31");
  });
}

function renderOffers() {
  populateDepartmentFilter();
  offersList.innerHTML = "";

  const query = searchInput ? searchInput.value : "";
  const selectedStatus = statusFilter ? statusFilter.value : "All";
  const selectedDept = deptFilter ? deptFilter.value : "All";

  const filtered = sortOffers(siteData.offers.filter(function (offer) {
    const searchTarget = (offer.title || "") + " " + (offer.department || "") + " " + (offer.location || "");
    const okSearch = matchesSearch(searchTarget, query);
    const okStatus = selectedStatus === "All" || offer.status === selectedStatus;
    const okDept = selectedDept === "All" || offer.department === selectedDept;
    return okSearch && okStatus && okDept;
  }));

  filtered.forEach(function (offer) {
    const row = makeElement("tr", "offer-row");

    // Title cell
    const titleCell = document.createElement("td");
    const stipend = Number(offer.stipend) || 0;
    titleCell.append(
      makeElement("p", "offer-title", offer.title || "Untitled Draft"),
      makeElement(
        "p",
        "offer-dept text-coral",
        (offer.department || "Unassigned") + " · " + (offer.location || "Algeria") + " · " + stipend.toLocaleString("en-US") + " DZD/mo"
      )
    );
    if (offer.degree || offer.specialty) {
      titleCell.append(makeElement("p", "offer-meta-sub", [offer.degree, offer.specialty].filter(Boolean).join(" · ")));
    }

    // Applicants cell (derived from real applicants)
    const counts = getOfferApplicantCounts(offer.id, applicants);
    const appCell = makeElement(
      "td",
      "offer-count",
      counts.total + " Candidates (" + counts.shortlisted + " Shortlisted)"
    );

    // Status cell
    const statusCell = document.createElement("td");
    const statusLabel = offer.status === "Active" ? "Active · Open" : (offer.status || "Draft");
    statusCell.append(makeElement("span", "badge " + getStatusBadgeClass(offer.status), statusLabel));

    // Deadline cell
    const dateCell = makeElement("td", "offer-date", formatSafeDate(offer.deadline, "No deadline"));

    // Actions cell
    const actionsCell = makeElement("td", "right");
    const actions = makeElement("div", "offer-actions");

    actions.append(makeButton("View", "btn-glass", function () {
      showOfferPreview(offer);
    }));

    const editLink = makeElement("a", "btn btn-glass btn-small", "Edit");
    editLink.href = "create-offer.html?edit=" + offer.id;
    actions.append(editLink);

    if (offer.status === "Active") {
      actions.append(
        makeButton("Pause", "btn-glass", function () { changeStatus(offer, "Draft"); }),
        makeButton("Close", "btn-glass", function () { changeStatus(offer, "Closed"); })
      );
    } else if (offer.status === "Draft") {
      actions.append(makeButton("Publish", "btn-glass", function () { changeStatus(offer, "Active"); }));
    } else if (offer.status === "Closed") {
      actions.append(
        makeButton("Reopen", "btn-glass", function () { changeStatus(offer, "Active"); }),
        makeButton("Archive", "btn-glass", function () { changeStatus(offer, "Archived"); })
      );
    } else {
      actions.append(makeButton("Restore", "btn-glass", function () { changeStatus(offer, "Draft"); }));
    }

    actions.append(makeButton("Delete", "btn-glass", function () {
      if (confirm("Delete \"" + (offer.title || "this offer") + "\"?")) {
        siteData.offers = siteData.offers.filter(function (item) {
          return String(item.id) !== String(offer.id);
        });
        saveOffers();
        previewBox.hidden = true;
        renderOffers();
        showStatus("#offers-status", "Offer deleted.", "info");
      }
    }));

    const atsLink = makeElement("a", "btn btn-coral btn-small", "Review ATS ↗");
    atsLink.href = "applicants.html?offerId=" + offer.id;
    actions.append(atsLink);

    actionsCell.append(actions);
    row.append(titleCell, appCell, statusCell, dateCell, actionsCell);
    offersList.append(row);
  });

  if (filtered.length === 0) {
    const emptyRow = document.createElement("tr");
    const emptyCell = makeElement("td", "empty-message", "No offers match your current filters.");
    emptyCell.colSpan = 5;
    emptyRow.append(emptyCell);
    offersList.append(emptyRow);
  }

  const activeTotal = siteData.offers.filter(function (o) { return o.status === "Active"; }).length;
  const draftTotal = siteData.offers.filter(function (o) { return o.status === "Draft"; }).length;
  offersHeading.textContent = "Current PFE Postings (" + activeTotal + " Active)";
  offerCount.textContent = "Total offers: " + siteData.offers.length + " · " + draftTotal + " Draft";
}

if (searchInput) searchInput.addEventListener("input", renderOffers);
if (statusFilter) statusFilter.addEventListener("change", renderOffers);
if (deptFilter) deptFilter.addEventListener("change", renderOffers);
if (sortSelect) sortSelect.addEventListener("change", renderOffers);

renderOffers();
