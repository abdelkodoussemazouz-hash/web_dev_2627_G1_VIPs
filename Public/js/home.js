"use strict";

const wilayaListContainer = document.querySelector("#wilaya-list");

const totalOpportunitiesEl = document.querySelector("#total-opportunities");
const totalWilayasEl = document.querySelector("#total-wilayas");
const avgOpportunitiesEl = document.querySelector("#avg-opportunities");
const navUniversitiesCountEl = document.querySelector("#nav-universities-count");
const barWilayasCountEl = document.querySelector("#bar-wilayas-count");
const barOpportunitiesCountEl = document.querySelector("#bar-opportunities-count");
const logoImg = document.querySelector(".nav__logo img");


function createWilayaElement(wilaya) {
  const li = document.createElement("li");
  li.classList.add("chip", "wilaya-card");
  if (wilaya.active) {
    li.classList.add("is-active");
  }
  li.dataset.id = wilaya.id;
  li.title = `Opportunities in ${wilaya.name}: ${wilaya.opportunities.toLocaleString()}`;

  const dot = document.createElement("i");
  dot.classList.add("chip__dot");

  const nameSpan = document.createElement("span");
  nameSpan.classList.add("wilaya-name");
  nameSpan.textContent = wilaya.name;

  const countSpan = document.createElement("span");
  countSpan.classList.add("wilaya-opportunities");
  countSpan.textContent = ` (${wilaya.opportunities.toLocaleString()})`;

  li.append(dot, nameSpan, countSpan);

  li.addEventListener("click", () => {
    siteData.wilayas.forEach((item) => {
      item.active = item.id === wilaya.id;
    });
    render();
  });

  return li;
}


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

function render() {
  if (!wilayaListContainer) return;

  wilayaListContainer.innerHTML = "";

  if (typeof siteData === "undefined" || !Array.isArray(siteData.wilayas)) {
    console.error("siteData.wilayas is not defined or is not an array.");
    return;
  }

  siteData.wilayas.forEach((wilaya) => {
    const el = createWilayaElement(wilaya);
    wilayaListContainer.append(el);
  });

  const moreLi = document.createElement("li");
  moreLi.classList.add("chip", "chip--more");
  const moreLink = document.createElement("a");
  moreLink.href = "home.html#explore-wilayas";
  moreLink.id = "wilaya-more-link";
  moreLink.textContent = "+64 More →";
  moreLi.append(moreLink);
  wilayaListContainer.append(moreLi);

  updateSummaryStatistics();
}

render();
