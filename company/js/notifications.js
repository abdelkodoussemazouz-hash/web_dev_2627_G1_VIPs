"use strict";

/* =====================================================
   notifications.js - Company Notifications Feed
   Renders alerts from localStorage, supports filtering,
   marking read/all-read, and contextual links.
   ===================================================== */

const listEl = document.querySelector("#notifications-list");
const summaryEl = document.querySelector("#notifications-summary");
const markAllBtn = document.querySelector("#mark-all-read-btn");
const filterButtons = document.querySelectorAll(".notif-filter-btn");

let activeFilter = "all";
const notifications = loadFromStorage(
    COMPANY_STORAGE_KEYS.notifications,
    Array.isArray(siteData.notifications) ? siteData.notifications : []
);

function saveNotifications() {
    saveToStorage(COMPANY_STORAGE_KEYS.notifications, notifications);
}

function renderNotifications() {
    listEl.innerHTML = "";

    const unreadCount = notifications.filter(function (n) { return !n.read; }).length;
    if (summaryEl) {
        summaryEl.textContent = notifications.length + " Total · " + unreadCount + " Unread";
    }

    const filtered = notifications.filter(function (item) {
        if (activeFilter === "all") {
            return true;
        }
        if (activeFilter === "unread") {
            return !item.read;
        }
        return item.type === activeFilter;
    });

    filtered.forEach(function (item) {
        const box = document.createElement("div");
        box.classList.add("box", "notice");
        if (item.highlight) {
            box.classList.add("notice-green");
        }
        if (!item.read) {
            box.classList.add("notice-unread");
        }

        const icon = document.createElement("div");
        icon.classList.add("notice-icon", item.iconBg || "bg-blue");
        icon.textContent = item.icon || "🔔";

        const textWrap = document.createElement("div");
        textWrap.classList.add("notice-text");

        const title = document.createElement("h3");
        title.textContent = item.title;

        const msg = document.createElement("p");
        msg.textContent = item.message;

        const time = document.createElement("span");
        time.classList.add("notice-time", item.timeClass || "text-blue");
        time.textContent = item.time + (item.read ? " · Read" : " · Unread");

        textWrap.append(title, msg, time);

        const actions = document.createElement("div");
        actions.classList.add("notice-actions");

        if (!item.read) {
            const readBtn = document.createElement("button");
            readBtn.type = "button";
            readBtn.classList.add("btn", "btn-glass", "btn-small");
            readBtn.textContent = "Mark Read";
            readBtn.addEventListener("click", function () {
                item.read = true;
                saveNotifications();
                renderNotifications();
            });
            actions.append(readBtn);
        }

        if (item.actionHref) {
            const link = document.createElement("a");
            link.href = item.actionHref;
            link.classList.add("btn", "btn-coral", "btn-small");
            link.textContent = item.actionLabel || "Open ↗";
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
        const empty = document.createElement("div");
        empty.classList.add("box", "empty-message");
        empty.textContent = activeFilter === "unread"
            ? "All caught up! No unread notifications."
            : "No notifications in this category.";
        listEl.append(empty);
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
        showToast("All notifications marked as read.", "success");
    });
}

renderNotifications();
