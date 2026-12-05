"use strict";

/* =====================================================
   offers.js - Offers Management Controller
   Reads/writes shared offers storage, supports search,
   status/department filters, sorting, preview modal,
   editing in create-offer.html, and status changes.
   ===================================================== */

loadOffers();

const offersList = document.querySelector("#offers-list");
const offersHeading = document.querySelector("#offers-heading");
const offerCount = document.querySelector("#offer-count");

const searchInput = document.querySelector("#offer-search");
const deptFilter = document.querySelector("#dept-filter");
const statusFilter = document.querySelector("#status-filter");
const sortSelect = document.querySelector("#offer-sort");

const modal = document.querySelector("#offer-modal");
const modalStatus = document.querySelector("#modal-offer-status");
const modalTitle = document.querySelector("#modal-offer-title");
const modalMeta = document.querySelector("#modal-offer-meta");
const modalBody = document.querySelector("#modal-offer-body");
const modalEditLink = document.querySelector("#modal-edit-link");
const modalAtsLink = document.querySelector("#modal-ats-link");

function saveOffers() {
    saveToStorage(COMPANY_STORAGE_KEYS.offers, siteData.offers);
}

function getStatusBadgeClass(status) {
    if (status === "Active") {
        return "badge-green";
    }
    if (status === "Draft") {
        return "badge-purple";
    }
    if (status === "Closed") {
        return "badge-amber";
    }
    return "badge-muted";
}

function getStatusLabel(status) {
    if (status === "Active") {
        return "Active · Open";
    }
    return status || "Draft";
}

function populateDepartmentFilter() {
    if (!deptFilter) {
        return;
    }
    const previousValue = deptFilter.value || "All";
    const departments = [];

    siteData.offers.forEach(function (offer) {
        if (offer.department && departments.indexOf(offer.department) === -1) {
            departments.push(offer.department);
        }
    });

    deptFilter.innerHTML = "";
    const allOption = document.createElement("option");
    allOption.value = "All";
    allOption.textContent = "All Departments";
    deptFilter.append(allOption);

    departments.sort().forEach(function (dept) {
        const opt = document.createElement("option");
        opt.value = dept;
        opt.textContent = dept;
        deptFilter.append(opt);
    });

    deptFilter.value = departments.indexOf(previousValue) !== -1 ? previousValue : "All";
}

function openOfferModal(offer) {
    if (!modal) {
        return;
    }
    modalStatus.className = "badge " + getStatusBadgeClass(offer.status);
    modalStatus.textContent = getStatusLabel(offer.status);
    modalTitle.textContent = offer.title || "Untitled Offer";

    const stipendAmount = Number(offer.stipend) || 0;
    modalMeta.textContent =
        (offer.department || "General") + " · " +
        (offer.location || "Algeria") + " · " +
        stipendAmount.toLocaleString("en-US") + " " + (offer.currency || "DZD") + "/mo";

    modalBody.innerHTML = "";
    const fields = [
        { label: "MISSION OBJECTIVES", value: offer.mission || "Not specified yet." },
        { label: "DEGREE & SPECIALTY", value: [offer.degree, offer.specialty].filter(Boolean).join(" · ") || "Not specified" },
        { label: "REQUIRED SKILLS", value: offer.skills || "Not specified" },
        { label: "ELIGIBLE UNIVERSITIES", value: offer.universities || "All accredited Algerian universities" },
        {
            label: "SCHEDULE & CONDITIONS",
            value:
                "Duration: " + (offer.duration || "TBD") +
                " · Start: " + formatSafeDate(offer.startDate, "TBD") +
                " · Deadline: " + formatSafeDate(offer.deadline, "No deadline")
        },
        {
            label: "INSURANCE & ACCOMMODATION",
            value: [offer.insurance, offer.accommodation, offer.agreement ? "Convention: " + offer.agreement : ""].filter(Boolean).join(" · ") || "Standard Executive Decree 13-306"
        }
    ];

    fields.forEach(function (field) {
        const box = document.createElement("div");
        box.classList.add("offer-detail-box");

        const lbl = document.createElement("p");
        lbl.classList.add("offer-detail-label");
        lbl.textContent = field.label;

        const txt = document.createElement("p");
        txt.classList.add("offer-detail-text");
        txt.textContent = field.value;

        box.append(lbl, txt);
        modalBody.append(box);
    });

    modalEditLink.href = "create-offer.html?edit=" + encodeURIComponent(offer.id);
    modalAtsLink.href = "applicants.html?offerId=" + encodeURIComponent(offer.id);
    modal.hidden = false;
}

function closeOfferModal() {
    if (modal) {
        modal.hidden = true;
    }
}

document.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeOfferModal);
});

function createActionButton(label, extraClass, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("btn", extraClass, "btn-small");
    button.textContent = label;
    button.addEventListener("click", onClick);
    return button;
}

function updateOfferStatus(offer, nextStatus) {
    offer.status = nextStatus;
    saveOffers();
    renderOffers();
    showToast("Offer status updated to " + nextStatus + ".", "success");
}

function sortOffers(list) {
    const mode = sortSelect ? sortSelect.value : "deadline";
    return list.slice().sort(function (a, b) {
        if (mode === "applicants") {
            return (Number(b.applicants) || 0) - (Number(a.applicants) || 0);
        }
        if (mode === "stipend") {
            return (Number(b.stipend) || 0) - (Number(a.stipend) || 0);
        }
        if (mode === "title") {
            return (a.title || "").localeCompare(b.title || "");
        }
        const dateA = a.deadline || "9999-12-31";
        const dateB = b.deadline || "9999-12-31";
        return dateA.localeCompare(dateB);
    });
}

function renderOffers() {
    populateDepartmentFilter();
    offersList.innerHTML = "";

    const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedStatus = statusFilter ? statusFilter.value : "All";
    const selectedDept = deptFilter ? deptFilter.value : "All";

    const filteredOffers = sortOffers(siteData.offers.filter(function (offer) {
        const title = (offer.title || "").toLowerCase();
        const dept = (offer.department || "").toLowerCase();
        const loc = (offer.location || "").toLowerCase();

        const matchesSearch =
            title.includes(searchText) ||
            dept.includes(searchText) ||
            loc.includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            offer.status === selectedStatus;

        const matchesDept =
            selectedDept === "All" ||
            offer.department === selectedDept;

        return matchesSearch && matchesStatus && matchesDept;
    }));

    filteredOffers.forEach(function (offer) {
        const row = document.createElement("tr");
        row.classList.add("offer-row");
        row.dataset.id = offer.id;

        // Title & details
        const titleCell = document.createElement("td");
        const title = document.createElement("p");
        title.classList.add("offer-title");
        title.textContent = offer.title || "Untitled Draft";

        const stipendAmount = Number(offer.stipend) || 0;
        const department = document.createElement("p");
        department.classList.add("offer-dept", "text-coral");
        department.textContent =
            (offer.department || "Unassigned Dept") + " · " +
            (offer.location || "Algeria") + " · " +
            stipendAmount.toLocaleString("en-US") + " " +
            (offer.currency || "DZD") + "/mo";

        titleCell.append(title, department);
        if (offer.degree || offer.specialty) {
            const metaSub = document.createElement("p");
            metaSub.classList.add("offer-meta-sub");
            metaSub.textContent = [offer.degree, offer.specialty].filter(Boolean).join(" · ");
            titleCell.append(metaSub);
        }

        // Applicants count
        const applicantsCell = document.createElement("td");
        applicantsCell.classList.add("offer-count");
        applicantsCell.textContent =
            (Number(offer.applicants) || 0) + " Candidates (" +
            (Number(offer.shortlisted) || 0) + " Shortlisted)";

        // Status badge
        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.classList.add("offer-status", "badge", getStatusBadgeClass(offer.status));
        status.textContent = getStatusLabel(offer.status);
        statusCell.append(status);

        // Deadline
        const dateCell = document.createElement("td");
        dateCell.classList.add("offer-date");
        dateCell.textContent = formatSafeDate(offer.deadline, "No deadline");

        // Actions
        const actionsCell = document.createElement("td");
        actionsCell.classList.add("right");

        const actionGroup = document.createElement("div");
        actionGroup.classList.add("offer-actions");

        const viewBtn = createActionButton("View", "btn-glass", function () {
            openOfferModal(offer);
        });

        const editLink = document.createElement("a");
        editLink.href = "create-offer.html?edit=" + encodeURIComponent(offer.id);
        editLink.classList.add("btn", "btn-glass", "btn-small");
        editLink.textContent = "Edit";

        actionGroup.append(viewBtn, editLink);

        if (offer.status === "Active") {
            actionGroup.append(
                createActionButton("Pause", "btn-glass", function () {
                    updateOfferStatus(offer, "Draft");
                }),
                createActionButton("Close", "btn-glass", function () {
                    updateOfferStatus(offer, "Closed");
                })
            );
        } else if (offer.status === "Draft") {
            actionGroup.append(
                createActionButton("Publish", "btn-glass", function () {
                    updateOfferStatus(offer, "Active");
                })
            );
        } else if (offer.status === "Closed") {
            actionGroup.append(
                createActionButton("Reopen", "btn-glass", function () {
                    updateOfferStatus(offer, "Active");
                }),
                createActionButton("Archive", "btn-glass", function () {
                    updateOfferStatus(offer, "Archived");
                })
            );
        } else if (offer.status === "Archived") {
            actionGroup.append(
                createActionButton("Restore", "btn-glass", function () {
                    updateOfferStatus(offer, "Draft");
                })
            );
        }

        const deleteBtn = createActionButton("Delete", "btn-glass", function () {
            const confirmed = confirm("Are you sure you want to delete \"" + (offer.title || "this offer") + "\"?");
            if (confirmed) {
                siteData.offers = siteData.offers.filter(function (item) {
                    return String(item.id) !== String(offer.id);
                });
                saveOffers();
                renderOffers();
                showToast("Offer deleted.", "info");
            }
        });

        const reviewLink = document.createElement("a");
        reviewLink.href = "applicants.html?offerId=" + encodeURIComponent(offer.id);
        reviewLink.classList.add("btn", "btn-coral", "btn-small");
        reviewLink.textContent = "Review ATS ↗";

        actionGroup.append(deleteBtn, reviewLink);
        actionsCell.append(actionGroup);

        row.append(titleCell, applicantsCell, statusCell, dateCell, actionsCell);
        offersList.append(row);
    });

    if (filteredOffers.length === 0) {
        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");
        emptyCell.colSpan = 5;
        emptyCell.classList.add("empty-message");
        emptyCell.textContent = siteData.offers.length === 0
            ? "No offers yet. Click '+ Publish New PFE Offer' to create your first listing."
            : "No offers match your current filters.";
        emptyRow.append(emptyCell);
        offersList.append(emptyRow);
    }

    const activeOffers = siteData.offers.filter(function (offer) {
        return offer.status === "Active";
    }).length;

    const draftOffers = siteData.offers.filter(function (offer) {
        return offer.status === "Draft";
    }).length;

    offersHeading.textContent = "Current PFE Postings (" + activeOffers + " Active)";
    offerCount.textContent = "Total offers: " + siteData.offers.length + " · " + draftOffers + " Draft";
}

if (searchInput) {
    searchInput.addEventListener("input", renderOffers);
}
if (statusFilter) {
    statusFilter.addEventListener("change", renderOffers);
}
if (deptFilter) {
    deptFilter.addEventListener("change", renderOffers);
}
if (sortSelect) {
    sortSelect.addEventListener("change", renderOffers);
}

renderOffers();
