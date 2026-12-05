"use strict";

/* =====================================================
   applicants.js - Applicants ATS Directory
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
  writeStorage(COMPANY_STORAGE_KEYS.applicants, applicants);
}

function populateOfferFilter() {
  offerFilter.innerHTML = "";
  const allOpt = makeElement("option", "", "All Offers");
  allOpt.value = "All";
  offerFilter.append(allOpt);

  offers.forEach(function (offer) {
    const opt = makeElement("option", "", offer.title);
    opt.value = String(offer.id);
    offerFilter.append(opt);
  });

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("offerId");
  if (requestedId) {
    const exists = Array.from(offerFilter.options).some(function (opt) {
      return opt.value === requestedId;
    });
    if (exists) {
      offerFilter.value = requestedId;
    }
  }
}

function updateHeadingStats() {
  const advancedCount = applicants.filter(function (a) {
    return a.stage === "Shortlisted" ||
      a.stage === "Interview Scheduled" ||
      a.stage === "Convention Sealed" ||
      a.stage === "Accepted";
  }).length;

  headingEl.textContent =
    "Applicants Pipeline (" + applicants.length + " Total · " + advancedCount + " Shortlisted / Advanced)";
}

function createApplicantRow(applicant, index) {
  const row = makeElement("tr", "applicant-row");

  // Candidate cell
  const candidateCell = document.createElement("td");
  const person = makeElement("div", "person");
  const colors = ["bg-blue", "bg-green", "bg-amber", "bg-orange"];
  const avatar = makeElement(
    "div",
    "avatar avatar-md " + colors[index % colors.length],
    applicant.initials || getInitials(applicant.name)
  );

  const info = document.createElement("div");
  info.append(
    makeElement("p", "person-name", applicant.name),
    makeElement("p", "offer-ref", "Applied: " + (applicant.offerTitle || "PFE Opportunity"))
  );
  person.append(avatar, info);
  candidateCell.append(person);

  // Degree & Faculty cell
  const faculty = makeElement("td", "faculty");
  faculty.append(
    makeElement("p", "degree text-coral", applicant.degree),
    makeElement("p", "", applicant.institution + (applicant.academicResult ? " · " + applicant.academicResult : ""))
  );

  // Match score cell
  const scoreCell = document.createElement("td");
  const badgeClass = applicant.matchScore >= 90 ? "badge badge-green" : "badge badge-purple";
  scoreCell.append(makeElement("span", badgeClass, applicant.matchScore + "% Match"));

  // Stage dropdown cell
  const stageCell = document.createElement("td");
  const stageSelect = makeElement("select", "stage-select");
  stageSelect.setAttribute("aria-label", "Stage for " + applicant.name);

  STAGES.forEach(function (stage) {
    const opt = makeElement("option", "", stage);
    opt.value = stage;
    stageSelect.append(opt);
  });
  stageSelect.value = applicant.stage || "Under Review";

  stageSelect.addEventListener("change", function () {
    applicant.stage = stageSelect.value;
    saveApplicants();
    updateHeadingStats();
    addCompanyNotification(
      "application",
      "Applicant Status: " + applicant.name + " → " + applicant.stage,
      (applicant.offerTitle || "PFE Mission") + " (" + applicant.institution + ")",
      "View Candidate ↗",
      "applicant-details.html?id=" + applicant.id,
      applicant.stage === "Shortlisted" || applicant.stage === "Accepted"
    );
    showStatus("#applicants-status", applicant.name + " moved to " + applicant.stage + ".", "success");
  });
  stageCell.append(stageSelect);

  // Actions cell
  const actionCell = makeElement("td", "right");
  const actions = makeElement("div", "applicant-actions");

  if (applicant.stage === "Under Review") {
    const shortlistBtn = makeElement("button", "btn btn-glass btn-small", "Shortlist");
    shortlistBtn.type = "button";
    shortlistBtn.addEventListener("click", function () {
      applicant.stage = "Shortlisted";
      saveApplicants();
      addCompanyNotification(
        "application",
        "Candidate Shortlisted: " + applicant.name,
        applicant.name + " (" + applicant.institution + ") was shortlisted.",
        "View Candidate ↗",
        "applicant-details.html?id=" + applicant.id,
        true
      );
      render();
      showStatus("#applicants-status", applicant.name + " shortlisted.", "success");
    });
    actions.append(shortlistBtn);
  }

  const link = makeElement("a", "btn btn-coral btn-small", "View Candidate ↗");
  link.href = "applicant-details.html?id=" + applicant.id;
  actions.append(link);
  actionCell.append(actions);

  row.append(candidateCell, faculty, scoreCell, stageCell, actionCell);
  return row;
}

function render() {
  const query = searchInput ? searchInput.value : "";
  const selectedOffer = offerFilter ? offerFilter.value : "All";
  const selectedStage = stageFilter ? stageFilter.value : "All";

  const filtered = applicants.filter(function (applicant) {
    const skillsText = Array.isArray(applicant.skills) ? applicant.skills.join(" ") : "";
    const searchTarget = [
      applicant.name,
      applicant.degree,
      applicant.institution,
      applicant.offerTitle || "",
      skillsText,
      String(applicant.matchScore)
    ].join(" ");

    const okSearch = matchesSearch(searchTarget, query);
    const okOffer = selectedOffer === "All" || String(applicant.offerId) === String(selectedOffer);
    const okStage = selectedStage === "All" || applicant.stage === selectedStage;
    return okSearch && okOffer && okStage;
  });

  applicantList.innerHTML = "";

  filtered.forEach(function (applicant, index) {
    applicantList.append(createApplicantRow(applicant, index));
  });

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = makeElement("td", "empty-message", "No applicants match your filters.");
    cell.colSpan = 5;
    row.append(cell);
    applicantList.append(row);
  }

  updateHeadingStats();
}

populateOfferFilter();
if (searchInput) searchInput.addEventListener("input", render);
if (offerFilter) offerFilter.addEventListener("change", render);
if (stageFilter) stageFilter.addEventListener("change", render);

render();
