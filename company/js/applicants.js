
"use strict";

const applicantList = document.querySelector("#applicant-list");
const searchInput = document.querySelector("#applicant-search");
const applicants = siteData.applicants;

function createApplicantRow(applicant) {
    const row = document.createElement("tr");
    row.classList.add("applicant-row");
    row.dataset.id = applicant.id;

    const candidateCell = document.createElement("td");
    const person = document.createElement("div");
    person.classList.add("person");

    const avatar = document.createElement("div");
    avatar.classList.add("avatar", "avatar-md", "bg-blue");
    avatar.textContent = applicant.initials;

    const info = document.createElement("div");

    const name = document.createElement("p");
    name.classList.add("person-name");
    name.textContent = applicant.name;

    const degree = document.createElement("p");
    degree.classList.add("degree", "text-coral");
    degree.textContent = applicant.degree;

    info.append(name, degree);
    person.append(avatar, info);
    candidateCell.append(person);

    const faculty = document.createElement("td");
    faculty.classList.add("faculty");
    faculty.textContent = applicant.institution +
        (applicant.academicResult ? ` · ${applicant.academicResult}` : "");

    const scoreCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.classList.add("badge", "badge-green");
    badge.textContent = `${applicant.matchScore}% Match`;
    scoreCell.append(badge);

    const stage = document.createElement("td");
    stage.classList.add("stage");
    stage.textContent = applicant.stage === "Convention Sealed"
        ? `${applicant.stage} ✓`
        : applicant.stage;

    const actionCell = document.createElement("td");
    actionCell.classList.add("right");

    const link = document.createElement("a");
    link.href = "applicant-details.html";
    link.classList.add("btn", "btn-coral", "btn-small");
    link.textContent = "View Candidate ↗";

    actionCell.append(link);
    row.append(candidateCell, faculty, scoreCell, stage, actionCell);

    return row;
}

function render(list) {
    applicantList.textContent = "";

    list.forEach(applicant => {
        applicantList.append(createApplicantRow(applicant));
    });

    if (list.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.textContent = "No applicants found.";
        row.append(cell);
        applicantList.append(row);
    }
}

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    const filteredApplicants = applicants.filter(applicant =>
        applicant.name.toLowerCase().includes(query) ||
        applicant.degree.toLowerCase().includes(query) ||
        applicant.institution.toLowerCase().includes(query) ||
        String(applicant.matchScore).includes(query)
    );

    render(filteredApplicants);
});

const stats = siteData.applicantsStats[0];

document.querySelector("#applicants-heading").textContent =
    `Applicants Pipeline (${stats.total} Total · ${stats.shortlisted} Shortlisted)`;

render(applicants);
