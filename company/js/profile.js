
"use strict";

// Load saved company information
const savedCompany = localStorage.getItem("companyProfile");

if (savedCompany) {
    try {
        Object.assign(siteData.companies[0], JSON.parse(savedCompany));
    } catch (error) {
        console.log("Could not load saved company information.");
    }
}

// Load saved department leads
const savedLeads = localStorage.getItem("departmentLeads");

if (savedLeads) {
    try {
        siteData.universityContacts.splice(
            0,
            siteData.universityContacts.length,
            ...JSON.parse(savedLeads)
        );
    } catch (error) {
        console.log("Could not load saved department leads.");
    }
}

const company = siteData.companies[0];
const contacts = siteData.universityContacts;


// 1. Display company information

function displayCompany() {

    document.querySelector("#company-name").textContent =
        company.fullName;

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

}


// 2. Edit company information

const editButton = document.querySelector("#edit-profile-btn");
const profileSection = document.querySelector("#profile-form-section");
const profileForm = document.querySelector("#profile-form");

const cancelEditButton = document.querySelector("#cancel-edit-btn");

editButton.addEventListener("click", function () {

    document.querySelector("#edit-name").value =
        company.fullName;

    document.querySelector("#edit-tagline").value =
        company.tagline;

    document.querySelector("#edit-city").value =
        company.city;

    document.querySelector("#edit-headquarters").value =
        company.headquarters;

    document.querySelector("#edit-area").value =
        company.operationalArea;

    profileSection.style.display = "block";

});


cancelEditButton.addEventListener("click", function () {

    profileSection.style.display = "none";

});


profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    company.fullName =
        document.querySelector("#edit-name").value.trim();

    company.tagline =
        document.querySelector("#edit-tagline").value.trim();

    company.city =
        document.querySelector("#edit-city").value.trim();

    company.headquarters =
        document.querySelector("#edit-headquarters").value.trim();

    company.operationalArea =
        document.querySelector("#edit-area").value.trim();

    localStorage.setItem(
        "companyProfile",
        JSON.stringify(company)
    );

    displayCompany();

    profileSection.style.display = "none";

    alert("Company information updated successfully!");

});


// 3. Get initials from a name

function getInitials(name) {

    const nameParts = name.trim().split(" ");

    let initials = "";

    nameParts.forEach(function (part) {

        if (part.length > 0) {
            initials += part[0];
        }

    });

    return initials.toUpperCase();
}


// 4. Display department leads

function renderLeads() {

    const leadsList = document.querySelector("#leads-list");

    leadsList.innerHTML = "";

    contacts.forEach(function (contact, index) {

        const box = document.createElement("div");
        box.classList.add("box", "lead");

        const avatar = document.createElement("div");
        avatar.classList.add("avatar", "avatar-md");

        if (index % 2 === 0) {
            avatar.classList.add("bg-blue");
        } else {
            avatar.classList.add("bg-green");
        }

        avatar.textContent = getInitials(contact.name);

        const details = document.createElement("div");

        const name = document.createElement("p");
        name.classList.add("lead-name");
        name.textContent = contact.name;

        const role = document.createElement("p");
        role.classList.add("lead-role", "text-coral");
        role.textContent = contact.role;

        const email = document.createElement("p");
        email.classList.add("lead-email");
        email.textContent = contact.email;

        details.append(name);
        details.append(role);
        details.append(email);

        box.append(avatar);
        box.append(details);

        leadsList.append(box);

    });

}


// 5. Add a new department lead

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


    contacts.push(newLead);

    localStorage.setItem(
        "departmentLeads",
        JSON.stringify(contacts)
    );

    renderLeads();

    leadForm.reset();

    leadForm.style.display = "none";
    addLeadButton.style.display = "block";

    alert("Department lead added successfully!");

});


// 6. Initial page display

displayCompany();

renderLeads();
