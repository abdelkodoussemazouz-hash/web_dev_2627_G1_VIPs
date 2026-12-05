"use strict";

/**
 * Admin-only details page.
 * ------------------------
 * Shows a complete, read-only general overview for one user, company check,
 * or internship offer along with admin moderation actions (approve, ban/unban).
 * Student-only and company-only self-service actions are intentionally omitted.
 */

const detailPageTitle = document.querySelector("#detail-page-title");
const detailPageSubtitle = document.querySelector("#detail-page-subtitle");
const detailContent = document.querySelector("#detail-content");
const detailStatus = document.querySelector("#detail-status");
const backLink = document.querySelector("#back-link");

const statusLabels = {
  pending: { text: "Waiting for approval", tone: "amber" },
  approved: { text: "Approved", tone: "green" },
  banned: { text: "Banned", tone: "rose" }
};

function getStatus(status) {
  return statusLabels[status] || { text: status, tone: "amber" };
}

function formatText(value) {
  return value === undefined || value === null || value === "" ? "—" : String(value);
}

/* Build one labelled box in a details grid. */
function makeDetailRow(label, value) {
  const row = makeElement("div", "detail-row");
  row.append(
    makeElement("p", "detail-label", label),
    makeElement("p", "detail-value", formatText(value))
  );
  return row;
}

/* Build a labelled grid of rows. */
function makeGrid(rows) {
  const grid = makeElement("div", "detail-grid");
  grid.append(...rows.map(([label, value]) => makeDetailRow(label, value)));
  return grid;
}

/* Build a card with a label and custom content nodes. */
function makeDetailCard(label, ...children) {
  const card = makeElement("div", "detail-card");
  card.append(makeElement("p", "detail-label", label), ...children);
  return card;
}

/* Build a pill list element (read-only tags). */
function makeTagsElement(items) {
  const list = makeElement("div", "detail-tags");
  if (!items || items.length === 0) {
    list.append(makeElement("span", "detail-text", "—"));
  } else {
    items.forEach((entry) => list.append(makeElement("span", "detail-tag", entry)));
  }
  return list;
}

/* Build a labelled pill list card (read-only tags). */
function makeTagsCard(label, items) {
  return makeDetailCard(label, makeTagsElement(items));
}

/* Build a bulleted list element. */
function makeListElement(items) {
  const list = makeElement("ul", "detail-list");
  if (!items || items.length === 0) {
    list.append(makeElement("li", "", "—"));
  } else {
    items.forEach((entry) => list.append(makeElement("li", "", entry)));
  }
  return list;
}

/* Build a labelled bulleted list card. */
function makeListCard(label, items) {
  return makeDetailCard(label, makeListElement(items));
}

/* Build a card containing stacked structured entries (education, leads, checks). */
function makeEntriesCard(label, entries, renderEntry) {
  const list = makeElement("div", "detail-list");
  if (!entries || entries.length === 0) {
    list.append(makeElement("p", "detail-text", "—"));
  } else {
    entries.forEach((entry) => {
      const box = makeElement("div", "detail-subitem");
      renderEntry(box, entry);
      list.append(box);
    });
  }
  return makeDetailCard(label, list);
}

/* Wrap content in a titled overview section. */
function makeSection(title, ...blocks) {
  const section = makeElement("section", "detail-section");
  section.append(makeElement("h3", "detail-section-title", title), ...blocks);
  return section;
}

/* Render the header, admin moderation actions, and overview sections. */
function renderDetail(detail) {
  const headRow = makeElement("div", "detail-head-row");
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
  headRow.append(head);

  if (detail.actions && detail.actions.length > 0) {
    const actionsBar = makeElement("div", "detail-actions");
    detail.actions.forEach(function (act) {
      const cls = act.style ? `btn ${act.style}` : "btn";
      const button = makeElement("button", cls, act.label);
      button.type = "button";
      button.dataset.action = act.action;
      actionsBar.append(button);
    });
    headRow.append(actionsBar);
  }

  detailContent.replaceChildren(headRow, ...detail.sections);
}

/* Return the appropriate Ban / Unban button descriptor for an account. */
function accountBanAction(isBanned) {
  return isBanned
    ? { action: "unban", label: "Unban account", style: "ghost" }
    : { action: "ban", label: "Ban account", style: "danger" };
}

/* Build a complete student profile overview without student portal actions. */
function buildStudentDetail(user) {
  const thesis = user.thesis || {};
  const identityRows = [
    ["Account type", "Student"],
    ["Student ID (MESRS PROGRES)", user.identifier],
    ["Institutional email", user.email],
    ["Phone number", user.phone],
    ["University & faculty", user.affiliation],
    ["Degree & academic track", user.degree],
    ["Graduation class", user.graduationYear],
    ["Residence & wilaya", `${user.address || user.wilaya} (${user.wilaya})`],
    ["Account status", user.status],
    ["Registered since", user.joinedDate]
  ];

  const skillsSplit = makeElement("div", "detail-split");
  skillsSplit.append(
    makeTagsCard("Verified technical competencies", user.skills),
    makeListCard("Language proficiencies", user.languages)
  );

  const academicSplit = makeElement("div", "detail-split");
  academicSplit.append(
    makeEntriesCard("Academic cursus & higher education", user.education, function (box, edu) {
      box.append(
        makeElement("strong", "", edu.degree),
        makeElement("small", "", edu.school),
        makeElement("p", "detail-text", edu.detail)
      );
    }),
    makeDetailCard(
      "Registered PFE thesis overview",
      makeElement("p", "detail-value", formatText(thesis.title)),
      makeElement("p", "detail-text", formatText(thesis.abstract)),
      makeElement("p", "detail-text", `Academic mentor: ${formatText(thesis.academicMentor)}`),
      makeElement("p", "detail-text", `Industrial lead: ${formatText(thesis.industrialMentor)}`),
      makeElement("p", "detail-text", `Agreement: ${formatText(thesis.conventionRef)}`)
    )
  );

  return {
    kicker: "Student account overview",
    title: user.name,
    subtitle: `${user.degree || "Student"} · ${user.affiliation}`,
    avatar: { text: user.initials, tone: user.avatarTone },
    badge: { text: user.status, tone: user.statusTone },
    actions: [accountBanAction(Boolean(user.banned))],
    sections: [
      makeSection("Identity & contact overview", makeGrid(identityRows)),
      makeSection("Skills & languages", skillsSplit),
      makeSection("Academic cursus & PFE overview", academicSplit)
    ]
  };
}

/* Shared builder for both company accounts and company verification records. */
function buildCompanyOverview(record, options) {
  const identityRows = [
    ["Record type", options.recordType],
    ["Legal company name", record.fullName || record.name],
    ["Industry / tagline", record.tagline || record.affiliation],
    ["Headquarters", record.headquarters],
    ["Operational area & wilaya", `${record.operationalArea || "Regional"} · ${record.wilaya}`],
    ["Official email", record.email],
    ["Phone number", record.phone],
    ["Accreditation & license", `${formatText(record.accreditation)} (${formatText(record.licenseValid)})`],
    ...options.extraIdentityRows,
    ["Status", options.statusText]
  ];

  const complianceRows = [
    ["Commercial registry (CNRC)", `${formatText(record.cnrc)} · ${formatText(record.registryLocation)}`],
    ["Tax ID (NIF)", record.nif],
    ["Accreditation number", record.accreditationNumber],
    ["Tripartite conventions issued", formatText(record.conventionsIssued)],
    ["Annual trainee capacity", record.annualTrainees ? `${record.annualTrainees} trainees / year` : "—"],
    ["Partner universities", record.partnerUniversities ? `${record.partnerUniversities} institutions` : "—"]
  ];

  const policyCard = makeDetailCard(
    "National internship & PFE policy",
    makeElement("p", "detail-text", formatText(record.policy))
  );
  policyCard.style.marginTop = "14px";

  const auditSplit = makeElement("div", "detail-split");
  auditSplit.append(
    makeEntriesCard("Compliance & safety checks", record.checks, function (box, check) {
      box.append(
        makeElement("strong", "", check.label),
        makeElement("small", "", `${check.document} · Audited ${check.auditDate}`),
        makeElement("p", "detail-text", `Status: ${check.status}`)
      );
    }),
    makeEntriesCard("University relations leads", record.leads, function (box, lead) {
      box.append(
        makeElement("strong", "", lead.name),
        makeElement("small", "", `${lead.role} · ${lead.department}`),
        makeElement("p", "detail-text", lead.email)
      );
    })
  );

  return {
    kicker: options.kicker,
    title: record.name,
    subtitle: record.tagline || `${record.wilaya} · ${record.affiliation || ""}`,
    avatar: { text: record.initials, tone: options.avatarTone },
    badge: options.badge,
    actions: options.actions,
    sections: [
      makeSection("Organization & contact overview", makeGrid(identityRows)),
      makeSection("Legal, tax & internship policy", makeGrid(complianceRows), policyCard),
      makeSection("Verification pillars & university contacts", auditSplit)
    ]
  };
}

function buildUserDetail(user) {
  if (user.role === "student") {
    return buildStudentDetail(user);
  }

  return buildCompanyOverview(user, {
    kicker: "Company account overview",
    recordType: "Company account",
    avatarTone: user.avatarTone,
    badge: { text: user.status, tone: user.statusTone },
    statusText: user.status,
    extraIdentityRows: [],
    actions: [accountBanAction(Boolean(user.banned))]
  });
}

function buildCompanyDetail(company) {
  const status = getStatus(company.status);
  const actions = [];

  if (company.status === "pending") {
    actions.push({ action: "approve", label: "Approve company", style: "" });
  }
  actions.push(accountBanAction(company.status === "banned"));

  return buildCompanyOverview(company, {
    kicker: "Company verification overview",
    recordType: "Company verification",
    avatarTone: company.tone,
    badge: { text: status.text, tone: status.tone },
    statusText: status.text,
    extraIdentityRows: [
      ["Checks passed", `${company.audit}%`],
      ["Verification note", company.details]
    ],
    actions
  });
}

function buildOfferDetail(offer) {
  const status = getStatus(offer.status);
  const overviewRows = [
    ["Company", offer.company],
    ["Division / lab", offer.department],
    ["Location", offer.wilaya],
    ["Monthly pay", `${offer.stipend.toLocaleString("en-US")} DZD`],
    ["Duration", offer.duration],
    ["Academic level", offer.level],
    ["Industry sector", offer.sector],
    ["Application deadline", offer.deadline],
    ["Supervisor", `${offer.mentor}${offer.mentorRole ? ` (${offer.mentorRole})` : ""}`],
    ["Moderation status", status.text]
  ];

  const noteLabel = makeElement("p", "detail-label", "Moderation note");
  noteLabel.style.marginTop = "18px";

  const deliverablesLabel = makeElement("p", "detail-label", "Expected deliverables");
  deliverablesLabel.style.marginTop = "18px";

  const missionSplit = makeElement("div", "detail-split");
  missionSplit.append(
    makeDetailCard(
      "Mission description",
      makeElement("p", "detail-text", formatText(offer.description)),
      deliverablesLabel,
      makeListElement(offer.deliverables)
    ),
    makeDetailCard(
      "Required skills",
      makeTagsElement(offer.skills),
      noteLabel,
      makeElement("p", "detail-text", formatText(offer.note))
    )
  );

  const actions = offer.status === "pending"
    ? [{ action: "approve", label: "Approve offer", style: "" }]
    : [];

  return {
    kicker: "Internship offer overview",
    title: offer.title,
    subtitle: `${offer.company} · ${offer.department || offer.wilaya}`,
    avatar: { text: offer.initials, tone: offer.tone },
    badge: { text: status.text, tone: status.tone },
    actions,
    sections: [
      makeSection("Offer & supervision overview", makeGrid(overviewRows)),
      makeSection("Mission details & moderation", missionSplit)
    ]
  };
}

function buildWilayaDetail(wilaya) {
  const complianceTone = wilaya.compliance >= 99 ? "green" : "amber";
  const overviewRows = [
    ["Wilaya", `${wilaya.code} - ${wilaya.name}`],
    ["Active internship agreements", `${wilaya.conventions.toLocaleString("en-US")} agreements`],
    ["Rules followed", `${wilaya.compliance}%`],
    ["Active host companies", formatText(wilaya.activeCompanies)],
    ["Completed PFE theses", wilaya.completedPfe ? wilaya.completedPfe.toLocaleString("en-US") : "—"],
    ["Average monthly stipend", wilaya.averageStipend ? `${wilaya.averageStipend.toLocaleString("en-US")} DZD` : "—"],
    ["Regional coordinator", wilaya.coordinator],
    ["Contact email", wilaya.email],
    ["Contact phone", wilaya.phone]
  ];

  const sectorsLabel = makeElement("p", "detail-label", "Top internship sectors");
  sectorsLabel.style.marginTop = "18px";

  const ecosystemSplit = makeElement("div", "detail-split");
  ecosystemSplit.append(
    makeDetailCard(
      "Partner universities & schools",
      makeElement("p", "detail-text", formatText(wilaya.universities)),
      makeListElement(wilaya.institutions)
    ),
    makeDetailCard(
      "Active host companies",
      makeListElement(wilaya.featuredCompanies),
      sectorsLabel,
      makeTagsElement(wilaya.topSectors)
    )
  );

  const complianceCard = makeDetailCard(
    "Tripartite convention & safety compliance",
    makeElement("p", "detail-text", formatText(wilaya.complianceNotes))
  );

  return {
    kicker: "Wilaya internship overview",
    title: `${wilaya.code} - ${wilaya.name}`,
    subtitle: `${wilaya.conventions.toLocaleString("en-US")} active agreements · ${wilaya.compliance}% compliance`,
    avatar: { text: wilaya.code, tone: wilaya.compliance >= 99 ? "green" : "peach" },
    badge: { text: `${wilaya.compliance}% OK ✓`, tone: complianceTone },
    actions: [],
    sections: [
      makeSection("Regional agreements & coordination", makeGrid(overviewRows)),
      makeSection("Universities & host ecosystem", ecosystemSplit),
      makeSection("Compliance monitoring", complianceCard)
    ]
  };
}

const detailConfigs = {
  wilaya: {
    list: "dashboard.html",
    listName: "Dashboard",
    nav: "wilaya",
    data: () => siteData.wilayas,
    build: buildWilayaDetail
  },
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

function setStatusMessage(message, isWarning) {
  detailStatus.textContent = message;
  detailStatus.classList.toggle("rose", Boolean(isWarning));
}

function showRecord(item) {
  currentItem = item;
  const detail = config.build(item);
  detailPageTitle.textContent = detail.kicker;
  detailPageSubtitle.textContent = detail.subtitle || "Admin information";
  renderDetail(detail);
}

/* Handle Approve, Ban account, and Unban account actions on the details page. */
detailContent.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action]");
  if (!button || !currentConfig || !currentItem) return;

  const action = button.dataset.action;
  const label = currentItem.name || currentItem.title;

  if (action === "approve") {
    currentItem.status = "approved";
    if (type === "company") {
      currentItem.prevStatus = "approved";
    }
    setStatusMessage(`${label} is now approved.`, false);
  } else if (action === "ban") {
    if (type === "user") {
      applyUserBan(currentItem, true);
    } else if (type === "company") {
      applyCompanyBan(currentItem, true);
    }
    setStatusMessage(`${label} account has been banned.`, true);
  } else if (action === "unban") {
    if (type === "user") {
      applyUserBan(currentItem, false);
    } else if (type === "company") {
      applyCompanyBan(currentItem, false);
    }
    setStatusMessage(`${label} account has been restored.`, false);
  } else {
    return;
  }

  saveAdminState();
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
