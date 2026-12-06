"use strict";

/* =====================================
   FinDZ - Beginner-Friendly Offer Wizard
   Preserves 4 steps, IDs, validation,
   draft saving, and edit mode (?edit=).
   ===================================== */

const offerForm = document.querySelector("#create-offer-form");
const steps = document.querySelectorAll(".wizard-step");
const stepIndicators = document.querySelectorAll(".step");
const reviewContent = document.querySelector("#review-content");

let currentStep = 0;

if (!offerForm || steps.length !== 4 || !reviewContent) {
  console.error("Create Offer: Required HTML elements are missing.");
} else {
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

  const offers = loadOffers();

  const params = new URLSearchParams(window.location.search);
  const editId = params.get("edit");
  const editingOffer = editId
    ? offers.find(function (item) { return String(item.id) === String(editId); })
    : null;

  function setSelectValue(selectEl, value) {
    if (!selectEl || !value) {
      return;
    }
    const options = Array.from(selectEl.options);
    const match = options.find(function (opt) {
      return opt.value === value || value.indexOf(opt.value) !== -1;
    });
    if (match) {
      selectEl.value = match.value;
    }
  }

  // Fill fields from existing offer (edit mode) or defaults (new offer)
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
    if (siteData.offerFormDefaults && siteData.offerFormDefaults[0]) {
      const defaults = siteData.offerFormDefaults[0];
      titleInput.value = defaults.title || "";
      labInput.value = defaults.laboratory || "";
      missionInput.value = defaults.mission || "";
      stipendInput.value = defaults.stipend || "";
      setSelectValue(wilayaInput, defaults.wilaya);
      setSelectValue(degreeInput, defaults.degree);
    }

    if (!startDateInput.value) startDateInput.value = "2027-02-01";
    if (!deadlineInput.value) deadlineInput.value = "2027-01-31";
  }

  function clearFieldError(field) {
    field.classList.remove("is-invalid");
    const group = field.closest(".form-group");
    if (group) {
      const err = group.querySelector(".field-error");
      if (err) {
        err.textContent = "";
        err.classList.remove("visible");
      }
    }
  }

  function showFieldError(field, message) {
    field.classList.add("is-invalid");
    const group = field.closest(".form-group");
    if (!group) {
      return;
    }
    let err = group.querySelector(".field-error");
    if (!err) {
      err = makeElement("p", "field-error");
      group.append(err);
    }
    err.textContent = message;
    err.classList.add("visible");
  }

  offerForm.querySelectorAll("input, select, textarea").forEach(function (field) {
    field.addEventListener("input", function () { clearFieldError(field); });
    field.addEventListener("change", function () { clearFieldError(field); });
  });

  function showStep(stepNumber, skipScroll) {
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

    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  stepIndicators.forEach(function (indicator, index) {
    indicator.addEventListener("click", function () {
      if (index <= currentStep) {
        showStep(index);
      } else if (index === currentStep + 1 && validateStep(currentStep)) {
        showStep(index);
      }
    });
  });

  function validateStep(stepNumber) {
    const section = steps[stepNumber];
    const fields = section.querySelectorAll("input, select, textarea");
    let valid = true;
    let firstInvalid = null;

    fields.forEach(function (field) {
      clearFieldError(field);
      const emptyRequired = field.required && field.value.trim() === "";
      if (emptyRequired || !field.checkValidity()) {
        valid = false;
        if (!firstInvalid) firstInvalid = field;
        showFieldError(
          field,
          emptyRequired ? "This field is required." : (field.validationMessage || "Invalid value.")
        );
      }
    });

    if (stepNumber === 2 && startDateInput.value && deadlineInput.value) {
      if (deadlineInput.value > startDateInput.value) {
        valid = false;
        if (!firstInvalid) firstInvalid = deadlineInput;
        showFieldError(deadlineInput, "Application deadline should be on or before the start date.");
      }
    }

    if (!valid && firstInvalid) {
      showStep(stepNumber);
      firstInvalid.focus();
      showStatus("#wizard-status", "Please fix the highlighted fields in Step " + (stepNumber + 1) + ".", "error");
      return false;
    }

    return true;
  }

  function validateAllSteps() {
    for (let i = 0; i < steps.length; i++) {
      if (!validateStep(i)) {
        return false;
      }
    }
    return true;
  }

  document.querySelectorAll("[data-next]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (validateStep(currentStep)) {
        showStep(currentStep + 1);
      }
    });
  });

  document.querySelectorAll("[data-back]").forEach(function (button) {
    button.addEventListener("click", function () {
      showStep(currentStep - 1);
    });
  });

  function addReviewItem(section, label, value) {
    const item = makeElement("div", "review-item");
    item.append(
      makeElement("span", "review-label", label),
      makeElement("span", "review-value", value || "Not specified")
    );
    section.append(item);
  }

  function renderReview() {
    reviewContent.innerHTML = "";

    const missionSection = makeElement("div", "review-section");
    missionSection.append(makeElement("h4", "", "1. Mission Overview"));
    addReviewItem(missionSection, "OFFER TITLE", titleInput.value.trim());
    addReviewItem(missionSection, "HOSTING LABORATORY", labInput.value.trim());
    addReviewItem(missionSection, "LOCATION", wilayaInput.value);
    addReviewItem(missionSection, "MISSION", missionInput.value.trim());

    const academicSection = makeElement("div", "review-section");
    academicSection.append(makeElement("h4", "", "2. Academic Criteria"));
    addReviewItem(academicSection, "DEGREE LEVEL", degreeInput.value);
    addReviewItem(academicSection, "FIELD OF STUDY", specialtyInput.value.trim());
    addReviewItem(academicSection, "REQUIRED SKILLS", skillsInput.value.trim());
    addReviewItem(academicSection, "PREREQUISITES", prerequisitesInput.value.trim());
    addReviewItem(academicSection, "ELIGIBLE UNIVERSITIES", universitiesInput.value.trim());

    const legalSection = makeElement("div", "review-section");
    legalSection.append(makeElement("h4", "", "3. Stipend & Legal Conditions"));
    const stipendVal = Number(stipendInput.value) || 0;
    addReviewItem(legalSection, "MONTHLY STIPEND", stipendVal > 0 ? stipendVal.toLocaleString("en-US") + " DZD" : "Not specified");
    addReviewItem(legalSection, "DURATION", durationInput.value);
    addReviewItem(legalSection, "START DATE", formatSafeDate(startDateInput.value, "Not specified"));
    addReviewItem(legalSection, "APPLICATION DEADLINE", formatSafeDate(deadlineInput.value, "Not specified"));
    addReviewItem(legalSection, "INSURANCE", insuranceInput.value);
    addReviewItem(legalSection, "ACCOMMODATION", accommodationInput.value);
    addReviewItem(legalSection, "TRIPARTITE AGREEMENT", agreementInput.value);

    reviewContent.append(missionSection, academicSection, legalSection);
  }

  function buildOfferObject(status) {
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

  function saveOffer(status) {
    const offerData = buildOfferObject(status);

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

    if (!writeStorage(COMPANY_STORAGE_KEYS.offers, offers)) {
      showStatus("#wizard-status", "Could not save offer to localStorage.", "error");
      return;
    }

    siteData.offers = offers;

    if (status === "Active") {
      addCompanyNotification(
        "offer",
        "Offer Published: " + offerData.title,
        offerData.department + " (" + offerData.location + ") is now Active.",
        "View Offers ↗",
        "offers.html",
        true
      );
      showStatus("#wizard-status", "Offer published! Redirecting to Offers Management...", "success");
    } else {
      showStatus("#wizard-status", "Offer saved as draft! Redirecting...", "info");
    }

    setTimeout(function () {
      window.location.href = "offers.html";
    }, 600);
  }

  document.querySelectorAll("[data-save-draft]").forEach(function (button) {
    button.addEventListener("click", function () {
      saveOffer("Draft");
    });
  });

  if (publishButton) {
    publishButton.addEventListener("click", function () {
      if (!validateAllSteps()) {
        return;
      }
      saveOffer("Active");
    });
  }

  offerForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });

  showStep(0, true);
}
