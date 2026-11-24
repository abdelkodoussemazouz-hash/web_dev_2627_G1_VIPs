
"use strict";

const offerRows = document.querySelectorAll(".offer-row");
const offersHeading = document.querySelector("#offers-heading");
const offerCount = document.querySelector("#offer-count");

const offers = siteData.offers;

offers.forEach((offer, index) => {

    const row = offerRows[index];

    if (!row) return;

    row.dataset.id = offer.id;

    const title = row.querySelector(".offer-title");
    const department = row.querySelector(".offer-dept");
    const applicants = row.querySelector(".offer-count");
    const status = row.querySelector(".offer-status");
    const deadline = row.querySelector(".offer-date");

    title.textContent = offer.title;

    department.textContent =
        `${offer.department} · ${offer.location} · ${offer.stipend.toLocaleString()} ${offer.currency}/mo`;

    applicants.textContent =
        `${offer.applicants} Candidates (${offer.shortlisted} Shortlisted)`;

    status.textContent =
        offer.status === "Active" ? "Active · Open" : offer.status;

    const date = new Date(offer.deadline + "T00:00:00");

    deadline.textContent = date.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
    });

    if (offer.status !== "Active") {
        status.classList.remove("badge-green");
    }
});

const activeOffers = offers.filter(
    offer => offer.status === "Active"
).length;

offersHeading.textContent =
    `Current PFE Postings (${activeOffers} Active)`;

offerCount.textContent =
    `Total published offers: ${offers.length}`;
