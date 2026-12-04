"use strict";

/**
 * Grievance and mediation log (Lab 6, Tasks 4 and 6)
 * ---------------------------------------------------
 * Shows the open and resolved cases. Resolving a case changes its
 * status in siteData and renders the log again.
 */

const reportList = document.querySelector("#report-list");
const reportTitle = document.querySelector("#r-title");
const reportStatus = document.querySelector("#report-status");
const reportSearch = document.querySelector("#search");

/* Build one item for one grievance case. */
function createReportItem(report) {
  const item = document.createElement("article");
  item.className = "item";
  item.dataset.id = report.id;

  const mark = makeElement("div", `item-mark ${report.tone}`.trim(), report.initials);
  mark.setAttribute("aria-hidden", "true");

  const body = makeElement("div", "item-body");
  body.append(
    makeElement("h3", "item-title", `${report.reference}: ${report.title}`),
    makeElement("p", "item-meta", report.summary),
    makeElement(
      "p",
      `item-note ${report.tone === "rose" ? "rose" : ""}`.trim(),
      report.note
    )
  );

  const isResolved = report.status === "resolved";
  const badge = makeElement(
    "span",
    isResolved ? "badge green" : "badge rose",
    isResolved ? "Resolved" : "Open"
  );

  const action = makeElement(
    "button",
    isResolved ? "btn ghost" : "btn",
    isResolved ? "View Case File ↗" : "Resolve Case ↗"
  );
  action.type = "button";
  if (!isResolved) {
    action.dataset.action = "resolve";
  }

  item.append(mark, body, badge, action);
  return item;
}

/* Rebuild the log and the open / resolved counters. */
function renderReports() {
  const openCount = siteData.reports.filter((report) => report.status === "open").length;
  const resolvedCount = siteData.reports.length - openCount;

  reportTitle.textContent =
    `Active Grievance & Mediation Log (${openCount} Open, ${resolvedCount} Resolved)`;

  const visibleReports = siteData.reports.filter(function (report) {
    return matchesSearch(
      `${report.reference} ${report.title} ${report.summary} ${report.note}`,
      reportSearch.value
    );
  });

  if (visibleReports.length === 0) {
    reportList.replaceChildren(
      makeElement("p", "queue-empty", "No case matches your search.")
    );
    return;
  }

  reportList.replaceChildren(...visibleReports.map(createReportItem));
}

/* Event delegation: one listener for all Resolve buttons. */
reportList.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='resolve']");
  if (!button) return;

  const item = button.closest(".item");
  const report = siteData.reports.find(
    (candidate) => candidate.id === Number(item.dataset.id)
  );
  if (!report) return;

  report.status = "resolved";
  reportStatus.textContent = `Case ${report.reference} has been resolved.`;
  renderReports();
});

reportSearch.addEventListener("input", renderReports);
renderReports();
