"use strict";

/**
 * DZ Talent Bridge (FinDZ) — Public Home Script
 * - Dynamic list rendering with createElement, textContent, classList, append
 * - Wilayas, Internships & Universities dynamic data rendering
 * - Smooth auto-scrolling for main navbar links
 * - Scroll spy: dynamically highlights active navbar link on scroll
 * - Dynamic statistics calculation
 */

// Containers
const wilayaListContainer = document.querySelector("#wilaya-list");
const internshipsListContainer = document.querySelector("#internships-list");
const universitiesListContainer = document.querySelector("#universities-list");

// Stats Elements
const totalOpportunitiesEl = document.querySelector("#total-opportunities");
const totalWilayasEl = document.querySelector("#total-wilayas");
const avgOpportunitiesEl = document.querySelector("#avg-opportunities");
const navUniversitiesCountEl = document.querySelector("#nav-universities-count");
const barWilayasCountEl = document.querySelector("#bar-wilayas-count");
const barOpportunitiesCountEl = document.querySelector("#bar-opportunities-count");
const logoImg = document.querySelector(".nav__logo img");

// Navbar Links
const navLinks = document.querySelectorAll(".nav__links a");

/**
 * Creates a single wilaya element.
 * Uses: createElement, textContent, classList, append.
 */
function createWilayaElement(wilaya) {
  const li = document.createElement("li");
  li.classList.add("chip", "wilaya-card");
  if (wilaya.active) {
    li.classList.add("is-active");
  }
  li.dataset.id = wilaya.id;
  li.title = `Opportunities in ${wilaya.name}: ${wilaya.opportunities}`;

  const dot = document.createElement("i");
  dot.classList.add("chip__dot");

  const nameSpan = document.createElement("span");
  nameSpan.classList.add("wilaya-name");
  nameSpan.textContent = wilaya.name;

  const countSpan = document.createElement("span");
  countSpan.classList.add("wilaya-opportunities");
  countSpan.textContent = ` (${wilaya.opportunities.toLocaleString()})`;

  li.append(dot, nameSpan, countSpan);

  // Click event: changes data state and re-renders wilayas
  li.addEventListener("click", () => {
    siteData.wilayas.forEach((item) => {
      item.active = item.id === wilaya.id;
    });
    renderWilayas();
  });

  return li;
}

/**
 * Renders the wilaya chips into #wilaya-list.
 */
function renderWilayas() {
  if (!wilayaListContainer) return;
  wilayaListContainer.innerHTML = "";

  if (typeof siteData === "undefined" || !Array.isArray(siteData.wilayas)) return;

  siteData.wilayas.forEach((wilaya) => {
    const el = createWilayaElement(wilaya);
    wilayaListContainer.append(el);
  });

  // Append "+ More" chip
  const moreLi = document.createElement("li");
  moreLi.classList.add("chip", "chip--more");
  const moreLink = document.createElement("a");
  moreLink.href = "#internships";
  moreLink.textContent = "+ Explore All Missions →";
  moreLink.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector("#internships");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
  moreLi.append(moreLink);
  wilayaListContainer.append(moreLi);

  updateSummaryStatistics();
}

/**
 * Creates a single internship card element.
 * Uses: createElement, textContent, classList, append.
 */
function createInternshipCard(offer) {
  const card = document.createElement("article");
  card.classList.add("internship-card");
  card.dataset.id = offer.id;

  // Header row
  const header = document.createElement("div");
  header.classList.add("internship-card__header");

  const typeSpan = document.createElement("span");
  typeSpan.classList.add("internship-card__type");
  typeSpan.textContent = offer.type;

  const wilayaSpan = document.createElement("span");
  wilayaSpan.classList.add("internship-card__wilaya");
  wilayaSpan.textContent = `📍 ${offer.wilaya}`;

  header.append(typeSpan, wilayaSpan);

  // Body content
  const title = document.createElement("h3");
  title.classList.add("internship-card__title");
  title.textContent = offer.title;

  const company = document.createElement("p");
  company.classList.add("internship-card__company");
  company.textContent = offer.company;

  // Footer row
  const footer = document.createElement("div");
  footer.classList.add("internship-card__footer");

  const stipend = document.createElement("span");
  stipend.classList.add("internship-card__stipend");
  stipend.textContent = `${offer.stipend.toLocaleString()} DZD / month`;

  const spots = document.createElement("span");
  spots.classList.add("internship-card__spots");
  spots.textContent = `${offer.spots} positions left`;

  footer.append(stipend, spots);

  card.append(header, title, company, footer);
  return card;
}

/**
 * Renders the internships list into #internships-list.
 */
function renderInternships() {
  if (!internshipsListContainer) return;
  internshipsListContainer.innerHTML = "";

  if (typeof siteData === "undefined" || !Array.isArray(siteData.internships)) return;

  siteData.internships.forEach((offer) => {
    const card = createInternshipCard(offer);
    internshipsListContainer.append(card);
  });
}

/**
 * Creates a single university card element.
 */
function createUniversityCard(univ) {
  const card = document.createElement("article");
  card.classList.add("university-card");
  card.dataset.id = univ.id;

  const name = document.createElement("h3");
  name.classList.add("university-card__name");
  name.textContent = univ.name;

  const meta = document.createElement("div");
  meta.classList.add("university-card__meta");

  const wilayaSpan = document.createElement("span");
  wilayaSpan.classList.add("university-card__wilaya");
  wilayaSpan.textContent = `📍 ${univ.wilaya}`;

  const studentsSpan = document.createElement("span");
  studentsSpan.textContent = `${univ.students.toLocaleString()} students`;

  meta.append(wilayaSpan, studentsSpan);
  card.append(name, meta);
  return card;
}

/**
 * Renders the universities list into #universities-list.
 */
function renderUniversities() {
  if (!universitiesListContainer) return;
  universitiesListContainer.innerHTML = "";

  if (typeof siteData === "undefined" || !Array.isArray(siteData.universities)) return;

  siteData.universities.forEach((univ) => {
    const card = createUniversityCard(univ);
    universitiesListContainer.append(card);
  });
}

/**
 * Updates summary statistics computed from siteData.
 */
function updateSummaryStatistics() {
  if (typeof siteData === "undefined" || !Array.isArray(siteData.wilayas)) return;

  const totalOpps = siteData.wilayas.reduce((sum, item) => sum + item.opportunities, 0);
  const totalCount = siteData.wilayas.length;
  const avgOpps = totalCount > 0 ? Math.round(totalOpps / totalCount) : 0;
  const totalUniversities = Array.isArray(siteData.universities) ? siteData.universities.length : 0;

  const activeWilaya = siteData.wilayas.find((w) => w.active);

  if (totalOpportunitiesEl) totalOpportunitiesEl.textContent = totalOpps.toLocaleString();
  if (totalWilayasEl) totalWilayasEl.textContent = totalCount;
  if (avgOpportunitiesEl) avgOpportunitiesEl.textContent = avgOpps.toLocaleString();
  if (navUniversitiesCountEl) navUniversitiesCountEl.textContent = totalUniversities;
  if (barWilayasCountEl) barWilayasCountEl.textContent = totalCount;
  if (barOpportunitiesCountEl) {
    barOpportunitiesCountEl.textContent = activeWilaya
      ? `${totalOpps.toLocaleString()} (${activeWilaya.name}: ${activeWilaya.opportunities.toLocaleString()})`
      : totalOpps.toLocaleString();
  }

  if (logoImg) {
    logoImg.alt = "FinDZ Platform - DZ Talent Bridge";
  }
}

/**
 * Auto-scroll and smooth navigation for navbar links.
 */
function setupAutoScroll() {
  const scrollAnchors = document.querySelectorAll('a[href^="#"]');

  scrollAnchors.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        // Update active class immediately on click
        navLinks.forEach((link) => link.classList.remove("is-active"));
        if (this.classList.contains("nav-link")) {
          this.classList.add("is-active");
        }
      }
    });
  });

  // Scroll spy: Update active navbar link on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPosition = window.scrollY + 160;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    if (currentId) {
      navLinks.forEach((link) => {
        link.classList.remove("is-active");
        if (link.getAttribute("href") === `#${currentId}`) {
          link.classList.add("is-active");
        }
      });
    }
  });
}

/**
 * Main render function
 */
function render() {
  renderWilayas();
  renderInternships();
  renderUniversities();
}

// Initialize on DOM load
render();
setupAutoScroll();
