# Lab 6 — Admin Pages Report

**Project:** DZ Talent Bridge — FinDZ Admin Portal
**Branch:** `admin`
**Scope:** all front-end admin pages (`admin/`)
**Lab sheet:** `Lab_6_DOM_events.pdf` + `Pre-LAB_6_tutorial.pdf`

This document explains what I did for Lab 6, how each page works, how to test it,
and it contains the full code of every file I created, plus the diff of the files
I modified.

---

## 1. The six Lab 6 tasks

| Lab task | Status | Where |
|---|---|---|
| **Task 1:** finish HTML/CSS, update `TASKS.md`, mark dynamic pages | Done | `admin/*.html`, `admin/css/admin.css`, `TASKS.md` |
| **Task 2:** one data object with all dynamic data | Done | `admin/js/data.js`, keys documented in `README.md` |
| **Task 3:** fill pages from data (text, attributes, classes, computed value) + `findAccount` | Done | `admin/js/dashboard.js`, `users.js`, `auth.js` |
| **Task 4:** build lists with `createElement` + `render()` + events | Done | all page scripts |
| **Task 5:** simulated login form | Done | `admin/login.html`, `admin/js/login.js` |
| **Task 6:** business rules for the other dynamic pages | Done | page scripts + rules in `README.md` |

The lab splits the work into week 7 (“fill the existing HTML”) and week 8
(“build the lists with `createElement`”). The final code uses the week 8
approach everywhere, because it replaces the week 7 filling step. The same
ideas are still visible: data first, then text/attributes/classes, then a
computed value.

---

## 2. How to open and test

Open `admin/login.html` in a browser (or serve the repo with
`python3 -m http.server 8000` and open `/admin/login.html`).

### Demo admin accounts

| Username | Password |
|---|---|
| `yacine` | `Admin2026!` |
| `nadia` | `Mesrs2026#` |
| `omar` | `AdminDZ26@` |

### Test scenario

1. **Login**
   - `yacine` + a wrong password → red inline error appears, password field is cleared.
   - `yacine` + `Admin2026!` → opens `dashboard.html`.
2. **Dashboard** → the table has 9 wilayas; conventions stat = `24,850`; compliance = `99.4%`; search filters rows.
3. **National Directory** → tabs show computed counts (7 / 3 / 2 / 2); tabs filter by role; search filters by name/affiliation/wilaya/status.
4. **Company Accreditation** → 4 pending companies; “Approve License” removes one and updates the counter.
5. **Offer Moderation** → 4 pending offers; “Approve Listing” removes one and updates the counter.
6. **Disputes & Claims** → 2 open, 1 resolved; “Resolve Case” changes the counts to 1 open, 2 resolved.
7. **Reviews & Quality** → average 4.3 / 5.0; “Audit Dossier” marks the rating audited and disables the button.
8. **Console test:** on `login.html`, type
   `findAccount("yacine", "Admin2026!")` → account object;
   `findAccount("yacine", "wrong")` → `undefined`.

Everything is in memory: reloading the page restores the original data from
`admin/js/data.js` (there is no server or database in this lab).

---

## 3. Architecture

```text
admin/
|-- js/data.js          all hard-coded data (one object: siteData)
|-- js/dom.js           two tiny helpers: makeElement(), matchesSearch()
|-- js/auth.js          findAccount(username, password)
|-- js/login.js         login form submit handler
|-- js/dashboard.js     wilaya table + computed statistics + search
|-- js/users.js         directory table + role tabs + search
|-- js/verifications.js accreditation queue + approve action
|-- js/offers.js        offer queue + approve action
|-- js/reports.js       grievance log + resolve action
|-- js/feedback.js      quality ratings + audit action
|-- dashboard.html
|-- users.html
|-- verifications.html
|-- offers.html
|-- reports.html
|-- feedback.html
`-- login.html
```

Every page loads the scripts in a fixed order:

```html
<script src="js/data.js" defer></script>
<script src="js/dom.js" defer></script>
<script src="js/PAGE.js" defer></script>
```

`login.html` loads `data.js`, `auth.js`, then `login.js`.

The rule from the tutorial is respected everywhere:

- **Data decides what exists.** The number of table rows / queue items comes
  from the arrays in `siteData`, not from hand-written HTML.
- **JavaScript never writes colours or sizes.** It adds existing CSS classes
  (`green`, `rose`, `amber`, `button`, `.queue-empty`, …) and the CSS decides
  how they look.
- **Data is written with `textContent`**, never `innerHTML`, so user/data text
  is inserted safely.

---

## 4. Page-by-page explanation

### 4.1 Dashboard — `dashboard.html` + `dashboard.js`
- The `<tbody>` is empty; `createWilayaRow()` builds one `<tr>` per wilaya.
- Text comes from `siteData.wilayas` (`code`, `name`, `universities`, `conventions`, `compliance`).
- The row gets `dataset.id` (an attribute) and the “Inspect” link gets its `href`.
- The compliance badge uses `classList.add("green" | "amber")`: a class represents the state.
- Two computed values: total conventions (`reduce`) and average compliance.
- Search hides rows whose text does not contain the query.

### 4.2 National Directory — `users.html` + `users.js`
- `createUserRow()` builds the avatar, name, identifier, role/affiliation, wilaya, status badge and “Manage” link.
- Role tabs filter `siteData.users`; tab labels are computed from the data.
- Search and the active tab are combined in one `renderUsers()` call.
- If nothing matches, a single row says “No users match your search.”

### 4.3 Company Accreditation — `verifications.html` + `verifications.js`
- Only companies with `status === "pending"` are shown.
- The title counter is computed: `(4 Pending Review)`.
- One click listener on the list (event delegation) handles every “Approve License” button.
- Approving changes `company.status` to `"approved"`, shows a status message, and calls `renderVerifications()` again.

### 4.4 Offer Moderation — `offers.html` + `offers.js`
- Same pattern as verifications: pending offers only, computed title, delegation, re-render after approval.
- The stipend is a real number (`45000`), formatted with `toLocaleString("en-US")` → `45,000`.
- A note can be green or rose via its `noteTone` class.

### 4.5 Disputes & Claims — `reports.html` + `reports.js`
- Counts open and resolved cases from `siteData.reports`.
- Open cases get a “Resolve Case” button; resolved cases get a “View Case File” ghost button.
- Resolving changes `status` from `"open"` to `"resolved"` and re-renders both counters.

### 4.6 Reviews & Quality — `feedback.html` + `feedback.js`
- The title shows the computed average score: `(Average 4.3 / 5.0)`.
- Each item shows completed conventions, recommendation rate, satisfaction, and the score.
- “Audit Dossier” changes `status` to `"audited"`, then the button becomes “Audited ✓” and disabled.

### 4.7 Login — `login.html` + `auth.js` + `login.js`
- The form has user name, password, and an empty `role="alert"` paragraph.
- `submit` is intercepted with `e.preventDefault()`.
- The user name is trimmed; `findAccount()` checks both fields.
- Wrong credentials → inline message + password cleared + focus.
- Correct credentials → `window.location.href = "dashboard.html"`.
- This is only a simulation: passwords in a JS file are visible in View Source.

---

## 5. Data keys

The full description is also in `README.md`. Summary:

| Key | Main fields |
|---|---|
| `accounts` | `id`, `name`, `address`, `email`, `username`, `password` |
| `users` | `id`, `name`, `role`, `identifier`, `affiliation`, `wilaya`, `status`, `statusTone`, `initials`, `avatarTone` |
| `companies` | `id`, `name`, `wilaya`, `cnrc`, `nif`, `details`, `initials`, `tone`, `audit`, `status` |
| `offers` | `id`, `company`, `title`, `stipend`, `mentor`, `wilaya`, `initials`, `tone`, `note`, `noteTone`, `status` |
| `reports` | `id`, `reference`, `title`, `summary`, `note`, `initials`, `tone`, `status` |
| `feedback` | `id`, `company`, `completed`, `recommended`, `satisfaction`, `score`, `initials`, `tone`, `status` |
| `wilayas` | `id`, `code`, `name`, `universities`, `conventions`, `compliance` |

---

## 6. Full code of the new files

### `admin/js/data.js`

```javascript
"use strict";

/**
 * FinDZ Admin — central data (Lab 6, Task 2)
 * ------------------------------------------
 * One object holds all the hard-coded data of the admin pages.
 * Every dynamic list is an array of objects, and every object has an `id`.
 * Numbers are real numbers (so we can calculate with them).
 *
 * Load this file BEFORE any page script:
 *   <script src="js/data.js" defer></script>
 *   <script src="js/users.js" defer></script>
 *
 * The keys are explained in README.md.
 * Passwords are visible in View Source: this is a login simulation only.
 */
const siteData = {

  /* Admin supervisors allowed to sign in (Task 5). */
  accounts: [
    {
      id: 1,
      name: "Yacine Benali",
      address: "MESRS Central Office, Algiers",
      email: "yacine.benali@mesrs.dz",
      username: "yacine",
      password: "Admin2026!"
    },
    {
      id: 2,
      name: "Nadia Cherif",
      address: "MESRS Regional Office, Oran",
      email: "nadia.cherif@mesrs.dz",
      username: "nadia",
      password: "Mesrs2026#"
    },
    {
      id: 3,
      name: "Omar Rahmani",
      address: "MESRS Regional Office, Constantine",
      email: "omar.rahmani@mesrs.dz",
      username: "omar",
      password: "AdminDZ26@"
    }
  ],

  /* National directory of users (users.html). */
  users: [
    {
      id: 1,
      name: "Yacine Benali",
      role: "student",
      identifier: "ID: 202131048892 (PROGRES)",
      affiliation: "USTHB Faculty of Computing",
      wilaya: "16 - Algiers",
      status: "Certified Active",
      statusTone: "green",
      initials: "YB",
      avatarTone: ""
    },
    {
      id: 2,
      name: "Sonatrach Corporate R&D",
      role: "enterprise",
      identifier: "NIF: 000016001234567",
      affiliation: "National Energy Group",
      wilaya: "35 - Boumerdès",
      status: "Accredited Tier A",
      statusTone: "lavender",
      initials: "SH",
      avatarTone: "peach"
    },
    {
      id: 3,
      name: "Rania Benali",
      role: "student",
      identifier: "ID: 202233047781 (PROGRES)",
      affiliation: "University of Oran 1 — Computer Science",
      wilaya: "31 - Oran",
      status: "Certified Active",
      statusTone: "green",
      initials: "RB",
      avatarTone: "green"
    },
    {
      id: 4,
      name: "Djezzy (Optimum Telecom Algérie)",
      role: "enterprise",
      identifier: "NIF: 000116087612345",
      affiliation: "Telecommunications",
      wilaya: "16 - Algiers",
      status: "Accredited Tier B",
      statusTone: "lavender",
      initials: "DJ",
      avatarTone: ""
    },
    {
      id: 5,
      name: "Dr. Amine Taleb",
      role: "dean",
      identifier: "ID: DEAN-16-0042",
      affiliation: "USTHB Faculty of Computing — Dean",
      wilaya: "16 - Algiers",
      status: "Certified Active",
      statusTone: "green",
      initials: "AT",
      avatarTone: "peach"
    },
    {
      id: 6,
      name: "Pr. Karim Meziane",
      role: "dean",
      identifier: "ID: DEAN-25-0011",
      affiliation: "University of Constantine 1 — Dean",
      wilaya: "25 - Constantine",
      status: "Certified Active",
      statusTone: "green",
      initials: "KM",
      avatarTone: ""
    },
    {
      id: 7,
      name: "Lila Haddad",
      role: "student",
      identifier: "ID: 202331055104 (PROGRES)",
      affiliation: "University of Constantine 1 — Software Engineering",
      wilaya: "25 - Constantine",
      status: "Pending Review",
      statusTone: "amber",
      initials: "LH",
      avatarTone: "green"
    }
  ],

  /* Enterprises waiting for accreditation (verifications.html). */
  companies: [
    {
      id: 1,
      name: "Biopharm R&D Division",
      wilaya: "Algiers",
      cnrc: "16B0098234",
      nif: "001616098234001",
      details: "Full Trainee Insurance Provided",
      initials: "BP",
      tone: "green",
      audit: 100,
      status: "pending"
    },
    {
      id: 2,
      name: "Djezzy (Optimum Telecom Algérie)",
      wilaya: "Algiers",
      cnrc: "01B0087612",
      nif: "000116087612345",
      details: "Annual Convention Target: 150 Interns",
      initials: "DJ",
      tone: "",
      audit: 100,
      status: "pending"
    },
    {
      id: 3,
      name: "Sonatrach Corporate R&D",
      wilaya: "Boumerdès",
      cnrc: "35B0012456",
      nif: "000016001234567",
      details: "Tripartite Convention Active · 142 Completed Internships",
      initials: "SN",
      tone: "peach",
      audit: 98,
      status: "pending"
    },
    {
      id: 4,
      name: "Cevital Agri-Food Group",
      wilaya: "Béjaïa",
      cnrc: "06B0045123",
      nif: "000106045123789",
      details: "Awaiting updated insurance certificate",
      initials: "CV",
      tone: "rose",
      audit: 82,
      status: "pending"
    }
  ],

  /* Internship offers waiting for moderation (offers.html). */
  offers: [
    {
      id: 1,
      company: "Sonatrach",
      title: "3D Seismic Fault Segmentation with Graph Neural Networks",
      stipend: 45000,
      mentor: "Dr. Amine Taleb",
      wilaya: "Boumerdès",
      initials: "SN",
      tone: "peach",
      note: "Tripartite Guarantee: Full MESRS Civil Liability & Insurance Active",
      noteTone: "",
      status: "pending"
    },
    {
      id: 2,
      company: "Djezzy",
      title: "5G Network Performance Analytics Internship",
      stipend: 38000,
      mentor: "Ing. Samir Kaci",
      wilaya: "Algiers",
      initials: "DJ",
      tone: "",
      note: "Tripartite Guarantee: Full MESRS Civil Liability & Insurance Active",
      noteTone: "",
      status: "pending"
    },
    {
      id: 3,
      company: "Biopharm",
      title: "Clinical Data Cleaning with Python",
      stipend: 32000,
      mentor: "Dr. Lina Saadi",
      wilaya: "Algiers",
      initials: "BP",
      tone: "green",
      note: "Tripartite Guarantee: Full MESRS Civil Liability & Insurance Active",
      noteTone: "",
      status: "pending"
    },
    {
      id: 4,
      company: "Cevital",
      title: "Supply Chain Dashboard with Power BI",
      stipend: 28000,
      mentor: "Mme. Sara Boudiaf",
      wilaya: "Béjaïa",
      initials: "CV",
      tone: "rose",
      note: "Insurance certificate expired on 30/11/2026 · Validation on hold",
      noteTone: "rose",
      status: "pending"
    }
  ],

  /* Grievance and mediation cases (reports.html). */
  reports: [
    {
      id: 1,
      reference: "DZ-MESRS-2026-0038",
      title: "Stipend Disbursement Delay",
      summary: "University of Constantine 1 trainee payment reconciled via the central FinDZ tripartite account.",
      note: "Resolved within 48 hours · Trainee Confirmed Receipt",
      initials: "✓",
      tone: "green",
      status: "resolved"
    },
    {
      id: 2,
      reference: "DZ-MESRS-2026-0041",
      title: "Unpaid Internship Overtime Claim",
      summary: "Trainee at a private tech startup in Sétif reports unpaid overtime during a 6-month PFE.",
      note: "Mediation opened 3 days ago · Employer response pending",
      initials: "!",
      tone: "rose",
      status: "open"
    },
    {
      id: 3,
      reference: "DZ-MESRS-2026-0042",
      title: "Missing Civil Liability Insurance",
      summary: "Company registry shows an expired insurance certificate for a trainee placed in Oran.",
      note: "Awaiting updated certificate from employer",
      initials: "!",
      tone: "rose",
      status: "open"
    }
  ],

  /* Quality ratings after the PFE defence (feedback.html). */
  feedback: [
    {
      id: 1,
      company: "Sonatrach R&D Division (Boumerdès)",
      completed: 142,
      recommended: 96,
      satisfaction: 98.4,
      score: 4.9,
      initials: "SN",
      tone: "peach",
      status: "new"
    },
    {
      id: 2,
      company: "Djezzy (Algiers)",
      completed: 87,
      recommended: 91,
      satisfaction: 94.2,
      score: 4.5,
      initials: "DJ",
      tone: "",
      status: "new"
    },
    {
      id: 3,
      company: "Biopharm R&D Division (Algiers)",
      completed: 54,
      recommended: 88,
      satisfaction: 91.7,
      score: 4.2,
      initials: "BP",
      tone: "green",
      status: "new"
    },
    {
      id: 4,
      company: "Cevital Agri-Food Group (Béjaïa)",
      completed: 38,
      recommended: 73,
      satisfaction: 78.5,
      score: 3.6,
      initials: "CV",
      tone: "rose",
      status: "new"
    }
  ],

  /* National table of conventions by wilaya (dashboard.html). */
  wilayas: [
    {
      id: 1,
      code: "16",
      name: "Algiers (Capital Hub)",
      universities: "8 Universities (USTHB, Univ Alger 1, 2, 3, ESI, EPAU...)",
      conventions: 8420,
      compliance: 100
    },
    {
      id: 2,
      code: "31",
      name: "Oran (Western Hub)",
      universities: "4 Universities (USTO-MB, Univ Oran 1, 2, ENPO)",
      conventions: 4120,
      compliance: 99.2
    },
    {
      id: 3,
      code: "25",
      name: "Constantine (Eastern Hub)",
      universities: "3 Universities (Mentouri, Abdelhamid Mehri, Salah Boubnider)",
      conventions: 3280,
      compliance: 99.6
    },
    {
      id: 4,
      code: "09",
      name: "Blida",
      universities: "2 Universities (USDB, ENS)",
      conventions: 2140,
      compliance: 99.0
    },
    {
      id: 5,
      code: "19",
      name: "Sétif",
      universities: "2 Universities (UFAS, ENSAM)",
      conventions: 1890,
      compliance: 99.4
    },
    {
      id: 6,
      code: "06",
      name: "Béjaïa",
      universities: "2 Universities (Univ Béjaïa, ENSAM)",
      conventions: 1520,
      compliance: 99.8
    },
    {
      id: 7,
      code: "15",
      name: "Tlemcen",
      universities: "2 Universities (Univ Tlemcen, ESSAIA)",
      conventions: 1200,
      compliance: 98.9
    },
    {
      id: 8,
      code: "23",
      name: "Annaba",
      universities: "2 Universities (Univ Annaba, ENSM)",
      conventions: 1180,
      compliance: 99.1
    },
    {
      id: 9,
      code: "05",
      name: "Batna",
      universities: "2 Universities (Univ Batna 1, 2)",
      conventions: 1100,
      compliance: 99.6
    }
  ]
};
```

### `admin/js/dom.js`

```javascript
"use strict";

/**
 * Small DOM helpers shared by the admin page scripts.
 * Load after data.js and before the page script.
 */

/** Create an element, optionally with a class and some text. */
function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

/** Case-insensitive search: does `text` contain `query`? */
function matchesSearch(text, query) {
  return text.toLowerCase().includes(query.trim().toLowerCase());
}
```

### `admin/js/auth.js`

```javascript
"use strict";

/**
 * Login helper (Lab 6, Task 3)
 * -----------------------------
 * findAccount() returns the first account whose username AND password
 * match, or undefined when there is no match.
 *
 * Test it in the browser console after loading data.js and auth.js:
 *   findAccount("yacine", "Admin2026!")  -> account object
 *   findAccount("yacine", "wrong")       -> undefined
 *
 * This is a simulation: a real site checks credentials on the server.
 */
function findAccount(username, password) {
  return siteData.accounts.find(function (account) {
    return account.username === username && account.password === password;
  });
}
```

### `admin/js/login.js`

```javascript
"use strict";

/**
 * Admin login page (Lab 6, Task 5)
 * ----------------------------------
 * Stops the normal form submission, checks the two fields with
 * findAccount(), and either opens the dashboard or shows an error.
 */

const loginForm = document.querySelector("#login-form");
const loginError = document.querySelector("#login-error");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = loginForm.elements.username.value.trim();
  const password = loginForm.elements.password.value;
  const account = findAccount(username, password);

  if (!account) {
    loginError.textContent = "Wrong user name or password.";
    loginForm.elements.password.value = "";
    loginForm.elements.password.focus();
    return;
  }

  loginError.textContent = "";
  window.location.href = "dashboard.html";
});
```

### `admin/js/dashboard.js`

```javascript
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
    `${wilaya.conventions.toLocaleString("en-US")} Conventions`
  );

  const complianceCell = document.createElement("td");
  const complianceBadge = makeElement(
    "span",
    "badge",
    `${wilaya.compliance}% Certified ✓`
  );
  // State shown with a class: amber below 99%, green otherwise.
  complianceBadge.classList.add(wilaya.compliance >= 99 ? "green" : "amber");
  complianceCell.append(complianceBadge);

  const auditCell = document.createElement("td");
  const inspectLink = makeElement("a", "btn", "Inspect ↗");
  inspectLink.href = "#";
  auditCell.append(inspectLink);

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

renderDashboard();
```

### `admin/js/users.js`

```javascript
"use strict";

/**
 * Admin user directory (Lab 6, Tasks 3 and 4)
 * ---------------------------------------------
 * Builds the table from siteData.users, filters it with the role tabs
 * and the search box, and computes the count shown on each tab.
 */

const usersBody = document.querySelector("#users-body");
const userSearch = document.querySelector("#search");
const userTabs = document.querySelectorAll(".tab");

const roleNames = {
  student: "Students",
  enterprise: "Enterprises",
  dean: "University Deans"
};

let activeRole = "all";
let searchQuery = "";

/* Build one <tr> for one directory entry. */
function createUserRow(user) {
  const row = document.createElement("tr");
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
  const manageLink = makeElement("a", "btn", "Manage ↗");
  manageLink.href = "#";
  actionsCell.append(manageLink);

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

    tab.textContent = `${role === "all" ? "All Users" : roleNames[role]} (${count})`;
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
    const emptyCell = makeElement("td", "table-empty", "No users match your search.");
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

updateTabCounts();
renderUsers();
```

### `admin/js/verifications.js`

```javascript
"use strict";

/**
 * Company accreditation queue (Lab 6, Tasks 4 and 6)
 * ---------------------------------------------------
 * Shows only companies with status "pending". Approving a company
 * changes its status in siteData and renders the queue again.
 */

const verificationList = document.querySelector("#verification-list");
const verificationTitle = document.querySelector("#q-title");
const verificationStatus = document.querySelector("#verification-status");
const verificationSearch = document.querySelector("#search");

/* Build one queue item for one company. */
function createCompanyItem(company) {
  const item = document.createElement("article");
  item.className = "item";
  item.dataset.id = company.id;

  const mark = makeElement("div", `item-mark ${company.tone}`.trim(), company.initials);
  mark.setAttribute("aria-hidden", "true");

  const body = makeElement("div", "item-body");
  body.append(
    makeElement("h3", "item-title", `${company.name} (${company.wilaya})`),
    makeElement(
      "p",
      "item-meta",
      `CNRC: ${company.cnrc} · NIF: ${company.nif} · ${company.details}`
    )
  );

  const badge = makeElement("span", "badge green", `Compliance Audit ${company.audit}%`);

  const approveButton = makeElement("button", "btn", "Approve License ↗");
  approveButton.type = "button";
  approveButton.dataset.action = "approve";

  item.append(mark, body, badge, approveButton);
  return item;
}

/* Rebuild the queue and the pending counter. */
function renderVerifications() {
  const pendingCompanies = siteData.companies.filter(
    (company) => company.status === "pending"
  );

  verificationTitle.textContent =
    `Accreditation Audit Queue (${pendingCompanies.length} Pending Review)`;

  const visibleCompanies = pendingCompanies.filter(function (company) {
    return matchesSearch(
      `${company.name} ${company.wilaya} ${company.cnrc} ${company.nif} ${company.details}`,
      verificationSearch.value
    );
  });

  if (visibleCompanies.length === 0) {
    const message = pendingCompanies.length === 0
      ? "All pending accreditations have been reviewed."
      : "No company matches your search.";
    verificationList.replaceChildren(makeElement("p", "queue-empty", message));
    return;
  }

  verificationList.replaceChildren(...visibleCompanies.map(createCompanyItem));
}

/* Event delegation: one listener for all Approve buttons. */
verificationList.addEventListener("click", function (e) {
  const button = e.target.closest("button[data-action='approve']");
  if (!button) return;

  const item = button.closest(".item");
  const company = siteData.companies.find(
    (candidate) => candidate.id === Number(item.dataset.id)
  );
  if (!company) return;

  company.status = "approved";
  verificationStatus.textContent = `${company.name} has been approved.`;
  renderVerifications();
});

verificationSearch.addEventListener("input", renderVerifications);
renderVerifications();
```

### `admin/js/offers.js`

```javascript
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
      `Stipend: ${offer.stipend.toLocaleString("en-US")} DZD/month (Compliant) · ` +
      `Mentor: ${offer.mentor} · ${offer.wilaya}`
    ),
    makeElement("p", `item-note ${offer.noteTone}`.trim(), offer.note)
  );

  const badge = makeElement("span", "badge amber", "Awaiting validation");

  const approveButton = makeElement("button", "btn", "Approve Listing ↗");
  approveButton.type = "button";
  approveButton.dataset.action = "approve";

  item.append(mark, body, badge, approveButton);
  return item;
}

/* Rebuild the queue and the pending counter. */
function renderOffers() {
  const pendingOffers = siteData.offers.filter((offer) => offer.status === "pending");

  offerTitle.textContent =
    `Offers Awaiting Quality Validation (${pendingOffers.length})`;

  const visibleOffers = pendingOffers.filter(function (offer) {
    return matchesSearch(
      `${offer.company} ${offer.title} ${offer.mentor} ${offer.wilaya}`,
      offerSearch.value
    );
  });

  if (visibleOffers.length === 0) {
    const message = pendingOffers.length === 0
      ? "All offers have been moderated."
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
  offerStatus.textContent = `"${offer.title}" has been approved.`;
  renderOffers();
});

offerSearch.addEventListener("input", renderOffers);
renderOffers();
```

### `admin/js/reports.js`

```javascript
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
```

### `admin/js/feedback.js`

```javascript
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
      `${feedback.completed} Completed Conventions · ` +
      `${feedback.recommended}% of Trainees Recommended Corporate Hiring`
    ),
    makeElement(
      "p",
      "item-note",
      `Academic Deans Satisfaction: ${feedback.satisfaction}% · ` +
      `Executive Decree 13-306 Honor Roll`
    )
  );

  const score = makeElement("p", "score", `${feedback.score} `);
  score.append(makeElement("small", "", "/ 5.0 ★"));

  const isAudited = feedback.status === "audited";
  const auditButton = makeElement(
    "button",
    isAudited ? "btn ghost" : "btn",
    isAudited ? "Audited ✓" : "Audit Dossier ↗"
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
    `Quality Ratings & Post-PFE Defense Metrics (Average ${averageScore.toFixed(1)} / 5.0)`;

  const visibleFeedback = siteData.feedback.filter(function (feedback) {
    return matchesSearch(feedback.company, feedbackSearch.value);
  });

  if (visibleFeedback.length === 0) {
    feedbackList.replaceChildren(
      makeElement("p", "queue-empty", "No rating matches your search.")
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
  feedbackStatus.textContent = `${feedback.company} has been audited.`;
  renderFeedback();
});

feedbackSearch.addEventListener("input", renderFeedback);
renderFeedback();
```

### `admin/login.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Admin Sign In | FinDZ Admin</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/admin.css">
</head>
<body class="login-page">

  <main class="login-card glass">
    <a class="logo" href="dashboard.html" aria-label="FinDZ admin home">fin<span>DZ</span><span class="logo-tag">ALGERIA</span></a>
    <p class="role-badge">ADMIN PORTAL - MESRS VERIFIED</p>
    <h1>National Supervisor Sign In<i>.</i></h1>
    <p class="login-subtitle">Oversight of higher education internships across all 58 Wilayas</p>

    <form id="login-form">
      <div class="field">
        <label for="username">User name</label>
        <input type="text" id="username" name="username" autocomplete="username" required>
      </div>
      <div class="field">
        <label for="password">Password</label>
        <input type="password" id="password" name="password" autocomplete="current-password" required>
      </div>
      <p id="login-error" class="form-error" role="alert"></p>
      <button class="btn large" type="submit">Log in</button>
    </form>

    <p class="login-hint">Demo account: <strong>yacine</strong> / <strong>Admin2026!</strong></p>
    <p class="login-back"><a href="dashboard.html">&larr; Back to National Overview</a></p>
  </main>

  <script src="js/data.js" defer></script>
  <script src="js/auth.js" defer></script>
  <script src="js/login.js" defer></script>
</body>
</html>
```


---

## 7. Changes to the existing files

The following diff shows exactly what changed in the pages that already existed
(empty containers instead of hand-written content, script tags, status
paragraphs, sign-out links, new CSS blocks, README and TASKS updates).

```diff
diff --git a/README.md b/README.md
index c3bdfab..31eddb4 100644
--- a/README.md
+++ b/README.md
@@ -1 +1,97 @@
-# web_dev_2627_G1_VIPs
\ No newline at end of file
+# DZ Talent Bridge
+
+A web platform connecting ENSIA students with Algerian startups for internships,
+applications, and recruitment.
+
+- **Public pages:** `index.html`, `login.html`, `register.html`
+- **Student pages:** `student/`
+- **Company pages:** `company/`
+- **Admin pages:** `admin/` (FinDZ / MESRS supervision portal)
+
+---
+
+## Admin area — Lab 6 (DOM and events)
+
+The admin pages load their content from one JavaScript data object, then build
+the tables and lists with `createElement` and `render()`.
+
+### How to run
+
+Open `admin/dashboard.html` in a browser, or serve the repository locally:
+
+```bash
+python3 -m http.server 8000
+# then open http://localhost:8000/admin/dashboard.html
+```
+
+### Files
+
+```text
+admin/
+|-- css/admin.css          styles shared by all admin pages
+|-- js/data.js             Task 2: all hard-coded admin data
+|-- js/dom.js              small createElement / search helpers
+|-- js/auth.js             Task 3: findAccount(username, password)
+|-- js/login.js            Task 5: login form behaviour
+|-- js/dashboard.js        wilaya table + computed national figures
+|-- js/users.js            directory table, role tabs, search
+|-- js/verifications.js    accreditation queue, approve action
+|-- js/offers.js           offer moderation queue, approve action
+|-- js/reports.js          grievance log, resolve action
+|-- js/feedback.js         quality ratings, audit action
+|-- dashboard.html
+|-- users.html
+|-- verifications.html
+|-- offers.html
+|-- reports.html
+|-- feedback.html
+`-- login.html             admin login (simulation)
+```
+
+Every page loads the scripts in this order:
+
+```html
+<script src="js/data.js" defer></script>
+<script src="js/dom.js" defer></script>
+<script src="js/PAGE.js" defer></script>
+```
+
+`login.html` loads `data.js`, `auth.js`, then `login.js`.
+
+### `siteData` keys (Task 2)
+
+| Key | Type | Meaning |
+|---|---|---|
+| `accounts` | array of objects | Admin supervisors allowed to sign in. Keys: `id` (number), `name` (string), `address` (string), `email` (string), `username` (string), `password` (string). |
+| `users` | array of objects | National directory entries. Keys: `id` (number), `name`, `role` (`student`, `enterprise`, `dean`), `identifier` (student ID or NIF), `affiliation`, `wilaya`, `status`, `statusTone` (badge colour), `initials`, `avatarTone` (avatar colour). |
+| `companies` | array of objects | Enterprises in the accreditation queue. Keys: `id`, `name`, `wilaya`, `cnrc`, `nif`, `details`, `initials`, `tone`, `audit` (percentage), `status` (`pending` or `approved`). |
+| `offers` | array of objects | Internship offers to moderate. Keys: `id`, `company`, `title`, `stipend` (DZD per month, number), `mentor`, `wilaya`, `initials`, `tone`, `note`, `noteTone` (colour of the note), `status` (`pending` or `approved`). |
+| `reports` | array of objects | Grievance cases. Keys: `id`, `reference`, `title`, `summary`, `note`, `initials`, `tone`, `status` (`open` or `resolved`). |
+| `feedback` | array of objects | Post-PFE quality ratings. Keys: `id`, `company`, `completed` (number), `recommended` (percentage), `satisfaction` (percentage), `score` (out of 5), `initials`, `tone`, `status` (`new` or `audited`). |
+| `wilayas` | array of objects | National conventions table. Keys: `id`, `code`, `name`, `universities`, `conventions` (number), `compliance` (percentage). |
+
+### Demo admin accounts (login simulation)
+
+| Username | Password |
+|---|---|
+| `yacine` | `Admin2026!` |
+| `nadia` | `Mesrs2026#` |
+| `omar` | `AdminDZ26@` |
+
+### Business rules (Task 6)
+
+- **Login:** only a matching `username` + `password` in `siteData.accounts` opens
+  `dashboard.html`; otherwise an inline error is shown and the password field is cleared.
+- **Directory:** the tabs filter users by role; the search box filters by name,
+  affiliation, wilaya, or status; tab counts are computed from the data.
+- **Accreditation:** only companies with `status: "pending"` appear in the queue.
+  “Approve License” sets the status to `approved`, removes it from the queue, and
+  updates the pending counter.
+- **Offers:** only offers with `status: "pending"` are listed. “Approve Listing”
+  sets the status to `approved` and updates the pending counter.
+- **Grievances:** the title shows the number of open and resolved cases. “Resolve Case”
+  changes `open` to `resolved` and updates both counters.
+- **Quality:** the title shows the computed average score. “Audit Dossier” marks a
+  rating as `audited` and disables its button.
+- **Search:** every admin page has a search box that filters the visible table rows
+  or queue items without reloading the page.
diff --git a/TASKS.md b/TASKS.md
index dea1fa6..50afffc 100644
--- a/TASKS.md
+++ b/TASKS.md
@@ -158,17 +158,17 @@ Each page has one responsible owner and one different reviewer.
 
 |---|---|---|---|---|
 
-| Admin Dashboard | `admin/dashboard.html` | Member 4 | Member 1 | Not started |
+| Admin Dashboard | `admin/dashboard.html` | Member 4 | Member 1 | Ready for review (dynamic) |
 
-| User Management | `admin/users.html` | Member 4 | Member 1 | Not started |
+| User Management | `admin/users.html` | Member 4 | Member 1 | Ready for review (dynamic) |
 
-| Verification Management | `admin/verifications.html` | Member 4 | Member 1 | Not started |
+| Verification Management | `admin/verifications.html` | Member 4 | Member 1 | Ready for review (dynamic) |
 
-| Offer Moderation | `admin/offers.html` | Member 4 | Member 1 | Not started |
+| Offer Moderation | `admin/offers.html` | Member 4 | Member 1 | Ready for review (dynamic) |
 
-| Reports | `admin/reports.html` | Member 4 | Member 1 | Not started |
+| Reports | `admin/reports.html` | Member 4 | Member 1 | Ready for review (dynamic) |
 
-| Feedback | `admin/feedback.html` | Member 4 | Member 1 | Not started |
+| Feedback | `admin/feedback.html` | Member 4 | Member 1 | Ready for review (dynamic) |
 
 
 
diff --git a/admin/css/admin.css b/admin/css/admin.css
index 5e0baf2..51ff09f 100644
--- a/admin/css/admin.css
+++ b/admin/css/admin.css
@@ -174,6 +174,21 @@ button { font-family: inherit; }
   border-radius: 50%;
 }
 
+.signout {
+  display: block;
+  margin-top: 10px;
+  padding: 10px 14px;
+  text-align: center;
+  font-size: 12px;
+  font-weight: 800;
+  color: var(--slate-100);
+  background: var(--glass-soft);
+  border: 1.2px solid var(--glass-stroke-soft);
+  border-radius: 14px;
+  transition: background .2s, color .2s;
+}
+.signout:hover { color: var(--white); background: var(--glass); }
+
 /* ---------- Top header ---------- */
 .topbar {
   position: fixed;
@@ -312,6 +327,7 @@ button { font-family: inherit; }
 .table tbody tr:hover td { background: rgba(255, 255, 255, .09); }
 .table .strong { font-size: 16.5px; font-weight: 800; }
 .table .accent { font-size: 16.5px; font-weight: 800; color: var(--peach); }
+.table .table-empty { text-align: center; font-weight: 600; color: var(--slate-400); }
 
 .person { display: flex; align-items: center; gap: 14px; }
 .person strong { display: block; font-size: 15.5px; font-weight: 800; }
@@ -392,6 +408,24 @@ button { font-family: inherit; }
 /* ---------- Review list (verifications, offers, reports, feedback) ---------- */
 .queue { display: flex; flex-direction: column; gap: 20px; }
 
+.queue-empty {
+  padding: 32px 20px;
+  text-align: center;
+  font-weight: 600;
+  color: var(--slate-400);
+  background: var(--glass-soft);
+  border: 1.2px solid var(--glass-stroke);
+  border-radius: var(--radius-row);
+}
+
+.list-status {
+  min-height: 20px;
+  margin-bottom: 16px;
+  font-size: 13px;
+  font-weight: 700;
+  color: var(--emerald-text);
+}
+
 .item {
   display: grid;
   grid-template-columns: auto 1fr auto auto;
@@ -432,6 +466,87 @@ button { font-family: inherit; }
 
 .panel-foot { margin-top: 28px; }
 
+/* ---------- Login page ---------- */
+.login-page {
+  display: grid;
+  place-items: center;
+  padding: 24px;
+}
+
+.login-card {
+  width: min(460px, 100%);
+  padding: 40px;
+}
+
+.login-card .logo { justify-content: center; }
+.login-card .role-badge { text-align: center; }
+
+.login-card h1 {
+  font-size: 28px;
+  font-weight: 800;
+  line-height: 1.2;
+  letter-spacing: -.8px;
+}
+.login-card h1 i { font-style: normal; color: var(--peach); }
+
+.login-subtitle {
+  margin: 8px 0 26px;
+  font-size: 13px;
+  font-weight: 500;
+  line-height: 1.5;
+  color: var(--slate-400);
+}
+
+.field { margin-bottom: 18px; }
+.field label {
+  display: block;
+  margin-bottom: 8px;
+  font-size: 12px;
+  font-weight: 800;
+  letter-spacing: .6px;
+  color: var(--slate-100);
+}
+.field input {
+  width: 100%;
+  height: 48px;
+  padding: 0 18px;
+  font: inherit;
+  font-size: 14px;
+  color: var(--white);
+  background: var(--glass);
+  border: 1.2px solid rgba(255, 255, 255, .20);
+  border-radius: 14px;
+}
+.field input:focus { border-color: var(--peach); }
+
+.form-error {
+  min-height: 22px;
+  margin: 0 0 12px;
+  font-size: 13px;
+  font-weight: 700;
+  color: var(--rose);
+}
+
+.login-card .btn.large { width: 100%; }
+
+.login-hint {
+  margin-top: 22px;
+  font-size: 12px;
+  font-weight: 600;
+  text-align: center;
+  color: var(--slate-400);
+}
+.login-hint strong { color: var(--peach); }
+
+.login-back {
+  margin-top: 12px;
+  font-size: 12px;
+  font-weight: 700;
+  text-align: center;
+}
+.login-back a { color: var(--slate-100); }
+.login-back a:hover { color: var(--peach); }
+
 /* ---------- Responsive ---------- */
 @media (max-width: 1100px) {
   .search { display: none; }
@@ -450,7 +565,7 @@ button { font-family: inherit; }
     border-right: 0;
     border-bottom: 1.5px solid var(--glass-stroke-soft);
   }
-  .role-badge, .profile { display: none; }
+  .role-badge, .profile, .signout { display: none; }
   .nav { flex-direction: row; overflow-x: auto; padding-bottom: 8px; margin-top: 12px; }
   .nav a { white-space: nowrap; padding: 11px 16px; }
   .nav a[aria-current="page"]::before { display: none; }
diff --git a/admin/dashboard.html b/admin/dashboard.html
index dc926f0..6246022 100644
--- a/admin/dashboard.html
+++ b/admin/dashboard.html
@@ -29,6 +29,7 @@
         <small>National Supervisor</small>
       </div>
     </div>
+    <a class="signout" href="login.html">Sign out</a>
   </aside>
 
   <header class="topbar">
@@ -47,8 +48,8 @@
     <section class="stats" aria-label="National figures">
       <div class="glass stat"><p class="stat-label"><span class="dot"></span>ENROLLED STUDENTS</p><strong class="stat-value">2,420,000</strong><p class="stat-note">Across 115 Universities</p></div>
       <div class="glass stat"><p class="stat-label"><span class="dot green"></span>VERIFIED ENTERPRISES</p><strong class="stat-value">3,450</strong><p class="stat-note">Audited Tax &amp; CNRC</p></div>
-      <div class="glass stat"><p class="stat-label"><span class="dot peach"></span>CONVENTIONS</p><strong class="stat-value">24,850</strong><p class="stat-note">Signed &amp; Validated</p></div>
-      <div class="glass stat"><p class="stat-label"><span class="dot amber"></span>COMPLIANCE RATE</p><strong class="stat-value">99.4%</strong><p class="stat-note">Decree No. 13-306</p></div>
+      <div class="glass stat"><p class="stat-label"><span class="dot peach"></span>CONVENTIONS</p><strong class="stat-value" id="stat-conventions">24,850</strong><p class="stat-note">Signed &amp; Validated</p></div>
+      <div class="glass stat"><p class="stat-label"><span class="dot amber"></span>COMPLIANCE RATE</p><strong class="stat-value" id="stat-compliance">99.4%</strong><p class="stat-note">Decree No. 13-306</p></div>
     </section>
 
     <section class="glass panel" aria-labelledby="wilaya-title">
@@ -64,35 +65,16 @@
               <th scope="col">AUDIT</th>
             </tr>
           </thead>
-          <tbody>
-            <tr>
-              <td class="strong">16 - Algiers (Capital Hub)</td>
-              <td>8 Universities (USTHB, Univ Alger 1, 2, 3, ESI, EPAU...)</td>
-              <td class="accent">8,420 Conventions</td>
-              <td><span class="badge green">100% Certified &#10003;</span></td>
-              <td><a class="btn" href="#">Inspect &#8599;</a></td>
-            </tr>
-            <tr>
-              <td class="strong">31 - Oran (Western Hub)</td>
-              <td>4 Universities (USTO-MB, Univ Oran 1, 2, ENPO)</td>
-              <td class="accent">4,120 Conventions</td>
-              <td><span class="badge green">99.2% Certified &#10003;</span></td>
-              <td><a class="btn" href="#">Inspect &#8599;</a></td>
-            </tr>
-            <tr>
-              <td class="strong">25 - Constantine (Eastern Hub)</td>
-              <td>3 Universities (Mentouri, Abdelhamid Mehri, Salah Boubnider)</td>
-              <td class="accent">3,280 Conventions</td>
-              <td><span class="badge green">99.6% Certified &#10003;</span></td>
-              <td><a class="btn" href="#">Inspect &#8599;</a></td>
-            </tr>
-          </tbody>
+          <tbody id="wilaya-body"></tbody>
         </table>
       </div>
       <div class="panel-foot"><a class="btn large" href="reports.html">Generate National MESRS Report &#8599;</a></div>
     </section>
   </main>
 
+  <script src="js/data.js" defer></script>
+  <script src="js/dom.js" defer></script>
+  <script src="js/dashboard.js" defer></script>
 </body>
 </html>
 
diff --git a/admin/feedback.html b/admin/feedback.html
index 9db70a0..070f21c 100644
--- a/admin/feedback.html
+++ b/admin/feedback.html
@@ -29,6 +29,7 @@
         <small>National Supervisor</small>
       </div>
     </div>
+    <a class="signout" href="login.html">Sign out</a>
   </aside>
 
   <header class="topbar">
@@ -45,22 +46,15 @@
 
   <main class="main">
     <section class="glass panel" aria-labelledby="f-title">
-      <h2 class="panel-title" id="f-title">Quality Ratings &amp; Post-PFE Defense Metrics</h2>
-      <div class="queue">
-        <article class="item">
-          <div class="item-mark peach" aria-hidden="true">SN</div>
-          <div class="item-body">
-            <h3 class="item-title">Sonatrach R&amp;D Division (Boumerd&egrave;s)</h3>
-            <p class="item-meta">142 Completed Conventions &middot; 96% of Trainees Recommended Corporate Hiring</p>
-            <p class="item-note">Academic Deans Satisfaction: 98.4% &middot; Executive Decree 13-306 Honor Roll</p>
-          </div>
-          <p class="score">4.9 <small>/ 5.0 &#9733;</small></p>
-          <a class="btn" href="#">Audit Dossier &#8599;</a>
-        </article>
-      </div>
+      <h2 class="panel-title" id="f-title">Quality Ratings &amp; Post-PFE Defense Metrics (Average 4.3 / 5.0)</h2>
+      <p class="list-status" id="feedback-status" role="status"></p>
+      <div class="queue" id="feedback-list"></div>
     </section>
   </main>
 
+  <script src="js/data.js" defer></script>
+  <script src="js/dom.js" defer></script>
+  <script src="js/feedback.js" defer></script>
 </body>
 </html>
 
diff --git a/admin/offers.html b/admin/offers.html
index 4cb5afe..25e1e89 100644
--- a/admin/offers.html
+++ b/admin/offers.html
@@ -29,6 +29,7 @@
         <small>National Supervisor</small>
       </div>
     </div>
+    <a class="signout" href="login.html">Sign out</a>
   </aside>
 
   <header class="topbar">
@@ -45,22 +46,15 @@
 
   <main class="main">
     <section class="glass panel" aria-labelledby="o-title">
-      <h2 class="panel-title" id="o-title">Offers Awaiting Quality Validation (12)</h2>
-      <div class="queue">
-        <article class="item">
-          <div class="item-mark peach" aria-hidden="true">SN</div>
-          <div class="item-body">
-            <h3 class="item-title">Sonatrach: 3D Seismic Fault Segmentation with Graph Neural Networks</h3>
-            <p class="item-meta">Stipend: 45,000 DZD/month (Compliant) &middot; Mentor: Dr. Amine Taleb &middot; Boumerd&egrave;s</p>
-            <p class="item-note ">Tripartite Guarantee: Full MESRS Civil Liability &amp; Insurance Active</p>
-          </div>
-          <span class="badge amber">Awaiting validation</span>
-          <a class="btn" href="#">Approve Listing &#8599;</a>
-        </article>
-      </div>
+      <h2 class="panel-title" id="o-title">Offers Awaiting Quality Validation (4)</h2>
+      <p class="list-status" id="offer-status" role="status"></p>
+      <div class="queue" id="offer-list"></div>
     </section>
   </main>
 
+  <script src="js/data.js" defer></script>
+  <script src="js/dom.js" defer></script>
+  <script src="js/offers.js" defer></script>
 </body>
 </html>
 
diff --git a/admin/reports.html b/admin/reports.html
index dd0dbce..6c92d0f 100644
--- a/admin/reports.html
+++ b/admin/reports.html
@@ -29,6 +29,7 @@
         <small>National Supervisor</small>
       </div>
     </div>
+    <a class="signout" href="login.html">Sign out</a>
   </aside>
 
   <header class="topbar">
@@ -45,22 +46,15 @@
 
   <main class="main">
     <section class="glass panel" aria-labelledby="r-title">
-      <h2 class="panel-title" id="r-title">Active Grievance &amp; Mediation Log (1 Open, 42 Resolved)</h2>
-      <div class="queue">
-        <article class="item">
-          <div class="item-mark green" aria-hidden="true">&#10003;</div>
-          <div class="item-body">
-            <h3 class="item-title">Case #DZ-MESRS-2026-0038: Stipend Disbursement Delay (Resolved)</h3>
-            <p class="item-meta">University of Constantine 1 trainee payment reconciled via central FinDZ tripartite account.</p>
-            <p class="item-note ">Resolved within 48 hours &middot; Trainee Confirmed Receipt</p>
-          </div>
-          <span class="badge green">Resolved</span>
-          <a class="btn ghost" href="#">View Case File &#8599;</a>
-        </article>
-      </div>
+      <h2 class="panel-title" id="r-title">Active Grievance &amp; Mediation Log (2 Open, 1 Resolved)</h2>
+      <p class="list-status" id="report-status" role="status"></p>
+      <div class="queue" id="report-list"></div>
     </section>
   </main>
 
+  <script src="js/data.js" defer></script>
+  <script src="js/dom.js" defer></script>
+  <script src="js/reports.js" defer></script>
 </body>
 </html>
 
diff --git a/admin/users.html b/admin/users.html
index 8862204..11e44a9 100644
--- a/admin/users.html
+++ b/admin/users.html
@@ -29,6 +29,7 @@
         <small>National Supervisor</small>
       </div>
     </div>
+    <a class="signout" href="login.html">Sign out</a>
   </aside>
 
   <header class="topbar">
@@ -65,41 +66,15 @@
               <th scope="col">ACTIONS</th>
             </tr>
           </thead>
-          <tbody>
-            <tr data-role="student">
-              <td><div class="person"><div class="avatar " aria-hidden="true">YB</div><div><strong>Yacine Benali</strong><small>ID: 202131048892 (PROGRES)</small></div></div></td>
-              <td>Student &middot; USTHB Faculty of Computing</td>
-              <td>16 - Algiers</td>
-              <td><span class="badge green">Certified Active</span></td>
-              <td><a class="btn" href="#">Manage &#8599;</a></td>
-            </tr>
-            <tr data-role="enterprise">
-              <td><div class="person"><div class="avatar peach" aria-hidden="true">SH</div><div><strong>Sonatrach Corporate R&amp;D</strong><small>NIF: 000016001234567</small></div></div></td>
-              <td>Enterprise &middot; National Energy Group</td>
-              <td>35 - Boumerd&egrave;s</td>
-              <td><span class="badge lavender">Accredited Tier A</span></td>
-              <td><a class="btn" href="#">Manage &#8599;</a></td>
-            </tr>
-          </tbody>
+          <tbody id="users-body"></tbody>
         </table>
       </div>
     </section>
   </main>
 
-  <script>
-    // Role tabs: show only the rows that match the selected role
-    document.querySelectorAll('.tab').forEach(function (tab) {
-      tab.addEventListener('click', function () {
-        document.querySelectorAll('.tab').forEach(function (t) {
-          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
-        });
-        var filter = tab.dataset.filter;
-        document.querySelectorAll('#users-table tbody tr').forEach(function (row) {
-          row.hidden = !(filter === 'all' || row.dataset.role === filter);
-        });
-      });
-    });
-  </script>
+  <script src="js/data.js" defer></script>
+  <script src="js/dom.js" defer></script>
+  <script src="js/users.js" defer></script>
 </body>
 </html>
 
diff --git a/admin/verifications.html b/admin/verifications.html
index 93797f2..1f7ea86 100644
--- a/admin/verifications.html
+++ b/admin/verifications.html
@@ -29,6 +29,7 @@
         <small>National Supervisor</small>
       </div>
     </div>
+    <a class="signout" href="login.html">Sign out</a>
   </aside>
 
   <header class="topbar">
@@ -45,32 +46,15 @@
 
   <main class="main">
     <section class="glass panel" aria-labelledby="q-title">
-      <h2 class="panel-title" id="q-title">Accreditation Audit Queue (8 Pending Review)</h2>
-      <div class="queue">
-        <article class="item">
-          <div class="item-mark green" aria-hidden="true">BP</div>
-          <div class="item-body">
-            <h3 class="item-title">Biopharm R&amp;D Division (Algiers)</h3>
-            <p class="item-meta">CNRC: 16B0098234 &middot; NIF: 001616098234001 &middot; Full Trainee Insurance Provided</p>
-            
-          </div>
-          <span class="badge green">Compliance Audit 100%</span>
-          <a class="btn" href="#">Approve License &#8599;</a>
-        </article>
-        <article class="item">
-          <div class="item-mark " aria-hidden="true">DJ</div>
-          <div class="item-body">
-            <h3 class="item-title">Djezzy (Optimum Telecom Alg&eacute;rie)</h3>
-            <p class="item-meta">CNRC: 01B0087612 &middot; NIF: 000116087612345 &middot; Annual Convention Target: 150 Interns</p>
-            
-          </div>
-          <span class="badge green">Compliance Audit 100%</span>
-          <a class="btn" href="#">Approve License &#8599;</a>
-        </article>
-      </div>
+      <h2 class="panel-title" id="q-title">Accreditation Audit Queue (4 Pending Review)</h2>
+      <p class="list-status" id="verification-status" role="status"></p>
+      <div class="queue" id="verification-list"></div>
     </section>
   </main>
 
+  <script src="js/data.js" defer></script>
+  <script src="js/dom.js" defer></script>
+  <script src="js/verifications.js" defer></script>
 </body>
 </html>
 
```

---

## 8. Commit history on `admin`

```text
009736f Add simulated admin login and sign-out links
c383ba9 Render moderation, grievance, and quality queues from data
e420c7f Build dashboard and user directory from admin data
7489c68 Add admin data object and document its keys
```

The last commit adds this report.

---

## 9. Tests performed

I opened every admin page in headless Chromium and checked the rendered DOM:

| Test | Result |
|---|---|
| Dashboard rows built from data | 9 rows; conventions `24,850`; compliance `99.4%` |
| Users table + tab counts | 7 rows; `All Users (7)`, `Students (3)`, `Enterprises (2)`, `University Deans (2)` |
| Accreditation approve | 4 → 3 items; status message shown |
| Offer approve | 4 → 3 items; status message shown |
| Grievance resolve | `2 Open, 1 Resolved` → `1 Open, 2 Resolved` |
| Feedback audit | status message shown; button becomes disabled |
| Login wrong password | inline error “Wrong user name or password.” and password cleared |
| Login correct password | redirected to `National Overview` (`dashboard.html`) |
| Search + tabs | filtering returns the expected rows/items |
| `node --check` | all JavaScript files pass syntax check |
