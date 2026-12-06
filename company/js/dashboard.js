"use strict";

/* =====================================================
   dashboard.js - Simple Company Dashboard Controller
   ===================================================== */

const company = loadCompanyProfile() || siteData.companies[0];
const account = siteData.accounts[0];
const offers = loadOffers();
const applicants = loadApplicants();
const agreements = loadAgreements();

// 1. Display company & user information
document.querySelector("#company-title").textContent =
  company.fullName || (company.name + " Recruiter Portal");

document.querySelector("#company-description").textContent =
  company.tagline + " · Accreditation No. " + company.accreditationNumber;

document.querySelector("#company-city").textContent = company.city;
document.querySelector("#user-name").textContent = account.name;
document.querySelector("#user-avatar").textContent = getInitials(account.name);

// 2. Display live recruitment statistics
function renderStats() {
  const activeOffersCount = offers.filter(function (offer) {
    return offer.status === "Active";
  }).length;

  const totalApplicants = applicants.length;

  const interviewsCount = applicants.filter(function (app) {
    return app.stage === "Interview Scheduled" || app.stage === "Shortlisted";
  }).length;

  const sealedCount = agreements.filter(function (ag) {
    return ag.status === "Electronically Sealed" || ag.status === "Ready for Electronic Signature";
  }).length;

  const weeklyIncrease = siteData.campaign[0]
    ? siteData.campaign[0].weeklyApplicationsIncrease
    : 0;

  document.querySelector("#active-offers").textContent = activeOffersCount;
  document.querySelector("#total-applications").textContent = totalApplicants;
  document.querySelector("#weekly-applications").textContent =
    "+" + weeklyIncrease + " this week (" + offers.length + " total offers)";
  document.querySelector("#total-interviews").textContent = interviewsCount;
  document.querySelector("#signed-conventions").textContent = sealedCount;
}

// 3. Display recent applications with search
function renderApplications() {
  const applicationsList = document.querySelector("#recent-applications-list");
  const searchInput = document.querySelector("#dashboard-search");

  applicationsList.innerHTML = "";
  const query = searchInput.value;

  const sorted = applicants.slice().sort(function (a, b) {
    return (b.appliedDate || "").localeCompare(a.appliedDate || "");
  });

  const filtered = sorted.filter(function (app) {
    const details = app.degree + " " + (app.offerTitle || "") + " " + app.institution;
    return matchesSearch(app.name + " " + details, query);
  }).slice(0, 5);

  filtered.forEach(function (app, index) {
    const row = document.createElement("tr");

    const candidateCell = document.createElement("td");
    const person = makeElement("div", "person");

    const colors = ["bg-blue", "bg-green", "bg-amber", "bg-orange"];
    const avatar = makeElement(
      "div",
      "avatar avatar-sm " + colors[index % colors.length],
      app.initials || getInitials(app.name)
    );

    const details = document.createElement("div");
    const nameLink = makeElement("a", "person-name", app.name);
    nameLink.href = "applicant-details.html?id=" + app.id;
    nameLink.style.color = "inherit";
    nameLink.style.textDecoration = "none";

    const info = makeElement(
      "p",
      "person-info",
      app.degree + " · " + (app.offerTitle || app.specialty || "")
    );

    details.append(nameLink, info);
    person.append(avatar, details);
    candidateCell.append(person);

    const instCell = makeElement("td", "institution", app.institution);

    const scoreCell = document.createElement("td");
    const badgeClass = app.matchScore >= 90 ? "badge badge-green" : "badge badge-purple";
    const scoreBadge = makeElement("span", badgeClass, app.matchScore + "% Match");
    scoreCell.append(scoreBadge);

    row.append(candidateCell, instCell, scoreCell);
    applicationsList.append(row);
  });

  if (filtered.length === 0) {
    const row = document.createElement("tr");
    const cell = makeElement("td", "empty-message", "No applications match your search.");
    cell.colSpan = 3;
    row.append(cell);
    applicationsList.append(row);
  }
}

// 4. Display agreements
function renderAgreements() {
  const agreementsList = document.querySelector("#agreements-list");
  agreementsList.innerHTML = "";

  agreements.forEach(function (agreement) {
    const box = makeElement("div", "box agreement");
    const title = makeElement("h4", "", "Agreement #" + agreement.agreementCode);
    const status = makeElement("p", "status");

    if (agreement.status === "Electronically Sealed" || agreement.status === "Ready for Electronic Signature") {
      box.classList.add("agreement-ready");
      status.classList.add("text-green");
      status.textContent = agreement.status + " ✓";
    } else {
      status.classList.add("text-coral");
      status.textContent = agreement.status;
    }

    const intern = makeElement(
      "p",
      "intern",
      "Intern: " + agreement.intern + " (" + agreement.institution + ")"
    );

    box.append(title, status, intern);
    agreementsList.append(box);
  });

  if (agreements.length === 0) {
    agreementsList.append(makeElement("p", "empty-message", "No conventions in progress."));
  }
}

// 5. Display campaign banner
function renderCampaign() {
  const campaign = siteData.campaign[0];
  if (!campaign) {
    return;
  }

  const activeCount = offers.filter(function (o) {
    return o.status === "Active";
  }).length;

  const readyCandidates = applicants.filter(function (a) {
    return a.stage === "Shortlisted" || a.stage === "Interview Scheduled";
  }).length;

  document.querySelector("#campaign-title").textContent = campaign.title;
  document.querySelector("#campaign-message").textContent =
    readyCandidates + " shortlisted/interviewing candidates across " + activeCount + " active PFE offers.";
  document.querySelector("#campaign-deadline").textContent =
    "Next deadline: " + formatSafeDate(campaign.deadline, campaign.deadline);
}

// 6. Monthly summary toggle
const exportBtn = document.querySelector("#export-report-btn");
const reportBox = document.querySelector("#report-summary-box");

if (exportBtn && reportBox) {
  exportBtn.addEventListener("click", function () {
    if (!reportBox.hidden) {
      reportBox.hidden = true;
      exportBtn.textContent = "View Monthly Report Summary ↗";
      return;
    }

    const activeCount = offers.filter(function (o) {
      return o.status === "Active";
    }).length;
    const draftCount = offers.filter(function (o) {
      return o.status === "Draft";
    }).length;

    reportBox.innerHTML = "";
    reportBox.append(
      makeElement("h3", "", "Monthly Recruitment Snapshot"),
      makeElement("p", "", "Company: " + (company.fullName || company.name)),
      makeElement("p", "", "Active Offers: " + activeCount + " · Drafts: " + draftCount),
      makeElement("p", "", "Tracked Applicants: " + applicants.length + " · Agreements: " + agreements.length)
    );

    reportBox.hidden = false;
    exportBtn.textContent = "Hide Monthly Summary";
  });
}

// 7. Live search
document.querySelector("#dashboard-search").addEventListener("input", renderApplications);

// 8. Initial render
renderStats();
renderApplications();
renderAgreements();
renderCampaign();
