
"use strict";

const savedOffers = localStorage.getItem("offers");

if (savedOffers !== null) {
    siteData.offers = JSON.parse(savedOffers);
}

const offersList = document.querySelector("#offers-list");
const offersHeading = document.querySelector("#offers-heading");
const offerCount = document.querySelector("#offer-count");

const searchInput = document.querySelector("#offer-search");
const statusFilter = document.querySelector("#status-filter");

function saveOffers() {
    localStorage.setItem("offers", JSON.stringify(siteData.offers));
}

function renderOffers() {

    offersList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const filteredOffers = siteData.offers.filter(function (offer) {

        const matchesSearch =
            offer.title.toLowerCase().includes(searchText) ||
            offer.department.toLowerCase().includes(searchText) ||
            offer.location.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            offer.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    filteredOffers.forEach(function (offer) {

        const row = document.createElement("tr");

        row.classList.add("offer-row");
        row.dataset.id = offer.id;

        const titleCell = document.createElement("td");

        const title = document.createElement("p");
        title.classList.add("offer-title");
        title.textContent = offer.title;

        const department = document.createElement("p");
        department.classList.add("offer-dept", "text-coral");

        department.textContent =
            offer.department + " · " +
            offer.location + " · " +
            offer.stipend.toLocaleString() + " " +
            offer.currency + "/mo";

        titleCell.append(title);
        titleCell.append(department);

        const applicantsCell = document.createElement("td");
        applicantsCell.classList.add("offer-count");

        applicantsCell.textContent =
            offer.applicants + " Candidates (" +
            offer.shortlisted + " Shortlisted)";

        const statusCell = document.createElement("td");

        const status = document.createElement("span");
        status.classList.add("offer-status", "badge");

        if (offer.status === "Active") {
            status.classList.add("badge-green");
            status.textContent = "Active · Open";
        } else {
            status.textContent = "Draft";
        }

        statusCell.append(status);

        const dateCell = document.createElement("td");
        dateCell.classList.add("offer-date");

        const date = new Date(offer.deadline + "T00:00:00");

        dateCell.textContent = date.toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric"
        });

        const actionsCell = document.createElement("td");
        actionsCell.classList.add("right");

        const statusButton = document.createElement("button");
        statusButton.type = "button";
        statusButton.classList.add("btn", "btn-glass", "btn-small");
        statusButton.textContent =
            offer.status === "Active" ? "Pause" : "Publish";

        statusButton.addEventListener("click", function () {

            if (offer.status === "Active") {
                offer.status = "Draft";
            } else {
                offer.status = "Active";
            }

            saveOffers();
            renderOffers();
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.classList.add("btn", "btn-glass", "btn-small");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            const confirmed = confirm(
                "Are you sure you want to delete this offer?"
            );

            if (confirmed) {

                siteData.offers = siteData.offers.filter(function (item) {
                    return item.id !== offer.id;
                });

                saveOffers();
                renderOffers();
            }
        });

        const reviewLink = document.createElement("a");
        reviewLink.href = "applicants.html";
        reviewLink.classList.add("btn", "btn-coral", "btn-small");
        reviewLink.textContent = "Review ATS ↗";

        actionsCell.append(statusButton);
        actionsCell.append(deleteButton);
        actionsCell.append(reviewLink);

        row.append(titleCell);
        row.append(applicantsCell);
        row.append(statusCell);
        row.append(dateCell);
        row.append(actionsCell);

        offersList.append(row);
    });

    if (filteredOffers.length === 0) {

        const emptyRow = document.createElement("tr");
        const emptyCell = document.createElement("td");

        emptyCell.colSpan = 5;
        emptyCell.classList.add("empty-message");
        emptyCell.textContent = "No offers match your search.";

        emptyRow.append(emptyCell);
        offersList.append(emptyRow);
    }

    const activeOffers = siteData.offers.filter(function (offer) {
        return offer.status === "Active";
    }).length;

    offersHeading.textContent =
        "Current PFE Postings (" + activeOffers + " Active)";

    offerCount.textContent =
        "Total offers: " + siteData.offers.length;
}

searchInput.addEventListener("input", function () {
    renderOffers();
});

statusFilter.addEventListener("change", function () {
    renderOffers();
});

renderOffers();
