"use strict";

/**
 * Post-PFE quality ratings (Lab 6, Tasks 4 and 6)
 * -------------------------------------------------
 * Shows the quality ratings and their computed average. Auditing a
 * dossier changes its status in siteData and renders the list again.
 */

const feedbackList = document.querySelector("#feedback-list");
const feedbackTitle = document.querySelector("#f-title");
const feedbackStatus = document.querySelector("#feedback-status");
const feedbackSearch = document.querySelector("#search");

/* Build one item for one quality rating. */
function createFeedbackItem(feedback) {
  const item = document.createElement("article");
  item.className = "item";
  item.dataset.id = feedback.id;

  const mark = makeElement("div", `item-mark ${feedback.tone}`.trim(), feedback.initials);
  mark.setAttribute("aria-hidden", "true");

  const body = makeElement("div", "item-body");
  body.append(
    makeElement("h3", "item-title", feedback.company),
    makeElement(
      "p",
      "item-meta",
      `${feedback.completed} finished internships · ` +
      `${feedback.recommended}% of students would recommend this company`
    ),
    makeElement(
      "p",
      "item-note",
      `University satisfaction: ${feedback.satisfaction}%`
    )
  );

  const score = makeElement("p", "score", `${feedback.score} `);
  score.append(makeElement("small", "", "/ 5.0 ★"));

  const isAudited = feedback.status === "audited";
  const auditButton = makeElement(
    "button",
    isAudited ? "btn ghost" : "btn",
    isAudited ? "Checked ✓" : "Mark as checked"
  );
  auditButton.type = "button";
  auditButton.disabled = isAudited;
  if (!isAudited) {
    auditButton.dataset.action = "audit";
  }

  item.append(mark, body, score, auditButton);
  return item;
}

/* Rebuild the list and the computed average. */
function renderFeedback() {
  const totalScore = siteData.feedback.reduce(
    (sum, feedback) => sum + feedback.score,
    0
  );
  const averageScore = totalScore / siteData.feedback.length;

  feedbackTitle.textContent =
    `Company ratings (Average ${averageScore.toFixed(1)} / 5.0)`;

  const visibleFeedback = siteData.feedback.filter(function (feedback) {
    return matchesSearch(feedback.company, feedbackSearch.value);
  });

  if (visibleFeedback.length === 0) {
    feedbackList.replaceChildren(
      makeElement("p", "queue-empty", "No company matches your search.")
    );
    return;
  }

  feedbackList.replaceChildren(...visibleFeedback.map(createFeedbackItem));
}

/* Event delegation: one listener for all Audit buttons. */
feedbackList.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='audit']");
  if (!button) return;

  const item = button.closest(".item");
  const feedback = siteData.feedback.find(
    (candidate) => candidate.id === Number(item.dataset.id)
  );
  if (!feedback) return;

  feedback.status = "audited";
  feedbackStatus.textContent = `${feedback.company} was marked as checked.`;
  renderFeedback();
});

feedbackSearch.addEventListener("input", renderFeedback);
renderFeedback();
