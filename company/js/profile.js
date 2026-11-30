
"use strict";

const company = siteData.companies[0];
const contacts = siteData.universityContacts;

document.querySelector("#company-name").textContent = company.fullName;

document.querySelector("#company-tagline").textContent =
    company.tagline;

document.querySelector("#company-address").textContent =
    `Headquarters: ${company.headquarters} · Operational across ${company.operationalArea}`;

document.querySelector("#company-accreditation").textContent =
    `${company.accreditation} ✓`;

document.querySelector("#company-registry").textContent =
    `RC No. ${company.commercialRegistry} · ${company.registryLocation}`;

document.querySelector("#company-nif").textContent =
    `${company.taxIdentificationNumber} · Verified Active Compliance`;

document.querySelector("#company-policy").textContent =
    `Annual hosting of over ${company.annualTrainees.toLocaleString()} trainees from all ${company.universities} Algerian higher education institutions. Full corporate catering, Saharan base accommodation, health insurance, and joint academic mentorship strictly compliant with Executive Decree No. 13-306.`;

document.querySelector("#company-conventions").textContent =
    `${company.conventionsIssued} Tripartite Conventions Validated in ${company.conventionsYear} across Algeria`;

const leadCards = document.querySelectorAll(".lead");

contacts.forEach((contact, index) => {
    const card = leadCards[index];

    if (!card) return;

    card.dataset.id = contact.id;

    card.querySelector(".lead-name").textContent = contact.name;
    card.querySelector(".lead-role").textContent =
        contact.location
            ? `${contact.role} (${contact.location})`
            : contact.role;

    card.querySelector(".lead-email").textContent = contact.email;
});
