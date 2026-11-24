
"use strict";

const stats = siteData.dashboardStats[0];

const statCards = document.querySelectorAll(".stats .stat-card");

const statValues = [
    stats.activeOffers,
    stats.applications,
    stats.interviews,
    stats.signedConventions
];

statCards.forEach((card, index) => {
    const number = card.querySelector(".stat-number");

    if (number) {
        number.textContent = statValues[index];
    }
});

const weeklyText = statCards[1].querySelector(".stat-sub");

if (weeklyText) {
    weeklyText.textContent = `+${stats.weeklyApplicationsIncrease} this week`;
}

const applicationRows = document.querySelectorAll(".panel-wide .table tr");

siteData.recentApplications.forEach((application, index) => {
    const row = Array.from(applicationRows).filter(row =>
        row.querySelector(".person-name")
    )[index];

    if (!row) return;

    row.querySelector(".person-name").textContent = application.studentName;
    row.querySelector(".person-info").textContent = application.specialty;
    row.querySelector(".institution").textContent = application.institution;
    row.querySelector(".badge").textContent = `${application.matchScore}% Match`;
});

const agreementBoxes = document.querySelectorAll(".agreement");

siteData.agreements.forEach((agreement, index) => {
    const box = agreementBoxes[index];

    if (!box) return;

    box.querySelector("h4").textContent = `Agreement #${agreement.agreementCode}`;
    box.querySelector(".status").textContent = agreement.status;
    box.querySelector(".intern").textContent =
        `Intern: ${agreement.intern} (${agreement.institution})`;
});

const campaign = siteData.campaign[0];

document.querySelector("#campaign-title").textContent = campaign.title;

document.querySelector("#campaign-message").textContent = campaign.message;

document.querySelector("#campaign-deadline").textContent =
    `Applications close: ${campaign.deadline}`;