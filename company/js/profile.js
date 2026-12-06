"use strict";

/* =====================================================
   profile.js - Company Profile & Department Leads
   Beginner-friendly DOM & localStorage persistence.
   ===================================================== */

const company = loadCompanyProfile() || siteData.companies[0];

const savedLeads = readStorage(COMPANY_STORAGE_KEYS.leads, null);
if (Array.isArray(savedLeads)) {
  siteData.universityContacts.splice(0, siteData.universityContacts.length, ...savedLeads);
}

const contacts = siteData.universityContacts;

// 1. Display company information
function displayCompany() {
  const topbarSub = document.querySelector("#profile-topbar-sub");
  if (topbarSub) {
    topbarSub.textContent = company.fullName + " · " + company.tagline;
  }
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
    " Algerian higher education institutions. Full corporate catering, Saharan base accommodation, health insurance, and joint academic mentorship compliant with Executive Decree No. 13-306.";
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
  profileSection.hidden = false;
});

cancelEditButton.addEventListener("click", function () {
  profileSection.hidden = true;
});

profileForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const updatedName = document.querySelector("#edit-name").value.trim();
  const updatedTagline = document.querySelector("#edit-tagline").value.trim();
  const updatedCity = document.querySelector("#edit-city").value.trim();
  const updatedHeadquarters = document.querySelector("#edit-headquarters").value.trim();
  const updatedArea = document.querySelector("#edit-area").value.trim();

  if (!updatedName || !updatedTagline || !updatedCity || !updatedHeadquarters || !updatedArea) {
    showStatus("#profile-status", "Please fill in all required company fields.", "error");
    return;
  }

  company.fullName = updatedName;
  company.tagline = updatedTagline;
  company.city = updatedCity;
  company.headquarters = updatedHeadquarters;
  company.operationalArea = updatedArea;

  writeStorage(COMPANY_STORAGE_KEYS.profile, company);
  displayCompany();
  initCompanyShell();

  profileSection.hidden = true;
  showStatus("#profile-status", "Company profile updated and saved.", "success");
});

// 3. Display department leads
function renderLeads() {
  const leadsList = document.querySelector("#leads-list");
  leadsList.innerHTML = "";

  contacts.forEach(function (contact, index) {
    const box = makeElement("div", "box lead");
    const colorClass = index % 2 === 0 ? "bg-blue" : "bg-green";
    const avatar = makeElement("div", "avatar avatar-md " + colorClass, getInitials(contact.name));

    const details = document.createElement("div");
    details.append(
      makeElement("p", "lead-name", contact.name),
      makeElement("p", "lead-role text-coral", contact.role + (contact.department ? " · " + contact.department : "")),
      makeElement("p", "lead-email", contact.email)
    );

    box.append(avatar, details);
    leadsList.append(box);
  });
}

// 4. Add a new department lead
const addLeadButton = document.querySelector("#add-lead-btn");
const leadForm = document.querySelector("#lead-form");
const cancelLeadButton = document.querySelector("#cancel-lead-btn");

addLeadButton.addEventListener("click", function () {
  leadForm.hidden = false;
  addLeadButton.hidden = true;
});

cancelLeadButton.addEventListener("click", function () {
  leadForm.reset();
  leadForm.hidden = true;
  addLeadButton.hidden = false;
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
    showStatus("#profile-status", "Please complete all department lead fields.", "error");
    return;
  }

  contacts.push(newLead);
  writeStorage(COMPANY_STORAGE_KEYS.leads, contacts);

  renderLeads();
  leadForm.reset();
  leadForm.hidden = true;
  addLeadButton.hidden = false;
  showStatus("#profile-status", "Department lead added successfully.", "success");
});

// 5. Initial display
displayCompany();
renderLeads();
