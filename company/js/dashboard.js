
"use strict";

// Get company information
const company = siteData.companies[0];
const account = siteData.accounts[0];
const stats = siteData.dashboardStats[0];


// 1. Display company information

document.querySelector("#company-title").textContent =
    company.name + " Recruiter Portal.";

document.querySelector("#company-description").textContent =
    company.tagline + " · Accreditation No. " +
    company.accreditationNumber;

document.querySelector("#company-city").textContent =
    company.city;


// 2. Display user information

document.querySelector("#user-name").textContent =
    account.name;

document.querySelector("#user-avatar").textContent =
    getInitials(account.name);


// Function to get the initials of a name

function getInitials(name) {

    const nameParts = name.split(" ");

    let initials = "";

    nameParts.forEach(function (part) {
        initials += part[0];
    });

    return initials;
}


// 3. Display dashboard statistics

document.querySelector("#active-offers").textContent =
    stats.activeOffers;

document.querySelector("#total-applications").textContent =
    stats.applications;

document.querySelector("#weekly-applications").textContent =
    "+" + stats.weeklyApplicationsIncrease + " this week";

document.querySelector("#total-interviews").textContent =
    stats.interviews;

document.querySelector("#signed-conventions").textContent =
    stats.signedConventions;


// 4. Display recent applications

function renderApplications() {

    const applicationsList =
        document.querySelector("#recent-applications-list");

    const searchInput =
        document.querySelector("#dashboard-search");

    applicationsList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    // Filter applications according to the search

    const filteredApplications = siteData.recentApplications.filter(
        function (application) {

            return (
                application.studentName.toLowerCase().includes(searchText) ||
                application.specialty.toLowerCase().includes(searchText) ||
                application.institution.toLowerCase().includes(searchText)
            );
        }
    );


    // Create a table row for every matching application

    filteredApplications.forEach(function (application, index) {

        const row = document.createElement("tr");

        // Candidate cell

        const candidateCell = document.createElement("td");

        const person = document.createElement("div");
        person.classList.add("person");

        // Avatar

        const avatar = document.createElement("div");
        avatar.classList.add("avatar", "avatar-sm");

        const avatarColors = [
            "bg-blue",
            "bg-green",
            "bg-amber",
            "bg-orange"
        ];

        avatar.classList.add(
            avatarColors[index % avatarColors.length]
        );

        avatar.textContent = getInitials(application.studentName);

        // Candidate information

        const personDetails = document.createElement("div");

        const name = document.createElement("p");
        name.classList.add("person-name");
        name.textContent = application.studentName;

        const specialty = document.createElement("p");
        specialty.classList.add("person-info");
        specialty.textContent = application.specialty;

        personDetails.append(name);
        personDetails.append(specialty);

        person.append(avatar);
        person.append(personDetails);

        candidateCell.append(person);


        // Institution cell

        const institutionCell = document.createElement("td");

        institutionCell.classList.add("institution");
        institutionCell.textContent = application.institution;


        // Match score cell

        const scoreCell = document.createElement("td");

        const scoreBadge = document.createElement("span");
        scoreBadge.classList.add("badge");

        if (application.matchScore >= 90) {
            scoreBadge.classList.add("badge-green");
        } else {
            scoreBadge.classList.add("badge-purple");
        }

        scoreBadge.textContent =
            application.matchScore + "% Match";

        scoreCell.append(scoreBadge);


        // Add all cells to the row

        row.append(candidateCell);
        row.append(institutionCell);
        row.append(scoreCell);

        applicationsList.append(row);

    });


    // Display a message if nothing matches the search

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

    const agreementsList =
        document.querySelector("#agreements-list");

    agreementsList.innerHTML = "";

    siteData.agreements.forEach(function (agreement) {

        const box = document.createElement("div");

        box.classList.add("box", "agreement");


        // Agreement number

        const title = document.createElement("h4");

        title.textContent =
            "Agreement #" + agreement.agreementCode;


        // Agreement status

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


        // Intern information

        const intern = document.createElement("p");

        intern.classList.add("intern");

        intern.textContent =
            "Intern: " + agreement.intern +
            " (" + agreement.institution + ")";


        // Add information to the agreement box

        box.append(title);
        box.append(status);
        box.append(intern);

        agreementsList.append(box);

    });


    // Display a message if there are no agreements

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

    document.querySelector("#campaign-title").textContent =
        campaign.title;

    document.querySelector("#campaign-message").textContent =
        campaign.message;

    document.querySelector("#campaign-deadline").textContent =
        "Applications close: " + campaign.deadline;

}


// 7. Search functionality

const searchInput = document.querySelector("#dashboard-search");

searchInput.addEventListener("input", function () {

    renderApplications();

});


// 8. Display all dashboard information

renderApplications();

renderAgreements();

renderCampaign();
