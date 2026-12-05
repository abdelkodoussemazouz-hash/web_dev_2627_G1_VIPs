"use strict";

/* =====================================================
   applicants.js - Applicants ATS Directory Controller
   Supports search, offer filter (?offerId=), stage
   filter, shortlisting/status updates, and detail links.
   ===================================================== */

const applicantList = document.querySelector("#applicant-list");
const searchInput = document.querySelector("#applicant-search");
const offerFilter = document.querySelector("#offer-filter");
const stageFilter = document.querySelector("#stage-filter");
const headingEl = document.querySelector("#applicants-heading");

const applicants = loadApplicants();
const offers = loadOffers();

const STAGES = [
    "Under Review",
    "Shortlisted",
    "Interview Scheduled",
    "Convention Sealed",
    "Accepted",
    "Rejected"
];

function saveApplicants() {
    saveToStorage(COMPANY_STORAGE_KEYS.applicants, applicants);
}

function populateOfferFilter() {
    if (!offerFilter) {
        return;
    }
    offerFilter.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "All";
    allOption.textContent = "All Offers";
    offerFilter.append(allOption);

    offers.forEach(function (offer) {
        const opt = document.createElement("option");
        opt.value = String(offer.id);
        opt.textContent = offer.title;
        offerFilter.append(opt);
    });

    const params = new URLSearchParams(window.location.search);
    const requestedOfferId = params.get("offerId");
    if (requestedOfferId) {
        const exists = Array.from(offerFilter.options).some(function (opt) {
            return opt.value === requestedOfferId;
        });
        if (exists) {
            offerFilter.value = requestedOfferId;
        }
    }
}

function updateHeadingStats() {
    const shortlistedCount = applicants.filter(function (a) {
        return a.stage === "Shortlisted" ||
            a.stage === "Interview Scheduled" ||
            a.stage === "Convention Sealed" ||
            a.stage === "Accepted";
    }).length;

    headingEl.textContent =
        "Applicants Pipeline (" + applicants.length + " Total · " + shortlistedCount + " Shortlisted / Advanced)";
}

function pushStatusNotification(applicant, newStage) {
    const notifications = loadFromStorage(
        COMPANY_STORAGE_KEYS.notifications,
        Array.isArray(siteData.notifications) ? siteData.notifications.slice() : []
    );
    notifications.unshift({
        id: Date.now(),
        type: "application",
        icon: "✓",
        iconBg: "bg-blue",
        highlight: newStage === "Shortlisted" || newStage === "Accepted",
        title: "Applicant Status Updated: " + applicant.name + " → " + newStage,
        message: (applicant.offerTitle || "PFE Mission") + " (" + applicant.institution + ")",
        time: "Just now",
        timeClass: "text-blue",
        actionLabel: "View Candidate ↗",
        actionHref: "applicant-details.html?id=" + encodeURIComponent(applicant.id),
        read: false
    });
    saveToStorage(COMPANY_STORAGE_KEYS.notifications, notifications);
}

function createApplicantRow(applicant, index) {
    const row = document.createElement("tr");
    row.classList.add("applicant-row");
    row.dataset.id = applicant.id;

    // Candidate & Offer cell
    const candidateCell = document.createElement("td");
    const person = document.createElement("div");
    person.classList.add("person");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar", "avatar-md");
    const colors = ["bg-blue", "bg-green", "bg-amber", "bg-orange"];
    avatar.classList.add(colors[index % colors.length]);
    avatar.textContent = applicant.initials || getInitials(applicant.name);

    const info = document.createElement("div");
    const name = document.createElement("p");
    name.classList.add("person-name");
    name.textContent = applicant.name;

    const offerRef = document.createElement("p");
    offerRef.classList.add("offer-ref");
    offerRef.textContent = "Applied: " + (applicant.offerTitle || "PFE Opportunity");

    info.append(name, offerRef);
    person.append(avatar, info);
    candidateCell.append(person);

    // Degree & Faculty cell
    const faculty = document.createElement("td");
    faculty.classList.add("faculty");

    const degree = document.createElement("p");
    degree.classList.add("degree", "text-coral");
    degree.textContent = applicant.degree;

    const inst = document.createElement("p");
    inst.textContent = applicant.institution + (applicant.academicResult ? " · " + applicant.academicResult : "");
    faculty.append(degree, inst);

    // Match Score cell
    const scoreCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.classList.add("badge", applicant.matchScore >= 90 ? "badge-green" : "badge-purple");
    badge.textContent = applicant.matchScore + "% Match";
    scoreCell.append(badge);

    // Stage dropdown cell
    const stageCell = document.createElement("td");
    const stageSelect = document.createElement("select");
    stageSelect.classList.add("stage-select");
    stageSelect.setAttribute("aria-label", "Stage for " + applicant.name);

    STAGES.forEach(function (stageOption) {
        const opt = document.createElement("option");
        opt.value = stageOption;
        opt.textContent = stageOption;
        stageSelect.append(opt);
    });
    stageSelect.value = applicant.stage || "Under Review";

    stageSelect.addEventListener("change", function () {
        applicant.stage = stageSelect.value;
        saveApplicants();
        updateHeadingStats();
        pushStatusNotification(applicant, applicant.stage);
        showToast(applicant.name + " moved to " + applicant.stage + ".", "success");
    });

    stageCell.append(stageSelect);

    // Action cell
    const actionCell = document.createElement("td");
    actionCell.classList.add("right");
    const actions = document.createElement("div");
    actions.classList.add("applicant-actions");

    if (applicant.stage !== "Shortlisted" && applicant.stage !== "Convention Sealed" && applicant.stage !== "Accepted") {
        const shortlistBtn = document.createElement("button");
        shortlistBtn.type = "button";
        shortlistBtn.classList.add("btn", "btn-glass", "btn-small");
        shortlistBtn.textContent = "Shortlist";
        shortlistBtn.addEventListener("click", function () {
            applicant.stage = "Shortlisted";
            saveApplicants();
            pushStatusNotification(applicant, "Shortlisted");
            render();
            showToast(applicant.name + " shortlisted.", "success");
        });
        actions.append(shortlistBtn);
    }

    const link = document.createElement("a");
    link.href = "applicant-details.html?id=" + encodeURIComponent(applicant.id);
    link.classList.add("btn", "btn-coral", "btn-small");
    link.textContent = "View Candidate ↗";

    actions.append(link);
    actionCell.append(actions);

    row.append(candidateCell, faculty, scoreCell, stageCell, actionCell);
    return row;
}

function render() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedOffer = offerFilter ? offerFilter.value : "All";
    const selectedStage = stageFilter ? stageFilter.value : "All";

    const filteredApplicants = applicants.filter(function (applicant) {
        const skillsText = Array.isArray(applicant.skills) ? applicant.skills.join(" ").toLowerCase() : "";
        const matchesQuery =
            applicant.name.toLowerCase().includes(query) ||
            applicant.degree.toLowerCase().includes(query) ||
            applicant.institution.toLowerCase().includes(query) ||
            (applicant.offerTitle || "").toLowerCase().includes(query) ||
            skillsText.includes(query) ||
            String(applicant.matchScore).includes(query);

        const matchesOffer =
            selectedOffer === "All" ||
            String(applicant.offerId) === String(selectedOffer);

        const matchesStage =
            selectedStage === "All" ||
            applicant.stage === selectedStage;

        return matchesQuery && matchesOffer && matchesStage;
    });

    applicantList.textContent = "";

    filteredApplicants.forEach(function (applicant, index) {
        applicantList.append(createApplicantRow(applicant, index));
    });

    if (filteredApplicants.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.classList.add("empty-message");
        cell.textContent = "No applicants match the current filters.";
        row.append(cell);
        applicantList.append(row);
    }

    updateHeadingStats();
}

populateOfferFilter();
if (searchInput) {
    searchInput.addEventListener("input", render);
}
if (offerFilter) {
    offerFilter.addEventListener("change", render);
}
if (stageFilter) {
    stageFilter.addEventListener("change", render);
}

render();
