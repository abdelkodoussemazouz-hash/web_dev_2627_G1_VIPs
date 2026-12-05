"use strict";

/* =====================================================
   applicant-details.js - Candidate Technical Dossier
   Loads selected applicant by ?id= and persists stage,
   electronic signature, and interview scheduling.
   ===================================================== */

const applicants = loadApplicants();
const company = loadCompanyProfile() || siteData.companies[0];

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id");
const applicant = (requestedId
    ? applicants.find(function (a) { return String(a.id) === String(requestedId); })
    : null) || applicants[0];

function saveApplicants() {
    saveToStorage(COMPANY_STORAGE_KEYS.applicants, applicants);
}

function addNotification(title, message, highlight) {
    const notifications = loadFromStorage(
        COMPANY_STORAGE_KEYS.notifications,
        Array.isArray(siteData.notifications) ? siteData.notifications.slice() : []
    );
    notifications.unshift({
        id: Date.now(),
        type: "convention",
        icon: "✓",
        iconBg: "bg-green",
        highlight: Boolean(highlight),
        title: title,
        message: message,
        time: "Just now",
        timeClass: "text-green",
        actionLabel: "View Candidate ↗",
        actionHref: "applicant-details.html?id=" + encodeURIComponent(applicant.id),
        read: false
    });
    saveToStorage(COMPANY_STORAGE_KEYS.notifications, notifications);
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
        const p = document.createElement("p");
        p.classList.add("line");
        p.textContent = "✦ " + lineText;
        cursusContainer.append(p);
    });

    const evalContainer = document.querySelector("#candidate-evaluation");
    evalContainer.innerHTML = "";
    const evalItems = Array.isArray(applicant.evaluation) ? applicant.evaluation : [];
    evalItems.forEach(function (item) {
        const p = document.createElement("p");
        p.classList.add("score-line");

        const labelSpan = document.createElement("span");
        labelSpan.textContent = item.label;

        const scoreSpan = document.createElement("span");
        scoreSpan.classList.add("score");
        scoreSpan.textContent = "Score: " + item.score;

        p.append(labelSpan, scoreSpan);
        evalContainer.append(p);
    });

    document.querySelector("#candidate-skills").textContent =
        Array.isArray(applicant.skills) ? applicant.skills.join(" · ") : "Technical dossier attached";

    document.querySelector("#agreement-stage-title").textContent = "Stage: " + (applicant.stage || "Under Review");
    document.querySelector("#agreement-code").textContent = "Ref: " + (applicant.agreementCode || "Pending Assignment");

    const agreementDetails = document.querySelector("#agreement-details");
    agreementDetails.innerHTML = "";
    const detailRows = [
        ["Candidate:", applicant.name],
        ["University:", applicant.institution],
        ["Corporate Host:", company.name + " R&D"],
        ["Stipend:", applicant.stipend || "45,000 DZD / Month"],
        ["Duration:", applicant.duration || "6 Months"],
        ["Interview:", applicant.interviewDate || "Not scheduled"]
    ];

    detailRows.forEach(function (pair) {
        const p = document.createElement("p");
        const b = document.createElement("b");
        b.textContent = pair[0] + " ";
        p.append(b, document.createTextNode(pair[1]));
        agreementDetails.append(p);
    });

    const messageLink = document.querySelector("#message-candidate-link");
    if (messageLink) {
        messageLink.href = "messages.html?applicantId=" + encodeURIComponent(applicant.id);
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
        addNotification(
            "Convention Sealed: " + applicant.name,
            "Electronic tripartite signature executed for " + applicant.institution + " (" + applicant.agreementCode + ").",
            true
        );
        renderDossier();
        showToast("Electronic signature recorded (demo).", "success");
    });
}

const shortlistBtn = document.querySelector("#shortlist-candidate-btn");
if (shortlistBtn && applicant) {
    shortlistBtn.addEventListener("click", function () {
        applicant.stage = "Shortlisted";
        saveApplicants();
        addNotification(
            "Candidate Shortlisted: " + applicant.name,
            applicant.name + " (" + applicant.institution + ") was shortlisted for " + (applicant.offerTitle || "PFE Mission") + ".",
            true
        );
        renderDossier();
        showToast(applicant.name + " marked as Shortlisted.", "success");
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
        addNotification(
            "Interview Scheduled: " + applicant.name,
            "Technical interview set for " + formatted + " (" + (applicant.offerTitle || "PFE Mission") + ").",
            false
        );
        interviewBox.hidden = true;
        renderDossier();
        showToast("Interview scheduled for " + formatted + ".", "success");
    });
}

renderDossier();
