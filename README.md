<<<<<<< HEAD
# DZ Talent Bridge (FinDZ) — Web Development Project

Welcome to **DZ Talent Bridge** (FinDZ), a web platform designed to connect ENSIA students with Algerian startups, industries, and research laboratories for verified internship and PFE opportunities across Algerian Wilayas.

---

## Lab 6 (Week 7) — JavaScript Data & DOM Integration

### 1. Overview of `siteData` (`Public/js/data.js`)
All static and initial data for dynamic pages is centralized in the global JavaScript object `siteData`.

```javascript
const siteData = {
  accounts: [ ... ],
  wilayas: [ ... ],
  universities: [ ... ]
};
```

---

### 2. Explanation of Data Keys (`js/data.js`)

#### A. `siteData.accounts`
An array of user account objects used for authentication simulation and user profiles.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique numeric identifier for the account (e.g. `1`, `2`, `3`). |
| `name` | `string` | Full name of the registered user (e.g. `"Ahmed Benali"`). |
| `address` | `string` | Physical address or city/wilaya of the user (e.g. `"12 Rue Didouche Mourad, Algiers"`). |
| `email` | `string` | User's institutional or professional email address (e.g. `"ahmed.benali@ensia.edu.dz"`). |
| `username` | `string` | Unique username used for logging into the platform (e.g. `"ahmed123"`). |
| `password` | `string` | Account password used for credential verification (e.g. `"password123"`). |
| `role` | `string` | Profile category: `"student"`, `"company"`, or `"admin"`. |

#### B. `siteData.wilayas`
An array of Wilaya objects representing regional hubs and verified internship opportunities.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique numeric identifier for the wilaya record (e.g. `1`, `2`). |
| `name` | `string` | Name of the Algerian Wilaya (e.g. `"Algiers"`, `"Oran"`, `"Constantine"`). |
| `opportunities` | `number` | Count of active verified internship and PFE listings in this wilaya (e.g. `1840`). |
| `active` | `boolean` | State flag indicating if the chip is currently active/highlighted by default. |

#### C. `siteData.universities`
An array of partner Algerian universities and higher national schools.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique numeric identifier for the institution. |
| `name` | `string` | Official name of the university or national school (e.g. `"National School of Artificial Intelligence (ENSIA)"`). |
| `wilaya` | `string` | Wilaya where the university campus is located. |
| `students` | `number` | Approximate number of registered students. |

#### D. `siteData.internships`
An array of verified PFE and graduation internship missions.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique internship offer identifier. |
| `title` | `string` | Job / PFE project title. |
| `company` | `string` | Recruiting company or laboratory name. |
| `wilaya` | `string` | Location Wilaya. |
| `type` | `string` | Internship modality (e.g., `"PFE / End-of-Studies"`, `"Industrial PFE"`). |
| `stipend` | `number` | Monthly stipend in Algerian Dinars (DZD). |
| `spots` | `number` | Number of open positions available. |

---

### 3. Dynamic List Generation & Events (Lab 6 Task 4 — `Public/js/home.js`)
In accordance with Week 8 (Task 4) instructions:
- **Empty container in HTML**: Cards are removed from `home.html` and replaced with an empty `<ul class="wilaya" id="wilaya-list"></ul>`.
- **Item Creation (`createWilayaElement`)**: Builds each item dynamically using `createElement`, `textContent`, `classList`, and `append()`, keeping the same CSS classes (`.chip`, `.wilaya-card`, `.chip__dot`, `.wilaya-name`, `.wilaya-opportunities`).
- **Rendering (`render()`)**: Clears the container and appends generated card elements based on current filter/search/sort state.
- **Computed Statistics**: Dynamically recalculates total opportunities, total wilayas, and average opportunities per wilaya.

#### Page Interaction Rule for Reviewer Testing:
- **Card Click Interaction (`click` event)**: Clicking any wilaya chip (e.g., Oran, Constantine) changes the data (`item.active` updated in `siteData.wilayas`) and re-calls `render()`, updating the active dot, `.is-active` highlight, and bottom bar statistics.

---

### 4. Authentication Preparation (`Public/js/auth.js`)
- `findAccount(username, password)`: Searches `siteData.accounts` and returns the matching account object if credentials are correct, or `undefined` otherwise.
- Console test logs verify valid accounts (`"ahmed123"`), wrong passwords, and non-existent users without using events or `createElement`.
=======
# web_dev_2627_G1_VIPs
# FinDZ – Internship and PFE Platform

## Project Description

FinDZ is a web platform that connects university students with Algerian companies offering internships and PFE opportunities.

The platform provides different interfaces for students, companies, and administrators.

## Project Structure

- `index.html`: Main homepage.
- `login.html`: Login page.
- `register.html`: Registration page.
- `student/`: Student interface.
- `company/`: Company interface.
- `admin/`: Administrator interface.
- `js/`: JavaScript files.
- `assets/`: Images and other resources.
>>>>>>> origin/main
