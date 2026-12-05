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

  const actionsCell = document.createElement("td");
  const viewLink = makeElement("a", "btn", "View details");
  viewLink.href = detailsUrl("wilaya", wilaya.id);
  actionsCell.append(viewLink);

  row.append(nameCell, universitiesCell, conventionsCell, complianceCell, actionsCell);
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

renderDashboard();
