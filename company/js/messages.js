"use strict";

/* =====================================================
   messages.js - Beginner-Friendly Recruiter Messages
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

const savedMessages = readStorage(COMPANY_STORAGE_KEYS.messages, null);
const conversations = Array.isArray(savedMessages) ? savedMessages : siteData.messages.slice();
const applicants = loadApplicants();

let activeId = conversations.length > 0 ? conversations[0].id : null;

const params = new URLSearchParams(window.location.search);
const targetApplicantId = params.get("applicantId");

if (targetApplicantId) {
  const existing = conversations.find(function (c) {
    return String(c.applicantId) === String(targetApplicantId);
  });
  if (existing) {
    activeId = existing.id;
  } else {
    const candidate = applicants.find(function (a) {
      return String(a.id) === String(targetApplicantId);
    });
    if (candidate) {
      const created = {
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
      conversations.unshift(created);
      writeStorage(COMPANY_STORAGE_KEYS.messages, conversations);
      activeId = created.id;
    }
  }
}

function saveMessages() {
  writeStorage(COMPANY_STORAGE_KEYS.messages, conversations);
}

function getActiveConversation() {
  return conversations.find(function (c) {
    return String(c.id) === String(activeId);
  }) || null;
}

function renderContacts() {
  const query = contactSearchEl ? contactSearchEl.value : "";
  contactsListEl.innerHTML = "";

  const unreadCount = conversations.filter(function (c) { return c.unread; }).length;
  if (unreadBadgeEl) {
    unreadBadgeEl.textContent = unreadCount + " Unread";
  }

  const filtered = conversations.filter(function (conv) {
    return matchesSearch(conv.name + " " + (conv.role || ""), query);
  });

  filtered.forEach(function (conv) {
    const btn = makeElement("button", "contact");
    btn.type = "button";
    if (String(conv.id) === String(activeId)) {
      btn.classList.add("active");
    }

    const avatar = makeElement("div", "avatar avatar-md " + (conv.avatarColor || "bg-blue"), conv.initials || getInitials(conv.name));
    const info = makeElement("div", "contact-info");
    const top = makeElement("div", "contact-top");
    top.append(makeElement("p", "contact-name", conv.name));

    if (conv.unread) {
      top.append(makeElement("span", "unread-dot"));
    }

    const lastMsg = conv.thread.length > 0
      ? "\"" + conv.thread[conv.thread.length - 1].text + "\""
      : "No messages yet";

    info.append(
      top,
      makeElement("p", "contact-role " + (conv.roleColor || "text-coral"), conv.role || "Candidate"),
      makeElement("p", "contact-last", lastMsg.length > 46 ? lastMsg.slice(0, 46) + "..." : lastMsg)
    );

    btn.append(avatar, info);
    btn.addEventListener("click", function () {
      activeId = conv.id;
      conv.unread = false;
      saveMessages();
      renderContacts();
      renderChat();
    });

    contactsListEl.append(btn);
  });

  if (filtered.length === 0) {
    contactsListEl.append(makeElement("p", "empty-message", "No conversations match your search."));
  }
}

function renderChat() {
  const active = getActiveConversation();
  chatBodyEl.innerHTML = "";

  if (!active) {
    chatNameEl.textContent = "No conversation selected";
    chatSubtitleEl.textContent = "";
    chatInputEl.disabled = true;
    chatBodyEl.append(makeElement("p", "empty-message", "Select a candidate on the left to view messages."));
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
      ? "applicant-details.html?id=" + active.applicantId
      : "applicants.html";
  }

  if (!active.thread || active.thread.length === 0) {
    chatBodyEl.append(makeElement("p", "empty-message", "No messages with " + active.name + " yet."));
    return;
  }

  active.thread.forEach(function (msg) {
    const bubble = makeElement("div", "bubble " + (msg.sender === "out" ? "bubble-out" : "bubble-in"));
    bubble.append(makeElement("p", "", msg.text), makeElement("small", "", msg.time));
    chatBodyEl.append(bubble);
  });

  chatBodyEl.scrollTop = chatBodyEl.scrollHeight;
}

if (chatFormEl) {
  chatFormEl.addEventListener("submit", function (event) {
    event.preventDefault();
    const active = getActiveConversation();
    if (!active) return;

    const text = chatInputEl.value.trim();
    if (!text) return;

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
  });
}

if (contactSearchEl) {
  contactSearchEl.addEventListener("input", renderContacts);
}

renderContacts();
renderChat();
