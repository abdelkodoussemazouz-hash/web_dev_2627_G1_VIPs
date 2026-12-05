
"use strict";

const savedOffers = localStorage.getItem("offers");

if (savedOffers !== null) {
    siteData.offers = JSON.parse(savedOffers);
}

const offerForm = document.querySelector("#create-offer-form");

const titleInput = document.querySelector("#title");
const labInput = document.querySelector("#lab");
const wilayaInput = document.querySelector("#wilaya");
const degreeInput = document.querySelector("#degree");
const stipendInput = document.querySelector("#stipend");
const missionInput = document.querySelector("#mission");

const buttons = offerForm.querySelectorAll("button");

const saveContinueButton = buttons[0];
const saveDraftButton = buttons[1];

function createOffer(status) {
    const title = titleInput.value.trim();
    const department = labInput.value.trim();
    const location = wilayaInput.value;
    const degree = degreeInput.value;
    const stipend = parseInt(stipendInput.value.replace(",", ""));
    const mission = missionInput.value.trim();

    if (
        title === "" ||
        department === "" ||
        mission === "" ||
        isNaN(stipend) ||
        stipend <= 0
    ) {
        alert("Please complete all fields correctly.");
        return;
    }

    const newOffer = {
        id: siteData.offers.length + 1,
        title: title,
        department: department,
        location: location,
        degree: degree,
        mission: mission,
        stipend: stipend,
        currency: "DZD",
        applicants: 0,
        shortlisted: 0,
        status: status,
        deadline: "2027-01-31"
    };

    siteData.offers.push(newOffer);

    localStorage.setItem("offers", JSON.stringify(siteData.offers));

    if (status === "Active") {
        alert("Offer published successfully!");
    } else {
        alert("Offer saved as draft!");
    }

    offerForm.reset();
}

saveContinueButton.addEventListener("click", function () {
    createOffer("Active");
});

saveDraftButton.addEventListener("click", function () {
    createOffer("Draft");
});
