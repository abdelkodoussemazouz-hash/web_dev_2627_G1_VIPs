"use strict";

/* =====================================================
   applicant-details.js - Candidate Technical Dossier
   ===================================================== */

const applicants = loadApplicants();
const company = loadCompanyProfile() || siteData.companies[0];

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id");
const applicant = (requestedId
  ? applicants.find(function (a) { return String(a.id) === String(requestedId); })
  : null) || applicants[0];

function saveApplicants() {
  writeStorage(COMPANY_STORAGE_KEYS.applicants, applicants);
}

function renderDossier() {
  if (!applicant) {
    return;
  }

  document.querySelector("#candidate-topbar-sub").textContent =
    applicant.name + " · " + applicant.degree + " (" + applicant.institution + ") · Match Score: " + applicant.matchScore + "%";

  document.querySelector("#candidate-avatar").textContent = applicant.initials || getInitials(applicant.name);
  document.querySelector("#candidate-name").textContent = applicant.name;
  document.querySelector("#candidate-degree").textContent = applicant.degree + " · " + applicant.institution;
  document.querySelector("#candidate-rank").textContent = applicant.academicResult || "Verified Academic Dossier";
  document.querySelector("#candidate-offer-meta").textContent =
    "Applied Offer: " + (applicant.offerTitle || "PFE Mission") +
    (applicant.appliedDate ? " · Applied " + formatSafeDate(applicant.appliedDate) : "");

  const cursusContainer = document.querySelector("#candidate-cursus");
  cursusContainer.innerHTML = "";
  const cursusItems = Array.isArray(applicant.cursus) && applicant.cursus.length > 0
    ? applicant.cursus
    : [applicant.degree + " — " + applicant.institution];

  cursusItems.forEach(function (lineText) {
    cursusContainer.append(makeElement("p", "line", "✦ " + lineText));
  });

  const evalContainer = document.querySelector("#candidate-evaluation");
  evalContainer.innerHTML = "";
  const evalItems = Array.isArray(applicant.evaluation) ? applicant.evaluation : [];
  evalItems.forEach(function (item) {
    const p = makeElement("p", "score-line");
    p.append(
      makeElement("span", "", item.label),
      makeElement("span", "score", "Score: " + item.score)
    );
    evalContainer.append(p);
  });

  document.querySelector("#candidate-skills").textContent =
    Array.isArray(applicant.skills) ? applicant.skills.join(" · ") : "Technical dossier attached";

  document.querySelector("#agreement-stage-title").textContent = "Stage: " + (applicant.stage || "Under Review");
  document.querySelector("#agreement-code").textContent = "Ref: " + (applicant.agreementCode || "Pending Assignment");

  const agreementDetails = document.querySelector("#agreement-details");
  agreementDetails.innerHTML = "";
  const rows = [
    ["Candidate:", applicant.name],
    ["University:", applicant.institution],
    ["Corporate Host:", company.name + " R&D"],
    ["Stipend:", applicant.stipend || "45,000 DZD / Month"],
    ["Duration:", applicant.duration || "6 Months"],
    ["Interview:", applicant.interviewDate || "Not scheduled"]
  ];

  rows.forEach(function (pair) {
    const p = document.createElement("p");
    p.append(makeElement("b", "", pair[0] + " "), document.createTextNode(pair[1]));
    agreementDetails.append(p);
  });

  const messageLink = document.querySelector("#message-candidate-link");
  if (messageLink) {
    messageLink.href = "messages.html?applicantId=" + applicant.id;
  }

  const sealBtn = document.querySelector("#seal-signature-btn");
  if (sealBtn) {
    sealBtn.textContent = applicant.stage === "Convention Sealed"
      ? "Convention Electronically Sealed ✓"
      : "Execute Electronic Signature ↗";
  }
}

const sealBtn = document.querySelector("#seal-signature-btn");
if (sealBtn && applicant) {
  sealBtn.addEventListener("click", function () {
    applicant.stage = "Convention Sealed";
    if (!applicant.agreementCode || applicant.agreementCode.indexOf("DZ-SH-") === -1) {
      applicant.agreementCode = "DZ-SH-2026-" + String(applicant.id).padStart(4, "0");
    }
    saveApplicants();
    sealAgreementForApplicant(applicant, applicant.agreementCode);
    addCompanyNotification(
      "convention",
      "Convention Sealed: " + applicant.name,
      "Electronic signature executed for " + applicant.institution + " (" + applicant.agreementCode + ").",
      "View Candidate ↗",
      "applicant-details.html?id=" + applicant.id,
      true
    );
    renderDossier();
    showStatus("#details-status", "Electronic signature recorded for " + applicant.name + " (demo).", "success");
  });
}

const shortlistBtn = document.querySelector("#shortlist-candidate-btn");
if (shortlistBtn && applicant) {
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
    renderDossier();
    showStatus("#details-status", applicant.name + " marked as Shortlisted.", "success");
  });
}

const toggleInterviewBtn = document.querySelector("#toggle-interview-btn");
const interviewBox = document.querySelector("#interview-box");
const interviewForm = document.querySelector("#interview-form");

if (toggleInterviewBtn && interviewBox) {
  toggleInterviewBtn.addEventListener("click", function () {
    interviewBox.hidden = !interviewBox.hidden;
  });
}

if (interviewForm && applicant) {
  interviewForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const dtInput = document.querySelector("#interview-datetime");
    if (!dtInput || !dtInput.value) {
      return;
    }
    const formatted = dtInput.value.replace("T", " · ");
    applicant.interviewDate = formatted;
    applicant.stage = "Interview Scheduled";
    saveApplicants();
    addCompanyNotification(
      "application",
      "Interview Scheduled: " + applicant.name,
      "Technical interview set for " + formatted + ".",
      "View Candidate ↗",
      "applicant-details.html?id=" + applicant.id,
      false
    );
    interviewBox.hidden = true;
    renderDossier();
    showStatus("#details-status", "Interview scheduled for " + formatted + ".", "success");
  });
}

renderDossier();
