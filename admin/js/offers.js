"use strict";

/**
 * Offer moderation queue (Lab 6, Tasks 4 and 6)
 * ----------------------------------------------
 * Shows only offers with status "pending". Approving an offer
 * changes its status in siteData and renders the queue again.
 */

const offerList = document.querySelector("#offer-list");
const offerTitle = document.querySelector("#o-title");
const offerStatus = document.querySelector("#offer-status");
const offerSearch = document.querySelector("#search");

/* Build one queue item for one offer. */
function createOfferItem(offer) {
  const item = document.createElement("article");
  item.className = "item";
  item.dataset.id = offer.id;

  const mark = makeElement("div", `item-mark ${offer.tone}`.trim(), offer.initials);
  mark.setAttribute("aria-hidden", "true");

  const body = makeElement("div", "item-body");
  body.append(
    makeElement("h3", "item-title", `${offer.company}: ${offer.title}`),
    makeElement(
      "p",
      "item-meta",
      `Pay: ${offer.stipend.toLocaleString("en-US")} DZD/month · ` +
      `Supervisor: ${offer.mentor} · ${offer.wilaya}`
    ),
    makeElement("p", `item-note ${offer.noteTone}`.trim(), offer.note)
  );

  const badge = makeElement("span", "badge amber", "Waiting for review");

  const actions = makeElement("div", "item-actions");
  const viewLink = makeElement("a", "btn ghost", "View details");
  viewLink.href = `../student/internship-details.html?id=${offer.id}`;

  const approveButton = makeElement("button", "btn", "Approve offer ↗");
  approveButton.type = "button";
  approveButton.dataset.action = "approve";

  actions.append(viewLink, approveButton);
  item.append(mark, body, badge, actions);
  return item;
}

/* Rebuild the queue and the pending counter. */
function renderOffers() {
  const pendingOffers = siteData.offers.filter((offer) => offer.status === "pending");

  offerTitle.textContent =
    `Offers waiting for approval (${pendingOffers.length})`;

  const visibleOffers = pendingOffers.filter(function (offer) {
    return matchesSearch(
      `${offer.company} ${offer.title} ${offer.mentor} ${offer.wilaya}`,
      offerSearch.value
    );
  });

  if (visibleOffers.length === 0) {
    const message = pendingOffers.length === 0
      ? "No offers are waiting right now."
      : "No offer matches your search.";
    offerList.replaceChildren(makeElement("p", "queue-empty", message));
    return;
  }

  offerList.replaceChildren(...visibleOffers.map(createOfferItem));
}

/* Event delegation: one listener for all Approve buttons. */
offerList.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='approve']");
  if (!button) return;

  const item = button.closest(".item");
  const offer = siteData.offers.find(
    (candidate) => candidate.id === Number(item.dataset.id)
  );
  if (!offer) return;

  offer.status = "approved";
  offerStatus.textContent = `The offer "${offer.title}" is now approved.`;
  renderOffers();
});

offerSearch.addEventListener("input", renderOffers);
renderOffers();
