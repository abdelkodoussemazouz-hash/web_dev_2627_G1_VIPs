"use strict";

/* =====================================================
   notifications.js - Beginner-Friendly Notifications
   ===================================================== */

const listEl = document.querySelector("#notifications-list");
const summaryEl = document.querySelector("#notifications-summary");
const markAllBtn = document.querySelector("#mark-all-read-btn");
const filterButtons = document.querySelectorAll(".notif-filter-btn");

let activeFilter = "all";
const savedNotifications = readStorage(COMPANY_STORAGE_KEYS.notifications, null);
const notifications = Array.isArray(savedNotifications)
  ? savedNotifications
  : siteData.notifications.slice();

function saveNotifications() {
  writeStorage(COMPANY_STORAGE_KEYS.notifications, notifications);
}

function renderNotifications() {
  listEl.innerHTML = "";

  const unreadCount = notifications.filter(function (n) { return !n.read; }).length;
  if (summaryEl) {
    summaryEl.textContent = notifications.length + " Total · " + unreadCount + " Unread";
  }

  const filtered = notifications.filter(function (item) {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !item.read;
    return item.type === activeFilter;
  });

  filtered.forEach(function (item) {
    const box = makeElement("div", "box notice");
    if (item.highlight) box.classList.add("notice-green");
    if (!item.read) box.classList.add("notice-unread");

    const icon = makeElement("div", "notice-icon " + (item.iconBg || "bg-blue"), item.icon || "🔔");
    const textWrap = makeElement("div", "notice-text");
    textWrap.append(
      makeElement("h3", "", item.title),
      makeElement("p", "", item.message),
      makeElement("span", "notice-time " + (item.timeClass || "text-blue"), item.time + (item.read ? " · Read" : " · Unread"))
    );

    const actions = makeElement("div", "notice-actions");

    if (!item.read) {
      const readBtn = makeElement("button", "btn btn-glass btn-small", "Mark Read");
      readBtn.type = "button";
      readBtn.addEventListener("click", function () {
        item.read = true;
        saveNotifications();
        renderNotifications();
      });
      actions.append(readBtn);
    }

    if (item.actionHref) {
      const link = makeElement("a", "btn btn-coral btn-small", item.actionLabel || "Open ↗");
      link.href = item.actionHref;
      link.addEventListener("click", function () {
        item.read = true;
        saveNotifications();
      });
      actions.append(link);
    }

    box.append(icon, textWrap, actions);
    listEl.append(box);
  });

  if (filtered.length === 0) {
    const emptyText = activeFilter === "unread"
      ? "All caught up! No unread notifications."
      : "No notifications in this category.";
    listEl.append(makeElement("div", "box empty-message", emptyText));
  }
}

filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    activeFilter = btn.dataset.filter || "all";
    filterButtons.forEach(function (b) {
      b.classList.toggle("btn-coral", b === btn);
      b.classList.toggle("btn-glass", b !== btn);
    });
    renderNotifications();
  });
});

if (markAllBtn) {
  markAllBtn.addEventListener("click", function () {
    notifications.forEach(function (item) {
      item.read = true;
    });
    saveNotifications();
    renderNotifications();
  });
}

renderNotifications();
