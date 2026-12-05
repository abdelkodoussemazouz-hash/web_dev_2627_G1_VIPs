"use strict";

/**
 * Admin user directory (Lab 6, Tasks 3 and 4)
 * ---------------------------------------------
 * Builds the table from siteData.users, filters it with the role tabs
 * and the search box, and computes the count shown on each tab.
 */

const usersBody = document.querySelector("#users-body");
const userSearch = document.querySelector("#search");
const usersStatus = document.querySelector("#users-status");
const userTabs = document.querySelectorAll(".tab");

const roleNames = {
  student: "Students",
  enterprise: "Companies",
  dean: "University staff"
};

let activeRole = "all";
let searchQuery = "";

/* Build one <tr> for one directory entry. */
function createUserRow(user) {
  const row = document.createElement("tr");
  row.dataset.id = user.id;
  row.dataset.role = user.role;

  const personCell = document.createElement("td");
  const person = makeElement("div", "person");
  const avatar = makeElement("div", `avatar ${user.avatarTone}`.trim(), user.initials);
  avatar.setAttribute("aria-hidden", "true");

  const personInfo = document.createElement("div");
  personInfo.append(
    makeElement("strong", "", user.name),
    makeElement("small", "", user.identifier)
  );

  person.append(avatar, personInfo);
  personCell.append(person);

  const role = user.role.charAt(0).toUpperCase() + user.role.slice(1);
  const roleCell = makeElement("td", "", `${role} · ${user.affiliation}`);
  const wilayaCell = makeElement("td", "", user.wilaya);

  const statusCell = document.createElement("td");
  statusCell.append(
    makeElement("span", `badge ${user.statusTone}`, user.status)
  );

  const actionsCell = document.createElement("td");
  const viewButton = makeElement("button", "btn", "View");
  viewButton.type = "button";
  viewButton.dataset.action = "view";
  actionsCell.append(viewButton);

  row.append(personCell, roleCell, wilayaCell, statusCell, actionsCell);
  return row;
}

/* Put the current counts on the tabs. */
function updateTabCounts() {
  userTabs.forEach(function (tab) {
    const role = tab.dataset.filter;
    const count = role === "all"
      ? siteData.users.length
      : siteData.users.filter((user) => user.role === role).length;

    tab.textContent = `${role === "all" ? "All users" : roleNames[role]} (${count})`;
  });
}

/* Rebuild the table from the active tab and the search text. */
function renderUsers() {
  const visibleUsers = siteData.users.filter(function (user) {
    const roleMatches = activeRole === "all" || user.role === activeRole;
    const textMatches = matchesSearch(
      `${user.name} ${user.affiliation} ${user.wilaya} ${user.status}`,
      searchQuery
    );

    return roleMatches && textMatches;
  });

  if (visibleUsers.length === 0) {
    const emptyRow = document.createElement("tr");
    const emptyCell = makeElement("td", "table-empty", "No users found. Try a different search.");
    emptyCell.colSpan = 5;
    emptyRow.append(emptyCell);
    usersBody.replaceChildren(emptyRow);
    return;
  }

  usersBody.replaceChildren(...visibleUsers.map(createUserRow));
}

/* Tabs: one filter per role. */
userTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    activeRole = tab.dataset.filter;

    userTabs.forEach(function (otherTab) {
      otherTab.setAttribute("aria-selected", otherTab === tab ? "true" : "false");
    });

    renderUsers();
  });
});

/* Search box: filter the rows as the user types. */
userSearch.addEventListener("input", function () {
  searchQuery = userSearch.value;
  renderUsers();
});

/* View action: show the details of the clicked user. */
usersBody.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='view']");
  if (!button) return;

  const row = button.closest("tr");
  const user = siteData.users.find(
    (candidate) => candidate.id === Number(row.dataset.id)
  );
  if (!user) return;

  usersStatus.textContent =
    `${user.name} — ${user.identifier}. ` +
    `${user.affiliation}, ${user.wilaya}. ` +
    `Status: ${user.status}.`;
});

updateTabCounts();
renderUsers();
