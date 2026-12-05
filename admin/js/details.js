"use strict";

/**
 * Admin-only details page.
 * ------------------------
 * This page shows one record from the admin data.
 * The record type and id come from the URL, for example:
 *   details.html?type=user&id=1
 *   details.html?type=company&id=2
 *   details.html?type=offer&id=3
 *
 * It only shows the information an admin needs.
 * It does not reuse the student portal or the company portal pages.
 */

const detailPageTitle = document.querySelector("#detail-page-title");
const detailPageSubtitle = document.querySelector("#detail-page-subtitle");
const detailContent = document.querySelector("#detail-content");
const detailStatus = document.querySelector("#detail-status");
const backLink = document.querySelector("#back-link");

const statusLabels = {
  pending: { text: "Waiting for approval", tone: "amber" },
  approved: { text: "Approved", tone: "green" }
};

function getStatus(status) {
  return statusLabels[status] || { text: status, tone: "amber" };
}

/* Build one labelled box in the details grid. */
function makeDetailRow(label, value) {
  const row = makeElement("div", "detail-row");
  const shownValue =
    value === undefined || value === null || value === "" ? "—" : String(value);

  row.append(
    makeElement("p", "detail-label", label),
    makeElement("p", "detail-value", shownValue)
  );
  return row;
}

/* Put the record heading, badge, details, and optional admin action on the page. */
function renderDetail(detail) {
  const head = makeElement("div", "detail-head");

  if (detail.avatar) {
    const avatarClasses = ["avatar", "detail-avatar", detail.avatar.tone]
      .filter(Boolean)
      .join(" ");
    const avatar = makeElement("div", avatarClasses, detail.avatar.text);
    avatar.setAttribute("aria-hidden", "true");
    head.append(avatar);
  }

  const heading = makeElement("div", "detail-heading");
  heading.append(
    makeElement("p", "detail-kicker", detail.kicker),
    makeElement("h2", "detail-title", detail.title)
  );

  if (detail.subtitle) {
    heading.append(makeElement("p", "detail-subtitle", detail.subtitle));
  }

  if (detail.badge) {
    heading.append(makeElement("span", `badge ${detail.badge.tone}`, detail.badge.text));
  }

  head.append(heading);

  const grid = makeElement("div", "detail-grid");
  grid.append(...detail.rows.map(([label, value]) => makeDetailRow(label, value)));

  const parts = [head, grid];

  if (detail.action) {
    const actions = makeElement("div", "detail-actions");
    const approveButton = makeElement("button", "btn", detail.action);
    approveButton.type = "button";
    approveButton.dataset.action = "approve";
    actions.append(approveButton);
    parts.push(actions);
  }

  detailContent.replaceChildren(...parts);
}

function buildUserDetail(user) {
  const roleLabel = user.role === "student" ? "Student" : "Company";

  return {
    kicker: "Account details",
    title: user.name,
    subtitle: user.affiliation,
    avatar: { text: user.initials, tone: user.avatarTone },
    badge: { text: user.status, tone: user.statusTone },
    rows: [
      ["Account type", roleLabel],
      ["Identifier", user.identifier],
      ["Affiliation", user.affiliation],
      ["Wilaya", user.wilaya],
      ["Account status", user.status]
    ]
  };
}

function buildCompanyDetail(company) {
  const status = getStatus(company.status);

  return {
    kicker: "Company verification",
    title: company.name,
    subtitle: `${company.wilaya} · ${company.audit}% of checks passed`,
    avatar: { text: company.initials, tone: company.tone },
    badge: { text: status.text, tone: status.tone },
    rows: [
      ["Company", company.name],
      ["Wilaya", company.wilaya],
      ["Commercial registry (CNRC)", company.cnrc],
      ["Tax ID (NIF)", company.nif],
      ["Verification details", company.details],
      ["Checks passed", `${company.audit}%`],
      ["Moderation status", status.text]
    ],
    action: company.status === "pending" ? "Approve company" : null
  };
}

function buildOfferDetail(offer) {
  const status = getStatus(offer.status);

  return {
    kicker: "Internship offer review",
    title: offer.title,
    subtitle: `${offer.company} · ${offer.wilaya}`,
    avatar: { text: offer.initials, tone: offer.tone },
    badge: { text: status.text, tone: status.tone },
    rows: [
      ["Company", offer.company],
      ["Location", offer.wilaya],
      ["Monthly pay", `${offer.stipend.toLocaleString("en-US")} DZD`],
      ["Supervisor", offer.mentor],
      ["Moderation note", offer.note],
      ["Moderation status", status.text]
    ],
    action: offer.status === "pending" ? "Approve offer" : null
  };
}

const detailConfigs = {
  user: {
    list: "users.html",
    listName: "Users",
    nav: "user",
    data: () => siteData.users,
    build: buildUserDetail
  },
  company: {
    list: "verifications.html",
    listName: "Company checks",
    nav: "company",
    data: () => siteData.companies,
    build: buildCompanyDetail
  },
  offer: {
    list: "offers.html",
    listName: "Internship offers",
    nav: "offer",
    data: () => siteData.offers,
    build: buildOfferDetail
  }
};

const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const id = Number(params.get("id"));
const config = detailConfigs[type];

let currentConfig = null;
let currentItem = null;

function showMissing(message) {
  detailContent.replaceChildren(makeElement("p", "detail-missing", message));
}

function showRecord(item) {
  currentItem = item;
  const detail = config.build(item);
  detailPageTitle.textContent = detail.kicker;
  detailPageSubtitle.textContent = detail.subtitle || "Admin information";
  renderDetail(detail);
}

/* Approve the current company or offer from the details page. */
detailContent.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='approve']");
  if (!button || !currentConfig || !currentItem) return;

  currentItem.status = "approved";
  detailStatus.textContent = `${currentItem.name || currentItem.title} is now approved.`;
  showRecord(currentItem);
});

if (!config) {
  detailPageTitle.textContent = "Details";
  detailPageSubtitle.textContent = "This details page is not valid.";
  showMissing("This details page is not valid. Please go back and choose an item.");
} else {
  currentConfig = config;
  backLink.href = config.list;
  backLink.textContent = `← Back to ${config.listName}`;

  const navLink = document.querySelector(`.nav a[data-nav='${config.nav}']`);
  if (navLink) {
    navLink.setAttribute("aria-current", "page");
  }

  const item = config.data().find((entry) => entry.id === id);

  if (!item) {
    detailPageTitle.textContent = "Details";
    detailPageSubtitle.textContent = "These details were not found.";
    showMissing("We could not find these details. Please go back and choose an item.");
  } else {
    showRecord(item);
  }
}
