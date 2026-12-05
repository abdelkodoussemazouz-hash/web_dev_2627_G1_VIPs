"use strict";

/* =====================================================
   verification.js - Simple Company Verification Flow
   Uses inline document summaries and localStorage.
   ===================================================== */

const company = loadCompanyProfile() || siteData.companies[0];

const defaultVerification = {
  status: company.verificationStatus || "Verified",
  documents: siteData.verificationDocuments.slice()
};

const verificationState = readStorage(COMPANY_STORAGE_KEYS.verification, defaultVerification);

const badgeIconEl = document.querySelector("#verify-badge-icon");
const statusTitleEl = document.querySelector("#verify-status-title");
const statusSubEl = document.querySelector("#verify-status-sub");
const stateSelectEl = document.querySelector("#verify-state-select");
const pillarsEl = document.querySelector("#verification-pillars");
const stampTextEl = document.querySelector("#verify-stamp-text");
const verifyFormEl = document.querySelector("#verification-form");

function saveVerification() {
  writeStorage(COMPANY_STORAGE_KEYS.verification, verificationState);
}

function renderVerificationHeader() {
  const state = verificationState.status || "Verified";
  if (stateSelectEl) {
    stateSelectEl.value = state;
  }

  badgeIconEl.classList.remove("is-pending", "is-warning", "is-muted");

  if (state === "Verified") {
    badgeIconEl.textContent = "✓";
    statusTitleEl.textContent = "Accreditation Level: National Corporate Tier A (MESRS Certified)";
    statusSubEl.textContent = "Demo Status: Verified · Compliant with Executive Decree No. 13-306";
    statusSubEl.style.color = "var(--green-light)";
    stampTextEl.textContent =
      company.name + " is represented in this prototype as verified to publish PFE internships across " +
      company.universities + " Algerian universities.";
  } else if (state === "Pending Review") {
    badgeIconEl.textContent = "⏳";
    badgeIconEl.classList.add("is-pending");
    statusTitleEl.textContent = "Verification Status: Pending Review";
    statusSubEl.textContent = "Submitted legal files are awaiting simulated review.";
    statusSubEl.style.color = "#FBBF24";
    stampTextEl.textContent = "While pending review, you can still prepare offer drafts in Post New Offer.";
  } else if (state === "Additional Information Required") {
    badgeIconEl.textContent = "!";
    badgeIconEl.classList.add("is-warning");
    statusTitleEl.textContent = "Verification Status: Additional Information Required";
    statusSubEl.textContent = "Please submit an updated tax or insurance document below.";
    statusSubEl.style.color = "#FDA4AF";
    stampTextEl.textContent = "Action required: submit missing documentation below to complete verification.";
  } else {
    badgeIconEl.textContent = "○";
    badgeIconEl.classList.add("is-muted");
    statusTitleEl.textContent = "Verification Status: Not Submitted";
    statusSubEl.textContent = "Submit your CNRC, NIF, and CNAS documents below to initiate review.";
    statusSubEl.style.color = "var(--muted)";
    stampTextEl.textContent = "No verification files have been submitted for review yet.";
  }
}

function renderDocuments() {
  pillarsEl.innerHTML = "";

  verificationState.documents.forEach(function (doc) {
    const card = makeElement("div", "pillar");
    const isPending = doc.status.toLowerCase().indexOf("pending") !== -1;
    if (isPending) {
      card.classList.add("is-pending");
    }

    const head = makeElement("div", "pillar-head");
    head.append(
      makeElement("div", "check-small", isPending ? "⏳" : "✓"),
      makeElement("h3", "", doc.name)
    );

    const fileP = makeElement("p", "detail", "Document: " + doc.document);
    const dateP = makeElement("p", "detail", "Date: " + formatSafeDate(doc.auditDate, doc.auditDate));
    const statusP = makeElement("p", "status", "Status: " + doc.status);

    const summaryBox = makeElement(
      "p",
      "doc-summary",
      (doc.summary || "Prototype legal compliance record.") + " (Demo simulation — no live government API)"
    );
    summaryBox.hidden = true;

    const btn = makeElement("button", "btn btn-glass btn-block btn-small", "View Details");
    btn.type = "button";
    btn.addEventListener("click", function () {
      summaryBox.hidden = !summaryBox.hidden;
      btn.textContent = summaryBox.hidden ? "View Details" : "Hide Details";
    });

    card.append(head, fileP, dateP, statusP, summaryBox, btn);
    pillarsEl.append(card);
  });
}

if (stateSelectEl) {
  stateSelectEl.addEventListener("change", function () {
    verificationState.status = stateSelectEl.value;
    saveVerification();
    renderVerificationHeader();
    showStatus("#verify-status-banner", "Demo verification state updated to: " + verificationState.status, "info");
  });
}

if (verifyFormEl) {
  verifyFormEl.addEventListener("submit", function (event) {
    event.preventDefault();
    const titleVal = document.querySelector("#doc-title-input").value.trim();
    const fileVal = document.querySelector("#doc-file-input").value.trim();

    if (!titleVal || !fileVal) {
      showStatus("#verify-status-banner", "Please enter both a document type and filename.", "error");
      return;
    }

    verificationState.documents.push({
      id: Date.now(),
      name: titleVal,
      document: fileVal,
      auditDate: new Date().toISOString().slice(0, 10),
      status: "Pending Review (Submitted)",
      summary: "Submitted locally in the FinDZ prototype."
    });

    verificationState.status = "Pending Review";
    saveVerification();
    verifyFormEl.reset();
    renderVerificationHeader();
    renderDocuments();
    showStatus("#verify-status-banner", "Document submitted for simulated review.", "success");
  });
}

renderVerificationHeader();
renderDocuments();
