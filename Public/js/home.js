"use strict";

/**
 * Public Home Page Script — FinDZ (DZ Talent Bridge)
 * Generates dynamic cards for Wilayas, Internships, and Universities from siteData.
 */


// --- WILAYAS SECTION ---

/**
 * Builds a single interactive wilaya chip element.
 * Displays the wilaya name, opportunities count, and handles click selection.
 */
function createWilayaElement(wilaya) {
  // Main chip container
  const li = document.createElement("li");
  li.classList.add("chip", "wilaya-card");
  if (wilaya.active) {
    li.classList.add("is-active");
  }
  li.dataset.id = wilaya.id;
  li.title = `Opportunities in ${wilaya.name}: ${wilaya.opportunities.toLocaleString()}`;

  // Indicator dot for the active wilaya
  const dot = document.createElement("i");
  dot.classList.add("chip__dot");

  // Wilaya name label
  const nameSpan = document.createElement("span");
  nameSpan.classList.add("wilaya-name");
  nameSpan.textContent = wilaya.name;

  // Opportunity count label
  const countSpan = document.createElement("span");
  countSpan.classList.add("wilaya-opportunities");
  countSpan.textContent = ` (${wilaya.opportunities.toLocaleString()})`;

  // Assemble chip elements
  li.append(dot, nameSpan, countSpan);

  // User click interaction: activates the selected wilaya and updates stats
  li.addEventListener("click", () => {
    siteData.wilayas.forEach((item) => {
      item.active = item.id === wilaya.id;
    });
    renderWilayas();
  });

  return li;
}

/**
 * Renders all wilaya chips into the #wilaya-list container.
 */
function renderWilayas() {
  const container = document.querySelector("#wilaya-list");
  if (!container) return;

  // Clear existing items before rebuilding
  container.innerHTML = "";

  if (!siteData || !Array.isArray(siteData.wilayas)) return;

  // Display only the first 4 wilayas in the hero so the row fits cleanly on one line
  const topWilayas = siteData.wilayas.slice(0, 4);
  topWilayas.forEach((wilaya) => {
    const chip = createWilayaElement(wilaya);
    container.append(chip);
  });

  // Append button that scrolls to internship missions
  const moreLi = document.createElement("li");
  moreLi.classList.add("chip", "chip--more");

  const moreLink = document.createElement("a");
  moreLink.href = "#internships";
  moreLink.textContent = "Explore Some Internships";
  moreLink.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector("#internships");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });

  moreLi.append(moreLink);
  container.append(moreLi);

  // Update dynamic numbers in hero and footer
  updateSummaryStatistics();
}


// --- INTERNSHIPS SECTION ---

/**
 * Builds a single internship offer card.
 * Displays position title, hiring entity, wilaya, monthly stipend, and remaining spots.
 */
function createInternshipCard(offer) {
  // Main card container
  const card = document.createElement("article");
  card.classList.add("internship-card");
  card.dataset.id = offer.id;

  // Card header with category tag and location
  const header = document.createElement("div");
  header.classList.add("internship-card__header");

  const typeBadge = document.createElement("span");
  typeBadge.classList.add("internship-card__type");
  typeBadge.textContent = offer.type;

  const wilayaTag = document.createElement("span");
  wilayaTag.classList.add("internship-card__wilaya");
  wilayaTag.textContent = `📍 ${offer.wilaya}`;

  header.append(typeBadge, wilayaTag);

  // Position title and recruiting company
  const title = document.createElement("h3");
  title.classList.add("internship-card__title");
  title.textContent = offer.title;

  const company = document.createElement("p");
  company.classList.add("internship-card__company");
  company.textContent = offer.company;

  // Card footer with stipend and remaining spots
  const footer = document.createElement("div");
  footer.classList.add("internship-card__footer");

  const stipend = document.createElement("span");
  stipend.classList.add("internship-card__stipend");
  stipend.textContent = `${offer.stipend.toLocaleString()} DZD / month`;

  const spots = document.createElement("span");
  spots.classList.add("internship-card__spots");
  spots.textContent = `${offer.spots} positions left`;

  footer.append(stipend, spots);

  // Assemble full card
  card.append(header, title, company, footer);
  return card;
}

/**
 * Renders all internship cards into the #internships-list container.
 */
function renderInternships() {
  const container = document.querySelector("#internships-list");
  if (!container) return;

  container.innerHTML = "";

  if (!siteData || !Array.isArray(siteData.internships)) return;

  siteData.internships.forEach((offer) => {
    const card = createInternshipCard(offer);
    container.append(card);
  });
}


// --- UNIVERSITIES SECTION ---

/**
 * Builds a single university partner card.
 * Displays institution name, campus wilaya, and student enrollment.
 */
function createUniversityCard(univ) {
  // Main card container
  const card = document.createElement("article");
  card.classList.add("university-card");
  card.dataset.id = univ.id;

  // University name
  const name = document.createElement("h3");
  name.classList.add("university-card__name");
  name.textContent = univ.name;

  // Information footer with location and student count
  const meta = document.createElement("div");
  meta.classList.add("university-card__meta");

  const wilayaTag = document.createElement("span");
  wilayaTag.classList.add("university-card__wilaya");
  wilayaTag.textContent = `📍 ${univ.wilaya}`;

  const studentsTag = document.createElement("span");
  studentsTag.textContent = `${univ.students.toLocaleString()} students`;

  meta.append(wilayaTag, studentsTag);

  // Assemble card
  card.append(name, meta);
  return card;
}

/**
 * Renders all university partner cards into the #universities-list container.
 */
function renderUniversities() {
  const container = document.querySelector("#universities-list");
  if (!container) return;

  container.innerHTML = "";

  if (!siteData || !Array.isArray(siteData.universities)) return;

  siteData.universities.forEach((univ) => {
    const card = createUniversityCard(univ);
    container.append(card);
  });
}


// --- DYNAMIC STATISTICS ---

/**
 * Calculates global opportunity metrics and writes them to the HTML slots.
 */
function updateSummaryStatistics() {
  if (!siteData || !Array.isArray(siteData.wilayas)) return;

  // Calculate sum, count, and average from wilayas data
  const totalOpps = siteData.wilayas.reduce((sum, item) => sum + item.opportunities, 0);
  const totalCount = siteData.wilayas.length;
  const avgOpps = totalCount > 0 ? Math.round(totalOpps / totalCount) : 0;
  const totalUniversities = Array.isArray(siteData.universities) ? siteData.universities.length : 0;

  // Find currently active wilaya
  const activeWilaya = siteData.wilayas.find((w) => w.active);

  // Target DOM elements
  const totalOpportunitiesEl = document.querySelector("#total-opportunities");
  const totalWilayasEl = document.querySelector("#total-wilayas");
  const avgOpportunitiesEl = document.querySelector("#avg-opportunities");
  const navUniversitiesCountEl = document.querySelector("#nav-universities-count");
  const barWilayasCountEl = document.querySelector("#bar-wilayas-count");
  const barOpportunitiesCountEl = document.querySelector("#bar-opportunities-count");

  // Write calculated numbers into elements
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
}


// --- NAVIGATION & SCROLL INTERACTIONS ---

/**
 * Updates the active indicator dot in the navigation bar for a given section.
 */
function setActiveNavLink(sectionId) {
  const navLinks = document.querySelectorAll(".nav__links a");
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${sectionId}`) {
      link.classList.add("is-active");
    } else {
      link.classList.remove("is-active");
    }
  });
}

/**
 * Enables smooth auto-scrolling when clicking navigation bar links.
 */
function setupAutoScroll() {
  const scrollAnchors = document.querySelectorAll('a[href^="#"]');
  const sections = document.querySelectorAll("section[id]");

  // Temporarily pauses scroll spy during click-triggered smooth scrolling
  let isAutoScrolling = false;
  let scrollEndTimer = null;

  function resumeScrollSpyWhenIdle() {
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(() => {
      isAutoScrolling = false;
    }, 150);
  }

  // Smooth scroll click handler
  scrollAnchors.forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();

        // Keep the clicked link active without flickering over intermediate sections
        isAutoScrolling = true;
        setActiveNavLink(targetSection.getAttribute("id"));
        resumeScrollSpyWhenIdle();

        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Scroll spy: highlights the active section link as the user scrolls manually
  window.addEventListener("scroll", () => {
    if (isAutoScrolling) {
      resumeScrollSpyWhenIdle();
      return;
    }

    let currentId = sections[0] ? sections[0].getAttribute("id") : "";
    const scrollPosition = window.scrollY + 180;

    // Activate the last section when reaching the bottom of the page
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;
    if (atBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].getAttribute("id");
    } else {
      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) {
          currentId = section.getAttribute("id");
        }
      });
    }

    if (currentId) {
      setActiveNavLink(currentId);
    }
  });
}


// --- MAIN ENTRY POINT ---

/**
 * Populates all dynamic sections on the home page.
 */
function render() {
  renderWilayas();
  renderInternships();
  renderUniversities();
}

// Start rendering when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    render();
    setupAutoScroll();
  });
} else {
  render();
  setupAutoScroll();
}
