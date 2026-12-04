# DZ Talent Bridge

A web platform connecting ENSIA students with Algerian startups for internships,
applications, and recruitment.

- **Public pages:** `index.html`, `login.html`, `register.html`
- **Student pages:** `student/`
- **Company pages:** `company/`
- **Admin pages:** `admin/` (FinDZ / MESRS supervision portal)

---

## Admin area — Lab 6 (DOM and events)

The admin pages load their content from one JavaScript data object, then build
the tables and lists with `createElement` and `render()`.

### How to run

Open `admin/dashboard.html` in a browser, or serve the repository locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/admin/dashboard.html
```

### Files

```text
admin/
|-- css/admin.css          styles shared by all admin pages
|-- js/data.js             Task 2: all hard-coded admin data
|-- js/dom.js              small createElement / search helpers
|-- js/auth.js             Task 3: findAccount(username, password)
|-- js/login.js            Task 5: login form behaviour
|-- js/dashboard.js        wilaya table + computed national figures
|-- js/users.js            directory table, role tabs, search
|-- js/verifications.js    accreditation queue, approve action
|-- js/offers.js           offer moderation queue, approve action
|-- js/reports.js          grievance log, resolve action
|-- js/feedback.js         quality ratings, audit action
|-- dashboard.html
|-- users.html
|-- verifications.html
|-- offers.html
|-- reports.html
|-- feedback.html
`-- login.html             admin login (simulation)
```

Every page loads the scripts in this order:

```html
<script src="js/data.js" defer></script>
<script src="js/dom.js" defer></script>
<script src="js/PAGE.js" defer></script>
```

`login.html` loads `data.js`, `auth.js`, then `login.js`.

### `siteData` keys (Task 2)

| Key | Type | Meaning |
|---|---|---|
| `accounts` | array of objects | Admin supervisors allowed to sign in. Keys: `id` (number), `name` (string), `address` (string), `email` (string), `username` (string), `password` (string). |
| `users` | array of objects | National directory entries. Keys: `id` (number), `name`, `role` (`student`, `enterprise`, `dean`), `identifier` (student ID or NIF), `affiliation`, `wilaya`, `status`, `statusTone` (badge colour), `initials`, `avatarTone` (avatar colour). |
| `companies` | array of objects | Enterprises in the accreditation queue. Keys: `id`, `name`, `wilaya`, `cnrc`, `nif`, `details`, `initials`, `tone`, `audit` (percentage), `status` (`pending` or `approved`). |
| `offers` | array of objects | Internship offers to moderate. Keys: `id`, `company`, `title`, `stipend` (DZD per month, number), `mentor`, `wilaya`, `initials`, `tone`, `note`, `noteTone` (colour of the note), `status` (`pending` or `approved`). |
| `reports` | array of objects | Grievance cases. Keys: `id`, `reference`, `title`, `summary`, `note`, `initials`, `tone`, `status` (`open` or `resolved`). |
| `feedback` | array of objects | Post-PFE quality ratings. Keys: `id`, `company`, `completed` (number), `recommended` (percentage), `satisfaction` (percentage), `score` (out of 5), `initials`, `tone`, `status` (`new` or `audited`). |
| `wilayas` | array of objects | National conventions table. Keys: `id`, `code`, `name`, `universities`, `conventions` (number), `compliance` (percentage). |

### Demo admin accounts (login simulation)

| Username | Password |
|---|---|
| `yacine` | `Admin2026!` |
| `nadia` | `Mesrs2026#` |
| `omar` | `AdminDZ26@` |

### Business rules (Task 6)

- **Login:** only a matching `username` + `password` in `siteData.accounts` opens
  `dashboard.html`; otherwise an inline error is shown and the password field is cleared.
- **Directory:** the tabs filter users by role; the search box filters by name,
  affiliation, wilaya, or status; tab counts are computed from the data.
- **Accreditation:** only companies with `status: "pending"` appear in the queue.
  “Approve License” sets the status to `approved`, removes it from the queue, and
  updates the pending counter.
- **Offers:** only offers with `status: "pending"` are listed. “Approve Listing”
  sets the status to `approved` and updates the pending counter.
- **Grievances:** the title shows the number of open and resolved cases. “Resolve Case”
  changes `open` to `resolved` and updates both counters.
- **Quality:** the title shows the computed average score. “Audit Dossier” marks a
  rating as `audited` and disables its button.
- **Search:** every admin page has a search box that filters the visible table rows
  or queue items without reloading the page.
