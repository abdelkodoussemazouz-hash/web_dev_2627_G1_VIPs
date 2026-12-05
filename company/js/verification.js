"use strict";

/* =====================================================
   verification.js - Company Verification & Documents
   Displays demo verification state, document previews,
   and simulated document submissions in localStorage.
   ===================================================== */

const company = loadCompanyProfile() || siteData.companies[0];

const defaultVerificationState = {
    status: company.verificationStatus || "Verified",
    documents: Array.isArray(siteData.verificationDocuments) ? siteData.verificationDocuments : []
};

const verificationState = loadFromStorage(COMPANY_STORAGE_KEYS.verification, defaultVerificationState);

const badgeIconEl = document.querySelector("#verify-badge-icon");
const statusTitleEl = document.querySelector("#verify-status-title");
const statusSubEl = document.querySelector("#verify-status-sub");
const stateSelectEl = document.querySelector("#verify-state-select");
const pillarsEl = document.querySelector("#verification-pillars");
const stampTextEl = document.querySelector("#verify-stamp-text");
const verifyFormEl = document.querySelector("#verification-form");
const downloadSealBtn = document.querySelector("#download-seal-btn");

const docModal = document.querySelector("#doc-modal");
const docModalTitle = document.querySelector("#doc-modal-title");
const docModalBody = document.querySelector("#doc-modal-body");

function saveVerification() {
    saveToStorage(COMPANY_STORAGE_KEYS.verification, verificationState);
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
        statusSubEl.textContent = "Submitted legal files are awaiting simulated MESRS compliance review.";
        statusSubEl.style.color = "#FBBF24";
        stampTextEl.textContent = "While pending review, you can still prepare offer drafts in Post New Offer.";
    } else if (state === "Additional Information Required") {
        badgeIconEl.textContent = "!";
        badgeIconEl.classList.add("is-warning");
        statusTitleEl.textContent = "Verification Status: Additional Information Required";
        statusSubEl.textContent = "Please submit an updated tax or insurance attestation below.";
        statusSubEl.style.color = "#FDA4AF";
        stampTextEl.textContent = "Action required: upload missing documentation below to complete verification.";
    } else {
        badgeIconEl.textContent = "○";
        badgeIconEl.classList.add("is-muted");
        statusTitleEl.textContent = "Verification Status: Not Submitted";
        statusSubEl.textContent = "Submit your CNRC, NIF, and CNAS documents below to initiate review.";
        statusSubEl.style.color = "var(--muted)";
        stampTextEl.textContent = "No verification files have been submitted for review yet.";
    }
}

function openDocModal(doc) {
    docModalTitle.textContent = doc.name;
    docModalBody.innerHTML = "";

    const rows = [
        ["Document File:", doc.document],
        ["Audit / Submission Date:", formatSafeDate(doc.auditDate, doc.auditDate)],
        ["Current Status:", doc.status],
        ["Summary:", doc.summary || "Prototype legal compliance document record."],
        ["Notice:", "Simulated document record — no external government API is connected."]
    ];

    rows.forEach(function (pair) {
        const box = document.createElement("div");
        box.classList.add("box");
        const p = document.createElement("p");
        p.style.fontSize = "13.5px";
        p.style.lineHeight = "1.5";
        const b = document.createElement("b");
        b.textContent = pair[0] + " ";
        p.append(b, document.createTextNode(pair[1]));
        box.append(p);
        docModalBody.append(box);
    });

    docModal.hidden = false;
}

document.querySelectorAll("[data-close-doc]").forEach(function (el) {
    el.addEventListener("click", function () {
        docModal.hidden = true;
    });
});

function renderDocuments() {
    pillarsEl.innerHTML = "";

    verificationState.documents.forEach(function (doc) {
        const card = document.createElement("div");
        card.classList.add("pillar");
        const isPending = doc.status.toLowerCase().indexOf("pending") !== -1;
        if (isPending) {
            card.classList.add("is-pending");
        }

        const head = document.createElement("div");
        head.classList.add("pillar-head");

        const icon = document.createElement("div");
        icon.classList.add("check-small");
        icon.textContent = isPending ? "⏳" : "✓";

        const title = document.createElement("h3");
        title.textContent = doc.name;
        head.append(icon, title);

        const fileP = document.createElement("p");
        fileP.classList.add("detail");
        fileP.textContent = "Document: " + doc.document;

        const dateP = document.createElement("p");
        dateP.classList.add("detail");
        dateP.textContent = "Date: " + formatSafeDate(doc.auditDate, doc.auditDate);

        const statusP = document.createElement("p");
        statusP.classList.add("status");
        statusP.textContent = "Status: " + doc.status;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.classList.add("btn", "btn-glass", "btn-block");
        btn.textContent = "View Document Record ↗";
        btn.addEventListener("click", function () {
            openDocModal(doc);
        });

        card.append(head, fileP, dateP, statusP, btn);
        pillarsEl.append(card);
    });
}

if (stateSelectEl) {
    stateSelectEl.addEventListener("change", function () {
        verificationState.status = stateSelectEl.value;
        saveVerification();
        renderVerificationHeader();
        showToast("Demo verification status set to: " + verificationState.status, "info");
    });
}

if (verifyFormEl) {
    verifyFormEl.addEventListener("submit", function (event) {
        event.preventDefault();
        const titleVal = document.querySelector("#doc-title-input").value.trim();
        const fileVal = document.querySelector("#doc-file-input").value.trim();

        if (!titleVal || !fileVal) {
            return;
        }

        verificationState.documents.push({
            id: Date.now(),
            name: titleVal,
            document: fileVal,
            auditDate: new Date().toISOString().slice(0, 10),
            status: "Pending Review (Submitted)",
            summary: "Submitted via FinDZ Company Portal prototype for compliance review."
        });

        verificationState.status = "Pending Review";
        saveVerification();
        verifyFormEl.reset();
        renderVerificationHeader();
        renderDocuments();
        showToast("Document submitted for simulated review.", "success");
    });
}

if (downloadSealBtn) {
    downloadSealBtn.addEventListener("click", function () {
        const lines = [
            "FinDZ — Verification Summary (Prototype Demo)",
            "Organization: " + company.fullName,
            "Accreditation No.: " + company.accreditationNumber,
            "RC: " + company.commercialRegistry,
            "NIF: " + company.taxIdentificationNumber,
            "Verification Status: " + verificationState.status,
            "",
            "Documents on file:"
        ];
        verificationState.documents.forEach(function (doc) {
            lines.push("- " + doc.name + " (" + doc.document + ") — " + doc.status);
        });

        const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "FinDZ_Verification_Summary.txt";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Verification summary downloaded.", "success");
    });
}

renderVerificationHeader();
renderDocuments();
