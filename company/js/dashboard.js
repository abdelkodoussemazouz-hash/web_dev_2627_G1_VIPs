"use strict";

/* =====================================================
   dashboard.js - Company Dashboard Controller
   Derives live metrics from shared offers, applicants,
   agreements, and company profile storage.
   ===================================================== */

const company = loadCompanyProfile() || siteData.companies[0];
const account = siteData.accounts[0];
const offers = loadOffers();
const applicants = loadApplicants();

// 1. Display company information
document.querySelector("#company-title").textContent =
    company.fullName || (company.name + " Recruiter Portal");

document.querySelector("#company-description").textContent =
    company.tagline + " · Accreditation No. " + company.accreditationNumber;

document.querySelector("#company-city").textContent = company.city;

// 2. Display user information
document.querySelector("#user-name").textContent = account.name;
document.querySelector("#user-avatar").textContent = getInitials(account.name);

// 3. Derive & display dashboard statistics
function renderStats() {
    const activeOffersCount = offers.filter(function (offer) {
        return offer.status === "Active";
    }).length;

    const offerApplicantSum = offers.reduce(function (sum, offer) {
        return sum + (Number(offer.applicants) || 0);
    }, 0);

    const interviewsCount = applicants.filter(function (app) {
        return app.stage === "Interview Scheduled" || app.stage === "Shortlisted";
    }).length;

    const sealedFromApplicants = applicants.filter(function (app) {
        return app.stage === "Convention Sealed";
    }).length;

    const signedConventionsCount = Math.max(
        sealedFromApplicants,
        Array.isArray(siteData.agreements) ? siteData.agreements.length : 0
    );

    const baselineIncrease = (siteData.dashboardStats && siteData.dashboardStats[0])
        ? siteData.dashboardStats[0].weeklyApplicationsIncrease
        : 0;

    document.querySelector("#active-offers").textContent = activeOffersCount;
    document.querySelector("#total-applications").textContent = offerApplicantSum;
    document.querySelector("#weekly-applications").textContent =
        "+" + baselineIncrease + " this week (" + offers.length + " total offers)";
    document.querySelector("#total-interviews").textContent = interviewsCount;
    document.querySelector("#signed-conventions").textContent = signedConventionsCount;
}

// 4. Display recent applications
function renderApplications() {
    const applicationsList = document.querySelector("#recent-applications-list");
    const searchInput = document.querySelector("#dashboard-search");

    applicationsList.innerHTML = "";
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredApplications = applicants.filter(function (application) {
        const specialtyText = (application.degree + " · " + (application.specialty || "")).toLowerCase();
        return (
            application.name.toLowerCase().includes(searchText) ||
            specialtyText.includes(searchText) ||
            application.institution.toLowerCase().includes(searchText)
        );
    });

    filteredApplications.forEach(function (application, index) {
        const row = document.createElement("tr");

        const candidateCell = document.createElement("td");
        const person = document.createElement("div");
        person.classList.add("person");

        const avatar = document.createElement("div");
        avatar.classList.add("avatar", "avatar-sm");
        const avatarColors = ["bg-blue", "bg-green", "bg-amber", "bg-orange"];
        avatar.classList.add(avatarColors[index % avatarColors.length]);
        avatar.textContent = application.initials || getInitials(application.name);

        const personDetails = document.createElement("div");
        const nameLink = document.createElement("a");
        nameLink.href = "applicant-details.html?id=" + encodeURIComponent(application.id);
        nameLink.classList.add("person-name");
        nameLink.style.color = "inherit";
        nameLink.style.textDecoration = "none";
        nameLink.textContent = application.name;

        const specialty = document.createElement("p");
        specialty.classList.add("person-info");
        specialty.textContent = application.degree + " · " + (application.offerTitle || application.specialty || "");

        personDetails.append(nameLink, specialty);
        person.append(avatar, personDetails);
        candidateCell.append(person);

        const institutionCell = document.createElement("td");
        institutionCell.classList.add("institution");
        institutionCell.textContent = application.institution;

        const scoreCell = document.createElement("td");
        const scoreBadge = document.createElement("span");
        scoreBadge.classList.add("badge");
        scoreBadge.classList.add(application.matchScore >= 90 ? "badge-green" : "badge-purple");
        scoreBadge.textContent = application.matchScore + "% Match";
        scoreCell.append(scoreBadge);

        row.append(candidateCell, institutionCell, scoreCell);
        applicationsList.append(row);
    });

    if (filteredApplications.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 3;
        cell.classList.add("empty-message");
        cell.textContent = "No applications match your search.";
        row.append(cell);
        applicationsList.append(row);
    }
}

// 5. Display agreements
function renderAgreements() {
    const agreementsList = document.querySelector("#agreements-list");
    agreementsList.innerHTML = "";

    siteData.agreements.forEach(function (agreement) {
        const box = document.createElement("div");
        box.classList.add("box", "agreement");

        const title = document.createElement("h4");
        title.textContent = "Agreement #" + agreement.agreementCode;

        const status = document.createElement("p");
        status.classList.add("status");

        if (agreement.status === "Ready for Electronic Signature") {
            box.classList.add("agreement-ready");
            status.classList.add("text-green");
            status.textContent = agreement.status + " ✓";
        } else {
            status.classList.add("text-coral");
            status.textContent = agreement.status;
        }

        const intern = document.createElement("p");
        intern.classList.add("intern");
        intern.textContent = "Intern: " + agreement.intern + " (" + agreement.institution + ")";

        box.append(title, status, intern);
        agreementsList.append(box);
    });

    if (siteData.agreements.length === 0) {
        const message = document.createElement("p");
        message.classList.add("empty-message");
        message.textContent = "No conventions in progress.";
        agreementsList.append(message);
    }
}

// 6. Display recruitment campaign
function renderCampaign() {
    const campaign = siteData.campaign[0];
    if (!campaign) {
        return;
    }

    const shortlistedCount = applicants.filter(function (a) {
        return a.stage === "Shortlisted" || a.stage === "Interview Scheduled";
    }).length;

    document.querySelector("#campaign-title").textContent = campaign.title;
    document.querySelector("#campaign-message").textContent =
        shortlistedCount + " active shortlisted/interviewing candidates across " +
        offers.filter(function (o) { return o.status === "Active"; }).length +
        " open PFE missions are awaiting evaluation.";
    document.querySelector("#campaign-deadline").textContent =
        "Next deadline: " + formatSafeDate(campaign.deadline, campaign.deadline);
}

// 7. Export monthly report (simulated local download)
const exportBtn = document.querySelector("#export-report-btn");
if (exportBtn) {
    exportBtn.addEventListener("click", function () {
        const activeCount = offers.filter(function (o) { return o.status === "Active"; }).length;
        const lines = [
            "FinDZ — Monthly Recruitment Summary (Demo Export)",
            "Company: " + (company.fullName || company.name),
            "City: " + company.city,
            "Generated: " + new Date().toISOString().slice(0, 10),
            "",
            "Active Offers: " + activeCount,
            "Total Offers Stored: " + offers.length,
            "Tracked Candidates in Pipeline: " + applicants.length,
            "",
            "--- Offers ---"
        ];

        offers.forEach(function (offer) {
            lines.push(
                "- [" + offer.status + "] " + offer.title +
                " (" + offer.department + ", " + offer.location + ") — " +
                (Number(offer.applicants) || 0) + " applicants"
            );
        });

        const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "FinDZ_Company_Recruitment_Report.txt";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        showToast("Monthly recruitment report exported.", "success");
    });
}

// 8. Search functionality
const searchInput = document.querySelector("#dashboard-search");
searchInput.addEventListener("input", function () {
    renderApplications();
});

// 9. Initial render
renderStats();
renderApplications();
renderAgreements();
renderCampaign();
