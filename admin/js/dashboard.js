"use strict";

/**
 * Admin dashboard (Lab 6, Tasks 3 and 4)
 * ----------------------------------------
 * Builds the wilaya table from siteData.wilayas and computes the
 * national convention total and the average compliance rate.
 * The search box filters the table rows.
 */

const wilayaBody = document.querySelector("#wilaya-body");
const dashboardSearch = document.querySelector("#search");
const dashboardStatus = document.querySelector("#dashboard-status");
const conventionsStat = document.querySelector("#stat-conventions");
const complianceStat = document.querySelector("#stat-compliance");

/* Build one <tr> for one wilaya. */
function createWilayaRow(wilaya) {
  const row = document.createElement("tr");
  row.dataset.id = wilaya.id;

  const nameCell = makeElement("td", "strong", `${wilaya.code} - ${wilaya.name}`);
  const universitiesCell = makeElement("td", "", wilaya.universities);
  const conventionsCell = makeElement(
    "td",
    "accent",
    `${wilaya.conventions.toLocaleString("en-US")} agreements`
  );

  const complianceCell = document.createElement("td");
  const complianceBadge = makeElement(
    "span",
    "badge",
    `${wilaya.compliance}% OK ✓`
  );
  // The class changes the badge color: green when rules are mostly followed, amber if lower.
  complianceBadge.classList.add(wilaya.compliance >= 99 ? "green" : "amber");
  complianceCell.append(complianceBadge);

  const auditCell = document.createElement("td");
  const viewButton = makeElement("button", "btn", "View");
  viewButton.type = "button";
  viewButton.dataset.action = "view";
  auditCell.append(viewButton);

  row.append(nameCell, universitiesCell, conventionsCell, complianceCell, auditCell);
  return row;
}

/* Show the table and the two computed statistics. */
function renderDashboard() {
  wilayaBody.replaceChildren(...siteData.wilayas.map(createWilayaRow));

  const totalConventions = siteData.wilayas.reduce(
    (sum, wilaya) => sum + wilaya.conventions,
    0
  );
  const totalCompliance = siteData.wilayas.reduce(
    (sum, wilaya) => sum + wilaya.compliance,
    0
  );
  const averageCompliance = totalCompliance / siteData.wilayas.length;

  conventionsStat.textContent = totalConventions.toLocaleString("en-US");
  complianceStat.textContent = `${averageCompliance.toFixed(1)}%`;
}

/* Search: hide the rows whose text does not contain the query. */
dashboardSearch.addEventListener("input", function () {
  const query = dashboardSearch.value;
  document.querySelectorAll("#wilaya-body tr").forEach(function (row) {
    row.hidden = !matchesSearch(row.textContent, query);
  });
});

/* View action: show the details of the clicked wilaya. */
wilayaBody.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='view']");
  if (!button) return;

  const row = button.closest("tr");
  const wilaya = siteData.wilayas.find(
    (candidate) => candidate.id === Number(row.dataset.id)
  );
  if (!wilaya) return;

  dashboardStatus.textContent =
    `${wilaya.code} - ${wilaya.name}: ` +
    `${wilaya.conventions.toLocaleString("en-US")} agreements, ` +
    `${wilaya.compliance}% of rules followed. ` +
    `${wilaya.universities}.`;
});

renderDashboard();
