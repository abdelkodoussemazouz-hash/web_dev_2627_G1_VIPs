"use strict";

/* =====================================================
   messages.js - Recruiter Messages Console
   Supports switching candidate threads, ?applicantId=,
   filtering contacts, sending messages, and persistence.
   ===================================================== */

const contactsListEl = document.querySelector("#contacts-list");
const contactSearchEl = document.querySelector("#contact-search");
const unreadBadgeEl = document.querySelector("#unread-threads-badge");

const chatAvatarEl = document.querySelector("#chat-avatar");
const chatNameEl = document.querySelector("#chat-name");
const chatSubtitleEl = document.querySelector("#chat-subtitle");
const chatDossierLink = document.querySelector("#chat-dossier-link");
const chatBodyEl = document.querySelector("#chat-body");
const chatFormEl = document.querySelector("#chat-form");
const chatInputEl = document.querySelector("#chat-message-input");

const conversations = loadFromStorage(
    COMPANY_STORAGE_KEYS.messages,
    Array.isArray(siteData.messages) ? siteData.messages : []
);

const applicants = loadApplicants();
let activeConversationId = conversations.length > 0 ? conversations[0].id : null;

// Support opening directly from applicant-details.html?applicantId=<id>
const urlParams = new URLSearchParams(window.location.search);
const targetApplicantId = urlParams.get("applicantId");

if (targetApplicantId) {
    const existingThread = conversations.find(function (conv) {
        return String(conv.applicantId) === String(targetApplicantId);
    });
    if (existingThread) {
        activeConversationId = existingThread.id;
    } else {
        const candidate = applicants.find(function (a) {
            return String(a.id) === String(targetApplicantId);
        });
        if (candidate) {
            const newConv = {
                id: Date.now(),
                applicantId: candidate.id,
                name: candidate.name,
                initials: candidate.initials || getInitials(candidate.name),
                avatarColor: "bg-blue",
                role: candidate.institution + " · " + candidate.stage,
                roleColor: "text-coral",
                subtitle: candidate.degree + " · " + (candidate.offerTitle || "PFE Mission"),
                unread: false,
                thread: []
            };
            conversations.unshift(newConv);
            saveToStorage(COMPANY_STORAGE_KEYS.messages, conversations);
            activeConversationId = newConv.id;
        }
    }
}

function saveMessages() {
    saveToStorage(COMPANY_STORAGE_KEYS.messages, conversations);
}

function getActiveConversation() {
    return conversations.find(function (c) {
        return String(c.id) === String(activeConversationId);
    }) || null;
}

function renderContacts() {
    const query = contactSearchEl ? contactSearchEl.value.trim().toLowerCase() : "";
    contactsListEl.innerHTML = "";

    const unreadCount = conversations.filter(function (c) { return c.unread; }).length;
    if (unreadBadgeEl) {
        unreadBadgeEl.textContent = unreadCount + " Unread";
    }

    const filtered = conversations.filter(function (conv) {
        return (
            conv.name.toLowerCase().includes(query) ||
            (conv.role || "").toLowerCase().includes(query)
        );
    });

    filtered.forEach(function (conv) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.classList.add("contact");
        if (String(conv.id) === String(activeConversationId)) {
            btn.classList.add("active");
        }

        const avatar = document.createElement("div");
        avatar.classList.add("avatar", "avatar-md", conv.avatarColor || "bg-blue");
        avatar.textContent = conv.initials || getInitials(conv.name);

        const info = document.createElement("div");
        info.classList.add("contact-info");

        const top = document.createElement("div");
        top.classList.add("contact-top");

        const nameEl = document.createElement("p");
        nameEl.classList.add("contact-name");
        nameEl.textContent = conv.name;
        top.append(nameEl);

        if (conv.unread) {
            const dot = document.createElement("span");
            dot.classList.add("unread-dot");
            dot.title = "Unread messages";
            top.append(dot);
        }

        const roleEl = document.createElement("p");
        roleEl.classList.add("contact-role", conv.roleColor || "text-coral");
        roleEl.textContent = conv.role || "Candidate";

        const lastMessage = conv.thread.length > 0
            ? "\"" + conv.thread[conv.thread.length - 1].text + "\""
            : "No messages yet — start conversation";

        const lastEl = document.createElement("p");
        lastEl.classList.add("contact-last");
        lastEl.textContent = lastMessage.length > 46 ? lastMessage.slice(0, 46) + "..." : lastMessage;

        info.append(top, roleEl, lastEl);
        btn.append(avatar, info);

        btn.addEventListener("click", function () {
            activeConversationId = conv.id;
            conv.unread = false;
            saveMessages();
            renderContacts();
            renderChat();
        });

        contactsListEl.append(btn);
    });

    if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("empty-message");
        empty.textContent = "No conversations match your search.";
        contactsListEl.append(empty);
    }
}

function renderChat() {
    const active = getActiveConversation();
    chatBodyEl.innerHTML = "";

    if (!active) {
        chatNameEl.textContent = "No conversation selected";
        chatSubtitleEl.textContent = "";
        chatInputEl.disabled = true;
        const empty = document.createElement("p");
        empty.classList.add("empty-message");
        empty.textContent = "Select a candidate on the left to view or send messages.";
        chatBodyEl.append(empty);
        return;
    }

    if (active.unread) {
        active.unread = false;
        saveMessages();
    }

    chatInputEl.disabled = false;
    chatAvatarEl.className = "avatar avatar-md " + (active.avatarColor || "bg-blue");
    chatAvatarEl.textContent = active.initials || getInitials(active.name);
    chatNameEl.textContent = active.name;
    chatSubtitleEl.textContent = "● " + (active.subtitle || active.role);
    chatInputEl.placeholder = "Type reply to " + active.name + "...";

    if (chatDossierLink) {
        chatDossierLink.href = active.applicantId
            ? "applicant-details.html?id=" + encodeURIComponent(active.applicantId)
            : "applicants.html";
    }

    if (!active.thread || active.thread.length === 0) {
        const empty = document.createElement("p");
        empty.classList.add("empty-message");
        empty.textContent = "No messages with " + active.name + " yet. Send the first message below.";
        chatBodyEl.append(empty);
        return;
    }

    active.thread.forEach(function (msg) {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble", msg.sender === "out" ? "bubble-out" : "bubble-in");

        const p = document.createElement("p");
        p.textContent = msg.text;

        const small = document.createElement("small");
        small.textContent = msg.time;

        bubble.append(p, small);
        chatBodyEl.append(bubble);
    });

    chatBodyEl.scrollTop = chatBodyEl.scrollHeight;
}

if (chatFormEl) {
    chatFormEl.addEventListener("submit", function (event) {
        event.preventDefault();
        const active = getActiveConversation();
        if (!active) {
            return;
        }
        const text = chatInputEl.value.trim();
        if (!text) {
            return;
        }

        const timeLabel = new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit"
        });

        active.thread.push({
            sender: "out",
            text: text,
            time: timeLabel + " · Saved locally ✓"
        });

        chatInputEl.value = "";
        saveMessages();
        renderContacts();
        renderChat();
        showToast("Message added to conversation.", "success");
    });
}

if (contactSearchEl) {
    contactSearchEl.addEventListener("input", renderContacts);
}

renderContacts();
renderChat();
