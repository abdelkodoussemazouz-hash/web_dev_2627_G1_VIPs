"use strict";

/* =====================================================
   profile.js - Company Profile & Department Leads
   Uses shared common.js storage and toast feedback.
   ===================================================== */

const company = loadCompanyProfile() || siteData.companies[0];

const savedLeads = loadFromStorage(COMPANY_STORAGE_KEYS.leads, null);
if (Array.isArray(savedLeads)) {
    siteData.universityContacts.splice(
        0,
        siteData.universityContacts.length,
        ...savedLeads
    );
}

const contacts = siteData.universityContacts;

// 1. Display company information
function displayCompany() {
    document.querySelector("#company-name").textContent = company.fullName;
    document.querySelector("#company-tagline").textContent = company.tagline;
    document.querySelector("#company-address").textContent =
        "Headquarters: " + company.headquarters + " · Operational across " + company.operationalArea;
    document.querySelector("#company-accreditation").textContent = company.accreditation + " ✓";
    document.querySelector("#company-registry").textContent =
        "RC No. " + company.commercialRegistry + " · " + company.registryLocation;
    document.querySelector("#company-nif").textContent =
        company.taxIdentificationNumber + " · Verified Active Compliance";
    document.querySelector("#company-policy").textContent =
        "Annual hosting of over " + company.annualTrainees.toLocaleString() +
        " trainees from all " + company.universities +
        " Algerian higher education institutions. Full corporate catering, Saharan base accommodation, health insurance, and joint academic mentorship strictly compliant with Executive Decree No. 13-306.";
    document.querySelector("#company-conventions").textContent =
        company.conventionsIssued + " Tripartite Conventions Validated in " +
        company.conventionsYear + " across Algeria";

    const headerAvatar = document.querySelector(".profile-header .avatar");
    if (headerAvatar) {
        headerAvatar.textContent = getInitials(company.name || company.fullName);
    }
}

// 2. Edit company information
const editButton = document.querySelector("#edit-profile-btn");
const profileSection = document.querySelector("#profile-form-section");
const profileForm = document.querySelector("#profile-form");
const cancelEditButton = document.querySelector("#cancel-edit-btn");

editButton.addEventListener("click", function () {
    document.querySelector("#edit-name").value = company.fullName;
    document.querySelector("#edit-tagline").value = company.tagline;
    document.querySelector("#edit-city").value = company.city;
    document.querySelector("#edit-headquarters").value = company.headquarters;
    document.querySelector("#edit-area").value = company.operationalArea;
    profileSection.style.display = "block";
});

cancelEditButton.addEventListener("click", function () {
    profileSection.style.display = "none";
});

profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const updatedName = document.querySelector("#edit-name").value.trim();
    const updatedTagline = document.querySelector("#edit-tagline").value.trim();
    const updatedCity = document.querySelector("#edit-city").value.trim();
    const updatedHeadquarters = document.querySelector("#edit-headquarters").value.trim();
    const updatedArea = document.querySelector("#edit-area").value.trim();

    if (!updatedName || !updatedTagline || !updatedCity || !updatedHeadquarters || !updatedArea) {
        showToast("Please complete all required company fields.", "error");
        return;
    }

    company.fullName = updatedName;
    company.tagline = updatedTagline;
    company.city = updatedCity;
    company.headquarters = updatedHeadquarters;
    company.operationalArea = updatedArea;

    saveToStorage(COMPANY_STORAGE_KEYS.profile, company);
    displayCompany();
    initCompanyShell();

    profileSection.style.display = "none";
    showToast("Company profile updated successfully.", "success");
});

// 3. Display department leads
function renderLeads() {
    const leadsList = document.querySelector("#leads-list");
    leadsList.innerHTML = "";

    contacts.forEach(function (contact, index) {
        const box = document.createElement("div");
        box.classList.add("box", "lead");

        const avatar = document.createElement("div");
        avatar.classList.add("avatar", "avatar-md");
        avatar.classList.add(index % 2 === 0 ? "bg-blue" : "bg-green");
        avatar.textContent = getInitials(contact.name);

        const details = document.createElement("div");

        const name = document.createElement("p");
        name.classList.add("lead-name");
        name.textContent = contact.name;

        const role = document.createElement("p");
        role.classList.add("lead-role", "text-coral");
        role.textContent = contact.role + (contact.department ? " · " + contact.department : "");

        const email = document.createElement("p");
        email.classList.add("lead-email");
        email.textContent = contact.email;

        details.append(name, role, email);
        box.append(avatar, details);
        leadsList.append(box);
    });
}

// 4. Add a new department lead
const addLeadButton = document.querySelector("#add-lead-btn");
const leadForm = document.querySelector("#lead-form");
const cancelLeadButton = document.querySelector("#cancel-lead-btn");

addLeadButton.addEventListener("click", function () {
    leadForm.style.display = "block";
    addLeadButton.style.display = "none";
});

cancelLeadButton.addEventListener("click", function () {
    leadForm.reset();
    leadForm.style.display = "none";
    addLeadButton.style.display = "block";
});

leadForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newLead = {
        id: Date.now(),
        name: document.querySelector("#lead-name").value.trim(),
        role: document.querySelector("#lead-role").value.trim(),
        email: document.querySelector("#lead-email").value.trim(),
        department: document.querySelector("#lead-department").value.trim()
    };

    if (!newLead.name || !newLead.role || !newLead.email || !newLead.department) {
        showToast("Please complete all department lead fields.", "error");
        return;
    }

    contacts.push(newLead);
    saveToStorage(COMPANY_STORAGE_KEYS.leads, contacts);

    renderLeads();
    leadForm.reset();
    leadForm.style.display = "none";
    addLeadButton.style.display = "block";

    showToast("Department lead added successfully.", "success");
});

// 5. Initial page display
displayCompany();
renderLeads();
