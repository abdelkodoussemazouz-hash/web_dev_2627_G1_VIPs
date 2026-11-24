# DZ Talent Bridge (FinDZ) — Public Pages & Lab 6 (Week 7)

This directory contains the public-facing pages for FinDZ (Home, Sign-In, Sign-Up) and the JavaScript files implemented for Lab 6 (Week 7).

---

## 1. Data Structure (`js/data.js`)
All static and initial dynamic data is defined in `siteData`.

### Explanation of Data Keys

#### A. `siteData.accounts`
Contains registered user accounts for login simulation (minimum 3 accounts required by Task 2 & Task 3).

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique numeric identifier for the account (e.g. `1`, `2`, `3`). |
| `name` | `string` | Full name of the user (e.g. `"Ahmed Benali"`). |
| `address` | `string` | Physical address / city of the user. |
| `email` | `string` | User email address (e.g. `"ahmed.benali@ensia.edu.dz"`). |
| `username` | `string` | Login username. |
| `password` | `string` | Account password. |
| `role` | `string` | Role / profile category (`"student"`, `"company"`, `"admin"`). |

#### B. `siteData.wilayas`
Contains Algerian Wilaya regional data and verified opportunity counts.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique wilaya ID. |
| `name` | `string` | Name of the Wilaya (e.g. `"Algiers"`, `"Oran"`, `"Constantine"`). |
| `opportunities` | `number` | Count of active verified opportunities in this wilaya. |
| `active` | `boolean` | State indicating whether the chip is active / selected. |

#### C. `siteData.universities`
Contains partner universities and institutes.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique institution ID. |
| `name` | `string` | Name of the university / school. |
| `wilaya` | `string` | Location Wilaya. |
| `students` | `number` | Approximate student enrollment. |

#### D. `siteData.internships`
Contains active verified PFE and internship listings.

| Key | Type | Meaning / Purpose |
|---|---|---|
| `id` | `number` | Unique internship offer ID. |
| `title` | `string` | Project or role title. |
| `company` | `string` | Hiring company or research lab. |
| `wilaya` | `string` | Placement wilaya. |
| `type` | `string` | Category (e.g. `"PFE / End-of-Studies"`, `"Pre-employment"`). |
| `stipend` | `number` | Monthly stipend amount in DZD. |
| `spots` | `number` | Number of open spots. |

---

## 2. Dynamic List Generation & Events (Task 4 — `js/home.js`)
Demonstrates Task 4 requirements:
- Hand-written cards removed from HTML; replaced with empty container `<ul id="wilaya-list" class="wilaya"></ul>`.
- Function `createWilayaElement(wilaya)` creates elements with `createElement`, `textContent`, `classList`, and `append()`.
- Function `render()` clears the container and dynamically rebuilds the list from data.
- **Interactive Event & Rule for Testing**:
  - *Wilaya Chip Selection (`click` event)*: Clicking any wilaya chip (such as Oran, Constantine, Setif) triggers an event listener that updates `item.active` in `siteData.wilayas` and calls `render()`. This dynamically updates the active `.is-active` class, the peach indicator dot, and the active wilaya details in the bar.

---

## 3. Authentication Function (`js/auth.js`)
- Function `findAccount(username, password)` returns the account object if both username and password match an entry in `siteData.accounts`, or `undefined` otherwise.
- Tested and verified in console output.
