"use strict";

/* =====================================
   FinDZ - Create / Edit Offer Wizard
   Preserves 4-step wizard structure, IDs,
   validation, draft saving, and edit mode.
   ===================================== */

const offerForm = document.querySelector("#create-offer-form");
const steps = document.querySelectorAll(".wizard-step");
const stepIndicators = document.querySelectorAll(".step");
const reviewContent = document.querySelector("#review-content");

let currentStep = 0;

if (!offerForm || steps.length !== 4 || !reviewContent) {
    console.error("Create Offer: Required HTML elements are missing.");
} else {
    // Form fields
    const titleInput = document.querySelector("#title");
    const labInput = document.querySelector("#lab");
    const wilayaInput = document.querySelector("#wilaya");
    const missionInput = document.querySelector("#mission");

    const degreeInput = document.querySelector("#degree");
    const specialtyInput = document.querySelector("#specialty");
    const skillsInput = document.querySelector("#skills");
    const prerequisitesInput = document.querySelector("#prerequisites");
    const universitiesInput = document.querySelector("#universities");

    const stipendInput = document.querySelector("#stipend");
    const durationInput = document.querySelector("#duration");
    const startDateInput = document.querySelector("#start-date");
    const deadlineInput = document.querySelector("#deadline");
    const insuranceInput = document.querySelector("#insurance");
    const accommodationInput = document.querySelector("#accommodation");
    const agreementInput = document.querySelector("#agreement");
    const publishButton = document.querySelector("#publish-offer-btn");

    // Load shared offers
    const offers = loadOffers();

    // Check if editing an existing offer (?edit=<id>)
    const params = new URLSearchParams(window.location.search);
    const editId = params.get("edit");
    const editingOffer = editId
        ? offers.find(function (item) { return String(item.id) === String(editId); })
        : null;

    function setSelectValue(selectEl, value) {
        if (!selectEl || !value) {
            return;
        }
        const match = Array.from(selectEl.options).find(function (opt) {
            return opt.value === value || value.indexOf(opt.value) !== -1;
        });
        if (match) {
            selectEl.value = match.value;
        }
    }

    if (editingOffer) {
        titleInput.value = editingOffer.title || "";
        labInput.value = editingOffer.department || "";
        setSelectValue(wilayaInput, editingOffer.location);
        missionInput.value = editingOffer.mission || "";

        setSelectValue(degreeInput, editingOffer.degree);
        specialtyInput.value = editingOffer.specialty || "";
        skillsInput.value = editingOffer.skills || "";
        prerequisitesInput.value = editingOffer.prerequisites || "";
        universitiesInput.value = editingOffer.universities || "";

        stipendInput.value = editingOffer.stipend || "";
        setSelectValue(durationInput, editingOffer.duration);
        startDateInput.value = editingOffer.startDate || "";
        deadlineInput.value = editingOffer.deadline || "";
        setSelectValue(insuranceInput, editingOffer.insurance);
        setSelectValue(accommodationInput, editingOffer.accommodation);
        setSelectValue(agreementInput, editingOffer.agreement);

        const cardTitle = document.querySelector(".form-card h2");
        if (cardTitle) {
            cardTitle.textContent = "Edit PFE Offer & Academic Requirements";
        }
        if (publishButton) {
            publishButton.textContent = "Save & Publish Offer ↗";
        }
    } else {
        if (typeof siteData !== "undefined" &&
            Array.isArray(siteData.offerFormDefaults) &&
            siteData.offerFormDefaults.length > 0) {
            const defaults = siteData.offerFormDefaults[0];
            titleInput.value = defaults.title || "";
            labInput.value = defaults.laboratory || "";
            missionInput.value = defaults.mission || "";
            stipendInput.value = defaults.stipend || "";
            setSelectValue(wilayaInput, defaults.wilaya);
            setSelectValue(degreeInput, defaults.degree);
        }

        if (startDateInput.value === "") {
            startDateInput.value = "2027-02-01";
        }
        if (deadlineInput.value === "") {
            deadlineInput.value = "2027-01-31";
        }
    }

    // Inline error helpers
    function getErrorElement(field) {
        const group = field.closest(".form-group");
        if (!group) {
            return null;
        }
        let errorEl = group.querySelector(".field-error");
        if (!errorEl) {
            errorEl = document.createElement("p");
            errorEl.classList.add("field-error");
            group.append(errorEl);
        }
        return errorEl;
    }

    function clearFieldError(field) {
        field.classList.remove("is-invalid");
        const group = field.closest(".form-group");
        if (group) {
            const errorEl = group.querySelector(".field-error");
            if (errorEl) {
                errorEl.textContent = "";
                errorEl.classList.remove("visible");
            }
        }
    }

    function showFieldError(field, message) {
        field.classList.add("is-invalid");
        const errorEl = getErrorElement(field);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.add("visible");
        }
    }

    offerForm.querySelectorAll("input, select, textarea").forEach(function (field) {
        field.addEventListener("input", function () {
            clearFieldError(field);
        });
        field.addEventListener("change", function () {
            clearFieldError(field);
        });
    });

    // Display a wizard step
    function showStep(stepNumber) {
        if (stepNumber < 0 || stepNumber >= steps.length) {
            return;
        }

        currentStep = stepNumber;

        steps.forEach(function (step, index) {
            step.classList.toggle("active", index === currentStep);
        });

        stepIndicators.forEach(function (indicator, index) {
            indicator.classList.toggle("active", index === currentStep);
            indicator.classList.toggle("completed", index < currentStep);
        });

        if (currentStep === 3) {
            renderReview();
        }

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Allow clicking completed step indicators to navigate back
    stepIndicators.forEach(function (indicator, index) {
        indicator.style.cursor = "pointer";
        indicator.addEventListener("click", function () {
            if (index <= currentStep) {
                showStep(index);
            } else if (validateStep(currentStep) && index === currentStep + 1) {
                showStep(index);
            }
        });
    });

    // Validate one step with inline feedback
    function validateStep(stepNumber) {
        const currentSection = steps[stepNumber];
        const fields = currentSection.querySelectorAll("input, select, textarea");
        let isValid = true;
        let firstInvalid = null;

        fields.forEach(function (field) {
            clearFieldError(field);

            const isEmptyRequired = field.required && field.value.trim() === "";
            if (isEmptyRequired || !field.checkValidity()) {
                isValid = false;
                if (!firstInvalid) {
                    firstInvalid = field;
                }
                const message = isEmptyRequired
                    ? "This field is required before continuing."
                    : (field.validationMessage || "Please enter a valid value.");
                showFieldError(field, message);
            }
        });

        if (stepNumber === 2 && startDateInput.value && deadlineInput.value) {
            if (deadlineInput.value > startDateInput.value) {
                isValid = false;
                if (!firstInvalid) {
                    firstInvalid = deadlineInput;
                }
                showFieldError(deadlineInput, "Application deadline should be on or before the expected start date.");
            }
        }

        if (!isValid && firstInvalid) {
            showStep(stepNumber);
            firstInvalid.focus();
            showToast("Please complete the highlighted fields in Step " + (stepNumber + 1) + ".", "error");
            return false;
        }

        return true;
    }

    // Validate every step before publishing
    function validateAllSteps() {
        for (let i = 0; i < steps.length; i++) {
            if (!validateStep(i)) {
                return false;
            }
        }
        return true;
    }

    // Next buttons
    document.querySelectorAll("[data-next]").forEach(function (button) {
        button.addEventListener("click", function () {
            if (validateStep(currentStep)) {
                showStep(currentStep + 1);
            }
        });
    });

    // Previous buttons
    document.querySelectorAll("[data-back]").forEach(function (button) {
        button.addEventListener("click", function () {
            showStep(currentStep - 1);
        });
    });

    // Review item builder
    function addReviewItem(section, label, value) {
        const item = document.createElement("div");
        item.classList.add("review-item");

        const labelElement = document.createElement("span");
        labelElement.classList.add("review-label");
        labelElement.textContent = label;

        const valueElement = document.createElement("span");
        valueElement.classList.add("review-value");
        valueElement.textContent = value || "Not specified";

        item.append(labelElement, valueElement);
        section.append(item);
    }

    // Render Step 4 review
    function renderReview() {
        reviewContent.innerHTML = "";

        const missionSection = document.createElement("div");
        missionSection.classList.add("review-section");
        const missionHeading = document.createElement("h4");
        missionHeading.textContent = "1. Mission Overview";
        missionSection.append(missionHeading);

        addReviewItem(missionSection, "OFFER TITLE", titleInput.value.trim());
        addReviewItem(missionSection, "HOSTING LABORATORY", labInput.value.trim());
        addReviewItem(missionSection, "LOCATION", wilayaInput.value);
        addReviewItem(missionSection, "MISSION", missionInput.value.trim());

        const academicSection = document.createElement("div");
        academicSection.classList.add("review-section");
        const academicHeading = document.createElement("h4");
        academicHeading.textContent = "2. Academic Criteria";
        academicSection.append(academicHeading);

        addReviewItem(academicSection, "DEGREE LEVEL", degreeInput.value);
        addReviewItem(academicSection, "FIELD OF STUDY", specialtyInput.value.trim());
        addReviewItem(academicSection, "REQUIRED SKILLS", skillsInput.value.trim());
        addReviewItem(academicSection, "PREREQUISITES", prerequisitesInput.value.trim());
        addReviewItem(academicSection, "ELIGIBLE UNIVERSITIES", universitiesInput.value.trim());

        const legalSection = document.createElement("div");
        legalSection.classList.add("review-section");
        const legalHeading = document.createElement("h4");
        legalHeading.textContent = "3. Stipend & Legal Conditions";
        legalSection.append(legalHeading);

        const stipendNum = Number(stipendInput.value) || 0;
        addReviewItem(legalSection, "MONTHLY STIPEND", stipendNum > 0 ? stipendNum.toLocaleString("en-US") + " DZD" : "Not specified");
        addReviewItem(legalSection, "DURATION", durationInput.value);
        addReviewItem(legalSection, "START DATE", formatSafeDate(startDateInput.value, "Not specified"));
        addReviewItem(legalSection, "APPLICATION DEADLINE", formatSafeDate(deadlineInput.value, "Not specified"));
        addReviewItem(legalSection, "INSURANCE", insuranceInput.value);
        addReviewItem(legalSection, "ACCOMMODATION", accommodationInput.value);
        addReviewItem(legalSection, "TRIPARTITE AGREEMENT", agreementInput.value);

        reviewContent.append(missionSection, academicSection, legalSection);
    }

    // Build offer object
    function buildOfferPayload(status) {
        return {
            id: editingOffer ? editingOffer.id : Date.now(),
            title: titleInput.value.trim() || "Untitled PFE Draft",
            department: labInput.value.trim() || "General R&D",
            location: wilayaInput.value,

            degree: degreeInput.value,
            specialty: specialtyInput.value.trim(),
            skills: skillsInput.value.trim(),
            prerequisites: prerequisitesInput.value.trim(),
            universities: universitiesInput.value.trim(),
            mission: missionInput.value.trim(),

            stipend: Number(stipendInput.value) || 0,
            currency: "DZD",

            duration: durationInput.value,
            startDate: startDateInput.value,
            deadline: deadlineInput.value,

            insurance: insuranceInput.value,
            accommodation: accommodationInput.value,
            agreement: agreementInput.value,

            applicants: editingOffer ? (Number(editingOffer.applicants) || 0) : 0,
            shortlisted: editingOffer ? (Number(editingOffer.shortlisted) || 0) : 0,
            status: status
        };
    }

    function pushPublishNotification(offer) {
        const notifications = loadFromStorage(
            COMPANY_STORAGE_KEYS.notifications,
            Array.isArray(siteData.notifications) ? siteData.notifications.slice() : []
        );
        notifications.unshift({
            id: Date.now(),
            type: "offer",
            icon: "⚡",
            iconBg: "bg-green",
            highlight: true,
            title: "Offer Published: " + offer.title,
            message: offer.department + " (" + offer.location + ") is now Active and accepting student applications.",
            time: "Just now",
            timeClass: "text-green",
            actionLabel: "View Offers ↗",
            actionHref: "offers.html",
            read: false
        });
        saveToStorage(COMPANY_STORAGE_KEYS.notifications, notifications);
    }

    // Save or update offer
    function saveOffer(status) {
        const offerData = buildOfferPayload(status);

        if (editingOffer) {
            const index = offers.findIndex(function (item) {
                return String(item.id) === String(editingOffer.id);
            });
            if (index !== -1) {
                offers[index] = offerData;
            } else {
                offers.push(offerData);
            }
        } else {
            offers.push(offerData);
        }

        const saved = saveToStorage(COMPANY_STORAGE_KEYS.offers, offers);
        if (!saved) {
            showToast("Could not save the offer. Please try again.", "error");
            return;
        }

        if (typeof siteData !== "undefined") {
            siteData.offers = offers;
        }

        if (status === "Active") {
            pushPublishNotification(offerData);
            showToast(editingOffer ? "Offer updated and published!" : "Offer published successfully!", "success");
        } else {
            showToast("Offer saved as draft!", "info");
        }

        setTimeout(function () {
            window.location.href = "offers.html";
        }, 650);
    }

    // Save Draft buttons (no full validation required)
    document.querySelectorAll("[data-save-draft]").forEach(function (button) {
        button.addEventListener("click", function () {
            saveOffer("Draft");
        });
    });

    // Publish button
    if (publishButton) {
        publishButton.addEventListener("click", function () {
            if (!validateAllSteps()) {
                return;
            }
            saveOffer("Active");
        });
    }

    // Prevent accidental form submission
    offerForm.addEventListener("submit", function (event) {
        event.preventDefault();
    });

    showStep(0);
}
