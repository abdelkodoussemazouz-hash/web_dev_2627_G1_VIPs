"use strict";

/**
 * Company accreditation queue (Lab 6, Tasks 4 and 6)
 * ---------------------------------------------------
 * Shows only companies with status "pending". Approving a company
 * changes its status in siteData and renders the queue again.
 */

const verificationList = document.querySelector("#verification-list");
const verificationTitle = document.querySelector("#q-title");
const verificationStatus = document.querySelector("#verification-status");
const verificationSearch = document.querySelector("#search");

/* Build one queue item for one company. */
function createCompanyItem(company) {
  const item = document.createElement("article");
  item.className = "item";
  item.dataset.id = company.id;

  const mark = makeElement("div", `item-mark ${company.tone}`.trim(), company.initials);
  mark.setAttribute("aria-hidden", "true");

  const body = makeElement("div", "item-body");
  body.append(
    makeElement("h3", "item-title", `${company.name} (${company.wilaya})`),
    makeElement(
      "p",
      "item-meta",
      `CNRC: ${company.cnrc} · NIF: ${company.nif} · ${company.details}`
    )
  );

  const badge = makeElement("span", "badge green", `Checks passed: ${company.audit}%`);

  const actions = makeElement("div", "item-actions");
  const viewLink = makeElement("a", "btn ghost", "View details");
  viewLink.href = detailsUrl("company", company.id);

  const approveButton = makeElement("button", "btn", "Approve company ↗");
  approveButton.type = "button";
  approveButton.dataset.action = "approve";

  actions.append(viewLink, approveButton);
  item.append(mark, body, badge, actions);
  return item;
}

/* Rebuild the queue and the pending counter. */
function renderVerifications() {
  const pendingCompanies = siteData.companies.filter(
    (company) => company.status === "pending"
  );

  verificationTitle.textContent =
    `Companies waiting for approval (${pendingCompanies.length})`;

  const visibleCompanies = pendingCompanies.filter(function (company) {
    return matchesSearch(
      `${company.name} ${company.wilaya} ${company.cnrc} ${company.nif} ${company.details}`,
      verificationSearch.value
    );
  });

  if (visibleCompanies.length === 0) {
    const message = pendingCompanies.length === 0
      ? "No companies are waiting for approval."
      : "No company matches your search.";
    verificationList.replaceChildren(makeElement("p", "queue-empty", message));
    return;
  }

  verificationList.replaceChildren(...visibleCompanies.map(createCompanyItem));
}

/* Event delegation: one listener for all Approve buttons. */
verificationList.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='approve']");
  if (!button) return;

  const item = button.closest(".item");
  const company = siteData.companies.find(
    (candidate) => candidate.id === Number(item.dataset.id)
  );
  if (!company) return;

  company.status = "approved";
  company.prevStatus = "approved";
  saveAdminState();
  verificationStatus.textContent = `${company.name} is now approved.`;
  renderVerifications();
});

verificationSearch.addEventListener("input", renderVerifications);
renderVerifications();
